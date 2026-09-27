import { useEffect, useRef, useState } from 'react'
import { X, RefreshCw, Paperclip, Send, ScanLine, Bot, ShieldAlert, PhoneCall } from 'lucide-react'

const ESC = (s) =>
  String(s || '').replace(/[<>&"']/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;', "'": '&#39;' }[c]))

const AI_API_BASE = (import.meta.env && import.meta.env.VITE_AI_API_URL) || 'http://127.0.0.1:5000'

const SEVERITY_STYLE = {
  high: { label: 'HIGH RISK', cls: 'border-red-600 bg-red-50 text-red-900 border-l-4' },
  medium: { label: 'MODERATE', cls: 'border-amber-500 bg-amber-50 text-amber-900 border-l-4' },
  low: { label: 'MILD', cls: 'border-emerald-600 bg-emerald-50 text-emerald-900 border-l-4' },
}

function isImageFile(name) {
  return /\.(jpg|jpeg|png|webp|bmp|tif|tiff|dcm)$/i.test(String(name || ''))
}

function analyzeImage(file) {
  const fd = new FormData()
  fd.append('file', file)
  return fetch(`${AI_API_BASE}/api/v1/analyze`, {
    method: 'POST',
    body: fd
  }).then(r => r.json())
}

function askText(q) {
  return fetch(`${AI_API_BASE}/api/v1/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message: q })
  }).then(r => r.json())
}

const GENDER_SRC = {
  male: '/img/icon/Neural_Knights.jpeg',
  female: '/img/icon/Neural_Knights.jpeg',
}

function Message({ who, html, gender }) {
  if (who === 'bot') {
    return (
      <div className="flex items-start gap-2 max-w-[90%]">
        <div className="shrink-0 rounded bg-slate-900 border border-slate-700 p-1">
          <Bot className="h-5 w-5 text-emerald-400" />
        </div>
        <div className="rounded-md border border-slate-300 bg-white px-3.5 py-2.5 shadow-sm">
          <div className="ai-response text-sm text-slate-800 leading-relaxed font-medium" dangerouslySetInnerHTML={{ __html: html }} />
        </div>
      </div>
    )
  }
  return (
    <div className="flex justify-end pl-6">
      <div className="rounded-md bg-slate-800 border border-slate-700 text-white px-3.5 py-2.5 text-sm font-medium shadow-sm">
        <div dangerouslySetInnerHTML={{ __html: html }} />
      </div>
    </div>
  )
}

export default function AIHelpDesk() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([
    { who: 'bot', html: '<strong>National Digital Livestock Mission AI</strong><br/>Please provide field symptoms, outbreak details, or upload animal scan images for clinical triage.' }
  ])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const [attach, setAttach] = useState([])
  const fileRef = useRef(null)
  const msgsRef = useRef(null)

  const [gender, setGender] = useState('female')
  const [auto, setAuto] = useState(true)
  const [speed, setSpeed] = useState(1.0)
  const [pitch, setPitch] = useState(0.0)

  const spdRef = useRef(speed)
  const pchRef = useRef(pitch)

  useEffect(() => {
    const w = window
    if (!w.speechSynthesis) return
    let u = null
    const check = setInterval(() => {
      const b = document.querySelector('.ai-response:last-child')
      if (b && !b.dataset.spoken) {
        b.dataset.spoken = '1'
        const txt = b.innerText.replace(/[\u{1F600}-\u{1F6FF}]/gu, '')
        w.speechSynthesis.cancel()
        u = new SpeechSynthesisUtterance(txt)
        
        let vs = w.speechSynthesis.getVoices()
        if (vs.length > 0) {
          const l = vs.filter(v => v.lang.startsWith('en'))
          const pref = l.find(v => v.name.toLowerCase().includes(gender)) || l.find(v => v.name.includes(gender === 'male' ? 'David' : 'Zira')) || l[0]
          if (pref) u.voice = pref
        }
        
        u.rate = spdRef.current
        u.pitch = 1.0 + pchRef.current
        w.speechSynthesis.speak(u)
      }
    }, 500)
    return () => { clearInterval(check); w.speechSynthesis.cancel() }
  }, [gender, typing])

  useEffect(() => {
    if (msgsRef.current) msgsRef.current.scrollTop = msgsRef.current.scrollHeight
  }, [messages, typing])

  const handleToggle = () => setOpen(!open)
  const handleGender = (g) => { setGender(g); setAuto(false); window.speechSynthesis.cancel() }
  const handleAuto = () => { setAuto(true); setGender(gender === 'male' ? 'female' : 'male') }

  const onFiles = (e) => {
    if (e.target.files) {
      setAttach(prev => [...prev, ...Array.from(e.target.files)])
    }
  }
  const removeAt = (i) => {
    setAttach(prev => prev.filter((_, idx) => idx !== i))
  }

  const send = async (txt = input) => {
    if (!txt.trim() && attach.length === 0) return
    const q = txt.trim()
    const fs = [...attach]
    setInput(''); setAttach([])

    let userH = ESC(q)
    if (fs.length > 0) {
      userH += `<div class="mt-2 flex flex-wrap gap-2">` + fs.map(f => {
        if (isImageFile(f.name)) {
          const u = URL.createObjectURL(f)
          return `<img src="${u}" class="h-16 w-16 object-cover rounded border border-slate-600" />`
        }
        return `<span class="bg-slate-700 px-2 py-1 text-[10px] rounded border border-slate-500 font-bold uppercase tracking-wider">${ESC(f.name)}</span>`
      }).join('') + `</div>`
    }
    setMessages(prev => [...prev, { who: 'user', html: userH }])
    setTyping(true)

    if (auto) setGender(prev => prev === 'male' ? 'female' : 'male')
    window.speechSynthesis.cancel()

    try {
      const imgs = fs.filter(f => isImageFile(f.name))
      if (imgs.length > 0) {
        let combined = `<strong>Clinical Image Analysis (${imgs.length} scans)</strong><br/><div class="space-y-3 mt-3">`
        for (const img of imgs) {
          const r = await analyzeImage(img)
          if (r.error) {
            combined += `<div class="p-3 border border-red-300 bg-red-50 rounded-sm"><strong class="text-red-900">Scan Error:</strong> ${ESC(r.error)}</div>`
            continue
          }
          const conf = ((r.confidence || 0) * 100).toFixed(1)
          const sev = SEVERITY_STYLE[(r.severity || 'medium').toLowerCase()] || SEVERITY_STYLE.medium
          combined += `
            <div class="border border-slate-300 rounded-sm overflow-hidden bg-white shadow-sm mb-3">
              <div class="px-3 py-2 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
                <span class="text-xs font-bold uppercase tracking-widest text-slate-700">Subject: ${ESC(r.species)}</span>
                <span class="text-[10px] font-bold bg-white px-2 py-1 border border-slate-200 rounded text-slate-500 uppercase tracking-widest">${conf}% Match</span>
              </div>
              <div class="p-3 ${sev.cls}">
                <div class="flex items-center gap-2 mb-1">
                  <span class="text-xs font-black uppercase tracking-widest">${sev.label}</span>
                </div>
                <div class="text-sm font-bold mb-2">${ESC(r.disease)}</div>
                <p class="text-xs leading-relaxed opacity-90">${ESC(r.recommendation)}</p>
              </div>
            </div>`
        }
        combined += `</div>`
        setMessages(prev => [...prev, { who: 'bot', html: combined }])
      } else if (q) {
        const r = await askText(q)
        let ans = `<p class="whitespace-pre-wrap">${ESC(r.reply || r.error || 'Server error.')}</p>`
        setMessages(prev => [...prev, { who: 'bot', html: ans }])
      } else {
        setMessages(prev => [...prev, { who: 'bot', html: '<em>No query provided.</em>' }])
      }
    } catch (e) {
      setMessages(prev => [...prev, { who: 'bot', html: `<strong class="text-red-600">Connection Error:</strong> Could not reach National Grid servers.` }])
    }
    setTyping(false)
  }

  const quick = (type) => {
    if (type === 'outbreak') send("List the current active outbreaks across national districts.")
    if (type === 'vaccination') send("Show NADCP vaccination coverage guidelines.")
    if (type === 'mvu') send("What is the protocol for dispatching an MVU (Mobile Vet Unit)?")
    if (type === 'helpline') send("What is the national helpline number for emergency triage?")
  }

  return (
    <>
      <button 
        onClick={handleToggle} 
        className={`fixed bottom-6 right-6 z-[100] flex h-14 w-14 items-center justify-center rounded-full bg-slate-900 border-2 border-emerald-600 text-white shadow-xl transition-transform hover:scale-105 hover:shadow-2xl ${open ? 'scale-0 opacity-0' : 'scale-100 opacity-100'}`}
      >
        <Bot className="h-6 w-6 text-emerald-400" />
      </button>

      {open && (
        <div className="fixed bottom-0 right-0 z-[100] h-full w-full sm:bottom-6 sm:right-6 sm:h-[600px] sm:w-[420px] flex flex-col sm:rounded-md bg-white shadow-2xl overflow-hidden border border-slate-300">
          
          {/* Strict Official Header */}
          <div className="flex items-center justify-between bg-[#1e293b] px-4 py-3 text-white border-b-2 border-emerald-600">
            <div className="flex items-center gap-3">
              <div className="rounded bg-slate-800 p-1.5 border border-slate-600">
                <Bot className="h-5 w-5 text-emerald-400" />
              </div>
              <div>
                <h3 className="text-sm font-bold uppercase tracking-widest text-slate-100">National AI Desk</h3>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span className="relative flex h-1.5 w-1.5"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span><span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500"></span></span>
                  <span className="text-[9px] font-bold tracking-widest uppercase text-emerald-400">NIC SECURE LINK</span>
                </div>
              </div>
            </div>
            <button onClick={handleToggle} className="rounded p-1 hover:bg-slate-700 transition border border-transparent hover:border-slate-500"><X className="h-5 w-5" /></button>
          </div>

          {/* Settings & Voice bar */}
          <div className="flex items-center justify-between bg-slate-50 border-b border-slate-200 px-4 py-2">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">TTS Settings:</span>
            <div className="flex items-center gap-2">
              <div className="flex bg-white rounded border border-slate-300 p-0.5">
                <button onClick={() => handleGender('male')} className={`px-3 py-1 text-[10px] font-bold uppercase tracking-wider rounded-sm transition ${gender === 'male' ? 'bg-slate-800 text-white' : 'text-slate-600 hover:bg-slate-100'}`}>Male</button>
                <button onClick={() => handleGender('female')} className={`px-3 py-1 text-[10px] font-bold uppercase tracking-wider rounded-sm transition ${gender === 'female' ? 'bg-slate-800 text-white' : 'text-slate-600 hover:bg-slate-100'}`}>Female</button>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 bg-white px-4 py-3">
            <button onClick={() => quick('outbreak')} className="flex items-center gap-1 border border-slate-300 bg-slate-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-700 rounded-sm hover:bg-slate-100 hover:border-slate-400 transition"><ShieldAlert size={12}/> Outbreaks</button>
            <button onClick={() => quick('mvu')} className="flex items-center gap-1 border border-slate-300 bg-slate-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-700 rounded-sm hover:bg-slate-100 hover:border-slate-400 transition">MVU Protocol</button>
            <button onClick={() => quick('helpline')} className="flex items-center gap-1 border border-slate-300 bg-slate-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-700 rounded-sm hover:bg-slate-100 hover:border-slate-400 transition"><PhoneCall size={12}/> Helpline</button>
          </div>

          {/* Chat area */}
          <div ref={msgsRef} className="custom-scrollbar flex-1 space-y-4 overflow-y-auto bg-slate-50/50 px-4 py-4">
            {messages.map((m, i) => (
              <Message key={i} who={m.who} html={m.html} gender={gender} />
            ))}
            {typing && (
              <div className="flex items-end gap-2 ai-typing">
                <div className="shrink-0 rounded bg-slate-900 border border-slate-700 p-1">
                  <Bot className="h-5 w-5 text-slate-500 animate-pulse" />
                </div>
                <div className="rounded-md border border-slate-300 bg-white px-3.5 py-3 shadow-sm flex items-center h-10 w-16 justify-center gap-1">
                  <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce"></span>
                  <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></span>
                  <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></span>
                </div>
              </div>
            )}
          </div>

          {/* Attachments */}
          {attach.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 bg-slate-100 border-t border-slate-200 px-4 py-2">
              {attach.map((f, i) => (
                <div key={i} className="flex items-center gap-1.5 bg-white border border-slate-300 rounded-sm px-2 py-1 text-[10px] font-bold text-slate-700 shadow-sm">
                  <span className="max-w-[150px] truncate uppercase tracking-wider">{f.name}</span>
                  <button onClick={() => removeAt(i)} className="text-slate-400 hover:text-red-600"><X className="h-3.5 w-3.5" /></button>
                </div>
              ))}
            </div>
          )}

          {/* Input Area */}
          <div className="bg-white border-t border-slate-300 px-4 py-3">
            <div className="flex items-center gap-2">
              <button onClick={() => fileRef.current.click()} className="shrink-0 rounded bg-slate-100 border border-slate-300 p-2.5 text-slate-600 hover:bg-slate-200 transition" title="Upload clinical photo or document">
                <ScanLine className="h-4 w-4" />
              </button>
              <input ref={fileRef} type="file" multiple accept=".xls,.xlsx,.jpg,.jpeg,.png,.webp,.bmp,.tiff,.tif,.dcm,.doc,.docx,.pdf" className="hidden" onChange={onFiles} />
              
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter') send() }}
                type="text"
                placeholder="Query National Grid..."
                autoComplete="off"
                className="flex-1 rounded border border-slate-300 bg-white px-3 py-2 text-sm font-medium outline-none focus:border-slate-800 placeholder-slate-400 transition"
              />
              
              <button onClick={() => send()} className="shrink-0 rounded bg-slate-900 border border-slate-800 p-2.5 text-white shadow-sm hover:bg-slate-800 transition flex items-center justify-center">
                <Send className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-2 text-[9px] font-bold uppercase tracking-widest text-slate-400 text-center">
              Upload clinical scans (JPG/PNG) for triage
            </div>
          </div>
        </div>
      )}
    </>
  )
}

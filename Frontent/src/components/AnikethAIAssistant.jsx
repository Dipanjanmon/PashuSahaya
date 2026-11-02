import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

const AI_PERSONAS = [
  { 
    img: '/images/Icon/female_ai_help_desk.jpg', 
    name: 'Anaya', 
    role: 'PashuSahay Female AI', 
    msg: 'Hi! I am Anaya. Need help?' 
  },
  { 
    img: '/images/Icon/male_ai_help_desk.png', 
    name: 'Arjun', 
    role: 'PashuSahay Male AI', 
    msg: 'Hi! I am Arjun. Need help?' 
  }
];

const AI_SPAM = [
  { img: '/images/Icon/female_ai_help_desk.jpg', p: 0, msg: 'Hi! I am Anaya. Need help?' },
  { img: '/images/Icon/male_ai_help_desk.png', p: 1, msg: 'Hi! I am Arjun. Need help?' },
  { img: '/images/Icon/female_ai_help_desk.jpg', p: 0, msg: 'হাই! আমি অনয়া। সাহায্য লাগবে?' },
  { img: '/images/Icon/male_ai_help_desk.png', p: 1, msg: 'হাই! আমি অর্জুন। সাহায্য লাগবে?' },
  { img: '/images/Icon/female_ai_help_desk.jpg', p: 0, msg: 'हाय! मैं अनया हूँ। मदद चाहिए?' },
  { img: '/images/Icon/male_ai_help_desk.png', p: 1, msg: 'हाय! मैं अर्जुन हूँ। मदद चाहिए?' }
];

export default function AnikethAIAssistant({ onReportClick }) {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [personaIdx, setPersonaIdx] = useState(0); // 0 = Female (Anaya), 1 = Male (Arjun)
  const [spamIdx, setSpamIdx] = useState(0);
  const [messages, setMessages] = useState([
    { sender: 'bot', text: 'Hi! I am Anaya. How can I assist you with animal rescue or veterinary services today?' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  // Auto-scroll chat to bottom
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen, isTyping]);

  // Rotate avatar & speech bubble on the pill when chat is closed
  useEffect(() => {
    if (isOpen) return;
    const timer = setInterval(() => {
      setSpamIdx((prev) => (prev + 1) % AI_SPAM.length);
    }, 3200);
    return () => clearInterval(timer);
  }, [isOpen]);

  const currentSpam = AI_SPAM[spamIdx];
  const currentPersona = AI_PERSONAS[personaIdx];

  const handleToggle = () => {
    if (!isOpen) {
      setPersonaIdx(currentSpam.p);
    }
    setIsOpen(!isOpen);
  };

  const handleSwitchPersona = (idx) => {
    setPersonaIdx(idx);
    const persona = AI_PERSONAS[idx];
    setMessages((prev) => [
      ...prev,
      { sender: 'bot', text: `Switched to ${persona.name} (${persona.role}). How can I help?` }
    ]);
  };

  const getAiReply = (query) => {
    const q = (query || '').toLowerCase();
    const who = currentPersona.name;

    if (/report|emerg|injur|rescue|sos|distress|stray|dog|accident|bleeding/.test(q)) {
      return 'To report an animal in distress, use the Report Emergency form above or call Toll-Free 1962 (24x7 Rapid Animal Dispatch). Ambulance and rescue teams are coordinated immediately.';
    }
    if (/track|case|status|id|ps-/.test(q)) {
      return 'To track a reported casualty, enter your Case ID (e.g. PS-2026-XXXXX) in the Live Telemetry section, or check the Active Cases tracker on this portal.';
    }
    if (/call|phone|number|helpline|contact|toll/.test(q)) {
      return 'National Emergency Helpline (24x7 Toll-Free): 1962 / 1800-425-0012. Police / Animal Welfare Dispatch: 112.';
    }
    if (/vet|doctor|hospital|clinic|dispensar|surgeon/.test(q)) {
      return 'You can locate verified Government Veterinary Dispensaries and BVSc veterinary polyclinics in the Verified Directory & GIS Shelters section.';
    }
    if (/shelter|gaushala|adopt|foster|volunteer|ngo/.test(q)) {
      return 'Registered Gaushalas, SPCA units, and NGO shelters are listed under GIS Map & Shelters. To volunteer or foster, sign in with your citizen account.';
    }
    if (/vaccin|rabies|abc|deworming/.test(q)) {
      return 'Anti-Rabies Vaccination (ARV) and Animal Birth Control (ABC) drive schedules are updated weekly by municipal vet squads. Check the Animal Health advisories.';
    }
    if (/hi\b|hello|hey|namaste|pranam|halo/.test(q)) {
      return `Hello! I am ${who}. I can help you report an animal emergency, track a case, find nearby vets, or connect with 24x7 helplines. What do you need?`;
    }
    return `I am ${who}, your PashuSahay digital assistant. I can help with emergency reporting, case tracking, veterinary contacts, and shelters. How may I assist you?`;
  };

  const handleSend = () => {
    const text = input.trim();
    if (!text) return;

    setMessages((prev) => [...prev, { sender: 'user', text }]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const reply = getAiReply(text);
      setMessages((prev) => [...prev, { sender: 'bot', text: reply }]);
      setIsTyping(false);
    }, 600);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  const handleChipClick = (action) => {
    if (action === 'report') {
      if (onReportClick) {
        onReportClick();
      } else {
        const el = document.getElementById('report-section') || document.querySelector('form');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }
      setIsOpen(false);
    } else if (action === 'track') {
      const el = document.getElementById('cases-tracker');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  return (
    <>
      {/* 1. AUTHENTIC OFFICIAL FLOATING WHATSAPP BUTTON */}
      <a
        href="https://wa.me/919876543210?text=Hello%20PashuSahay%20Animal%20Distress%20Emergency"
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-[96px] right-6 sm:bottom-[104px] sm:right-8 z-[75] bg-[#25D366] hover:bg-[#20ba5a] text-white p-3.5 rounded-full shadow-[0_8px_25px_rgba(37,211,102,0.45)] hover:scale-110 active:scale-95 transition-all duration-300 flex items-center justify-center group"
        title="Chat on WhatsApp (Official 24/7 AI Bot)"
        aria-label="Official WhatsApp Helpdesk"
      >
        <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor" className="group-hover:animate-pulse">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
      </a>

      {/* 2. CHAT WINDOW (ANIKETH'S DUAL-PERSONA AI HELP DESK) */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 sm:right-8 z-[80] w-[330px] sm:w-[380px] bg-white border border-[#CFE6DC] rounded-2xl shadow-[0_16px_40px_rgba(15,74,60,0.2)] overflow-hidden flex flex-col animate-in fade-in slide-in-from-bottom-5 duration-200">
          
          {/* Header */}
          <div className="bg-[#0F4A3C] text-white px-4 py-3 flex items-center gap-3 border-b-2 border-[#2F6B57]">
            <div className="relative shrink-0">
              <img
                src={currentPersona.img}
                alt={currentPersona.name}
                className="w-10 h-10 rounded-full object-cover ring-2 ring-white/50 bg-[#E6F3EC]"
              />
              <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-[#8FE3A5] border-2 border-[#0F4A3C] animate-pulse"></span>
            </div>

            <div className="flex-1 min-w-0">
              <div className="font-bold text-[15px] leading-tight flex items-center gap-1.5">
                <span>{currentPersona.name}</span>
                <span className="text-[11px] font-mono px-1.5 py-0.2 bg-white/20 rounded text-emerald-200">AI</span>
              </div>
              <div className="text-[11.5px] text-white/80 flex items-center gap-1.5">
                <span>{currentPersona.role}</span>
                <span>•</span>
                <span className="text-[#8FE3A5] font-semibold">Online</span>
              </div>
            </div>

            {/* Female / Male Switcher Tabs */}
            <div className="flex items-center gap-1 bg-white/15 rounded-full p-0.5 text-xs font-bold">
              <button
                type="button"
                onClick={() => handleSwitchPersona(0)}
                className={`px-2.5 py-1 rounded-full transition-all text-[11px] ${
                  personaIdx === 0
                    ? 'bg-white text-[#0F4A3C] shadow-xs'
                    : 'text-white/80 hover:text-white'
                }`}
              >
                Female
              </button>
              <button
                type="button"
                onClick={() => handleSwitchPersona(1)}
                className={`px-2.5 py-1 rounded-full transition-all text-[11px] ${
                  personaIdx === 1
                    ? 'bg-white text-[#0F4A3C] shadow-xs'
                    : 'text-white/80 hover:text-white'
                }`}
              >
                Male
              </button>
            </div>

            {/* Close Button */}
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="w-8 h-8 rounded-full hover:bg-white/15 flex items-center justify-center text-white/80 hover:text-white transition-colors"
              aria-label="Close chat"
            >
              <span className="material-symbols-outlined text-[20px]">close</span>
            </button>
          </div>

          {/* Messages Area */}
          <div className="h-64 sm:h-72 overflow-y-auto p-3.5 space-y-2.5 bg-[#F4FAF6] text-[13px]">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-xl px-3.5 py-2.5 leading-relaxed text-[13px] ${
                    m.sender === 'user'
                      ? 'bg-[#0F4A3C] text-white rounded-br-xs shadow-xs'
                      : 'bg-white text-[#16211D] border border-[#CFE6DC] rounded-bl-xs shadow-xs'
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white border border-[#CFE6DC] text-stone-500 rounded-xl rounded-bl-xs px-3.5 py-2 text-xs flex items-center gap-1.5 shadow-xs">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0F4A3C] animate-ping"></span>
                  <span>{currentPersona.name} is typing...</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Action Chips */}
          <div className="px-3 pt-2 pb-1.5 flex flex-wrap gap-1.5 bg-white border-t border-slate-100">
            <button
              type="button"
              onClick={() => handleChipClick('report')}
              className="px-2.5 py-1 rounded-full bg-[#2F6B57] text-white text-[11px] font-bold hover:bg-[#215C49] transition-colors"
            >
              Report Emergency
            </button>
            <button
              type="button"
              onClick={() => handleChipClick('track')}
              className="px-2.5 py-1 rounded-full bg-[#E6F3EC] text-[#0F4A3C] text-[11px] font-bold hover:bg-[#CFE6DC] transition-colors"
            >
              Track Case ID
            </button>
            <a
              href="tel:1962"
              className="px-2.5 py-1 rounded-full bg-[#E6F3EC] text-[#0F4A3C] text-[11px] font-bold hover:bg-[#CFE6DC] transition-colors flex items-center gap-1"
            >
              <span>Call 1962</span>
            </a>
          </div>

          {/* Input Area */}
          <div className="p-3 bg-white border-t border-slate-100 flex items-center gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask anything (e.g. injured dog, emergency helpline)..."
              className="flex-1 min-w-0 px-3.5 py-2 rounded-xl border border-[#CFE6DC] text-[13px] text-[#16211D] bg-[#FAF8F4] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0F4A3C]"
            />
            <button
              type="button"
              onClick={handleSend}
              className="w-9 h-9 rounded-xl bg-[#0F4A3C] hover:bg-[#0B352A] text-white flex items-center justify-center shrink-0 transition-transform active:scale-95"
              aria-label="Send message"
            >
              <span className="material-symbols-outlined text-[18px]">send</span>
            </button>
          </div>
        </div>
      )}

      {/* 3. AUTHENTIC ANIKETH AI FLOATING PILL (AVATAR + ROTATING SPEECH BUBBLE) */}
      <div className="fixed bottom-6 right-6 sm:bottom-8 sm:right-8 z-[70] flex items-center gap-2.5 max-w-xs sm:max-w-sm">
        {/* Animated Speech Bubble */}
        {!isOpen && (
          <div 
            onClick={handleToggle}
            className="cursor-pointer bg-white/95 backdrop-blur-md px-3.5 py-2 rounded-2xl rounded-br-xs shadow-[0_4px_16px_rgba(15,74,60,0.18)] border border-[#CFE6DC] text-right text-[12.5px] font-bold text-[#0F4A3C] hover:bg-white transition-all hover:scale-105 active:scale-95 hidden sm:block"
          >
            <span>{currentSpam.msg}</span>
          </div>
        )}

        {/* Floating Avatar Trigger Button */}
        <button
          type="button"
          onClick={handleToggle}
          className="relative shrink-0 cursor-pointer rounded-full p-0.5 bg-gradient-to-tr from-[#0F4A3C] to-[#2F6B57] shadow-[0_8px_24px_rgba(15,74,60,0.35)] hover:scale-110 active:scale-95 transition-all duration-300"
          aria-label="Open PashuAI Assistant"
          title={`PashuAI Assistant - ${currentPersona.name}`}
        >
          <img
            src={isOpen ? currentPersona.img : currentSpam.img}
            alt="PashuAI Assistant"
            className="w-14 h-14 sm:w-16 sm:h-16 rounded-full object-cover border-2 border-white bg-[#E6F3EC]"
          />
          <span className="absolute bottom-1 right-1 w-3.5 h-3.5 rounded-full bg-[#8FE3A5] border-2 border-[#0F4A3C] animate-pulse"></span>
        </button>
      </div>
    </>
  );
}

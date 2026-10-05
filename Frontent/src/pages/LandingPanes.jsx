import { MapContainer, TileLayer, CircleMarker, Marker, Tooltip } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import {
  MapPin, Syringe, Truck, Radar, Layers, Flame, ShieldCheck, Clock, Bell, Download,
  RefreshCw, Filter, Siren, Navigation, Users, CheckCheck, Timer, Activity, AlertTriangle,
  Shield, Lock, Eye, Hourglass, Microscope, Inbox, BadgeCheck, FileText, Calendar,
  TrendingUp, TrendingDown, Target, PhoneCall, Phone, BellRing, Folder, ClipboardList,
  BarChart3, GitBranch, Stethoscope, LogIn, ChevronRight, Radio, CheckCircle2,
  FlaskConical, ShieldAlert, Signal
} from 'lucide-react'

const IMG = {
  cow: 'img/farms/animal1.jpg',
  goat: 'img/dashboard/farmer.jpg',
  pig: 'img/farms/animal3.jpg',
  field: 'img/dashboard/farmer.jpg',
  animal1: 'img/farms/animal1.jpg',
  animal2: 'img/farms/animal2.jpg',
  animal3: 'img/farms/animal3.jpg',
  lab: 'img/lab/lab.jpg',
  lab2: 'img/lab/lab2.jpg',
}

/* ------------------------------------------------------------------ */
/* Shared building blocks                                             */
/* ------------------------------------------------------------------ */

function ModHero({ crumb, live, liveCls, title, accent, accentCls, desc, buttons, bg, overlay, ring, ringNote }) {
  return (
    <section className="relative rounded-3xl overflow-hidden shadow-[0_8px_32px_rgba(0,0,0,0.08)] mb-8 border border-white/60 dark:border-slate-700/50 fade-up">
      <img className="absolute inset-0 w-full h-full object-cover" src={IMG[bg] || bg} alt="" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:30px_30px] mix-blend-overlay"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent"></div>
      <div className="relative z-10 px-6 md:px-10 py-10 flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-4">
            <span className="inline-flex items-center gap-1.5 bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 text-[10px] md:text-xs font-black uppercase tracking-widest px-3 py-1.5 rounded-full backdrop-blur-md">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              {live}
            </span>
            <span className="text-[10px] uppercase tracking-[0.22em] text-emerald-100 font-bold bg-white/10 px-3 py-1.5 rounded-full backdrop-blur-md border border-white/20">{crumb}</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-black text-white leading-[1.1] tracking-tight">
            {title} <span className={accentCls || 'text-emerald-400'}>{accent}</span>
          </h1>
          <p className="mt-3 text-emerald-50/90 text-sm md:text-base font-medium max-w-2xl leading-relaxed">{desc}</p>
          {buttons && <div className="mt-6 flex flex-wrap gap-4">{buttons}</div>}
        </div>
        <div className="flex flex-col items-center gap-3 shrink-0">
          {ring && (
            <div className="bg-slate-900/60 backdrop-blur-md border border-white/20 rounded-2xl p-6 text-center shadow-2xl">
              <div className="text-[10px] uppercase tracking-widest text-emerald-400 font-black mb-1">{ring.label}</div>
              <div className="text-4xl font-black text-white tracking-tighter mb-1">{ring.value}</div>
              <div className={`text-xs font-bold ${ring.subCls || 'text-slate-300'}`}>{ring.sub}</div>
              <div className="text-[10px] text-slate-400 font-semibold tracking-wide mt-3 pt-3 border-t border-white/10">{ringNote}</div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

function KpiRow({ items }) {
  return (
    <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {items.map((k, i) => (
        <div key={i} className="group bg-white/40 dark:bg-slate-800/40 backdrop-blur-xl border border-white/60 dark:border-slate-700/50 rounded-2xl p-5 shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:shadow-[0_15px_40px_rgba(0,0,0,0.1)] hover:-translate-y-1 transition-all duration-300 fade-up relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-slate-100 to-transparent dark:from-slate-700/30 rounded-bl-full -z-10 group-hover:scale-125 transition-transform duration-500"></div>
          <div className="flex items-center justify-between mb-4">
            <span className={`text-[9px] font-black uppercase tracking-widest px-2.5 py-1 rounded-md ${k.tagCls}`}>{k.tag}</span>
            <div className={`w-10 h-10 rounded-xl ${k.iconCls} flex items-center justify-center transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110`}>
              <k.icon className="w-5 h-5" />
            </div>
          </div>
          <div className={`text-3xl font-black tracking-tighter text-slate-900 dark:text-white ${k.valueCls || ''}`}>{k.value}</div>
          <div className="text-xs font-bold text-slate-500 dark:text-slate-400 mt-1">{k.sub}</div>
        </div>
      ))}
    </section>
  )
}

function MiniProgress({ w, cls, mt }) {
  return (
    <div className={`mini-progress ${mt || 'mt-1'}`}>
      <i style={{ width: w }} className={cls}></i>
    </div>
  )
}

function SegBar({ segs, h }) {
  return (
    <div className={`flex ${h || 'h-3.5'} rounded-full overflow-hidden mb-4`}>
      {segs.map((s, i) => (
        <div key={i} className={s.cls} style={{ width: s.w }}></div>
      ))}
    </div>
  )
}

function LegRow({ dot, label, sub, pct, pctCls }) {
  return (
    <div className="flex items-center gap-2.5">
      <span className={`w-2.5 h-2.5 rounded-full ${dot}`}></span>
      <div className="flex-1">
        <div className="text-[11px] font-bold text-slate-700 dark:text-slate-200">{label}</div>
        <div className="text-[10px] text-slate-400">{sub}</div>
      </div>
      <span className={`text-[11px] font-black ${pctCls}`}>{pct}</span>
    </div>
  )
}

function CardHead({ icon: Icon, iconCls, title, tag, tagCls, btn, live }) {
  return (
    <div className="px-5 py-4 border-b border-white/40 dark:border-slate-700/50 flex items-center justify-between gap-3 flex-wrap">
      <div className="flex items-center gap-2.5">
        {Icon && (
          <div className={`w-8 h-8 rounded-lg ${iconCls} flex items-center justify-center`}>
            <Icon className="w-4 h-4" />
          </div>
        )}
        {live && <span className="live-dot"></span>}
        <h2 className="text-sm font-extrabold text-slate-800 dark:text-slate-100">{title}</h2>
      </div>
      {tag && <span className={`tag ${tagCls}`}>{tag}</span>}
      {btn && btn}
    </div>
  )
}

function Table({ head, rows, empty }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-xs">
        <thead className="bg-white/40 dark:bg-slate-900/60 backdrop-blur-md text-slate-500 dark:text-slate-400 text-[10px] uppercase tracking-wider">
          <tr>{head.map((h, i) => <th key={i} className="px-5 py-3 font-semibold">{h}</th>)}</tr>
        </thead>
        <tbody className="divide-y divide-white/40 dark:divide-slate-700/50">
          {rows.map((row, i) => (
            <tr key={i} className="hover:bg-white/50 dark:hover:bg-slate-800/60 transition-colors">
              {row.map((cell, j) => (
                <td key={j} className={cell.tag ? 'px-5 py-3' : `px-5 py-3 ${cell.strong ? 'font-semibold text-slate-700 dark:text-slate-200' : 'text-slate-500 dark:text-slate-400'}`}>
                  {cell.tag ? <span className={`tag ${cell.cls}`}>{cell.v}</span> : cell.v}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function PhotoChip({ src, tag, tagCls, title, sub, h }) {
  return (
    <div className={`photo-chip ${h || 'min-h-[180px]'} fade-up`}>
      <img src={IMG[src] || src} alt={tag} loading="lazy" className="absolute inset-0" />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/95 via-slate-900/25 to-transparent"></div>
      <div className="absolute top-3 left-3"><span className={`tag ${tagCls}`}>{tag}</span></div>
      <div className="absolute bottom-3 left-4 right-4">
        <div className="text-white font-bold text-[13px]">{title}</div>
        <div className="text-white/70 text-[10px] mt-0.5">{sub}</div>
      </div>
    </div>
  )
}

function LogItem({ icon: Icon, iconCls, title, sub }) {
  return (
    <div className="flex items-start gap-3">
      <div className={`w-8 h-8 rounded-lg ${iconCls} flex items-center justify-center shrink-0`}>
        <Icon className="w-4 h-4" />
      </div>
      <div>
        <div className="text-[11px] font-semibold text-slate-700 dark:text-slate-200">{title}</div>
        <div className="text-[10px] text-slate-400">{sub}</div>
      </div>
    </div>
  )
}

function Foot({ text }) {
  return <footer className="pb-3 pt-1 text-center text-[10px] text-slate-400">PashuSahaya &#183; {text}</footer>
}

const tag = (v, cls, strong) => ({ v, cls, tag: true, strong })

/* ------------------------------------------------------------------ */
/* GIS Disease Surveillance Map                                       */
/* ------------------------------------------------------------------ */

const gisMarkers = [
  { pos: [25.05, 88.15], color: '#f43f5e', label: 'LSD-221', note: 'Severe', d: 'Malda' },
  { pos: [22.595, 88.263], color: '#f97316', label: 'FMD-087', note: 'High', d: 'Howrah' },
  { pos: [26.52, 88.72], color: '#f59e0b', label: 'PPR-112', note: 'Moderate', d: 'Jalpaiguri' },
  { pos: [23.24, 87.07], color: '#38bdf8', label: 'Anthrax-03', note: 'Watch', d: 'Bankura' },
  { pos: [24.17, 88.27], color: '#f59e0b', label: 'LSD-224', note: 'Moderate', d: 'Murshidabad' },
]

function GisMiniMap() {
  return (
    <MapContainer
      center={[25.0111, 88.1431]}
      zoom={6}
      className="h-full w-full"
      zoomControl={true}
      scrollWheelZoom={false}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {gisMarkers.map((m) => (
        <CircleMarker
          key={m.label}
          center={m.pos}
          radius={10}
          pathOptions={{ color: '#fff', weight: 1.5, fillColor: m.color, fillOpacity: 0.75 }}
        >
          <Tooltip direction="top" offset={[0, -6]} opacity={1}>
            <b>{m.label}</b> &#183; {m.d} &#183; {m.note}
          </Tooltip>
        </CircleMarker>
      ))}
      <Marker position={[25.0111, 88.1431]} icon={L.divIcon({ className: '', html: '<div class="relative w-3 h-3 rounded-full bg-rose-500 ring-4 ring-rose-200"></div>', iconSize: [12, 12], iconAnchor: [6, 6] })}>
        <Tooltip direction="top" offset={[0, -8]} opacity={1}><b>Hub</b> &#183; Malda belt</Tooltip>
      </Marker>
    </MapContainer>
  )
}

const signalBars = [38, 58, 44, 72, 54, 80, 63, 88, 70, 94, 82, 100]

function PaneGisMap() {
  return (
    <main className="w-full px-4 py-5 space-y-6">
      {/* HUD Header */}
      <div className="relative rounded-[2rem] overflow-hidden bg-[#0f172a] border border-slate-700 shadow-2xl p-6 md:p-10 mb-4 fade-up">
        {/* Animated grid background */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px]"></div>
        <div className="absolute top-0 left-0 right-0 h-[150%] bg-gradient-to-b from-blue-900/30 via-slate-900/10 to-slate-900 pointer-events-none"></div>
        <div className="absolute -right-20 -top-20 w-[500px] h-[500px] bg-emerald-600/20 rounded-full blur-[100px] pointer-events-none mix-blend-screen"></div>
        
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-4">
              <span className="inline-flex items-center gap-1.5 bg-rose-500/10 text-rose-400 border border-rose-500/30 text-[10px] md:text-xs font-black uppercase tracking-widest px-3 py-1.5 rounded-full backdrop-blur-md shadow-[0_0_15px_rgba(244,63,94,0.15)]">
                <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse"></span>
                LIVE SATELLITE LINK
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-slate-400 font-bold border border-slate-700 px-3 py-1.5 rounded-full bg-slate-800/50 backdrop-blur-md">Surveillance Grid v4.0</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight tracking-tighter drop-shadow-lg mb-2">
              National <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-200">GIS Command</span>
            </h1>
            <p className="mt-2 text-slate-300 text-sm md:text-base font-medium max-w-2xl leading-relaxed">
              Real-time epidemiological mapping, outbreak clusters, and live-tracked Mobile Vet Units (MVUs) across India.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
             <button className="inline-flex items-center gap-2 text-xs font-bold text-slate-300 bg-slate-800 border border-slate-600 px-5 py-3 rounded-xl hover:bg-slate-700 transition shadow-lg"><Download className="w-4 h-4 text-emerald-400" /> Export Data</button>
             <button className="inline-flex items-center gap-2 text-xs font-bold text-slate-900 bg-emerald-400 border border-emerald-300 px-5 py-3 rounded-xl hover:bg-emerald-300 transition shadow-[0_0_20px_rgba(52,211,153,0.3)] hover:-translate-y-0.5"><RefreshCw className="w-4 h-4" /> Sync Grid</button>
          </div>
        </div>
      </div>

      <KpiRow items={[
        { icon: Radar, tag: 'LIVE', tagCls: 'bg-rose-50 text-rose-600 dark:bg-rose-500/20 dark:text-rose-400 border border-rose-200 dark:border-rose-500/20', iconCls: 'bg-rose-50 text-rose-500 dark:bg-rose-500/20 dark:text-rose-400', value: '14', valueCls: 'text-rose-600 dark:text-rose-500', sub: 'Active Outbreak Clusters' },
        { icon: Layers, tag: 'COVERAGE', tagCls: 'bg-blue-50 text-blue-600 dark:bg-blue-500/20 dark:text-blue-400 border border-blue-200 dark:border-blue-500/20', iconCls: 'bg-blue-50 text-blue-500 dark:bg-blue-500/20 dark:text-blue-400', value: <><span className="text-3xl text-blue-600 dark:text-blue-500">736</span><span className="text-sm text-slate-400">/766</span></>, sub: 'Districts Monitored' },
        { icon: Flame, tag: 'ZONES', tagCls: 'bg-orange-50 text-orange-600 dark:bg-orange-500/20 dark:text-orange-400 border border-orange-200 dark:border-orange-500/20', iconCls: 'bg-orange-50 text-orange-500 dark:bg-orange-500/20 dark:text-orange-400', value: '38', valueCls: 'text-orange-600 dark:text-orange-500 pulse-border', sub: 'High-Risk Heat-Zones' },
        { icon: Truck, tag: 'FLEET', tagCls: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-500/20', iconCls: 'bg-emerald-50 text-emerald-500 dark:bg-emerald-500/20 dark:text-emerald-400', value: '1,962', valueCls: 'text-emerald-600 dark:text-emerald-500', sub: 'Active Mobile Vet Units' },
      ]} />

      <section className="grid lg:grid-cols-4 gap-6">
        <div className="lg:col-span-3 relative rounded-[2rem] overflow-hidden border-2 border-white dark:border-slate-800 shadow-[0_15px_50px_rgba(0,0,0,0.12)] min-h-[500px] bg-slate-100 dark:bg-slate-900 group fade-up">
          <div className="absolute inset-0"><GisMiniMap /></div>
          
          {/* Glassmorphic Map Overlays */}
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-slate-900/90 to-transparent pointer-events-none"></div>
          
          <div className="absolute top-5 left-5 flex flex-col items-start gap-3 z-10 pointer-events-none">
            <div className="bg-slate-900/85 backdrop-blur-xl border border-slate-700/50 p-1.5 rounded-2xl flex items-center gap-1 shadow-2xl pointer-events-auto">
              <span className="text-[11px] font-bold text-white bg-rose-500 px-4 py-2.5 rounded-xl shadow-[0_0_15px_rgba(244,63,94,0.4)] flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-white animate-pulse"></span> Outbreaks
              </span>
              <span className="text-[11px] font-bold text-slate-300 px-4 py-2.5 rounded-xl hover:bg-slate-800 transition cursor-pointer">Vectors</span>
              <span className="text-[11px] font-bold text-slate-300 px-4 py-2.5 rounded-xl hover:bg-slate-800 transition cursor-pointer">MVU Fleet</span>
            </div>
          </div>
          
          <div className="absolute bottom-5 left-5 right-5 z-[500]">
            <div className="flex flex-col md:flex-row items-end justify-between gap-4">
              <div className="bg-slate-900/85 backdrop-blur-xl border border-slate-700 p-5 rounded-2xl max-w-sm shadow-2xl pointer-events-auto transition-transform hover:-translate-y-1">
                <div className="text-emerald-400 font-black text-sm flex items-center gap-2 mb-1.5 tracking-wide uppercase">
                  <Activity size={16} /> National Status Overview
                </div>
                <div className="text-slate-300 text-xs leading-relaxed font-medium">
                  Severe outbreaks contained in Eastern Belt. Live movement protocols engaged for <strong className="text-white text-sm bg-slate-800 px-1.5 py-0.5 rounded">38</strong> high-risk zones.
                </div>
              </div>
              
              <div className="flex items-center gap-2 bg-slate-900/85 backdrop-blur-xl border border-slate-700 rounded-2xl p-2 shadow-2xl pointer-events-auto">
                <span className="flex items-center gap-2 text-[11px] font-semibold text-slate-300 px-3 py-1.5 hover:bg-slate-800 rounded-xl transition cursor-pointer"><span className="w-2.5 h-2.5 rounded-full bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.6)]"></span> Severe <span className="font-black text-white ml-1">14</span></span>
                <span className="flex items-center gap-2 text-[11px] font-semibold text-slate-300 px-3 py-1.5 hover:bg-slate-800 rounded-xl transition cursor-pointer"><span className="w-2.5 h-2.5 rounded-full bg-orange-500 shadow-[0_0_8px_rgba(249,115,22,0.6)]"></span> High <span className="font-black text-white ml-1">21</span></span>
                <span className="flex items-center gap-2 text-[11px] font-semibold text-slate-300 px-3 py-1.5 hover:bg-slate-800 rounded-xl transition cursor-pointer"><span className="w-2.5 h-2.5 rounded-full bg-sky-400 shadow-[0_0_8px_rgba(56,189,248,0.6)]"></span> Watch <span className="font-black text-white ml-1">03</span></span>
              </div>
            </div>
          </div>
        </div>

        <div className="kpi-card bg-white/60 dark:bg-slate-800/60 backdrop-blur-2xl border border-white dark:border-slate-700/50 p-6 flex flex-col gap-5 rounded-[2rem] shadow-[0_8px_30px_rgba(0,0,0,0.06)] hover:-translate-y-1 transition-transform fade-up">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-widest flex items-center gap-2">
                <Activity size={16} className="text-blue-500" /> Signal Health
              </span>
              <span className="tag bg-blue-50 text-blue-600 dark:bg-blue-500/20 dark:text-blue-400 border border-blue-200 dark:border-blue-500/30">92%</span>
            </div>
            <div className="flex items-end gap-2 h-24">
              {[60, 45, 80, 55, 90, 75, 85, 95].map((h, i) => (
                <div key={i} className={`flex-1 rounded-t-lg transition-all duration-500 hover:opacity-80 ${h >= 85 ? 'bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.3)]' : h >= 70 ? 'bg-blue-400' : 'bg-slate-300 dark:bg-slate-600'}`} style={{ height: h + '%' }}></div>
              ))}
            </div>
            <div className="flex justify-between text-[10px] font-bold text-slate-400 mt-3">
              <span>00:00</span><span>06:00</span><span>12:00</span><span>18:00</span><span>Now</span>
            </div>
          </div>
          
          <div className="rounded-2xl bg-white dark:bg-slate-900/50 border border-slate-100 dark:border-slate-700 p-5 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold text-slate-500 dark:text-slate-400">Sensors Online</span>
              <span className="text-lg font-black text-slate-800 dark:text-white stat-ticker">12,408</span>
            </div>
            <div className="h-2 w-full bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
              <div className="h-full bg-emerald-500 w-[96%] rounded-full shadow-[0_0_8px_rgba(16,185,129,0.8)]"></div>
            </div>
            <div className="text-[10px] font-bold text-slate-400 mt-3">96.1% of field nodes reporting</div>
          </div>
          
          <div className="grid grid-cols-2 gap-3 mt-auto">
            <div className="rounded-2xl bg-white dark:bg-slate-900/50 border border-slate-100 dark:border-slate-700 p-4 shadow-sm">
              <div className="text-[10px] font-bold text-slate-500 dark:text-slate-400 mb-1">Last Sync</div>
              <div className="text-sm font-black text-slate-800 dark:text-white stat-ticker flex items-center gap-1.5">
                <RefreshCw size={12} className="animate-spin text-emerald-500" /> 12s ago
              </div>
            </div>
            <div className="rounded-2xl bg-white dark:bg-slate-900/50 border border-slate-100 dark:border-slate-700 p-4 shadow-sm">
              <div className="text-[10px] font-bold text-slate-500 dark:text-slate-400 mb-1">Tx / min</div>
              <div className="text-sm font-black text-slate-800 dark:text-white stat-ticker">1,284</div>
            </div>
          </div>
        </div>
      </section>

      <section className="grid lg:grid-cols-5 gap-6">
        <div className="lg:col-span-3 kpi-card bg-white/60 dark:bg-slate-800/40 backdrop-blur-2xl border border-white dark:border-slate-700/50 p-6 md:p-8 rounded-[2rem] shadow-[0_8px_30px_rgba(0,0,0,0.06)] fade-up">
          <div className="flex items-center justify-between mb-6 border-b border-slate-200 dark:border-slate-700/50 pb-5">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-orange-50 dark:bg-orange-500/10 text-orange-600 dark:text-orange-500 flex items-center justify-center shadow-[0_0_15px_rgba(249,115,22,0.15)]"><Flame className="w-6 h-6" /></div>
              <h2 className="text-lg font-black text-slate-800 dark:text-white">High-Risk Districts</h2>
            </div>
            <span className="tag bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 text-[10px] px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm font-bold">Updated Realtime</span>
          </div>
          <div className="space-y-4">
            {[
              { d: 'Malda', val: '92', vCls: 'text-rose-600 dark:text-rose-500', w: '92%', bar: 'bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.5)]', sTag: 'Severe', sCls: 'bg-rose-50 dark:bg-rose-500/10 text-rose-700 dark:text-rose-500 border border-rose-200 dark:border-rose-500/20' },
              { d: 'Howrah', val: '78', vCls: 'text-orange-600 dark:text-orange-500', w: '78%', bar: 'bg-orange-500 shadow-[0_0_8px_rgba(249,115,22,0.5)]', sTag: 'High', sCls: 'bg-orange-50 dark:bg-orange-500/10 text-orange-700 dark:text-orange-500 border border-orange-200 dark:border-orange-500/20' },
              { d: 'Jalpaiguri', val: '65', vCls: 'text-amber-600 dark:text-amber-500', w: '65%', bar: 'bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.5)]', sTag: 'Moderate', sCls: 'bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-500 border border-amber-200 dark:border-amber-500/20' },
              { d: 'Bankura', val: '42', vCls: 'text-sky-600 dark:text-sky-500', w: '42%', bar: 'bg-sky-400 shadow-[0_0_8px_rgba(56,189,248,0.5)]', sTag: 'Watch', sCls: 'bg-sky-50 dark:bg-sky-500/10 text-sky-700 dark:text-sky-500 border border-sky-200 dark:border-sky-500/20' },
            ].map((r, i) => (
              <div key={i} className="flex items-center gap-4 group hover:bg-white dark:hover:bg-slate-800/80 p-3 rounded-2xl transition cursor-pointer hover:shadow-md border border-transparent hover:border-slate-200 dark:hover:border-slate-700">
                <div className="w-24 font-bold text-slate-700 dark:text-slate-300 text-sm group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition">{r.d}</div>
                <div className="flex-1">
                  <div className="h-2.5 w-full bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden shadow-inner">
                    <div className={`h-full rounded-full ${r.bar}`} style={{ width: r.w }}></div>
                  </div>
                </div>
                <div className={`w-16 text-right font-black text-lg tracking-tight ${r.vCls}`}>{r.val}<span className="text-[10px] text-slate-400 ml-0.5">pts</span></div>
                <div className="w-24 text-right"><span className={`text-[10px] font-black uppercase tracking-wider px-3 py-1.5 rounded-lg ${r.sCls}`}>{r.sTag}</span></div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2 kpi-card bg-white/60 dark:bg-slate-800/40 backdrop-blur-2xl border border-white dark:border-slate-700/50 p-6 md:p-8 rounded-[2rem] shadow-[0_8px_30px_rgba(0,0,0,0.06)] fade-up flex flex-col relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-violet-500/10 rounded-bl-full -z-10 transition-transform group-hover:scale-110"></div>
          
          <div className="flex items-center gap-4 mb-6 border-b border-slate-200 dark:border-slate-700/50 pb-5">
            <div className="w-12 h-12 rounded-2xl bg-violet-50 dark:bg-violet-500/10 text-violet-600 dark:text-violet-500 flex items-center justify-center shadow-[0_0_15px_rgba(139,92,246,0.15)]"><Truck className="w-6 h-6" /></div>
            <h2 className="text-lg font-black text-slate-800 dark:text-white">Active MVU Fleet</h2>
          </div>
          
          <div className="flex-1 flex flex-col justify-center items-center text-center space-y-6 z-10">
            <div className="relative">
              <div className="absolute inset-0 bg-violet-500 rounded-full blur-2xl opacity-30 animate-pulse"></div>
              <img src="https://images.unsplash.com/photo-1519003722824-194d4455a60c?q=80&w=2074&auto=format&fit=crop" alt="MVU" className="relative w-56 h-36 object-cover rounded-3xl shadow-2xl border-4 border-white dark:border-slate-800" />
              <div className="absolute -bottom-4 -right-4 bg-white dark:bg-slate-800 rounded-2xl p-2.5 shadow-xl border border-slate-100 dark:border-slate-700 transition-transform hover:scale-110">
                <div className="bg-emerald-50 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400 w-10 h-10 rounded-xl flex items-center justify-center"><Navigation className="w-5 h-5" /></div>
              </div>
            </div>
            <div className="pt-2">
              <div className="text-4xl font-black text-slate-800 dark:text-white tracking-tighter">1,962</div>
              <p className="text-[11px] font-black text-slate-500 dark:text-slate-400 uppercase tracking-widest mt-1">Units Currently En Route</p>
            </div>
            <button className="w-full bg-slate-900 dark:bg-emerald-500 text-white dark:text-slate-900 font-bold py-4 rounded-2xl hover:bg-slate-800 dark:hover:bg-emerald-400 transition-all shadow-[0_10px_25px_rgba(0,0,0,0.15)] dark:shadow-[0_10px_25px_rgba(16,185,129,0.3)] hover:-translate-y-1 text-sm uppercase tracking-wider">
              Access Fleet Tracker
            </button>
          </div>
        </div>
      </section>
    </main>
  )
}
function PaneNadcp() {
  return (
    <main className="w-full px-4 py-5 space-y-6">
      {/* Medical/Vaccine HUD Header */}
      <div className="relative rounded-[2rem] overflow-hidden bg-[#022c22] border border-emerald-800/50 shadow-2xl p-6 md:p-10 mb-4 fade-up">
        {/* Animated medical grid background */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(16,185,129,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(16,185,129,0.04)_1px,transparent_1px)] bg-[size:30px_30px]"></div>
        <div className="absolute top-0 left-0 right-0 h-[150%] bg-gradient-to-b from-emerald-900/40 via-[#022c22]/50 to-[#022c22] pointer-events-none"></div>
        <div className="absolute -left-20 -top-20 w-[400px] h-[400px] bg-teal-600/20 rounded-full blur-[80px] pointer-events-none mix-blend-screen"></div>
        <div className="absolute -right-20 bottom-0 w-[400px] h-[400px] bg-emerald-500/10 rounded-full blur-[80px] pointer-events-none mix-blend-screen"></div>
        
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-4">
              <span className="inline-flex items-center gap-1.5 bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-[10px] md:text-xs font-black uppercase tracking-widest px-3 py-1.5 rounded-full backdrop-blur-md shadow-[0_0_15px_rgba(16,185,129,0.2)]">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                LIVE VACCINATION DRIVE
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-emerald-100/50 font-bold border border-emerald-800/50 px-3 py-1.5 rounded-full bg-emerald-900/30 backdrop-blur-md">NADCP Phase 4</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight tracking-tighter drop-shadow-lg mb-2">
              National <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300">Immunization</span>
            </h1>
            <p className="mt-2 text-emerald-100/70 text-sm md:text-base font-medium max-w-2xl leading-relaxed">
              National Animal Disease Control Programme - round-wise FMD & Brucellosis coverage, dose logs, and predictive immunity tracking down to the farm level.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
             <button className="inline-flex items-center gap-2 text-xs font-bold text-emerald-100 bg-emerald-900/50 border border-emerald-700/50 px-5 py-3 rounded-xl hover:bg-emerald-800/80 transition shadow-lg"><Download className="w-4 h-4 text-emerald-400" /> Export Logs</button>
             <button className="inline-flex items-center gap-2 text-xs font-bold text-[#022c22] bg-emerald-400 border border-emerald-300 px-5 py-3 rounded-xl hover:bg-emerald-300 transition shadow-[0_0_20px_rgba(52,211,153,0.3)] hover:-translate-y-0.5"><Bell className="w-4 h-4" /> Issue Reminders</button>
          </div>
        </div>
      </div>

      <KpiRow items={[
        { icon: Syringe, tag: 'ADMINISTERED', tagCls: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-500/20', iconCls: 'bg-emerald-50 text-emerald-500 dark:bg-emerald-500/20 dark:text-emerald-400', value: '1.24Cr', valueCls: 'text-emerald-600 dark:text-emerald-400 drop-shadow-md', sub: 'Doses Logged' },
        { icon: Layers, tag: 'ROUNDS', tagCls: 'bg-blue-50 text-blue-600 dark:bg-blue-500/20 dark:text-blue-400 border border-blue-200 dark:border-blue-500/20', iconCls: 'bg-blue-50 text-blue-500 dark:bg-blue-500/20 dark:text-blue-400', value: 'Phase 4', valueCls: 'text-blue-600 dark:text-blue-400', sub: 'Active FMD Campaign' },
        { icon: ShieldCheck, tag: 'COVERAGE', tagCls: 'bg-teal-50 text-teal-600 dark:bg-teal-500/20 dark:text-teal-400 border border-teal-200 dark:border-teal-500/20', iconCls: 'bg-teal-50 text-teal-500 dark:bg-teal-500/20 dark:text-teal-400', value: '646', valueCls: 'text-teal-600 dark:text-teal-400', sub: 'Districts Reached 80%+' },
        { icon: Clock, tag: 'BOOSTERS', tagCls: 'bg-amber-50 text-amber-600 dark:bg-amber-500/20 dark:text-amber-400 border border-amber-200 dark:border-amber-500/20', iconCls: 'bg-amber-50 text-amber-500 dark:bg-amber-500/20 dark:text-amber-400', value: '18K', valueCls: 'text-amber-600 dark:text-amber-500 pulse-border', sub: 'Critical Doses Due' },
      ]} />

      <section className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 kpi-card bg-white/60 dark:bg-slate-800/40 backdrop-blur-2xl border border-white dark:border-slate-700/50 p-6 md:p-8 rounded-[2rem] shadow-[0_8px_30px_rgba(0,0,0,0.06)] fade-up">
          <div className="flex items-center justify-between mb-8 border-b border-slate-200 dark:border-slate-700/50 pb-5">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-500 flex items-center justify-center shadow-[0_0_15px_rgba(16,185,129,0.15)]"><BarChart3 className="w-6 h-6" /></div>
              <div>
                <h2 className="text-lg font-black text-slate-800 dark:text-white">Round-wise Coverage</h2>
                <p className="text-[11px] text-slate-500 font-semibold mt-0.5 uppercase tracking-wider">FMD Immunization Progress</p>
              </div>
            </div>
            <span className="flex items-center gap-2"><span className="live-dot"></span><span className="tag bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-500/30 px-3 py-1.5 font-bold shadow-sm">R4 LIVE</span></span>
          </div>
          
          <div className="flex items-end gap-4 md:gap-8 h-56 mt-4 relative">
            {/* Target Line */}
            <div className="absolute top-[10%] left-0 right-0 border-t border-dashed border-emerald-500/30 dark:border-emerald-500/50 z-0">
               <span className="absolute -top-5 right-0 text-[10px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-slate-800 px-2 py-0.5 rounded shadow-sm">90% Target</span>
            </div>
            
            {[
              { v: '62%', h: '62%', bar: 'bg-gradient-to-t from-slate-400 to-slate-300 dark:from-slate-700 dark:to-slate-500 shadow-sm', l: 'Round 1', l2: 'Baseline', lCls: 'text-slate-500 dark:text-slate-400', tCls: 'text-slate-600 dark:text-slate-300' },
              { v: '74%', h: '74%', bar: 'bg-gradient-to-t from-blue-600 to-blue-400 shadow-[0_0_15px_rgba(59,130,246,0.2)]', l: 'Round 2', l2: 'South Focus', lCls: 'text-slate-500 dark:text-slate-400', tCls: 'text-slate-600 dark:text-slate-300' },
              { v: '81%', h: '81%', bar: 'bg-gradient-to-t from-teal-600 to-teal-400 shadow-[0_0_15px_rgba(20,184,166,0.3)]', l: 'Round 3', l2: 'National Expansion', lCls: 'text-slate-500 dark:text-slate-400', tCls: 'text-slate-600 dark:text-slate-300' },
              { v: '84.6%', h: '86%', bar: 'bg-gradient-to-t from-emerald-600 to-emerald-300 shadow-[0_0_20px_rgba(16,185,129,0.5)] bar-anim shimmer border-t-2 border-white dark:border-emerald-100', l: 'Round 4', l2: 'Live Campaign', lCls: 'font-black text-emerald-600 dark:text-emerald-400', tCls: 'text-emerald-600 dark:text-emerald-400 font-black text-lg drop-shadow-md' },
            ].map((b, i) => (
              <div key={i} className="flex-1 h-full flex flex-col items-center justify-end gap-2 group z-10">
                <div className={`transition-all duration-300 group-hover:-translate-y-2 font-bold ${b.tCls}`}>{b.v}</div>
                <div className="w-full max-w-[60px] md:max-w-[80px] rounded-t-xl transition-all duration-500 group-hover:opacity-90 relative overflow-hidden flex-shrink-0" style={{ height: b.h }}>
                  <div className={`absolute inset-0 ${b.bar}`}></div>
                </div>
                <div className="text-center mt-2">
                  <div className={`text-[11px] uppercase tracking-wider ${b.lCls}`}>{b.l}</div>
                  <div className="text-[10px] text-slate-400 font-medium hidden sm:block mt-0.5">{b.l2}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="kpi-card bg-white/60 dark:bg-slate-800/40 backdrop-blur-2xl border border-white dark:border-slate-700/50 p-6 md:p-8 rounded-[2rem] shadow-[0_8px_30px_rgba(0,0,0,0.06)] fade-up flex flex-col gap-6">
          <div className="flex items-center gap-3 border-b border-slate-200 dark:border-slate-700/50 pb-4">
             <div className="w-10 h-10 rounded-xl bg-sky-50 dark:bg-sky-500/10 text-sky-600 dark:text-sky-400 flex items-center justify-center"><ShieldCheck className="w-5 h-5" /></div>
             <h2 className="text-base font-black text-slate-800 dark:text-white">Immunity Targets</h2>
          </div>
          
          <div className="space-y-6">
            {[
              { l: 'FMD Coverage', v: '88%', w: '88%', c: 'bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]', desc: 'Foot & Mouth Disease' },
              { l: 'Brucellosis', v: '72%', w: '72%', c: 'bg-sky-500 shadow-[0_0_10px_rgba(14,165,233,0.5)]', desc: 'Female Calf Protection' },
              { l: 'Booster On Time', v: '64%', w: '64%', c: 'bg-amber-500 shadow-[0_0_10px_rgba(245,158,11,0.5)]', desc: 'Critical Schedule Adherence' },
            ].map((p, i) => (
              <div key={i} className="group cursor-pointer">
                <div className="flex justify-between text-sm font-bold text-slate-700 dark:text-slate-200 mb-1">
                  <span>{p.l}</span>
                  <span className="text-slate-900 dark:text-white">{p.v}</span>
                </div>
                <div className="text-[10px] text-slate-400 mb-2">{p.desc}</div>
                <div className="h-2 w-full bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden shadow-inner">
                  <div className={`h-full rounded-full transition-all duration-1000 ${p.c}`} style={{ width: p.w }}></div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-auto pt-4 border-t border-slate-200 dark:border-slate-700/50">
             <div className="flex items-center justify-between p-3 bg-emerald-50 dark:bg-emerald-500/10 rounded-xl border border-emerald-100 dark:border-emerald-500/20">
               <div className="flex items-center gap-2">
                 <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                 <span className="text-xs font-bold text-emerald-700 dark:text-emerald-300">Phase 4 Target</span>
               </div>
               <span className="text-xs font-black text-emerald-800 dark:text-emerald-100">100% by Dec</span>
             </div>
          </div>
        </div>
      </section>
      
      {/* Live Vaccination Logs (New Section) */}
      <section className="kpi-card bg-white/60 dark:bg-slate-800/40 backdrop-blur-2xl border border-white dark:border-slate-700/50 p-6 md:p-8 rounded-[2rem] shadow-[0_8px_30px_rgba(0,0,0,0.06)] fade-up overflow-hidden relative">
         <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-bl-full pointer-events-none"></div>
         <div className="flex items-center justify-between mb-6 border-b border-slate-200 dark:border-slate-700/50 pb-4 relative z-10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 flex items-center justify-center"><Activity className="w-5 h-5" /></div>
              <h2 className="text-lg font-black text-slate-800 dark:text-white">Real-time Dose Logs</h2>
            </div>
            <span className="tag bg-rose-50 text-rose-600 border border-rose-200 dark:bg-rose-500/20 dark:border-rose-500/30 flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse"></span> INCOMING</span>
         </div>
         
         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 relative z-10">
           {[
             { id: '#VX-8832', animal: 'Bovine (Cow)', loc: 'Karnal, Haryana', status: 'Success', time: 'Just now' },
             { id: '#VX-8831', animal: 'Caprine (Goat)', loc: 'Pune, Maharashtra', status: 'Success', time: '2m ago' },
             { id: '#VX-8830', animal: 'Bovine (Buffalo)', loc: 'Anand, Gujarat', status: 'Success', time: '5m ago' },
             { id: '#VX-8829', animal: 'Ovine (Sheep)', loc: 'Bikaner, Rajasthan', status: 'Pending Sync', time: '12m ago', pending: true }
           ].map((log, i) => (
             <div key={i} className="bg-white/80 dark:bg-slate-900/50 backdrop-blur border border-slate-100 dark:border-slate-700 p-4 rounded-2xl shadow-sm hover:shadow-md transition hover:-translate-y-1 cursor-default group">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{log.id}</span>
                  <span className={`text-[9px] font-bold px-2 py-1 rounded-md ${log.pending ? 'bg-amber-50 text-amber-600 dark:bg-amber-500/20 dark:text-amber-400' : 'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400'}`}>{log.status}</span>
                </div>
                <div className="font-bold text-slate-800 dark:text-slate-200 text-sm mb-1 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">{log.animal}</div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-1"><MapPin size={10} /> {log.loc}</div>
                <div className="mt-3 text-[10px] text-slate-400 flex items-center gap-1"><Clock size={10} /> {log.time}</div>
             </div>
           ))}
         </div>
      </section>
    </main>
  )
}
function PaneOutbreak() {
  return (
    <main className="w-full px-4 py-5 space-y-6">
      {/* Threat Command HUD Header */}
      <div className="relative rounded-[2rem] overflow-hidden bg-[#2a0808] border border-rose-800/50 shadow-2xl p-6 md:p-10 mb-4 fade-up group">
        {/* Animated warning grid background */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(244,63,94,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(244,63,94,0.05)_1px,transparent_1px)] bg-[size:30px_30px]"></div>
        <div className="absolute top-0 left-0 right-0 h-[150%] bg-gradient-to-b from-rose-900/40 via-[#2a0808]/50 to-[#2a0808] pointer-events-none"></div>
        <div className="absolute -left-20 -top-20 w-[400px] h-[400px] bg-red-600/20 rounded-full blur-[80px] pointer-events-none mix-blend-screen group-hover:bg-red-500/30 transition-colors duration-1000"></div>
        <div className="absolute -right-20 bottom-0 w-[400px] h-[400px] bg-rose-500/10 rounded-full blur-[80px] pointer-events-none mix-blend-screen"></div>
        
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-red-500 to-transparent opacity-50"></div>
        
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-4">
              <span className="inline-flex items-center gap-1.5 bg-red-500/20 text-red-400 border border-red-500/30 text-[10px] md:text-xs font-black uppercase tracking-widest px-3 py-1.5 rounded-full backdrop-blur-md shadow-[0_0_15px_rgba(239,68,68,0.3)]">
                <span className="w-2 h-2 rounded-full bg-red-500 animate-ping"></span>
                ACTIVE THREAT PROTOCOL
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-red-100/50 font-bold border border-red-800/50 px-3 py-1.5 rounded-full bg-red-900/30 backdrop-blur-md">Level 4</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight tracking-tighter drop-shadow-lg mb-2">
              Outbreak <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-rose-300">Command</span>
            </h1>
            <p className="mt-2 text-rose-100/70 text-sm md:text-base font-medium max-w-2xl leading-relaxed">
              Real-time triaged disease signals. Critical alerts automatically push to district commanders and field response units for immediate containment.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
             <button className="inline-flex items-center gap-2 text-xs font-bold text-rose-100 bg-rose-900/50 border border-rose-700/50 px-5 py-3 rounded-xl hover:bg-rose-800/80 transition shadow-lg"><Filter className="w-4 h-4 text-rose-400" /> Filter Alerts</button>
             <button className="inline-flex items-center gap-2 text-xs font-bold text-[#2a0808] bg-red-500 border border-red-400 px-5 py-3 rounded-xl hover:bg-red-400 transition shadow-[0_0_20px_rgba(239,68,68,0.4)] hover:-translate-y-0.5"><Siren className="w-4 h-4 animate-pulse" /> Dispatch Units</button>
          </div>
        </div>
      </div>

      <KpiRow items={[
        { icon: AlertTriangle, tag: 'CRITICAL', tagCls: 'bg-red-50 text-red-600 dark:bg-red-500/20 dark:text-red-400 border border-red-200 dark:border-red-500/20', iconCls: 'bg-red-50 text-red-500 dark:bg-red-500/20 dark:text-red-400', value: '5', valueCls: 'text-red-600 dark:text-red-500 drop-shadow-[0_0_8px_rgba(239,68,68,0.5)]', sub: 'Active Level 4 Alerts' },
        { icon: ShieldAlert, tag: 'MODERATE', tagCls: 'bg-orange-50 text-orange-600 dark:bg-orange-500/20 dark:text-orange-400 border border-orange-200 dark:border-orange-500/20', iconCls: 'bg-orange-50 text-orange-500 dark:bg-orange-500/20 dark:text-orange-400', value: '6', valueCls: 'text-orange-600 dark:text-orange-400', sub: 'High Risk Zones' },
        { icon: Eye, tag: 'WATCH', tagCls: 'bg-amber-50 text-amber-600 dark:bg-amber-500/20 dark:text-amber-400 border border-amber-200 dark:border-amber-500/20', iconCls: 'bg-amber-50 text-amber-500 dark:bg-amber-500/20 dark:text-amber-400', value: '3', valueCls: 'text-amber-600 dark:text-amber-500', sub: 'Monitoring' },
        { icon: Radar, tag: 'RESPONSE', tagCls: 'bg-sky-50 text-sky-600 dark:bg-sky-500/20 dark:text-sky-400 border border-sky-200 dark:border-sky-500/20', iconCls: 'bg-sky-50 text-sky-500 dark:bg-sky-500/20 dark:text-sky-400', value: '<2h', valueCls: 'text-sky-600 dark:text-sky-500', sub: 'Avg Dispatch Time' },
      ]} />

      <section className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 kpi-card bg-white/60 dark:bg-slate-800/40 backdrop-blur-2xl border border-white dark:border-slate-700/50 p-6 md:p-8 rounded-[2rem] shadow-[0_8px_30px_rgba(0,0,0,0.06)] fade-up flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-8 border-b border-slate-200 dark:border-slate-700/50 pb-5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-rose-50 dark:bg-rose-500/10 text-rose-600 dark:text-rose-500 flex items-center justify-center shadow-[0_0_15px_rgba(244,63,94,0.15)]"><Activity className="w-5 h-5" /></div>
                <h2 className="text-base font-black text-slate-800 dark:text-white">Threat Mix</h2>
              </div>
              <span className="tag bg-red-100 dark:bg-red-500/20 text-red-700 dark:text-red-400 border border-red-200 dark:border-red-500/30 px-3 py-1 font-bold shadow-sm">14 Live</span>
            </div>
            
            <div className="mb-8">
              <div className="h-4 w-full flex rounded-full overflow-hidden shadow-inner border border-white/50 dark:border-slate-700/50">
                <div className="bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.8)] z-30" style={{ width: '36%' }}></div>
                <div className="bg-orange-500 shadow-[0_0_10px_rgba(249,115,22,0.8)] z-20" style={{ width: '21%' }}></div>
                <div className="bg-amber-400 shadow-[0_0_10px_rgba(251,191,36,0.8)] z-10" style={{ width: '27%' }}></div>
                <div className="bg-slate-300 dark:bg-slate-600" style={{ width: '16%' }}></div>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-red-50 dark:bg-red-500/5 border border-red-100 dark:border-red-500/10 p-3 rounded-xl">
              <div className="flex items-center gap-2 mb-1"><span className="w-2.5 h-2.5 rounded-full bg-red-500 shadow-[0_0_5px_rgba(239,68,68,0.8)]"></span><span className="text-[11px] font-bold text-slate-600 dark:text-slate-300">Critical</span></div>
              <div className="text-xl font-black text-red-600 dark:text-red-400">36% <span className="text-[10px] text-slate-400 font-medium ml-1">5 alerts</span></div>
            </div>
            <div className="bg-orange-50 dark:bg-orange-500/5 border border-orange-100 dark:border-orange-500/10 p-3 rounded-xl">
              <div className="flex items-center gap-2 mb-1"><span className="w-2.5 h-2.5 rounded-full bg-orange-500 shadow-[0_0_5px_rgba(249,115,22,0.8)]"></span><span className="text-[11px] font-bold text-slate-600 dark:text-slate-300">High</span></div>
              <div className="text-xl font-black text-orange-600 dark:text-orange-400">21% <span className="text-[10px] text-slate-400 font-medium ml-1">3 alerts</span></div>
            </div>
            <div className="bg-amber-50 dark:bg-amber-500/5 border border-amber-100 dark:border-amber-500/10 p-3 rounded-xl">
              <div className="flex items-center gap-2 mb-1"><span className="w-2.5 h-2.5 rounded-full bg-amber-400 shadow-[0_0_5px_rgba(251,191,36,0.8)]"></span><span className="text-[11px] font-bold text-slate-600 dark:text-slate-300">Moderate</span></div>
              <div className="text-xl font-black text-amber-600 dark:text-amber-400">27% <span className="text-[10px] text-slate-400 font-medium ml-1">6 alerts</span></div>
            </div>
            <div className="bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/50 p-3 rounded-xl">
              <div className="flex items-center gap-2 mb-1"><span className="w-2.5 h-2.5 rounded-full bg-slate-400"></span><span className="text-[11px] font-bold text-slate-600 dark:text-slate-300">Watch</span></div>
              <div className="text-xl font-black text-slate-600 dark:text-slate-400">16% <span className="text-[10px] text-slate-400 font-medium ml-1">3 alerts</span></div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 grid sm:grid-cols-2 gap-6">
          {/* Critical Alert Card 1 */}
          <div className="relative group kpi-card bg-white/70 dark:bg-slate-800/60 backdrop-blur-2xl border-l-4 border-l-red-500 border-t border-b border-r border-slate-200 dark:border-slate-700/50 p-6 rounded-2xl shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/5 rounded-bl-full -z-10 transition-transform group-hover:scale-125"></div>
            <div className="absolute top-4 right-4 bg-red-100 dark:bg-red-500/20 border border-red-200 dark:border-red-500/30 px-3 py-1 rounded-lg text-[9px] font-black tracking-widest text-red-600 dark:text-red-400 flex items-center gap-1.5 shadow-sm">
               <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse"></span> SEVERE
            </div>
            
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-xl bg-red-50 dark:bg-red-500/10 text-red-600 flex items-center justify-center"><AlertTriangle className="w-5 h-5" /></div>
              <div>
                <h3 className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-wider">LSD-221</h3>
                <p className="text-[10px] font-bold text-slate-500 flex items-center gap-1"><MapPin size={10}/> Malda District</p>
              </div>
            </div>
            
            <div className="mt-4 p-3 bg-red-50/50 dark:bg-slate-900/50 rounded-xl border border-red-100 dark:border-slate-700/50">
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
                <span className="font-bold text-slate-800 dark:text-white">Lumpy Skin Disease</span> outbreak. ~1,240 cattle exposed in the containment perimeter.
              </p>
            </div>
            
            <div className="mt-5 flex items-center justify-between">
              <div className="flex items-center gap-2 text-[10px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10 px-3 py-1.5 rounded-lg border border-emerald-100 dark:border-emerald-500/20">
                <Syringe className="w-3.5 h-3.5" /> MVU Dispatched
              </div>
              <span className="text-[10px] text-slate-400 font-bold">12m ago</span>
            </div>
          </div>

          {/* Critical Alert Card 2 */}
          <div className="relative group kpi-card bg-white/70 dark:bg-slate-800/60 backdrop-blur-2xl border-l-4 border-l-red-500 border-t border-b border-r border-slate-200 dark:border-slate-700/50 p-6 rounded-2xl shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/5 rounded-bl-full -z-10 transition-transform group-hover:scale-125"></div>
            <div className="absolute top-4 right-4 bg-red-100 dark:bg-red-500/20 border border-red-200 dark:border-red-500/30 px-3 py-1 rounded-lg text-[9px] font-black tracking-widest text-red-600 dark:text-red-400 flex items-center gap-1.5 shadow-sm">
               <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse"></span> SEVERE
            </div>
            
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-xl bg-red-50 dark:bg-red-500/10 text-red-600 flex items-center justify-center"><AlertTriangle className="w-5 h-5" /></div>
              <div>
                <h3 className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-wider">FMD-087</h3>
                <p className="text-[10px] font-bold text-slate-500 flex items-center gap-1"><MapPin size={10}/> Howrah District</p>
              </div>
            </div>
            
            <div className="mt-4 p-3 bg-red-50/50 dark:bg-slate-900/50 rounded-xl border border-red-100 dark:border-slate-700/50">
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
                <span className="font-bold text-slate-800 dark:text-white">Foot & Mouth Disease</span> cluster. 3 adjacent farms quarantined instantly.
              </p>
            </div>
            
            <div className="mt-5 flex items-center justify-between">
              <div className="flex items-center gap-2 text-[10px] font-bold text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-500/10 px-3 py-1.5 rounded-lg border border-rose-100 dark:border-rose-500/20">
                <Lock className="w-3.5 h-3.5" /> Zone Enforced
              </div>
              <span className="text-[10px] text-slate-400 font-bold">25m ago</span>
            </div>
          </div>
          
          {/* High Alert Card 3 */}
          <div className="relative group kpi-card bg-white/70 dark:bg-slate-800/60 backdrop-blur-2xl border-l-4 border-l-orange-500 border-t border-b border-r border-slate-200 dark:border-slate-700/50 p-6 rounded-2xl shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all overflow-hidden sm:col-span-2">
            <div className="absolute top-0 right-0 w-48 h-48 bg-orange-500/5 rounded-bl-full -z-10 transition-transform group-hover:scale-125"></div>
            <div className="absolute top-4 right-4 bg-orange-100 dark:bg-orange-500/20 border border-orange-200 dark:border-orange-500/30 px-3 py-1 rounded-lg text-[9px] font-black tracking-widest text-orange-600 dark:text-orange-400 flex items-center gap-1.5 shadow-sm">
               HIGH RISK
            </div>
            
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-orange-50 dark:bg-orange-500/10 text-orange-600 flex items-center justify-center"><Flame className="w-6 h-6" /></div>
                <div>
                  <h3 className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-wider">PPR-112</h3>
                  <p className="text-[10px] font-bold text-slate-500 flex items-center gap-1"><MapPin size={10}/> Jalpaiguri District</p>
                </div>
              </div>
              <div className="flex-1 md:ml-8 p-3 bg-orange-50/50 dark:bg-slate-900/50 rounded-xl border border-orange-100 dark:border-slate-700/50">
                <p className="text-xs text-slate-600 dark:text-slate-300 font-medium">
                  Suspected Peste des Petits Ruminants in sheep flock. Surveillance grid active.
                </p>
              </div>
              <div className="flex flex-row md:flex-col items-center md:items-end justify-between md:justify-center gap-2">
                 <button className="text-[10px] font-bold text-white bg-orange-500 px-4 py-2 rounded-lg hover:bg-orange-600 transition shadow-sm hover:shadow">View Details</button>
                 <span className="text-[10px] text-slate-400 font-bold">1h ago</span>
              </div>
            </div>
          </div>
          
        </div>
      </section>
    </main>
  )
}
function PaneMvu() {
  return (
    <main className="w-full px-4 py-5 space-y-6">
      {/* Fleet Command HUD Header */}
      <div className="relative rounded-[2rem] overflow-hidden bg-[#0a0f1c] border border-blue-900/50 shadow-2xl p-6 md:p-10 mb-4 fade-up group">
        {/* Animated radar grid background */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.05)_1px,transparent_1px)] bg-[size:40px_40px]"></div>
        <div className="absolute top-0 left-0 right-0 h-[150%] bg-gradient-to-b from-blue-900/30 via-[#0a0f1c]/50 to-[#0a0f1c] pointer-events-none"></div>
        <div className="absolute -left-20 -top-20 w-[450px] h-[450px] bg-violet-600/10 rounded-full blur-[90px] pointer-events-none mix-blend-screen group-hover:bg-violet-500/20 transition-colors duration-1000"></div>
        <div className="absolute -right-20 bottom-0 w-[400px] h-[400px] bg-teal-500/10 rounded-full blur-[80px] pointer-events-none mix-blend-screen"></div>
        
        {/* Radar sweeping line effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-500/10 to-transparent -translate-x-full group-hover:animate-[shimmer_3s_infinite] pointer-events-none"></div>
        
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-4">
              <span className="inline-flex items-center gap-1.5 bg-blue-500/20 text-blue-400 border border-blue-500/30 text-[10px] md:text-xs font-black uppercase tracking-widest px-3 py-1.5 rounded-full backdrop-blur-md shadow-[0_0_15px_rgba(59,130,246,0.3)]">
                <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse"></span>
                LIVE FIELD DISPATCH
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-slate-400 font-bold border border-slate-700/50 px-3 py-1.5 rounded-full bg-slate-800/30 backdrop-blur-md flex items-center gap-1">
                 <Radio size={12} className="text-violet-400" /> Fleet Comm
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight tracking-tighter drop-shadow-lg mb-2">
              MVU & RRT <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-violet-300">Rapid Dispatch</span>
            </h1>
            <p className="mt-2 text-slate-300 text-sm md:text-base font-medium max-w-2xl leading-relaxed">
              1,962 Mobile Veterinary Units and Rapid Response Teams—live-tracked to the farmer's doorstep with pinpoint ETA, case status, and dynamic routing.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
             <button className="inline-flex items-center gap-2 text-xs font-bold text-blue-100 bg-blue-900/40 border border-blue-700/50 px-5 py-3 rounded-xl hover:bg-blue-800/60 transition shadow-lg"><Activity className="w-4 h-4 text-blue-400" /> System Diagnostics</button>
             <button className="inline-flex items-center gap-2 text-xs font-bold text-[#0a0f1c] bg-blue-400 border border-blue-300 px-5 py-3 rounded-xl hover:bg-blue-300 transition shadow-[0_0_20px_rgba(96,165,250,0.4)] hover:-translate-y-0.5"><Navigation className="w-4 h-4" /> Track Live Maps</button>
          </div>
        </div>
      </div>

      <KpiRow items={[
        { icon: Truck, tag: 'DISPATCH', tagCls: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-500/20', iconCls: 'bg-emerald-50 text-emerald-500 dark:bg-emerald-500/20 dark:text-emerald-400', value: '312', valueCls: 'text-emerald-600 dark:text-emerald-400 drop-shadow-[0_0_8px_rgba(16,185,129,0.3)]', sub: 'Units Active Now' },
        { icon: MapPin, tag: 'ROUTING', tagCls: 'bg-blue-50 text-blue-600 dark:bg-blue-500/20 dark:text-blue-400 border border-blue-200 dark:border-blue-500/20', iconCls: 'bg-blue-50 text-blue-500 dark:bg-blue-500/20 dark:text-blue-400', value: '1,540', valueCls: 'text-blue-600 dark:text-blue-400', sub: 'Total Routes Today' },
        { icon: Clock, tag: 'EFFICIENCY', tagCls: 'bg-violet-50 text-violet-600 dark:bg-violet-500/20 dark:text-violet-400 border border-violet-200 dark:border-violet-500/20', iconCls: 'bg-violet-50 text-violet-500 dark:bg-violet-500/20 dark:text-violet-400', value: <>48<span className="text-xl ml-1 text-slate-500 dark:text-slate-400">min</span></>, valueCls: 'text-violet-600 dark:text-violet-400', sub: 'Avg Response Time' },
        { icon: CheckCircle2, tag: 'IMPACT', tagCls: 'bg-teal-50 text-teal-600 dark:bg-teal-500/20 dark:text-teal-400 border border-teal-200 dark:border-teal-500/20', iconCls: 'bg-teal-50 text-teal-500 dark:bg-teal-500/20 dark:text-teal-400', value: '4.2K', valueCls: 'text-teal-600 dark:text-teal-400 pulse-border', sub: 'Cases Resolved' },
      ]} />

      <section className="grid lg:grid-cols-2 gap-6">
        <div className="kpi-card bg-white/60 dark:bg-slate-800/40 backdrop-blur-2xl border border-white dark:border-slate-700/50 p-6 md:p-8 rounded-[2rem] shadow-[0_8px_30px_rgba(0,0,0,0.06)] fade-up flex flex-col justify-between">
          <div className="flex items-center justify-between mb-6 border-b border-slate-200 dark:border-slate-700/50 pb-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center shadow-[0_0_15px_rgba(59,130,246,0.15)]"><Radio className="w-5 h-5 animate-pulse" /></div>
              <h2 className="text-lg font-black text-slate-800 dark:text-white">Active Unit Tracking</h2>
            </div>
            <span className="tag bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-400 border border-blue-200 dark:border-blue-500/30 px-3 py-1 font-bold shadow-sm flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span> 3 Units Live</span>
          </div>
          
          <div className="space-y-4">
            {[
              { id: 'MVU-2214', route: 'En route • Malda → Bhutni', w: '65%', bar: 'bg-gradient-to-r from-blue-600 to-sky-400 shadow-[0_0_10px_rgba(56,189,248,0.5)]', eta: '12 min ETA', etaCls: 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-500/20', caseT: 'LSD-221 case', iconCls: 'from-blue-600 to-sky-500' },
              { id: 'RRT-09', route: 'On site • Howrah', w: '100%', bar: 'bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]', eta: <><span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse mr-1 inline-block"></span> On site</>, etaCls: 'bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-200 dark:border-blue-500/20', caseT: 'FMD-087', iconCls: 'from-emerald-600 to-teal-500' },
              { id: 'MVU-1108', route: 'En route • Jalpaiguri', w: '40%', bar: 'bg-gradient-to-r from-amber-500 to-orange-400 shadow-[0_0_10px_rgba(245,158,11,0.5)]', eta: '28 min ETA', etaCls: 'bg-amber-50 dark:bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-200 dark:border-amber-500/20', caseT: 'PPR-112', iconCls: 'from-amber-500 to-orange-500' },
            ].map((u) => (
              <div key={u.id} className="group flex flex-col sm:flex-row sm:items-center gap-4 p-4 rounded-2xl bg-white/50 dark:bg-slate-900/40 border border-slate-100 dark:border-slate-700/50 hover:shadow-lg transition-all hover:-translate-y-1">
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${u.iconCls} text-white flex items-center justify-center shrink-0 shadow-lg`}><Truck className="w-6 h-6" /></div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-black text-slate-800 dark:text-slate-100 mb-0.5 tracking-wide">{u.id}</div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 font-semibold">{u.route}</div>
                  <div className="h-1.5 w-full bg-slate-200 dark:bg-slate-700 rounded-full mt-2 overflow-hidden shadow-inner">
                     <div style={{ width: u.w }} className={`h-full rounded-full transition-all duration-1000 ${u.bar}`}></div>
                  </div>
                </div>
                <div className="flex sm:flex-col sm:items-end gap-2 sm:gap-1.5 mt-2 sm:mt-0">
                  <span className={`text-[10px] font-bold px-2.5 py-1 rounded-lg border ${u.etaCls}`}>{u.eta}</span>
                  <span className="text-[10px] text-slate-500 dark:text-slate-400 font-semibold bg-slate-100 dark:bg-slate-800 px-2.5 py-1 rounded-lg">{u.caseT}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="kpi-card bg-white/60 dark:bg-slate-800/40 backdrop-blur-2xl border border-white dark:border-slate-700/50 p-6 md:p-8 rounded-[2rem] shadow-[0_8px_30px_rgba(0,0,0,0.06)] fade-up flex flex-col justify-between h-full">
          <div>
            <div className="flex items-center gap-3 mb-6 border-b border-slate-200 dark:border-slate-700/50 pb-5">
              <div className="w-10 h-10 rounded-xl bg-violet-50 dark:bg-violet-500/10 text-violet-600 dark:text-violet-400 flex items-center justify-center shadow-[0_0_15px_rgba(139,92,246,0.15)]"><Users className="w-5 h-5" /></div>
              <h2 className="text-lg font-black text-slate-800 dark:text-white">Fleet Composition</h2>
            </div>
            
            <div className="space-y-5">
              {[
                { l: 'Veterinarians', v: '1,900', w: '96%', c: 'bg-gradient-to-r from-emerald-500 to-teal-400 shadow-[0_0_10px_rgba(16,185,129,0.5)]' },
                { l: 'Para-vets', v: '3,240', w: '88%', c: 'bg-gradient-to-r from-blue-500 to-sky-400 shadow-[0_0_10px_rgba(59,130,246,0.5)]' },
                { l: 'RRT members', v: '860', w: '72%', c: 'bg-gradient-to-r from-violet-500 to-fuchsia-400 shadow-[0_0_10px_rgba(139,92,246,0.5)]' },
              ].map((p, i) => (
                <div key={i} className="group">
                  <div className="flex justify-between text-[11px] font-bold tracking-wider uppercase mb-2">
                    <span className="text-slate-600 dark:text-slate-300">{p.l}</span>
                    <span className="text-slate-800 dark:text-white font-black">{p.v}</span>
                  </div>
                  <div className="h-2 w-full bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden shadow-inner">
                    <div className={`h-full rounded-full transition-all duration-1000 ${p.c}`} style={{ width: p.w }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="mt-8 relative rounded-2xl overflow-hidden border border-violet-200 dark:border-violet-500/20 bg-violet-50/50 dark:bg-violet-900/20 p-5 group">
             <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.1)_0%,transparent_100%)]"></div>
             <div className="relative z-10 flex items-center justify-between">
                <div>
                   <div className="text-violet-600 dark:text-violet-400 font-bold text-xs mb-1 uppercase tracking-widest flex items-center gap-1.5"><Activity size={12} className="animate-pulse" /> Network Pulse</div>
                   <div className="text-slate-700 dark:text-slate-200 font-black text-xl">100% Connectivity</div>
                   <div className="text-[10px] text-slate-500 dark:text-slate-400 font-medium mt-1">All remote field units synced via satellite linkage.</div>
                </div>
                <div className="w-12 h-12 rounded-full bg-violet-100 dark:bg-violet-500/20 flex items-center justify-center">
                   <Signal className="w-6 h-6 text-violet-600 dark:text-violet-400" />
                </div>
             </div>
          </div>
        </div>
      </section>
      
      <section className="kpi-card bg-white/60 dark:bg-slate-800/40 backdrop-blur-2xl border border-white dark:border-slate-700/50 p-6 md:p-8 rounded-[2rem] shadow-[0_8px_30px_rgba(0,0,0,0.06)] fade-up">
        <div className="flex items-center justify-between mb-6 border-b border-slate-200 dark:border-slate-700/50 pb-5">
          <div className="flex items-center gap-3">
             <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shadow-[0_0_15px_rgba(16,185,129,0.15)]"><CheckCircle2 className="w-5 h-5" /></div>
             <h2 className="text-lg font-black text-slate-800 dark:text-white">Today's Dispatches</h2>
          </div>
          <span className="tag bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-500/30 px-4 py-2 font-black tracking-widest rounded-xl shadow-sm uppercase text-[10px]">1,540 On Route</span>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-700/50">
                <th className="py-3 px-4 text-[10px] font-bold uppercase tracking-widest text-slate-400">Unit ID</th>
                <th className="py-3 px-4 text-[10px] font-bold uppercase tracking-widest text-slate-400">Task Details</th>
                <th className="py-3 px-4 text-[10px] font-bold uppercase tracking-widest text-slate-400">District</th>
                <th className="py-3 px-4 text-[10px] font-bold uppercase tracking-widest text-slate-400">ETA</th>
                <th className="py-3 px-4 text-[10px] font-bold uppercase tracking-widest text-slate-400 text-right">Status</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-slate-100 dark:border-slate-700/30 hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors group">
                <td className="py-4 px-4 font-black text-sm text-slate-800 dark:text-slate-200">MVU-2214</td>
                <td className="py-4 px-4 text-xs font-semibold text-slate-600 dark:text-slate-400">LSD Rapid Ring Vaccination</td>
                <td className="py-4 px-4 text-xs font-semibold text-slate-600 dark:text-slate-400 flex items-center gap-1.5"><MapPin size={12}/> Malda</td>
                <td className="py-4 px-4 text-xs font-black text-slate-700 dark:text-slate-300">12 min</td>
                <td className="py-4 px-4 text-right">
                  <span className="inline-flex items-center gap-1.5 bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[10px] font-bold px-3 py-1.5 rounded-lg border border-emerald-200 dark:border-emerald-500/20"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span> En Route</span>
                </td>
              </tr>
              <tr className="border-b border-slate-100 dark:border-slate-700/30 hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors group">
                <td className="py-4 px-4 font-black text-sm text-slate-800 dark:text-slate-200">RRT-09</td>
                <td className="py-4 px-4 text-xs font-semibold text-slate-600 dark:text-slate-400">FMD Surveillance & Quarantine</td>
                <td className="py-4 px-4 text-xs font-semibold text-slate-600 dark:text-slate-400 flex items-center gap-1.5"><MapPin size={12}/> Howrah</td>
                <td className="py-4 px-4 text-xs font-black text-blue-600 dark:text-blue-400">On Site</td>
                <td className="py-4 px-4 text-right">
                  <span className="inline-flex items-center gap-1.5 bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 text-[10px] font-bold px-3 py-1.5 rounded-lg border border-blue-200 dark:border-blue-500/20"><CheckCircle2 size={12}/> Processing</span>
                </td>
              </tr>
              <tr className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors group">
                <td className="py-4 px-4 font-black text-sm text-slate-800 dark:text-slate-200">MVU-1108</td>
                <td className="py-4 px-4 text-xs font-semibold text-slate-600 dark:text-slate-400">PPR Emergency Response</td>
                <td className="py-4 px-4 text-xs font-semibold text-slate-600 dark:text-slate-400 flex items-center gap-1.5"><MapPin size={12}/> Jalpaiguri</td>
                <td className="py-4 px-4 text-xs font-black text-slate-700 dark:text-slate-300">28 min</td>
                <td className="py-4 px-4 text-right">
                  <span className="inline-flex items-center gap-1.5 bg-amber-50 dark:bg-amber-500/10 text-amber-600 dark:text-amber-400 text-[10px] font-bold px-3 py-1.5 rounded-lg border border-amber-200 dark:border-amber-500/20"><span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span> Dispatched</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <Foot text="Mobile Veterinary Unit Dispatch Command" />
    </main>
  )
}
function PaneVetLab() {
  return (
    <main className="w-full px-4 py-5 space-y-5">
      <ModHero
        crumb="PashuSahaya / Lab & Diagnostics"
        live="LIVE · DIAGNOSTICS"
        liveCls="bg-cyan-500/20 text-cyan-200 border border-cyan-400/40"
        title="Lab &"
        accent="Diagnostics"
        accentCls="text-cyan-300"
        desc="Sample submission, test status and verified reports from veterinary diagnostic labs - linked straight into disease alerts."
        bg="lab"
        overlay="linear-gradient(90deg, rgba(21,94,117,.95) 0%, rgba(21,94,117,.7) 50%, rgba(21,94,117,.27) 100%)"
        buttons={[
          <span key="vo" className="tag bg-white/10 text-white/70 border border-white/20">view-only</span>,
          <button key="r" className="inline-flex items-center gap-1.5 text-xs font-bold text-white bg-white/15 border border-white/30 px-4 py-2 rounded-lg hover:bg-white/25 transition"><FileText className="w-3.5 h-3.5" /> Reports</button>,
        ]}
        ring={{ box: 'bg-cyan-900', label: 'Avg TAT', value: <>14<span className="text-base">h</span></>, sub: 'Test turnaround', subCls: 'text-cyan-200' }}
        ringNote="140 labs reporting live"
      />

      <KpiRow items={[
        { icon: Hourglass, tag: 'IN QUEUE', tagCls: 'bg-cyan-50 text-cyan-700 dark:bg-cyan-500/15 dark:text-cyan-400', iconCls: 'bg-cyan-50 text-cyan-600 dark:bg-cyan-500/15 dark:text-cyan-400', value: '1,248', sub: 'Samples in Queue' },
        { icon: Microscope, tag: 'TESTING', tagCls: 'bg-blue-50 text-blue-700 dark:bg-blue-500/15 dark:text-blue-400', iconCls: 'bg-blue-50 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400', value: '386', sub: 'Testing Now' },
        { icon: BadgeCheck, tag: 'VERIFIED', tagCls: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400', iconCls: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400', value: '9,214', sub: 'Verified Reports' },
        { icon: AlertTriangle, tag: 'POSITIVE', tagCls: 'bg-rose-50 text-rose-700 dark:bg-rose-500/15 dark:text-rose-400', iconCls: 'bg-rose-50 text-rose-600 dark:bg-rose-500/15 dark:text-rose-400', value: '412', valueCls: 'pulse-border', sub: 'Positive Cases' },
      ]} />

      <section className="kpi-card overflow-hidden fade-up">
        <CardHead icon={GitBranch} iconCls="bg-cyan-50 text-cyan-600 dark:bg-cyan-500/15 dark:text-cyan-400" title="Sample Pipeline" tag={<><Clock className="w-3 h-3" /> 14h avg TAT</>} tagCls="bg-cyan-50 text-cyan-700 dark:bg-cyan-500/15 dark:text-cyan-400" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-slate-100 dark:bg-slate-800">
          {[
            { icon: Inbox, cls: 'bg-cyan-50 text-cyan-600 dark:bg-cyan-500/15 dark:text-cyan-400', v: '1,248', l: 'Received' },
            { icon: FlaskConical, cls: 'bg-blue-50 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400', v: '386', l: 'In Testing' },
            { icon: BadgeCheck, cls: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400', v: '9,214', l: 'Verified' },
            { icon: AlertTriangle, cls: 'bg-rose-50 text-rose-600 dark:bg-rose-500/15 dark:text-rose-400', v: '412', l: 'Positive Flagged', pulse: true },
          ].map((c, i) => (
            <div key={i} className="bg-white dark:bg-slate-900 p-5">
              <div className={`w-9 h-9 rounded-lg ${c.cls} flex items-center justify-center`}><c.icon className="w-4 h-4" /></div>
              <div className={`text-xl font-black text-slate-800 dark:text-slate-100 mt-3 stat-ticker ${c.pulse ? 'pulse-border' : ''}`}>{c.v}</div>
              <div className="text-[10px] uppercase tracking-wide text-slate-400 font-bold mt-1">{c.l}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="grid lg:grid-cols-5 gap-5">
        <div className="lg:col-span-2 photo-chip min-h-[240px] fade-up">
          <img src={IMG.lab2} alt="Lab technicians" className="absolute inset-0" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent"></div>
          <div className="absolute top-4 left-4"><span className="tag bg-white/90 text-slate-800 shadow">Diagnostic Network</span></div>
          <div className="absolute bottom-0 left-0 right-0 p-5">
            <div className="text-white font-bold text-sm">140 labs reporting live</div>
            <div className="text-white/70 text-[11px] mt-1">ISO-certified workflows &#183; verified reports</div>
          </div>
        </div>
        <div className="lg:col-span-3 kpi-card p-5 fade-up">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-extrabold text-slate-800 dark:text-slate-100">Test Results by Type</h2>
            <span className="tag bg-cyan-50 text-cyan-700 dark:bg-cyan-500/15 dark:text-cyan-400">This week</span>
          </div>
          <div className="space-y-4">
            {[
              { l: 'FMD · ELISA', v: '1,804', w: '78%', c: 'bg-gradient-to-r from-cyan-500 to-blue-500' },
              { l: 'LSD · PCR', v: '1,406', w: '62%', c: 'bg-blue-500' },
              { l: 'PPR · RT-PCR', v: '964', w: '48%', c: 'bg-violet-500' },
              { l: 'Anthrax · Culture', v: '520', w: '30%', c: 'bg-rose-500' },
            ].map((p) => (
              <div key={p.l}>
                <div className="flex justify-between text-[11px] font-semibold"><span className="text-slate-600 dark:text-slate-300">{p.l}</span><span className="text-slate-500 dark:text-slate-400">{p.v}</span></div>
                <MiniProgress w={p.w} cls={p.c} mt="mt-1.5" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="kpi-card overflow-hidden fade-up">
        <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <h2 className="text-sm font-extrabold text-slate-800 dark:text-slate-100">Latest Verified Reports</h2>
          <button className="text-[11px] font-bold text-white bg-gradient-to-r from-cyan-600 to-blue-600 px-3.5 py-1.5 rounded-lg hover:opacity-90 transition inline-flex items-center gap-1.5"><Download className="w-3.5 h-3.5" /> Export</button>
        </div>
        <Table head={['Sample', 'Test', 'Lab', 'Result', 'Reported']} rows={[
          [tag('S-88421', 'text-slate-700 dark:text-slate-200'), { v: 'FMD ELISA' }, { v: 'Cooch Behar' }, tag('Positive', 'bg-rose-50 text-rose-700 dark:bg-rose-500/15 dark:text-rose-400'), { v: '2 min ago' }],
          [tag('S-88419', 'text-slate-700 dark:text-slate-200'), { v: 'LSD PCR' }, { v: 'Malda' }, tag('Negative', 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400'), { v: '14 min ago' }],
          [tag('S-88417', 'text-slate-700 dark:text-slate-200'), { v: 'PPR RT-PCR' }, { v: 'Jalpaiguri' }, tag('Suspected', 'bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-400'), { v: '1 hr ago' }],
        ]} />
      </section>

      <Foot text="Laboratory & Diagnostics" />
    </main>
  )
}

/* ------------------------------------------------------------------ */
/* Reports & Analytics                                                */
/* ------------------------------------------------------------------ */

function PaneReports() {
  return (
    <main className="w-full px-4 py-5 space-y-5">
      <ModHero
        crumb="PashuSahaya / Reports & Analytics"
        live="LIVE · ANALYTICS"
        liveCls="bg-indigo-500/20 text-indigo-200 border border-indigo-400/40"
        title="Reports &"
        accent="Analytics"
        accentCls="text-indigo-300"
        desc="District dashboards, coverage analytics, outbreak trends and executive summaries that power faster government decisions."
        bg="animal1"
        overlay="linear-gradient(90deg, rgba(23,37,84,.95) 0%, rgba(23,37,84,.72) 50%, rgba(23,37,84,.28) 100%)"
        buttons={[
          <button key="x" className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-900 bg-white px-4 py-2 rounded-lg shadow hover:bg-slate-100 transition"><Download className="w-3.5 h-3.5" /> Executive Summary</button>,
          <button key="d" className="inline-flex items-center gap-1.5 text-xs font-bold text-white bg-white/15 border border-white/30 px-4 py-2 rounded-lg hover:bg-white/25 transition"><Calendar className="w-3.5 h-3.5" /> Date Range</button>,
        ]}
        ring={{ box: 'bg-indigo-900', label: 'Report Labs', value: '140', sub: 'producing daily', subCls: 'text-indigo-200' }}
        ringNote="Auto-generated every 6 hours"
      />

      <KpiRow items={[
        { icon: BarChart3, tag: 'TREND', tagCls: 'bg-indigo-50 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-400', iconCls: 'bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400', value: <>-12<span className="text-base text-emerald-500">%</span></>, sub: 'Outbreak Trend' },
        { icon: ShieldCheck, tag: 'COVER', tagCls: 'bg-blue-50 text-blue-700 dark:bg-blue-500/15 dark:text-blue-400', iconCls: 'bg-blue-50 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400', value: <>84.6<span className="text-base">%</span></>, sub: 'Vaccination Cover' },
        { icon: Activity, tag: 'RESP', tagCls: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400', iconCls: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400', value: <>96<span className="text-base">%</span></>, sub: 'Response Rate' },
        { icon: TrendingUp, tag: 'LIVE QTR', tagCls: 'bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-400', iconCls: 'bg-amber-50 text-amber-600 dark:bg-amber-500/15 dark:text-amber-400', value: 'Q3', sub: 'Reporting Quarter' },
      ]} />

      <section className="grid lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 kpi-card p-5 fade-up">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400 flex items-center justify-center"><TrendingDown className="w-4 h-4" /></div>
              <h2 className="text-sm font-extrabold text-slate-800 dark:text-slate-100">Outbreak Trend (6 rounds)</h2>
            </div>
            <span className="tag bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400">declining</span>
          </div>
          <div className="flex items-end gap-3 h-44">
            {[
              { v: '90', h: '90%', bar: 'bg-gradient-to-t from-indigo-700 to-indigo-400', l: 'R1', lCls: 'text-slate-400', tCls: 'text-slate-500 dark:text-slate-400' },
              { v: '76', h: '76%', bar: 'bg-gradient-to-t from-indigo-700 to-indigo-400', l: 'R2', lCls: 'text-slate-400', tCls: 'text-slate-500 dark:text-slate-400' },
              { v: '64', h: '64%', bar: 'bg-gradient-to-t from-indigo-700 to-indigo-400', l: 'R3', lCls: 'text-slate-400', tCls: 'text-slate-500 dark:text-slate-400' },
              { v: '55', h: '55%', bar: 'bg-gradient-to-t from-indigo-700 to-indigo-400', l: 'R4', lCls: 'text-slate-400', tCls: 'text-slate-500 dark:text-slate-400' },
              { v: '48', h: '48%', bar: 'bg-gradient-to-t from-indigo-700 to-indigo-400', l: 'R5', lCls: 'text-slate-400', tCls: 'text-slate-500 dark:text-slate-400' },
              { v: '38', h: '38%', bar: 'bg-gradient-to-t from-emerald-600 to-emerald-400 bar-anim shimmer', l: 'R6 · Best', lCls: 'font-bold text-emerald-600 dark:text-emerald-400', tCls: 'text-emerald-600 dark:text-emerald-400', last: true },
            ].map((b, i) => (
              <div key={i} className="flex-1 h-full flex flex-col items-center gap-1.5">
                <div className={`text-[10px] font-bold ${b.tCls}`}>{b.v}</div>
                <div className="flex w-full flex-1 min-h-0 items-end">
                  <div className={`w-full rounded-t-lg ${b.bar}`} style={{ height: b.h }}></div>
                </div>
                <span className={`text-[9px] ${b.lCls}`}>{b.l}</span>
              </div>
            ))}
          </div>
          <div className="mt-4 flex items-center gap-2 text-[10px] text-slate-400"><TrendingDown className="w-3 h-3" /> -58% outbreaks since R1 &#183; 6-round steady decline</div>
        </div>
        <div className="kpi-card p-5 fade-up">
          <div className="flex items-center gap-2.5 mb-4">
            <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400 flex items-center justify-center"><Target className="w-4 h-4" /></div>
            <h2 className="text-sm font-extrabold text-slate-800 dark:text-slate-100">Coverage vs Target</h2>
          </div>
          <div className="space-y-3">
            {[
              { l: 'East', v: '91 / 95', w: '91%', c: 'bg-emerald-500' },
              { l: 'West', v: '87 / 95', w: '87%', c: 'bg-teal-500' },
              { l: 'North', v: '82 / 95', w: '82%', c: 'bg-blue-500' },
              { l: 'South', v: '78 / 95', w: '78%', c: 'bg-sky-500' },
            ].map((p) => (
              <div key={p.l}>
                <div className="flex justify-between text-[11px] font-semibold"><span className="text-slate-600 dark:text-slate-300">{p.l}</span><span className="text-slate-500 dark:text-slate-400">{p.v}</span></div>
                <MiniProgress w={p.w} cls={p.c} />
              </div>
            ))}
          </div>
          <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <span className="text-[10px] text-slate-400">Blended coverage</span>
            <span className="text-[11px] font-black text-slate-800 dark:text-slate-100">84.6%</span>
          </div>
        </div>
      </section>

      <section className="kpi-card overflow-hidden fade-up">
        <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <h2 className="text-sm font-extrabold text-slate-800 dark:text-slate-100">Executive KPI Summary</h2>
          <button className="text-[11px] font-bold text-white bg-gradient-to-r from-indigo-600 to-blue-600 px-3.5 py-1.5 rounded-lg hover:opacity-90 transition inline-flex items-center gap-1.5"><FileText className="w-3.5 h-3.5" /> PDF</button>
        </div>
        <div className="grid md:grid-cols-3 gap-px bg-slate-100 dark:bg-slate-800">
          {[
            { l: 'Districts Covered', v: '736 / 766', w: '96%', c: 'bg-emerald-500', n: '96% coverage' },
            { l: 'Doses This Quarter', v: '3.6 Cr', w: '72%', c: 'bg-blue-500', n: '72% of target' },
            { l: 'MVU Dispatch', v: '1,962', w: '88%', c: 'bg-violet-500', n: '88% utilization' },
          ].map((c) => (
            <div key={c.l} className="bg-white dark:bg-slate-900 p-5">
              <div className="text-[10px] uppercase tracking-wide text-slate-400 font-bold">{c.l}</div>
              <div className="text-2xl font-black text-slate-800 dark:text-slate-100 mt-1">{c.v}</div>
              <MiniProgress w={c.w} cls={c.c} />
              <div className="text-[10px] text-slate-400 mt-1.5">{c.n}</div>
            </div>
          ))}
        </div>
      </section>

      <Foot text="Reports & Analytics" />
      <section className="grid md:grid-cols-3 gap-4">
        <PhotoChip src="cow" tag="Bulletin · BLD-38" tagCls="bg-blue-500/90 text-white" title="Weekly Situation Desk" sub="42 bulletins this quarter · 30-day outlook" />
        <PhotoChip src="goat" tag="Sero-Survey · R7" tagCls="bg-emerald-500/90 text-white" title="Antibody Sampling" sub="75.7% avg coverage · titre protocol" />
        <PhotoChip src="pig" tag="Field Feed · NEDI" tagCls="bg-violet-500/90 text-white" title="District Feeds Ingested" sub="128K subscribers · auto-digest 04:00" />
      </section>
    </main>
  )
}

/* ------------------------------------------------------------------ */
/* Farmer Support Hub                                                 */
/* ------------------------------------------------------------------ */

function PaneFarmers() {
  return (
    <main className="w-full px-4 py-5 space-y-5">
      <ModHero
        crumb="PashuSahaya / Farmer Support Hub"
        live="FARMER SUPPORT HUB"
        liveCls="bg-emerald-500/25 text-emerald-100 border border-emerald-400/50"
        title="For"
        accent="Farmers"
        accentCls="text-emerald-300"
        desc="Report sick animals, request an MVU visit and get vaccination reminders - all in your language, straight from your phone."
        bg="field"
        overlay="linear-gradient(90deg, rgba(20,83,45,.92) 0%, rgba(20,83,45,.65) 50%, rgba(20,83,45,.22) 100%)"
        buttons={[
          <button key="h" className="inline-flex items-center gap-1.5 text-xs font-bold text-green-900 bg-white px-4 py-2 rounded-lg shadow hover:bg-slate-100 transition"><PhoneCall className="w-3.5 h-3.5" /> Helpline 1962</button>,
          <span key="vo" className="tag bg-white/10 text-white/70 border border-white/20">view-only</span>,
        ]}
        ring={{ box: 'bg-green-800', label: 'Toll Free', value: '1962', sub: 'Farmer Helpline', subCls: 'text-emerald-200' }}
        ringNote="Available 24/7 in your language"
      />

      <section className="grid md:grid-cols-3 gap-4">
        <div className="kpi-card p-5 fade-up text-center">
          <div className="mx-auto w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400 flex items-center justify-center"><PhoneCall className="w-6 h-6" /></div>
          <div className="text-base font-extrabold text-slate-800 dark:text-slate-100 mt-3">Helpline 1962</div>
          <p className="text-[11px] text-slate-400 mt-1">Report cases &amp; get advice in your language.</p>
          <button className="mt-3 text-[11px] font-bold text-white bg-emerald-600 px-4 py-2 rounded-lg hover:bg-emerald-500"><Phone className="w-3 h-3 inline" /> Call Now</button>
        </div>
        <div className="kpi-card p-5 fade-up text-center">
          <div className="mx-auto w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400 flex items-center justify-center"><Truck className="w-6 h-6" /></div>
          <div className="text-base font-extrabold text-slate-800 dark:text-slate-100 mt-3">Request MVU Visit</div>
          <p className="text-[11px] text-slate-400 mt-1">A mobile vet unit reaches your farm, live-tracked.</p>
          <span className="mt-3 inline-block text-[10px] font-semibold text-slate-400">view-only</span>
        </div>
        <div className="kpi-card p-5 fade-up text-center">
          <div className="mx-auto w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 dark:bg-amber-500/15 dark:text-amber-400 flex items-center justify-center"><BellRing className="w-6 h-6" /></div>
          <div className="text-base font-extrabold text-slate-800 dark:text-slate-100 mt-3">Vaccination Reminders</div>
          <p className="text-[11px] text-slate-400 mt-1">Get SMS/<span className="text-[#25D366] font-bold">WhatsApp</span> alerts when your herd booster is due.</p>
          <span className="mt-3 inline-block text-[10px] font-semibold text-slate-400">view-only</span>
        </div>
      </section>

      <section className="kpi-card overflow-hidden fade-up">
        <div className="grid md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-slate-100 dark:divide-slate-800">
          <div className="p-5 relative">
            <div className="absolute top-4 left-5 w-6 h-6 rounded-full bg-emerald-600 text-white text-[11px] font-black flex items-center justify-center">1</div>
            <div className="pl-9">
              <div className="text-xs font-extrabold text-slate-800 dark:text-slate-100">Call Helpline 1962</div>
              <p className="text-[11px] text-slate-400 mt-1">Report the sick animal in your language - free, toll free.</p>
              <div className="mt-3 flex items-center gap-1.5 text-[10px] font-bold text-emerald-600 dark:text-emerald-400"><PhoneCall className="w-3 h-3" /> 1962</div>
            </div>
          </div>
          <div className="p-5 relative">
            <div className="absolute top-4 left-5 w-6 h-6 rounded-full bg-blue-600 text-white text-[11px] font-black flex items-center justify-center">2</div>
            <div className="pl-9">
              <div className="text-xs font-extrabold text-slate-800 dark:text-slate-100">MVU Reaches Your Farm</div>
              <p className="text-[11px] text-slate-400 mt-1">A mobile vet unit is dispatched and live-tracked to your doorstep.</p>
              <div className="mt-3 flex items-center gap-1.5 text-[10px] font-bold text-blue-600 dark:text-blue-400"><Navigation className="w-3 h-3" /> Live tracking</div>
            </div>
          </div>
          <div className="p-5 relative">
            <div className="absolute top-4 left-5 w-6 h-6 rounded-full bg-amber-500 text-white text-[11px] font-black flex items-center justify-center">3</div>
            <div className="pl-9">
              <div className="text-xs font-extrabold text-slate-800 dark:text-slate-100">Get Vaccination Alerts</div>
              <p className="text-[11px] text-slate-400 mt-1">SMS/<span className="text-[#25D366] font-bold">WhatsApp</span> reminders when your herd&apos;s booster is due.</p>
              <div className="mt-3 flex items-center gap-1.5 text-[10px] font-bold text-amber-600 dark:text-amber-400"><BellRing className="w-3 h-3" /> Reminder on</div>
            </div>
          </div>
        </div>
      </section>

      <section className="grid lg:grid-cols-2 gap-5">
        <div className="photo-chip min-h-[200px] fade-up">
          <img src={IMG.animal2} alt="Healthy cattle herd" className="absolute inset-0" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 to-transparent"></div>
          <div className="absolute top-4 left-4"><span className="tag bg-white/90 text-slate-800 shadow">Free Vaccination</span></div>
          <div className="absolute bottom-0 left-0 right-0 p-4">
            <div className="text-white font-bold text-sm">Keep your herd healthy - vaccinations are free under NADCP.</div>
          </div>
        </div>
        <div className="kpi-card p-5 fade-up">
          <div className="flex items-center gap-2 mb-4"><span className="live-dot"></span><h2 className="text-sm font-extrabold text-slate-800 dark:text-slate-100">Nearby Alerts for Your District</h2></div>
          <div className="space-y-3">
            {[
              { icon: AlertTriangle, iconCls: 'bg-rose-50 text-rose-600 dark:bg-rose-500/15 dark:text-rose-400', t: 'LSD alert · Malda', s: 'Vaccinate calves. Avoid animal movement.', tagV: '2 km', tagCls: 'bg-rose-50 text-rose-700 dark:bg-rose-500/15 dark:text-rose-400' },
              { icon: Syringe, iconCls: 'bg-amber-50 text-amber-600 dark:bg-amber-500/15 dark:text-amber-400', t: 'Free vaccination camp', s: 'This Sunday · Community Centre', tagV: 'Free', tagCls: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400' },
              { icon: Truck, iconCls: 'bg-blue-50 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400', t: 'MVU visit confirmed', s: 'Tomorrow 10:00 · Your farm', tagV: 'Confirmed', tagCls: 'bg-blue-50 text-blue-700 dark:bg-blue-500/15 dark:text-blue-400' },
            ].map((a) => (
              <div key={a.t} className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60">
                <div className={`w-9 h-9 rounded-lg ${a.iconCls} flex items-center justify-center`}><a.icon className="w-4 h-4" /></div>
                <div className="flex-1">
                  <div className="text-[12px] font-bold text-slate-700 dark:text-slate-200">{a.t}</div>
                  <div className="text-[10px] text-slate-400">{a.s}</div>
                </div>
                <span className={`tag ${a.tagCls}`}>{a.tagV}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="kpi-card p-5 fade-up">
        <div className="flex items-center gap-2.5 mb-4">
          <div className="w-8 h-8 rounded-lg bg-rose-50 text-rose-600 dark:bg-rose-500/15 dark:text-rose-400 flex items-center justify-center"><Stethoscope className="w-4 h-4" /></div>
          <h2 className="text-sm font-extrabold text-slate-800 dark:text-slate-100">Common Diseases - What To Watch</h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { d: 'FMD', c: 'text-rose-600', tagV: 'Call 1962', tagCls: 'bg-rose-50 text-rose-700 dark:bg-rose-500/15 dark:text-rose-400', s: 'Blistering, drooling, hoof pain. Isolate & report.' },
            { d: 'LSD', c: 'text-emerald-600', tagV: 'Vaccinate', tagCls: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400', s: 'Skin nodules, fever, milk drop. Vaccinate calves.' },
            { d: 'PPR', c: 'text-blue-600', tagV: 'Isolate', tagCls: 'bg-blue-50 text-blue-700 dark:bg-blue-500/15 dark:text-blue-400', s: 'Fever, nasal discharge. Common in goats/sheep.' },
            { d: 'Anthrax', c: 'text-amber-600', tagV: 'Urgent', tagCls: 'bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-400', s: 'Sudden death. Handle with gloves, report at once.' },
          ].map((d) => (
            <div key={d.d} className="rounded-xl border border-slate-200 dark:border-slate-700 p-4 hover:shadow-md transition">
              <div className="flex items-center justify-between">
                <div className={`text-lg font-black ${d.c}`}>{d.d}</div>
                <span className={`tag ${d.tagCls}`}>{d.tagV}</span>
              </div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">{d.s}</div>
            </div>
          ))}
        </div>
      </section>

      <Foot text="Farmer Support · Farmer Helpline 1962 (Toll Free)" />
    </main>
  )
}

/* ------------------------------------------------------------------ */
/* Field Officer Command                                              */
/* ------------------------------------------------------------------ */

function PaneOfficer() {
  return (
    <main className="w-full px-4 py-5 space-y-5">
      <ModHero
        crumb="PashuSahaya / Field Officer Command"
        live="FIELD OFFICER CONSOLE"
        liveCls="bg-sky-500/25 text-sky-100 border border-sky-400/50"
        title="Field Officer"
        accent="Command"
        accentCls="text-sky-300"
        desc="Log cases, assign containment zones and drive district action from a single tactical console."
        bg="animal3"
        overlay="linear-gradient(90deg, rgba(30,58,138,.95) 0%, rgba(30,58,138,.7) 50%, rgba(30,58,138,.25) 100%)"
        buttons={[
          <button key="m" className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-900 bg-white px-4 py-2 rounded-lg shadow hover:bg-slate-100 transition"><LogIn className="w-3.5 h-3.5" /> My Cases</button>,
          <span key="vo" className="tag bg-white/10 text-white/70 border border-white/20">view-only</span>,
        ]}
        ring={{ box: 'bg-blue-900', label: 'My District', value: 'Malda', sub: 'Zone: North', subCls: 'text-sky-200' }}
        ringNote="Live district console"
      />

      <KpiRow items={[
        { icon: Folder, tag: 'OPEN', tagCls: 'bg-sky-50 text-sky-700 dark:bg-sky-500/15 dark:text-sky-400', iconCls: 'bg-sky-50 text-sky-600 dark:bg-sky-500/15 dark:text-sky-400', value: '23', sub: 'Open Cases' },
        { icon: Clock, tag: 'PENDING', tagCls: 'bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-400', iconCls: 'bg-amber-50 text-amber-600 dark:bg-amber-500/15 dark:text-amber-400', value: '7', valueCls: 'pulse-border', sub: 'Verification Pending' },
        { icon: CheckCheck, tag: 'DONE', tagCls: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400', iconCls: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400', value: '142', sub: 'Resolved This Month' },
        { icon: Users, tag: 'TEAM', tagCls: 'bg-violet-50 text-violet-700 dark:bg-violet-500/15 dark:text-violet-400', iconCls: 'bg-violet-50 text-violet-600 dark:bg-violet-500/15 dark:text-violet-400', value: '18', sub: 'Field Agents' },
      ]} />

      <section className="grid lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 kpi-card p-5 fade-up">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-sky-50 text-sky-600 dark:bg-sky-500/15 dark:text-sky-400 flex items-center justify-center"><Activity className="w-4 h-4" /></div>
              <h2 className="text-sm font-extrabold text-slate-800 dark:text-slate-100">District Case Pipeline</h2>
            </div>
            <span className="tag bg-sky-50 text-sky-700 dark:bg-sky-500/15 dark:text-sky-400">This month</span>
          </div>
          <div className="flex items-end gap-3 h-44">
            {[
              { v: '60', h: '60%', l: 'W1', lCls: 'text-slate-400', tCls: 'text-slate-500 dark:text-slate-400' },
              { v: '72', h: '72%', l: 'W2', lCls: 'text-slate-400', tCls: 'text-slate-500 dark:text-slate-400' },
              { v: '66', h: '66%', l: 'W3', lCls: 'text-slate-400', tCls: 'text-slate-500 dark:text-slate-400' },
              { v: '84', h: '84%', l: 'W4 · Peak', lCls: 'font-bold text-sky-600 dark:text-sky-400', tCls: 'text-sky-600 dark:text-sky-400', bar: 'bar-anim shimmer', last: true },
            ].map((b, i) => (
              <div key={i} className="flex-1 h-full flex flex-col items-center gap-1.5">
                <div className={`text-[10px] font-bold ${b.tCls}`}>{b.v}</div>
                <div className="flex w-full flex-1 min-h-0 items-end">
                  <div className={`w-full rounded-t-lg bg-gradient-to-t from-blue-700 to-sky-400 ${b.bar || 'bar-anim'}`} style={{ height: b.h }}></div>
                </div>
                <span className={`text-[9px] ${b.lCls}`}>{b.l}</span>
              </div>
            ))}
          </div>
          <div className="mt-4 flex items-center gap-2 text-[10px] text-slate-400"><TrendingUp className="w-3 h-3" /> +40% cases vs last month &#183; average response &lt; 2 h</div>
        </div>
        <div className="kpi-card p-5 fade-up">
          <div className="flex items-center gap-2 mb-4"><span className="live-dot"></span><h2 className="text-sm font-extrabold text-slate-800 dark:text-slate-100">Action Required</h2></div>
          <div className="space-y-3">
            <LogItem icon={AlertTriangle} iconCls="bg-rose-50 text-rose-600 dark:bg-rose-500/15 dark:text-rose-400" title="Verify LSD-221" sub="Farm visit due · 10 min" />
            <LogItem icon={MapPin} iconCls="bg-amber-50 text-amber-600 dark:bg-amber-500/15 dark:text-amber-400" title="Assign containment zone" sub="Howrah · blocking" />
            <LogItem icon={ClipboardList} iconCls="bg-blue-50 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400" title="Submit weekly report" sub="Due today · 2:00 PM" />
          </div>
        </div>
      </section>

      <section className="kpi-card overflow-hidden fade-up">
        <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <h2 className="text-sm font-extrabold text-slate-800 dark:text-slate-100">My Field Cases</h2>
          <span className="text-[10px] font-semibold text-slate-400">view-only</span>
        </div>
        <Table head={['Case', 'Village', 'Type', 'Status', 'Assigned To']} rows={[
          [tag('C-2214', 'text-slate-700 dark:text-slate-200'), { v: 'Bhutni' }, { v: 'LSD' }, tag(<><span className="live-dot"></span> In Progress</>, 'bg-sky-50 text-sky-700 dark:bg-sky-500/15 dark:text-sky-400'), { v: 'MVU-2214' }],
          [tag('C-2213', 'text-slate-700 dark:text-slate-200'), { v: 'Kaliachak' }, { v: 'FMD' }, tag('Pending', 'bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-400'), { v: 'Unassigned' }],
          [tag('C-2211', 'text-slate-700 dark:text-slate-200'), { v: 'Shamsi' }, { v: 'PPR' }, tag('Resolved', 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400'), { v: 'RRT-09' }],
        ]} />
      </section>

      <Foot text="Field Officer Console" />
      <section className="grid md:grid-cols-3 gap-4">
        <PhotoChip src="cow" tag="Field Visit" tagCls="bg-teal-500/90 text-white" title="Block Abhiyan Review" sub="12 clusters visited · action log closed" />
        <PhotoChip src="goat" tag="Naka Check" tagCls="bg-blue-500/90 text-white" title="Movement-Ban Vigilance" sub="64 vehicles checked · 2 permits flagged" />
        <PhotoChip src="pig" tag="Tagging Drive" tagCls="bg-emerald-500/90 text-white" title="Ear-Tag Camps" sub="1,284 tags applied · Pashu Aadhaar sync" />
      </section>
    </main>
  )
}

/* ------------------------------------------------------------------ */
/* Epidemic Response Command                                          */
/* ------------------------------------------------------------------ */

function PaneEpidemic() {
  return (
    <main className="w-full px-4 py-5 space-y-5">
      <ModHero
        crumb="PashuSahaya / Epidemic Response Command"
        live="LIVE · CONTAINMENT COMMAND"
        liveCls="bg-rose-500/25 text-rose-100 border border-rose-400/50"
        title="Epidemic"
        accent="Response Command"
        accentCls="text-rose-300"
        desc="Command chain for FMD, LSD, PPR, Anthrax & ASF - quarantine enforcement, ring vaccination and containment zone management."
        bg="animal1"
        overlay="linear-gradient(90deg, rgba(136,19,55,.95) 0%, rgba(136,19,55,.7) 50%, rgba(136,19,55,.28) 100%)"
        buttons={[
          <span key="a" className="tag bg-white/10 text-white/70 border border-white/20">view-only</span>,
          <span key="b" className="tag bg-white/10 text-white/70 border border-white/20">view-only</span>,
        ]}
        ring={{ box: 'bg-rose-900', label: 'Containment', value: '14', sub: 'zones active', subCls: 'text-rose-200' }}
        ringNote="Situation synced just now"
      />

      <KpiRow items={[
        { icon: Shield, tag: 'RING', tagCls: 'bg-rose-50 text-rose-700 dark:bg-rose-500/15 dark:text-rose-400', iconCls: 'bg-rose-50 text-rose-600 dark:bg-rose-500/15 dark:text-rose-400', value: '1.2L', sub: 'Ring Vaccinated' },
        { icon: Lock, tag: 'QUAR', tagCls: 'bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-400', iconCls: 'bg-amber-50 text-amber-600 dark:bg-amber-500/15 dark:text-amber-400', value: '36', valueCls: 'pulse-border', sub: 'Quarantine Units' },
        { icon: MapPin, tag: 'ZONES', tagCls: 'bg-blue-50 text-blue-700 dark:bg-blue-500/15 dark:text-blue-400', iconCls: 'bg-blue-50 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400', value: '214', sub: 'Risk Districts' },
        { icon: Radar, tag: 'CPZ', tagCls: 'bg-violet-50 text-violet-700 dark:bg-violet-500/15 dark:text-violet-400', iconCls: 'bg-violet-50 text-violet-600 dark:bg-violet-500/15 dark:text-violet-400', value: '68', sub: 'Contained CPZ' },
      ]} />

      <section className="grid lg:grid-cols-2 gap-5">
        <div className="kpi-card p-5 fade-up">
          <div className="flex items-center gap-2.5 mb-5">
            <div className="w-8 h-8 rounded-lg bg-rose-50 text-rose-600 dark:bg-rose-500/15 dark:text-rose-400 flex items-center justify-center"><Target className="w-4 h-4" /></div>
            <h2 className="text-sm font-extrabold text-slate-800 dark:text-slate-100">Containment Zone Status</h2>
          </div>
          <SegBar segs={[
            { cls: 'bg-rose-500', w: '20%' }, { cls: 'bg-amber-500', w: '30%' },
            { cls: 'bg-sky-400', w: '35%' }, { cls: 'bg-slate-300 dark:bg-slate-600', w: '15%' },
          ]} />
          <div className="grid grid-cols-2 gap-3">
            <LegRow dot="bg-rose-500" label="Severe" sub="2 zones" pct="20%" pctCls="text-rose-600 dark:text-rose-400" />
            <LegRow dot="bg-amber-500" label="High" sub="3 zones" pct="30%" pctCls="text-amber-600 dark:text-amber-400" />
            <LegRow dot="bg-sky-400" label="Moderate" sub="6 zones" pct="35%" pctCls="text-sky-600 dark:text-sky-400" />
            <LegRow dot="bg-slate-300 dark:bg-slate-600" label="Stable" sub="3 zones" pct="15%" pctCls="text-slate-500 dark:text-slate-400" />
          </div>
          <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <span className="text-[11px] font-semibold text-slate-400">14 = 2 + 3 + 6 + 3</span>
            <span className="tag bg-rose-50 text-rose-700 dark:bg-rose-500/15 dark:text-rose-400"><Bell className="w-3 h-3" /> 36 quarantine units</span>
          </div>
        </div>
        <div className="kpi-card p-5 fade-up">
          <div className="flex items-center gap-2.5 mb-4">
            <div className="w-8 h-8 rounded-lg bg-rose-50 text-rose-600 dark:bg-rose-500/15 dark:text-rose-400 flex items-center justify-center"><Activity className="w-4 h-4" /></div>
            <h2 className="text-sm font-extrabold text-slate-800 dark:text-slate-100">Disease Action Matrix</h2>
          </div>
          <div className="space-y-3">
            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border-l-4 border-rose-500">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-rose-50 text-rose-600 dark:bg-rose-500/15 dark:text-rose-400 flex items-center justify-center"><AlertTriangle className="w-4 h-4" /></div>
                  <div className="text-xs font-extrabold text-slate-800 dark:text-slate-100">FMD</div>
                </div>
                <span className="tag bg-rose-50 text-rose-700 dark:bg-rose-500/15 dark:text-rose-400">Quarantine + ring</span>
              </div>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border-l-4 border-emerald-500">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400 flex items-center justify-center"><Syringe className="w-4 h-4" /></div>
                  <div className="text-xs font-extrabold text-slate-800 dark:text-slate-100">LSD</div>
                </div>
                <span className="tag bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400">Ring vaccination live</span>
              </div>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border-l-4 border-amber-500">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 dark:bg-amber-500/15 dark:text-amber-400 flex items-center justify-center"><Lock className="w-4 h-4" /></div>
                  <div className="text-xs font-extrabold text-slate-800 dark:text-slate-100">PPR</div>
                </div>
                <span className="tag bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-400">Movement restricted</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="grid lg:grid-cols-2 gap-5">
        <div className="kpi-card p-5 fade-up">
          <div className="flex items-center gap-2 mb-4"><span className="live-dot"></span><h2 className="text-sm font-extrabold text-slate-800 dark:text-slate-100">Containment Activity</h2></div>
          <div className="space-y-3">
            <LogItem icon={Lock} iconCls="bg-rose-50 text-rose-600 dark:bg-rose-500/15 dark:text-rose-400" title="Quarantine enforced · Malda" sub="3-km exclusion zone · 8 min ago" />
            <LogItem icon={Syringe} iconCls="bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400" title="Ring vaccination · Howrah" sub="1,240 doses · 22 min ago" />
            <LogItem icon={Radio} iconCls="bg-blue-50 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400" title="Zone alert broadcast" sub="North-East belt · 1 hr ago" />
          </div>
        </div>
        <div className="photo-chip min-h-[220px] fade-up">
          <img src={IMG.animal2} alt="Containment field operations" className="absolute inset-0" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent"></div>
          <div className="absolute top-4 left-4"><span className="tag bg-white/90 text-slate-800 shadow">Command Post</span></div>
          <div className="absolute bottom-0 left-0 right-0 p-5">
            <div className="text-white font-bold text-sm">Ring vaccination under way across 2 Eastern zones</div>
            <div className="text-white/70 text-[11px] mt-1">1.2L doses administered &#183; cold-chain ok</div>
          </div>
        </div>
      </section>

      <Foot text="Epidemic Response Command" />
    </main>
  )
}

/* ------------------------------------------------------------------ */
/* Router                                                             */
/* ------------------------------------------------------------------ */

const PANES = {
  'gis-map': PaneGisMap,
  'nadcp': PaneNadcp,
  'outbreak': PaneOutbreak,
  'mvu': PaneMvu,
  'vet-lab': PaneVetLab,
  'reports': PaneReports,
  'farmers': PaneFarmers,
  'officer': PaneOfficer,
  'epidemic': PaneEpidemic,
}

export default function ModulePanes({ module }) {
  const Pane = PANES[module]
  if (!Pane) return null
  return (
    <div className="flex-1 min-h-0 w-full overflow-y-auto custom-scrollbar bg-slate-100 dark:bg-slate-950">
      <Pane />
    </div>
  )
}
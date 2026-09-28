import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTheme } from '../context/ThemeContext'
import AIHelpDesk from '../components/AIHelpDesk'
import ModulePanes from './LandingPanes'
import {
  Shield, MapPin, Syringe, Truck, Phone, Mail, LogIn, Home, ShieldAlert,
  FlaskConical, BarChart3, User, AlertTriangle, Bug, ArrowRight, 
  Globe, Workflow, FilePlus2, Microscope, Navigation, ShieldCheck, 
  UserCheck, Building2, Menu, X, CheckCircle2, ChevronRight, Download, Users, Activity,
  Stethoscope, Database, Fingerprint, Lock
} from 'lucide-react'

const navLinks = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'gis-map', label: 'Live GIS Map', icon: MapPin },
  { id: 'nadcp', label: 'NADCP Drive', icon: Syringe },
  { id: 'outbreak', label: 'Outbreaks', icon: ShieldAlert },
  { id: 'mvu', label: 'MVU Dispatch', icon: Truck },
  { id: 'vet-lab', label: 'Vet Lab', icon: FlaskConical },
  { id: 'reports', label: 'Reports', icon: BarChart3 },
  { id: 'farmers', label: 'For Farmers', icon: User },
]

const modules = [
  {
    title: 'GIS Disease Map',
    icon: MapPin,
    mod: 'gis-map',
    desc: 'District / block / village level outbreak heatmaps with real-time cluster status.',
  },
  {
    title: 'NADCP Vaccination',
    icon: Syringe,
    mod: 'nadcp',
    desc: 'Track every dose from cold-chain to cattle tag — coverage cards and milestones.',
  },
  {
    title: 'Outbreak Corridor',
    icon: ShieldAlert,
    mod: 'outbreak',
    desc: 'Outbreak alerts mapped along livestock corridors with RRT escalation zones.',
  },
  {
    title: 'MVU / RRT Dispatch',
    icon: Truck,
    mod: 'mvu',
    desc: 'Mobile veterinary units geo-tracked and dispatched to the nearest hotspot.',
  },
  {
    title: 'Vet Lab Network',
    icon: FlaskConical,
    mod: 'vet-lab',
    desc: 'Sample intake, chain of custody, RT-PCR and serology results pushed directly.',
  },
  {
    title: 'Reports & Compliance',
    icon: BarChart3,
    mod: 'reports',
    desc: 'Auto-generated weekly coverage cards and regulatory export ready for ministries.',
  },
]

export default function Landing() {
  const { dark, toggleTheme } = useTheme()
  const navigate = useNavigate()
  
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [module, setModule] = useState('home')
  const [scrolled, setScrolled] = useState(false)

  const switchModule = (id) => {
    setModule(id)
    setMobileMenuOpen(false)
  }

  // To track inner scroll for the nav bar shadow effect
  const handleScroll = (e) => {
    if (e.target.scrollTop > 50) {
      setScrolled(true)
    } else {
      setScrolled(false)
    }
  }

  return (
    <div className={`w-full h-screen overflow-hidden flex flex-col font-sans ${dark ? 'bg-[#0b1120] text-slate-200' : 'bg-slate-50 text-slate-800'}`}>
      
      {/* ======================= */}
      {/* 1. TOP ACCESSIBILITY BAR */}
      {/* ======================= */}
      <div className="bg-[#1e293b] text-white text-[10px] md:text-[11px] font-semibold py-1.5 border-b border-slate-700 z-50 shrink-0">
        <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-2 md:gap-0">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
            <span className="uppercase tracking-widest text-slate-300">Government of India</span>
            <span className="hidden md:inline-block w-px h-3 bg-slate-600"></span>
            <span className="hidden md:inline-block text-slate-300 hover:text-white transition-colors cursor-pointer">Ministry of Fisheries, Animal Husbandry and Dairying</span>
          </div>
          <div className="flex flex-wrap items-center justify-center md:justify-end gap-3 md:gap-4">
            <a href="#main-content" className="hover:text-emerald-400 transition-colors uppercase tracking-wider">Skip to Main Content</a>
            <span className="w-px h-3 bg-slate-600"></span>
            <div className="flex items-center gap-1.5">
              <button className="px-2 py-0.5 border border-slate-600 rounded-sm hover:bg-slate-700 transition-colors">A-</button>
              <button className="px-2 py-0.5 border border-slate-600 rounded-sm hover:bg-slate-700 transition-colors">A</button>
              <button className="px-2 py-0.5 border border-slate-600 rounded-sm hover:bg-slate-700 transition-colors">A+</button>
            </div>
            <span className="w-px h-3 bg-slate-600"></span>
            <select className="bg-transparent border-none outline-none cursor-pointer uppercase font-bold hover:text-emerald-400 text-white tracking-wider">
              <option className="text-black" value="en">English</option>
              <option className="text-black" value="hi">हिन्दी</option>
            </select>
          </div>
        </div>
      </div>

      {/* ======================= */}
      {/* 2. MAIN IDENTITY BAR    */}
      {/* ======================= */}
      <div className={`relative z-40 shrink-0 ${dark ? 'bg-[#0f172a] border-slate-800' : 'bg-white border-slate-200'} py-4 px-4 sm:px-6 lg:px-8 border-b`}>
        <div className="w-full max-w-[1720px] mx-auto flex flex-col md:flex-row items-center justify-between gap-5 md:gap-0">
          
          <div className="flex items-center gap-4 lg:gap-5 cursor-pointer group" onClick={() => switchModule('home')}>
            <div className="relative">
              <div className="absolute -inset-1 bg-emerald-500 rounded-lg blur opacity-25 group-hover:opacity-50 transition duration-500"></div>
              <img src="/img/icon/Neural_Knights.jpeg" alt="Emblem" className="relative h-14 w-14 lg:h-16 lg:w-16 border border-slate-200 shadow-md object-cover bg-white p-1 rounded-lg" />
            </div>
            <div className="flex flex-col justify-center border-l-2 border-emerald-600 pl-4">
              <h1 className={`font-black text-2xl md:text-3xl lg:text-4xl leading-none tracking-tight ${dark ? 'text-white' : 'text-[#0f172a]'}`}>
                PashuSahaya
              </h1>
              <span className="text-[10px] md:text-xs lg:text-sm font-extrabold text-emerald-700 dark:text-emerald-500 uppercase tracking-widest mt-1">
                National Surveillance Grid
              </span>
              <span className={`text-[9px] md:text-[10px] lg:text-xs font-semibold mt-1 uppercase tracking-wider ${dark ? 'text-slate-400' : 'text-slate-500'}`}>
                Department of Animal Husbandry & Dairying
              </span>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-6 lg:gap-8">
             <div className="text-right group cursor-pointer">
                <span className={`block font-black text-lg lg:text-xl uppercase tracking-tighter ${dark ? 'text-white' : 'text-[#0f172a]'} group-hover:text-emerald-600 transition-colors`}>Digital India</span>
                <span className="block text-emerald-600 text-[10px] font-bold uppercase tracking-widest">Power to Empower</span>
             </div>
             <div className="w-px h-12 bg-slate-300 dark:bg-slate-700"></div>
             <div className="text-right group cursor-pointer">
                <span className={`block font-black text-lg lg:text-xl uppercase tracking-tighter ${dark ? 'text-white' : 'text-[#0f172a]'} group-hover:text-[#ea580c] transition-colors`}>G20</span>
                <span className="block text-[#ea580c] text-[10px] font-bold uppercase tracking-widest">Bharat 2026 INDIA</span>
             </div>
          </div>
        </div>
      </div>

      {/* ======================= */}
      {/* 3. STRICT NAVIGATION BAR*/}
      {/* ======================= */}
      <header className={`shrink-0 bg-[#0f172a] border-b-4 border-emerald-600 relative z-30 transition-shadow duration-300 ${scrolled ? 'shadow-2xl' : 'shadow-md'}`}>
        <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-14 lg:h-16">
          
          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center h-full no-scrollbar overflow-x-auto gap-1">
            {navLinks.map((item) => (
              <button
                key={item.id}
                onClick={() => switchModule(item.id)}
                className={`relative px-4 h-full flex items-center gap-2 text-xs lg:text-sm font-bold uppercase tracking-wider transition-all duration-300 ${
                  module === item.id 
                    ? 'text-emerald-400 bg-white/10' 
                    : 'text-slate-300 hover:text-white hover:bg-white/5'
                }`}
              >
                <item.icon size={16} className={module === item.id ? 'text-emerald-400' : 'text-slate-400'} />
                {item.label}
                {/* Active Indicator Line */}
                {module === item.id && (
                  <div className="absolute bottom-0 left-0 w-full h-1 bg-emerald-400"></div>
                )}
              </button>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center">
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="p-2 rounded text-white bg-white/10 hover:bg-white/20 transition-colors">
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Right Action (Login) */}
          <div className="flex items-center ml-auto">
            <button onClick={() => navigate('/login')} className="group relative bg-emerald-600 hover:bg-emerald-500 text-white px-6 py-2 lg:py-2.5 text-xs lg:text-sm font-black flex items-center gap-2 rounded-sm transition-all shadow-[0_0_15px_rgba(5,150,105,0.4)] hover:shadow-[0_0_25px_rgba(5,150,105,0.6)] uppercase tracking-widest overflow-hidden">
              <span className="absolute inset-0 w-full h-full bg-white/20 -translate-x-full group-hover:animate-[shimmer_1s_forwards]"></span>
              <LogIn size={18} className="relative z-10" /> 
              <span className="relative z-10">Official Login</span>
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 w-full bg-[#0f172a] border-b-4 border-emerald-600 shadow-2xl z-50">
            {navLinks.map((item) => (
              <button
                key={item.id}
                onClick={() => { switchModule(item.id); setMobileMenuOpen(false); }}
                className={`w-full text-left flex items-center gap-3 px-6 py-4 text-sm font-bold uppercase tracking-wider transition-colors ${
                  module === item.id 
                    ? 'border-l-4 border-emerald-500 text-emerald-400 bg-white/10' 
                    : 'border-l-4 border-transparent text-slate-300 hover:bg-white/5 hover:text-white'
                }`}
              >
                <item.icon size={18} className={module === item.id ? 'text-emerald-400' : 'text-slate-400'} />
                {item.label}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* ======================= */}
      {/* 4. INNER SCROLL CONTENT */}
      {/* ======================= */}
      <div id="main-content" className="flex-1 overflow-y-auto overflow-x-hidden smooth-scroll flex flex-col relative" onScroll={handleScroll}>
        <main className="flex-1 flex flex-col">
          {module === 'home' ? (
            <div className="flex flex-col min-h-full">
              
              {/* --- SCROLLING TICKER --- */}
              <div className="bg-[#b91c1c] text-white py-2 border-b border-red-800 shrink-0 shadow-inner z-20 relative">
                <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center">
                  <span className="shrink-0 bg-white text-red-700 px-3 py-0.5 rounded-sm text-[10px] lg:text-xs font-black uppercase tracking-widest flex items-center gap-1.5 mr-4 shadow-sm">
                    <AlertTriangle size={14} className="animate-pulse" /> FLASH
                  </span>
                  <div className="overflow-hidden relative flex-1">
                    <div className="whitespace-nowrap animate-[marquee_20s_linear_infinite] text-xs lg:text-sm font-bold tracking-wide">
                      <span className="mx-4">⚠️ Lumpy Skin Disease (LSD) outbreak reported in Deoghar, Jharkhand - 17 active clusters.</span>
                      <span className="mx-4 text-red-200">•</span>
                      <span className="mx-4">💉 NADCP Phase 3 vaccination drive commencing in Gujarat from Monday.</span>
                      <span className="mx-4 text-red-200">•</span>
                      <span className="mx-4">⚠️ Foot & Mouth Disease (FMD) containment zone declared in Satara, Maharashtra.</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* --- IMMERSIVE HERO SECTION --- */}
              <section className="relative bg-[#0f172a] text-white overflow-hidden shrink-0">
                {/* Modern Mesh Gradient Background */}
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-slate-800 via-[#0f172a] to-emerald-950 opacity-90"></div>
                {/* Grid Overlay */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
                
                <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-16 md:py-24 lg:py-32 grid lg:grid-cols-2 gap-12 items-center">
                  
                  {/* Hero Text */}
                  <div className="flex flex-col justify-center animate-[fade-in-up_0.8s_ease-out]">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-950/50 border border-emerald-500/30 text-emerald-400 text-xs font-bold uppercase tracking-widest w-max mb-6">
                      <ShieldCheck size={14} /> National Grid Online
                    </div>
                    
                    <h2 className="text-4xl md:text-5xl lg:text-7xl font-black tracking-tighter leading-[1.1] mb-6">
                      Livestock Disease <br/>
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300 filter drop-shadow-[0_0_10px_rgba(52,211,153,0.3)]">
                        Surveillance System
                      </span>
                    </h2>
                    
                    <p className="text-slate-300 text-base md:text-lg lg:text-xl leading-relaxed max-w-xl font-medium mb-10 border-l-4 border-emerald-500 pl-4">
                      An integrated command and control platform for outbreak detection, rapid mobile veterinary dispatch, and national vaccination tracking.
                    </p>
                    
                    <div className="flex flex-col sm:flex-row gap-4">
                      <button onClick={() => switchModule('gis-map')} className="bg-emerald-500 hover:bg-emerald-400 text-[#0f172a] px-8 py-3.5 text-sm lg:text-base font-black rounded-sm transition-all shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:shadow-[0_0_30px_rgba(16,185,129,0.5)] flex items-center justify-center gap-2 uppercase tracking-widest">
                        <Globe size={18} /> Open GIS Map
                      </button>
                      <button onClick={() => switchModule('reports')} className="bg-slate-800/80 hover:bg-slate-700 text-white border border-slate-600 px-8 py-3.5 text-sm lg:text-base font-bold rounded-sm transition-colors flex items-center justify-center gap-2 uppercase tracking-widest backdrop-blur-sm">
                        <Download size={18} /> Public Reports
                      </button>
                    </div>
                  </div>

                  {/* Hero Visual / Floating Stats */}
                  <div className="relative h-full min-h-[400px] hidden lg:flex items-center justify-center animate-[fade-in_1.2s_ease-out]">
                    {/* Glow behind */}
                    <div className="absolute inset-0 bg-emerald-500/20 blur-[100px] rounded-full"></div>
                    
                    {/* BENTO STATS INSIDE HERO */}
                    <div className="relative grid grid-cols-2 gap-4 w-full max-w-md">
                      <div className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-2xl shadow-2xl transform hover:-translate-y-2 transition-transform">
                        <Activity className="text-emerald-400 mb-4 h-8 w-8" />
                        <div className="text-4xl font-black text-white mb-1">736</div>
                        <div className="text-xs font-bold text-emerald-400 uppercase tracking-widest">Districts Active</div>
                      </div>
                      
                      <div className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-2xl shadow-2xl transform translate-y-8 hover:-translate-y-0 transition-transform">
                        <ShieldAlert className="text-red-400 mb-4 h-8 w-8" />
                        <div className="text-4xl font-black text-white mb-1">12</div>
                        <div className="text-xs font-bold text-red-400 uppercase tracking-widest">Active Clusters</div>
                      </div>

                      <div className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-2xl shadow-2xl transform hover:-translate-y-2 transition-transform">
                        <Syringe className="text-blue-400 mb-4 h-8 w-8" />
                        <div className="text-4xl font-black text-white mb-1">1.2M</div>
                        <div className="text-xs font-bold text-blue-400 uppercase tracking-widest">Vaccine Doses</div>
                      </div>

                      <div className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-2xl shadow-2xl transform translate-y-8 hover:-translate-y-0 transition-transform">
                        <Truck className="text-amber-400 mb-4 h-8 w-8" />
                        <div className="text-4xl font-black text-white mb-1">14</div>
                        <div className="text-xs font-bold text-amber-400 uppercase tracking-widest">MVUs Deployed</div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* --- PREMIUM BENTO GRID (Core Infrastructure) --- */}
              <section className={`py-16 lg:py-24 ${dark ? 'bg-[#0b1120]' : 'bg-slate-50'}`}>
                <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8">
                  
                  <div className="mb-12 border-l-4 border-emerald-500 pl-4">
                    <h2 className={`text-2xl lg:text-4xl font-black uppercase tracking-tight ${dark ? 'text-white' : 'text-slate-900'}`}>
                      Command, Control & Coverage
                    </h2>
                    <p className={`mt-2 text-sm lg:text-base font-semibold ${dark ? 'text-slate-400' : 'text-slate-500'}`}>
                      Integrated modules powering the National Digital Livestock Mission.
                    </p>
                  </div>

                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {modules.map((m, idx) => (
                      <div 
                        key={m.title} 
                        onClick={() => switchModule(m.mod)}
                        className={`group cursor-pointer rounded-xl p-6 lg:p-8 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-xl ${dark ? 'bg-[#1e293b] border-slate-700 hover:border-emerald-500/50 hover:bg-[#1e293b]/80' : 'bg-white border-slate-200 hover:border-emerald-500/50 hover:bg-emerald-50/50'} border-2`}
                      >
                        <div className="flex items-center justify-between mb-6">
                          <div className={`p-3 rounded-lg ${dark ? 'bg-slate-800' : 'bg-slate-100'} group-hover:bg-emerald-100 transition-colors`}>
                            <m.icon size={28} className="text-emerald-600 dark:text-emerald-400" />
                          </div>
                          <ArrowRight size={20} className="text-slate-400 group-hover:text-emerald-600 transform group-hover:translate-x-1 transition-all" />
                        </div>
                        <h3 className={`text-lg lg:text-xl font-black mb-3 tracking-tight ${dark ? 'text-white' : 'text-slate-900'}`}>
                          {m.title}
                        </h3>
                        <p className={`text-sm font-medium leading-relaxed ${dark ? 'text-slate-400' : 'text-slate-600'}`}>
                          {m.desc}
                        </p>
                      </div>
                    ))}
                  </div>

                </div>
              </section>

              {/* --- WORKFLOW SECTION --- */}
              <section className={`py-16 lg:py-24 border-t ${dark ? 'bg-[#0f172a] border-slate-800' : 'bg-white border-slate-200'}`}>
                <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-16 items-center">
                  
                  {/* Steps */}
                  <div>
                    <div className="mb-10 border-l-4 border-emerald-500 pl-4">
                      <h2 className={`text-2xl lg:text-4xl font-black uppercase tracking-tight ${dark ? 'text-white' : 'text-slate-900'}`}>
                        Operational Protocol
                      </h2>
                      <p className={`mt-2 text-sm lg:text-base font-medium max-w-lg ${dark ? 'text-slate-400' : 'text-slate-500'}`}>
                        Standard Operating Procedure (SOP) for disease outbreak detection, verification, containment, and resolution across all districts.
                      </p>
                    </div>

                    <div className="space-y-8 relative before:absolute before:inset-0 before:ml-[1.4rem] before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-300 before:to-transparent">
                      
                      {[
                        { step: '1', title: 'FIELD REPORT', desc: 'Farmers & officers instantly file geo-tagged case reports from any mobile device.', icon: Globe },
                        { step: '2', title: 'AI & LAB TRIAGE', desc: 'Incoming reports are analyzed; laboratories confirm pathogens and flag regional risk.', icon: Microscope },
                        { step: '3', title: 'RAPID DISPATCH', desc: 'The nearest RRT / Mobile Veterinary Unit is auto-assigned to the exact GPS coordinates.', icon: Truck },
                        { step: '4', title: 'CONTAIN & RESOLVE', desc: 'Vaccination rings are deployed, treatments administered, and the cluster is marked safe.', icon: ShieldCheck },
                      ].map((item, i) => (
                        <div key={item.step} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                          <div className={`flex items-center justify-center w-12 h-12 rounded-full border-4 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 ${dark ? 'bg-slate-800 border-slate-700 text-emerald-400' : 'bg-white border-slate-200 text-emerald-600'}`}>
                            <span className="font-black text-lg">{item.step}</span>
                          </div>
                          <div className={`w-[calc(100%-4rem)] md:w-[calc(50%-3rem)] p-6 rounded-xl border shadow-sm transition-all hover:shadow-md ${dark ? 'bg-[#1e293b] border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
                            <h4 className={`text-base font-black uppercase tracking-wide mb-2 ${dark ? 'text-white' : 'text-slate-900'}`}>{item.title}</h4>
                            <p className={`text-sm font-medium ${dark ? 'text-slate-400' : 'text-slate-600'}`}>{item.desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Auth Roles Box */}
                  <div className={`p-8 lg:p-10 rounded-2xl border-2 shadow-xl ${dark ? 'bg-[#1e293b] border-slate-700' : 'bg-slate-50 border-emerald-100'}`}>
                    <h3 className={`text-lg font-black uppercase tracking-widest mb-8 pb-4 border-b ${dark ? 'text-white border-slate-700' : 'text-slate-900 border-slate-200'} flex items-center gap-3`}>
                      <UserCheck className="text-emerald-500" /> Authorized Personnel Roles
                    </h3>
                    <div className="space-y-6">
                      {[
                        { role: 'District V.O.', desc: 'Monitor district health and track coverage cards.', icon: Building2 },
                        { role: 'Field Officer', desc: 'Report cases on the spot, receive rapid alerts.', icon: Stethoscope },
                        { role: 'Laboratory', desc: 'Push diagnostic results, keep audit trails clean.', icon: Microscope },
                        { role: 'Farmers', desc: 'Report sick animals, get injection reminders.', icon: Users },
                      ].map(r => (
                        <div key={r.role} className="flex gap-4 items-start">
                          <div className="p-3 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 rounded-lg">
                            <r.icon size={20} />
                          </div>
                          <div>
                            <h4 className={`text-sm font-bold uppercase tracking-wide ${dark ? 'text-white' : 'text-slate-900'}`}>{r.role}</h4>
                            <p className={`text-xs font-medium mt-1 ${dark ? 'text-slate-400' : 'text-slate-600'}`}>{r.desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </section>

            </div>
          ) : (
            <ModulePanes module={module} />
          )}
        </main>

        {/* ======================= */}
        {/* 5. MASSIVE GOVT FOOTER  */}
        {/* ======================= */}
        <footer className="shrink-0 bg-[#0b1120] text-slate-300 border-t-8 border-emerald-600 relative z-10 pt-16 pb-8">
          <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-12">
              
              {/* Col 1 */}
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <img src="/img/icon/Neural_Knights.jpeg" alt="Logo" className="h-10 w-10 bg-white rounded p-0.5"/>
                  <div>
                    <h4 className="font-black text-white text-xl tracking-tight uppercase">PashuSahaya</h4>
                    <p className="text-[9px] text-emerald-500 font-bold uppercase tracking-widest">Government of India</p>
                  </div>
                </div>
                <p className="text-xs leading-relaxed text-slate-400 font-medium mb-6">
                  National Digital Livestock Mission initiative for disease surveillance, response, and monitoring. Integrating robust technology to empower farmers and protect national livestock.
                </p>
                <div className="inline-flex items-center gap-2 px-3 py-1.5 border border-slate-700 bg-slate-800/50 rounded text-xs font-bold text-slate-300">
                   <Shield size={14} className="text-emerald-500" /> NIC Secured Portal
                </div>
              </div>

              {/* Col 2 */}
              <div>
                <h4 className="text-white text-sm font-black uppercase tracking-widest mb-6 border-b border-slate-800 pb-2">Quick Links</h4>
                <ul className="space-y-3 text-sm font-semibold text-slate-400">
                  <li><a href="#" className="hover:text-emerald-400 transition-colors flex items-center gap-2"><ChevronRight size={14}/> Live Disease Map</a></li>
                  <li><a href="#" className="hover:text-emerald-400 transition-colors flex items-center gap-2"><ChevronRight size={14}/> Vaccination Drives</a></li>
                  <li><a href="#" className="hover:text-emerald-400 transition-colors flex items-center gap-2"><ChevronRight size={14}/> Public Reports</a></li>
                  <li><a href="#" className="hover:text-emerald-400 transition-colors flex items-center gap-2"><ChevronRight size={14}/> NGO Partnerships</a></li>
                </ul>
              </div>

              {/* Col 3 */}
              <div>
                <h4 className="text-white text-sm font-black uppercase tracking-widest mb-6 border-b border-slate-800 pb-2">Contact & Help</h4>
                <ul className="space-y-4 text-sm font-semibold text-slate-400">
                  <li className="flex items-start gap-3">
                    <Phone size={16} className="text-emerald-500 shrink-0 mt-0.5" />
                    <div>
                      <span className="block text-xs uppercase tracking-widest text-slate-500 mb-0.5">Toll Free Helpline</span>
                      <span className="text-white font-bold">1962</span>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Building2 size={16} className="text-emerald-500 shrink-0 mt-0.5" />
                    <div>
                      <span className="block text-xs uppercase tracking-widest text-slate-500 mb-0.5">Central Control Room</span>
                      <span className="text-slate-300">Krishi Bhavan, New Delhi</span>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Mail size={16} className="text-emerald-500 shrink-0 mt-0.5" />
                    <div>
                      <span className="block text-xs uppercase tracking-widest text-slate-500 mb-0.5">Email Support</span>
                      <span className="text-slate-300">support@pashusahaya.gov.in</span>
                    </div>
                  </li>
                </ul>
              </div>

              {/* Col 4 */}
              <div>
                <h4 className="text-white text-sm font-black uppercase tracking-widest mb-6 border-b border-slate-800 pb-2">Information</h4>
                <ul className="space-y-3 text-sm font-semibold text-slate-400">
                  <li><a href="#" className="hover:text-emerald-400 transition-colors flex items-center gap-2"><ChevronRight size={14}/> Website Policies</a></li>
                  <li><a href="#" className="hover:text-emerald-400 transition-colors flex items-center gap-2"><ChevronRight size={14}/> Terms and Conditions</a></li>
                  <li><a href="#" className="hover:text-emerald-400 transition-colors flex items-center gap-2"><ChevronRight size={14}/> Web Information Manager</a></li>
                  <li><a href="#" className="hover:text-emerald-400 transition-colors flex items-center gap-2"><ChevronRight size={14}/> Accessibility Statement</a></li>
                </ul>
              </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left text-[10px] uppercase tracking-widest font-bold text-slate-500">
              <p>Content owned and managed by Ministry of Fisheries, Animal Husbandry & Dairying, Govt. of India</p>
              <p>&copy; 2026 PashuSahaya. All Rights Reserved.</p>
            </div>
          </div>
        </footer>

      </div>
      
      {/* Universal Floating AI Assistant */}
      <AIHelpDesk />
    </div>
  )
}

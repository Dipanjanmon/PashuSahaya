import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTheme } from '../context/ThemeContext'
import AIHelpDesk from '../components/AIHelpDesk'
import ModulePanes from './LandingPanes'
import {
  Shield, MapPin, Syringe, Truck, Phone, Mail, LogIn, Home, ShieldAlert,
  FlaskConical, BarChart3, User, AlertTriangle, Bug, ArrowRight, 
  Globe, Workflow, FilePlus2, Microscope, Navigation, ShieldCheck, 
  UserCheck, Building2, Menu, X, CheckCircle2, ChevronRight, Download, Users, Activity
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
    border: 'border-l-red-600',
  },
  {
    title: 'NADCP Vaccination',
    icon: Syringe,
    mod: 'nadcp',
    desc: 'Track every dose from cold-chain to cattle tag — coverage cards and milestones.',
    border: 'border-l-blue-600',
  },
  {
    title: 'Outbreak Corridor',
    icon: ShieldAlert,
    mod: 'outbreak',
    desc: 'Outbreak alerts mapped along livestock corridors with RRT escalation zones.',
    border: 'border-l-amber-500',
  },
  {
    title: 'MVU / RRT Dispatch',
    icon: Truck,
    mod: 'mvu',
    desc: 'Mobile veterinary units geo-tracked and dispatched to the nearest hotspot.',
    border: 'border-l-emerald-600',
  },
  {
    title: 'Vet Lab Network',
    icon: FlaskConical,
    mod: 'vet-lab',
    desc: 'Sample intake, chain of custody, RT-PCR and serology results pushed directly.',
    border: 'border-l-purple-600',
  },
  {
    title: 'Reports & Compliance',
    icon: BarChart3,
    mod: 'reports',
    desc: 'Auto-generated weekly coverage cards and regulatory export ready for ministries.',
    border: 'border-l-cyan-600',
  },
]

const workflowSteps = [
  { num: '1', label: 'Field Report', icon: FilePlus2, desc: 'Farmers & officers instantly file geo-tagged case reports from any mobile device.' },
  { num: '2', label: 'AI & Lab Triage', icon: Microscope, desc: 'Incoming reports are analyzed; laboratories confirm pathogens and flag regional risk.' },
  { num: '3', label: 'Rapid Dispatch', icon: Navigation, desc: 'The nearest RRT / Mobile Veterinary Unit is auto-assigned to the exact GPS coordinates.' },
  { num: '4', label: 'Contain & Resolve', icon: ShieldCheck, desc: 'Vaccination rings are deployed, treatments administered, and the cluster is marked safe.' },
]

const roles = [
  { title: 'District V.O.', icon: Shield, desc: 'Monitor district health and track coverage cards.' },
  { title: 'Field Officer', icon: UserCheck, desc: 'Report cases on the spot, receive rapid alerts.' },
  { title: 'Laboratory', icon: FlaskConical, desc: 'Push diagnostic results, keep audit trails clean.' },
  { title: 'Farmers', icon: User, desc: 'Report sick animals, get injection reminders.' },
]

export default function Landing() {
  const { dark } = useTheme()
  const navigate = useNavigate()
  const [module, setModule] = useState('home')
  const [slide, setSlide] = useState(0)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const heroSlides = [
    '/img/farms/animal1.jpg',
    '/img/farms/animal2.jpg',
    '/img/farms/animal3.jpg',
  ]

  const switchModule = (id) => {
    setModule(id)
    setMobileMenuOpen(false)
    window.scrollTo({ top: 0, behavior: 'auto' })
  }

  useEffect(() => {
    if (module !== 'home') return undefined
    const t = setInterval(() => setSlide((s) => (s + 1) % heroSlides.length), 6000)
    return () => clearInterval(t)
  }, [module])

  return (
    <div className={`w-full h-screen overflow-hidden flex flex-col font-sans ${dark ? 'bg-slate-900 text-slate-200' : 'bg-slate-50 text-slate-800'}`}>
      
            {/* --- ACCESSIBILITY / TOP BAR --- */}
      <div className="bg-[#1e293b] text-white text-[10px] md:text-[11px] font-medium py-1.5 border-b border-slate-700 z-50 relative">
        <div className="w-full max-w-[1720px] mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-2 md:gap-0">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 md:gap-3">
            <span className="uppercase tracking-widest text-slate-300">Government of India</span>
            <span className="hidden md:inline-block w-px h-3 bg-slate-600"></span>
            <span className="hidden md:inline-block text-slate-300">Ministry of Fisheries, Animal Husbandry and Dairying</span>
          </div>
          <div className="flex flex-wrap items-center justify-center md:justify-end gap-3 md:gap-4">
            <a href="#" className="hover:text-emerald-300 transition-colors uppercase">Skip to Main Content</a>
            <span className="w-px h-3 bg-slate-600"></span>
            <div className="flex items-center gap-2">
              <button className="px-1.5 border border-slate-600 hover:bg-slate-700">A-</button>
              <button className="px-1.5 border border-slate-600 hover:bg-slate-700">A</button>
              <button className="px-1.5 border border-slate-600 hover:bg-slate-700">A+</button>
            </div>
            <span className="w-px h-3 bg-slate-600"></span>
            <select className="bg-transparent border-none outline-none cursor-pointer uppercase hover:text-emerald-300 text-white">
              <option className="text-black" value="en">English</option>
              <option className="text-black" value="hi">हिन्दी</option>
            </select>
          </div>
        </div>
      </div>

      {/* --- IDENTITY BAR (Logo & Emblem) --- */}
      <div className={+""+
elative z-40 +"$"+{dark ? 'bg-slate-900 border-slate-700' : 'bg-white border-slate-200'} py-4 px-4+""+}>
        <div className="w-full max-w-[1720px] mx-auto flex flex-col md:flex-row items-center justify-between gap-4 md:gap-0">
          
          <div className="flex items-center gap-4 cursor-pointer" onClick={() => switchModule('home')}>
            <img src="/img/icon/Neural_Knights.jpeg" alt="Emblem" className="h-12 w-12 md:h-16 md:w-16 border border-slate-300 shadow-sm object-cover bg-white p-0.5 rounded-sm" />
            <div className="flex flex-col justify-center border-l-2 border-emerald-600 pl-3 md:pl-4">
              <h1 className={+""+ont-black text-2xl md:text-3xl leading-none tracking-tight +"$"+{dark ? 'text-white' : 'text-[#0f172a]'}+""+}>
                PashuSahaya
              </h1>
              <span className="text-[10px] md:text-xs font-bold text-emerald-700 dark:text-emerald-500 uppercase tracking-widest mt-1">
                National Surveillance Grid
              </span>
              <span className={+""+	ext-[9px] md:text-[10px] font-medium mt-0.5 +"$"+{dark ? 'text-slate-400' : 'text-slate-500'}+""+}>
                Department of Animal Husbandry & Dairying
              </span>
            </div>
          </div>

          <div className="hidden lg:flex items-center gap-6">
             <div className="text-right">
                <span className={+""+lock font-black text-lg uppercase tracking-tight +"$"+{dark ? 'text-white' : 'text-[#0f172a]'}+""+}>Digital India</span>
                <span className="block text-emerald-600 text-[10px] font-bold uppercase tracking-widest">Power to Empower</span>
             </div>
             <div className="w-px h-10 bg-slate-300"></div>
             <div className="text-right">
                <span className={+""+lock font-black text-lg uppercase tracking-tight +"$"+{dark ? 'text-white' : 'text-[#0f172a]'}+""+}>G20</span>
                <span className="block text-[#ea580c] text-[10px] font-bold uppercase tracking-widest">Bharat 2026 INDIA</span>
             </div>
          </div>

        </div>
      </div>

      {/* --- STRICT NAV BAR (Sticky) --- */}
      <header className="sticky top-0 z-50 bg-[#0f172a] shadow-md border-b-2 border-emerald-600">
        <div className="w-full max-w-[1720px] mx-auto px-4 flex items-center justify-between h-14">
          
          {/* Desktop Nav */}
          <div className="hidden md:flex items-center h-full no-scrollbar overflow-x-auto">
            {navLinks.map((item) => (
              <button
                key={item.id}
                onClick={() => switchModule(item.id)}
                className={+""+whitespace-nowrap flex items-center gap-2 px-5 h-full text-xs font-bold transition-all border-b-4 +"$"+{
                  module === item.id 
                    ? 'border-emerald-500 text-white bg-white/10' 
                    : 'border-transparent text-slate-300 hover:bg-white/5 hover:text-white'
                }+""+}
              >
                <item.icon size={14} className={module === item.id ? 'text-emerald-400' : 'text-slate-400'} />
                {item.label}
              </button>
            ))}
          </div>

          {/* Right Action */}
          <div className="flex items-center gap-3 ml-auto py-2">
            <button onClick={() => navigate('/login')} className="bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-1.5 text-xs font-bold flex items-center gap-2 border border-emerald-500 rounded transition-colors shadow-sm uppercase tracking-wider">
              <LogIn size={14} /> Official Login
            </button>
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden p-1.5 rounded text-white bg-slate-800 border border-slate-700">
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute w-full left-0 bg-[#0f172a] border-b border-slate-700 shadow-xl z-50">
            {navLinks.map((item) => (
              <button
                key={item.id}
                onClick={() => { switchModule(item.id); setMobileMenuOpen(false); }}
                className={+""+w-full text-left flex items-center gap-3 px-5 py-3.5 text-sm font-bold border-l-4 transition-colors +"$"+{
                  module === item.id 
                    ? 'border-emerald-500 text-white bg-white/10' 
                    : 'border-transparent text-slate-300 hover:bg-white/5 hover:text-white'
                }+""+}
              >
                <item.icon size={16} className={module === item.id ? 'text-emerald-400' : 'text-slate-400'} />
                {item.label}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* Inner Scroll Container */}
      <div className="flex-1 overflow-y-auto overflow-x-hidden smooth-scroll flex flex-col">
        {/* --- PAGE CONTENT --- */}
      <main className="flex-1">
        {module === 'home' ? (
          <div>
            
            {/* Live Ticker (Strict & Flat) */}
            <div className="bg-[#b91c1c] text-white py-2 border-b border-red-800">
              <div className="w-full max-w-[1720px] mx-auto px-4 flex items-center">
                <span className="shrink-0 bg-white text-red-700 px-2 py-0.5 rounded-sm text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 mr-3 border border-red-300">
                  <AlertTriangle size={12} /> Alert
                </span>
                <marquee scrollamount="5" className="text-xs font-medium tracking-wide">
                  Lumpy Skin Disease (LSD) outbreak reported in Deoghar, Jharkhand - 17 active clusters. Immediate MVU dispatch underway. • NADCP Round-VIII active across 26 states.
                </marquee>
              </div>
            </div>

            {/* --- HERO SECTION (Structural & Formal) --- */}
            <section className="bg-slate-900 border-b border-slate-800">
              <div className="w-full max-w-[1720px] mx-auto grid lg:grid-cols-2">
                {/* Text Content */}
                <div className="p-6 md:p-12 lg:py-20 flex flex-col justify-center relative z-10">
                  <div className="inline-flex items-center gap-2 mb-6 w-fit border border-slate-700 bg-slate-800/80 px-3 py-1 rounded-sm">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                    <span className="text-[10px] font-bold text-slate-300 uppercase tracking-widest">National Grid Online</span>
                  </div>
                  <h2 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-4 tracking-tight">
                    Livestock Disease <br />
                    <span className="text-emerald-500">Surveillance System</span>
                  </h2>
                  <p className="text-slate-400 text-sm md:text-base leading-relaxed max-w-lg font-medium mb-8">
                    An integrated command and control platform for outbreak detection, rapid mobile veterinary dispatch, and national vaccination tracking.
                  </p>
                  
                  <div className="flex flex-wrap gap-4">
                    <button onClick={() => switchModule('gis-map')} className="bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold uppercase tracking-wider px-6 py-3 rounded-md flex items-center gap-2 transition-colors border border-emerald-700 shadow-sm">
                      <Globe size={16} /> Open GIS Map
                    </button>
                    <button onClick={() => switchModule('reports')} className="bg-transparent hover:bg-slate-800 text-white text-sm font-bold uppercase tracking-wider px-6 py-3 rounded-md flex items-center gap-2 transition-colors border border-slate-600">
                      <Download size={16} /> Public Reports
                    </button>
                  </div>
                </div>

                {/* Structured Image block */}
                <div className="relative h-64 lg:h-auto border-l border-slate-800">
                  <img
                    key={slide}
                    src={heroSlides[slide]}
                    alt="Livestock Surveillance"
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-slate-900/40"></div>
                  {/* Formal Image Caption/Overlay */}
                  <div className="absolute bottom-0 inset-x-0 bg-slate-900/80 border-t border-slate-700 p-3 flex justify-between items-center">
                     <span className="text-xs text-slate-300 font-medium">Field Operations Monitoring</span>
                     <div className="flex gap-1.5">
                       {heroSlides.map((s, i) => (
                         <div key={i} className={`w-2 h-2 rounded-none border border-slate-500 ${i === slide ? 'bg-emerald-500 border-emerald-500' : 'bg-transparent'}`}></div>
                       ))}
                     </div>
                  </div>
                </div>
              </div>
            </section>

            {/* --- DASHBOARD PANELS (Strict Grid) --- */}
            <section className={`py-12 ${dark ? 'bg-slate-900' : 'bg-slate-100'}`}>
              <div className="w-full max-w-[1720px] mx-auto px-4 grid lg:grid-cols-3 gap-6">
                
                {/* National Coverage Panel */}
                <div className={`lg:col-span-1 border rounded-md shadow-sm overflow-hidden flex flex-col ${dark ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-300'}`}>
                  <div className={`px-4 py-3 border-b flex items-center justify-between ${dark ? 'bg-slate-900 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
                    <h3 className={`text-xs font-bold uppercase tracking-wider ${dark ? 'text-slate-300' : 'text-slate-700'}`}>National Coverage</h3>
                    <Globe size={14} className="text-slate-400" />
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-center">
                    <div className="flex items-end justify-between mb-4">
                      <div>
                        <h4 className={`text-4xl font-bold tracking-tight ${dark ? 'text-white' : 'text-slate-900'}`}>
                          736<span className={`text-xl font-normal ${dark ? 'text-slate-500' : 'text-slate-400'}`}>/766</span>
                        </h4>
                        <p className="text-xs font-bold text-emerald-600 mt-1 uppercase tracking-wider">Districts Reporting</p>
                      </div>
                      <div className="text-right">
                        <span className="inline-block bg-emerald-100 text-emerald-800 text-xs font-bold px-2 py-1 rounded border border-emerald-200">
                          96.1% Active
                        </span>
                      </div>
                    </div>
                    {/* Strict Progress Bar */}
                    <div className={`h-2.5 rounded-sm overflow-hidden border ${dark ? 'bg-slate-700 border-slate-600' : 'bg-slate-200 border-slate-300'}`}>
                      <div className="h-full bg-emerald-600 w-[96.1%] border-r border-emerald-800"></div>
                    </div>
                  </div>
                </div>

                {/* Live Operations Panel */}
                <div className={`lg:col-span-2 border rounded-md shadow-sm overflow-hidden flex flex-col ${dark ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-300'}`}>
                  <div className={`px-4 py-3 border-b flex items-center justify-between ${dark ? 'bg-slate-900 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
                    <h3 className={`text-xs font-bold uppercase tracking-wider ${dark ? 'text-slate-300' : 'text-slate-700'}`}>Live Operations Status</h3>
                    <Activity size={14} className="text-slate-400" />
                  </div>
                  <div className="p-0 grid grid-cols-2 sm:grid-cols-4 divide-x divide-y sm:divide-y-0 border-t-0 flex-1">
                    {[
                      { l: 'Active Clusters', v: '12', i: ShieldAlert, c: 'text-red-600' },
                      { l: 'Vaccine Doses', v: '1.2M', i: Syringe, c: 'text-emerald-600' },
                      { l: 'MVUs Deployed', v: '14', i: Truck, c: 'text-blue-600' },
                      { l: 'Lab Results', v: '2.8k', i: FlaskConical, c: 'text-purple-600' },
                    ].map((q, idx) => (
                      <div key={idx} className={`p-4 sm:p-5 flex flex-col items-center justify-center text-center transition-colors ${dark ? 'border-slate-700 hover:bg-slate-750' : 'border-slate-200 hover:bg-slate-50'}`}>
                        <q.i size={24} className={`${q.c} mb-3`} />
                        <span className={`text-2xl font-bold leading-none mb-1 ${dark ? 'text-white' : 'text-slate-900'}`}>{q.v}</span>
                        <span className={`text-[10px] font-bold uppercase tracking-wider ${dark ? 'text-slate-400' : 'text-slate-500'}`}>{q.l}</span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </section>

            {/* --- CORE INFRASTRUCTURE (Strict Govt Left-Border Cards) --- */}
            <section className={`py-12 border-t ${dark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-300'}`}>
              <div className="w-full max-w-[1720px] mx-auto px-4">
                <div className="mb-8 border-b-2 border-slate-800 dark:border-white inline-block pb-1">
                  <h2 className={`text-xl md:text-2xl font-bold uppercase tracking-tight ${dark ? 'text-white' : 'text-slate-900'}`}>
                    Command, Control & Coverage
                  </h2>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {modules.map((mod) => (
                    <a key={mod.title} href="#" onClick={() => switchModule(mod.mod)} className={`group block p-5 border shadow-sm hover:shadow-md transition-shadow rounded-r-md border-l-4 ${mod.border} ${dark ? 'bg-slate-800 border-y-slate-700 border-r-slate-700 hover:bg-slate-700' : 'bg-white border-y-slate-300 border-r-slate-300 hover:bg-slate-50'}`}>
                      <div className="flex items-start gap-4">
                        <div className={`p-2 rounded bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300`}>
                          <mod.icon size={20} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className={`font-bold text-sm mb-1 uppercase tracking-wide ${dark ? 'text-white' : 'text-slate-900'}`}>{mod.title}</h3>
                          <p className={`text-xs leading-relaxed ${dark ? 'text-slate-400' : 'text-slate-600'}`}>{mod.desc}</p>
                        </div>
                        <ChevronRight size={16} className="text-slate-400 self-center" />
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            </section>

            {/* --- WORKFLOW (Formal List) --- */}
            <section className={`py-12 border-t ${dark ? 'bg-slate-800 border-slate-700' : 'bg-slate-100 border-slate-300'}`}>
              <div className="w-full max-w-[1720px] mx-auto px-4 grid md:grid-cols-2 gap-10 lg:gap-16 items-start">
                
                {/* Left Text & Timeline */}
                <div>
                  <div className="mb-6 border-b-2 border-slate-800 dark:border-white inline-block pb-1">
                    <h2 className={`text-xl md:text-2xl font-bold uppercase tracking-tight ${dark ? 'text-white' : 'text-slate-900'}`}>
                      Operational Protocol
                    </h2>
                  </div>
                  <p className={`text-sm mb-8 font-medium ${dark ? 'text-slate-400' : 'text-slate-700'}`}>
                    Standard Operating Procedure (SOP) for disease outbreak detection, verification, containment, and resolution across all districts.
                  </p>
                  
                  {/* Strict Timeline */}
                  <div className="relative ml-4">
                    <div className="absolute left-[15px] top-4 bottom-4 w-px bg-slate-400 dark:bg-slate-600"></div>
                    
                    {workflowSteps.map((step, idx) => (
                      <div key={idx} className="relative pl-10 pb-8 last:pb-0">
                        <div className={`absolute left-0 top-0 w-8 h-8 flex items-center justify-center text-xs font-bold border-2 z-10 ${dark ? 'bg-slate-900 border-slate-600 text-white' : 'bg-white border-slate-400 text-slate-900'}`}>
                          {step.num}
                        </div>
                        <h4 className={`text-sm font-bold uppercase tracking-wide mb-1 ${dark ? 'text-slate-200' : 'text-slate-900'}`}>
                           {step.label}
                        </h4>
                        <p className={`text-xs leading-relaxed ${dark ? 'text-slate-400' : 'text-slate-600'}`}>{step.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right Side Roles Grid */}
                <div>
                  <div className={`border rounded-md shadow-sm overflow-hidden ${dark ? 'bg-slate-900 border-slate-700' : 'bg-white border-slate-300'}`}>
                    <div className={`px-5 py-4 border-b flex items-center gap-2 ${dark ? 'bg-slate-800 border-slate-700' : 'bg-slate-100 border-slate-300'}`}>
                      <Users size={18} className="text-slate-500" />
                      <h3 className={`text-sm font-bold uppercase tracking-wider ${dark ? 'text-white' : 'text-slate-800'}`}>
                        Authorized Personnel Roles
                      </h3>
                    </div>
                    <div className="divide-y divide-slate-200 dark:divide-slate-700">
                      {roles.map(role => (
                        <div key={role.title} className="flex items-start gap-4 p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                          <div className={`p-2 rounded bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-600 shrink-0`}>
                            <role.icon size={18} className="text-slate-700 dark:text-slate-300" />
                          </div>
                          <div>
                            <h4 className={`text-sm font-bold mb-1 ${dark ? 'text-slate-200' : 'text-slate-900'}`}>{role.title}</h4>
                            <p className={`text-xs ${dark ? 'text-slate-400' : 'text-slate-600'}`}>{role.desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* --- DISEASES WATCHLIST (Formal Table/Grid) --- */}
            <section className={`py-12 border-t ${dark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-300'}`}>
              <div className="w-full max-w-[1720px] mx-auto px-4">
                <div className="mb-6 border-b-2 border-slate-800 dark:border-white inline-block pb-1">
                  <h2 className={`text-xl font-bold uppercase tracking-tight ${dark ? 'text-white' : 'text-slate-900'}`}>
                    Notifiable Diseases List
                  </h2>
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
                  {[
                    { code: 'FMD', name: 'Foot & Mouth' },
                    { code: 'LSD', name: 'Lumpy Skin' },
                    { code: 'PPR', name: 'Peste des Petits' },
                    { code: 'BQ', name: 'Black Quarter' },
                    { code: 'ANTHRAX', name: 'Zoonotic Risk' },
                    { code: 'BRUCELLA', name: 'Brucellosis' },
                  ].map(d => (
                    <div key={d.code} className={`p-3 border rounded-sm flex flex-col items-center justify-center text-center ${dark ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-300'}`}>
                      <Bug size={16} className="text-slate-400 mb-2" />
                      <h4 className={`text-sm font-bold ${dark ? 'text-white' : 'text-slate-900'}`}>{d.code}</h4>
                      <p className={`text-[10px] mt-0.5 uppercase tracking-wider ${dark ? 'text-slate-400' : 'text-slate-600'}`}>{d.name}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

          </div>
        ) : (
          <ModulePanes module={module} />
        )}
      </main>

      {/* --- FORMAL GOVT FOOTER --- */}
      <footer className="bg-[#1e293b] text-slate-300 border-t-4 border-[#e58a00]">
        <div className="w-full max-w-[1720px] mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <h4 className="font-bold text-white text-base tracking-tight mb-2 uppercase">PashuSahaya</h4>
            <p className="text-[10px] text-emerald-400 font-bold uppercase tracking-widest mb-4">Government of India</p>
            <p className="text-xs leading-relaxed max-w-xs mb-4">
              National Digital Livestock Mission initiative for disease surveillance, response, and monitoring.
            </p>
            <div className="text-[10px] font-medium text-slate-400 flex items-center gap-1.5 border border-slate-700 p-2 rounded-sm w-fit bg-slate-800">
              <CheckCircle2 size={12} className="text-emerald-500" /> NIC Secured Portal
            </div>
          </div>

          <div>
            <h5 className="font-bold text-white mb-4 text-xs uppercase tracking-wider border-b border-slate-700 pb-2">Quick Links</h5>
            <ul className="space-y-2 text-xs">
              <li><a href="#" onClick={() => switchModule('gis-map')} className="hover:text-emerald-400 flex items-center gap-2"><ChevronRight size={12}/> Live Disease Map</a></li>
              <li><a href="#" onClick={() => switchModule('nadcp')} className="hover:text-emerald-400 flex items-center gap-2"><ChevronRight size={12}/> Vaccination Drives</a></li>
              <li><a href="#" onClick={() => switchModule('reports')} className="hover:text-emerald-400 flex items-center gap-2"><ChevronRight size={12}/> Public Reports</a></li>
            </ul>
          </div>

          <div>
            <h5 className="font-bold text-white mb-4 text-xs uppercase tracking-wider border-b border-slate-700 pb-2">Contact & Help</h5>
            <ul className="space-y-2 text-xs">
              <li className="flex items-center gap-2"><Phone size={14} className="text-emerald-400"/> Toll Free: 1962</li>
              <li className="flex items-center gap-2"><Building2 size={14} className="text-emerald-400"/> Central Control Room</li>
              <li className="flex items-center gap-2"><Mail size={14} className="text-emerald-400"/> support@pashusahaya.gov.in</li>
            </ul>
          </div>

          <div>
            <h5 className="font-bold text-white mb-4 text-xs uppercase tracking-wider border-b border-slate-700 pb-2">Information</h5>
            <ul className="space-y-2 text-xs">
              <li><a href="#" className="hover:text-emerald-400">Website Policies</a></li>
              <li><a href="#" className="hover:text-emerald-400">Terms and Conditions</a></li>
              <li><a href="#" className="hover:text-emerald-400">Web Information Manager</a></li>
            </ul>
          </div>
        </div>
        
        <div className="bg-slate-900 border-t border-slate-800 py-4">
          <div className="w-full max-w-[1720px] mx-auto px-4 text-[10px] flex flex-col sm:flex-row justify-between items-center text-center sm:text-left gap-2 text-slate-400">
            <p>Content owned and managed by Ministry of Fisheries, Animal Husbandry & Dairying, Govt. of India</p>
            <p>© 2026. All Rights Reserved.</p>
          </div>
        </div>
      </footer>
      </div>
      
      <AIHelpDesk />
    </div>
  )
}

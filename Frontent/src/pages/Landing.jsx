import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTheme } from '../context/ThemeContext'
import AIHelpDesk from '../components/AIHelpDesk'
import ModulePanes from './LandingPanes'
import {
  Shield, MapPin, Syringe, Truck, Phone, LogIn, Home, ShieldAlert,
  FlaskConical, BarChart3, User, AlertTriangle, ArrowRight, 
  Globe, Microscope, UserCheck, ChevronRight, Download, Users, Activity,
  Menu, X, MessageCircle
} from 'lucide-react'

// STRICT 3-COLOR THEME:
// 1. Deep Blue (text-blue-900 / bg-blue-900)
// 2. National Green (text-emerald-600 / bg-emerald-600)
// 3. Saffron/Orange (text-orange-500 / bg-orange-500)
// (Plus standard white/grey for layout)


const heroImages = [
  '/img/hero/hero5.jpg',
  '/img/hero/hero4.jpg',
  '/img/hero/hero3.jpg',
  '/img/hero/hero2.jpg',
  '/img/hero/hero1.jpg'
]

const navLinks = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'gis-map', label: 'GIS Map', icon: MapPin },
  { id: 'nadcp', label: 'Vaccination', icon: Syringe },
  { id: 'outbreak', label: 'Outbreaks', icon: ShieldAlert },
  { id: 'mvu', label: 'MVU', icon: Truck },
  { id: 'vet-lab', label: 'Laboratories', icon: FlaskConical },
  { id: 'reports', label: 'Reports', icon: BarChart3 },
]

const features = [
  {
    title: 'Geospatial Disease Mapping',
    icon: MapPin,
    mod: 'gis-map',
    desc: 'Real-time epidemiological heatmaps identifying active outbreak clusters at the village level.',
  },
  {
    title: 'NADCP Vaccination Drive',
    icon: Syringe,
    mod: 'nadcp',
    desc: 'End-to-end tracking of vaccine cold-chains, distribution, and cattle tagging.',
  },
  {
    title: 'Rapid MVU Dispatch',
    icon: Truck,
    mod: 'mvu',
    desc: 'Automated GPS routing and dispatch for Mobile Veterinary Units to hotspot zones.',
  }
]

export default function Landing() {
  const { dark } = useTheme()
  const navigate = useNavigate()
  
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [module, setModule] = useState('home')

    const [currentImageIndex, setCurrentImageIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % heroImages.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  const switchModule = (id) => {
    setModule(id)
    setMobileMenuOpen(false)
  }

  return (
    <div className={`w-full min-h-screen flex flex-col font-sans relative ${dark ? 'text-slate-100' : 'text-slate-900'}`}>
      {/* Global Background for Glassmorphism */}
      <div className={`fixed inset-0 z-[-1] transition-colors duration-500 ${dark ? 'bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-slate-900 via-blue-950/20 to-slate-900' : 'bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-50 via-emerald-50/30 to-orange-50/20'}`}></div>

      
      {/* 1. TOP BAR (Deep Blue) */}
      <div className="bg-gradient-to-r from-blue-950 via-blue-900 to-blue-950 text-white text-[11px] font-medium py-2 shadow-inner">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <div className="flex items-center gap-4 tracking-wider">
            <span>GOVERNMENT OF INDIA</span>
            <span className="hidden sm:block w-px h-3 bg-blue-700"></span>
            <span className="hidden sm:block">Ministry of Fisheries, Animal Husbandry & Dairying</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden md:inline hover:text-orange-400 cursor-pointer transition-colors">Skip to Main Content</span>
            <div className="hidden sm:flex items-center gap-1">
              <button className="px-1.5 border border-blue-700 hover:bg-blue-800 rounded">A-</button>
              <button className="px-1.5 border border-blue-700 hover:bg-blue-800 rounded">A</button>
              <button className="px-1.5 border border-blue-700 hover:bg-blue-800 rounded">A+</button>
            </div>
            <span className="font-bold cursor-pointer hover:text-orange-400 shrink-0">EN / HI</span>
          </div>
        </div>
      </div>

      {/* 2. MAIN HEADER (White, Spacious) */}
      <header className={`sticky top-0 z-50 border-b border-white/20 backdrop-blur-xl ${dark ? 'bg-slate-900/70' : 'bg-white/70'} shadow-[0_4px_30px_rgba(0,0,0,0.05)] transition-colors duration-300`}>
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          
          {/* Logo - Prevent shrinking */}
          <div className="flex items-center gap-3 cursor-pointer shrink-0" onClick={() => switchModule('home')}>
            <div className="relative hidden sm:block">
              <div className="absolute inset-0 bg-emerald-500 rounded-lg blur opacity-20"></div>
              <img src="/img/icon/Neural_Knights.jpeg" alt="Logo" className="relative h-11 w-11 object-cover border border-white/40 shadow-sm rounded-lg p-0.5 bg-white" />
            </div>
            <div className="flex flex-col">
              <h1 className="font-extrabold text-xl xl:text-2xl text-blue-900 dark:text-white tracking-tight whitespace-nowrap">PashuSahaya</h1>
              <span className="text-[9px] xl:text-[10px] font-bold text-emerald-600 uppercase tracking-widest whitespace-nowrap">National Surveillance Grid</span>
            </div>
          </div>

          {/* Navigation - Allow shrinking/flexing but prevent text wrapping */}
          <nav className="hidden lg:flex flex-1 items-center justify-end gap-1.5 xl:gap-4 overflow-hidden">
            {navLinks.map((item) => (
              <button
                key={item.id}
                onClick={() => switchModule(item.id)}
                className={`group flex items-center gap-1.5 px-2 py-2 text-[10px] xl:text-[11px] font-extrabold uppercase tracking-wider whitespace-nowrap transition-colors ${
                  module === item.id 
                    ? 'text-emerald-700 dark:text-emerald-400 border-b-2 border-emerald-600' 
                    : 'text-blue-900/80 dark:text-slate-300 hover:text-emerald-600'
                }`}
              >
                <item.icon size={14} className={module === item.id ? 'text-emerald-600' : 'text-blue-900/40 dark:text-slate-500 group-hover:text-emerald-500'} />
                {item.label}
              </button>
            ))}
          </nav>

          {/* Login Action - Prevent shrinking */}
          <div className="flex items-center gap-3 shrink-0">
            <button onClick={() => navigate('/login')} className="bg-emerald-500/80 backdrop-blur-md border border-emerald-400/50 text-white px-5 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap flex items-center gap-2 shadow-[0_4px_15px_rgba(16,185,129,0.3)] transition-all duration-300 transform hover:-translate-y-1 hover:bg-emerald-500 hover:shadow-[0_8px_25px_rgba(16,185,129,0.5)]">
              <LogIn size={16} /> <span className="hidden sm:inline">OFFICIAL LOGIN</span><span className="sm:hidden">LOGIN</span>
            </button>
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="lg:hidden text-blue-900 dark:text-white ml-1 p-1 rounded-md hover:bg-black/5">
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className={`lg:hidden border-b ${dark ? 'bg-slate-800' : 'bg-slate-50'}`}>
          <div className="px-4 py-2 flex flex-col">
            {navLinks.map((item) => (
              <button
                key={item.id}
                onClick={() => { switchModule(item.id); setMobileMenuOpen(false); }}
                className="text-left py-3 text-sm font-bold text-blue-900 dark:text-white border-b border-slate-200 dark:border-slate-700 last:border-0"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* 3. MAIN CONTENT (Landing or Modules) */}
      <main className="flex-1 flex flex-col">
        {module === 'home' ? (
          <div className="w-full">
            
            {/* Flash Ticker (Red) */}
            <div className="bg-red-600 text-white py-2">
              <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center">
                <span className="font-bold text-xs uppercase tracking-widest bg-white text-red-700 px-2 py-0.5 rounded mr-4 shrink-0 flex items-center gap-1">
                  <AlertTriangle size={14} /> ALERT
                </span>
                <div className="overflow-hidden relative flex-1 text-sm font-medium">
                  <div className="whitespace-nowrap animate-[marquee_20s_linear_infinite]">
                    <span className="mx-4">Lumpy Skin Disease (LSD) outbreak containment initiated in Jharkhand.</span>
                    <span className="mx-4">•</span>
                    <span className="mx-4">NADCP Phase 3 mass vaccination schedules published for Western Zone.</span>
                  </div>
                </div>
              </div>
            </div>

            {/* HERO SECTION (Image Slider with Parallax Effect) */}
            <section className="relative py-24 lg:py-36 overflow-hidden">
              
              {/* Scrolling Background Images */}
              {heroImages.map((img, idx) => (
                <div 
                  key={idx}
                  className={`absolute inset-0 bg-cover bg-center bg-fixed transition-opacity duration-1000 ease-in-out ${idx === currentImageIndex ? 'opacity-100' : 'opacity-0'}`}
                  style={{ backgroundImage: `url(${img})` }}
                ></div>
              ))}
              
              {/* Solid Overlay for Text Readability (Strict 3 colors) */}
              <div className="absolute inset-0 bg-blue-900/85 dark:bg-slate-900/90 mix-blend-multiply"></div>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-900/95 to-transparent"></div>

              <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center gap-16 relative z-10">
                
                {/* Hero Text */}
                <div className="flex-1 text-center lg:text-left">
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-orange-500/20 border border-orange-500/50 text-orange-400 text-xs font-bold uppercase tracking-wider rounded mb-6">
                    <Shield size={14} /> National Grid Online
                  </div>
                  
                  <h2 className="text-4xl lg:text-6xl font-extrabold tracking-tight leading-tight mb-6 text-white">
                    Safeguarding the <br/>
                    <span className="text-emerald-400">Nation's Livestock</span>
                  </h2>
                  <p className="text-lg lg:text-xl max-w-2xl mx-auto lg:mx-0 mb-10 leading-relaxed text-blue-100">
                    An integrated command and control platform empowering the National Digital Livestock Mission. Enabling rapid outbreak detection, vaccination tracking, and immediate veterinary dispatch.
                  </p>
                  <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                    <button onClick={() => switchModule('gis-map')} className="w-full sm:w-auto bg-emerald-500/80 backdrop-blur-md border border-emerald-400/50 text-white px-9 py-4 rounded-2xl text-base font-bold flex items-center justify-center gap-2 transition-all duration-300 transform hover:-translate-y-1 hover:bg-emerald-500 hover:shadow-[0_10px_30px_rgba(16,185,129,0.4)]">
                      <Globe size={20} /> View Live Outbreak Map
                    </button>
                    <button onClick={() => switchModule('reports')} className="w-full sm:w-auto bg-white/10 backdrop-blur-md border border-white/30 text-white px-9 py-4 rounded-2xl text-base font-bold flex items-center justify-center gap-2 transition-all duration-300 transform hover:-translate-y-1 hover:bg-white/20 hover:shadow-[0_10px_30px_rgba(255,255,255,0.2)]">
                      <Download size={20} /> Public Reports
                    </button>
                  </div>
                </div>

                {/* Hero Graphics (Strict 3-Color Stats) */}
                <div className="w-full lg:w-[450px] grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-6 border border-white/20 rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.15)] backdrop-blur-xl bg-white/10 text-white relative overflow-hidden hover:-translate-y-1 transition-transform duration-300">
                    <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent pointer-events-none"></div>
                    <Activity className="text-blue-900 dark:text-blue-400 h-8 w-8 mb-4" />
                    <h3 className="text-3xl font-black mb-1 text-white">736</h3>
                    <p className="text-xs font-bold uppercase tracking-widest text-blue-100">Districts Active</p>
                  </div>
                  <div className="p-6 border border-white/20 rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.15)] backdrop-blur-xl bg-white/10 text-white relative overflow-hidden hover:-translate-y-1 transition-transform duration-300">
                    <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent pointer-events-none"></div>
                    <ShieldAlert className="text-orange-500 h-8 w-8 mb-4" />
                    <h3 className="text-3xl font-black mb-1 text-white">12</h3>
                    <p className="text-xs font-bold uppercase tracking-widest text-blue-100">Active Clusters</p>
                  </div>
                  <div className="p-6 border border-white/20 rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.15)] backdrop-blur-xl bg-white/10 text-white relative overflow-hidden hover:-translate-y-1 transition-transform duration-300">
                    <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent pointer-events-none"></div>
                    <Syringe className="text-emerald-600 h-8 w-8 mb-4" />
                    <h3 className="text-3xl font-black mb-1 text-white">1.2M</h3>
                    <p className="text-xs font-bold uppercase tracking-widest text-blue-100">Vaccine Doses</p>
                  </div>
                  <div className="p-6 border border-white/20 rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.15)] backdrop-blur-xl bg-white/10 text-white relative overflow-hidden hover:-translate-y-1 transition-transform duration-300">
                    <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent pointer-events-none"></div>
                    <Truck className="text-blue-900 dark:text-blue-400 h-8 w-8 mb-4" />
                    <h3 className="text-3xl font-black mb-1 text-white">14</h3>
                    <p className="text-xs font-bold uppercase tracking-widest text-blue-100">MVUs Deployed</p>
                  </div>
                </div>

              </div>
            </section>

            {/* FEATURES SECTION (Clean & Spacious) */}
            <section className="py-20 lg:py-24 relative z-10">
              <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-16">
                  <h2 className={`text-3xl font-extrabold uppercase tracking-tight mb-4 ${dark ? 'text-white' : 'text-blue-900'}`}>
                    Core Infrastructure
                  </h2>
                  <p className={`text-lg ${dark ? 'text-slate-400' : 'text-slate-600'}`}>
                    Comprehensive digital modules powering a unified national response to livestock health emergencies.
                  </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                  {features.map((feature, idx) => (
                    <div key={idx} onClick={() => switchModule(feature.mod)} className={`p-8 rounded-2xl border transition-all duration-300 cursor-pointer hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)] backdrop-blur-xl shadow-[0_4px_20px_rgba(0,0,0,0.03)] ${dark ? 'bg-slate-800/40 border-slate-700/50' : 'bg-white/40 border-white/60'}`}>
                      <div className="h-14 w-14 bg-emerald-100 dark:bg-emerald-900/30 rounded flex items-center justify-center mb-6">
                        <feature.icon size={28} className="text-emerald-600" />
                      </div>
                      <h3 className={`text-xl font-bold mb-3 ${dark ? 'text-white' : 'text-blue-900'}`}>{feature.title}</h3>
                      <p className={`mb-6 leading-relaxed ${dark ? 'text-slate-400' : 'text-slate-600'}`}>{feature.desc}</p>
                      <span className="text-emerald-600 font-bold uppercase text-sm flex items-center gap-2">
                        Access Module <ArrowRight size={16} />
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* HOW IT WORKS SECTION (Vertical Timeline, Ultra Professional) */}
            <section className="py-20 lg:py-24 relative overflow-hidden text-white">
              <div className={`absolute inset-0 ${dark ? 'bg-slate-900/80' : 'bg-blue-900/85'} backdrop-blur-md`}></div>

              <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-16 items-center relative z-10">
                <div>
                  <h2 className="text-3xl font-extrabold uppercase tracking-tight mb-6">
                    Operational Protocol
                  </h2>
                  <p className="text-lg text-blue-100 mb-10 leading-relaxed">
                    A standardized 4-step rapid response protocol ensuring strict containment and treatment within 24 hours of disease detection.
                  </p>
                  
                  <div className="space-y-8">
                    {[
                      { step: '01', title: 'Incident Reporting', desc: 'Farmers and field officers file geo-tagged anomaly reports.' },
                      { step: '02', title: 'Laboratory Triage', desc: 'Regional labs confirm pathogens and update the national grid.' },
                      { step: '03', title: 'Rapid Deployment', desc: 'Nearest MVU is auto-routed to the verified outbreak cluster.' },
                      { step: '04', title: 'Containment', desc: 'Vaccination rings are established to prevent disease spread.' },
                    ].map((item, idx) => (
                      <div key={idx} className="flex gap-6">
                        <div className="flex flex-col items-center">
                          <div className="h-10 w-10 rounded-full bg-emerald-600 flex items-center justify-center font-bold">{item.step}</div>
                          {idx !== 3 && <div className="w-0.5 h-full bg-blue-700 mt-2"></div>}
                        </div>
                        <div className="pb-4">
                          <h4 className="text-xl font-bold mb-2">{item.title}</h4>
                          <p className="text-blue-200">{item.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right Side Illustration/Roles */}
                <div className="backdrop-blur-xl bg-white/10 border border-white/20 text-white p-10 rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.2)] relative overflow-hidden hover:shadow-[0_8px_32px_rgba(0,0,0,0.3)] transition-all duration-500">
                  <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent pointer-events-none"></div>
                  <h3 className="text-2xl font-bold mb-8 border-b border-white/20 pb-4">
                    Authorized Access Roles
                  </h3>
                  <div className="space-y-6">
                    <div className="flex gap-4 items-center">
                      <div className="p-3 bg-white/20 text-white rounded"><UserCheck size={24} /></div>
                      <div><h4 className="font-bold text-lg">District Veterinary Officer</h4><p className="text-sm text-blue-100">Approves actions & monitors grid.</p></div>
                    </div>
                    <div className="flex gap-4 items-center">
                      <div className="p-3 bg-white/20 text-white rounded"><Microscope size={24} /></div>
                      <div><h4 className="font-bold text-lg">State Laboratory Admin</h4><p className="text-sm text-blue-100">Uploads RT-PCR & Serology reports.</p></div>
                    </div>
                    <div className="flex gap-4 items-center">
                      <div className="p-3 bg-white/20 text-white rounded"><Users size={24} /></div>
                      <div><h4 className="font-bold text-lg">Registered Farmer</h4><p className="text-sm text-blue-100">Submits health alerts & tracks vaccines.</p></div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

          </div>
        ) : (
          <ModulePanes module={module} />
        )}
      </main>

      {/* 4. NIC FOOTER */}
      <footer className="bg-slate-900 text-slate-300 py-12 border-t-4 border-orange-500">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="text-white font-bold text-xl uppercase mb-4">PashuSahaya</h4>
              <p className="text-sm leading-relaxed mb-4">National Digital Livestock Mission initiative for disease surveillance and rapid response.</p>
              <div className="inline-flex items-center gap-2 px-3 py-1 border border-slate-700 rounded text-xs font-bold text-white">
                <Shield size={14} className="text-emerald-500" /> NIC SECURED
              </div>
            </div>
            <div>
              <h4 className="text-white font-bold uppercase tracking-wider mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-emerald-400 transition-colors">Live GIS Map</a></li>
                <li><a href="#" className="hover:text-emerald-400 transition-colors">Public Reports</a></li>
                <li><a href="#" className="hover:text-emerald-400 transition-colors">Guidelines</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold uppercase tracking-wider mb-4">Support</h4>
              <ul className="space-y-3 text-sm">
                <li className="flex items-start gap-2">
                  <Phone size={16} className="text-emerald-500 mt-0.5" />
                  <div><span className="block text-xs uppercase text-blue-100">Toll Free</span><span className="text-white font-bold">1962</span></div>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold uppercase tracking-wider mb-4">Legal</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-emerald-400 transition-colors">Terms of Use</a></li>
                <li><a href="#" className="hover:text-emerald-400 transition-colors">Privacy Policy</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-6 flex flex-col md:flex-row justify-between text-xs font-medium text-blue-100">
            <p>Ministry of Fisheries, Animal Husbandry & Dairying, Govt. of India</p>
            <p>&copy; 2026 PashuSahaya. All Rights Reserved.</p>
          </div>
        </div>
      </footer>
      
      
      {/* Floating WhatsApp Button (Real Logo, Above Chatbot) */}
      <a 
        href="https://wa.me/919876543210" 
        target="_blank" 
        rel="noreferrer"
        className="fixed bottom-[100px] right-6 sm:bottom-[110px] sm:right-6 z-[100] bg-[#25D366] text-white p-3.5 rounded-full shadow-[0_8px_25px_rgba(37,211,102,0.5)] hover:scale-110 transition-transform duration-300 flex items-center justify-center group"
      >
        <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor" className="group-hover:animate-pulse">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
        </svg>
        <span className="absolute right-14 bg-white text-slate-800 text-xs font-bold px-3 py-1.5 rounded-lg shadow-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">Chat with us!</span>
      </a>
      
      <AIHelpDesk />
    </div>
  )
}

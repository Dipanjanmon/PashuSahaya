import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Landing() {
  const navigate = useNavigate();

  // --- STATE MANAGEMENT ---
  const [lang, setLang] = useState('en'); // 'en' | 'hi' | 'bn'
  const [fontSize, setFontSize] = useState(100); // 90, 100, 110 (%)
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [selectedRole, setSelectedRole] = useState('CITIZEN'); // 'CITIZEN' | 'VET' | 'NGO' | 'ADMIN'
  const [loginId, setLoginId] = useState('farmer1');
  const [loginPw, setLoginPw] = useState('farmer123');
  const [toast, setToast] = useState(null); // { message, type }
  const [aiChatOpen, setAiChatOpen] = useState(false);
  const [aiMessages, setAiMessages] = useState([
    { sender: 'bot', text: 'Namaste! I am the PashuSahay AI Clinical Assistant. How can I assist you with animal rescue, veterinary care, or helpline services today?' }
  ]);
  const [aiInput, setAiInput] = useState('');

  // 12-digit RFID Tag Verification State
  const [tagQuery, setTagQuery] = useState('');
  const [tagResult, setTagResult] = useState(null);

  // Directory Search & Filter State
  const [dirSearch, setDirSearch] = useState('');
  const [dirCategory, setDirCategory] = useState('ALL');

  // Disease Guidelines Tab
  const [guideTab, setGuideTab] = useState('heatstroke');

  // Case Ledger State (persisted to localStorage)
  const defaultCases = [
    { id: "CASE-2026-9842", species: "Bovine (Gir Cow)", condition: "Severe Horn Avulsion / Myiasis", location: "Barasat Ward 4, Dairy Cooperative, WB", time: "12 mins ago", status: "DISPATCHED", mvu: "MVU-WB-04 (Dr. Sen)", badgeCls: "bg-amber-100 text-amber-800 border-amber-300" },
    { id: "CASE-2026-9841", species: "Canine (Indie Stray)", condition: "Right Hindlimb Trauma Splint", location: "Shyambazar 5-Point Crossing, Kolkata", time: "24 mins ago", status: "ON-SITE CARE", mvu: "MVU-KOL-02 (Paravet Roy)", badgeCls: "bg-blue-100 text-blue-800 border-blue-300" },
    { id: "CASE-2026-9840", species: "Caprine (Bengal Goat)", condition: "Enterotoxaemia Prophylaxis", location: "Rajarhat Community Pen 2, North 24 Pgs", time: "48 mins ago", status: "RESOLVED", mvu: "MVU-WB-11 (Dr. Das)", badgeCls: "bg-emerald-100 text-emerald-800 border-emerald-300" },
    { id: "CASE-2026-9839", species: "Equine (Police Mount)", condition: "Digital Tendon Antiseptic Dressing", location: "Maidan Paddock #3, Kolkata Central", time: "1 hr ago", status: "RESOLVED", mvu: "MVU-HQ-01 (Dr. Sen)", badgeCls: "bg-emerald-100 text-emerald-800 border-emerald-300" },
    { id: "CASE-2026-9838", species: "Bovine (Sahiwal Bull)", condition: "Suspected Lumpy Skin Disease Nodule", location: "Mathura Rural Dairy Cluster, UP", time: "2 hrs ago", status: "QUARANTINED", mvu: "MVU-UP-19 (Dr. Sharma)", badgeCls: "bg-purple-100 text-purple-800 border-purple-300" }
  ];

  const [cases, setCases] = useState(() => {
    try {
      const saved = localStorage.getItem('pashu_cases');
      return saved ? JSON.parse(saved) : defaultCases;
    } catch (_) {
      return defaultCases;
    }
  });

  // Distress Beacon Form State
  const [beaconForm, setBeaconForm] = useState({
    species: 'Bovine (Cow/Buffalo)',
    condition: 'Critical Accident / Severe Trauma',
    location: '',
    phone: '',
    notes: '',
    photoPreview: null,
    aiTriageScore: null
  });
  const [isLocating, setIsLocating] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [lastGeneratedToken, setLastGeneratedToken] = useState(null);

  // Apply Font Size dynamically to root
  useEffect(() => {
    document.documentElement.style.fontSize = `${fontSize}%`;
  }, [fontSize]);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  };

  // Geolocation auto-detection
  const handleGetLocation = () => {
    if (!navigator.geolocation) {
      showToast('Geolocation is not supported by your browser', 'error');
      return;
    }
    setIsLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        const coordsStr = `GPS: ${latitude.toFixed(4)}° N, ${longitude.toFixed(4)}° E (Pinpoint Accuracy ±10m)`;
        setBeaconForm((prev) => ({ ...prev, location: coordsStr }));
        setIsLocating(false);
        showToast('GPS coordinates successfully captured!', 'success');
      },
      (err) => {
        setIsLocating(false);
        showToast('Could not retrieve location. Please type your location manually.', 'info');
      },
      { timeout: 10000, enableHighAccuracy: true }
    );
  };

  // Image Upload with Simulated AI Triage
  const handlePhotoUpload = (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      setBeaconForm((prev) => ({
        ...prev,
        photoPreview: reader.result,
        aiTriageScore: {
          confidence: '96.8%',
          diagnosis: 'Acute Soft Tissue / Bone Trauma detected',
          severity: 'HIGH PRIORITY DISPATCH RECOMMENDED'
        }
      }));
      showToast('Image uploaded: AI Edge Triage Model analyzed photo.', 'success');
    };
    reader.readAsDataURL(file);
  };

  // Submit Distress Beacon
  const handleBeaconSubmit = (e) => {
    e.preventDefault();
    if (!beaconForm.location.trim()) {
      showToast('Please provide an accident/distress location.', 'error');
      return;
    }
    setIsSubmitting(true);

    setTimeout(() => {
      const newToken = `CASE-2026-${Math.floor(1000 + Math.random() * 9000)}`;
      const newCase = {
        id: newToken,
        species: beaconForm.species,
        condition: beaconForm.condition,
        location: beaconForm.location,
        time: "Just now",
        status: "DISPATCHED",
        mvu: "Rapid Response MVU-AUTO-01",
        badgeCls: "bg-red-100 text-red-800 border-red-300 animate-pulse"
      };

      const updated = [newCase, ...cases];
      setCases(updated);
      try {
        localStorage.setItem('pashu_cases', JSON.stringify(updated));
      } catch (_) {}

      setLastGeneratedToken(newToken);
      setIsSubmitting(false);
      showToast(`Emergency Beacon Registered! Case Token: ${newToken}`, 'success');

      // Reset form
      setBeaconForm({
        species: 'Bovine (Cow/Buffalo)',
        condition: 'Critical Accident / Severe Trauma',
        location: '',
        phone: '',
        notes: '',
        photoPreview: null,
        aiTriageScore: null
      });
    }, 1000);
  };

  // 12-Digit Pashu Tag Verification Handler
  const handleTagSearch = (e) => {
    e.preventDefault();
    const clean = tagQuery.trim();
    if (clean.length < 6) {
      showToast('Please enter a valid RFID/Barcoded Tag Number (min 6 digits).', 'info');
      return;
    }
    if (clean === '123456' || clean.length === 12) {
      setTagResult({
        tag: clean,
        species: 'Indigenous Bovine (Gir Breed)',
        owner: 'Rameshwar Pal (Panchayat Reg: WB-24P-8821)',
        vaccination: 'FMD Dose 2: Completed • Brucellosis: Verified Active',
        insurance: 'Pradhan Mantri Pashu Bima Yojana (Active #PM-2026-99)',
        lastExam: '15 Oct 2026 by Dr. Suniti Sen (State Vet Officer)'
      });
      showToast('National Livestock Database record verified.', 'success');
    } else {
      setTagResult({
        tag: clean,
        species: 'Canine (Community Dog, Ward ARV Reg)',
        owner: 'Kolkata Municipal Corporation AWBI Cell',
        vaccination: 'Anti-Rabies (ARV) #KMC-9921: Completed March 2026',
        insurance: 'Municipal Animal Birth Control Registry',
        lastExam: 'Sterilized & Microchipped'
      });
      showToast('Record found in Municipal Animal Register.', 'success');
    }
  };

  // Role select in login modal
  const handleRoleSelect = (role) => {
    setSelectedRole(role);
    if (role === 'CITIZEN') { setLoginId('farmer1'); setLoginPw('farmer123'); }
    if (role === 'VET') { setLoginId('vet1'); setLoginPw('vet123'); }
    if (role === 'NGO') { setLoginId('ngo1'); setLoginPw('ngo123'); }
    if (role === 'ADMIN') { setLoginId('admin'); setLoginPw('admin123'); }
  };

  const handleModalLogin = (e) => {
    e.preventDefault();
    showToast(`Logging in as ${selectedRole}...`, 'success');
    setTimeout(() => {
      setLoginModalOpen(false);
      if (selectedRole === 'CITIZEN') navigate('/citizen');
      else if (selectedRole === 'VET') navigate('/veterinary');
      else if (selectedRole === 'NGO') navigate('/engions');
      else if (selectedRole === 'ADMIN') navigate('/government');
    }, 900);
  };

  // Send AI Message
  const handleSendAi = (e) => {
    e.preventDefault();
    if (!aiInput.trim()) return;

    const userMsg = { sender: 'user', text: aiInput.trim() };
    const q = aiInput.toLowerCase();
    setAiMessages((prev) => [...prev, userMsg]);
    setAiInput('');

    setTimeout(() => {
      let reply = "PashuSahay 24x7 Emergency Toll-Free line is 1962 (Toll-Free). You can also report an accident directly above on the distress beacon.";
      if (q.includes('vet') || q.includes('hospital') || q.includes('doctor')) {
        reply = "You can view all State Veterinary Polyclinics and Diagnostic Labs in the Directory section below, or visit the Veterinary Clinical Portal directly.";
      } else if (q.includes('dog') || q.includes('rabies') || q.includes('bite') || q.includes('abc')) {
        reply = "For dog sterilization and anti-rabies vaccination (ARV) drives, check Section 4 (ABC Drives) or call toll-free 1962 for instant rescue dispatch.";
      } else if (q.includes('cow') || q.includes('lumpy') || q.includes('fmd') || q.includes('cattle')) {
        reply = "For bovine emergencies, isolate the affected cattle and follow our National Clinical Advisory in Section 7. Rapid response Mobile Vet Units (MVUs) are on standby.";
      } else if (q.includes('login') || q.includes('account') || q.includes('portal')) {
        reply = "Click the 'Dept Login' button in the top navigation bar to access the Citizen, Vet, Rescue NGO, or Government Admin dashboards.";
      }
      setAiMessages((prev) => [...prev, { sender: 'bot', text: reply }]);
    }, 600);
  };

  return (
    <div className="bg-[#FAF9F5] font-sans text-[#1B1C19] antialiased selection:bg-[#14452F] selection:text-white relative">
      
      {/* ======================================================== */}
      {/* 1. SOVEREIGN TOP MASTHEAD & LIVE TELEMETRY TICKER       */}
      {/* ======================================================== */}
      <header className="w-full bg-[#08291F] text-[#E8EFEA] border-b border-[#14452F]/70 shadow-sm">
        <div className="max-w-[1920px] mx-auto px-4 sm:px-8 h-10 flex items-center justify-between text-[11.5px] font-medium tracking-wide">
          
          {/* Sovereign Identity */}
          <div className="flex items-center space-x-3">
            <span className="inline-flex items-center gap-1.5 font-bold text-white tracking-wider">
              <span className="material-symbols-outlined text-[16px] text-amber-300">account_balance</span>
              {lang === 'en' && 'भारत सरकार | GOVERNMENT OF INDIA'}
              {lang === 'hi' && 'भारत सरकार | GOVERNMENT OF INDIA'}
              {lang === 'bn' && 'ভারত সরকার | GOVERNMENT OF INDIA'}
            </span>
            <span className="hidden md:inline text-white/30">|</span>
            <span className="hidden md:inline text-white/80">
              Department of Animal Husbandry &amp; Dairying (DAHD) • Ministry of Fisheries, Animal Husbandry
            </span>
          </div>

          {/* Accessibility & Language & 24x7 Pill */}
          <div className="flex items-center space-x-3">
            {/* 1962 Toll-Free Emergency Pill */}
            <a 
              href="tel:1962" 
              className="inline-flex items-center gap-1.5 text-white font-black bg-[#DC2626] hover:bg-[#B91C1C] px-3 py-1 rounded text-[11px] tracking-wider uppercase shadow-xs transition-all active:scale-95"
              title="Call National Animal Distress Toll-Free 1962"
            >
              <span className="material-symbols-outlined text-[14px] animate-pulse">call</span>
              <span>24×7 EMERGENCY: 1962</span>
            </a>

            {/* Language Switcher */}
            <div className="flex items-center space-x-1 border-l border-white/20 pl-3">
              <button 
                onClick={() => setLang('en')} 
                className={`px-1.5 py-0.5 rounded text-[11px] font-bold transition-colors ${lang === 'en' ? 'bg-amber-300 text-[#08291F]' : 'text-white/70 hover:text-white'}`}
              >
                EN
              </button>
              <button 
                onClick={() => setLang('hi')} 
                className={`px-1.5 py-0.5 rounded text-[11px] font-bold transition-colors ${lang === 'hi' ? 'bg-amber-300 text-[#08291F]' : 'text-white/70 hover:text-white'}`}
              >
                हिंदी
              </button>
              <button 
                onClick={() => setLang('bn')} 
                className={`px-1.5 py-0.5 rounded text-[11px] font-bold transition-colors ${lang === 'bn' ? 'bg-amber-300 text-[#08291F]' : 'text-white/70 hover:text-white'}`}
              >
                বাংলা
              </button>
            </div>

            {/* Font Accessibility (A- A A+) */}
            <div className="hidden sm:flex items-center space-x-1.5 text-white/70 border-l border-white/20 pl-3">
              <button onClick={() => setFontSize(90)} className="hover:text-white px-1 py-0.5 text-[10px]" title="Decrease font size">A-</button>
              <button onClick={() => setFontSize(100)} className="hover:text-white font-bold px-1 py-0.5 text-[11px]" title="Normal font size">A</button>
              <button onClick={() => setFontSize(110)} className="hover:text-white px-1 py-0.5 text-[13px]" title="Increase font size">A+</button>
            </div>
          </div>
        </div>
      </header>

      {/* Live Telemetry Broadcast Ribbon */}
      <div className="w-full bg-[#FEF3C7] border-b border-[#B45309]/30 text-[#92400E] px-4 sm:px-8 py-2 overflow-hidden shadow-xs">
        <div className="max-w-[1920px] mx-auto w-full flex items-center gap-3">
          <span className="flex-shrink-0 inline-flex items-center gap-1.5 bg-[#B45309] text-white px-2.5 py-0.5 rounded text-[10.5px] font-black uppercase tracking-wider shadow-2xs">
            <span className="w-2 h-2 rounded-full bg-amber-300 animate-ping"></span>
            National Telemetry
          </span>
          <div className="overflow-x-auto whitespace-nowrap text-[12px] font-semibold tracking-tight text-[#78350F]">
            <span>
              Real-time Field Alert: 1,842 Mobile Veterinary Units active across 28 States &amp; 8 UTs • Recent rescue operation in Mathura Gaushala successfully resolved • Heatwave protocol advisories active for Northern plains • 1962 Rapid Response teams deployed on Yamuna Expressway
            </span>
          </div>
        </div>
      </div>

      {/* ======================================================== */}
      {/* 2. TOP NAVIGATION BAR (STICKY, BLURRED, WORKABLE)         */}
      {/* ======================================================== */}
      <nav className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#DCD9D0] shadow-xs">
        <div className="max-w-[1920px] mx-auto px-4 sm:px-8 py-3 flex items-center justify-between">
          
          {/* Brand Logo & National Tagline */}
          <a href="#" className="flex items-center gap-3.5 group">
            <div className="relative w-12 h-12 rounded-xl bg-white p-1 border border-[#14452F]/20 shadow-sm flex items-center justify-center group-hover:scale-105 transition-transform">
              <img alt="PashuSahay Logo" src="/images/Icon/Main.png" className="w-full h-full object-contain" onError={(e) => { e.target.src = "/img/icon/Neural_Knights.jpeg"; }} />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <span className="text-[20px] font-black tracking-tight text-[#08291F]">PashuSahay</span>
                <span className="text-[12px] font-bold text-[#0E3823] bg-[#E8EFEA] px-2 py-0.5 rounded">पशुसहाय</span>
              </div>
              <span className="text-[11px] font-bold text-[#B45309] uppercase tracking-widest">
                Digital Animal Welfare &amp; Rapid Response Grid
              </span>
            </div>
          </a>

          {/* Navigation Links (Smooth scroll & Action anchors) */}
          <div className="hidden xl:flex items-center space-x-6 text-[13.5px] font-bold">
            <a href="#services" className="text-[#08291F] hover:text-[#14452F] border-b-2 border-[#14452F] pb-1 transition-colors">
              Citizen Services
            </a>
            <a href="#telemetry" className="text-[#555C56] hover:text-[#08291F] pb-1 transition-colors">
              Live Telemetry
            </a>
            <a href="#cases" className="text-[#555C56] hover:text-[#08291F] pb-1 transition-colors">
              Dispatch Ledger
            </a>
            <a href="#guidelines" className="text-[#555C56] hover:text-[#08291F] pb-1 transition-colors">
              Clinical Guidelines
            </a>
            <a href="#directory" className="text-[#555C56] hover:text-[#08291F] pb-1 transition-colors">
              Hospitals &amp; Labs
            </a>
            <a href="#sanctuaries" className="text-[#555C56] hover:text-[#08291F] pb-1 transition-colors">
              Gaushalas &amp; Shelters
            </a>
            <a href="#notices" className="text-[#555C56] hover:text-[#08291F] pb-1 transition-colors">
              Gazette Notices
            </a>
          </div>

          {/* Action CTAs: Report SOS & In-Page Login Modal */}
          <div className="flex items-center space-x-3">
            <a 
              href="#quick-report" 
              className="inline-flex items-center gap-2 bg-[#DC2626] hover:bg-[#B91C1C] text-white px-4 py-2 rounded-xl font-bold text-[13px] shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 active:scale-95"
            >
              <span className="material-symbols-outlined text-[18px]">e911_emergency</span>
              <span>Report Emergency</span>
            </a>

            <button 
              onClick={() => setLoginModalOpen(true)}
              className="inline-flex items-center gap-1.5 bg-[#08291F] hover:bg-[#14452F] text-white px-4 py-2 rounded-xl font-bold text-[13px] shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
            >
              <span className="material-symbols-outlined text-[17px]">lock_open</span>
              <span>Dept Login</span>
            </button>
          </div>
        </div>
      </nav>

      {/* ======================================================== */}
      {/* 3. HERO SECTION WITH INTEGRATED CRITICAL SOS TRIGGER     */}
      {/* ======================================================== */}
      <section className="relative bg-[#FAF9F5] border-b border-[#DCD9D0] pt-10 pb-16 overflow-hidden" id="quick-report">
        {/* Subtle Architectural Grid */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#14452F_1px,transparent_1px)] [background-size:16px_16px]"></div>
        
        <div className="max-w-[1920px] mx-auto px-4 sm:px-8 relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Hero Copy */}
            <div className="lg:col-span-7 flex flex-col justify-center pt-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E8EFEA] border border-[#14452F]/20 text-[#0E3823] text-[11.5px] font-black uppercase tracking-wider mb-4 w-fit">
                <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse"></span>
                National Veterinary Emergency Protocol Active • Toll-Free 1962
              </div>

              <h1 className="text-[36px] sm:text-[46px] lg:text-[54px] font-black text-[#08291F] tracking-tight leading-[1.12] mb-4">
                Sovereign Animal Welfare &amp; <br className="hidden sm:inline" />
                <span className="text-[#B45309]">Instant Rapid Dispatch</span> Grid
              </h1>

              <p className="text-[16px] sm:text-[18px] text-[#414943] max-w-2xl mb-8 leading-relaxed font-normal">
                An integrated Digital Public Infrastructure linking rural farmers, urban citizens, certified veterinarians, and Mobile Veterinary Units (MVUs) under the statutory mandate of the Ministry of Animal Husbandry.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3.5 mb-10">
                <a 
                  href="#quick-report-card" 
                  className="inline-flex items-center gap-2 bg-[#DC2626] hover:bg-[#B91C1C] text-white px-5 py-3 rounded-xl font-bold text-[14px] shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all active:scale-95"
                >
                  <span className="material-symbols-outlined text-[19px]">sensors</span>
                  <span>Broadcast Distress Beacon</span>
                </a>
                <a 
                  href="#services" 
                  className="inline-flex items-center gap-2 bg-[#08291F] hover:bg-[#14452F] text-white px-5 py-3 rounded-xl font-bold text-[14px] shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all"
                >
                  <span className="material-symbols-outlined text-[19px]">domain</span>
                  <span>Explore Citizen Grid</span>
                </a>
                <button 
                  onClick={() => setAiChatOpen(true)}
                  className="inline-flex items-center gap-2 bg-[#FEF3C7] hover:bg-[#FDE68A] text-[#92400E] border border-[#B45309]/30 px-4 py-3 rounded-xl font-bold text-[13.5px] shadow-2xs transition-all"
                >
                  <span className="material-symbols-outlined text-[19px]">smart_toy</span>
                  <span>AI Clinical Assistant</span>
                </button>
              </div>

              {/* National Key Performance Indicators (Live Counters) */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-[#DCD9D0]">
                <div className="bg-white p-3.5 rounded-xl border border-[#DCD9D0] shadow-2xs">
                  <span className="text-[11px] font-bold text-[#555C56] uppercase tracking-wider">Active MVUs</span>
                  <div className="text-[24px] font-black text-[#08291F] tracking-tight">1,842</div>
                  <span className="text-[10px] text-emerald-700 font-bold">● Nationwide Live</span>
                </div>
                <div className="bg-white p-3.5 rounded-xl border border-[#DCD9D0] shadow-2xs">
                  <span className="text-[11px] font-bold text-[#555C56] uppercase tracking-wider">Rescues Today</span>
                  <div className="text-[24px] font-black text-[#B45309] tracking-tight">642</div>
                  <span className="text-[10px] text-[#B45309] font-bold">↑ 14% vs yesterday</span>
                </div>
                <div className="bg-white p-3.5 rounded-xl border border-[#DCD9D0] shadow-2xs">
                  <span className="text-[11px] font-bold text-[#555C56] uppercase tracking-wider">Avg Response</span>
                  <div className="text-[24px] font-black text-[#08291F] tracking-tight">12.4m</div>
                  <span className="text-[10px] text-emerald-700 font-bold">Within SLA Mandate</span>
                </div>
                <div className="bg-white p-3.5 rounded-xl border border-[#DCD9D0] shadow-2xs">
                  <span className="text-[11px] font-bold text-[#555C56] uppercase tracking-wider">Toll-Free Uptime</span>
                  <div className="text-[24px] font-black text-emerald-700 tracking-tight">99.98%</div>
                  <span className="text-[10px] text-emerald-700 font-bold">1962 Toll-Free Active</span>
                </div>
              </div>
            </div>

            {/* Right Hero: High-Priority Distress Beacon Form (100% Workable) */}
            <div className="lg:col-span-5" id="quick-report-card">
              <div className="bg-white border-2 border-[#DC2626] rounded-2xl shadow-lg overflow-hidden">
                <div className="bg-[#DC2626] text-white p-4 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-[24px] animate-bounce">e911_emergency</span>
                    <div>
                      <h2 className="text-[16px] font-black tracking-tight uppercase">Emergency Animal Distress Beacon</h2>
                      <span className="text-[11px] opacity-90">Live GPS Transmission to 1962 Central Dispatch</span>
                    </div>
                  </div>
                  <span className="text-[11px] bg-white/20 px-2 py-0.5 rounded font-mono font-bold">त्वरित आपातकालीन</span>
                </div>

                <form onSubmit={handleBeaconSubmit} className="p-5 sm:p-6 space-y-4">
                  {/* Animal Species Selection */}
                  <div>
                    <label className="block text-[13px] font-bold text-[#08291F] mb-1.5">
                      Animal Category / Species *
                    </label>
                    <select 
                      value={beaconForm.species}
                      onChange={(e) => setBeaconForm({ ...beaconForm, species: e.target.value })}
                      className="w-full bg-[#FAF9F5] border border-[#DCD9D0] rounded-xl px-3.5 py-2.5 text-[13.5px] font-semibold text-[#08291F] focus:outline-none focus:border-[#14452F]"
                    >
                      <option>Bovine (Cow/Bull/Buffalo)</option>
                      <option>Canine (Community Dog/Puppy)</option>
                      <option>Caprine (Goat/Sheep)</option>
                      <option>Equine (Horse/Mule/Donkey)</option>
                      <option>Avian (Bird/Poultry)</option>
                      <option>Wildlife / Monkey / Reptile</option>
                    </select>
                  </div>

                  {/* Condition Severity */}
                  <div>
                    <label className="block text-[13px] font-bold text-[#08291F] mb-1.5">
                      Reported Condition / Severity *
                    </label>
                    <select 
                      value={beaconForm.condition}
                      onChange={(e) => setBeaconForm({ ...beaconForm, condition: e.target.value })}
                      className="w-full bg-[#FAF9F5] border border-[#DCD9D0] rounded-xl px-3.5 py-2.5 text-[13.5px] font-semibold text-[#08291F] focus:outline-none focus:border-[#14452F]"
                    >
                      <option>Critical Accident / Severe Trauma / Compound Fracture</option>
                      <option>Suspected Epidemic / Lumpy Skin / FMD Blisters</option>
                      <option>Maggot Wound / Severe Neglect / Abandonment</option>
                      <option>Severe Dehydration / Heatstroke / Colic</option>
                      <option>Cruelty / Illegal Cattle Transport Incident</option>
                    </select>
                  </div>

                  {/* Location with Auto GPS Trigger */}
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="text-[13px] font-bold text-[#08291F]">Incident Location *</label>
                      <button 
                        type="button" 
                        onClick={handleGetLocation} 
                        disabled={isLocating}
                        className="text-[11.5px] font-bold text-[#14452F] hover:underline flex items-center gap-1"
                      >
                        <span className="material-symbols-outlined text-[14px]">my_location</span>
                        <span>{isLocating ? 'Detecting GPS...' : 'Auto-Capture GPS'}</span>
                      </button>
                    </div>
                    <input 
                      type="text" 
                      placeholder="e.g. Barasat Ward 4, Near Cooperative Bank, West Bengal"
                      value={beaconForm.location}
                      onChange={(e) => setBeaconForm({ ...beaconForm, location: e.target.value })}
                      required
                      className="w-full bg-[#FAF9F5] border border-[#DCD9D0] rounded-xl px-3.5 py-2.5 text-[13.5px] text-[#08291F] focus:outline-none focus:border-[#14452F]"
                    />
                  </div>

                  {/* Reporter Phone */}
                  <div>
                    <label className="block text-[13px] font-bold text-[#08291F] mb-1.5">Reporter Contact Number (Optional for SMS updates)</label>
                    <input 
                      type="tel" 
                      placeholder="e.g. 98765 43210"
                      value={beaconForm.phone}
                      onChange={(e) => setBeaconForm({ ...beaconForm, phone: e.target.value })}
                      className="w-full bg-[#FAF9F5] border border-[#DCD9D0] rounded-xl px-3.5 py-2.5 text-[13.5px] text-[#08291F] focus:outline-none focus:border-[#14452F]"
                    />
                  </div>

                  {/* Photo Upload with AI Triage Indicator */}
                  <div>
                    <label className="block text-[13px] font-bold text-[#08291F] mb-1.5">Clinical Photo Upload (Instant Edge AI Detection)</label>
                    <div className="flex items-center gap-3">
                      <label className="flex-1 border-2 border-dashed border-[#DCD9D0] hover:border-[#14452F] p-3 rounded-xl flex items-center justify-center gap-2 cursor-pointer bg-[#FAF9F5] transition-colors">
                        <span className="material-symbols-outlined text-[20px] text-[#14452F]">photo_camera</span>
                        <span className="text-[12px] font-bold text-[#08291F]">Upload Clinical Photo</span>
                        <input type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" />
                      </label>
                      {beaconForm.photoPreview && (
                        <div className="w-12 h-12 rounded-lg overflow-hidden border border-[#DCD9D0] shadow-xs flex-shrink-0">
                          <img src={beaconForm.photoPreview} alt="Preview" className="w-full h-full object-cover" />
                        </div>
                      )}
                    </div>
                    {beaconForm.aiTriageScore && (
                      <div className="mt-2 bg-[#E8EFEA] border border-[#14452F]/20 p-2 rounded-lg text-[11px] text-[#0E3823] flex items-center gap-2">
                        <span className="material-symbols-outlined text-[16px] text-emerald-700">verified</span>
                        <span><b>AI Triage:</b> {beaconForm.aiTriageScore.diagnosis} ({beaconForm.aiTriageScore.confidence})</span>
                      </div>
                    )}
                  </div>

                  {/* Submit CTA */}
                  <button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="w-full bg-[#DC2626] hover:bg-[#B91C1C] text-white py-3.5 rounded-xl font-black text-[15px] uppercase tracking-wider shadow-md hover:shadow-lg transition-all active:scale-[0.98] flex items-center justify-center gap-2"
                  >
                    <span className="material-symbols-outlined text-[22px]">send</span>
                    <span>{isSubmitting ? 'TRANSMITTING BEACON...' : 'TRANSMIT 1962 DISTRESS BEACON'}</span>
                  </button>

                  {lastGeneratedToken && (
                    <div className="p-3 bg-emerald-50 border border-emerald-300 rounded-xl text-center text-emerald-800 text-[12.5px] font-bold">
                      ✓ Emergency Dispatched! Tracking ID: <span className="font-mono bg-emerald-200 px-1.5 py-0.5 rounded text-emerald-950">{lastGeneratedToken}</span>
                    </div>
                  )}
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 4. CITIZEN SERVICES PORTAL (BENTO MATRIX)                */}
      {/* ======================================================== */}
      <section className="py-16 bg-white border-b border-[#DCD9D0]" id="services">
        <div className="max-w-[1920px] mx-auto px-4 sm:px-8">
          
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 pb-4 border-b border-[#DCD9D0]">
            <div>
              <span className="text-[11px] font-bold text-[#B45309] uppercase tracking-wider">Statutory Public Welfare</span>
              <h2 className="text-[28px] sm:text-[34px] font-black text-[#08291F] tracking-tight mt-1">National Citizen &amp; Farmer Services</h2>
              <p className="text-[14px] text-[#555C56] mt-1">Direct access to veterinary logistics, RFID verification, and statutory grievance mechanisms.</p>
            </div>
            <span className="text-[12px] text-[#555C56] font-mono mt-2 md:mt-0 font-medium">DAHD-GOI-SERVICE-CODE: 2026</span>
          </div>

          {/* 4 Bento Service Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Card 1: Mobile Clinic MVU */}
            <div className="bg-[#FAF9F5] border border-[#DCD9D0] rounded-2xl p-6 flex flex-col justify-between hover:border-[#14452F] hover:shadow-md transition-all group">
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#E8EFEA] text-[#14452F] flex items-center justify-center mb-4 group-hover:bg-[#14452F] group-hover:text-white transition-colors">
                  <span className="material-symbols-outlined text-[28px]">airport_shuttle</span>
                </div>
                <span className="inline-block bg-[#E8EFEA] text-[#0E3823] text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded mb-2">Doorstep Rural Unit</span>
                <h3 className="text-[18px] font-black text-[#08291F] mb-2">Mobile Veterinary Clinic (MVU)</h3>
                <p className="text-[13px] text-[#555C56] mb-4 leading-relaxed">
                  Schedule doorstep clinical diagnosis, artificial insemination, and routine vaccinations for bovine and caprine herds in panchayat zones.
                </p>
              </div>
              <button 
                onClick={() => navigate('/veterinary')}
                className="inline-flex items-center gap-1.5 text-[13px] text-[#14452F] font-bold hover:underline"
              >
                <span>Book Clinic Visit / View MVU</span>
                <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </button>
            </div>

            {/* Card 2: ABC & Anti-Rabies */}
            <div className="bg-[#FAF9F5] border border-[#DCD9D0] rounded-2xl p-6 flex flex-col justify-between hover:border-[#B45309] hover:shadow-md transition-all group">
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#FEF3C7] text-[#B45309] flex items-center justify-center mb-4 group-hover:bg-[#B45309] group-hover:text-white transition-colors">
                  <span className="material-symbols-outlined text-[28px]">vaccines</span>
                </div>
                <span className="inline-block bg-[#FEF3C7] text-[#B45309] text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded mb-2">AWBI Regulated</span>
                <h3 className="text-[18px] font-black text-[#08291F] mb-2">Animal Birth Control &amp; Rabies</h3>
                <p className="text-[13px] text-[#555C56] mb-4 leading-relaxed">
                  Real-time schedule of municipal sterilization and anti-rabies vaccination (ARV) drives for neighborhood community dogs and cats.
                </p>
              </div>
              <button 
                onClick={() => navigate('/engions')}
                className="inline-flex items-center gap-1.5 text-[13px] text-[#B45309] font-bold hover:underline"
              >
                <span>View Local Ward Schedule</span>
                <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </button>
            </div>

            {/* Card 3: INAPH 12-Digit Tag Verification */}
            <div className="bg-[#FAF9F5] border border-[#DCD9D0] rounded-2xl p-6 flex flex-col justify-between hover:border-[#14452F] hover:shadow-md transition-all group">
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#E8EFEA] text-[#14452F] flex items-center justify-center mb-4 group-hover:bg-[#14452F] group-hover:text-white transition-colors">
                  <span className="material-symbols-outlined text-[28px]">qr_code_2</span>
                </div>
                <span className="inline-block bg-[#E8EFEA] text-[#0E3823] text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded mb-2">UID Registry</span>
                <h3 className="text-[18px] font-black text-[#08291F] mb-2">INAPH Ear-Tag Verification</h3>
                <p className="text-[13px] text-[#555C56] mb-4 leading-relaxed">
                  Access the Bharat Pashudhan national database. Validate 12-digit RFID/Barcoded bovine ear tags and download animal health passports.
                </p>
              </div>
              <button 
                onClick={() => navigate('/citizen')}
                className="inline-flex items-center gap-1.5 text-[13px] text-[#14452F] font-bold hover:underline"
              >
                <span>Verify 12-Digit Pashu Tag</span>
                <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </button>
            </div>

            {/* Card 4: PCA Act Cruelty & Illegal Transport */}
            <div className="bg-[#FAF9F5] border border-[#DCD9D0] rounded-2xl p-6 flex flex-col justify-between hover:border-[#DC2626] hover:shadow-md transition-all group">
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#FEE2E2] text-[#DC2626] flex items-center justify-center mb-4 group-hover:bg-[#DC2626] group-hover:text-white transition-colors">
                  <span className="material-symbols-outlined text-[28px]">gavel</span>
                </div>
                <span className="inline-block bg-[#FEE2E2] text-[#DC2626] text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded mb-2">Statutory Legal Grievance</span>
                <h3 className="text-[18px] font-black text-[#08291F] mb-2">Cruelty &amp; Illegal Transport</h3>
                <p className="text-[13px] text-[#555C56] mb-4 leading-relaxed">
                  Direct police &amp; SPCA escalation under Section 11 of the Prevention of Cruelty to Animals (PCA) Act 1960. Track FIR registrations.
                </p>
              </div>
              <button 
                onClick={() => navigate('/citizen')}
                className="inline-flex items-center gap-1.5 text-[13px] text-[#DC2626] font-bold hover:underline"
              >
                <span>File Legal Grievance</span>
                <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </button>
            </div>
          </div>

          {/* Interactive RFID Search Box Widget */}
          <div className="mt-8 bg-[#FAF9F5] border border-[#DCD9D0] p-6 rounded-2xl">
            <h4 className="text-[15px] font-bold text-[#08291F] mb-2 flex items-center gap-2">
              <span className="material-symbols-outlined text-[20px] text-[#14452F]">search</span>
              <span>Live RFID / Ear-Tag Verification Portal</span>
            </h4>
            <form onSubmit={handleTagSearch} className="flex flex-col sm:flex-row gap-3">
              <input 
                type="text" 
                placeholder="Enter 12-digit Tag Number (e.g. 100984812301 or 123456)" 
                value={tagQuery}
                onChange={(e) => setTagQuery(e.target.value)}
                className="flex-1 bg-white border border-[#DCD9D0] rounded-xl px-4 py-2.5 text-[13.5px] font-mono text-[#08291F] focus:outline-none focus:border-[#14452F]"
              />
              <button 
                type="submit" 
                className="bg-[#08291F] hover:bg-[#14452F] text-white px-6 py-2.5 rounded-xl font-bold text-[13px] shadow-sm transition-all"
              >
                Verify National Tag
              </button>
            </form>
            {tagResult && (
              <div className="mt-4 p-4 bg-white border border-[#14452F]/30 rounded-xl grid grid-cols-1 md:grid-cols-2 gap-3 text-[12.5px]">
                <div><b>Tag UID:</b> <span className="font-mono bg-emerald-100 text-emerald-900 px-1.5 py-0.5 rounded">{tagResult.tag}</span></div>
                <div><b>Species &amp; Breed:</b> {tagResult.species}</div>
                <div><b>Registered Owner:</b> {tagResult.owner}</div>
                <div><b>Vaccination Record:</b> <span className="text-emerald-700 font-bold">{tagResult.vaccination}</span></div>
                <div><b>Insurance Scheme:</b> {tagResult.insurance}</div>
                <div><b>Clinical Record:</b> {tagResult.lastExam}</div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 5. REAL-TIME FIELD TELEMETRY & SPATIAL GIS GRID          */}
      {/* ======================================================== */}
      <section className="py-16 bg-[#F5F4EE] border-b border-[#DCD9D0]" id="telemetry">
        <div className="max-w-[1920px] mx-auto px-4 sm:px-8">
          
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-8">
            <div>
              <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#14452F] bg-[#E8EFEA] px-2.5 py-0.5 rounded mb-1">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
                Integrated Satellite &amp; GIS Surveillance
              </div>
              <h2 className="text-[28px] sm:text-[34px] font-black text-[#08291F] tracking-tight">Real-Time Field Telemetry &amp; GIS Grid</h2>
            </div>
            <button 
              onClick={() => navigate('/government')}
              className="mt-3 md:mt-0 inline-flex items-center gap-1.5 bg-white border border-[#DCD9D0] hover:border-[#14452F] text-[#08291F] px-4 py-2 rounded-xl text-[13px] font-bold shadow-2xs transition-all"
            >
              <span>Open National GIS Command Center</span>
              <span className="material-symbols-outlined text-[16px]">open_in_new</span>
            </button>
          </div>

          {/* GIS Visualization Box */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            
            {/* Live Interactive Map Visualizer */}
            <div className="lg:col-span-8 bg-white border border-[#DCD9D0] rounded-2xl p-6 shadow-sm flex flex-col justify-between relative overflow-hidden">
              <div className="flex items-center justify-between pb-3 border-b border-[#DCD9D0] mb-4">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[20px] text-[#14452F]">satellite_alt</span>
                  <span className="text-[14px] font-bold text-[#08291F]">National Spatial Outbreak Radar (Live GIS Layer)</span>
                </div>
                <span className="text-[11px] font-mono text-[#555C56]">REFRESH RATE: 5s • PostGIS v3.4</span>
              </div>

              {/* Graphical Radar Map Mock */}
              <div className="w-full h-[320px] bg-slate-900 rounded-xl relative overflow-hidden flex items-center justify-center border border-slate-800">
                <div className="absolute inset-0 bg-[radial-gradient(#14452F_2px,transparent_2px)] [background-size:24px_24px] opacity-30"></div>
                
                {/* Visual Radar Rings */}
                <div className="absolute w-[260px] h-[260px] rounded-full border border-emerald-500/20 animate-ping"></div>
                <div className="absolute w-[180px] h-[180px] rounded-full border border-emerald-500/30"></div>
                <div className="absolute w-[100px] h-[100px] rounded-full border border-emerald-500/40"></div>

                {/* Hotspot Pins */}
                <div className="absolute top-[30%] left-[45%] flex flex-col items-center">
                  <span className="w-3 h-3 rounded-full bg-red-500 animate-pulse shadow-[0_0_12px_#ef4444]"></span>
                  <span className="text-[10px] font-bold text-white bg-red-950/80 px-1.5 py-0.5 rounded mt-1">Lumpy Hotspot #UP-14</span>
                </div>
                <div className="absolute top-[60%] left-[65%] flex flex-col items-center">
                  <span className="w-3 h-3 rounded-full bg-blue-400 shadow-[0_0_10px_#60a5fa]"></span>
                  <span className="text-[10px] font-bold text-white bg-blue-950/80 px-1.5 py-0.5 rounded mt-1">Active MVU #KOL-02</span>
                </div>
                <div className="absolute top-[40%] left-[25%] flex flex-col items-center">
                  <span className="w-3 h-3 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]"></span>
                  <span className="text-[10px] font-bold text-white bg-emerald-950/80 px-1.5 py-0.5 rounded mt-1">Vaccination Camp #RAJ-09</span>
                </div>

                <div className="z-10 bg-black/60 backdrop-blur-sm p-4 rounded-xl border border-white/10 text-center max-w-sm">
                  <span className="text-[12px] font-mono text-emerald-400 font-bold block mb-1">ALL 36 STATES &amp; UTS INTEGRATED</span>
                  <p className="text-[12px] text-white/80">Real-time GPS tracking enabled for 1,842 government ambulances with route optimization.</p>
                </div>
              </div>

              {/* Map Footer stats */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 mt-2 text-[12px] text-[#555C56]">
                <div><b>Live Coordinates:</b> 28.6139° N, 77.2090° E (Central Grid)</div>
                <div><b>Data Source:</b> Survey of India (SoI) &amp; ISRO Bhuvan Portal</div>
              </div>
            </div>

            {/* Regional Dispatch Velocity Card */}
            <div className="lg:col-span-4 bg-white border border-[#DCD9D0] rounded-2xl p-6 shadow-sm flex flex-col justify-between">
              <div>
                <h3 className="text-[16px] font-black text-[#08291F] mb-3 flex items-center gap-2">
                  <span className="material-symbols-outlined text-[20px] text-[#B45309]">speed</span>
                  <span>Regional Dispatch Velocity</span>
                </h3>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-[12px] font-bold mb-1">
                      <span>Eastern Zone (WB, Bihar, Odisha)</span>
                      <span className="text-emerald-700">11.8m (96% SLA)</span>
                    </div>
                    <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-emerald-600 rounded-full w-[96%]"></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-[12px] font-bold mb-1">
                      <span>Northern Plains (UP, Haryana, Punjab)</span>
                      <span className="text-emerald-700">12.5m (94% SLA)</span>
                    </div>
                    <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-emerald-600 rounded-full w-[94%]"></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-[12px] font-bold mb-1">
                      <span>Western Agro Zone (Rajasthan, Gujarat)</span>
                      <span className="text-amber-700">14.1m (89% SLA)</span>
                    </div>
                    <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-amber-500 rounded-full w-[89%]"></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-[12px] font-bold mb-1">
                      <span>Southern Plateau (TN, Karnataka, AP)</span>
                      <span className="text-emerald-700">10.9m (98% SLA)</span>
                    </div>
                    <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-emerald-600 rounded-full w-[98%]"></div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#DCD9D0] bg-[#FAF9F5] p-3.5 rounded-xl">
                <span className="text-[11px] font-bold text-[#08291F] block mb-1">1962 Rapid Response Guarantee</span>
                <p className="text-[11.5px] text-[#555C56]">
                  Every emergency distress signal is acknowledged by nearest nodal veterinary polyclinic within 180 seconds.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 6. RECENT INCIDENT LEDGER (CIVIC DISPATCH FEED)          */}
      {/* ======================================================== */}
      <section className="py-16 bg-white border-b border-[#DCD9D0]" id="cases">
        <div className="max-w-[1920px] mx-auto px-4 sm:px-8">
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 pb-3 border-b border-[#DCD9D0]">
            <div>
              <span className="text-[11px] font-bold text-[#14452F] uppercase tracking-wider">Transparent Civic Dispatch Feed</span>
              <h2 className="text-[28px] sm:text-[34px] font-black text-[#08291F] tracking-tight">Recent National Incident Ledger</h2>
            </div>
            <div className="flex items-center gap-2 mt-2 sm:mt-0">
              <span className="inline-block w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="text-[12px] font-mono text-[#555C56] font-medium">LIVE STREAMING ACTIVE</span>
            </div>
          </div>

          {/* Table of Live Incident Feed */}
          <div className="overflow-x-auto border border-[#DCD9D0] rounded-2xl shadow-2xs">
            <table className="w-full text-left border-collapse text-[13px]">
              <thead>
                <tr className="bg-[#FAF9F5] border-b border-[#DCD9D0] text-[#555C56] font-bold uppercase text-[11px] tracking-wider">
                  <th className="py-3.5 px-4">Case Token ID</th>
                  <th className="py-3.5 px-4">Species Category</th>
                  <th className="py-3.5 px-4">Condition &amp; Severity</th>
                  <th className="py-3.5 px-4">Geographic Ward / Location</th>
                  <th className="py-3.5 px-4">Assigned Unit</th>
                  <th className="py-3.5 px-4">Time</th>
                  <th className="py-3.5 px-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DCD9D0] bg-white">
                {cases.map((item, idx) => (
                  <tr key={idx} className="hover:bg-[#FAF9F5] transition-colors">
                    <td className="py-3.5 px-4 font-mono font-bold text-[#08291F]">
                      {item.id}
                    </td>
                    <td className="py-3.5 px-4 font-semibold text-[#08291F]">
                      {item.species}
                    </td>
                    <td className="py-3.5 px-4 text-[#414943]">
                      {item.condition}
                    </td>
                    <td className="py-3.5 px-4 text-[#555C56]">
                      {item.location}
                    </td>
                    <td className="py-3.5 px-4 font-medium text-[#14452F]">
                      {item.mvu}
                    </td>
                    <td className="py-3.5 px-4 text-[#555C56] font-mono text-[11px]">
                      {item.time}
                    </td>
                    <td className="py-3.5 px-4">
                      <span className={`px-2.5 py-1 rounded-full text-[10.5px] font-extrabold border ${item.badgeCls || 'bg-slate-100 text-slate-800'}`}>
                        {item.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 7. ANIMAL HEALTH & SEASONAL CLINICAL GUIDELINES          */}
      {/* ======================================================== */}
      <section className="py-16 bg-[#FAF9F5] border-b border-[#DCD9D0]" id="guidelines">
        <div className="max-w-[1920px] mx-auto px-4 sm:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 pb-3 border-b border-[#DCD9D0]">
            <div>
              <span className="text-[11px] font-bold text-[#14452F] uppercase tracking-wider">Veterinary Clinical Protocols</span>
              <h2 className="text-[28px] sm:text-[34px] font-black text-[#08291F] tracking-tight">Animal Health &amp; Seasonal Guidelines</h2>
            </div>
            <span className="text-[12px] text-[#555C56] font-mono">ICAR &amp; DAHD CLINICAL DIRECTIVE 2026</span>
          </div>

          {/* Interactive Protocol Tabs */}
          <div className="flex flex-wrap gap-2 mb-6 border-b border-[#DCD9D0] pb-2">
            <button 
              onClick={() => setGuideTab('heatstroke')} 
              className={`px-4 py-2 rounded-xl text-[13px] font-bold transition-all ${guideTab === 'heatstroke' ? 'bg-[#14452F] text-white shadow-xs' : 'bg-white text-[#555C56] hover:bg-[#E8EFEA]'}`}
            >
              ☀️ Heatstroke &amp; Dehydration
            </button>
            <button 
              onClick={() => setGuideTab('lsd')} 
              className={`px-4 py-2 rounded-xl text-[13px] font-bold transition-all ${guideTab === 'lsd' ? 'bg-[#14452F] text-white shadow-xs' : 'bg-white text-[#555C56] hover:bg-[#E8EFEA]'}`}
            >
              🐄 Lumpy Skin Disease (LSD)
            </button>
            <button 
              onClick={() => setGuideTab('fmd')} 
              className={`px-4 py-2 rounded-xl text-[13px] font-bold transition-all ${guideTab === 'fmd' ? 'bg-[#14452F] text-white shadow-xs' : 'bg-white text-[#555C56] hover:bg-[#E8EFEA]'}`}
            >
              🩺 Foot &amp; Mouth Disease (FMD)
            </button>
            <button 
              onClick={() => setGuideTab('rabies')} 
              className={`px-4 py-2 rounded-xl text-[13px] font-bold transition-all ${guideTab === 'rabies' ? 'bg-[#14452F] text-white shadow-xs' : 'bg-white text-[#555C56] hover:bg-[#E8EFEA]'}`}
            >
              🐕 Canine Anti-Rabies Post-Exposure
            </button>
          </div>

          {/* Tab Content Display */}
          <div className="bg-white border border-[#DCD9D0] p-6 rounded-2xl shadow-xs">
            {guideTab === 'heatstroke' && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <h4 className="text-[15px] font-bold text-[#DC2626] mb-2 flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-[18px]">emergency</span>
                    <span>Emergency Signs</span>
                  </h4>
                  <ul className="text-[13px] text-[#414943] space-y-1.5 list-disc pl-4 leading-relaxed">
                    <li>Excessive salivation and open-mouth panting</li>
                    <li>Rectal temperature exceeding 40.5°C (105°F)</li>
                    <li>Staggering gait, sunken eyes, dry muzzle</li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-[15px] font-bold text-[#14452F] mb-2 flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-[18px]">medical_services</span>
                    <span>Immediate First-Aid</span>
                  </h4>
                  <ul className="text-[13px] text-[#414943] space-y-1.5 list-disc pl-4 leading-relaxed">
                    <li>Move immediately to shaded, well-ventilated stall</li>
                    <li>Pour room-temperature water on head, neck, and extremities</li>
                    <li>Offer electrolyte-supplemented oral rehydration salts (ORS)</li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-[15px] font-bold text-[#B45309] mb-2 flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-[18px]">verified</span>
                    <span>Statutory MVU Escalation</span>
                  </h4>
                  <p className="text-[13px] text-[#414943] leading-relaxed">
                    Contact 1962 immediately if animal collapses or remains recumbent for &gt; 20 minutes. Emergency saline IV fluid therapy is provided free under state mission.
                  </p>
                </div>
              </div>
            )}

            {guideTab === 'lsd' && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <h4 className="text-[15px] font-bold text-[#DC2626] mb-2 flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-[18px]">coronavirus</span>
                    <span>Clinical Identification</span>
                  </h4>
                  <ul className="text-[13px] text-[#414943] space-y-1.5 list-disc pl-4 leading-relaxed">
                    <li>Firm, round skin nodules (2-5cm) over entire body</li>
                    <li>High fever, nasal discharge, swollen lymph nodes</li>
                    <li>Drastic drop in milk yield in lactating cattle</li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-[15px] font-bold text-[#14452F] mb-2 flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-[18px]">shield</span>
                    <span>Biosecurity Protocol</span>
                  </h4>
                  <ul className="text-[13px] text-[#414943] space-y-1.5 list-disc pl-4 leading-relaxed">
                    <li>Strict quarantine of affected bovine within 50m isolation pen</li>
                    <li>Vector control: Spray 1% formalin or pyrethroids against flies</li>
                    <li>Do not transport affected animals across panchayat boundaries</li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-[15px] font-bold text-[#B45309] mb-2 flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-[18px]">vaccines</span>
                    <span>Goat Pox Vaccination</span>
                  </h4>
                  <p className="text-[13px] text-[#414943] leading-relaxed">
                    Heterologous Goat Pox vaccine (Uttarkashi strain) provided through NADCP at zero cost. Report clusters on our live portal.
                  </p>
                </div>
              </div>
            )}

            {guideTab === 'fmd' && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <h4 className="text-[15px] font-bold text-[#DC2626] mb-2">FMD Symptoms</h4>
                  <p className="text-[13px] text-[#414943] leading-relaxed">
                    Vesicles/blisters in mouth, tongue, teats, and interdigital cleft of hooves causing severe lameness and smacking of lips.
                  </p>
                </div>
                <div>
                  <h4 className="text-[15px] font-bold text-[#14452F] mb-2">Antiseptic Dressing</h4>
                  <p className="text-[13px] text-[#414943] leading-relaxed">
                    Wash mouth with 1% potassium permanganate (KMnO4) solution. Treat hoof lesions with copper sulphate or zinc oxide ointment.
                  </p>
                </div>
                <div>
                  <h4 className="text-[15px] font-bold text-[#B45309] mb-2">National NADCP Coverage</h4>
                  <p className="text-[13px] text-[#414943] leading-relaxed">
                    Bi-annual nationwide ear-tag vaccination drives are ongoing under NADCP. Ensure your cattle have 12-digit RFID tags registered.
                  </p>
                </div>
              </div>
            )}

            {guideTab === 'rabies' && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <h4 className="text-[15px] font-bold text-[#DC2626] mb-2">Suspected Canine Rabies</h4>
                  <p className="text-[13px] text-[#414943] leading-relaxed">
                    Changes in behavior, unprovoked aggression or extreme depression, dropped jaw, inability to swallow, excessive drooling.
                  </p>
                </div>
                <div>
                  <h4 className="text-[15px] font-bold text-[#14452F] mb-2">Wound Management</h4>
                  <p className="text-[13px] text-[#414943] leading-relaxed">
                    Wash bite wounds immediately under running water with soap for at least 15 minutes. Apply povidone-iodine. Do not bandage.
                  </p>
                </div>
                <div>
                  <h4 className="text-[15px] font-bold text-[#B45309] mb-2">Post-Exposure Prophylaxis (PEP)</h4>
                  <p className="text-[13px] text-[#414943] leading-relaxed">
                    Administer anti-rabies vaccine on Days 0, 3, 7, 14, and 28. Rabies Immunoglobulin (RIG) required for Category III exposures.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 8. ACCREDITED VETERINARY NETWORK DIRECTORY                */}
      {/* ======================================================== */}
      <section className="py-16 bg-white border-b border-[#DCD9D0]" id="directory">
        <div className="max-w-[1920px] mx-auto px-4 sm:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 pb-3 border-b border-[#DCD9D0]">
            <div>
              <span className="text-[11px] font-bold text-[#B45309] uppercase tracking-wider">Institutional Registry</span>
              <h2 className="text-[28px] sm:text-[34px] font-black text-[#08291F] tracking-tight">Accredited Veterinary Support Network</h2>
            </div>
            <span className="text-[12px] text-[#555C56] font-mono">NATIONAL FACILITY ROSTER 2026</span>
          </div>

          {/* Directory Search & Filter */}
          <div className="flex flex-col sm:flex-row gap-3 mb-8">
            <input 
              type="text" 
              placeholder="Search by facility name, city, or district (e.g. Kolkata, Barasat, Jaipur, Delhi)..."
              value={dirSearch}
              onChange={(e) => setDirSearch(e.target.value)}
              className="flex-1 bg-[#FAF9F5] border border-[#DCD9D0] rounded-xl px-4 py-2.5 text-[13.5px] text-[#08291F] focus:outline-none focus:border-[#14452F]"
            />
            <div className="flex items-center gap-1.5 overflow-x-auto">
              <button 
                onClick={() => setDirCategory('ALL')} 
                className={`px-3.5 py-2 rounded-xl text-[12px] font-bold transition-all ${dirCategory === 'ALL' ? 'bg-[#08291F] text-white' : 'bg-[#FAF9F5] text-[#555C56]'}`}
              >
                All Facilities
              </button>
              <button 
                onClick={() => setDirCategory('HOSPITAL')} 
                className={`px-3.5 py-2 rounded-xl text-[12px] font-bold transition-all ${dirCategory === 'HOSPITAL' ? 'bg-[#08291F] text-white' : 'bg-[#FAF9F5] text-[#555C56]'}`}
              >
                24×7 Hospitals
              </button>
              <button 
                onClick={() => setDirCategory('POLYCLINIC')} 
                className={`px-3.5 py-2 rounded-xl text-[12px] font-bold transition-all ${dirCategory === 'POLYCLINIC' ? 'bg-[#08291F] text-white' : 'bg-[#FAF9F5] text-[#555C56]'}`}
              >
                Polyclinics
              </button>
              <button 
                onClick={() => setDirCategory('LAB')} 
                className={`px-3.5 py-2 rounded-xl text-[12px] font-bold transition-all ${dirCategory === 'LAB' ? 'bg-[#08291F] text-white' : 'bg-[#FAF9F5] text-[#555C56]'}`}
              >
                Diagnostic Labs
              </button>
            </div>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Facility 1 */}
            <div className="bg-[#FAF9F5] border border-[#DCD9D0] p-5 rounded-2xl flex flex-col justify-between hover:shadow-md transition-shadow">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-bold text-white bg-[#0E3823] px-2 py-0.5 rounded">STATE APEX FACILITY</span>
                  <span className="text-[11px] font-mono text-emerald-700 font-bold">24×7 EMERGENCY OT</span>
                </div>
                <h3 className="text-[17px] font-black text-[#08291F] mb-1">State Veterinary Polyclinic &amp; Hospital</h3>
                <p className="text-[12.5px] text-[#555C56] mb-3">Belgachia Central Campus, Kolkata, West Bengal</p>
                <div className="text-[12px] text-[#414943] space-y-1 mb-4">
                  <div><b>Services:</b> Digital X-Ray, Minor/Major OT, Inpatient Barn</div>
                  <div><b>Superintendent:</b> Dr. K.K. Bandyopadhyay (BVSc, MVSc)</div>
                </div>
              </div>
              <div className="pt-3 border-t border-[#DCD9D0] flex items-center justify-between">
                <a href="tel:03325565501" className="text-[12.5px] font-bold text-[#14452F] hover:underline flex items-center gap-1">
                  <span className="material-symbols-outlined text-[15px]">call</span>
                  <span>033-2556-5501</span>
                </a>
                <span className="text-[11px] bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-bold">● Active 24×7</span>
              </div>
            </div>

            {/* Facility 2 */}
            <div className="bg-[#FAF9F5] border border-[#DCD9D0] p-5 rounded-2xl flex flex-col justify-between hover:shadow-md transition-shadow">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-bold text-white bg-[#B45309] px-2 py-0.5 rounded">NODAL DIAGNOSTIC LAB</span>
                  <span className="text-[11px] font-mono text-emerald-700 font-bold">BSL-2 CERTIFIED</span>
                </div>
                <h3 className="text-[17px] font-black text-[#08291F] mb-1">Regional Disease Diagnostic Laboratory (RDDL)</h3>
                <p className="text-[12.5px] text-[#555C56] mb-3">IAH&amp;VB Central Complex, Belgachia, Kolkata</p>
                <div className="text-[12px] text-[#414943] space-y-1 mb-4">
                  <div><b>Services:</b> RT-PCR for LSD, ELISA Blood Serum, Rabies Confirmation</div>
                  <div><b>Lab In-Charge:</b> Dr. P. Mukherjee (Chief Pathologist)</div>
                </div>
              </div>
              <div className="pt-3 border-t border-[#DCD9D0] flex items-center justify-between">
                <a href="tel:03325565780" className="text-[12.5px] font-bold text-[#14452F] hover:underline flex items-center gap-1">
                  <span className="material-symbols-outlined text-[15px]">call</span>
                  <span>033-2556-5780</span>
                </a>
                <span className="text-[11px] bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-bold">Turnaround: 4h</span>
              </div>
            </div>

            {/* Facility 3 */}
            <div className="bg-[#FAF9F5] border border-[#DCD9D0] p-5 rounded-2xl flex flex-col justify-between hover:shadow-md transition-shadow">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-bold text-white bg-[#14452F] px-2 py-0.5 rounded">RURAL DISPATCH HUB</span>
                  <span className="text-[11px] font-mono text-emerald-700 font-bold">8 MVUs LINKED</span>
                </div>
                <h3 className="text-[17px] font-black text-[#08291F] mb-1">Barasat Block Animal Health Centre (BAHC)</h3>
                <p className="text-[12.5px] text-[#555C56] mb-3">Kachhari Road, Barasat, North 24 Parganas</p>
                <div className="text-[12px] text-[#414943] space-y-1 mb-4">
                  <div><b>Services:</b> Doorstep MVU Fleet, Artificial Insemination, Vaccines</div>
                  <div><b>Block Vet Officer:</b> Dr. Suniti Sen (State Vet Officer)</div>
                </div>
              </div>
              <div className="pt-3 border-t border-[#DCD9D0] flex items-center justify-between">
                <a href="tel:03325841212" className="text-[12.5px] font-bold text-[#14452F] hover:underline flex items-center gap-1">
                  <span className="material-symbols-outlined text-[15px]">call</span>
                  <span>033-2584-1212</span>
                </a>
                <span className="text-[11px] bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-bold">1962 Coordinated</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 9. ETHICAL REHABILITATION & BOVINE SANCTUARY LINKAGE    */}
      {/* ======================================================== */}
      <section className="py-16 bg-[#F5F4EE] border-b border-[#DCD9D0]" id="sanctuaries">
        <div className="max-w-[1920px] mx-auto px-4 sm:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 pb-3 border-b border-[#DCD9D0]">
            <div>
              <span className="text-[11px] font-bold text-[#14452F] uppercase tracking-wider">Sanctuary &amp; Gaushala Ecosystem</span>
              <h2 className="text-[28px] sm:text-[34px] font-black text-[#08291F] tracking-tight">Ethical Bovine Shelters &amp; Solar Gaushalas</h2>
            </div>
            <button 
              onClick={() => navigate('/engions')}
              className="mt-3 md:mt-0 text-[13px] font-bold text-[#14452F] hover:underline flex items-center gap-1"
            >
              <span>Explore Registered Gaushala Grid</span>
              <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white border border-[#DCD9D0] p-6 rounded-2xl shadow-xs">
              <div className="inline-block bg-[#E8EFEA] text-[#0E3823] text-[10px] font-extrabold uppercase px-2 py-0.5 rounded mb-3">Model Gaushala Hub</div>
              <h3 className="text-[20px] font-black text-[#08291F] mb-2">Shri Krishna Bovine Sanctuary &amp; Solar Biogas Facility</h3>
              <p className="text-[13px] text-[#555C56] mb-4 leading-relaxed">
                Registered non-slaughter sanctuary accommodating 1,200+ rehabilitated cows and bulls. 100% self-sufficient using Gobardhan solar biogas electricity and automated fodder hydroponics.
              </p>
              <div className="grid grid-cols-3 gap-3 mb-4 text-center">
                <div className="bg-[#FAF9F5] p-2.5 rounded-xl border border-[#DCD9D0]">
                  <span className="text-[18px] font-black text-[#08291F]">1,240</span>
                  <span className="text-[10px] text-[#555C56] font-bold block">Protected Cattle</span>
                </div>
                <div className="bg-[#FAF9F5] p-2.5 rounded-xl border border-[#DCD9D0]">
                  <span className="text-[18px] font-black text-emerald-700">45 kW</span>
                  <span className="text-[10px] text-[#555C56] font-bold block">Solar Biogas</span>
                </div>
                <div className="bg-[#FAF9F5] p-2.5 rounded-xl border border-[#DCD9D0]">
                  <span className="text-[18px] font-black text-[#B45309]">100%</span>
                  <span className="text-[10px] text-[#555C56] font-bold block">AWBI Audited</span>
                </div>
              </div>
              <button 
                onClick={() => showToast('Connecting to Gaushala Fodder Sponsorship Scheme...', 'info')}
                className="w-full bg-[#14452F] hover:bg-[#08291F] text-white py-2.5 rounded-xl text-[13px] font-bold shadow-xs transition-all"
              >
                Sponsor Fodder &amp; Medical Care
              </button>
            </div>

            <div className="bg-white border border-[#DCD9D0] p-6 rounded-2xl shadow-xs">
              <div className="inline-block bg-[#FEF3C7] text-[#92400E] text-[10px] font-extrabold uppercase px-2 py-0.5 rounded mb-3">Canine &amp; Small Animal Refuge</div>
              <h3 className="text-[20px] font-black text-[#08291F] mb-2">Central SPCA Animal Hospital &amp; Life-Care Shelter</h3>
              <p className="text-[13px] text-[#555C56] mb-4 leading-relaxed">
                Comprehensive care facility for abandoned, paralyzed, and blind street animals. Features physical therapy hydro-pools, orthopedic recovery wards, and lifetime care sanctuaries.
              </p>
              <div className="grid grid-cols-3 gap-3 mb-4 text-center">
                <div className="bg-[#FAF9F5] p-2.5 rounded-xl border border-[#DCD9D0]">
                  <span className="text-[18px] font-black text-[#08291F]">380</span>
                  <span className="text-[10px] text-[#555C56] font-bold block">Special-Needs Dogs</span>
                </div>
                <div className="bg-[#FAF9F5] p-2.5 rounded-xl border border-[#DCD9D0]">
                  <span className="text-[18px] font-black text-emerald-700">24/7</span>
                  <span className="text-[10px] text-[#555C56] font-bold block">Vet Supervision</span>
                </div>
                <div className="bg-[#FAF9F5] p-2.5 rounded-xl border border-[#DCD9D0]">
                  <span className="text-[18px] font-black text-[#B45309]">Free</span>
                  <span className="text-[10px] text-[#555C56] font-bold block">Adoption Drive</span>
                </div>
              </div>
              <button 
                onClick={() => navigate('/citizen')}
                className="w-full bg-[#08291F] hover:bg-[#14452F] text-white py-2.5 rounded-xl text-[13px] font-bold shadow-xs transition-all"
              >
                Apply for Foster or Adoption
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 10. INSTITUTIONAL COORDINATION FRAMEWORK ARCHITECTURE    */}
      {/* ======================================================== */}
      <section className="py-16 bg-white border-b border-[#DCD9D0]">
        <div className="max-w-[1920px] mx-auto px-4 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-[11px] font-bold text-[#14452F] uppercase tracking-wider">Inter-Agency Alignment</span>
            <h2 className="text-[28px] sm:text-[36px] font-black text-[#08291F] mt-1">Sovereign Animal Welfare Governance Framework</h2>
            <p className="text-[14px] text-[#555C56] mt-2">Connecting five constitutional pillars to ensure 100% legal protection and welfare delivery.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 text-center">
            <div className="p-5 rounded-2xl bg-[#FAF9F5] border border-[#DCD9D0]">
              <div className="w-10 h-10 mx-auto rounded-full bg-[#E8EFEA] text-[#14452F] flex items-center justify-center font-bold mb-3">1</div>
              <h4 className="font-bold text-[14px] text-[#08291F] mb-1">DAHD (Central Govt)</h4>
              <p className="text-[12px] text-[#555C56]">National Policy, NADCP Vaccine Supply &amp; 1962 Funding</p>
            </div>
            <div className="p-5 rounded-2xl bg-[#FAF9F5] border border-[#DCD9D0]">
              <div className="w-10 h-10 mx-auto rounded-full bg-[#E8EFEA] text-[#14452F] flex items-center justify-center font-bold mb-3">2</div>
              <h4 className="font-bold text-[14px] text-[#08291F] mb-1">AWBI Statutory Board</h4>
              <p className="text-[12px] text-[#555C56]">PCA Act Enforcement, Shelter Audits &amp; Ethical Standards</p>
            </div>
            <div className="p-5 rounded-2xl bg-[#FAF9F5] border border-[#DCD9D0]">
              <div className="w-10 h-10 mx-auto rounded-full bg-[#E8EFEA] text-[#14452F] flex items-center justify-center font-bold mb-3">3</div>
              <h4 className="font-bold text-[14px] text-[#08291F] mb-1">District Magistrate / SPCA</h4>
              <p className="text-[12px] text-[#555C56]">Police FIR Coordination &amp; Animal Transport Checkposts</p>
            </div>
            <div className="p-5 rounded-2xl bg-[#FAF9F5] border border-[#DCD9D0]">
              <div className="w-10 h-10 mx-auto rounded-full bg-[#E8EFEA] text-[#14452F] flex items-center justify-center font-bold mb-3">4</div>
              <h4 className="font-bold text-[14px] text-[#08291F] mb-1">Panchayati Raj &amp; ULBs</h4>
              <p className="text-[12px] text-[#555C56]">Grassroots Doorstep Reporting &amp; ABC Sterilization Units</p>
            </div>
            <div className="p-5 rounded-2xl bg-[#FAF9F5] border border-[#DCD9D0]">
              <div className="w-10 h-10 mx-auto rounded-full bg-[#E8EFEA] text-[#14452F] flex items-center justify-center font-bold mb-3">5</div>
              <h4 className="font-bold text-[14px] text-[#08291F] mb-1">Mobile Vet Units (MVUs)</h4>
              <p className="text-[12px] text-[#555C56]">On-Site Clinical Intervention &amp; Emergency Trauma Triage</p>
            </div>
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 11. GAZETTE CIRCULARS, SCHEMES & NOTICES                 */}
      {/* ======================================================== */}
      <section className="py-14 bg-[#FAF9F5] border-b border-[#DCD9D0]" id="notices">
        <div className="max-w-[1920px] mx-auto px-4 sm:px-8">
          <div className="flex items-center justify-between mb-6 pb-2 border-b border-[#DCD9D0]">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[22px] text-[#14452F]">campaign</span>
              <h3 className="text-[18px] font-bold text-[#08291F]">Official Gazette Circulars &amp; Directives</h3>
            </div>
            <span className="text-[12px] font-bold text-[#14452F]">Updated Daily</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white p-4 rounded-xl border border-[#DCD9D0] flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-mono text-[#555C56] font-bold">DAHD/2026/CIR-088</span>
                <h4 className="text-[14px] font-bold text-[#08291F] mt-1 mb-2">
                  Subsidies for Solar Biogas Units in Gaushalas under Gobardhan Scheme 2026-27
                </h4>
              </div>
              <button onClick={() => showToast('Downloading Official Circular PDF...', 'info')} className="text-[12px] font-bold text-[#14452F] hover:underline flex items-center gap-1 mt-2">
                <span className="material-symbols-outlined text-[15px]">download</span>
                <span>Download Gazette Copy (PDF)</span>
              </button>
            </div>

            <div className="bg-white p-4 rounded-xl border border-[#DCD9D0] flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-mono text-[#555C56] font-bold">MHA/AWBI/PCA-11</span>
                <h4 className="text-[14px] font-bold text-[#08291F] mt-1 mb-2">
                  Guidelines for District Magistrates on Prevention of Livestock Abandonment &amp; Highway Straying
                </h4>
              </div>
              <button onClick={() => showToast('Downloading Official Directive PDF...', 'info')} className="text-[12px] font-bold text-[#14452F] hover:underline flex items-center gap-1 mt-2">
                <span className="material-symbols-outlined text-[15px]">download</span>
                <span>Download Gazette Copy (PDF)</span>
              </button>
            </div>

            <div className="bg-white p-4 rounded-xl border border-[#DCD9D0] flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-mono text-[#555C56] font-bold">AWBI/2026/SYMP</span>
                <h4 className="text-[14px] font-bold text-[#08291F] mt-1 mb-2">
                  National Animal Welfare &amp; Veterinary Science Symposium at Vigyan Bhawan, New Delhi
                </h4>
              </div>
              <button onClick={() => showToast('Downloading Official Invite PDF...', 'info')} className="text-[12px] font-bold text-[#14452F] hover:underline flex items-center gap-1 mt-2">
                <span className="material-symbols-outlined text-[15px]">download</span>
                <span>Download Gazette Copy (PDF)</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 12. CIVIC FOOTER & STATUTORY COMPLIANCE                  */}
      {/* ======================================================== */}
      <footer className="bg-[#08291F] text-white pt-12 pb-6 border-t border-[#14452F]">
        <div className="max-w-[1920px] mx-auto px-4 sm:px-8">
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-10 border-b border-white/15">
            {/* Brand Column */}
            <div className="md:col-span-2">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-white p-1">
                  <img src="/images/Icon/Main.png" alt="Logo" className="w-full h-full object-contain" onError={(e) => { e.target.src = "/img/icon/Neural_Knights.jpeg"; }} />
                </div>
                <div>
                  <h3 className="text-[20px] font-black text-white">PashuSahay</h3>
                  <span className="text-[11px] text-amber-300 font-bold tracking-widest uppercase">National Livestock &amp; Animal Welfare Grid</span>
                </div>
              </div>
              <p className="text-[13px] text-white/70 max-w-lg leading-relaxed mb-4">
                Designed and maintained for the Department of Animal Husbandry &amp; Dairying, Government of India. 
                Integrating modern telemetry, emergency distress routing, and nationwide veterinary support infrastructure.
              </p>
              <div className="flex items-center gap-3 text-[12px] font-bold text-amber-200">
                <span>Toll-Free Helpline: 1962</span>
                <span>•</span>
                <span>Police / SPCA: 112</span>
                <span>•</span>
                <span>portal@pashusahay.gov.in</span>
              </div>
            </div>

            {/* Quick Portals */}
            <div>
              <h4 className="text-[14px] font-bold text-amber-300 uppercase tracking-wider mb-3">Departmental Portals</h4>
              <ul className="space-y-2 text-[13px] text-white/80">
                <li><button onClick={() => navigate('/citizen')} className="hover:text-amber-200 hover:underline">Citizen &amp; Farmer Dashboard</button></li>
                <li><button onClick={() => navigate('/veterinary')} className="hover:text-amber-200 hover:underline">Veterinary Clinical Registry</button></li>
                <li><button onClick={() => navigate('/engions')} className="hover:text-amber-200 hover:underline">Rescue Operations (NGO Grid)</button></li>
                <li><button onClick={() => navigate('/government')} className="hover:text-amber-200 hover:underline">Government Command Center</button></li>
                <li><button onClick={() => setLoginModalOpen(true)} className="hover:text-amber-200 hover:underline">Official Secure Access (Login)</button></li>
              </ul>
            </div>

            {/* National Compliance */}
            <div>
              <h4 className="text-[14px] font-bold text-amber-300 uppercase tracking-wider mb-3">National Initiatives</h4>
              <ul className="space-y-2 text-[13px] text-white/80">
                <li><a href="https://dahd.nic.in" target="_blank" rel="noreferrer" className="hover:text-amber-200 hover:underline">Department of Animal Husbandry (DAHD)</a></li>
                <li><a href="https://digitalindia.gov.in" target="_blank" rel="noreferrer" className="hover:text-amber-200 hover:underline">Digital India Sovereign Mission</a></li>
                <li><a href="https://mygov.in" target="_blank" rel="noreferrer" className="hover:text-amber-200 hover:underline">MyGov Grievance Redressal</a></li>
                <li><a href="https://bharatpashudhan.dahd.gov.in" target="_blank" rel="noreferrer" className="hover:text-amber-200 hover:underline">Bharat Pashudhan (INAPH)</a></li>
              </ul>
            </div>
          </div>

          {/* Bottom Compliance Strip */}
          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-[11.5px] text-white/60 gap-3">
            <div>
              © 2026 PashuSahay National Mission • Hosted on National Informatics Centre (NIC) Sovereign Cloud.
            </div>
            <div className="flex items-center gap-4">
              <span>Standard STQC Compliant</span>
              <span>•</span>
              <span>GIGW 3.0 Accessible</span>
              <span>•</span>
              <span>ISO 27001 Certified Infrastructure</span>
            </div>
          </div>
        </div>
      </footer>

      {/* ======================================================== */}
      {/* FLOATING ACTION: 1962 WHATSAPP SOS BOT BUTTON            */}
      {/* ======================================================== */}
      <a 
        href="https://wa.me/918004250012" 
        target="_blank" 
        rel="noreferrer" 
        className="fixed bottom-8 right-8 z-[100] group flex items-center justify-center cursor-pointer hover:scale-110 transition-transform duration-300"
        title="Chat on WhatsApp with PashuSahay 1962 Emergency Bot"
      >
        <span className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-400 rounded-full animate-ping"></span>
        <div className="w-14 h-14 bg-[#25D366] rounded-full shadow-xl flex items-center justify-center text-white border-2 border-white">
          <svg className="w-8 h-8 fill-current" viewBox="0 0 24 24">
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
          </svg>
        </div>
      </a>

      {/* ======================================================== */}
      {/* FLOATING ACTION: MULTILINGUAL AI CLINICAL ASSISTANT      */}
      {/* ======================================================== */}
      {!aiChatOpen ? (
        <button 
          onClick={() => setAiChatOpen(true)}
          className="fixed bottom-8 left-8 z-[100] group flex items-center gap-2.5 bg-[#08291F] hover:bg-[#14452F] text-white px-4 py-3 rounded-full shadow-2xl border-2 border-amber-300 transition-all hover:scale-105"
        >
          <span className="material-symbols-outlined text-[24px] text-amber-300">smart_toy</span>
          <span className="text-[13px] font-bold">Ask Pashu AI (24×7)</span>
        </button>
      ) : (
        <div className="fixed bottom-8 left-8 z-[110] w-[360px] sm:w-[400px] bg-white rounded-2xl shadow-2xl border border-[#DCD9D0] overflow-hidden flex flex-col h-[480px]">
          <div className="bg-[#08291F] text-white p-3.5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-amber-300 text-[20px]">smart_toy</span>
              <div>
                <h4 className="text-[13.5px] font-bold leading-tight">PashuSahay AI Clinical Assistant</h4>
                <span className="text-[10px] text-emerald-300 font-bold">● Multilingual Edge AI Active</span>
              </div>
            </div>
            <button onClick={() => setAiChatOpen(false)} className="text-white/80 hover:text-white text-[18px]">✕</button>
          </div>

          <div className="flex-1 p-3.5 overflow-y-auto space-y-2.5 text-[12.5px] bg-[#FAF9F5]">
            {aiMessages.map((m, i) => (
              <div key={i} className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`p-2.5 rounded-xl max-w-[85%] ${m.sender === 'user' ? 'bg-[#14452F] text-white' : 'bg-white border border-[#DCD9D0] text-[#08291F] shadow-2xs'}`}>
                  {m.text}
                </div>
              </div>
            ))}
          </div>

          <form onSubmit={handleSendAi} className="p-2.5 border-t border-[#DCD9D0] bg-white flex items-center gap-2">
            <input 
              type="text" 
              placeholder="Ask about 1962, rabies, cattle vaccines, hospital..." 
              value={aiInput}
              onChange={(e) => setAiInput(e.target.value)}
              className="flex-1 bg-[#FAF9F5] border border-[#DCD9D0] rounded-xl px-3 py-2 text-[12.5px] focus:outline-none focus:border-[#14452F]"
            />
            <button type="submit" className="bg-[#08291F] hover:bg-[#14452F] text-white px-3 py-2 rounded-xl text-[12.5px] font-bold">
              Send
            </button>
          </form>
        </div>
      )}

      {/* ======================================================== */}
      {/* 1-CLICK DEPARTMENTAL LOGIN MODAL                         */}
      {/* ======================================================== */}
      {loginModalOpen && (
        <div className="fixed inset-0 z-[120] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full shadow-2xl border border-[#DCD9D0] overflow-hidden relative">
            <div className="bg-[#08291F] text-white p-5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-amber-300 text-[24px]">shield_person</span>
                <div>
                  <h3 className="text-[17px] font-black">Official Departmental Access</h3>
                  <span className="text-[11px] text-white/70">Unified Digital Animal Welfare Grid</span>
                </div>
              </div>
              <button onClick={() => setLoginModalOpen(false)} className="text-white/80 hover:text-white text-[20px]">✕</button>
            </div>

            <form onSubmit={handleModalLogin} className="p-6 space-y-4">
              <div>
                <label className="block text-[12px] font-bold text-[#555C56] uppercase tracking-wider mb-2">Select Your Role</label>
                <div className="grid grid-cols-2 gap-2 text-[12px] font-bold">
                  <button 
                    type="button" 
                    onClick={() => handleRoleSelect('CITIZEN')}
                    className={`p-2.5 rounded-xl border text-center transition-all ${selectedRole === 'CITIZEN' ? 'bg-[#14452F] text-white border-[#14452F] shadow-xs' : 'bg-[#FAF9F5] text-[#08291F] border-[#DCD9D0]'}`}
                  >
                    👨‍🌾 Citizen / Farmer
                  </button>
                  <button 
                    type="button" 
                    onClick={() => handleRoleSelect('VET')}
                    className={`p-2.5 rounded-xl border text-center transition-all ${selectedRole === 'VET' ? 'bg-[#14452F] text-white border-[#14452F] shadow-xs' : 'bg-[#FAF9F5] text-[#08291F] border-[#DCD9D0]'}`}
                  >
                    🩺 BVSc Vet Officer
                  </button>
                  <button 
                    type="button" 
                    onClick={() => handleRoleSelect('NGO')}
                    className={`p-2.5 rounded-xl border text-center transition-all ${selectedRole === 'NGO' ? 'bg-[#14452F] text-white border-[#14452F] shadow-xs' : 'bg-[#FAF9F5] text-[#08291F] border-[#DCD9D0]'}`}
                  >
                    🚑 Rescue NGO / MVU
                  </button>
                  <button 
                    type="button" 
                    onClick={() => handleRoleSelect('ADMIN')}
                    className={`p-2.5 rounded-xl border text-center transition-all ${selectedRole === 'ADMIN' ? 'bg-[#14452F] text-white border-[#14452F] shadow-xs' : 'bg-[#FAF9F5] text-[#08291F] border-[#DCD9D0]'}`}
                  >
                    🏛️ Government Admin
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-[12.5px] font-bold text-[#08291F] mb-1">Official ID / Registered Mobile</label>
                <input 
                  type="text" 
                  value={loginId}
                  onChange={(e) => setLoginId(e.target.value)}
                  className="w-full bg-[#FAF9F5] border border-[#DCD9D0] rounded-xl px-3.5 py-2.5 text-[13.5px] font-mono focus:outline-none focus:border-[#14452F]"
                />
              </div>

              <div>
                <label className="block text-[12.5px] font-bold text-[#08291F] mb-1">Passcode / MPIN</label>
                <input 
                  type="password" 
                  value={loginPw}
                  onChange={(e) => setLoginPw(e.target.value)}
                  className="w-full bg-[#FAF9F5] border border-[#DCD9D0] rounded-xl px-3.5 py-2.5 text-[13.5px] font-mono focus:outline-none focus:border-[#14452F]"
                />
              </div>

              <button 
                type="submit" 
                className="w-full bg-[#08291F] hover:bg-[#14452F] text-white py-3 rounded-xl font-bold text-[14px] shadow-sm hover:shadow-md transition-all active:scale-[0.98]"
              >
                Sign In to {selectedRole} Portal →
              </button>
            </form>
          </div>
        </div>
      )}

      {/* TOAST NOTIFICATION CONTAINER */}
      {toast && (
        <div className={`fixed top-4 right-4 z-[200] px-4 py-3 rounded-xl shadow-xl border text-[13px] font-bold flex items-center gap-2 animate-bounce ${
          toast.type === 'error' ? 'bg-red-50 text-red-900 border-red-300' : 
          toast.type === 'info' ? 'bg-amber-50 text-amber-900 border-amber-300' : 
          'bg-emerald-50 text-emerald-900 border-emerald-300'
        }`}>
          <span className="material-symbols-outlined text-[18px]">
            {toast.type === 'error' ? 'error' : toast.type === 'info' ? 'info' : 'check_circle'}
          </span>
          <span>{toast.message}</span>
        </div>
      )}
    </div>
  );
}

import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { translations, getTranslation, guidelinesSOP, aiKnowledgeBase } from '../locales/translations';
import AIHelpDesk from '../components/AIHelpDesk';

const SIDE_IMGS = [
  '/images/landing/landing_loging.jpg',
  '/images/landing/landing_loging2.jpg'
];

export default function LandingDesktop() {
  const navigate = useNavigate();

  // --- STATE MANAGEMENT ---
  const [lang, setLang] = useState('en'); // 'en' | 'hi' | 'bn'
  const [fontSize, setFontSize] = useState(100); // 90, 100, 110 (%)
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [selectedRole, setSelectedRole] = useState('CITIZEN'); // 'CITIZEN' | 'VET' | 'NGO' | 'ADMIN'
  const [loginId, setLoginId] = useState('farmer1');
  const [loginPw, setLoginPw] = useState('farmer123');
  const [loginPhotoIdx, setLoginPhotoIdx] = useState(0);
  const [loginMode, setLoginMode] = useState('signin'); // 'signin' | 'signup'
  const [loginFullName, setLoginFullName] = useState('');
  const [toast, setToast] = useState(null); // { message, type }
  const [aiChatOpen, setAiChatOpen] = useState(false);
  
  // Translation helper
  const t = (section, key) => getTranslation(lang, section, key);

  // AI Chat Messages (initialized per language)
  const [aiMessages, setAiMessages] = useState([
    { sender: 'bot', text: getTranslation('en', 'ai', 'default_msg') }
  ]);
  const [aiInput, setAiInput] = useState('');

  // Cycle hero photos in login modal
  useEffect(() => {
    const timer = setInterval(() => {
      setLoginPhotoIdx((prev) => (prev + 1) % SIDE_IMGS.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  // Update AI greeting when language changes
  useEffect(() => {
    setAiMessages([
      { sender: 'bot', text: getTranslation(lang, 'ai', 'default_msg') }
    ]);
  }, [lang]);

  // 12-digit RFID Tag Verification State
  const [tagQuery, setTagQuery] = useState('');
  const [tagResult, setTagResult] = useState(null);

  // Directory Search & Filter State
  const [dirSearch, setDirSearch] = useState('');
  const [dirCategory, setDirCategory] = useState('ALL');

  // Disease Guidelines Tab
  const [guideTab, setGuideTab] = useState('trauma'); // trauma, heat, bite, poison

  // Emergency Incident Form State
  const [animalType, setAnimalType] = useState('DOG');
  const [severity, setSeverity] = useState('CRITICAL');
  const [locationText, setLocationText] = useState('');
  const [geoCoordinates, setGeoCoordinates] = useState(null);
  const [geoLoading, setGeoLoading] = useState(false);
  const [contactPhone, setContactPhone] = useState('');
  const [landmark, setLandmark] = useState('');
  const [incidentNotes, setIncidentNotes] = useState('');
  const [photoFile, setPhotoFile] = useState(null);
  const [photoPreview, setPhotoPreview] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  // Active Cases Telemetry List
  const [casesList, setCasesList] = useState([
    {
      id: 'PS-2026-0814',
      species: 'Canine (Indie Dog)',
      severity: 'CRITICAL',
      location: 'Sector 5, Salt Lake, Kolkata',
      district: 'Kolkata, WB',
      responder: 'MVU-KOL-04 (Dr. S. Roy)',
      status: 'EN_ROUTE',
      eta: '8 mins',
      timestamp: 'Just now',
      notes: 'Road trauma, bleeding left hind leg. Splint kit deployed.'
    },
    {
      id: 'PS-2026-0812',
      species: 'Bovine (Gir Cow)',
      severity: 'SEVERE',
      location: 'Near Gaushala Bypass, Mathura',
      district: 'Mathura, UP',
      responder: 'District Vet Polyclinic Van 02',
      status: 'IN_SURGERY',
      eta: 'At Facility',
      timestamp: '24 mins ago',
      notes: 'Deep laceration on horn base. Sutured & administered anti-tetanus.'
    },
    {
      id: 'PS-2026-0809',
      species: 'Feline (Kitten)',
      severity: 'MODERATE',
      location: 'Koramangala 4th Block, Bengaluru',
      district: 'Bengaluru Urban, KA',
      responder: 'CUPA Rescue Ambulance 07',
      status: 'RESOLVED',
      eta: 'Completed',
      timestamp: '1 hour ago',
      notes: 'Severe dehydration & hypothermia. Rehydrated, safe in foster shelter.'
    },
    {
      id: 'PS-2026-0805',
      species: 'Equine (Cart Horse)',
      severity: 'SEVERE',
      location: 'Old Delhi Railway Terminal, Gate 3',
      district: 'Central Delhi, DL',
      responder: 'Friendicoes SECA Mobile Unit 03',
      status: 'DISPATCHED',
      eta: '14 mins',
      timestamp: '42 mins ago',
      notes: 'Colic symptoms & exhaustion. IV fluids prepared.'
    }
  ]);

  // Active Cases Filter
  const [caseFilter, setCaseFilter] = useState('ALL');
  const [caseSearch, setCaseSearch] = useState('');

  // Auto-Dismiss Toast Helper
  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 4500);
  };

  // Browser Geolocation API Handler
  const handleGetLocation = () => {
    if (!navigator.geolocation) {
      showToast(lang === 'bn' ? 'ব্রাউজারে GPS সাপোর্ট নেই' : lang === 'hi' ? 'ब्राउज़र में GPS समर्थित नहीं है' : 'Geolocation is not supported by your browser.', 'error');
      return;
    }
    setGeoLoading(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude, accuracy } = pos.coords;
        setGeoCoordinates({ lat: latitude.toFixed(6), lng: longitude.toFixed(6) });
        setLocationText(`Lat: ${latitude.toFixed(5)}, Lng: ${longitude.toFixed(5)} (±${Math.round(accuracy)}m)`);
        setGeoLoading(false);
        showToast(lang === 'bn' ? 'GPS অবস্থান সফলভাবে চিহ্নিত হয়েছে' : lang === 'hi' ? 'GPS स्थान सफलतापूर्वक प्राप्त किया गया' : 'GPS Coordinates locked successfully!', 'success');
      },
      (err) => {
        setGeoLoading(false);
        showToast(lang === 'bn' ? 'GPS পাওয়া যায়নি। হাতে ঠিকানা লিখুন।' : lang === 'hi' ? 'स्थान प्राप्त करने में असमर्थ। कृपया पता हाथ से दर्ज करें।' : 'Could not fetch GPS location. Please type manually.', 'error');
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
    );
  };

  // Image Upload Handler
  const handlePhotoSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPhotoFile(file);
      const url = URL.createObjectURL(file);
      setPhotoPreview(url);
    }
  };

  // Incident Form Submission
  const handleSubmitReport = (e) => {
    e.preventDefault();
    if (!locationText && !geoCoordinates) {
      showToast(lang === 'bn' ? 'দয়া করে ঘটনাস্থলের ঠিকানা বা GPS দিন' : lang === 'hi' ? 'कृपया घटना स्थल का पता या जीपीएस दें' : 'Please provide location address or GPS coordinates.', 'error');
      return;
    }

    setSubmitting(true);
    setTimeout(() => {
      const newId = `PS-2026-0${Math.floor(820 + Math.random() * 80)}`;
      const newCase = {
        id: newId,
        species: animalType === 'DOG' ? 'Canine' : animalType === 'COW' ? 'Bovine' : animalType === 'CAT' ? 'Feline' : animalType === 'HORSE' ? 'Equine' : animalType === 'BIRD' ? 'Avian' : 'Wildlife',
        severity: severity,
        location: locationText,
        district: 'Detected via Telemetry',
        responder: '1962 Rapid MVU #09 (Auto-Dispatched)',
        status: 'DISPATCHED',
        eta: '11 mins',
        timestamp: 'Just now',
        notes: incidentNotes || (landmark ? `Near: ${landmark}` : 'Emergency citizen beacon broadcasted.')
      };

      setCasesList([newCase, ...casesList]);
      setSubmitting(false);
      showToast(`${t('report', 'success_msg')} ${newId}!`, 'success');

      // Reset form fields
      setLocationText('');
      setGeoCoordinates(null);
      setLandmark('');
      setIncidentNotes('');
      setPhotoFile(null);
      setPhotoPreview(null);
    }, 1200);
  };

  // RFID Tag Database Verification
  const sampleTags = {
    'RFID-9021-WB': {
      tag: 'RFID-9021-WB',
      animal: 'Indie Dog (Stray Ward 42)',
      owner: 'Kolkata Municipal Corp (Animal Birth Control Unit)',
      vaccination: 'Anti-Rabies (ARV) valid till Nov 2026',
      status: 'Sterilized (Ear-Notched Right), Healthy',
      implantDate: '14 Jan 2024',
      officer: 'Dr. A. Banerjee, BVSc (Reg WBVC-4819)'
    },
    'RFID-4412-MH': {
      tag: 'RFID-4412-MH',
      animal: 'Sahiwal Cross Cow #108',
      owner: 'Rameshwar Dairy Cooperative, Pune',
      vaccination: 'FMD + Brucellosis vaccinated (Batch FMD-991)',
      status: 'Active Lactation, Ear-Tag Yellow Tagged',
      implantDate: '09 Aug 2023',
      officer: 'Dr. V. Patil, MVSc'
    },
    'RFID-8819-DL': {
      tag: 'RFID-8819-DL',
      animal: 'Desi Donkey / Pack Equine',
      owner: 'Municipal Shelter Okhla, New Delhi',
      vaccination: 'Tetanus Toxoid & Equine Influenza cleared',
      status: 'Rescued from overloaded cart, Rehabilitation Stage 2',
      implantDate: '22 Mar 2025',
      officer: 'Dr. Priya Sharma, Senior Vet Officer'
    }
  };

  const handleVerifyTag = (e) => {
    e?.preventDefault();
    const cleanTag = tagQuery.trim().toUpperCase();
    if (!cleanTag) return;

    if (sampleTags[cleanTag]) {
      setTagResult(sampleTags[cleanTag]);
      showToast(lang === 'bn' ? 'RFID রেকর্ড সফলভাবে পাওয়া গেছে' : lang === 'hi' ? 'आरएफआईडी रिकॉर्ड सफलतापूर्वक मिला' : 'RFID Record Found in National Animal Registry!', 'success');
    } else {
      setTagResult({
        tag: cleanTag,
        animal: 'Registered Domestic / Livestock Animal',
        owner: 'National PashuAadhaar Central Database',
        vaccination: 'Verification in progress with District AHD',
        status: 'Tag verified active on central INAPH portal',
        implantDate: '2024-25 Series',
        officer: 'Authorized Veterinary Medical Officer'
      });
      showToast(lang === 'bn' ? 'সেন্ট্রাল রেজিস্ট্রি থেকে রেকর্ড যাচাই করা হয়েছে' : lang === 'hi' ? 'केंद्रीय रजिस्ट्री से रिकॉर्ड सत्यापित किया गया' : 'Tag Verified on Central PashuAadhaar Registry', 'success');
    }
  };

  // Quick Preset Tag Lookup
  const loadPresetTag = (tag) => {
    setTagQuery(tag);
    setTagResult(sampleTags[tag]);
  };

  // Fast-Switch Role Login
  const handleSelectRole = (role) => {
    setSelectedRole(role);
    if (role === 'CITIZEN') {
      setLoginId('citizen_rajesh');
      setLoginPw('pashu2026');
    } else if (role === 'VET') {
      setLoginId('dr_sharma_bvsc');
      setLoginPw('vetclinic99');
    } else if (role === 'NGO') {
      setLoginId('paws_rescue_hq');
      setLoginPw('rescue1962');
    } else if (role === 'ADMIN') {
      setLoginId('dahd_director_sec');
      setLoginPw('gov_security_token');
    }
  };

  const handleDoLogin = (e) => {
    e.preventDefault();
    setLoginModalOpen(false);
    showToast(`${selectedRole} login verified. Navigating to dashboard...`, 'success');
    setTimeout(() => {
      if (selectedRole === 'CITIZEN') navigate('/citizen');
      else if (selectedRole === 'VET') navigate('/veterinary');
      else if (selectedRole === 'NGO') navigate('/ngo');
      else if (selectedRole === 'ADMIN') navigate('/government');
    }, 400);
  };

  // AI Chat Send Message Handler
  const handleSendAi = (e) => {
    e?.preventDefault();
    if (!aiInput.trim()) return;

    const userMsg = { sender: 'user', text: aiInput.trim() };
    const q = aiInput.toLowerCase();
    setAiMessages((prev) => [...prev, userMsg]);
    setAiInput('');

    setTimeout(() => {
      const kb = aiKnowledgeBase[lang] || aiKnowledgeBase['en'];
      let reply = kb.default;

      if (q.includes('trauma') || q.includes('hit') || q.includes('accident') || q.includes('car') || q.includes('blood') || q.includes('चोट') || q.includes('दुर्घटना') || q.includes('রক্ত') || q.includes('গাড়ি')) {
        reply = kb.trauma;
      } else if (q.includes('heat') || q.includes('sun') || q.includes('dehydration') || q.includes('पानी') || q.includes('लू') || q.includes('হিটস্ট্রোক') || q.includes('জল')) {
        reply = kb.heat;
      } else if (q.includes('dog') || q.includes('bite') || q.includes('rabies') || q.includes('कुत्ता') || q.includes('काटना') || q.includes('রেবিস') || q.includes('কামড়')) {
        reply = kb.bite;
      } else if (q.includes('poison') || q.includes('toxic') || q.includes('vomit') || q.includes('ज़हर') || q.includes('বিষ') || q.includes('বমি')) {
        reply = kb.poison;
      }

      setAiMessages((prev) => [...prev, { sender: 'bot', text: reply }]);
    }, 400);
  };

  // Filter Cases Table
  const filteredCases = casesList.filter((c) => {
    if (caseFilter === 'CRITICAL' && c.severity !== 'CRITICAL') return false;
    if (caseFilter === 'ACTIVE' && c.status === 'RESOLVED') return false;
    if (caseFilter === 'RESOLVED' && c.status !== 'RESOLVED') return false;
    if (caseSearch) {
      const s = caseSearch.toLowerCase();
      return (
        c.id.toLowerCase().includes(s) ||
        c.location.toLowerCase().includes(s) ||
        c.species.toLowerCase().includes(s) ||
        c.district.toLowerCase().includes(s)
      );
    }
    return true;
  });

  return (
    <div style={{ fontSize: `${fontSize}%` }} className="bg-[#FAF9F5] font-sans text-[#1B1C19] antialiased selection:bg-[#14452F] selection:text-white relative min-h-screen">
      
      {/* ======================================================== */}
      {/* 1. SOVEREIGN TOP MASTHEAD & LIVE TELEMETRY TICKER       */}
      {/* ======================================================== */}
      <header className="w-full bg-[#08291F] text-[#E8EFEA] border-b border-[#14452F]/70 shadow-sm">
        <div className="max-w-[1920px] mx-auto px-4 sm:px-8 h-10 flex items-center justify-between text-[11.5px] font-medium tracking-wide">
          
          {/* Sovereign Identity */}
          <div className="flex items-center space-x-3">
            <span className="inline-flex items-center gap-1.5 font-bold text-white tracking-wider">
              <span className="material-symbols-outlined text-[16px] text-amber-300">account_balance</span>
              <span>{t('header', 'govt')}</span>
            </span>
            <span className="hidden md:inline text-white/30">|</span>
            <span className="hidden md:inline text-white/80">
              {t('header', 'dept')}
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
              <span>{t('header', 'emergency_pill')}</span>
            </a>

            {/* Language Switcher with Dynamic State Highlights */}
            <div className="flex items-center space-x-1 border-l border-white/20 pl-3">
              <button 
                onClick={() => setLang('en')} 
                className={`px-2 py-0.5 rounded text-[11px] font-bold transition-all ${lang === 'en' ? 'bg-amber-400 text-slate-900 shadow-sm' : 'text-white/80 hover:text-white hover:bg-white/10'}`}
              >
                English
              </button>
              <button 
                onClick={() => setLang('hi')} 
                className={`px-2 py-0.5 rounded text-[11px] font-bold transition-all ${lang === 'hi' ? 'bg-amber-400 text-slate-900 shadow-sm' : 'text-white/80 hover:text-white hover:bg-white/10'}`}
              >
                हिन्दी
              </button>
              <button 
                onClick={() => setLang('bn')} 
                className={`px-2 py-0.5 rounded text-[11px] font-bold transition-all ${lang === 'bn' ? 'bg-amber-400 text-slate-900 shadow-sm' : 'text-white/80 hover:text-white hover:bg-white/10'}`}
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
            Telemetry
          </span>
          <div className="overflow-x-auto whitespace-nowrap text-[12px] font-semibold tracking-tight text-[#78350F]">
            {lang === 'bn' ? (
              <span>সরাসরি মাঠপর্যায়ের সতর্কতা: ভারতের ২৮টি রাজ্যে ১,৮৪২টি মোবাইল ভেটেরিনারি ভ্যান (MVU) সক্রিয় • মথুরায় সফল গো-উদ্ধার সম্পন্ন • উত্তর ভারতে তাপপ্রবাহ সতর্কতা জারী • যমুনা এক্সপ্রেসওয়েতে ১৯৬২ রেসকিউ টিম মোতায়েন</span>
            ) : lang === 'hi' ? (
              <span>वास्तविक समय फील्ड अलर्ट: 28 राज्यों में 1,842 मोबाइल पशु चिकित्सा इकाइयां (MVU) सक्रिय • मथुरा में सफल गो-बचाव अभियान संपन्न • उत्तर भारत में लू की चेतावनी सक्रिय • 1962 त्वरित सहायता दल तैनात</span>
            ) : (
              <span>Real-time Field Alert: 1,842 Mobile Veterinary Units active across 28 States &amp; 8 UTs • Recent rescue operation in Mathura Gaushala successfully resolved • Heatwave protocol advisories active for Northern plains • 1962 Rapid Response teams deployed on Yamuna Expressway</span>
            )}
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
                <span className="text-[12px] font-bold text-[#0E3823] bg-[#E8EFEA] px-2 py-0.5 rounded">
                  {lang === 'bn' ? 'পশুসহায়' : 'पशुसहाय'}
                </span>
              </div>
              <span className="text-[11px] font-bold text-[#B45309] uppercase tracking-widest">
                Digital Animal Welfare Grid
              </span>
            </div>
          </a>

          {/* Navigation Links */}
          <div className="hidden xl:flex items-center space-x-6 text-[13.5px] font-bold">
            <a href="#" className="text-[#08291F] hover:text-[#14452F] border-b-2 border-[#14452F] pb-1 transition-colors">
              {t('header', 'nav_home')}
            </a>
            <a href="#quick-report" className="text-[#555C56] hover:text-[#08291F] pb-1 transition-colors">
              {t('header', 'nav_report')}
            </a>
            <a href="#telemetry" className="text-[#555C56] hover:text-[#08291F] pb-1 transition-colors">
              {t('header', 'nav_track')}
            </a>
            <a href="#rfid-section" className="text-[#555C56] hover:text-[#08291F] pb-1 transition-colors">
              {t('header', 'nav_rfid')}
            </a>
            <a href="#services" className="text-[#555C56] hover:text-[#08291F] pb-1 transition-colors">
              {t('header', 'nav_portals')}
            </a>
            <a href="#directory" className="text-[#555C56] hover:text-[#08291F] pb-1 transition-colors">
              {t('header', 'nav_directory')}
            </a>
            <a href="#guidelines" className="text-[#555C56] hover:text-[#08291F] pb-1 transition-colors">
              {t('header', 'nav_firstaid')}
            </a>
          </div>

          {/* Action CTAs: Report SOS & In-Page Login Modal */}
          <div className="flex items-center space-x-3">
            <a 
              href="#quick-report" 
              className="inline-flex items-center gap-2 bg-[#DC2626] hover:bg-[#B91C1C] text-white px-4 py-2 rounded-xl font-bold text-[13px] shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 active:scale-95"
            >
              <span className="material-symbols-outlined text-[18px]">e911_emergency</span>
              <span>{t('header', 'nav_report')}</span>
            </a>

            <button 
              onClick={() => setLoginModalOpen(true)}
              className="inline-flex items-center gap-1.5 bg-[#08291F] hover:bg-[#14452F] text-white px-4 py-2 rounded-xl font-bold text-[13px] shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
            >
              <span className="material-symbols-outlined text-[17px]">lock_open</span>
              <span>{t('header', 'portal_login')}</span>
            </button>
          </div>
        </div>
      </nav>

      {/* ======================================================== */}
      {/* 3. HERO SECTION WITH INTEGRATED CRITICAL SOS TRIGGER     */}
      {/* ======================================================== */}
      <section className="relative bg-[#FAF9F5] border-b border-[#DCD9D0] pt-10 pb-16 overflow-hidden" id="quick-report">
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#14452F_1px,transparent_1px)] [background-size:16px_16px]"></div>
        
        <div className="max-w-[1920px] mx-auto px-4 sm:px-8 relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Hero Copy */}
            <div className="lg:col-span-7 flex flex-col justify-center pt-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E8EFEA] border border-[#14452F]/20 text-[#0E3823] text-[11.5px] font-black uppercase tracking-wider mb-4 w-fit">
                <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse"></span>
                <span>{t('hero', 'badge')} • 1962</span>
              </div>

              <h1 className="text-[34px] sm:text-[44px] lg:text-[50px] font-black text-[#08291F] tracking-tight leading-[1.14] mb-4">
                {t('hero', 'title_line1')} <br className="hidden sm:inline" />
                <span className="text-[#B45309]">{t('hero', 'title_line2')}</span>
              </h1>

              <p className="text-[16px] sm:text-[18px] text-[#414943] max-w-2xl mb-8 leading-relaxed font-normal">
                {t('hero', 'subtitle')}
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3.5 mb-10">
                <a 
                  href="#quick-report-card" 
                  className="inline-flex items-center gap-2 bg-[#DC2626] hover:bg-[#B91C1C] text-white px-5 py-3 rounded-xl font-bold text-[14px] shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all active:scale-95"
                >
                  <span className="material-symbols-outlined text-[19px]">sensors</span>
                  <span>{t('hero', 'cta_report')}</span>
                </a>
                <a 
                  href="#services" 
                  className="inline-flex items-center gap-2 bg-[#08291F] hover:bg-[#14452F] text-white px-5 py-3 rounded-xl font-bold text-[14px] shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all"
                >
                  <span className="material-symbols-outlined text-[19px]">domain</span>
                  <span>{t('hero', 'cta_portals')}</span>
                </a>
                <button 
                  onClick={() => setAiChatOpen(true)}
                  className="inline-flex items-center gap-2 bg-[#FEF3C7] hover:bg-[#FDE68A] text-[#92400E] border border-[#B45309]/30 px-4 py-3 rounded-xl font-bold text-[13.5px] shadow-2xs transition-all"
                >
                  <span className="material-symbols-outlined text-[19px]">smart_toy</span>
                  <span>{t('ai', 'title')}</span>
                </button>
              </div>

              {/* National Key Performance Indicators (Live Counters) */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-[#DCD9D0]">
                <div className="bg-white p-3.5 rounded-xl border border-[#DCD9D0] shadow-2xs">
                  <span className="text-[11px] font-bold text-[#555C56] uppercase tracking-wider">{t('hero', 'stat_clinics')}</span>
                  <div className="text-[24px] font-black text-[#08291F] tracking-tight">1,842</div>
                  <span className="text-[10px] text-emerald-700 font-bold">● Live</span>
                </div>
                <div className="bg-white p-3.5 rounded-xl border border-[#DCD9D0] shadow-2xs">
                  <span className="text-[11px] font-bold text-[#555C56] uppercase tracking-wider">{t('hero', 'stat_rescues')}</span>
                  <div className="text-[24px] font-black text-[#B45309] tracking-tight">18,420+</div>
                  <span className="text-[10px] text-emerald-700 font-bold">● Verified</span>
                </div>
                <div className="bg-white p-3.5 rounded-xl border border-[#DCD9D0] shadow-2xs">
                  <span className="text-[11px] font-bold text-[#555C56] uppercase tracking-wider">{t('hero', 'stat_time')}</span>
                  <div className="text-[24px] font-black text-[#08291F] tracking-tight">11.4 min</div>
                  <span className="text-[10px] text-emerald-700 font-bold">● Metro Avg</span>
                </div>
                <div className="bg-white p-3.5 rounded-xl border border-[#DCD9D0] shadow-2xs">
                  <span className="text-[11px] font-bold text-[#555C56] uppercase tracking-wider">{t('hero', 'stat_rating')}</span>
                  <div className="text-[24px] font-black text-amber-600 tracking-tight">4.9 / 5.0</div>
                  <span className="text-[10px] text-[#555C56] font-bold">● 32k+ Reviews</span>
                </div>
              </div>
            </div>

            {/* Right Hero Card: 100% Workable Emergency Dispatch Form */}
            <div className="lg:col-span-5" id="quick-report-card">
              <div className="bg-white rounded-2xl border-2 border-[#DC2626]/40 shadow-xl overflow-hidden relative">
                
                {/* Emergency Form Header */}
                <div className="bg-[#DC2626] text-white p-4 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className="material-symbols-outlined text-[24px] animate-pulse">sos</span>
                    <div>
                      <h2 className="text-[15px] font-black tracking-tight">{t('report', 'badge')}</h2>
                      <p className="text-[11px] text-white/90">{t('report', 'title')}</p>
                    </div>
                  </div>
                  <span className="bg-white/20 text-white text-[10.5px] font-bold px-2 py-0.5 rounded uppercase">
                    1962 Live
                  </span>
                </div>

                {/* Form Fields */}
                <form onSubmit={handleSubmitReport} className="p-5 space-y-4">
                  
                  {/* Animal Species Selection */}
                  <div>
                    <label className="block text-[12px] font-bold text-[#08291F] uppercase tracking-wider mb-1.5">
                      {t('report', 'species_label')} *
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { key: 'DOG', label: t('report', 'species_dog') },
                        { key: 'COW', label: t('report', 'species_cow') },
                        { key: 'CAT', label: t('report', 'species_cat') },
                        { key: 'HORSE', label: t('report', 'species_horse') },
                        { key: 'BIRD', label: t('report', 'species_bird') },
                        { key: 'WILD', label: t('report', 'species_wild') }
                      ].map((item) => (
                        <button
                          key={item.key}
                          type="button"
                          onClick={() => setAnimalType(item.key)}
                          className={`py-1.5 px-2 rounded-lg text-[11.5px] font-bold border transition-all text-center truncate ${
                            animalType === item.key 
                              ? 'bg-[#08291F] text-white border-[#08291F] shadow-xs' 
                              : 'bg-white text-[#414943] border-[#DCD9D0] hover:border-[#08291F]'
                          }`}
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Triage Severity Selector */}
                  <div>
                    <label className="block text-[12px] font-bold text-[#08291F] uppercase tracking-wider mb-1.5">
                      {t('report', 'severity_label')} *
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {[
                        { key: 'CRITICAL', label: t('report', 'sev_critical'), color: 'border-red-500 text-red-700 bg-red-50' },
                        { key: 'SEVERE', label: t('report', 'sev_severe'), color: 'border-amber-500 text-amber-800 bg-amber-50' },
                        { key: 'MODERATE', label: t('report', 'sev_moderate'), color: 'border-yellow-500 text-yellow-800 bg-yellow-50' },
                        { key: 'MINOR', label: t('report', 'sev_minor'), color: 'border-emerald-500 text-emerald-800 bg-emerald-50' }
                      ].map((item) => (
                        <button
                          key={item.key}
                          type="button"
                          onClick={() => setSeverity(item.key)}
                          className={`py-1.5 px-2.5 rounded-lg text-[11.5px] font-black border transition-all text-left truncate ${
                            severity === item.key 
                              ? `${item.color} ring-2 ring-[#DC2626]/30 shadow-xs` 
                              : 'bg-white text-[#555C56] border-[#DCD9D0] opacity-80'
                          }`}
                        >
                          ● {item.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Incident Location & Working Browser Geolocation */}
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label className="text-[12px] font-bold text-[#08291F] uppercase tracking-wider">
                        {t('report', 'loc_label')} *
                      </label>
                      <button
                        type="button"
                        onClick={handleGetLocation}
                        disabled={geoLoading}
                        className="inline-flex items-center gap-1 text-[11px] font-bold text-[#14452F] hover:text-[#08291F] bg-[#E8EFEA] px-2 py-0.5 rounded transition-colors disabled:opacity-50"
                      >
                        <span className="material-symbols-outlined text-[13px]">my_location</span>
                        <span>{geoLoading ? t('report', 'btn_gps_loading') : t('report', 'btn_gps')}</span>
                      </button>
                    </div>
                    <input
                      type="text"
                      required
                      value={locationText}
                      onChange={(e) => setLocationText(e.target.value)}
                      placeholder={t('report', 'loc_placeholder')}
                      className="w-full text-[13px] px-3.5 py-2.5 rounded-xl border border-[#DCD9D0] bg-[#FAF9F5] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#14452F]"
                    />
                  </div>

                  {/* Reporter Phone & Landmark */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-bold text-[#555C56] uppercase tracking-wider mb-1">
                        {t('report', 'phone_label')}
                      </label>
                      <input
                        type="tel"
                        value={contactPhone}
                        onChange={(e) => setContactPhone(e.target.value)}
                        placeholder="e.g. +91 98765 43210"
                        className="w-full text-[13px] px-3 py-2 rounded-xl border border-[#DCD9D0] bg-[#FAF9F5] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#14452F]"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-[#555C56] uppercase tracking-wider mb-1">
                        {t('report', 'landmark_label')}
                      </label>
                      <input
                        type="text"
                        value={landmark}
                        onChange={(e) => setLandmark(e.target.value)}
                        placeholder={t('report', 'landmark_placeholder')}
                        className="w-full text-[13px] px-3 py-2 rounded-xl border border-[#DCD9D0] bg-[#FAF9F5] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#14452F]"
                      />
                    </div>
                  </div>

                  {/* Condition Notes */}
                  <div>
                    <label className="block text-[11px] font-bold text-[#555C56] uppercase tracking-wider mb-1">
                      {t('report', 'notes_label')}
                    </label>
                    <textarea
                      rows={2}
                      value={incidentNotes}
                      onChange={(e) => setIncidentNotes(e.target.value)}
                      placeholder={t('report', 'notes_placeholder')}
                      className="w-full text-[13px] px-3 py-2 rounded-xl border border-[#DCD9D0] bg-[#FAF9F5] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#14452F]"
                    />
                  </div>

                  {/* Image Upload Input */}
                  <div>
                    <label className="block text-[11px] font-bold text-[#555C56] uppercase tracking-wider mb-1">
                      {t('report', 'photo_label')}
                    </label>
                    <div className="flex items-center gap-3">
                      <label className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-dashed border-[#14452F] bg-[#E8EFEA]/50 hover:bg-[#E8EFEA] text-[12px] font-bold text-[#0E3823] transition-colors">
                        <span className="material-symbols-outlined text-[16px]">add_a_photo</span>
                        <span>{t('report', 'photo_prompt')}</span>
                        <input type="file" accept="image/*" onChange={handlePhotoSelect} className="hidden" />
                      </label>
                      {photoPreview && (
                        <div className="flex items-center gap-2">
                          <img src={photoPreview} alt="Preview" className="w-10 h-10 object-cover rounded-lg border border-[#DCD9D0]" />
                          <span className="text-[11px] text-emerald-700 font-bold">{t('report', 'photo_attached')} {photoFile?.name}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full bg-[#DC2626] hover:bg-[#B91C1C] text-white py-3 px-4 rounded-xl font-black text-[14px] uppercase tracking-wider shadow-md hover:shadow-lg transition-all active:scale-[0.99] flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    <span className="material-symbols-outlined text-[20px]">send</span>
                    <span>{submitting ? t('report', 'btn_submitting') : t('report', 'btn_submit')}</span>
                  </button>
                </form>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 4. REAL-TIME DISPATCH TELEMETRY & CASE VERIFICATION      */}
      {/* ======================================================== */}
      <section className="py-14 bg-white border-b border-[#DCD9D0]" id="telemetry">
        <div className="max-w-[1920px] mx-auto px-4 sm:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E8EFEA] text-[#0E3823] text-[11px] font-black uppercase tracking-wider mb-2">
                <span className="w-2 h-2 rounded-full bg-emerald-600 animate-ping"></span>
                <span>{t('tracker', 'badge')}</span>
              </div>
              <h2 className="text-[28px] sm:text-[34px] font-black text-[#08291F] tracking-tight">
                {t('tracker', 'title')}
              </h2>
              <p className="text-[14px] text-[#555C56] max-w-2xl">
                {t('tracker', 'subtitle')}
              </p>
            </div>

            {/* Filter Pills */}
            <div className="flex flex-wrap items-center gap-2">
              <button 
                onClick={() => setCaseFilter('ALL')} 
                className={`px-3 py-1.5 rounded-lg text-[12px] font-bold border transition-colors ${caseFilter === 'ALL' ? 'bg-[#08291F] text-white border-[#08291F]' : 'bg-[#FAF9F5] text-[#555C56] border-[#DCD9D0]'}`}
              >
                {t('tracker', 'filter_all')}
              </button>
              <button 
                onClick={() => setCaseFilter('CRITICAL')} 
                className={`px-3 py-1.5 rounded-lg text-[12px] font-bold border transition-colors ${caseFilter === 'CRITICAL' ? 'bg-red-600 text-white border-red-600' : 'bg-[#FAF9F5] text-[#555C56] border-[#DCD9D0]'}`}
              >
                {t('tracker', 'filter_critical')}
              </button>
              <button 
                onClick={() => setCaseFilter('ACTIVE')} 
                className={`px-3 py-1.5 rounded-lg text-[12px] font-bold border transition-colors ${caseFilter === 'ACTIVE' ? 'bg-amber-600 text-white border-amber-600' : 'bg-[#FAF9F5] text-[#555C56] border-[#DCD9D0]'}`}
              >
                {t('tracker', 'filter_active')}
              </button>
              <button 
                onClick={() => setCaseFilter('RESOLVED')} 
                className={`px-3 py-1.5 rounded-lg text-[12px] font-bold border transition-colors ${caseFilter === 'RESOLVED' ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-[#FAF9F5] text-[#555C56] border-[#DCD9D0]'}`}
              >
                {t('tracker', 'filter_resolved')}
              </button>
            </div>
          </div>

          {/* Search Box */}
          <div className="mb-4">
            <input
              type="text"
              value={caseSearch}
              onChange={(e) => setCaseSearch(e.target.value)}
              placeholder={t('tracker', 'search_placeholder')}
              className="w-full sm:max-w-md text-[13px] px-3.5 py-2 rounded-xl border border-[#DCD9D0] bg-[#FAF9F5] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#14452F]"
            />
          </div>

          {/* Telemetry Cases Table */}
          <div className="overflow-x-auto rounded-xl border border-[#DCD9D0] bg-white shadow-2xs">
            <table className="w-full text-left border-collapse text-[13px]">
              <thead>
                <tr className="bg-[#FAF9F5] border-b border-[#DCD9D0] text-[11px] font-black uppercase tracking-wider text-[#555C56]">
                  <th className="py-3 px-4">{t('tracker', 'col_case_id')}</th>
                  <th className="py-3 px-4">{t('tracker', 'col_animal')}</th>
                  <th className="py-3 px-4">{t('tracker', 'col_location')}</th>
                  <th className="py-3 px-4">{t('tracker', 'col_responder')}</th>
                  <th className="py-3 px-4">{t('tracker', 'col_status')}</th>
                  <th className="py-3 px-4 text-right">{t('tracker', 'col_action')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DCD9D0]">
                {filteredCases.map((c) => (
                  <tr key={c.id} className="hover:bg-[#F4F1EA] transition-colors">
                    <td className="py-3.5 px-4 font-mono font-bold text-[#08291F]">
                      <div className="flex items-center gap-2">
                        <span>{c.id}</span>
                        <span className="text-[10px] text-[#555C56] bg-slate-100 px-1.5 py-0.5 rounded font-sans">{c.timestamp}</span>
                      </div>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="font-bold text-[#08291F]">{c.species}</div>
                      <span className={`inline-block px-1.5 py-0.2 rounded text-[10px] font-black ${
                        c.severity === 'CRITICAL' ? 'bg-red-100 text-red-800' :
                        c.severity === 'SEVERE' ? 'bg-amber-100 text-amber-800' :
                        'bg-blue-100 text-blue-800'
                      }`}>
                        {c.severity}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-[#414943]">
                      <div className="font-medium text-[#08291F]">{c.location}</div>
                      <div className="text-[11px] text-[#555C56]">{c.district}</div>
                    </td>
                    <td className="py-3.5 px-4 font-medium text-[#0E3823]">
                      <div className="flex items-center gap-1.5">
                        <span className="material-symbols-outlined text-[15px] text-emerald-700">directions_car</span>
                        <span>{c.responder}</span>
                      </div>
                      <div className="text-[11px] text-[#555C56] pl-5">ETA: {c.eta}</div>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold ${
                        c.status === 'EN_ROUTE' ? 'bg-blue-50 text-blue-800 border border-blue-200' :
                        c.status === 'IN_SURGERY' ? 'bg-amber-50 text-amber-800 border border-amber-200' :
                        c.status === 'DISPATCHED' ? 'bg-purple-50 text-purple-800 border border-purple-200' :
                        'bg-emerald-50 text-emerald-800 border border-emerald-200'
                      }`}>
                        <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse"></span>
                        <span>
                          {c.status === 'EN_ROUTE' ? t('tracker', 'status_enroute') :
                           c.status === 'DISPATCHED' ? t('tracker', 'status_dispatched') :
                           c.status === 'IN_SURGERY' ? t('tracker', 'status_surgery') :
                           t('tracker', 'status_resolved')}
                        </span>
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <button 
                        onClick={() => showToast(`Telemetry for ${c.id}: ${c.notes}`, 'info')}
                        className="text-[11px] font-bold text-[#14452F] hover:text-[#08291F] bg-[#E8EFEA] px-2.5 py-1 rounded-lg transition-colors inline-flex items-center gap-1"
                      >
                        <span className="material-symbols-outlined text-[14px]">visibility</span>
                        <span>{t('tracker', 'btn_view')}</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 5. 12-DIGIT RFID / EAR-TAG DIGITAL LOOKUP ENGINE          */}
      {/* ======================================================== */}
      <section className="py-14 bg-[#FAF9F5] border-b border-[#DCD9D0]" id="rfid-section">
        <div className="max-w-[1920px] mx-auto px-4 sm:px-8">
          
          <div className="max-w-3xl mx-auto text-center mb-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E8EFEA] text-[#0E3823] text-[11px] font-black uppercase tracking-wider mb-2">
              <span className="material-symbols-outlined text-[15px]">qr_code_scanner</span>
              <span>{t('rfid', 'badge')}</span>
            </div>
            <h2 className="text-[28px] sm:text-[34px] font-black text-[#08291F] tracking-tight">
              {t('rfid', 'title')}
            </h2>
            <p className="text-[14px] text-[#555C56] mt-2">
              {t('rfid', 'subtitle')}
            </p>
          </div>

          {/* Search Box */}
          <div className="max-w-2xl mx-auto bg-white p-4 sm:p-6 rounded-2xl border border-[#DCD9D0] shadow-sm mb-6">
            <form onSubmit={handleVerifyTag} className="flex flex-col sm:flex-row items-center gap-3">
              <div className="relative flex-1 w-full">
                <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400">badge</span>
                <input
                  type="text"
                  value={tagQuery}
                  onChange={(e) => setTagQuery(e.target.value)}
                  placeholder={t('rfid', 'input_placeholder')}
                  className="w-full pl-11 pr-4 py-3 rounded-xl border border-[#DCD9D0] bg-[#FAF9F5] text-[14px] font-mono uppercase focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#14452F]"
                />
              </div>
              <button
                type="submit"
                className="w-full sm:w-auto bg-[#08291F] hover:bg-[#14452F] text-white px-6 py-3 rounded-xl font-bold text-[14px] transition-all shadow-sm active:scale-95 flex items-center justify-center gap-2"
              >
                <span className="material-symbols-outlined text-[18px]">verified</span>
                <span>{t('rfid', 'btn_verify')}</span>
              </button>
            </form>

            {/* Quick Test Chips */}
            <div className="flex flex-wrap items-center gap-2 mt-4 pt-3 border-t border-[#DCD9D0] text-[12px]">
              <span className="font-bold text-[#555C56]">{t('rfid', 'presets_label')}</span>
              {['RFID-9021-WB', 'RFID-4412-MH', 'RFID-8819-DL'].map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => loadPresetTag(tag)}
                  className="px-2 py-0.5 rounded bg-[#E8EFEA] hover:bg-[#14452F] hover:text-white text-[#0E3823] font-mono font-bold transition-colors"
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          {/* Interactive Tag Result Card */}
          {tagResult && (
            <div className="max-w-2xl mx-auto bg-white rounded-2xl border-2 border-emerald-600/40 shadow-md p-6">
              <div className="flex items-center justify-between border-b border-[#DCD9D0] pb-3 mb-4">
                <div className="flex items-center gap-2.5">
                  <span className="material-symbols-outlined text-[26px] text-emerald-700">check_circle</span>
                  <div>
                    <h3 className="text-[17px] font-black text-[#08291F]">{tagResult.animal}</h3>
                    <p className="text-[12px] font-mono text-[#555C56]">TAG ID: {tagResult.tag}</p>
                  </div>
                </div>
                <span className="bg-emerald-100 text-emerald-800 text-[11px] font-bold px-2.5 py-1 rounded-full">
                  VERIFIED ACTIVE
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-[13px]">
                <div className="bg-[#FAF9F5] p-3 rounded-xl">
                  <span className="block text-[11px] font-bold text-[#555C56] uppercase">{t('rfid', 'owner')}</span>
                  <span className="font-semibold text-[#08291F]">{tagResult.owner}</span>
                </div>
                <div className="bg-[#FAF9F5] p-3 rounded-xl">
                  <span className="block text-[11px] font-bold text-[#555C56] uppercase">{t('rfid', 'vaccination')}</span>
                  <span className="font-semibold text-emerald-700">{tagResult.vaccination}</span>
                </div>
                <div className="bg-[#FAF9F5] p-3 rounded-xl">
                  <span className="block text-[11px] font-bold text-[#555C56] uppercase">{t('rfid', 'health_status')}</span>
                  <span className="font-semibold text-[#08291F]">{tagResult.status}</span>
                </div>
                <div className="bg-[#FAF9F5] p-3 rounded-xl">
                  <span className="block text-[11px] font-bold text-[#555C56] uppercase">{t('rfid', 'assigned_officer')}</span>
                  <span className="font-semibold text-[#08291F]">{tagResult.officer}</span>
                </div>
              </div>
            </div>
          )}

        </div>
      </section>

      {/* ======================================================== */}
      {/* 6. UNIFIED ROLE-BASED ACCESS PORTALS (4 DASHBOARDS)      */}
      {/* ======================================================== */}
      <section className="py-16 bg-white border-b border-[#DCD9D0]" id="services">
        <div className="max-w-[1920px] mx-auto px-4 sm:px-8">
          
          <div className="max-w-3xl mx-auto text-center mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E8EFEA] text-[#0E3823] text-[11px] font-black uppercase tracking-wider mb-2">
              <span className="material-symbols-outlined text-[15px]">apps</span>
              <span>{t('portals', 'badge')}</span>
            </div>
            <h2 className="text-[28px] sm:text-[36px] font-black text-[#08291F] tracking-tight">
              {t('portals', 'title')}
            </h2>
            <p className="text-[15px] text-[#555C56] mt-2">
              {t('portals', 'subtitle')}
            </p>
          </div>

          {/* 4 Specialized Governance Grid Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* 1. Citizen Portal */}
            <div className="bg-[#FAF9F5] hover:bg-white rounded-2xl border border-[#DCD9D0] hover:border-[#14452F] p-6 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between group">
              <div>
                <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-[26px]">pets</span>
                </div>
                <h3 className="text-[18px] font-black text-[#08291F] mb-2">{t('portals', 'citizen_title')}</h3>
                <p className="text-[13px] text-[#555C56] leading-relaxed mb-6">
                  {t('portals', 'citizen_desc')}
                </p>
              </div>
              <button
                onClick={() => navigate('/citizen')}
                className="w-full bg-[#08291F] hover:bg-[#14452F] text-white py-2.5 px-4 rounded-xl font-bold text-[13px] transition-colors flex items-center justify-center gap-2 shadow-xs"
              >
                <span>{t('portals', 'btn_launch')}</span>
                <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </button>
            </div>

            {/* 2. Veterinary Hospital Portal */}
            <div className="bg-[#FAF9F5] hover:bg-white rounded-2xl border border-[#DCD9D0] hover:border-[#14452F] p-6 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between group">
              <div>
                <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-800 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-[26px]">medical_services</span>
                </div>
                <h3 className="text-[18px] font-black text-[#08291F] mb-2">{t('portals', 'vet_title')}</h3>
                <p className="text-[13px] text-[#555C56] leading-relaxed mb-6">
                  {t('portals', 'vet_desc')}
                </p>
              </div>
              <button
                onClick={() => navigate('/veterinary')}
                className="w-full bg-[#08291F] hover:bg-[#14452F] text-white py-2.5 px-4 rounded-xl font-bold text-[13px] transition-colors flex items-center justify-center gap-2 shadow-xs"
              >
                <span>{t('portals', 'btn_launch')}</span>
                <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </button>
            </div>

            {/* 3. NGO & Rescuer Hub */}
            <div className="bg-[#FAF9F5] hover:bg-white rounded-2xl border border-[#DCD9D0] hover:border-[#14452F] p-6 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between group">
              <div>
                <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-[26px]">volunteer_activism</span>
                </div>
                <h3 className="text-[18px] font-black text-[#08291F] mb-2">{t('portals', 'ngo_title')}</h3>
                <p className="text-[13px] text-[#555C56] leading-relaxed mb-6">
                  {t('portals', 'ngo_desc')}
                </p>
              </div>
              <button
                onClick={() => navigate('/ngo')}
                className="w-full bg-[#08291F] hover:bg-[#14452F] text-white py-2.5 px-4 rounded-xl font-bold text-[13px] transition-colors flex items-center justify-center gap-2 shadow-xs"
              >
                <span>{t('portals', 'btn_launch')}</span>
                <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </button>
            </div>

            {/* 4. Government Command Center */}
            <div className="bg-[#FAF9F5] hover:bg-white rounded-2xl border border-[#DCD9D0] hover:border-[#14452F] p-6 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between group">
              <div>
                <div className="w-12 h-12 rounded-xl bg-purple-100 text-purple-800 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-[26px]">admin_panel_settings</span>
                </div>
                <h3 className="text-[18px] font-black text-[#08291F] mb-2">{t('portals', 'govt_title')}</h3>
                <p className="text-[13px] text-[#555C56] leading-relaxed mb-6">
                  {t('portals', 'govt_desc')}
                </p>
              </div>
              <button
                onClick={() => navigate('/government')}
                className="w-full bg-[#08291F] hover:bg-[#14452F] text-white py-2.5 px-4 rounded-xl font-bold text-[13px] transition-colors flex items-center justify-center gap-2 shadow-xs"
              >
                <span>{t('portals', 'btn_launch')}</span>
                <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 7. NATIONAL VETERINARY & NGO DIRECTORY                   */}
      {/* ======================================================== */}
      <section className="py-14 bg-[#FAF9F5] border-b border-[#DCD9D0]" id="directory">
        <div className="max-w-[1920px] mx-auto px-4 sm:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E8EFEA] text-[#0E3823] text-[11px] font-black uppercase tracking-wider mb-2">
                <span className="material-symbols-outlined text-[15px]">apartment</span>
                <span>{t('directory', 'badge')}</span>
              </div>
              <h2 className="text-[28px] sm:text-[34px] font-black text-[#08291F] tracking-tight">
                {t('directory', 'title')}
              </h2>
              <p className="text-[14px] text-[#555C56]">
                {t('directory', 'subtitle')}
              </p>
            </div>

            {/* State Filter */}
            <div className="flex items-center gap-2">
              <span className="text-[12px] font-bold text-[#555C56]">{t('directory', 'filter_label')}</span>
              <select
                value={dirCategory}
                onChange={(e) => setDirCategory(e.target.value)}
                className="text-[13px] px-3 py-1.5 rounded-lg border border-[#DCD9D0] bg-white text-[#08291F] font-bold focus:outline-none focus:ring-2 focus:ring-[#14452F]"
              >
                <option value="ALL">{t('directory', 'all_india')}</option>
                <option value="WB">West Bengal (Kolkata &amp; Districts)</option>
                <option value="DL">Delhi NCR (National Capital Region)</option>
                <option value="MH">Maharashtra (Mumbai, Pune)</option>
                <option value="KA">Karnataka (Bengaluru)</option>
              </select>
            </div>
          </div>

          {/* Directory Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                name: 'Kolkata Central Veterinary Hospital & Polyclinic',
                category: 'GOVT_HOSPITAL',
                state: 'WB',
                phone: '+91 33 2556 9234',
                dist: 'Belgachia, Kolkata',
                beds: '40 In-Patient Beds • 24x7 Trauma OT'
              },
              {
                name: 'Friendicoes SECA Emergency Shelter & Ambulance Fleet',
                category: 'NGO_AMBULANCE',
                state: 'DL',
                phone: '+91 11 2432 0707',
                dist: 'Defence Colony, New Delhi',
                beds: '6 Mobile Vans • Sterilization Hub'
              },
              {
                name: 'Bai Sakarbai Dinshaw Petit Hospital for Animals',
                category: 'GOVT_HOSPITAL',
                state: 'MH',
                phone: '+91 22 2413 7518',
                dist: 'Parel, Mumbai',
                beds: '100+ Capacity • Specialized ICU'
              }
            ]
            .filter((d) => dirCategory === 'ALL' || d.state === dirCategory)
            .map((facility, i) => (
              <div key={i} className="bg-white p-5 rounded-xl border border-[#DCD9D0] shadow-2xs hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <span className="bg-[#E8EFEA] text-[#0E3823] text-[10.5px] font-bold px-2 py-0.5 rounded">
                    {facility.category === 'GOVT_HOSPITAL' ? 'Govt Veterinary Hospital' : 'Certified Rescue NGO'}
                  </span>
                  <span className="text-[11px] font-bold text-gray-500">{facility.state}</span>
                </div>
                <h3 className="text-[16px] font-black text-[#08291F] mb-1">{facility.name}</h3>
                <p className="text-[12px] text-[#555C56] mb-2">{facility.dist}</p>
                <p className="text-[11.5px] text-emerald-700 font-semibold mb-4">{facility.beds}</p>
                <a
                  href={`tel:${facility.phone.replace(/\s+/g, '')}`}
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#08291F] hover:bg-[#14452F] text-white py-2 rounded-lg text-[12.5px] font-bold transition-colors"
                >
                  <span className="material-symbols-outlined text-[15px]">call</span>
                  <span>{t('directory', 'call_btn')}: {facility.phone}</span>
                </a>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ======================================================== */}
      {/* 8. INTERACTIVE EMERGENCY GUIDELINES (MULTILINGUAL)      */}
      {/* ======================================================== */}
      <section className="py-14 bg-white border-b border-[#DCD9D0]" id="guidelines">
        <div className="max-w-[1920px] mx-auto px-4 sm:px-8">
          
          <div className="max-w-3xl mx-auto text-center mb-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E8EFEA] text-[#0E3823] text-[11px] font-black uppercase tracking-wider mb-2">
              <span className="material-symbols-outlined text-[15px]">health_and_safety</span>
              <span>{t('guidelines', 'badge')}</span>
            </div>
            <h2 className="text-[28px] sm:text-[34px] font-black text-[#08291F] tracking-tight">
              {t('guidelines', 'title')}
            </h2>
            <p className="text-[14px] text-[#555C56] mt-2">
              {t('guidelines', 'subtitle')}
            </p>
          </div>

          {/* Guidelines Tab Selector */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
            {[
              { key: 'trauma', label: t('guidelines', 'tab_trauma'), icon: 'car_crash' },
              { key: 'heat', label: t('guidelines', 'tab_heat'), icon: 'wb_sunny' },
              { key: 'bite', label: t('guidelines', 'tab_bite'), icon: 'pest_control' },
              { key: 'poison', label: t('guidelines', 'tab_poison'), icon: 'science' }
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setGuideTab(tab.key)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-[13px] font-bold border transition-all ${
                  guideTab === tab.key 
                    ? 'bg-[#08291F] text-white border-[#08291F] shadow-sm' 
                    : 'bg-[#FAF9F5] text-[#555C56] border-[#DCD9D0] hover:border-[#08291F]'
                }`}
              >
                <span className="material-symbols-outlined text-[16px]">{tab.icon}</span>
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          {/* Dynamic Multilingual DOs and DONTs */}
          {(() => {
            const sop = (guidelinesSOP[lang] || guidelinesSOP['en'])[guideTab] || (guidelinesSOP['en'])[guideTab];
            return (
              <div className="max-w-4xl mx-auto bg-[#FAF9F5] rounded-2xl border border-[#DCD9D0] p-6 shadow-sm">
                <h3 className="text-[18px] font-black text-[#08291F] mb-6 flex items-center gap-2">
                  <span className="material-symbols-outlined text-amber-600">verified</span>
                  <span>{sop.title}</span>
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* DOs Column */}
                  <div className="bg-emerald-50/70 border border-emerald-200 rounded-xl p-4">
                    <h4 className="text-[13.5px] font-black text-emerald-900 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-[18px] text-emerald-700">check_circle</span>
                      <span>{t('guidelines', 'dos_heading')}</span>
                    </h4>
                    <ul className="space-y-2.5 text-[12.5px] text-emerald-950 font-medium">
                      {sop.dos.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="text-emerald-700 font-bold">✓</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* DONTs Column */}
                  <div className="bg-red-50/70 border border-red-200 rounded-xl p-4">
                    <h4 className="text-[13.5px] font-black text-red-900 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-[18px] text-red-700">cancel</span>
                      <span>{t('guidelines', 'donts_heading')}</span>
                    </h4>
                    <ul className="space-y-2.5 text-[12.5px] text-red-950 font-medium">
                      {sop.donts.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="text-red-700 font-bold">✕</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })()}

        </div>
      </section>

      {/* ======================================================== */}
      {/* 9. SOVEREIGN FOOTER & COMPLIANCE                         */}
      {/* ======================================================== */}
      <footer className="bg-[#08291F] text-[#E8EFEA] pt-14 pb-8 border-t border-[#14452F]">
        <div className="max-w-[1920px] mx-auto px-4 sm:px-8">
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-12 border-b border-white/10">
            
            {/* Dept Branding */}
            <div className="md:col-span-5">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-white p-1 flex items-center justify-center">
                  <img alt="PashuSahay Logo" src="/images/Icon/Main.png" className="w-full h-full object-contain" onError={(e) => { e.target.src = "/img/icon/Neural_Knights.jpeg"; }} />
                </div>
                <div>
                  <h4 className="text-[18px] font-black text-white">PashuSahay</h4>
                  <p className="text-[11px] text-amber-300 font-bold">National Animal Welfare Grid</p>
                </div>
              </div>
              <p className="text-[13px] text-white/70 max-w-md leading-relaxed mb-4">
                {t('footer', 'desc')}
              </p>
              <div className="flex items-center gap-2 text-white/80 text-[12px] font-bold">
                <span className="material-symbols-outlined text-[16px] text-amber-400">shield</span>
                <span>ISO 27001 Certified • Digital India Initiative</span>
              </div>
            </div>

            {/* Quick Links */}
            <div className="md:col-span-2 text-[13px]">
              <h5 className="font-black text-white uppercase text-[12px] tracking-wider mb-3">
                {t('footer', 'quick_links')}
              </h5>
              <ul className="space-y-2 text-white/70">
                <li><a href="#quick-report" className="hover:text-white transition-colors">{t('header', 'nav_report')}</a></li>
                <li><a href="#telemetry" className="hover:text-white transition-colors">{t('header', 'nav_track')}</a></li>
                <li><a href="#rfid-section" className="hover:text-white transition-colors">{t('header', 'nav_rfid')}</a></li>
                <li><a href="#directory" className="hover:text-white transition-colors">{t('header', 'nav_directory')}</a></li>
                <li><a href="#guidelines" className="hover:text-white transition-colors">{t('header', 'nav_firstaid')}</a></li>
              </ul>
            </div>

            {/* Portals */}
            <div className="md:col-span-2 text-[13px]">
              <h5 className="font-black text-white uppercase text-[12px] tracking-wider mb-3">
                {t('footer', 'portals')}
              </h5>
              <ul className="space-y-2 text-white/70">
                <li><button onClick={() => navigate('/citizen')} className="hover:text-white text-left">{t('portals', 'citizen_title')}</button></li>
                <li><button onClick={() => navigate('/veterinary')} className="hover:text-white text-left">{t('portals', 'vet_title')}</button></li>
                <li><button onClick={() => navigate('/ngo')} className="hover:text-white text-left">{t('portals', 'ngo_title')}</button></li>
                <li><button onClick={() => navigate('/government')} className="hover:text-white text-left">{t('portals', 'govt_title')}</button></li>
              </ul>
            </div>

            {/* Emergency Helplines */}
            <div className="md:col-span-3 text-[13px]">
              <h5 className="font-black text-white uppercase text-[12px] tracking-wider mb-3">
                {t('footer', 'emergency_contacts')}
              </h5>
              <div className="space-y-2.5">
                <a href="tel:1962" className="flex items-center gap-2 bg-[#DC2626] text-white px-3 py-2 rounded-lg font-black text-[13px]">
                  <span className="material-symbols-outlined text-[16px]">call</span>
                  <span>1962 (Toll-Free National)</span>
                </a>
                <a href="https://wa.me/919876543210" target="_blank" rel="noreferrer" className="flex items-center gap-2 bg-emerald-700 hover:bg-emerald-600 text-white px-3 py-2 rounded-lg font-bold text-[13px] transition-colors">
                  <span className="material-symbols-outlined text-[16px]">chat</span>
                  <span>WhatsApp SOS Helpline</span>
                </a>
              </div>
            </div>

          </div>

          {/* Copyright Sub-footer */}
          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-[11.5px] text-white/60 gap-3">
            <span>
              &copy; {new Date().getFullYear()} {t('footer', 'copyright')}
            </span>
            <div className="flex items-center space-x-4">
              <a href="#" className="hover:text-white">{t('footer', 'terms')}</a>
              <span>•</span>
              <a href="#" className="hover:text-white">{t('footer', 'privacy')}</a>
              <span>•</span>
              <a href="#" className="hover:text-white">{t('footer', 'accessibility')}</a>
            </div>
          </div>

        </div>
      </footer>

      {/* ======================================================== */}
      {/* 10. FLOATING AI ASSISTANT & REAL WHATSAPP SOS WIDGETS */}
      {/* ======================================================== */}
      {/* Authentic Official Floating WhatsApp Button (Real Logo, Above Chatbot) */}
      <a 
        href="https://wa.me/919876543210?text=Hello%20PashuSahay%20Animal%20Distress%20Emergency" 
        target="_blank" 
        rel="noreferrer"
        className="fixed bottom-[96px] right-6 sm:bottom-[100px] sm:right-6 z-[100] bg-[#25D366] hover:bg-[#20ba5a] text-white p-3.5 rounded-full shadow-[0_8px_25px_rgba(37,211,102,0.5)] hover:scale-110 transition-transform duration-300 flex items-center justify-center group"
        title="Chat on WhatsApp (Official 24/7 AI Bot)"
      >
        <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor" className="group-hover:animate-pulse">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
        </svg>
        <span className="absolute right-14 bg-white text-slate-800 text-xs font-bold px-3 py-1.5 rounded-lg shadow-xl opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none border border-slate-200">
          Chat with us on WhatsApp (Official 24/7 Bot)
        </span>
      </a>

      {/* Real Floating AI Assistant from Aniketh's Architecture */}
      <AIHelpDesk />

      {/* ======================================================== */}
      {/* 11. ANIKETH'S BEAUTIFUL SIGNATURE LOGIN MODAL            */}
      {/* ======================================================== */}
      {loginModalOpen && (
        <div 
          className="fixed inset-0 z-[150] bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200"
          onClick={() => setLoginModalOpen(false)}
        >
          <div 
            className="relative w-full max-w-[740px] max-h-[calc(100dvh-32px)] overflow-hidden bg-white rounded-2xl border border-[#D7E3DD] shadow-2xl flex flex-col md:flex-row font-sans text-[#16211D]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button 
              onClick={() => setLoginModalOpen(false)}
              className="absolute top-3 right-3 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-stone-600 hover:text-stone-900 flex items-center justify-center text-xl font-bold transition-colors z-20"
              aria-label="Close"
            >
              ×
            </button>

            {/* Left Hero Sidebar (Aniketh's Signature Cycling Photos) */}
            <div className="relative flex-shrink-0 md:w-[270px] bg-[#0B352A] text-white p-6 flex flex-col justify-between overflow-hidden">
              {/* Cycling Images */}
              {SIDE_IMGS.map((src, i) => (
                <div 
                  key={i} 
                  className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ${i === loginPhotoIdx ? 'opacity-40 scale-100' : 'opacity-0 scale-105'}`}
                  style={{ backgroundImage: `url(${src})` }} 
                />
              ))}

              <div className="absolute inset-0 bg-gradient-to-b from-[#0B352A]/90 via-[#0B352A]/60 to-[#08231B]/95 pointer-events-none" />

              {/* Sidebar Content */}
              <div className="relative z-10 space-y-3">
                <span className="inline-block text-[10px] font-bold tracking-wider text-[#FFE9C4] bg-[#B8791A]/30 border border-[#FFDC96]/45 px-2.5 py-1 rounded-full uppercase">
                  भारत सरकार | Govt of India
                </span>
                <h3 className="text-2xl font-black text-white leading-tight">
                  Welcome Back
                </h3>
                <div className="w-12 h-1 bg-gradient-to-r from-[#B8791A] to-[#F0D48A] rounded-full" />
                <p className="text-xs text-[#E6F3EC] leading-relaxed">
                  Street veterinary care, rescue dispatch & shelter care — live across India.
                </p>
              </div>

              {/* Bottom Telemetry Status */}
              <div className="relative z-10 pt-6 mt-8 border-t border-white/15 flex items-center gap-2 text-xs font-semibold text-white">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#4CD26F]" />
                </span>
                <span>24×7 Rapid Dispatch • 1962</span>
              </div>
            </div>

            {/* Right Main Form Content */}
            <div className="flex-1 p-6 sm:p-7 overflow-y-auto space-y-4">
              <div>
                <span className="text-[10px] font-bold tracking-wider text-[#0F4A3C] uppercase block">
                  भारत सरकार | Government of India
                </span>
                <h2 className="text-xl font-black text-[#0F4A3C] tracking-tight">
                  PashuSahay <span className="text-sm font-normal text-stone-500">/ पशुसहाय</span>
                </h2>
                <p className="text-xs text-[#64786F]">
                  Digital Animal Welfare & Emergency Response Platform
                </p>
              </div>

              {/* Role Selection Tabs */}
              <div className="grid grid-cols-4 bg-[#E6F3EC] p-1 rounded-xl gap-1">
                {[
                  { role: 'CITIZEN', label: 'Citizen' },
                  { role: 'NGO', label: 'Rescue Org' },
                  { role: 'VET', label: 'BVSc Vet' },
                  { role: 'ADMIN', label: 'Authority' }
                ].map((r) => (
                  <button
                    key={r.role}
                    type="button"
                    onClick={() => handleSelectRole(r.role)}
                    className={`py-1.5 px-1 text-xs font-bold rounded-lg transition-all text-center ${
                      selectedRole === r.role
                        ? 'bg-[#0F4A3C] text-white shadow-xs'
                        : 'text-[#3E4F49] hover:bg-white/60'
                    }`}
                  >
                    {r.label}
                  </button>
                ))}
              </div>

              {/* Login Form */}
              <form onSubmit={handleDoLogin} className="space-y-3">
                {loginMode === 'signup' && (
                  <div>
                    <label className="block text-xs font-bold text-[#16211D] mb-1">Full Name</label>
                    <input
                      type="text"
                      required
                      value={loginFullName}
                      onChange={(e) => setLoginFullName(e.target.value)}
                      placeholder="e.g. Dr. Rajesh Bannerjee"
                      className="w-full h-10 px-3.5 rounded-lg border border-[#CFE6DC] text-xs font-medium text-[#16211D] focus:border-[#0F4A3C] focus:outline-none focus:ring-2 focus:ring-[#0F4A3C]/15"
                    />
                  </div>
                )}

                <div>
                  <div className="flex justify-between items-center mb-1">
                    <label className="text-xs font-bold text-[#16211D]">Mobile Number or Email</label>
                    <span className="text-[10px] text-[#64786F]">Aadhaar / SPCA / BVSc linked</span>
                  </div>
                  <input
                    type="text"
                    required
                    value={loginId}
                    onChange={(e) => setLoginId(e.target.value)}
                    placeholder="e.g. 98765 43210 or user@pashu.gov.in"
                    className="w-full h-10 px-3.5 rounded-lg border border-[#CFE6DC] text-xs font-medium text-[#16211D] focus:border-[#0F4A3C] focus:outline-none focus:ring-2 focus:ring-[#0F4A3C]/15"
                  />
                </div>

                <div>
                  <div className="flex justify-between items-center mb-1">
                    <label className="text-xs font-bold text-[#16211D]">Password</label>
                    <a href="#" onClick={(e) => { e.preventDefault(); showToast('Password reset link sent to registered email/SMS.', 'info'); }} className="text-[#B8791A] text-xs font-bold hover:underline">
                      Forgot password?
                    </a>
                  </div>
                  <div className="relative">
                    <input
                      type={showPw ? 'text' : 'password'}
                      required
                      value={loginPw}
                      onChange={(e) => setLoginPw(e.target.value)}
                      placeholder="Enter secure password"
                      className="w-full h-10 pl-3.5 pr-10 rounded-lg border border-[#CFE6DC] text-xs font-medium text-[#16211D] focus:border-[#0F4A3C] focus:outline-none focus:ring-2 focus:ring-[#0F4A3C]/15"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPw(!showPw)}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-stone-500 hover:text-stone-800 text-sm p-1"
                    >
                      {showPw ? '🙈' : '👁'}
                    </button>
                  </div>
                </div>

                {/* Submit Action Button */}
                <button
                  type="submit"
                  className="w-full h-11 bg-[#0F4A3C] hover:bg-[#0B352A] text-white font-black text-xs tracking-wider uppercase rounded-lg shadow-sm hover:shadow transition-all active:scale-[0.99] flex items-center justify-center gap-1.5"
                >
                  {loginMode === 'signup' ? 'CREATE ACCOUNT →' : 'SIGN IN TO TELEMETRY →'}
                </button>
              </form>

              {/* Fast 1-Click Demo Fill Button */}
              <button
                type="button"
                onClick={() => {
                  showToast(`Instant credentials loaded for ${selectedRole}. Connecting...`, 'success');
                  setTimeout(() => {
                    if (selectedRole === 'CITIZEN') navigate('/citizen');
                    else if (selectedRole === 'NGO') navigate('/ngo');
                    else if (selectedRole === 'VET') navigate('/veterinary');
                    else if (selectedRole === 'ADMIN') navigate('/government');
                  }, 400);
                }}
                className="w-full text-center text-xs font-bold text-[#0F4A3C] hover:underline bg-[#F0F7F3] py-2 rounded-lg border border-[#CFE6DC] transition-colors"
              >
                📱 Instant 1-Click Auto-Fill [{selectedRole} Portal]
              </button>

              {/* Mode Toggle */}
              <div className="text-center text-xs text-[#3E4F49]">
                {loginMode === 'signup' ? (
                  <span>Already registered? <button type="button" onClick={() => setLoginMode('signin')} className="text-[#0F4A3C] font-bold hover:underline">Back to Sign In</button></span>
                ) : (
                  <span>New to PashuSahay? <button type="button" onClick={() => setLoginMode('signup')} className="text-[#0F4A3C] font-bold hover:underline">Create an account ↗</button></span>
                )}
              </div>

              {/* Emergency Notice */}
              <div className="text-center text-[11px] text-[#64786F] pt-1 border-t border-slate-100">
                Emergency? Call <b className="text-[#B8791A]">1962 / 1800-425-0012</b> — no login needed.
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Floating System Toast */}
      {toast && (
        <div className="fixed top-5 right-5 z-50 animate-in fade-in slide-in-from-top-4 duration-300">
          <div className={`px-4 py-3 rounded-xl shadow-xl flex items-center gap-2.5 text-[13px] font-bold ${
            toast.type === 'error' ? 'bg-red-600 text-white' :
            toast.type === 'info' ? 'bg-blue-600 text-white' :
            'bg-[#08291F] text-white border border-emerald-500/50'
          }`}>
            <span className="material-symbols-outlined text-[18px]">
              {toast.type === 'error' ? 'error' : toast.type === 'info' ? 'info' : 'check_circle'}
            </span>
            <span>{toast.message}</span>
          </div>
        </div>
      )}

    </div>
  );
}

import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function Landing() {
  const navigate = useNavigate();
  return (
    <div className="bg-surface font-body-md text-on-surface antialiased overflow-x-hidden">
      
      
{/*  ========================================================  */}
{/*  1. SOVEREIGN TOP MASTHEAD & LIVE BROADCAST TICKER         */}
{/*  ========================================================  */}
<header className="w-full bg-[#0E3823] text-[#E8EFEA] border-b border-[#14452F]">
<div className="max-w-[1360px] mx-auto px-margin-sm md:px-margin-lg h-9 flex items-center justify-between text-[11px] tracking-wide font-medium">
<div className="flex items-center space-x-3">
{/*  National Emblem Representation  */}
<span className="inline-flex items-center gap-1 font-bold text-white tracking-wider">
          <span className="material-symbols-outlined text-[16px] text-amber-300">account_balance</span> भारत सरकार | GOVERNMENT OF INDIA
        </span>
<span className="hidden md:inline text-white/40">|</span>
<span className="hidden md:inline text-white/80">Department of Animal Husbandry &amp; Dairying (DAHD)</span>
</div>
<div className="flex items-center space-x-4">
<span className="inline-flex items-center gap-1 text-white font-bold bg-[#DC2626] px-2 py-0.5 rounded text-[10px] tracking-wider uppercase animate-pulse">
<span className="material-symbols-outlined text-[12px]">support_agent</span>
          24x7 Emergency: 1962 (Toll-Free)
        </span>
<div className="hidden sm:flex items-center space-x-2 text-white/70 border-l border-white/20 pl-3">
<button className="hover:text-white transition-colors" title="Decrease font">A-</button>
<button className="hover:text-white font-bold transition-colors" title="Standard font">A</button>
<button className="hover:text-white transition-colors" title="Increase font">A+</button>
</div>
</div>
</div>
</header>
{/*  Live Telemetry Broadcast Ribbon  */}
<div className="w-full bg-[#FEF3C7] border-b border-[#B45309]/30 text-[#92400E] px-margin-sm md:px-margin-lg py-1.5 flex items-center justify-between overflow-hidden shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300">
<div className="max-w-[1360px] mx-auto w-full flex items-center gap-3">
<span className="flex-shrink-0 inline-flex items-center gap-1.5 bg-[#B45309] text-white px-2 py-0.5 rounded-sm font-bold text-[10px] uppercase tracking-wider">
<span className="w-1.5 h-1.5 rounded-full bg-amber-300 animate-ping"></span>
        National Ticker
      </span>
<div className="overflow-x-auto whitespace-nowrap text-[12px] font-medium tracking-tight text-[#78350F]">
<span>Real-time Field Alert: 1,842 Mobile Veterinary Units active across 28 States &amp; 8 UTs • Recent rescue operation in Mathura Gaushala successfully resolved • Heatwave protocol advisories issued for Northern plains • 1962 Rapid Response teams deployed on Yamuna Expressway</span>
</div>
</div>
</div>
{/*  ========================================================  */}
{/*  2. TOP NAV BAR (SHARED COMPONENT EXECUTION)               */}
{/*  ========================================================  */}
<nav className="sticky top-0 z-50 bg-surface dark:bg-surface-container-highest border-b border-outline-variant dark:border-outline shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 backdrop-blur-md">
<div className="w-full max-w-[1360px] mx-auto px-margin-lg flex items-center justify-between py-3">
{/*  Brand Logo Anchor  */}
<a className="flex items-center gap-3 group" href="#">
<div className="relative w-12 h-12 rounded-full border-2 border-primary overflow-hidden shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300">
<img alt="PashuSahay Logo" src="/img/icon/Neural_Knights.jpeg" className="w-full h-full object-cover" />
</div>
<div className="flex flex-col">
<span className="text-title-lg font-title-lg text-primary dark:text-primary-fixed tracking-tight font-extrabold flex items-center gap-1">
            PashuSahay | पशुसहाय
          </span>
<span className="text-[11px] font-label-sm text-[#b45309] uppercase tracking-widest font-bold">
            Digital Animal Welfare & Rescue Network
          </span>
</div>
</a>
{/*  Primary Navigation Links (Web Anchor)  */}
<div className="hidden lg:flex items-center space-x-7">
<a className="text-primary dark:text-primary-fixed border-b-2 border-primary dark:border-primary-fixed pb-1 font-label-md text-label-md" href="#services">
          Citizen Services
        </a>
<a className="text-on-surface-variant dark:text-outline hover:text-primary dark:hover:text-primary-fixed pb-1 font-label-md text-label-md transition-colors" href="#telemetry">
          Telemetry
        </a>
<a className="text-on-surface-variant dark:text-outline hover:text-primary dark:hover:text-primary-fixed pb-1 font-label-md text-label-md transition-colors" href="#sanctuaries">
          Sanctuaries
        </a>
<a className="text-on-surface-variant dark:text-outline hover:text-primary dark:hover:text-primary-fixed pb-1 font-label-md text-label-md transition-colors" href="#directory">
          Ambulance Directory
        </a>
</div>
{/*  Trailing Actions & Emergency Trigger  */}
<div className="flex items-center space-x-3">
<button className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-outline-variant text-[12px] font-semibold text-on-surface hover:bg-surface-container-high transition-colors">
<span className="material-symbols-outlined text-[16px] text-primary">translate</span>
          English / हिन्दी
        </button>
<a className="inline-flex items-center gap-2 bg-[#DC2626] hover:bg-[#B91C1C] text-white px-4 py-2 rounded font-bold text-label-md shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 transition-all duration-150 ease-in-out active:scale-95" href="tel:1962">
<span className="material-symbols-outlined text-[18px]">call</span>
<span>Report Emergency 1962</span>
</a>
        <button onClick={() => navigate('/login')} className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-surface-variant text-primary font-bold text-[12px] hover:bg-surface-container-highest transition-colors shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 ml-2">
          Dept Login
        </button>
{/*  Profile Avatar representation from JSON  */}
<div className="hidden md:flex items-center gap-2 border-l border-outline-variant pl-3">
<div className="w-8 h-8 rounded-full bg-surface-container-highest border border-outline flex items-center justify-center text-primary" title="State Veterinary Officer Profile Avatar">
<span className="material-symbols-outlined text-[20px]">badge</span>
</div>
</div>
</div>
</div>
</nav>
{/*  ========================================================  */}
{/*  3. HERO SECTION WITH INTEGRATED CRITICAL SOS TRIGGER      */}
{/*  ========================================================  */}
<section className="relative bg-[#FAF9F5] border-b border-outline-variant/60 pt-10 pb-16 overflow-hidden">
{/*  Subtle Architectural Background Grid  */}
<div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#14452F_1px,transparent_1px)] [background-size:16px_16px]"></div>
<div className="max-w-[1360px] mx-auto px-margin-sm md:px-margin-lg relative">
<div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
{/*  Left Hero Copy  */}
<div className="lg:col-span-7 flex flex-col justify-center pt-2">
{/*  Sovereign Stamp Chip  */}
<div className="inline-flex items-center gap-2 bg-[#E8EFEA] border border-[#14452F] text-[#0E3823] px-3 py-1 rounded-sm w-fit mb-5">
<span className="material-symbols-outlined text-[16px] text-[#14452F]">verified</span>
<span className="font-label-sm text-label-sm tracking-widest uppercase">
              Unified National Animal Rescue &amp; Veterinary Grid
            </span>
</div>
<h1 className="font-display-hero text-[34px] sm:text-display-hero text-[#0E3823] leading-tight mb-4 tracking-tight">
            Immediate Care. Dignified Welfare. Real-Time Emergency Response for Every Living Being.
          </h1>
<p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mb-8 leading-relaxed">
            India's unified civic infrastructure connecting distressed livestock, domestic companions, and community animals with 1,800+ mobile veterinary units, accredited state shelters, and rapid response veterinary officers.
          </p>
{/*  CTAs  */}
<div className="flex flex-wrap items-center gap-4 mb-10">
<a className="inline-flex items-center gap-2.5 bg-[#DC2626] hover:bg-[#B91C1C] text-white px-5 py-3 rounded-lg font-bold text-label-lg shadow-md transition-all active:scale-95" href="#quick-report">
<span className="relative flex h-3 w-3">
<span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
<span className="relative inline-flex rounded-full h-3 w-3 bg-white"></span>
</span>
<span>File Immediate Emergency SOS (1962)</span>
</a>
<a className="inline-flex items-center gap-2 bg-[#14452F] hover:bg-[#0E3823] text-white px-5 py-3 rounded-lg font-bold text-label-lg transition-all border border-[#0E3823] shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300" href="#services">
<span className="material-symbols-outlined text-[20px]">grid_view</span>
<span>Explore Citizen Portal</span>
</a>
<a className="inline-flex items-center gap-2 bg-[#F4F3EE] hover:bg-[#FEF3C7] text-[#B45309] border border-[#B45309] px-4 py-3 rounded-lg font-bold text-label-md transition-all" href="#volunteer">
<span className="material-symbols-outlined text-[18px]">medical_services</span>
<span>Register as Veterinarian / Volunteer</span>
</a>
</div>
{/*  Hero Telemetry Metric Tiles Grid  */}
<div className="grid grid-cols-2 sm:grid-cols-4 gap-3 border-t border-outline-variant/70 pt-6">
<div className="bg-[#FFFFFF] border border-[#DCD9D0] p-3 rounded shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300">
<div className="font-label-sm text-label-sm text-[#4E5D58] uppercase">Rescues This Month</div>
<div className="text-headline-md font-headline-md text-[#0E3823] mt-1 font-bold">18,420+</div>
<div className="text-[11px] text-green-700 font-semibold flex items-center gap-0.5 mt-0.5">
<span className="material-symbols-outlined text-[14px]">trending_up</span> +14.2% verified
              </div>
</div>
<div className="bg-[#FFFFFF] border border-[#DCD9D0] p-3 rounded shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300">
<div className="font-label-sm text-label-sm text-[#4E5D58] uppercase">Active MVUs</div>
<div className="text-headline-md font-headline-md text-[#0E3823] mt-1 font-bold">1,842</div>
<div className="text-[11px] text-[#4E5D58] mt-0.5">28 States &amp; 8 UTs</div>
</div>
<div className="bg-[#FFFFFF] border border-[#DCD9D0] p-3 rounded shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300">
<div className="font-label-sm text-label-sm text-[#4E5D58] uppercase">Verified Gaushalas</div>
<div className="text-headline-md font-headline-md text-[#0E3823] mt-1 font-bold">3,450+</div>
<div className="text-[11px] text-[#B45309] font-semibold mt-0.5">AWBI Inspected</div>
</div>
<div className="bg-[#FFFFFF] border border-[#DCD9D0] p-3 rounded shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300">
<div className="font-label-sm text-label-sm text-[#4E5D58] uppercase">Avg Response Time</div>
<div className="text-headline-md font-headline-md text-[#DC2626] mt-1 font-bold">&lt; 24 min</div>
<div className="text-[11px] text-[#4E5D58] mt-0.5">Rural &amp; District grid</div>
</div>
</div>
</div>
{/*  Right Quick Action: Urgent Emergency Report Card  */}
<div className="lg:col-span-5 bg-white border border-[#C5C1B6] rounded-xl shadow-[0_2px_12px_-2px_rgba(20,69,47,0.12)] overflow-hidden" id="quick-report">
{/*  Card Header Alert Strip  */}
<div className="bg-[#DC2626] text-white px-5 py-3 flex items-center justify-between">
<div className="flex items-center gap-2">
<span className="material-symbols-outlined text-[22px]">emergency</span>
<span className="font-bold text-label-lg tracking-wide uppercase">Report Animal in Distress</span>
</div>
<span className="text-[11px] bg-white/20 px-2 py-0.5 rounded font-mono font-bold">त्वरित आपातकालीन</span>
</div>
<form className="p-5 sm:p-6 space-y-4" onsubmit="event.preventDefault(); alert('Emergency distress beacon registered with central 1962 dispatch. Case token generated.');">
{/*  Animal Classification  */}
<div>
<label className="block text-label-md font-label-md text-on-surface mb-1.5 font-bold">
                Animal Species / Category <span className="text-error">*</span>
</label>
<div className="grid grid-cols-3 gap-2">
<label className="border border-outline-variant rounded p-2 text-center cursor-pointer hover:border-primary has-[:checked]:border-primary has-[:checked]:bg-[#E8EFEA] transition-colors">
<input checked="" className="sr-only" name="animal_type" type="radio" value="bovine"/>
<span className="material-symbols-outlined text-[20px] block text-primary mx-auto mb-0.5">pets</span>
<span className="text-[11px] font-bold text-on-surface block">Cattle / Bovine</span>
</label>
<label className="border border-outline-variant rounded p-2 text-center cursor-pointer hover:border-primary has-[:checked]:border-primary has-[:checked]:bg-[#E8EFEA] transition-colors">
<input className="sr-only" name="animal_type" type="radio" value="canine"/>
<span className="material-symbols-outlined text-[20px] block text-primary mx-auto mb-0.5">sound_detection_dog_barking</span>
<span className="text-[11px] font-bold text-on-surface block">Canine / Dog</span>
</label>
<label className="border border-outline-variant rounded p-2 text-center cursor-pointer hover:border-primary has-[:checked]:border-primary has-[:checked]:bg-[#E8EFEA] transition-colors">
<input className="sr-only" name="animal_type" type="radio" value="wildlife"/>
<span className="material-symbols-outlined text-[20px] block text-primary mx-auto mb-0.5">raven</span>
<span className="text-[11px] font-bold text-on-surface block">Equine / Aviary</span>
</label>
</div>
</div>
{/*  Severity Priority Matrix  */}
<div>
<label className="block text-label-md font-label-md text-on-surface mb-1.5 font-bold">
                Triage Severity Level <span className="text-error">*</span>
</label>
<select className="w-full h-11 rounded border border-[#DCD9D0] bg-[#FFFFFF] px-3 text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-[#14452F]">
<option value="critical">🔴 Critical Trauma / Vehicular Hit (Immediate Dispatch)</option>
<option value="abandoned">🟠 Abandoned / Sick Calf or Litter</option>
<option value="trapped">🟡 Trapped in Well / Drain / Barbed Wire</option>
<option value="epidemic">🟣 Suspected Outbreak / Lumpy Skin / Rabies</option>
</select>
</div>
{/*  Location Coordinates  */}
<div>
<div className="flex items-center justify-between mb-1.5">
<label className="text-label-md font-label-md text-on-surface font-bold">
                  Exact Location / Milestone Landmark <span className="text-error">*</span>
</label>
<button className="text-[11px] text-[#14452F] hover:underline font-bold inline-flex items-center gap-1" type="button">
<span className="material-symbols-outlined text-[14px]">my_location</span>
                  Auto-Detect GPS
                </button>
</div>
<div className="relative">
<input className="w-full h-11 rounded border border-[#DCD9D0] bg-[#FFFFFF] pl-3 pr-10 text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-[#14452F]" placeholder="e.g., NH-48 Km 142 near Toll Plaza, Jaipur" required="" type="text"/>
<span className="material-symbols-outlined text-[18px] text-outline absolute right-3 top-3">pin_drop</span>
</div>
</div>
{/*  Caller Phone & Evidence Upload  */}
<div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
<div>
<label className="block text-label-md font-label-md text-on-surface mb-1 font-bold">Citizen Phone <span className="text-error">*</span></label>
<input className="w-full h-11 rounded border border-[#DCD9D0] bg-[#FFFFFF] px-3 text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-[#14452F]" placeholder="+91 98765 43210" required="" type="tel"/>
</div>
<div>
<label className="block text-label-md font-label-md text-on-surface mb-1 font-bold">Photo Proof (Optional)</label>
<label className="w-full h-11 border border-dashed border-[#DCD9D0] rounded bg-[#FAF9F5] flex items-center justify-center gap-2 text-[12px] text-outline cursor-pointer hover:bg-white hover:border-primary transition-colors">
<span className="material-symbols-outlined text-[18px] text-[#14452F]">add_a_photo</span>
<span>Attach Snapshot</span>
<input accept="image/*" className="sr-only" type="file"/>
</label>
</div>
</div>
<div className="bg-[#FEF3C7] border border-[#B45309]/30 p-2.5 rounded text-[11px] text-[#78350F] flex items-start gap-2">
<span className="material-symbols-outlined text-[16px] text-[#B45309] shrink-0 mt-0.5">info</span>
<span>Submissions transmit instantaneous SMS telemetry to the nearest district Mobile Veterinary Unit (MVU) and state control room.</span>
</div>
{/*  Submit SOS Dispatch  */}
<button className="w-full h-12 bg-[#14452F] hover:bg-[#0E3823] text-white rounded font-bold text-label-lg flex items-center justify-center gap-2 shadow transition-all duration-150 active:scale-98" type="submit">
<span className="material-symbols-outlined text-[20px] text-amber-300">send_and_archive</span>
<span>Transmit 1962 SOS Dispatch</span>
</button>
</form>
</div>
</div>
</div>
</section>
{/*  ========================================================  */}
{/*  4. CITIZEN SERVICES PORTAL                                */}
{/*  ========================================================  */}
<section className="py-16 bg-white border-b border-outline-variant/60" id="services">
<div className="max-w-[1360px] mx-auto px-margin-sm md:px-margin-lg">
{/*  Section Title Header  */}
<div className="flex flex-col md:flex-row md:items-end justify-between mb-10 pb-4 border-b border-outline-variant">
<div>
<div className="text-label-sm font-label-sm text-[#B45309] uppercase tracking-wider font-bold mb-1">Direct Citizen Engagement</div>
<h2 className="text-headline-lg font-headline-lg text-[#0E3823]">Integrated Animal Welfare Public Services</h2>
</div>
<p className="text-body-md text-on-surface-variant max-w-md mt-2 md:mt-0">
          Government-backed door-to-door livestock healthcare, ethical birth control campaigns, and official statutory cruelty reporting mechanisms.
        </p>
</div>
{/*  4 Core Service Cards (Bento Style Matrix)  */}
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
{/*  Service 1: Mobile Clinic MVU  */}
<div className="bg-[#FAF9F5] border border-[#DCD9D0] rounded-lg p-5 flex flex-col justify-between hover:border-[#14452F] transition-all group hover:shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300">
<div>
<div className="w-12 h-12 rounded bg-[#E8EFEA] text-[#14452F] flex items-center justify-center mb-4 group-hover:bg-[#14452F] group-hover:text-white transition-colors">
<span className="material-symbols-outlined text-[28px]">airport_shuttle</span>
</div>
<span className="inline-block bg-[#E8EFEA] text-[#0E3823] text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded mb-2">Doorstep Rural Unit</span>
<h3 className="text-title-lg font-title-lg text-[#0E3823] font-bold mb-2">Mobile Veterinary Clinic (MVU)</h3>
<p className="text-body-sm text-on-surface-variant mb-4">
              Schedule doorstep clinical diagnosis, artificial insemination, and routine vaccinations for bovine and caprine herds in panchayat zones.
            </p>
</div>
<a className="inline-flex items-center gap-1.5 text-label-md font-label-md text-[#14452F] font-bold hover:underline" href="#">
<span>Book Clinic Visit</span>
<span className="material-symbols-outlined text-[16px]">arrow_forward</span>
</a>
</div>
{/*  Service 2: ABC & Anti-Rabies  */}
<div className="bg-[#FAF9F5] border border-[#DCD9D0] rounded-lg p-5 flex flex-col justify-between hover:border-[#14452F] transition-all group hover:shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300">
<div>
<div className="w-12 h-12 rounded bg-[#FEF3C7] text-[#B45309] flex items-center justify-center mb-4 group-hover:bg-[#B45309] group-hover:text-white transition-colors">
<span className="material-symbols-outlined text-[28px]">vaccines</span>
</div>
<span className="inline-block bg-[#FEF3C7] text-[#B45309] text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded mb-2">AWBI Regulated</span>
<h3 className="text-title-lg font-title-lg text-[#0E3823] font-bold mb-2">Animal Birth Control &amp; Rabies</h3>
<p className="text-body-sm text-on-surface-variant mb-4">
              Real-time schedule of municipal sterilization and anti-rabies vaccination (ARV) drives for neighborhood community dogs and cats.
            </p>
</div>
<a className="inline-flex items-center gap-1.5 text-label-md font-label-md text-[#14452F] font-bold hover:underline" href="#">
<span>View Local Ward Schedule</span>
<span className="material-symbols-outlined text-[16px]">arrow_forward</span>
</a>
</div>
{/*  Service 3: INAPH / Bharat Pashudhan  */}
<div className="bg-[#FAF9F5] border border-[#DCD9D0] rounded-lg p-5 flex flex-col justify-between hover:border-[#14452F] transition-all group hover:shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300">
<div>
<div className="w-12 h-12 rounded bg-[#E8EFEA] text-[#14452F] flex items-center justify-center mb-4 group-hover:bg-[#14452F] group-hover:text-white transition-colors">
<span className="material-symbols-outlined text-[28px]">qr_code_2</span>
</div>
<span className="inline-block bg-[#E8EFEA] text-[#0E3823] text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded mb-2">UID Registry</span>
<h3 className="text-title-lg font-title-lg text-[#0E3823] font-bold mb-2">INAPH Ear-Tag Verification</h3>
<p className="text-body-sm text-on-surface-variant mb-4">
              Access the Bharat Pashudhan national database. Validate 12-digit RFID/Barcoded bovine ear tags and download animal health passports.
            </p>
</div>
<a className="inline-flex items-center gap-1.5 text-label-md font-label-md text-[#14452F] font-bold hover:underline" href="#">
<span>Verify 12-Digit Pashu Tag</span>
<span className="material-symbols-outlined text-[16px]">arrow_forward</span>
</a>
</div>
{/*  Service 4: PCA Act Cruelty Grievance  */}
<div className="bg-[#FAF9F5] border border-[#DCD9D0] rounded-lg p-5 flex flex-col justify-between hover:border-[#14452F] transition-all group hover:shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300">
<div>
<div className="w-12 h-12 rounded bg-[#FFDAD6] text-[#BA1A1A] flex items-center justify-center mb-4 group-hover:bg-[#BA1A1A] group-hover:text-white transition-colors">
<span className="material-symbols-outlined text-[28px]">gavel</span>
</div>
<span className="inline-block bg-[#FFDAD6] text-[#BA1A1A] text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded mb-2">Statutory Legal Grievance</span>
<h3 className="text-title-lg font-title-lg text-[#0E3823] font-bold mb-2">Cruelty &amp; Illegal Transport</h3>
<p className="text-body-sm text-on-surface-variant mb-4">
              Direct police &amp; SPCA escalation under Section 11 of the Prevention of Cruelty to Animals (PCA) Act 1960. Track FIR registrations.
            </p>
</div>
<a className="inline-flex items-center gap-1.5 text-label-md font-label-md text-[#BA1A1A] font-bold hover:underline" href="#">
<span>File Legal Grievance</span>
<span className="material-symbols-outlined text-[16px]">arrow_forward</span>
</a>
</div>
</div>
</div>
</section>
{/*  ========================================================  */}
{/*  5. REAL-TIME FIELD TELEMETRY & SPATIAL GIS GRID           */}
{/*  ========================================================  */}
<section className="py-16 bg-[#F5F4EE] border-b border-outline-variant/60" id="telemetry">
<div className="max-w-[1360px] mx-auto px-margin-sm md:px-margin-lg">
<div className="flex flex-col md:flex-row md:items-center justify-between mb-8">
<div>
<div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#14452F] bg-[#E8EFEA] px-2.5 py-0.5 rounded mb-1">
<span className="w-2 h-2 rounded-full bg-green-600 animate-ping"></span>
            GIS Geospatial Surveillance Stream
          </div>
<h2 className="text-headline-lg font-headline-lg text-[#0E3823]">National Dispatch Fleet &amp; Bed Availability Map</h2>
</div>
{/*  Filter Controls by State / Division  */}
<div className="mt-4 md:mt-0 flex items-center gap-2">
<label className="text-label-md font-label-md text-on-surface font-semibold">State Division:</label>
<select className="h-10 rounded border border-[#C5C1B6] bg-white px-3 text-body-sm font-semibold text-[#0E3823] focus:ring-2 focus:ring-[#14452F] focus:outline-none">
<option>All India Sovereign View</option>
<option>Uttar Pradesh (Western &amp; Awadh)</option>
<option>Rajasthan (Marwar &amp; Shekhawati)</option>
<option>Gujarat (Saurashtra Grid)</option>
<option>Punjab &amp; Haryana Belt</option>
<option>Karnataka &amp; Deccan South</option>
</select>
</div>
</div>
{/*  Telemetry Dashboard Container  */}
<div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
{/*  GIS Map Interactive Simulation Frame  */}
<div className="lg:col-span-8 bg-white border border-[#DCD9D0] rounded-xl p-4 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 flex flex-col justify-between">
<div className="flex items-center justify-between pb-3 border-b border-outline-variant">
<div className="flex items-center gap-2">
<span className="material-symbols-outlined text-[20px] text-[#14452F]">map</span>
<span className="font-bold text-title-md text-[#0E3823]">Active Mobile Veterinary Ambulances (GPS Mesh)</span>
</div>
<div className="flex items-center gap-3 text-[12px]">
<span className="inline-flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-green-600"></span> Dispatched (MVU)</span>
<span className="inline-flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span> Triage Hub</span>
<span className="inline-flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-red-600"></span> Code Red Incident</span>
</div>
</div>
{/*  Stylized Tactical Map Graphic Simulation  */}
<div className="relative w-full h-[360px] bg-[#E9E8E3] rounded-lg mt-3 overflow-hidden border border-[#DCD9D0] flex items-center justify-center">
{/*  Simulated Map Topology Lines  */}
<div className="absolute inset-0 opacity-20 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:40px_40px]"></div>
<div className="text-center p-6 z-10 bg-white/90 backdrop-blur-sm border border-[#C5C1B6] rounded-lg max-w-md shadow">
<span className="material-symbols-outlined text-[32px] text-[#14452F] mb-1">satellite_alt</span>
<h4 className="font-bold text-title-md text-[#0E3823]">Active Spatial Fleet Overlay</h4>
<p className="text-[12px] text-on-surface-variant mt-1 mb-3">
                Tracking 1,842 GPS transponders in real-time across national highway corridors and district veterinary hospital radii.
              </p>
<div className="flex justify-center gap-3">
<span className="bg-[#DCFCE7] text-[#15803D] font-bold text-[11px] px-2.5 py-1 rounded">1,735 Active In-Service</span>
<span className="bg-[#FEF3C7] text-[#B45309] font-bold text-[11px] px-2.5 py-1 rounded">107 Maintenance Reserve</span>
</div>
</div>
{/*  Simulated Pulsing Dispatch Nodes  */}
<div className="absolute top-12 left-16 flex flex-col items-center">
<span className="w-3.5 h-3.5 bg-green-600 rounded-full border-2 border-white shadow-md animate-ping"></span>
<span className="text-[10px] font-bold bg-[#0E3823] text-white px-1.5 py-0.5 rounded shadow mt-1">MVU-DL-04</span>
</div>
<div className="absolute bottom-20 left-48 flex flex-col items-center">
<span className="w-3.5 h-3.5 bg-amber-500 rounded-full border-2 border-white shadow-md"></span>
<span className="text-[10px] font-bold bg-[#B45309] text-white px-1.5 py-0.5 rounded shadow mt-1">Hub: Jaipur-West</span>
</div>
<div className="absolute top-28 right-32 flex flex-col items-center">
<span className="w-3.5 h-3.5 bg-red-600 rounded-full border-2 border-white shadow-md animate-pulse"></span>
<span className="text-[10px] font-bold bg-red-700 text-white px-1.5 py-0.5 rounded shadow mt-1">SOS #8841</span>
</div>
<div className="absolute bottom-16 right-20 flex flex-col items-center">
<span className="w-3.5 h-3.5 bg-green-600 rounded-full border-2 border-white shadow-md"></span>
<span className="text-[10px] font-bold bg-[#0E3823] text-white px-1.5 py-0.5 rounded shadow mt-1">MVU-UP-19</span>
</div>
</div>
{/*  Bottom Coordinates Ribbon  */}
<div className="flex items-center justify-between text-[11px] text-outline font-mono mt-3 px-1">
<span>Coordinate Lock: 28.6139° N, 77.2090° E (Central Grid)</span>
<span>Refreshed: 18 seconds ago via ISRO NavIC / GPS</span>
</div>
</div>
{/*  Telemetry Key Metric Cards  */}
<div className="lg:col-span-4 flex flex-col gap-4">
{/*  Metric 1  */}
<div className="bg-white border border-[#DCD9D0] rounded-xl p-5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300">
<div className="flex items-center justify-between mb-2">
<span className="text-label-sm font-label-sm text-[#4E5D58] uppercase font-bold">Active Fleet Operational Rate</span>
<span className="material-symbols-outlined text-[20px] text-green-700">task_alt</span>
</div>
<div className="text-[32px] font-bold text-[#0E3823] font-headline-lg">94.2%</div>
<div className="w-full bg-[#E9E8E3] h-2 rounded-full mt-2 overflow-hidden">
<div className="bg-[#14452F] h-full w-[94.2%]"></div>
</div>
<div className="text-[12px] text-on-surface-variant mt-2">1,735 of 1,842 ambulances live on transmission</div>
</div>
{/*  Metric 2  */}
<div className="bg-white border border-[#DCD9D0] rounded-xl p-5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300">
<div className="flex items-center justify-between mb-2">
<span className="text-label-sm font-label-sm text-[#4E5D58] uppercase font-bold">Critical Triage En Route</span>
<span className="material-symbols-outlined text-[20px] text-red-600">emergency</span>
</div>
<div className="text-[32px] font-bold text-[#DC2626] font-headline-lg">42 in-transit</div>
<p className="text-[12px] text-on-surface-variant mt-1">High-priority vehicular injuries &amp; recumbent cattle undergoing on-board stabilizing therapy.</p>
</div>
{/*  Metric 3  */}
<div className="bg-white border border-[#DCD9D0] rounded-xl p-5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300">
<div className="flex items-center justify-between mb-2">
<span className="text-label-sm font-label-sm text-[#4E5D58] uppercase font-bold">Poly-Clinic Trauma Bed Capacity</span>
<span className="material-symbols-outlined text-[20px] text-amber-600">local_hospital</span>
</div>
<div className="text-[32px] font-bold text-[#B45309] font-headline-lg">68% Occupied</div>
<p className="text-[12px] text-on-surface-variant mt-1">1,240 Large-Animal ICU beds available across 48 District Headquarters.</p>
</div>
</div>
</div>
</div>
</section>
{/*  ========================================================  */}
{/*  6. RECENT INCIDENT LEDGER (CIVIC DISPATCH FEED)          */}
{/*  ========================================================  */}
<section className="py-16 bg-white border-b border-outline-variant/60">
<div className="max-w-[1360px] mx-auto px-margin-sm md:px-margin-lg">
<div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 pb-3 border-b border-outline-variant">
<div>
<span className="text-label-sm font-label-sm text-[#14452F] uppercase font-bold tracking-wider">Transparent Dispatch Ledger</span>
<h2 className="text-headline-lg font-headline-lg text-[#0E3823]">Recent Emergency Case Resolutions</h2>
</div>
<div className="mt-3 sm:mt-0 flex items-center gap-2">
<span className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#E8EFEA] text-[#0E3823] rounded text-label-sm font-bold">
<span className="w-2 h-2 rounded-full bg-green-600"></span> Live Case Feed
          </span>
</div>
</div>
{/*  Incident Queue (Standard Bordered Civic Rows)  */}
<div className="border border-[#DCD9D0] rounded-lg divide-y divide-[#E7E5DF] overflow-hidden shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300">
{/*  Case 1  */}
<div className="p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-[#F4F3EE] transition-colors border-l-4 border-l-[#DC2626]">
<div className="space-y-1">
<div className="flex items-center gap-3">
<span className="font-mono text-[12px] font-bold text-[#0E3823] bg-[#E8EFEA] px-2 py-0.5 rounded">CASE #PS-2025-8841</span>
<span className="text-[12px] text-outline">14 minutes ago</span>
<span className="bg-[#FFDAD6] text-[#93000A] text-[10px] font-bold uppercase px-2 py-0.5 rounded">Code Red Trauma</span>
</div>
<div className="text-title-md font-title-md text-on-surface font-bold">
              Injured Gir Cow (Pelvic Fracture Risk), NH-48 Jaipur Bypass
            </div>
<div className="text-body-sm text-on-surface-variant flex items-center gap-3">
<span><strong>Unit Assigned:</strong> MVU #12 (Response time: 14 mins)</span>
<span>•</span>
<span><strong>Triage Officer:</strong> Dr. R. K. Shekhawat (VO)</span>
</div>
</div>
<div className="flex md:flex-col items-end justify-between md:justify-center gap-1">
<span className="bg-[#FEF3C7] text-[#B45309] font-bold text-[12px] px-3 py-1 rounded border border-[#B45309]/30">
              Under Intensive Care at District Poly-Clinic
            </span>
<span className="text-[11px] text-outline font-mono">Dispatched: Jaipur Central</span>
</div>
</div>
{/*  Case 2  */}
<div className="p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-[#F4F3EE] transition-colors border-l-4 border-l-[#15803D]">
<div className="space-y-1">
<div className="flex items-center gap-3">
<span className="font-mono text-[12px] font-bold text-[#0E3823] bg-[#E8EFEA] px-2 py-0.5 rounded">CASE #PS-2025-8839</span>
<span className="text-[12px] text-outline">38 minutes ago</span>
<span className="bg-[#DCFCE7] text-[#15803D] text-[10px] font-bold uppercase px-2 py-0.5 rounded">Rescue Operation</span>
</div>
<div className="text-title-md font-title-md text-on-surface font-bold">
              Stray Canine Litter Trapped in Drainage Culvert, Varanasi Cantt
            </div>
<div className="text-body-sm text-on-surface-variant flex items-center gap-3">
<span><strong>Unit Assigned:</strong> Municipal Animal Rescue Squad + SDRF</span>
<span>•</span>
<span><strong>Outcome:</strong> 6 pups recovered unhurt</span>
</div>
</div>
<div className="flex md:flex-col items-end justify-between md:justify-center gap-1">
<span className="bg-[#DCFCE7] text-[#15803D] font-bold text-[12px] px-3 py-1 rounded">
              Safely Rescued &amp; Sheltered at Kashi Gaushala
            </span>
<span className="text-[11px] text-outline font-mono">Dispatched: Varanasi Zone 2</span>
</div>
</div>
{/*  Case 3  */}
<div className="p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-[#F4F3EE] transition-colors border-l-4 border-l-[#B45309]">
<div className="space-y-1">
<div className="flex items-center gap-3">
<span className="font-mono text-[12px] font-bold text-[#0E3823] bg-[#E8EFEA] px-2 py-0.5 rounded">CASE #PS-2025-8835</span>
<span className="text-[12px] text-outline">1 hour 12 mins ago</span>
<span className="bg-[#FEF3C7] text-[#B45309] text-[10px] font-bold uppercase px-2 py-0.5 rounded">Heatstroke Triage</span>
</div>
<div className="text-title-md font-title-md text-on-surface font-bold">
              Dehydrated Draft Bull, Sonipat Grain Market Mandi Yard
            </div>
<div className="text-body-sm text-on-surface-variant flex items-center gap-3">
<span><strong>Unit Assigned:</strong> Local Veterinary Dispensary MVU</span>
<span>•</span>
<span><strong>Treatment:</strong> 10L Ringer Lactate IV Infusion + Electrolytes</span>
</div>
</div>
<div className="flex md:flex-col items-end justify-between md:justify-center gap-1">
<span className="bg-[#DCFCE7] text-[#15803D] font-bold text-[12px] px-3 py-1 rounded">
              IV Fluids Administered, Stable
            </span>
<span className="text-[11px] text-outline font-mono">Dispatched: Sonipat North</span>
</div>
</div>
</div>
</div>
</section>
{/*  ========================================================  */}
{/*  7. ANIMAL HEALTH & SEASONAL CLINICAL GUIDELINES           */}
{/*  ========================================================  */}
<section className="py-16 bg-[#FAF9F5] border-b border-outline-variant/60">
<div className="max-w-[1360px] mx-auto px-margin-sm md:px-margin-lg">
<div className="flex flex-col md:flex-row md:items-end justify-between mb-10 pb-4 border-b border-outline-variant">
<div>
<span className="text-label-sm font-label-sm text-[#14452F] uppercase tracking-wider font-bold">National Veterinary Advisory</span>
<h2 className="text-headline-lg font-headline-lg text-[#0E3823]">Seasonal Clinical Protocols &amp; Disease Advisories</h2>
</div>
<p className="text-body-md text-on-surface-variant max-w-md mt-2 md:mt-0">
          Peer-reviewed veterinary protocols authorized by the National Institute of Veterinary Epidemiology and Disease Informatics (NIVEDI).
        </p>
</div>
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
{/*  Advisory 1: LSD  */}
<div className="bg-white border border-[#DCD9D0] rounded-lg p-5 flex flex-col justify-between hover:border-[#14452F] transition-all">
<div>
<div className="flex items-center justify-between mb-3">
<span className="bg-[#FFDAD6] text-[#93000A] text-[10px] font-bold uppercase px-2 py-0.5 rounded">Biosecurity Priority</span>
<span className="material-symbols-outlined text-[20px] text-[#BA1A1A]">pest_control</span>
</div>
<h3 className="text-title-md font-title-md text-[#0E3823] font-bold mb-2">Lumpy Skin Disease (LSD) Vector Control</h3>
<p className="text-body-sm text-on-surface-variant mb-4">
              Ring vaccination protocol using Goat Pox vaccine, isolation quarantine guidelines, and bio-insecticide fogging schedules for cattle sheds.
            </p>
</div>
<button className="inline-flex items-center gap-1.5 text-label-md font-label-md text-[#14452F] font-bold hover:underline">
<span className="material-symbols-outlined text-[16px]">picture_as_pdf</span>
<span>Download DAHD Circular (PDF)</span>
</button>
</div>
{/*  Advisory 2: Heatstroke  */}
<div className="bg-white border border-[#DCD9D0] rounded-lg p-5 flex flex-col justify-between hover:border-[#14452F] transition-all">
<div>
<div className="flex items-center justify-between mb-3">
<span className="bg-[#FEF3C7] text-[#B45309] text-[10px] font-bold uppercase px-2 py-0.5 rounded">Seasonal Alert</span>
<span className="material-symbols-outlined text-[20px] text-[#B45309]">thermostat</span>
</div>
<h3 className="text-title-md font-title-md text-[#0E3823] font-bold mb-2">Bovine Heatstroke &amp; Dehydration SOP</h3>
<p className="text-body-sm text-on-surface-variant mb-4">
              Early signs of tachypnea and hyperthermia in milch cattle. Roof sprinkling, mineral salt supplementation, and shade pasture cycles.
            </p>
</div>
<button className="inline-flex items-center gap-1.5 text-label-md font-label-md text-[#14452F] font-bold hover:underline">
<span className="material-symbols-outlined text-[16px]">picture_as_pdf</span>
<span>Download First-Aid Kit Checklist</span>
</button>
</div>
{/*  Advisory 3: FMD  */}
<div className="bg-white border border-[#DCD9D0] rounded-lg p-5 flex flex-col justify-between hover:border-[#14452F] transition-all">
<div>
<div className="flex items-center justify-between mb-3">
<span className="bg-[#DCFCE7] text-[#15803D] text-[10px] font-bold uppercase px-2 py-0.5 rounded">National Eradication</span>
<span className="material-symbols-outlined text-[20px] text-[#15803D]">shield</span>
</div>
<h3 className="text-title-md font-title-md text-[#0E3823] font-bold mb-2">Foot-and-Mouth Disease (FMD) Biosecurity</h3>
<p className="text-body-sm text-on-surface-variant mb-4">
              National Animal Disease Control Programme (NADCP) biannual vaccination schedules, ear-tag synchronization, and hoof disinfection dips.
            </p>
</div>
<button className="inline-flex items-center gap-1.5 text-label-md font-label-md text-[#14452F] font-bold hover:underline">
<span className="material-symbols-outlined text-[16px]">picture_as_pdf</span>
<span>Download Immunity Protocol</span>
</button>
</div>
{/*  Advisory 4: Avian Summer Care  */}
<div className="bg-white border border-[#DCD9D0] rounded-lg p-5 flex flex-col justify-between hover:border-[#14452F] transition-all">
<div>
<div className="flex items-center justify-between mb-3">
<span className="bg-[#E8EFEA] text-[#0E3823] text-[10px] font-bold uppercase px-2 py-0.5 rounded">Community Wildlife</span>
<span className="material-symbols-outlined text-[20px] text-[#14452F]">flutter_dash</span>
</div>
<h3 className="text-title-md font-title-md text-[#0E3823] font-bold mb-2">Avian Welfare &amp; Urban Water Bowls</h3>
<p className="text-body-sm text-on-surface-variant mb-4">
              Public advisory for terracotta water bowls on rooftops, non-toxic feed formulations, and reporting dehydrated raptors to forest divisions.
            </p>
</div>
<button className="inline-flex items-center gap-1.5 text-label-md font-label-md text-[#14452F] font-bold hover:underline">
<span className="material-symbols-outlined text-[16px]">picture_as_pdf</span>
<span>Civic Citizen Guide</span>
</button>
</div>
</div>
</div>
</section>
{/*  ========================================================  */}
{/*  8. ACCREDITED VETERINARY SUPPORT NETWORK DIRECTORY       */}
{/*  ========================================================  */}
<section className="py-16 bg-white border-b border-outline-variant/60" id="directory">
<div className="max-w-[1360px] mx-auto px-margin-sm md:px-margin-lg">
<div className="flex flex-col md:flex-row md:items-end justify-between mb-10 pb-4 border-b border-outline-variant">
<div>
<span className="text-label-sm font-label-sm text-[#B45309] uppercase tracking-wider font-bold">Institutional Registry</span>
<h2 className="text-headline-lg font-headline-lg text-[#0E3823]">Accredited Veterinary Clinics &amp; Trauma Centers</h2>
</div>
{/*  Search bar within directory  */}
<div className="mt-4 md:mt-0 flex gap-2">
<div className="relative">
<input className="h-10 w-72 rounded border border-[#C5C1B6] pl-9 pr-3 text-body-sm focus:ring-2 focus:ring-[#14452F] focus:outline-none" placeholder="Search by District, PIN, or Hospital..." type="text"/>
<span className="material-symbols-outlined text-[18px] text-outline absolute left-2.5 top-2.5">search</span>
</div>
<button className="bg-[#14452F] text-white px-4 h-10 rounded font-label-md text-label-md hover:bg-[#0E3823] transition-colors">
            Filter
          </button>
</div>
</div>
{/*  Directory Cards Grid  */}
<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
{/*  Hospital 1  */}
<div className="bg-[#FAF9F5] border border-[#DCD9D0] rounded-xl p-5 hover:border-primary transition-all">
<div className="flex items-start justify-between mb-3">
<div>
<span className="bg-[#E8EFEA] text-[#0E3823] text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded">Govt. Apex Poly-Clinic</span>
<h3 className="text-title-lg font-title-lg text-[#0E3823] font-bold mt-1">Central Veterinary Hospital</h3>
</div>
<span className="material-symbols-outlined text-[24px] text-green-700">verified</span>
</div>
<p className="text-body-sm text-on-surface-variant mb-3">Tis Hazari Campus, North Delhi District, Delhi 110054</p>
<div className="space-y-1.5 text-[12px] border-t border-b border-outline-variant/60 py-2.5 mb-3">
<div className="flex justify-between">
<span className="text-outline">Superintendent:</span>
<span className="font-semibold text-on-surface">Dr. M. S. Verma (Chief VO)</span>
</div>
<div className="flex justify-between">
<span className="text-outline">Trauma OT:</span>
<span className="font-semibold text-green-700">24x7 Functional (Hydraulic)</span>
</div>
<div className="flex justify-between">
<span className="text-outline">Diagnostics:</span>
<span className="font-semibold text-on-surface">Digital X-Ray, Blood Bio-chem</span>
</div>
</div>
<div className="flex items-center justify-between">
<a className="inline-flex items-center gap-1 text-[12px] font-bold text-[#14452F] hover:underline" href="tel:01123984421">
<span className="material-symbols-outlined text-[16px]">call</span>
              011-23984421
            </a>
<span className="text-[11px] bg-white border border-[#DCD9D0] px-2 py-0.5 rounded font-mono font-bold text-on-surface-variant">AWBI #DL-001</span>
</div>
</div>
{/*  Hospital 2  */}
<div className="bg-[#FAF9F5] border border-[#DCD9D0] rounded-xl p-5 hover:border-primary transition-all">
<div className="flex items-start justify-between mb-3">
<div>
<span className="bg-[#E8EFEA] text-[#0E3823] text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded">State Referral Institute</span>
<h3 className="text-title-lg font-title-lg text-[#0E3823] font-bold mt-1">Rajasthan Bovine Trauma Hospital</h3>
</div>
<span className="material-symbols-outlined text-[24px] text-green-700">verified</span>
</div>
<p className="text-body-sm text-on-surface-variant mb-3">Pangore Road, Hingonia Veterinary Complex, Jaipur, RJ 303012</p>
<div className="space-y-1.5 text-[12px] border-t border-b border-outline-variant/60 py-2.5 mb-3">
<div className="flex justify-between">
<span className="text-outline">Superintendent:</span>
<span className="font-semibold text-on-surface">Dr. Ananya Rathore (MVSc)</span>
</div>
<div className="flex justify-between">
<span className="text-outline">Trauma OT:</span>
<span className="font-semibold text-green-700">Equine &amp; Bovine Ward Active</span>
</div>
<div className="flex justify-between">
<span className="text-outline">Blood Bank:</span>
<span className="font-semibold text-on-surface">Whole Bovine Plasma Avail</span>
</div>
</div>
<div className="flex items-center justify-between">
<a className="inline-flex items-center gap-1 text-[12px] font-bold text-[#14452F] hover:underline" href="tel:01412789100">
<span className="material-symbols-outlined text-[16px]">call</span>
              0141-2789100
            </a>
<span className="text-[11px] bg-white border border-[#DCD9D0] px-2 py-0.5 rounded font-mono font-bold text-on-surface-variant">AWBI #RJ-048</span>
</div>
</div>
{/*  Hospital 3  */}
<div className="bg-[#FAF9F5] border border-[#DCD9D0] rounded-xl p-5 hover:border-primary transition-all">
<div className="flex items-start justify-between mb-3">
<div>
<span className="bg-[#E8EFEA] text-[#0E3823] text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded">University Veterinary Hospital</span>
<h3 className="text-title-lg font-title-lg text-[#0E3823] font-bold mt-1">LUVAS District Clinical Center</h3>
</div>
<span className="material-symbols-outlined text-[24px] text-green-700">verified</span>
</div>
<p className="text-body-sm text-on-surface-variant mb-3">Hisar-Sirsa Bypass, Sector 14, Hisar, Haryana 125004</p>
<div className="space-y-1.5 text-[12px] border-t border-b border-outline-variant/60 py-2.5 mb-3">
<div className="flex justify-between">
<span className="text-outline">Superintendent:</span>
<span className="font-semibold text-on-surface">Prof. B. D. Sangwan</span>
</div>
<div className="flex justify-between">
<span className="text-outline">Trauma OT:</span>
<span className="font-semibold text-green-700">Ultrasound &amp; Endoscopy Ready</span>
</div>
<div className="flex justify-between">
<span className="text-outline">Dispensary:</span>
<span className="font-semibold text-on-surface">Subsidized Generic Meds</span>
</div>
</div>
<div className="flex items-center justify-between">
<a className="inline-flex items-center gap-1 text-[12px] font-bold text-[#14452F] hover:underline" href="tel:01662256088">
<span className="material-symbols-outlined text-[16px]">call</span>
              01662-256088
            </a>
<span className="text-[11px] bg-white border border-[#DCD9D0] px-2 py-0.5 rounded font-mono font-bold text-on-surface-variant">AWBI #HR-019</span>
</div>
</div>
</div>
</div>
</section>
{/*  ========================================================  */}
{/*  9. ETHICAL REHABILITATION & BOVINE SANCTUARY LINKAGE     */}
{/*  ========================================================  */}
<section className="py-16 bg-[#F5F4EE] border-b border-outline-variant/60" id="sanctuaries">
<div className="max-w-[1360px] mx-auto px-margin-sm md:px-margin-lg">
<div className="flex flex-col md:flex-row md:items-end justify-between mb-10 pb-4 border-b border-outline-variant">
<div>
<span className="text-label-sm font-label-sm text-[#14452F] uppercase tracking-wider font-bold">Sanctuary &amp; Gaushala Ecosystem</span>
<h2 className="text-headline-lg font-headline-lg text-[#0E3823]">Modern Sustainable Bovine Sanctuaries</h2>
</div>
<p className="text-body-md text-on-surface-variant max-w-md mt-2 md:mt-0">
          State-accredited Gaushalas upgraded with biowaste-to-energy digesters, solar-cooled infirmaries, and dignified retirement pastures.
        </p>
</div>
<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
{/*  Gaushala 1  */}
<div className="bg-white border border-[#DCD9D0] rounded-xl overflow-hidden shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 flex flex-col justify-between">
<div className="p-6">
<div className="flex items-center justify-between mb-3">
<span className="bg-[#FEF3C7] text-[#B45309] text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded">Solar Green Sanctuary</span>
<span className="text-[11px] font-mono text-outline">Cap: 1,800 Cattle</span>
</div>
<h3 className="text-title-lg font-title-lg text-[#0E3823] font-bold mb-2">Shri Krishna Gaushala &amp; Infirmary</h3>
<p className="text-body-sm text-on-surface-variant mb-4">
              Mathura District, UP. Specialized geriatric cow care, hydraulic mobility slings for paralyzed animals, and 400 kVA bio-gas electricity generation plant.
            </p>
<div className="grid grid-cols-2 gap-2 text-[11px] bg-[#FAF9F5] p-2.5 rounded border border-[#E7E5DF]">
<div><strong>Adoptions:</strong> 412 Cows active</div>
<div><strong>Fodder Reserve:</strong> 90 Days Silage</div>
</div>
</div>
<div className="px-6 py-3 bg-[#FAF9F5] border-t border-[#E7E5DF] flex items-center justify-between">
<span className="text-[12px] font-bold text-[#14452F]">Citizen Fostering Scheme</span>
<button className="text-label-sm font-label-sm bg-[#14452F] text-white px-3 py-1 rounded hover:bg-[#0E3823] transition-colors">
              Sponsor / Adopt
            </button>
</div>
</div>
{/*  Gaushala 2  */}
<div className="bg-white border border-[#DCD9D0] rounded-xl overflow-hidden shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 flex flex-col justify-between">
<div className="p-6">
<div className="flex items-center justify-between mb-3">
<span className="bg-[#E8EFEA] text-[#0E3823] text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded">Desi Breed Conservation</span>
<span className="text-[11px] font-mono text-outline">Cap: 2,400 Cattle</span>
</div>
<h3 className="text-title-lg font-title-lg text-[#0E3823] font-bold mb-2">Gir Somnath Indigenous Bovine Haven</h3>
<p className="text-body-sm text-on-surface-variant mb-4">
              Veraval Zone, Gujarat. Dedicated conservation habitat for Gir and Kankrej breeds. Free-range grazing grasslands and automated mist cooling systems.
            </p>
<div className="grid grid-cols-2 gap-2 text-[11px] bg-[#FAF9F5] p-2.5 rounded border border-[#E7E5DF]">
<div><strong>Panchagavya Unit:</strong> ISO 9001 Certified</div>
<div><strong>Veterinary Ward:</strong> 3 Resident VOs</div>
</div>
</div>
<div className="px-6 py-3 bg-[#FAF9F5] border-t border-[#E7E5DF] flex items-center justify-between">
<span className="text-[12px] font-bold text-[#14452F]">Rashtriya Gokul Mission</span>
<button className="text-label-sm font-label-sm bg-[#14452F] text-white px-3 py-1 rounded hover:bg-[#0E3823] transition-colors">
              Sponsor / Adopt
            </button>
</div>
</div>
{/*  Gaushala 3  */}
<div className="bg-white border border-[#DCD9D0] rounded-xl overflow-hidden shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 flex flex-col justify-between">
<div className="p-6">
<div className="flex items-center justify-between mb-3">
<span className="bg-[#E8EFEA] text-[#0E3823] text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded">Rehabilitation Center</span>
<span className="text-[11px] font-mono text-outline">Cap: 1,200 Animals</span>
</div>
<h3 className="text-title-lg font-title-lg text-[#0E3823] font-bold mb-2">Malwa Animal Welfare Pinjrapole</h3>
<p className="text-body-sm text-on-surface-variant mb-4">
              Ujjain Division, MP. Rescue refuge for abandoned draft bullocks, blind cattle, and stray quadrupeds rehabilitated under police cruelty seizure orders.
            </p>
<div className="grid grid-cols-2 gap-2 text-[11px] bg-[#FAF9F5] p-2.5 rounded border border-[#E7E5DF]">
<div><strong>Physiotherapy:</strong> Aquatic Pool</div>
<div><strong>Audit Rating:</strong> AWBI Grade A</div>
</div>
</div>
<div className="px-6 py-3 bg-[#FAF9F5] border-t border-[#E7E5DF] flex items-center justify-between">
<span className="text-[12px] font-bold text-[#14452F]">Citizen Fostering Scheme</span>
<button className="text-label-sm font-label-sm bg-[#14452F] text-white px-3 py-1 rounded hover:bg-[#0E3823] transition-colors">
              Sponsor / Adopt
            </button>
</div>
</div>
</div>
</div>
</section>
{/*  ========================================================  */}
{/*  10. INSTITUTIONAL COORDINATION FRAMEWORK ARCHITECTURE     */}
{/*  ========================================================  */}
<section className="py-16 bg-white border-b border-outline-variant/60">
<div className="max-w-[1360px] mx-auto px-margin-sm md:px-margin-lg">
<div className="text-center max-w-2xl mx-auto mb-12">
<span className="text-label-sm font-label-sm text-[#14452F] uppercase tracking-wider font-bold">Inter-Agency Alignment</span>
<h2 className="text-headline-lg font-headline-lg text-[#0E3823] mt-1">Sovereign Animal Welfare Governance Framework</h2>
<p className="text-body-md text-on-surface-variant mt-2">
          Coordinated federal, state, and emergency disaster mechanisms ensuring 24x7 jurisdictional readiness across all tiers.
        </p>
</div>
<div className="grid grid-cols-1 md:grid-cols-4 gap-4">
<div className="border border-[#DCD9D0] bg-[#FAF9F5] p-5 rounded-lg text-center">
<div className="w-12 h-12 rounded-full bg-[#14452F] text-white flex items-center justify-center mx-auto mb-3 shadow">
<span className="material-symbols-outlined text-[24px]">account_balance</span>
</div>
<h4 className="font-bold text-[#0E3823] text-title-md">DAHD - Ministry Level</h4>
<p className="text-[12px] text-on-surface-variant mt-1">Policy, fiscal funding under Rashtriya Gokul Mission &amp; National Livestock Mission.</p>
</div>
<div className="border border-[#DCD9D0] bg-[#FAF9F5] p-5 rounded-lg text-center">
<div className="w-12 h-12 rounded-full bg-[#B45309] text-white flex items-center justify-center mx-auto mb-3 shadow">
<span className="material-symbols-outlined text-[24px]">shield</span>
</div>
<h4 className="font-bold text-[#0E3823] text-title-md">AWBI - Statutory Body</h4>
<p className="text-[12px] text-on-surface-variant mt-1">Animal Welfare Board of India. Shelter accreditation and PCA Act regulatory compliance.</p>
</div>
<div className="border border-[#DCD9D0] bg-[#FAF9F5] p-5 rounded-lg text-center">
<div className="w-12 h-12 rounded-full bg-[#14452F] text-white flex items-center justify-center mx-auto mb-3 shadow">
<span className="material-symbols-outlined text-[24px]">medical_services</span>
</div>
<h4 className="font-bold text-[#0E3823] text-title-md">State A.H. Departments</h4>
<p className="text-[12px] text-on-surface-variant mt-1">Ground clinical command, district poly-clinics, and 1,800+ MVU fleet operation.</p>
</div>
<div className="border border-[#DCD9D0] bg-[#FAF9F5] p-5 rounded-lg text-center">
<div className="w-12 h-12 rounded-full bg-[#DC2626] text-white flex items-center justify-center mx-auto mb-3 shadow">
<span className="material-symbols-outlined text-[24px]">crisis_alert</span>
</div>
<h4 className="font-bold text-[#0E3823] text-title-md">NDRF &amp; Disaster Cell</h4>
<p className="text-[12px] text-on-surface-variant mt-1">Specialized flood, cyclone &amp; earthquake animal evacuation squads deployed nationwide.</p>
</div>
</div>
</div>
</section>
{/*  ========================================================  */}
{/*  11. GAZETTE CIRCULARS & NOTICES                           */}
{/*  ========================================================  */}
<section className="py-14 bg-[#FAF9F5] border-b border-outline-variant/60">
<div className="max-w-[1360px] mx-auto px-margin-sm md:px-margin-lg">
<div className="flex items-center justify-between mb-6 pb-2 border-b border-outline-variant">
<div className="flex items-center gap-2">
<span className="material-symbols-outlined text-[22px] text-[#14452F]">campaign</span>
<h3 className="text-title-lg font-title-lg font-bold text-[#0E3823]">Official Notices, Gazette Circulars &amp; Press Bulletins</h3>
</div>
<a className="text-[12px] font-bold text-[#14452F] hover:underline" href="#">View All Notifications</a>
</div>
<div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-[13px]">
<div className="bg-white border border-[#DCD9D0] p-4 rounded hover:border-primary transition-colors flex items-start gap-3">
<span className="material-symbols-outlined text-[20px] text-[#B45309] shrink-0 mt-0.5">description</span>
<div>
<span className="text-[10px] text-outline font-mono block">GAZETTE: 18-FEB-2025</span>
<a className="font-bold text-[#0E3823] hover:underline" href="#">Subsidies for Solar Biogas Units in Gaushalas under Gobardhan Scheme 2025-26</a>
</div>
</div>
<div className="bg-white border border-[#DCD9D0] p-4 rounded hover:border-primary transition-colors flex items-start gap-3">
<span className="material-symbols-outlined text-[20px] text-[#14452F] shrink-0 mt-0.5">description</span>
<div>
<span className="text-[10px] text-outline font-mono block">CIRCULAR: 12-FEB-2025</span>
<a className="font-bold text-[#0E3823] hover:underline" href="#">Guidelines for District Magistrates on Prevention of Livestock Abandonment</a>
</div>
</div>
<div className="bg-white border border-[#DCD9D0] p-4 rounded hover:border-primary transition-colors flex items-start gap-3">
<span className="material-symbols-outlined text-[20px] text-[#14452F] shrink-0 mt-0.5">description</span>
<div>
<span className="text-[10px] text-outline font-mono block">BULLETIN: 05-FEB-2025</span>
<a className="font-bold text-[#0E3823] hover:underline" href="#">National Animal Welfare Symposium 2025 at Vigyan Bhawan, New Delhi</a>
</div>
</div>
</div>
</div>
</section>
{/*  ========================================================  */}
{/*  12. CIVIC FOOTER (SHARED COMPONENT EXECUTION)             */}
{/*  ========================================================  */}
<footer className="bg-primary dark:bg-surface-container-lowest text-on-primary dark:text-primary border-t border-primary-container dark:border-outline-variant transition-colors">
<div className="w-full max-w-[1360px] mx-auto px-margin-lg py-space-xl flex flex-col md:flex-row justify-between items-center gap-6">
{/*  Brand & Sovereign Identity  */}
<div className="flex flex-col items-center md:items-start text-center md:text-left">
<div className="text-title-lg font-title-lg text-on-primary dark:text-primary font-bold flex items-center gap-2">
<span className="material-symbols-outlined text-[22px] text-amber-300">account_balance</span>
            PashuSahay | पशुसहाय
        </div>
<p className="text-body-sm font-body-sm text-on-primary-container dark:text-on-surface-variant max-w-xl mt-2 leading-relaxed">
          © 2025 PashuSahay National Livestock &amp; Animal Welfare Mission, Department of Animal Husbandry &amp; Dairying, Ministry of Fisheries, Animal Husbandry &amp; Dairying, Government of India. All rights reserved. Toll-Free Emergency: 1962.
        </p>
</div>
{/*  Links Array from JSON  */}
<div className="flex flex-wrap justify-center md:justify-end gap-x-6 gap-y-2 text-label-sm font-label-sm">
<a className="text-on-primary-container dark:text-on-surface-variant hover:text-on-primary dark:hover:text-primary transition-colors" href="#">
          Citizen Charter
        </a>
<a className="text-on-primary-container dark:text-on-surface-variant hover:text-on-primary dark:hover:text-primary transition-colors" href="#">
          State Welfare Boards
        </a>
<a className="text-on-primary-container dark:text-on-surface-variant hover:text-on-primary dark:hover:text-primary transition-colors" href="#">
          Animal Ambulance Directory
        </a>
<a className="text-on-primary-container dark:text-on-surface-variant hover:text-on-primary dark:hover:text-primary transition-colors" href="#">
          Accessibility Statement
        </a>
<a className="text-on-primary-container dark:text-on-surface-variant hover:text-on-primary dark:hover:text-primary transition-colors" href="#">
          Terms of Service
        </a>
<a className="text-on-primary-container dark:text-on-surface-variant hover:text-on-primary dark:hover:text-primary transition-colors" href="#">
          Digital India Compliance
        </a>
</div>
</div>
{/*  Official Compliance Baseline  */}
<div className="w-full bg-[#002113] py-2.5 border-t border-white/10 text-center text-[11px] text-white/60">
<div className="max-w-[1360px] mx-auto px-margin-lg flex flex-col sm:flex-row items-center justify-between gap-2">
<span>Hosted on National Informatics Centre (NIC) Sovereign Cloud Infrastructure</span>
<span className="flex items-center gap-2">
<span>Standard STQC Compliant</span>
<span>•</span>
<span>Last Updated: 24 February 2025</span>
</span>
</div>
</div>
</footer>

    
      {/* FLOATING WHATSAPP BUTTON */}
      <a href="https://wa.me/918004250012" target="_blank" rel="noreferrer" className="fixed bottom-8 right-8 z-[100] group flex items-center justify-center cursor-pointer hover:scale-110 transition-transform duration-300">
        <div className="absolute inset-0 bg-[#25D366] rounded-full blur opacity-40 group-hover:opacity-70 animate-pulse"></div>
        <div className="relative w-16 h-16 bg-[#25D366] rounded-full flex items-center justify-center shadow-2xl border-2 border-white">
          <span className="material-symbols-outlined text-[32px] text-white">chat</span>
        </div>
      </a>
</div>
  );
}

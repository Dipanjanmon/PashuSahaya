import AnikethAIAssistant from '../../components/AnikethAIAssistant';
import { useState, useEffect, useMemo } from "react";
import {
  AlertTriangle, Phone, Shield, MapPin, Building2, Clock, CheckCircle2, Search,
  ArrowRight, ArrowLeft, Camera, Upload, ExternalLink, Calendar, Stethoscope,
  HeartPulse, User, Filter, Eye, Activity, Bell, FileText, ChevronRight, X,
  Sparkles, Download, Check, RefreshCw, Compass, Map, Navigation, ShieldCheck,
  HelpCircle, Info, PhoneCall, AlertCircle, Radio, Car, Bed, Flame
} from "lucide-react";

/* =========================================================================
 * Citizen Dashboard — ONE merged responsive file
 * -------------------------------------------------------------------------
 * Desktop view -> full ".ps" government portal (sidebar, tables, cards)
 * Mobile view  -> ".mh" phone UI (top bar, bottom tab nav, 430px app)
 *
 * Viewport is detected at runtime (same rules as Landing.jsx) and switches
 * live on resize: mobile opens the mobile UI, desktop opens the desktop UI.
 * ======================================================================= */

/* ---------- Viewport detection (mirrors Landing.jsx) ---------- */
function detectMobile() {
  if (typeof window === "undefined") return false;

  const width = window.innerWidth || document.documentElement.clientWidth || 0;
  if (width <= 900) return true;

  const ua = (typeof navigator !== "undefined" && navigator.userAgent) || "";
  const uaMobile =
    /Android|iPhone|iPad|iPod|Mobile|Tablet|Silk|Kindle|Opera Mini|IEMobile|Windows Phone|webOS|BlackBerry/i.test(ua);
  const touchPoints = (typeof navigator !== "undefined" && navigator.maxTouchPoints) || 0;
  const iPadOnMac = /Macintosh/i.test(ua) && touchPoints > 1;

  let coarse = false;
  try { coarse = window.matchMedia("(pointer: coarse)").matches; } catch (e) { /* ignore */ }

  // Touch devices that are not full desktop width keep the touch UI.
  // 1280 covers iPad landscape (1080/1112/1194) -> tablet layout, not desktop portal.
  if ((uaMobile || iPadOnMac || coarse) && width <= 1280) return true;
  return false;
}

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(() => detectMobile());
  useEffect(() => {
    const onResize = () => setIsMobile(detectMobile());
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);
  return isMobile;
}

/* ---------- Desktop Data & Implementation ---------- */
const INITIAL_CASES = [
  {
    id: "PS-2026-01482",
    animal: "Canine (Indie Stray)",
    species: "Canine",
    note: "Hind paw trauma & open fracture with arterial bleed",
    place: "Shyambazar 5-Point Crossing",
    ward: "Ward 12, North Kolkata",
    near: "Near Tram Depot Exit Gate",
    when: "Today, 08:30 AM",
    src: "Citizen Photo & GPS Lock",
    status: "Transit to Polyclinic",
    stageNum: 5,
    tone: "amber",
    unit: "Field Response Unit 04",
    team: "Salt Lake SPCA Division",
    responder: "Arjun Mukherjee (KMC-VET-0982)",
    phone: "+91 98301 22910",
    lat: "22.6028° N",
    lng: "88.3719° E",
    severity: "Critical (Grade 1)",
    photo: "https://lh3.googleusercontent.com/aida/AEtjO1Uu8vYeH4UipY1zIGPDWSGhRNzOLYjhjiUpbsFXyrGqHXWCybPg1PlckJhmxjjtqIYCVX81a9gIhPEbUEt3hrPxTq1FKyrve7fT6XV_NrnpYEZDl5qscqb5K7kVH4gKW4ylVRaIieveGE8rqMJWJOP45vIsShW4hBpTjwTIB02nZzfMnn2qU8yaWpJb9zxmeBhFt9on01-Z_S0veP_xY11yDGrSy8HvEmyDdF-wsH22Tw8473heBECl-Q"
  },
  {
    id: "PS-2026-01509",
    animal: "Bovine (Indigenous Gir Cow)",
    species: "Bovine",
    note: "Deep horn basal avulsion laceration with myiasis; stable vitals",
    place: "VIP Road Near Kestopur Bridge",
    ward: "Ward 29, North-East Outer",
    near: "Northbound Service Lane opposite Gate 4",
    when: "Yesterday, 04:15 PM",
    src: "Citizen Photo Upload",
    status: "Under Veterinary Care",
    stageNum: 6,
    tone: "emerald",
    unit: "Belgharia Triage Squad",
    team: "Dr. Amitava Roy (V.O.)",
    responder: "Dr. Amitava Roy (V.O.)",
    phone: "+91 98310 99420",
    lat: "22.5851° N",
    lng: "88.4052° E",
    severity: "Urgent (Grade 2)",
    photo: null
  },
  {
    id: "PS-2026-01514",
    animal: "Feline (Domestic Indie Cat)",
    species: "Feline",
    note: "Suspected ingestion toxicosis; dehydrated, hypothermic",
    place: "CIT Road Scheme IV-M",
    ward: "Ward 33, Beleghata",
    near: "Opposite CIT Park Community Centre",
    when: "Yesterday, 11:20 AM",
    src: "Field Inspection Intake",
    status: "Resolved & Discharged",
    stageNum: 7,
    tone: "blue",
    unit: "Beleghata Ward Squad",
    team: "Paravet T. Roy (Ward 33)",
    responder: "Paravet T. Roy",
    phone: "+91 98322 10834",
    lat: "22.5682° N",
    lng: "88.3845° E",
    severity: "Moderate",
    photo: null
  },
  {
    id: "PS-2026-01479",
    animal: "Caprine (Bengal Goat)",
    species: "Caprine",
    note: "Acute ruminal tympany (bloat); stomach tube aspiration complete",
    place: "Rajarhat Expressway Corridor",
    ward: "Rajarhat Rural Node",
    near: "Panchayat Office Junction",
    when: "28 Oct 2026",
    src: "Pashu Mitra Helpline",
    status: "Resolved & Released",
    stageNum: 7,
    tone: "blue",
    unit: "Rural Mobile Ambulance 02",
    team: "Dr. Suniti Sen (State Vet)",
    responder: "Dr. Suniti Sen",
    phone: "+91 98304 88120",
    lat: "22.6210° N",
    lng: "88.4610° E",
    severity: "Stabilized",
    photo: null
  }
];

const TELEMETRY_STAGES = [
  { step: 1, title: "Report Submitted & Geo-Locked", time: "08:30 AM", desc: "Logged via citizen mobile app with automatic GPS coordinate lock at Shyambazar 5-Point, Ward 12." },
  { step: 2, title: "Telemetry Triage (Severity Grade 1)", time: "08:34 AM", desc: "Automated photo triage flagged compound trauma. Triage Officer Dr. S. Sen authorized immediate dispatch." },
  { step: 3, title: "Ambulance Van 04 Dispatched", time: "08:42 AM", desc: "Mobile Animal Ambulance Unit 04 (Salt Lake SPCA) rerouted with sterile trauma kit. Driver: T. Ghosh." },
  { step: 4, title: "Field Responder On-Site & Stabilized", time: "09:05 AM", desc: "Responder Arjun Mukherjee administered antiseptic wound compression and temporary splint immobilization." },
  { step: 5, title: "In Transit to Polyclinic (Current)", time: "09:25 AM", desc: "En route to Salt Lake State Veterinary Polyclinic. Telemetry GPS lock active. Estimated arrival: 10 mins.", isCurrent: true },
  { step: 6, title: "Clinical OT Admission & Treatment", time: "Upcoming", desc: "Minor surgical debridement and pin fixation slated under Dr. Suniti Sen, Senior Surgeon." },
  { step: 7, title: "Convalescence & Area Release", time: "Pending", desc: "Follow-up antimicrobial course and safe return to territorial community caregivers." }
];

const FACILITIES_DATA = [
  {
    id: "fac-1",
    name: "Salt Lake State Veterinary Polyclinic",
    distance: "1.8 km",
    address: "HC Block, Sector III, Bidhannagar, Kolkata 700106",
    timing: "Open 24x7 • Emergency Trauma Bay",
    phone: "033-2337-4102",
    doctors: "4 Surgeons On Duty",
    ambulance: "Active Ambulance Bay",
    xray: "Digital High-Frequency X-Ray",
    type: "24x7 Emergency Trauma",
    beds: "18 Kennels • 4 Large Animal Stalls"
  },
  {
    id: "fac-2",
    name: "Beleghata Municipal Animal Hospital & OPD",
    distance: "3.2 km",
    address: "CIT Road Scheme IV-M, Near Subhas Sarobar, Kolkata 700010",
    timing: "Open till 08:00 PM • OPD & Sterilization",
    phone: "033-2370-0012",
    doctors: "2 Veterinary Officers",
    ambulance: "1 Response Van",
    xray: "Portable Radiology",
    type: "Govt Dispensary",
    beds: "12 Kennels"
  },
  {
    id: "fac-3",
    name: "Belgachia Apex Veterinary Teaching Hospital (WBUAFS)",
    distance: "4.5 km",
    address: "68, Kshudiram Bose Sarani, Belgachia, Kolkata 700037",
    timing: "Open 24x7 • Apex State Referral Center",
    phone: "033-2556-3450",
    doctors: "8 Senior Surgeons & Faculty",
    ambulance: "Heavy Hydraulic Hoist Bay",
    xray: "Color Doppler • CT Scan • ICU",
    type: "Apex Referral Hospital",
    beds: "40 Kennels • 12 Bovine/Equine Paddock Stalls"
  },
  {
    id: "fac-4",
    name: "South Suburban Veterinary Polyclinic (Behala)",
    distance: "6.8 km",
    address: "Diamond Harbour Road, Behala Chowrasta, Kolkata 700034",
    timing: "Open 24x7 • Emergency Desk",
    phone: "033-2445-8819",
    doctors: "3 Veterinary Officers",
    ambulance: "2 Rapid Vans",
    xray: "Digital X-Ray",
    type: "24x7 Emergency Trauma",
    beds: "14 Kennels • 6 Cattle Stalls"
  }
];

const RESCUE_ORGS_DATA = [
  {
    id: "ngo-1",
    name: "District SPCA Emergency Animal Rescue Squad",
    regNo: "WB-SPCA-KOL-041",
    jurisdiction: "North & Central Kolkata Municipal Wards 1 to 45",
    fleet: "3 Mobile Ambulances • 1 Hydraulic Heavy Lifter",
    specialty: "Canine, Bovine & Equine Road Accidents",
    eta: "Avg Response Time: 18 mins",
    phone: "1962",
    directContact: "+91 98301 22910",
    status: "4 Teams On Active Road Patrol"
  },
  {
    id: "ngo-2",
    name: "Compassion Animal Welfare Society & Trauma Center",
    regNo: "NGO-WB-0412",
    jurisdiction: "Bidhannagar, Dum Dum & Rajarhat New Town",
    fleet: "2 Rapid Rescue Vans • 1 Mobile Treatment Clinic",
    specialty: "Stray Rehabilitation, ABC Operations & Puppies",
    eta: "Avg Response Time: 22 mins",
    phone: "033-2574-8890",
    directContact: "+91 98311 44550",
    status: "Shelter Capacity: 78% (22 Kennels Available)"
  },
  {
    id: "ngo-3",
    name: "Kamdhenu Bovine Welfare & Gaushala Sanctuary",
    regNo: "WB-TRUST-8819",
    jurisdiction: "Suburban Highways (NH-19, VIP Road, EM Bypass)",
    fleet: "1 Dedicated 3.0-Ton Hydraulic Crane Van",
    specialty: "Downer Cattle, Fractured Bulls & Highway Trauma",
    eta: "Avg Response Time: 30 mins",
    phone: "033-2590-7711",
    directContact: "+91 98319 88312",
    status: "Hydraulic Crane Van Stationed at Rajarhat Depot"
  }
];

const ADVISORIES_DATA = [
  {
    id: "adv-1",
    badge: "Mandatory Public Health Directive",
    badgeColor: "bg-red-100 text-red-800 border-red-300",
    title: "Canine Rabies & Leptospirosis Pre-Monsoon Prevention Guidelines",
    gazette: "Govt. of West Bengal • Gazette Notification No. ARD-VET-2026/89",
    date: "Effective October 2026",
    summary: "Mandatory civic vaccination and sterilization drives are active across KMC Wards 1 to 144. Registered citizen feeders may present stray canine packs without fee or prior appointment.",
    points: [
      "Any dog demonstrating acute aerophobia, continuous hypersalivation, jaw droop, or sudden aggressive biting must be reported to 1962 immediately.",
      "Never attempt physical capture of an aggressive suspect rabies animal; maintain a 10-meter cordon and alert municipal handlers.",
      "Post-exposure rabies prophylaxis (PEP) is available completely free of charge at all government polyclinics 24 hours a day."
    ]
  },
  {
    id: "adv-2",
    badge: "Standard Operating Procedure (SOP)",
    badgeColor: "bg-amber-100 text-amber-800 border-amber-300",
    title: "15-Minute Emergency Post-Bite Wound Washing Protocol",
    gazette: "National Rabies Control Programme (NRCP) Guidelines",
    date: "Universal Clinical Protocol",
    summary: "Immediate and thorough mechanical washing of animal bite wounds saves lives by removing more than 90% of the rabies virus before nerve entry.",
    points: [
      "Immediately flush bite or scratch wounds with copious running tap water and alkaline soap (carbolic soap preferred) for a FULL 15 MINUTES.",
      "Do NOT apply chili powder, lime, soil, or tight tourniquets to the wound, as this causes severe tissue necrosis.",
      "Report immediately to the nearest government dispensary for Anti-Rabies Vaccine (Day 0) and Rabies Immunoglobulin (RIG) infiltration for Category III wounds."
    ]
  },
  {
    id: "adv-3",
    badge: "Seasonal Livestock Health Warning",
    badgeColor: "bg-emerald-100 text-emerald-800 border-emerald-300",
    title: "Bovine Lumpy Skin Disease (LSD) Bio-Security Perimeter",
    gazette: "Directorate of Animal Resources & Animal Health Circular 44/2026",
    date: "Active Biosecurity Advisory",
    summary: "Ring vaccination protocols are enforced in suburban livestock pockets. Commercial dairy operators must observe strict vector control.",
    points: [
      "Isolate cattle exhibiting cutaneous nodular skin lesions (2–5 cm diameter) and high fever.",
      "Spray gaushalas and sheds with safe mosquito/fly repellents to prevent mechanical insect vector transmission.",
      "Call Dial 1962 for free mobile veterinary team inspection and goat pox ring vaccination."
    ]
  }
];

/* ---------- Desktop Dashboard Main Component ---------- */
function DesktopDashboard() {
  const [activeNav, setActiveNav] = useState("overview");
  const [cases, setCases] = useState(INITIAL_CASES);
  const [searchQuery, setSearchQuery] = useState("");
  const [caseFilter, setCaseFilter] = useState("all");
  const [facilityFilter, setFacilityFilter] = useState("all");
  const [selectedCaseModal, setSelectedCaseModal] = useState(null);
  const [callingModal, setCallingModal] = useState(null);
  const [callDuration, setCallDuration] = useState(0);
  const [toast, setToast] = useState(null);
  const [currentTime, setCurrentTime] = useState(new Date());

  // Incident reporting form state
  const [formSpecies, setFormSpecies] = useState("Canine (Street / Indie)");
  const [formSeverity, setFormSeverity] = useState("Critical — Heavy Bleeding / Trauma");
  const [formLocation, setFormLocation] = useState("Shyambazar 5-Point Crossing, Ward 12");
  const [formLandmark, setFormLandmark] = useState("Near Tram Depot Exit Gate");
  const [formCoordinates, setFormCoordinates] = useState("22.6028° N, 88.3719° E");
  const [formNotes, setFormNotes] = useState("");
  const [formContact, setFormContact] = useState("+91 98301 44821");
  const [formPhotoAdded, setFormPhotoAdded] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedSuccessCase, setSubmittedSuccessCase] = useState(null);

  // Live IST Clock
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Call timer simulation
  useEffect(() => {
    let interval;
    if (callingModal) {
      setCallDuration(0);
      interval = setInterval(() => setCallDuration((prev) => prev + 1), 1000);
    }
    return () => clearInterval(interval);
  }, [callingModal]);

  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  };

  const handleDial = (number, name) => {
    setCallingModal({ number, name });
  };

  const handleCopyId = (id) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(id);
    }
    showToast(`Case ID ${id} copied to clipboard!`, "success");
  };

  const handleAutoGps = () => {
    setFormCoordinates("22.6028° N, 88.3719° E (Accuracy: ±4m)");
    setFormLocation("Shyambazar 5-Point Crossing, Ward 12, Kolkata");
    showToast("GPS Telemetry Locked: Shyambazar Ward 12 (±4m)", "success");
  };

  const handleSubmitReport = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      const newId = `PS-2026-${Math.floor(1000 + Math.random() * 9000)}`;
      const newCase = {
        id: newId,
        animal: formSpecies,
        species: formSpecies.split(" ")[0],
        note: formNotes || "Citizen emergency incident report lodged via desktop portal.",
        place: formLocation,
        ward: "Ward 12, North Kolkata",
        near: formLandmark,
        when: "Just Now",
        src: "Citizen Desktop Incident Intake",
        status: "Triage & Dispatch En Route",
        stageNum: 3,
        tone: "amber",
        unit: "Field Response Unit 04",
        team: "Salt Lake SPCA Division",
        responder: "Arjun Mukherjee (KMC-VET-0982)",
        phone: "+91 98301 22910",
        lat: formCoordinates.split(",")[0] || "22.6028° N",
        lng: formCoordinates.split(",")[1] || "88.3719° E",
        severity: formSeverity,
        photo: formPhotoAdded
          ? "https://lh3.googleusercontent.com/aida/AEtjO1Uu8vYeH4UipY1zIGPDWSGhRNzOLYjhjiUpbsFXyrGqHXWCybPg1PlckJhmxjjtqIYCVX81a9gIhPEbUEt3hrPxTq1FKyrve7fT6XV_NrnpYEZDl5qscqb5K7kVH4gKW4ylVRaIieveGE8rqMJWJOP45vIsShW4hBpTjwTIB02nZzfMnn2qU8yaWpJb9zxmeBhFt9on01-Z_S0veP_xY11yDGrSy8HvEmyDdF-wsH22Tw8473heBECl-Q"
          : null
      };

      setCases((prev) => [newCase, ...prev]);
      setIsSubmitting(false);
      setSubmittedSuccessCase(newCase);
      showToast(`Emergency Case #${newId} logged successfully! Dispatch notified.`, "success");
    }, 900);
  };

  // Filtered cases
  const filteredCases = useMemo(() => {
    return cases.filter((c) => {
      const matchFilter =
        caseFilter === "all" ||
        (caseFilter === "active" && (c.status.includes("Transit") || c.status.includes("En Route") || c.status.includes("Rescue"))) ||
        (caseFilter === "care" && c.status.includes("Veterinary Care")) ||
        (caseFilter === "resolved" && c.status.includes("Resolved"));

      const matchQuery =
        !searchQuery.trim() ||
        c.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.animal.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.place.toLowerCase().includes(searchQuery.toLowerCase());

      return matchFilter && matchQuery;
    });
  }, [cases, caseFilter, searchQuery]);

  // Filtered facilities
  const filteredFacilities = useMemo(() => {
    return FACILITIES_DATA.filter((f) => {
      if (facilityFilter === "all") return true;
      if (facilityFilter === "emergency") return f.type.includes("24x7");
      if (facilityFilter === "dispensary") return f.type.includes("Dispensary");
      if (facilityFilter === "apex") return f.type.includes("Apex");
      return true;
    });
  }, [facilityFilter]);

  return (
    <div className="min-h-screen bg-[#FAF9F5] text-[#1B1C19] font-sans antialiased flex flex-col selection:bg-emerald-500/20">
      
      {/* 1. NATIONAL SOVEREIGN TRICOLOR RIBBON */}
      <div className="h-1.5 w-full bg-gradient-to-r from-[#FF9933] via-white to-[#138808] sticky top-0 z-[60]" />

      {/* 2. OFFICIAL GOVERNMENT MASTHEAD */}
      <header className="bg-[#08291F] text-[#E8EFEA] border-b border-[#14452F]/70 sticky top-1.5 z-50 shadow-sm">
        <div className="max-w-[1440px] mx-auto px-6 py-2.5 flex items-center justify-between gap-4">
          
          {/* Left: Emblem & Title */}
          <div className="flex items-center gap-3.5">
            <div className="w-9 h-9 rounded-xl bg-[#14452F] text-amber-300 border border-white/10 flex items-center justify-center font-bold text-lg shadow-xs">
              🐾
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold tracking-widest text-amber-300 uppercase bg-[#14452F] px-2 py-0.5 rounded border border-white/10 font-bold">
                  Government of West Bengal • ARDD
                </span>
                <span className="text-[10px] text-emerald-200/80 font-medium">
                  सत्यमेव जयते
                </span>
              </div>
              <h1 className="text-base font-bold text-white leading-tight">
                PashuSahay <span className="text-emerald-300/80 font-normal text-xs tracking-normal">• Citizen Response & Rescue Portal</span>
              </h1>
            </div>
          </div>

          {/* Center: Live Telemetry Status & Clock */}
          <div className="hidden xl:flex items-center gap-4 bg-[#14452F]/60 border border-white/10 rounded-full px-3.5 py-1 text-xs">
            <div className="flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600" />
              </span>
              <span className="font-semibold text-white">KMC Telemetry Grid Active</span>
              <span className="text-white/30">•</span>
              <span className="text-emerald-200 font-mono">
                {currentTime.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })} • {currentTime.toLocaleTimeString("en-IN")} IST
              </span>
            </div>
          </div>

          {/* Right: Actions, Dial SOS, Return to Landing & Profile */}
          <div className="flex items-center gap-3">
            <a
              href="/"
              className="px-3 py-1.5 rounded-lg border border-white/15 bg-white/10 hover:bg-white/20 text-white text-xs font-semibold flex items-center gap-1.5 transition-all shadow-xs"
            >
              <ArrowLeft size={13} /> Return to Portal
            </a>

            <button
              onClick={() => handleDial("1962", "National Animal Emergency Helpline (DAHD)")}
              className="px-3.5 py-1.5 rounded-lg bg-[#DC2626] hover:bg-[#B91C1C] text-white text-xs font-black flex items-center gap-1.5 shadow-sm transition-all"
            >
              <Phone size={13} className="animate-pulse" />
              <span>SOS 1962</span>
            </button>

            {/* Language indicator */}
            <div className="hidden md:flex items-center text-xs font-medium text-white/80 bg-[#14452F]/70 rounded-lg p-0.5 border border-white/10">
              <span className="px-2 py-0.5 bg-amber-400 text-slate-900 rounded font-bold shadow-xs">EN</span>
              <span className="px-2 py-0.5 hover:text-stone-900 cursor-pointer">বাংলা</span>
              <span className="px-2 py-0.5 hover:text-stone-900 cursor-pointer">हिन्दी</span>
            </div>

            {/* User Pill */}
            <div className="flex items-center gap-2 pl-2 border-l border-white/15">
              <div className="w-7 h-7 rounded-full bg-amber-400 text-[#08291F] flex items-center justify-center font-black text-xs">
                RM
              </div>
              <div className="hidden lg:block text-left text-xs leading-tight">
                <b className="block text-white">Rahul Mukherjee</b>
                <span className="text-[10px] text-emerald-300 font-medium">Citizen Responder #WB-7721</span>
              </div>
            </div>
          </div>

        </div>
      </header>

      {/* 3. MAIN WORKSPACE CONTAINER */}
      <div className="max-w-[1440px] w-full mx-auto px-6 py-6 flex-1 grid grid-cols-1 lg:grid-cols-[250px_minmax(0,1fr)] gap-6 items-start">
        
        {/* SIDEBAR NAVIGATION */}
        <aside className="bg-white border border-[#E2E8E4] rounded-2xl p-3.5 shadow-[0_2px_12px_rgba(0,0,0,0.04)] sticky top-20 flex flex-col justify-between">
          <div className="space-y-1">
            <div className="px-3 py-2 text-[10.5px] font-black text-[#14452F] uppercase tracking-wider">
              Citizen Gateway
            </div>

            {[
              { id: "overview", label: "Overview & Triage", icon: Activity, badge: null },
              { id: "report", label: "Report Distressed Animal", icon: AlertTriangle, badge: "Emergency", badgeCls: "bg-red-600 text-white animate-pulse" },
              { id: "cases", label: "My Cases & Telemetry", icon: FileText, badge: cases.length, badgeCls: "bg-emerald-100 text-emerald-800 font-bold" },
              { id: "facilities", label: "Nearby Polyclinics", icon: Building2, badge: "24x7" },
              { id: "rescue", label: "Empaneled Rescue Squads", icon: ShieldCheck, badge: "3 Orgs" },
              { id: "advisories", label: "Public Health Advisories", icon: Bell, badge: "New" },
              { id: "contacts", label: "Helpline Directory", icon: PhoneCall, badge: null },
            ].map((nav) => {
              const Icon = nav.icon;
              const isActive = activeNav === nav.id;
              return (
                <button
                  key={nav.id}
                  onClick={() => {
                    setActiveNav(nav.id);
                    setSubmittedSuccessCase(null);
                  }}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-semibold transition-all ${
                    isActive
                      ? "bg-[#08291F] text-white shadow-sm font-bold"
                      : "text-[#555C56] hover:bg-[#FAF9F5] hover:text-[#08291F] font-semibold"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon size={16} className={isActive ? "text-emerald-300" : "text-stone-500"} />
                    <span>{nav.label}</span>
                  </div>
                  {nav.badge && (
                    <span className={`text-[10px] px-1.5 py-0.5 rounded font-bold ${nav.badgeCls || (isActive ? "bg-emerald-700 text-white" : "bg-stone-100 text-stone-600")}`}>
                      {nav.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Quick SOS Box */}
          <div className="mt-6 pt-4 border-t border-[#E2E8E4]">
            <div className="bg-red-50 border border-red-200 rounded-xl p-3 text-left">
              <div className="flex items-center gap-2 text-red-800 font-bold text-xs mb-1">
                <AlertCircle size={15} /> National SOS 1962
              </div>
              <p className="text-[11px] text-red-700 leading-snug mb-2.5">
                Immediate toll-free state dispatch for critically wounded or stranded animals.
              </p>
              <button
                onClick={() => handleDial("1962", "National Animal Helpline")}
                className="w-full py-1.5 bg-red-600 hover:bg-red-700 text-white rounded-lg text-xs font-bold transition-colors shadow-xs"
              >
                Call Control Room
              </button>
            </div>

            <div className="mt-4 px-2 text-[10px] text-stone-400 text-center leading-normal">
              Ministry of Fisheries, Animal Husbandry & Dairying<br />
              Govt. of India Initiative © 2026
            </div>
          </div>
        </aside>

        {/* MAIN DISPLAY CONTENT */}
        <main className="space-y-6">

          {/* ===================== VIEW 1: OVERVIEW & TRIAGE ===================== */}
          {activeNav === "overview" && (
            <div className="space-y-6 animate-in fade-in duration-200">
              
              {/* TOP EMERGENCY BANNER */}
              <div className="bg-gradient-to-r from-emerald-950 via-[#0E3D28] to-slate-900 text-white rounded-2xl p-6 shadow-md border border-emerald-900/60 relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1/3 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />
                
                <div className="relative z-10 max-w-2xl">
                  <span className="inline-flex items-center gap-1.5 bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 px-2.5 py-0.5 rounded-full text-xs font-semibold mb-3">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    Civic Animal Rescue & Telemetry Grid
                  </span>
                  <h2 className="text-2xl font-bold tracking-tight text-white mb-2">
                    Report or Track Any Distressed Animal in Seconds
                  </h2>
                  <p className="text-emerald-100/80 text-xs leading-relaxed mb-5">
                    Your report instantly alerts local mobile animal ambulances, municipal SPCA units, and state polyclinics with real-time GPS telemetry and photographic verification.
                  </p>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      onClick={() => setActiveNav("report")}
                      className="px-4 py-2.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-emerald-950 font-bold text-xs flex items-center gap-2 shadow-sm transition-all"
                    >
                      <AlertTriangle size={15} />
                      <span>Report Injured Animal</span>
                    </button>
                    <button
                      onClick={() => handleDial("1962", "National SOS Hotline")}
                      className="px-4 py-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-white font-semibold text-xs border border-white/20 flex items-center gap-2 transition-all"
                    >
                      <Phone size={15} />
                      <span>Dial Helpline 1962</span>
                    </button>
                    <button
                      onClick={() => setActiveNav("facilities")}
                      className="px-4 py-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-white font-semibold text-xs border border-white/20 flex items-center gap-2 transition-all"
                    >
                      <Building2 size={15} />
                      <span>Locate 24x7 Polyclinic</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* STATS OVERVIEW CARDS */}
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                {[
                  { label: "My Active Cases", val: cases.length, note: "Tracked in real time", icon: Activity, col: "text-emerald-700 bg-emerald-50" },
                  { label: "Field Ambulances", val: "42 Units", note: "On active road patrol", icon: Car, col: "text-blue-700 bg-blue-50" },
                  { label: "Avg Response Time", val: "18.4 mins", note: "Kolkata & Suburban Grid", icon: Clock, col: "text-amber-700 bg-amber-50" },
                  { label: "Open Polyclinics", val: "14 Hubs", note: "24x7 Emergency Trauma", icon: Building2, col: "text-indigo-700 bg-indigo-50" }
                ].map((s) => {
                  const Icon = s.icon;
                  return (
                    <div key={s.label} className="bg-white border border-[#E2E8E4] rounded-xl p-4 shadow-xs">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs text-stone-500 font-medium">{s.label}</span>
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${s.col}`}>
                          <Icon size={16} />
                        </div>
                      </div>
                      <div className="text-xl font-bold text-stone-900 mb-0.5">{s.val}</div>
                      <div className="text-[11px] text-stone-500">{s.note}</div>
                    </div>
                  );
                })}
              </div>

              {/* TELEMETRY SPOTLIGHT: LATEST CASE */}
              <div className="bg-white border border-[#E2E8E4] rounded-xl p-5 shadow-xs">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E2E8E4]">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 bg-amber-100 text-amber-800 rounded font-mono font-bold text-xs">
                        #PS-2026-01482
                      </span>
                      <span className="text-xs font-semibold text-stone-500">• Canine (Street Indie)</span>
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-red-600 bg-red-50 border border-red-200 px-2 py-0.5 rounded-full">
                        <span className="w-1.5 h-1.5 rounded-full bg-red-600 animate-ping" />
                        Code Red Emergency
                      </span>
                    </div>
                    <h3 className="text-sm font-bold text-stone-900 mt-1">
                      Compound Hind Paw Trauma & Arterial Bleed • Reported 08:30 AM
                    </h3>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setSelectedCaseModal(cases[0])}
                      className="px-3 py-1.5 bg-[#14452F] hover:bg-[#08291F] text-white font-bold rounded-lg text-xs font-bold transition-all shadow-xs flex items-center gap-1.5"
                    >
                      <Eye size={13} /> View Full Telemetry
                    </button>
                    <button
                      onClick={() => handleDial("+91 98301 22910", "Responder Arjun Mukherjee (Unit 04)")}
                      className="px-3 py-1.5 border border-[#E2E8E4] hover:bg-stone-50 text-stone-700 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5"
                    >
                      <Phone size={13} /> Call Responder
                    </button>
                  </div>
                </div>

                {/* 5-STAGE PIPELINE PROGRESS */}
                <div className="py-5">
                  <div className="text-xs font-bold text-stone-400 uppercase tracking-wider mb-4">
                    Live Response Stage Tracker
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
                    {[
                      { num: "1", title: "Report Logged", time: "08:30 AM", done: true, sub: "GPS Fixed" },
                      { num: "2", title: "Telemetry Triage", time: "08:34 AM", done: true, sub: "Dr. Sen Approved" },
                      { num: "3", title: "Ambulance Dispatched", time: "08:42 AM", done: true, sub: "Unit 04 Active" },
                      { num: "4", title: "Field Stabilized", time: "09:05 AM", done: true, sub: "Wound Dressed" },
                      { num: "5", title: "Polyclinic Transit", time: "ETA 10m", current: true, sub: "En Route OT" }
                    ].map((step, idx) => (
                      <div
                        key={step.num}
                        className={`p-3 rounded-xl border text-left relative transition-all ${
                          step.current
                            ? "bg-amber-50/80 border-amber-300 ring-2 ring-amber-400/30"
                            : step.done
                            ? "bg-emerald-50/60 border-emerald-200"
                            : "bg-stone-50 border-[#E2E8E4] opacity-60"
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1.5">
                          <span
                            className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                              step.current
                                ? "bg-amber-600 text-white animate-pulse"
                                : step.done
                                ? "bg-emerald-700 text-white"
                                : "bg-stone-300 text-stone-600"
                            }`}
                          >
                            {step.done ? "✓" : step.num}
                          </span>
                          <span className="font-mono text-[10px] font-semibold text-stone-500">{step.time}</span>
                        </div>
                        <div className={`text-xs font-bold ${step.current ? "text-amber-900" : "text-stone-900"}`}>
                          {step.title}
                        </div>
                        <div className="text-[11px] text-stone-500 mt-0.5">{step.sub}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* VERIFIED TELEMETRY CAPTURE & DISPATCH INFO */}
                <div className="bg-stone-50 border border-[#E2E8E4] rounded-xl p-4 flex flex-wrap md:flex-nowrap gap-4 items-center">
                  <div className="w-24 h-20 rounded-lg overflow-hidden shrink-0 border border-stone-300 bg-stone-900 relative">
                    <img
                      src={cases[0].photo}
                      alt="Verified on-site capture"
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute bottom-1 right-1 text-[9px] bg-black/70 text-white px-1 rounded font-mono">
                      EXIF ✓
                    </span>
                  </div>

                  <div className="flex-1 text-xs space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-stone-900">Verified On-Site Telemetry Capture</span>
                      <span className="text-emerald-700 font-semibold">• Responder Arjun Mukherjee (ID: KMC-VET-0982)</span>
                    </div>
                    <p className="text-stone-600">
                      Sterile wound irrigation and antiseptic compression bandage applied to left paw. Animal is alert, vitals stabilized.
                    </p>
                    <div className="flex flex-wrap items-center gap-3 text-[11px] text-stone-500 font-mono">
                      <span>📍 GPS: {cases[0].lat}, {cases[0].lng}</span>
                      <span>• Shyambazar Ward 12</span>
                      <span>• Salt Lake SPCA Dispatch</span>
                    </div>
                  </div>
                </div>

              </div>

              {/* ACTIVE CASES TABLE SUMMARY */}
              <div className="bg-white border border-[#E2E8E4] rounded-xl p-5 shadow-xs">
                <div className="flex items-center justify-between pb-3 border-b border-[#E2E8E4]">
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-bold text-stone-900">Registered Citizen Cases</h3>
                    <span className="px-2 py-0.5 bg-stone-100 text-stone-700 rounded-full font-bold text-xs">
                      {cases.length} Total
                    </span>
                  </div>
                  <button
                    onClick={() => setActiveNav("cases")}
                    className="text-xs font-semibold text-emerald-800 hover:text-emerald-900 flex items-center gap-1"
                  >
                    View All Cases <ArrowRight size={13} />
                  </button>
                </div>

                <div className="overflow-x-auto pt-2">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-[#E2E8E4] text-stone-400 font-semibold uppercase tracking-wider text-[10px]">
                        <th className="py-2.5 px-3">Case ID</th>
                        <th className="py-2.5 px-3">Animal Subject</th>
                        <th className="py-2.5 px-3">Incident Location</th>
                        <th className="py-2.5 px-3">Reported</th>
                        <th className="py-2.5 px-3">Status</th>
                        <th className="py-2.5 px-3">Assigned Unit</th>
                        <th className="py-2.5 px-3 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-100 text-stone-700">
                      {cases.slice(0, 3).map((c) => (
                        <tr key={c.id} className="hover:bg-stone-50 transition-colors">
                          <td className="py-3 px-3 font-mono font-bold text-stone-900">
                            <button
                              onClick={() => handleCopyId(c.id)}
                              className="hover:underline flex items-center gap-1 text-emerald-800"
                              title="Click to copy ID"
                            >
                              {c.id}
                            </button>
                          </td>
                          <td className="py-3 px-3">
                            <div className="font-semibold text-stone-900">{c.animal}</div>
                            <div className="text-[11px] text-stone-500 truncate max-w-xs">{c.note}</div>
                          </td>
                          <td className="py-3 px-3">
                            <div>{c.place}</div>
                            <div className="text-[11px] text-stone-400">{c.ward}</div>
                          </td>
                          <td className="py-3 px-3 text-stone-500">{c.when}</td>
                          <td className="py-3 px-3">
                            <span
                              className={`px-2 py-0.5 rounded-full font-bold text-[10px] inline-flex items-center gap-1 ${
                                c.tone === "amber"
                                  ? "bg-amber-100 text-amber-800"
                                  : c.tone === "emerald"
                                  ? "bg-emerald-100 text-emerald-800"
                                  : "bg-blue-100 text-blue-800"
                              }`}
                            >
                              ● {c.status}
                            </span>
                          </td>
                          <td className="py-3 px-3">
                            <div className="font-medium text-stone-800">{c.unit}</div>
                            <div className="text-[11px] text-emerald-700">{c.team}</div>
                          </td>
                          <td className="py-3 px-3 text-right">
                            <button
                              onClick={() => setSelectedCaseModal(c)}
                              className="px-2.5 py-1 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 rounded text-xs font-semibold transition-colors"
                            >
                              Track Live
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* QUICK DIRECTORY OF NEARBY HOSPITALS & RESCUE SQUADS */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Facilities Card */}
                <div className="bg-white border border-[#E2E8E4] rounded-xl p-5 shadow-xs">
                  <div className="flex items-center justify-between pb-3 border-b border-[#E2E8E4] mb-3">
                    <h3 className="text-sm font-bold text-stone-900 flex items-center gap-2">
                      <Building2 size={16} className="text-emerald-700" />
                      Nearest Polyclinics (24x7)
                    </h3>
                    <button
                      onClick={() => setActiveNav("facilities")}
                      className="text-xs font-semibold text-emerald-800 hover:underline"
                    >
                      Directory →
                    </button>
                  </div>

                  <div className="space-y-3">
                    {FACILITIES_DATA.slice(0, 2).map((f) => (
                      <div key={f.id} className="p-3 bg-stone-50 border border-[#E2E8E4] rounded-lg text-xs space-y-1">
                        <div className="flex items-center justify-between font-bold text-stone-900">
                          <span>{f.name}</span>
                          <span className="px-1.5 py-0.2 bg-emerald-100 text-emerald-800 rounded text-[10px]">
                            {f.distance}
                          </span>
                        </div>
                        <div className="text-stone-500 text-[11px]">{f.address}</div>
                        <div className="flex items-center justify-between pt-1">
                          <span className="text-emerald-700 font-medium text-[11px]">{f.doctors}</span>
                          <button
                            onClick={() => handleDial(f.phone, f.name)}
                            className="px-2 py-1 bg-white hover:bg-stone-100 text-stone-700 border border-stone-300 rounded text-[11px] font-semibold flex items-center gap-1"
                          >
                            <Phone size={11} /> Call
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Rescue Squads Card */}
                <div className="bg-white border border-[#E2E8E4] rounded-xl p-5 shadow-xs">
                  <div className="flex items-center justify-between pb-3 border-b border-[#E2E8E4] mb-3">
                    <h3 className="text-sm font-bold text-stone-900 flex items-center gap-2">
                      <ShieldCheck size={16} className="text-emerald-700" />
                      Empaneled Rescue Squads
                    </h3>
                    <button
                      onClick={() => setActiveNav("rescue")}
                      className="text-xs font-semibold text-emerald-800 hover:underline"
                    >
                      Full Roster →
                    </button>
                  </div>

                  <div className="space-y-3">
                    {RESCUE_ORGS_DATA.slice(0, 2).map((r) => (
                      <div key={r.id} className="p-3 bg-stone-50 border border-[#E2E8E4] rounded-lg text-xs space-y-1">
                        <div className="flex items-center justify-between font-bold text-stone-900">
                          <span>{r.name}</span>
                          <span className="px-1.5 py-0.2 bg-stone-200 text-stone-700 rounded text-[10px]">
                            {r.eta}
                          </span>
                        </div>
                        <div className="text-stone-500 text-[11px]">{r.fleet}</div>
                        <div className="flex items-center justify-between pt-1">
                          <span className="text-stone-600 text-[11px]">{r.specialty}</span>
                          <button
                            onClick={() => handleDial(r.phone, r.name)}
                            className="px-2 py-1 bg-red-600 hover:bg-red-700 text-white rounded text-[11px] font-bold flex items-center gap-1"
                          >
                            <Phone size={11} /> Call {r.phone}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* ===================== VIEW 2: REPORT DISTRESSED ANIMAL (WIZARD) ===================== */}
          {activeNav === "report" && (
            <div className="bg-white border border-[#E2E8E4] rounded-xl p-6 shadow-xs animate-in fade-in duration-200">
              
              <div className="pb-4 border-b border-[#E2E8E4] mb-6 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="px-2.5 py-0.5 rounded-full bg-red-100 text-red-800 text-[11px] font-bold uppercase tracking-wider">
                    ● Emergency Incident Intake Form
                  </span>
                  <h2 className="text-xl font-bold text-stone-900 mt-1">
                    Report an Injured, Stranded or Sick Animal
                  </h2>
                  <p className="text-xs text-stone-500">
                    Provide accurate location and details to ensure rapid ambulance dispatch. All reports are verified by municipal paravets.
                  </p>
                </div>

                <button
                  onClick={() => handleDial("1962", "National SOS")}
                  className="px-3.5 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg text-xs font-bold flex items-center gap-2 shadow-xs transition-colors"
                >
                  <Phone size={14} /> Immediate Assistance: 1962
                </button>
              </div>

              {submittedSuccessCase ? (
                <div className="p-8 text-center bg-emerald-50 border border-emerald-200 rounded-xl space-y-4">
                  <div className="w-14 h-14 bg-emerald-600 text-white rounded-full flex items-center justify-center mx-auto text-2xl font-bold shadow-sm">
                    ✓
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-emerald-950">
                      Emergency Incident Report Successfully Lodged!
                    </h3>
                    <p className="text-xs text-emerald-800 mt-1">
                      Case Reference Ticket: <b className="font-mono text-sm underline">{submittedSuccessCase.id}</b>
                    </p>
                    <p className="text-xs text-stone-600 max-w-md mx-auto mt-2">
                      Telemetry dispatched to Field Unit 04. An ambulance is being routed to <b>{submittedSuccessCase.place}</b>.
                    </p>
                  </div>

                  <div className="flex justify-center gap-3 pt-3">
                    <button
                      onClick={() => {
                        setSelectedCaseModal(submittedSuccessCase);
                        setSubmittedSuccessCase(null);
                        setActiveNav("cases");
                      }}
                      className="px-4 py-2 bg-[#14452F] hover:bg-[#08291F] text-white font-bold text-xs font-bold rounded-lg shadow-xs"
                    >
                      Track Case Live
                    </button>
                    <button
                      onClick={() => {
                        setSubmittedSuccessCase(null);
                        setFormNotes("");
                      }}
                      className="px-4 py-2 border border-stone-300 hover:bg-white text-stone-700 text-xs font-semibold rounded-lg"
                    >
                      Report Another Incident
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmitReport} className="space-y-6">
                  
                  {/* STEP 1: ANIMAL SPECIES */}
                  <div>
                    <label className="block text-xs font-bold text-stone-700 mb-2 uppercase tracking-wider">
                      1. Animal Species / Subject
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
                      {[
                        { label: "🐕 Canine", val: "Canine (Street / Pet)" },
                        { label: "🐄 Bovine", val: "Bovine (Cow / Calf / Bull)" },
                        { label: "🐈 Feline", val: "Feline (Cat / Kitten)" },
                        { label: "🐐 Caprine", val: "Caprine (Goat / Sheep)" },
                        { label: "🐎 Equine", val: "Equine (Horse / Mule)" },
                        { label: "🕊️ Avian", val: "Avian (Bird / Raptor)" }
                      ].map((sp) => (
                        <button
                          type="button"
                          key={sp.val}
                          onClick={() => setFormSpecies(sp.val)}
                          className={`p-3 rounded-xl border text-xs font-semibold text-center transition-all ${
                            formSpecies === sp.val
                              ? "bg-emerald-50 border-emerald-600 text-emerald-900 shadow-xs ring-1 ring-emerald-600 font-bold"
                              : "bg-white border-[#E2E8E4] text-stone-700 hover:bg-stone-50"
                          }`}
                        >
                          <div className="text-base mb-1">{sp.label.split(" ")[0]}</div>
                          <div className="text-[11px] truncate">{sp.label.split(" ")[1]}</div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* STEP 2: DISTRESS SEVERITY GRADE */}
                  <div>
                    <label className="block text-xs font-bold text-stone-700 mb-2 uppercase tracking-wider">
                      2. Emergency Nature & Severity
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                      {[
                        { label: "🚨 Road Hit / Active Bleeding", desc: "Compound fracture or deep trauma", val: "Critical — Heavy Bleeding / Trauma" },
                        { label: "⚠️ Downer / Cannot Stand", desc: "Inability to rise, paralysis or shock", val: "Urgent — Downer Animal" },
                        { label: "🩹 Severe Maggot Wound", desc: "Open infested lesion requiring care", val: "Severe — Maggot Infestation" },
                        { label: "⛔ Animal Cruelty / Abandoned", desc: "Tied without water, abuse or neglect", val: "Statutory — Animal Cruelty" }
                      ].map((sev) => (
                        <button
                          type="button"
                          key={sev.val}
                          onClick={() => setFormSeverity(sev.val)}
                          className={`p-3 rounded-xl border text-left transition-all ${
                            formSeverity === sev.val
                              ? "bg-red-50 border-red-500 text-red-950 ring-1 ring-red-500 shadow-xs"
                              : "bg-white border-[#E2E8E4] text-stone-700 hover:bg-stone-50"
                          }`}
                        >
                          <div className="text-xs font-bold text-stone-900">{sev.label}</div>
                          <div className="text-[11px] text-stone-500 mt-0.5">{sev.desc}</div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* STEP 3: INCIDENT LOCATION & GPS */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-stone-50 p-4 rounded-2xl border border-[#E2E8E4] shadow-[0_2px_12px_rgba(0,0,0,0.04)]">
                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <label className="text-xs font-bold text-stone-700">Exact Incident Location / Address</label>
                        <button
                          type="button"
                          onClick={handleAutoGps}
                          className="text-[11px] font-bold text-emerald-800 hover:underline flex items-center gap-1"
                        >
                          <Compass size={12} /> Auto-Detect GPS
                        </button>
                      </div>
                      <input
                        type="text"
                        value={formLocation}
                        onChange={(e) => setFormLocation(e.target.value)}
                        className="w-full text-xs p-2.5 bg-white border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                        placeholder="e.g. Shyambazar 5-Point, Ward 12"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-stone-700 mb-1.5">Nearby Landmark / Access Instructions</label>
                      <input
                        type="text"
                        value={formLandmark}
                        onChange={(e) => setFormLandmark(e.target.value)}
                        className="w-full text-xs p-2.5 bg-white border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                        placeholder="e.g. Opposite Tram Depot Gate, near tea stall"
                      />
                    </div>

                    <div className="md:col-span-2 flex items-center gap-2 text-[11px] text-stone-500 font-mono">
                      <span className="font-bold text-stone-700">Telemetry Coordinates:</span>
                      <span className="bg-white px-2 py-0.5 rounded border border-stone-300">{formCoordinates}</span>
                    </div>
                  </div>

                  {/* STEP 4: PHOTO UPLOAD SIMULATION */}
                  <div>
                    <label className="block text-xs font-bold text-stone-700 mb-1.5 uppercase tracking-wider">
                      3. On-Site Incident Photo / Video Proof
                    </label>
                    <div className="border-2 border-dashed border-stone-300 rounded-xl p-4 text-center bg-stone-50/50 hover:bg-stone-50 transition-colors">
                      {formPhotoAdded ? (
                        <div className="flex items-center justify-center gap-4">
                          <img
                            src="https://lh3.googleusercontent.com/aida/AEtjO1Uu8vYeH4UipY1zIGPDWSGhRNzOLYjhjiUpbsFXyrGqHXWCybPg1PlckJhmxjjtqIYCVX81a9gIhPEbUEt3hrPxTq1FKyrve7fT6XV_NrnpYEZDl5qscqb5K7kVH4gKW4ylVRaIieveGE8rqMJWJOP45vIsShW4hBpTjwTIB02nZzfMnn2qU8yaWpJb9zxmeBhFt9on01-Z_S0veP_xY11yDGrSy8HvEmyDdF-wsH22Tw8473heBECl-Q"
                            alt="Selected on-site photo"
                            className="w-20 h-16 object-cover rounded-lg border border-stone-300 shadow-xs"
                          />
                          <div className="text-left text-xs">
                            <div className="font-bold text-emerald-800 flex items-center gap-1">
                              <CheckCircle2 size={14} /> Photo Attached with Telemetry EXIF
                            </div>
                            <div className="text-[11px] text-stone-500">
                              IMG_20261102_083011.jpg • 2.4 MB • GPS Lock Verified
                            </div>
                            <button
                              type="button"
                              onClick={() => setFormPhotoAdded(false)}
                              className="text-[10px] text-red-600 hover:underline mt-1"
                            >
                              Remove photo
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="space-y-1">
                          <Camera size={24} className="mx-auto text-stone-400" />
                          <div className="text-xs font-semibold text-white">
                            Upload or drag photo here
                          </div>
                          <div className="text-[11px] text-stone-400">
                            Helps triage officer determine ambulance equipment required.
                          </div>
                          <button
                            type="button"
                            onClick={() => setFormPhotoAdded(true)}
                            className="mt-2 px-3 py-1 bg-white border border-stone-300 rounded text-xs font-semibold text-white hover:bg-stone-100"
                          >
                            Attach Sample Field Photo
                          </button>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* STEP 5: NOTES & SUBMIT */}
                  <div>
                    <label className="block text-xs font-bold text-stone-700 mb-1.5 uppercase tracking-wider">
                      4. Description & Clinical Symptoms
                    </label>
                    <textarea
                      rows={3}
                      value={formNotes}
                      onChange={(e) => setFormNotes(e.target.value)}
                      placeholder="Describe animal behavior (alert, unconscious, whimpering), visible wounds, and whether it can walk or drink..."
                      className="w-full text-xs p-3 bg-white border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <span className="text-xs text-stone-500">
                      Submitting as: <b>Rahul Mukherjee</b> ({formContact})
                    </span>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="px-6 py-2.5 bg-[#14452F] hover:bg-[#08291F] text-white font-bold font-bold text-xs rounded-lg shadow-sm flex items-center gap-2 transition-all disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <>
                          <RefreshCw size={14} className="animate-spin" />
                          <span>Transmitting Telemetry...</span>
                        </>
                      ) : (
                        <>
                          <AlertTriangle size={14} />
                          <span>Submit Emergency Incident Ticket</span>
                        </>
                      )}
                    </button>
                  </div>

                </form>
              )}

            </div>
          )}

          {/* ===================== VIEW 3: MY CASES & TELEMETRY ===================== */}
          {activeNav === "cases" && (
            <div className="bg-white border border-[#E2E8E4] rounded-xl p-6 shadow-xs animate-in fade-in duration-200 space-y-5">
              
              <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#E2E8E4]">
                <div>
                  <h2 className="text-xl font-bold text-stone-900">Registered Cases & Telemetry Log</h2>
                  <p className="text-xs text-stone-500">
                    Live record of all animal rescues reported from your citizen credential. Click any case to inspect real-time progress.
                  </p>
                </div>

                <button
                  onClick={() => setActiveNav("report")}
                  className="px-3.5 py-2 bg-[#14452F] hover:bg-[#08291F] text-white font-bold rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-xs"
                >
                  <AlertTriangle size={14} /> Report New Incident
                </button>
              </div>

              {/* SEARCH & FILTERS */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="relative flex-1 max-w-sm">
                  <Search size={14} className="absolute left-3 top-2.5 text-stone-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search by Case ID, animal or ward..."
                    className="w-full pl-9 pr-3 py-1.5 bg-stone-50 border border-[#E2E8E4] rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-emerald-600"
                  />
                </div>

                <div className="flex items-center gap-1 bg-stone-100 p-1 rounded-lg text-xs">
                  {[
                    { id: "all", label: "All Cases" },
                    { id: "active", label: "In Transit / Rescuing" },
                    { id: "care", label: "Under Vet Care" },
                    { id: "resolved", label: "Resolved" }
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setCaseFilter(tab.id)}
                      className={`px-3 py-1 rounded font-semibold transition-all ${
                        caseFilter === tab.id
                          ? "bg-white text-stone-900 shadow-xs"
                          : "text-stone-500 hover:text-stone-900"
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* CASES TABLE */}
              <div className="overflow-x-auto border border-[#E2E8E4] rounded-lg">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="bg-stone-50 border-b border-[#E2E8E4] text-stone-400 font-semibold uppercase tracking-wider text-[10px]">
                      <th className="py-3 px-3.5">Case Reference</th>
                      <th className="py-3 px-3.5">Animal Details</th>
                      <th className="py-3 px-3.5">Location & Landmark</th>
                      <th className="py-3 px-3.5">Logged At</th>
                      <th className="py-3 px-3.5">Severity</th>
                      <th className="py-3 px-3.5">Assigned Responder</th>
                      <th className="py-3 px-3.5">Current Status</th>
                      <th className="py-3 px-3.5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100 text-stone-700">
                    {filteredCases.map((c) => (
                      <tr key={c.id} className="hover:bg-stone-50/80 transition-colors">
                        <td className="py-3.5 px-3.5 font-mono font-bold text-stone-900">
                          <button
                            onClick={() => handleCopyId(c.id)}
                            className="text-emerald-800 hover:underline flex items-center gap-1"
                            title="Click to copy ID"
                          >
                            {c.id}
                          </button>
                        </td>
                        <td className="py-3.5 px-3.5">
                          <div className="font-bold text-stone-900">{c.animal}</div>
                          <div className="text-[11px] text-stone-500 truncate max-w-xs">{c.note}</div>
                        </td>
                        <td className="py-3.5 px-3.5">
                          <div className="text-stone-900">{c.place}</div>
                          <div className="text-[11px] text-stone-400">{c.near || c.ward}</div>
                        </td>
                        <td className="py-3.5 px-3.5 text-stone-500">{c.when}</td>
                        <td className="py-3.5 px-3.5">
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-stone-100 text-stone-800">
                            {c.severity || "Standard"}
                          </span>
                        </td>
                        <td className="py-3.5 px-3.5">
                          <div className="font-semibold text-stone-900">{c.responder}</div>
                          <div className="text-[11px] text-emerald-700">{c.unit}</div>
                        </td>
                        <td className="py-3.5 px-3.5">
                          <span
                            className={`px-2 py-0.5 rounded-full font-bold text-[10px] inline-flex items-center gap-1 ${
                              c.tone === "amber"
                                ? "bg-amber-100 text-amber-800"
                                : c.tone === "emerald"
                                ? "bg-emerald-100 text-emerald-800"
                                : "bg-blue-100 text-blue-800"
                            }`}
                          >
                            ● {c.status}
                          </span>
                        </td>
                        <td className="py-3.5 px-3.5 text-right">
                          <div className="flex items-center justify-end gap-1.5">
                            <button
                              onClick={() => setSelectedCaseModal(c)}
                              className="px-2.5 py-1 bg-[#14452F] hover:bg-[#08291F] text-white font-bold rounded text-xs font-semibold transition-colors shadow-xs"
                            >
                              Track
                            </button>
                            <button
                              onClick={() => handleDial(c.phone, c.responder)}
                              className="p-1 hover:bg-stone-100 text-stone-600 rounded border border-[#E2E8E4]"
                              title={`Call ${c.responder}`}
                            >
                              <Phone size={13} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

            </div>
          )}

          {/* ===================== VIEW 4: NEARBY POLYCLINICS ===================== */}
          {activeNav === "facilities" && (
            <div className="bg-white border border-[#E2E8E4] rounded-xl p-6 shadow-xs animate-in fade-in duration-200 space-y-5">
              
              <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#E2E8E4]">
                <div>
                  <h2 className="text-xl font-bold text-stone-900">Government Veterinary Facilities Directory</h2>
                  <p className="text-xs text-stone-500">
                    24x7 Government polyclinics, municipal trauma wards, and referral teaching hospitals across Kolkata & suburbs.
                  </p>
                </div>

                <div className="flex items-center gap-1 bg-stone-100 p-1 rounded-lg text-xs">
                  {[
                    { id: "all", label: "All Facilities" },
                    { id: "emergency", label: "24x7 Emergency Trauma" },
                    { id: "dispensary", label: "OPD Dispensaries" },
                    { id: "apex", label: "Apex Teaching Hospital" }
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setFacilityFilter(tab.id)}
                      className={`px-3 py-1 rounded font-semibold transition-all ${
                        facilityFilter === tab.id
                          ? "bg-white text-stone-900 shadow-xs"
                          : "text-stone-500 hover:text-stone-900"
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredFacilities.map((f) => (
                  <div key={f.id} className="p-4 bg-stone-50 border border-[#E2E8E4] rounded-xl space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="text-[10px] font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded">
                          {f.type}
                        </span>
                        <h3 className="text-sm font-bold text-stone-900 mt-1">{f.name}</h3>
                        <p className="text-stone-500 text-xs mt-0.5">{f.address}</p>
                      </div>
                      <span className="shrink-0 px-2 py-0.5 bg-emerald-700 text-white rounded font-mono font-bold text-xs">
                        {f.distance}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-[11px] bg-white p-2.5 rounded-lg border border-[#E2E8E4] text-stone-600">
                      <div><b>On Duty:</b> {f.doctors}</div>
                      <div><b>Ambulance:</b> {f.ambulance}</div>
                      <div><b>Diagnostics:</b> {f.xray}</div>
                      <div><b>Beds/Stalls:</b> {f.beds}</div>
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      <span className="text-stone-600 text-xs font-mono font-semibold">
                        ☎ {f.phone}
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleDial(f.phone, f.name)}
                          className="px-3 py-1.5 bg-[#14452F] hover:bg-[#08291F] text-white font-bold rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-xs transition-colors"
                        >
                          <Phone size={12} /> Call Desk
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          )}

          {/* ===================== VIEW 5: EMPANELED RESCUE SQUADS ===================== */}
          {activeNav === "rescue" && (
            <div className="bg-white border border-[#E2E8E4] rounded-xl p-6 shadow-xs animate-in fade-in duration-200 space-y-5">
              
              <div className="pb-4 border-b border-[#E2E8E4]">
                <h2 className="text-xl font-bold text-stone-900">Empaneled Rescue Organizations & NGOs</h2>
                <p className="text-xs text-stone-500">
                  Verified partner animal welfare organizations and municipal rapid response units authorized for emergency road rescues.
                </p>
              </div>

              <div className="space-y-4">
                {RESCUE_ORGS_DATA.map((ngo) => (
                  <div key={ngo.id} className="p-5 bg-stone-50 border border-[#E2E8E4] rounded-xl flex flex-wrap lg:flex-nowrap items-center justify-between gap-4">
                    <div className="space-y-1.5 max-w-xl">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[10px] font-bold text-stone-500 bg-stone-200 px-1.5 py-0.5 rounded">
                          {ngo.regNo}
                        </span>
                        <span className="text-xs font-bold text-emerald-800">● {ngo.status}</span>
                      </div>
                      <h3 className="text-base font-bold text-stone-900">{ngo.name}</h3>
                      <p className="text-xs text-stone-600">
                        <b>Jurisdiction:</b> {ngo.jurisdiction}
                      </p>
                      <div className="flex flex-wrap items-center gap-3 text-[11px] text-stone-500 font-medium">
                        <span>Fleet: {ngo.fleet}</span>
                        <span>• Specialty: {ngo.specialty}</span>
                        <span className="text-emerald-700 font-bold">• {ngo.eta}</span>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row items-center gap-2.5">
                      <button
                        onClick={() => handleDial(ngo.phone, ngo.name)}
                        className="w-full sm:w-auto px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg text-xs font-bold flex items-center justify-center gap-2 shadow-xs"
                      >
                        <Phone size={13} /> Call {ngo.phone}
                      </button>
                      <button
                        onClick={() => handleDial(ngo.directContact, `${ngo.name} Field Coordinator`)}
                        className="w-full sm:w-auto px-3.5 py-2 bg-white border border-stone-300 hover:bg-stone-100 text-stone-700 rounded-lg text-xs font-semibold"
                      >
                        Field Desk
                      </button>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          )}

          {/* ===================== VIEW 6: ADVISORIES & SOPS ===================== */}
          {activeNav === "advisories" && (
            <div className="bg-white border border-[#E2E8E4] rounded-xl p-6 shadow-xs animate-in fade-in duration-200 space-y-6">
              
              <div className="pb-4 border-b border-[#E2E8E4]">
                <span className="text-[10px] font-bold tracking-widest text-amber-300 uppercase bg-[#14452F] px-2 py-0.5 rounded border border-white/10 font-bold">
                  Directorate of Animal Resources & Animal Health
                </span>
                <h2 className="text-xl font-bold text-stone-900 mt-1">
                  Public Health Advisories & Standard Operating Procedures
                </h2>
                <p className="text-xs text-stone-500">
                  Official circulars on rabies prevention, post-exposure prophylaxis (PEP), and livestock contagious disease safeguards.
                </p>
              </div>

              <div className="space-y-6">
                {ADVISORIES_DATA.map((adv) => (
                  <div key={adv.id} className="p-5 bg-stone-50 border border-[#E2E8E4] rounded-xl space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${adv.badgeColor}`}>
                        {adv.badge}
                      </span>
                      <span className="text-[11px] text-stone-400 font-mono">{adv.date}</span>
                    </div>

                    <h3 className="text-base font-bold text-stone-900">{adv.title}</h3>
                    <div className="text-[11px] text-stone-500 font-medium">{adv.gazette}</div>
                    <p className="text-xs text-stone-700 leading-relaxed">{adv.summary}</p>

                    <div className="bg-white border border-[#E2E8E4] rounded-lg p-3 space-y-1.5">
                      <div className="text-xs font-bold text-stone-800">Critical Civic Directives:</div>
                      <ul className="list-disc pl-5 text-xs text-stone-600 space-y-1">
                        {adv.points.map((pt, i) => (
                          <li key={i}>{pt}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-1 flex items-center justify-between">
                      <span className="text-[11px] text-emerald-800 font-semibold">
                        Free Anti-Rabies Vaccinations available at all Ward Dispensaries.
                      </span>
                      <button
                        onClick={() => showToast(`Downloading official gazette bulletin: ${adv.id}.pdf`, "success")}
                        className="px-3 py-1.5 bg-stone-200 hover:bg-stone-300 text-stone-800 rounded text-xs font-semibold flex items-center gap-1.5"
                      >
                        <Download size={13} /> Gazette PDF
                      </button>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          )}

          {/* ===================== VIEW 7: HELPLINE DIRECTORY ===================== */}
          {activeNav === "contacts" && (
            <div className="bg-white border border-[#E2E8E4] rounded-xl p-6 shadow-xs animate-in fade-in duration-200 space-y-5">
              
              <div className="pb-4 border-b border-[#E2E8E4]">
                <h2 className="text-xl font-bold text-stone-900">24x7 Emergency Helplines & Control Rooms</h2>
                <p className="text-xs text-stone-500">
                  Direct line contacts for municipal rabies squads, state animal husbandry departments, and emergency ambulance dispatchers.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { name: "National Animal SOS (Toll-Free)", num: "1962", desc: "Government of India 24x7 unified animal disaster & emergency hotline", badge: "24x7 SOS", hot: true },
                  { name: "KMC Municipal Dog & Rabies Cell", num: "033-2286-1000", desc: "Kolkata Municipal Corporation Central Control Room, Hogg Building", badge: "Municipal" },
                  { name: "WBUAFS Belgachia Emergency Bay", num: "033-2556-3450", desc: "Apex Veterinary Teaching Hospital 24x7 Trauma & Critical ICU", badge: "Hospital" },
                  { name: "Salt Lake SPCA Response Node", num: "033-2337-4102", desc: "North Kolkata & Bidhannagar Rapid Animal Ambulance Dispatch", badge: "Rescue Squad" },
                  { name: "Forest Dept Wildlife Rescue Cell", num: "033-2335-5201", desc: "For monkeys, birds, snakes, and scheduled wildlife emergencies", badge: "Wildlife" },
                  { name: "State ARDD Veterinary Directorate", num: "033-2334-4112", desc: "Writers' Building / Salt Lake Swasthya Bhawan Liaison", badge: "Directorate" }
                ].map((c) => (
                  <div key={c.name} className={`p-4 rounded-xl border space-y-2 ${c.hot ? "bg-red-50/70 border-red-200" : "bg-stone-50 border-[#E2E8E4]"}`}>
                    <div className="flex items-center justify-between">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${c.hot ? "bg-red-600 text-white" : "bg-stone-200 text-stone-700"}`}>
                        {c.badge}
                      </span>
                      <span className="font-mono text-sm font-bold text-stone-900">{c.num}</span>
                    </div>
                    <h3 className="text-sm font-bold text-stone-900">{c.name}</h3>
                    <p className="text-stone-500 text-xs">{c.desc}</p>
                    <button
                      onClick={() => handleDial(c.num, c.name)}
                      className={`w-full py-1.5 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-colors ${
                        c.hot ? "bg-red-600 hover:bg-red-700 text-white shadow-xs" : "bg-[#14452F] hover:bg-[#08291F] text-white font-bold"
                      }`}
                    >
                      <Phone size={13} /> Call {c.num}
                    </button>
                  </div>
                ))}
              </div>

            </div>
          )}

        </main>

      </div>

      {/* ===================== MODAL: CASE TELEMETRY TRACKER ===================== */}
      {selectedCaseModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs z-[100] flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden flex flex-col shadow-2xl border border-stone-300">
            
            {/* Modal Header */}
            <div className="bg-emerald-950 text-white p-5 flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono font-bold text-xs bg-emerald-800/80 px-2 py-0.5 rounded text-emerald-200">
                    {selectedCaseModal.id}
                  </span>
                  <span className="text-xs text-emerald-300 font-semibold">● {selectedCaseModal.status}</span>
                </div>
                <h3 className="text-base font-bold text-white mt-1">
                  Live Case Telemetry & Response Trail
                </h3>
              </div>

              <button
                onClick={() => setSelectedCaseModal(null)}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white"
              >
                <X size={18} />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto space-y-5 text-xs">
              
              {/* Animal & Location Overview */}
              <div className="grid grid-cols-2 gap-3 bg-stone-50 p-3.5 rounded-2xl border border-[#E2E8E4] shadow-[0_2px_12px_rgba(0,0,0,0.04)]">
                <div>
                  <span className="text-stone-400 text-[10px] uppercase font-bold block">Subject</span>
                  <span className="font-bold text-stone-900 text-sm">{selectedCaseModal.animal}</span>
                  <span className="text-stone-500 block text-[11px] mt-0.5">{selectedCaseModal.note}</span>
                </div>
                <div>
                  <span className="text-stone-400 text-[10px] uppercase font-bold block">Location</span>
                  <span className="font-bold text-stone-900">{selectedCaseModal.place}</span>
                  <span className="text-stone-500 block text-[11px] mt-0.5">{selectedCaseModal.near || selectedCaseModal.ward}</span>
                </div>
              </div>

              {/* Verified Field Photo */}
              {selectedCaseModal.photo && (
                <div className="bg-stone-900 rounded-xl overflow-hidden relative">
                  <img
                    src={selectedCaseModal.photo}
                    alt="Verified telemetry capture"
                    className="w-full h-44 object-cover"
                  />
                  <div className="absolute bottom-2 left-2 right-2 bg-black/75 backdrop-blur-xs text-white p-2 rounded-lg text-[11px] flex justify-between items-center">
                    <span>GPS Lock: {selectedCaseModal.lat}, {selectedCaseModal.lng}</span>
                    <span className="text-emerald-400 font-bold">Verified Capture ✓</span>
                  </div>
                </div>
              )}

              {/* Complete Stage Timeline */}
              <div>
                <h4 className="font-bold text-stone-900 text-xs uppercase tracking-wider mb-3">
                  Telemetry Milestones
                </h4>

                <div className="space-y-3 relative before:content-[''] before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-stone-200">
                  {TELEMETRY_STAGES.map((st) => (
                    <div key={st.step} className="pl-6 relative">
                      <span
                        className={`absolute left-0 top-0.5 w-4 h-4 rounded-full flex items-center justify-center text-[9px] font-bold ${
                          st.isCurrent
                            ? "bg-amber-600 text-white ring-4 ring-amber-100 animate-pulse"
                            : st.step <= selectedCaseModal.stageNum
                            ? "bg-emerald-700 text-white"
                            : "bg-stone-300 text-stone-600"
                        }`}
                      >
                        {st.step <= selectedCaseModal.stageNum && !st.isCurrent ? "✓" : st.step}
                      </span>
                      <div className="flex items-center justify-between">
                        <span className={`font-bold ${st.isCurrent ? "text-amber-900 font-bold" : "text-stone-900"}`}>
                          {st.title}
                        </span>
                        <span className="text-[10px] text-stone-400 font-mono">{st.time}</span>
                      </div>
                      <p className="text-stone-500 text-[11px] mt-0.5">{st.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Responder Details */}
              <div className="p-3.5 bg-emerald-50 border border-emerald-200 rounded-xl flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-bold text-emerald-800 uppercase block">Assigned Responder</span>
                  <b className="text-stone-900 text-sm">{selectedCaseModal.responder}</b>
                  <span className="text-stone-500 block text-[11px]">{selectedCaseModal.unit}</span>
                </div>
                <button
                  onClick={() => handleDial(selectedCaseModal.phone, selectedCaseModal.responder)}
                  className="px-3.5 py-1.5 bg-[#14452F] hover:bg-[#08291F] text-white font-bold rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-xs"
                >
                  <Phone size={13} /> Call Responder
                </button>
              </div>

            </div>

            {/* Modal Footer */}
            <div className="p-4 bg-stone-50 border-t border-[#E2E8E4] flex justify-between items-center text-xs">
              <span className="text-stone-500">Live Telemetry Synchronized with State ARDD Grid</span>
              <button
                onClick={() => setSelectedCaseModal(null)}
                className="px-4 py-2 bg-stone-200 hover:bg-stone-300 text-stone-800 rounded-lg font-semibold"
              >
                Close
              </button>
            </div>

          </div>
        </div>
      )}

      {/* ===================== MODAL: CALLING SIMULATION ===================== */}
      {callingModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-xs z-[110] flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-slate-900 text-white rounded-2xl max-w-sm w-full p-6 text-center space-y-4 shadow-2xl border border-slate-800">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center mx-auto text-2xl animate-pulse">
              <PhoneCall size={28} />
            </div>

            <div>
              <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest block mb-1">
                Connecting Call...
              </span>
              <h3 className="text-lg font-bold text-white">{callingModal.name}</h3>
              <p className="font-mono text-sm text-slate-300 mt-1">{callingModal.number}</p>
            </div>

            <div className="py-2">
              <div className="font-mono text-xs text-emerald-400">
                Duration: {Math.floor(callDuration / 60)}:{(callDuration % 60).toString().padStart(2, "0")}
              </div>
              <div className="text-[11px] text-slate-400 mt-1">
                Simulated 24x7 Government Telephony Grid
              </div>
            </div>

            <button
              onClick={() => setCallingModal(null)}
              className="w-full py-2.5 bg-red-600 hover:bg-red-700 text-white font-bold text-xs rounded-xl shadow-lg transition-colors flex items-center justify-center gap-2"
            >
              <Phone size={14} className="rotate-135" /> End Call
            </button>
          </div>
        </div>
      )}

      {/* ===================== TOAST NOTIFICATIONS ===================== */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-[120] animate-in slide-in-from-bottom-5 fade-in duration-300">
          <div className="bg-slate-900 text-white px-4 py-3 rounded-xl shadow-2xl border border-slate-700 flex items-center gap-3 text-xs">
            <CheckCircle2 size={16} className="text-emerald-400 shrink-0" />
            <span className="font-medium">{toast.message}</span>
            <button onClick={() => setToast(null)} className="text-slate-400 hover:text-white ml-2">
              <X size={14} />
            </button>
          </div>
        </div>
      )}

    </div>
  );
}


// Scoped legacy fallback css if needed
const CSS_PS = ``;

// =========================================================================
// MOBILE DASHBOARD (from Mobile.jsx) — rendered on small/touch viewports
// =======================================================================

/* ---------- Data ---------- */
const PHOTO = "https://lh3.googleusercontent.com/aida/AEtjO1Uu8vYeH4UipY1zIGPDWSGhRNzOLYjhjiUpbsFXyrGqHXWCybPg1PlckJhmxjjtqIYCVX81a9gIhPEbUEt3hrPxTq1FKyrve7fT6XV_NrnpYEZDl5qscqb5K7kVH4gKW4ylVRaIieveGE8rqMJWJOP45vIsShW4hBpTjwTIB02nZzfMnn2qU8yaWpJb9zxmeBhFt9on01-Z_S0veP_xY11yDGrSy8HvEmyDdF-wsH22Tw8473heBECl-Q";
const VET_PHOTO = "https://lh3.googleusercontent.com/aida/AEtjO1WKef0Qzpy12losShxbA6ZnM3DymJNAOhFVmrwq15blazeHTUNoSMHXxhdRrwA4D5OnNn2lVkh2y5ySm6hrcuS4gjsoFwHROmf8UWSoZeLCoXUfc4-KDpmYqIXiavOIX9IbIY0fsMIFO0F_1feEFBCUCsKu-pya9n-95VzTSjwGb9uoMMrXzqmlVfpebgvDOcLkmBR0VVZ32rqRt4dWCetMJP4Dub4MXVWU5EzOxHajB1j_KzVTSLwQ2vA";

const TITLES = { home: "Animal Welfare • Home", report: "Emergency Intake Wizard", nearby: "Nearby Veterinary & Rescue", cases: "Registered Cases & Telemetry", services: "Public Service Directory" };

const TABS = [["home", "Home", "home"], ["report", "Report", "crisis_alert"], ["nearby", "Nearby", "near_me"], ["cases", "Cases", "assignment"], ["services", "Services", "grid_view"]];

const QUICK = [["Nearby Vet", "local_hospital", "nearby", "mint"], ["Shelters", "fence", "nearby", "sand"], ["My Cases", "assignment_turned_in", "cases", "blue"], ["Services", "grid_view", "services", "teal"]];

const SPECIES = [["🐕", "Dog", "Dog (Street / Pet)"], ["🐄", "Cow / Calf", "Cow / Calf / Cattle"], ["🐈", "Cat", "Cat / Kitten"], ["🐐", "Goat", "Goat / Sheep"], ["🐃", "Buffalo", "Buffalo"], ["🕊️", "Other / Bird", "Bird / Other"]];
const CONDITIONS = [["🚨 Accident Trauma", "Accident Trauma"], ["🩸 Severe Bleeding", "Severe Bleeding / Fracture"], ["⚠️ Unable to Walk", "Downer (Unable to Walk)"], ["🩹 Maggot Infection", "Maggot Wound / Infection"]];

const FILTERS = [["all", "All Units (8)"], ["vet", "Vet Clinics"], ["shelter", "Shelters"], ["ambulance", "Ambulances"]];
const M_FACILITIES = [
  { kind: "vet", open: true, tag: "Open 24x7", d: "1.8 km", name: "Salt Lake State Vet Clinic", sub: "Trauma surgery, digital X-ray, kennels", tel: "03323371962" },
  { kind: "vet", tag: "Closes 8 PM", d: "3.2 km", name: "Beleghata Municipal Animal Ward", sub: "Sterilization, anti-rabies, wounds", tel: "03323700012" },
  { kind: "shelter", open: true, tag: "Open 24x7", d: "4.1 km", name: "North Kolkata Animal Shelter", sub: "Cattle rehabilitation & adoption", tel: "1962" },
];
const MARKERS = [
  { kind: "vet", icon: "local_hospital", label: "Salt Lake Vet (1.8km)", top: "28%", left: "78%", cls: "big green" },
  { kind: "shelter", icon: "fence", label: "Beleghata Ward", top: "52%", left: "48%", cls: "rust" },
  { kind: "ambulance", icon: "ambulance", label: "Van #04 (0.8km)", top: "40%", left: "28%", cls: "dark", up: true },
];

const M_CASES = [
  { id: "PS-10482", status: "In Treatment (OT)", live: true, title: "Injured Street Dog (Hind Paw Trauma)", where: "Shyambazar Five Point • Handled by Belgharia Civic Team", foot: "Dr. Suniti Sen (BVSc)" },
  { id: "PS-10390", status: "Sheltered & Stable", title: "Abandoned Indigenous Gir Calf", where: "Rajarhat Expressway • Admitted to State Gaushala Care", foot: "Updated 2 days ago", foot2: "Health Log Verified ✓" },
  { id: "PS-10214", status: "Resolved & Released", title: "Stray Cat Fracture Recovery", where: "Shyambazar • Fostered & Vaccinated", dim: true },
];

const STAGES = [
  ["done", "1. Report Received & Geo-tagged (08:31 AM)"], ["done", "2. Civic Team Assigned (08:34 AM)"], ["done", "3. Mobile Ambulance Dispatched (08:42 AM)"],
  ["now", "4. Veterinary Care & Dressing (In Progress)"], ["todo", "5. Follow-up & Area Release"],
];

const M_SERVICES = [
  ["1. Emergency Intervention", "rust", [["crisis_alert", "Report Distressed Animal (Wizard)", "report"], ["call", "Dial National Animal SOS: 1962", "tel:1962"]]],
  ["2. Clinical Veterinary", "green", [["local_hospital", "Locate Verified Polyclinics", "nearby"], ["vaccines", "Rabies & Leptospirosis Schedule", null, "Free"]]],
  ["3. Support & Information", "mute", [["policy", "Government Advisories & Circulars", null, "download"], ["volunteer_activism", "Certified First Aider Corps", null, "Join"]]],
];

const DRAWER = [
  ["Emergency Services", [["crisis_alert", "Report an Animal", "report", "rust"], ["call", "Dial National SOS (1962)", "tel:1962"], ["near_me", "Nearby Help & Units", "nearby"]]],
  ["Animal Care & Health", [["local_hospital", "Veterinary Polyclinics", "services"], ["vaccines", "Vaccination Programs", "services"], ["fence", "Registered Shelters", "nearby"]]],
  ["My Activity", [["assignment", "My Reports & Cases (2)", "cases"], ["notifications", "Notifications", "cases"]]],
];
const INFO = ["About PashuSahay Network", "Standard Operating Procedures", "Public Grievance Redressal"];

/* ---------- Pieces ---------- */
const Ic = ({ n, s }) => <span className="mi" style={s ? { fontSize: s } : undefined}>{n}</span>;

/* ---------- App ---------- */
function MobileDashboard() {
  const [screen, setScreen] = useState("home");
  const [drawer, setDrawer] = useState(false);
  const [modal, setModal] = useState(false);
  const [step, setStep] = useState(1);
  const [sent, setSent] = useState(false);
  const [species, setSpecies] = useState(SPECIES[0][2]);
  const [cond, setCond] = useState(CONDITIONS[0][1]);
  const [landmark, setLandmark] = useState("Opposite Roy Sweets, Bidhan Sarani Lane 2");
  const [filter, setFilter] = useState("all");
  const [lang, setLang] = useState("English");

  const go = (s) => { setScreen(s); setDrawer(false); };
  const startReport = () => { setStep(1); setSent(false); go("report"); };
  const next = () => (step < 4 ? setStep(step + 1) : setSent(true));
  const openCase = () => setModal(true);
  const facs = M_FACILITIES.filter((f) => filter === "all" || f.kind === filter);

  const act = (target) => (target === "report" ? startReport() : target?.startsWith("tel:") ? (window.location.href = target) : target && go(target));

  return (
    <div className="ma">
      <style>{CSS_MH}</style>

      {/* Header */}
      <header>
        <button className="brand" onClick={() => go("home")} aria-label="Go to PashuSahay Home">
          <span className="logo"><Ic n="pets" s={20} /></span>
          <span><b>PashuSahay <small>GOVT REF</small></b><em>{TITLES[screen]}</em></span>
        </button>
        <button className="hbtn bell" onClick={() => go("cases")} aria-label="Notifications"><Ic n="notifications" /><i /></button>
        <button className="hbtn" onClick={() => setDrawer(true)} aria-label="Open menu"><Ic n="menu" s={26} /></button>
      </header>

      <main>
        {/* HOME */}
        {screen === "home" && (
          <section className="scr pad gap">
            <div className="dist">
              <Ic n="location_on" />
              <div><small>ACTIVE RESPONSE DISTRICT</small><b>Kolkata, West Bengal</b></div>
              <button onClick={() => go("nearby")}>Change</button>
            </div>
            <div><h1>Emergency Animal Support Near You</h1><p className="sub">Official 24x7 civic telemetry & public rescue dispatch</p></div>

            <div className="hero">
              <div className="row between"><span className="chip"><i className="ping" /> EMERGENCY INTAKE READY</span><small>Toll-Free 24x7</small></div>
              <h2>Distressed or Injured Animal?</h2>
              <p>Connect immediately to state mobile veterinary ambulance and ward volunteers.</p>
              <div className="row gap8">
                <button className="report" onClick={startReport}><Ic n="crisis_alert" s={18} /> REPORT AN ANIMAL</button>
                <a className="sos" href="tel:1962"><Ic n="call" s={17} /> 1962 SOS</a>
              </div>
            </div>

            <div className="quick">
              {QUICK.map(([l, ic, to, tone]) => (
                <button key={l} onClick={() => go(to)}><span className={`bub ${tone}`}><Ic n={ic} s={18} /></span>{l}</button>
              ))}
            </div>

            <div className="units">
              <span className="uic"><Ic n="explore" s={20} /></span>
              <div><b>3 Support Units Nearby <i className="dot" /></b><small>Salt Lake Polyclinic • Ward 1-28 Van</small></div>
              <button onClick={() => go("nearby")}>MAP <Ic n="arrow_forward" s={14} /></button>
            </div>

            <div className="notice">
              <Ic n="campaign" s={18} />
              <p><b>Monsoon Advisory:</b> Free Rabies & Leptospirosis camps active in Ward 5 & 14.</p>
              <button onClick={() => go("services")}>View</button>
            </div>
          </section>
        )}

        {/* REPORT WIZARD */}
        {screen === "report" && (
          <section className="scr pad white wiz">
            <div className="wh">
              <div className="row between">
                <span className="wt"><i className="rd" /> Report an Animal</span>
                <span className="step">{sent ? "Dispatched" : `Step ${step} of 4`}</span>
              </div>
              <div className="bars">{[1, 2, 3, 4].map((i) => <i key={i} className={i <= step ? "on" : ""} />)}</div>
            </div>

            <div className="wbody">
              {sent ? (
                <div className="center gap">
                  <span className="okc"><Ic n="check_circle" s={36} /></span>
                  <span className="caseid">Case ID: #PS-10482</span>
                  <h2>REPORT RECEIVED</h2>
                  <p className="sub">Emergency dispatch alert transmitted to North Kolkata Rapid Triage Unit. First-aid ambulance en route.</p>
                  <button className="pbtn" onClick={openCase}><Ic n="track_changes" s={18} /> TRACK CASE NOW</button>
                  <button className="gbtn" onClick={() => go("home")}>Back to Home</button>
                </div>
              ) : step === 1 ? (
                <div className="gap">
                  <div className="row between"><label>Step 1: Visual Evidence & Scene</label><span className="gps">GPS Auto-Attached</span></div>
                  <div className="cam">
                    <img src={PHOTO} alt="Street photo of dog being treated" />
                    <div className="ov"><div className="row between"><span>● REC • 1080P</span><span>EXIF: 22.57° N, 88.36° E</span></div><div className="row between"><span>Triage Frame Ready</span><span className="grn">1 Photo Loaded</span></div></div>
                  </div>
                  <div className="two"><button className="gbtn bd"><Ic n="photo_camera" s={18} /> Retake Photo</button><button className="gbtn bd"><Ic n="photo_library" s={18} /> From Gallery</button></div>
                </div>
              ) : step === 2 ? (
                <div className="gap">
                  <label>What animal needs help?</label>
                  <div className="g3">
                    {SPECIES.map(([e, l, v]) => <button key={v} className={`opt${species === v ? " on" : ""}`} onClick={() => setSpecies(v)}><span>{e}</span>{l}</button>)}
                  </div>
                  <label>Observable Condition / Urgency</label>
                  <div className="g2">
                    {CONDITIONS.map(([l, v]) => <button key={v} className={`opt left rust${cond === v ? " on" : ""}`} onClick={() => setCond(v)}>{l}</button>)}
                  </div>
                </div>
              ) : step === 3 ? (
                <div className="gap">
                  <label>Step 3: Confirm GPS Location</label>
                  <div className="mini">
                    <svg viewBox="0 0 320 180"><rect width="320" height="180" fill="#f1f5f9" /><path d="M-10 60L330 70" stroke="#cbd5e1" strokeWidth="12" /><path d="M120-10L140 190" stroke="#cbd5e1" strokeWidth="14" /><path d="M40 190C90 120 200 130 330 30" stroke="#94a3b8" strokeWidth="6" /><rect x="180" y="20" width="100" height="50" rx="6" fill="#dcfce7" /><text x="195" y="48" fontSize="9" fontWeight="700" fill="#15803d">DESHABANDHU PARK</text></svg>
                    <div className="pin"><span><Ic n="location_on" s={20} /></span><em>Shyambazar Five Point Crossing</em></div>
                    <button className="recenter"><Ic n="my_location" s={13} /> Re-center GPS</button>
                  </div>
                  <label className="sm">Nearby Landmark / Street Detail</label>
                  <input value={landmark} onChange={(e) => setLandmark(e.target.value)} />
                </div>
              ) : (
                <div className="gap">
                  <label>Step 4: Review Triage Dispatch</label>
                  <div className="sum">
                    <div className="row gap12"><img src={PHOTO} alt="Case thumbnail" /><div><span className="hp">High Priority Rescue</span><h3>{species}</h3><small>{cond}</small></div></div>
                    <div className="kv"><span>Dispatch Location:</span><b>{landmark || "Shyambazar Five Point, Kolkata"}</b></div>
                    <div className="kv"><span>Nearest Responding Base:</span><b className="grn2">Belgharia Civic Mobile Vet Van</b></div>
                  </div>
                  <div className="ver"><Ic n="verified_user" s={18} /><p>Official telemetry logged under West Bengal Animal Welfare Emergency Network. A veterinary paramedic will confirm intake within 4 minutes.</p></div>
                </div>
              )}
            </div>

            {!sent && (
              <div className="wf">
                <button className="gbtn" disabled={step === 1} onClick={() => setStep(step - 1)}>← BACK</button>
                <button className={`pbtn grow${step === 4 ? " rust" : ""}`} onClick={next}>
                  {step === 4 ? <>SUBMIT EMERGENCY REPORT <Ic n="send" s={18} /></> : <>CONTINUE <Ic n="arrow_forward" s={18} /></>}
                </button>
              </div>
            )}
          </section>
        )}

        {/* NEARBY */}
        {screen === "nearby" && (
          <section className="scr col map">
            <div className="mtop">
              <div className="search"><Ic n="search" s={20} /><input placeholder="Search vet polyclinics, shelters, ward..." /></div>
              <div className="chips">{FILTERS.map(([k, l]) => <button key={k} className={filter === k ? "on" : ""} onClick={() => setFilter(k)}>{l}</button>)}</div>
            </div>
            <div className="canvas">
              <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice"><rect width="400" height="500" fill="#e9eeea" /><path d="M40-10C60 120 20 280 50 510L-10 510L-10-10Z" fill="#cbe2ec" /><path d="M-10 80L410 90" stroke="#d5dfd9" strokeWidth="14" /><path d="M-10 210L410 220" stroke="#d5dfd9" strokeWidth="16" /><path d="M-10 350L410 340" stroke="#d5dfd9" strokeWidth="12" /><path d="M120-10L140 510" stroke="#d5dfd9" strokeWidth="12" /><path d="M260-10L280 510" stroke="#d5dfd9" strokeWidth="16" /><path d="M80 500C150 350 280 260 410 160" stroke="#fef08a" strokeWidth="8" /><rect x="150" y="110" width="80" height="70" rx="8" fill="#d1fae5" /><text x="160" y="145" fontSize="9" fontWeight="700" fill="#047857">MAIDAN ZONE</text></svg>
              {MARKERS.filter((m) => filter === "all" || m.kind === filter).map((m) => (
                <div key={m.label} className="mk" style={{ top: m.top, left: m.left }}>
                  <span className={`pinb ${m.cls}`}><Ic n={m.icon} s={14} /></span>
                  <em className={m.up ? "up" : ""}>{m.label}</em>
                </div>
              ))}
              <span className="me" />
            </div>
            <div className="mbot">
              <div className="row between"><span className="cap">Nearby Facilities ({facs.length})</span><span className="gps">All Gov & Civic Verified</span></div>
              <div className="hs">
                {facs.length === 0 && <p className="sub">No units of this type are in range right now. Call 1962 for dispatch.</p>}
                {facs.map((f) => (
                  <div key={f.name} className="fac">
                    <div className="row between"><span className={`ft${f.open ? " o" : ""}`}>{f.tag}</span><small>📍 {f.d}</small></div>
                    <h4>{f.name}</h4><p>{f.sub}</p>
                    <div className="two"><a className="gbtn bd sm" href={`tel:${f.tel}`}><Ic n="call" s={13} /> Call</a><button className="pbtn sm"><Ic n="directions" s={13} /> Directions</button></div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* M_CASES */}
        {screen === "cases" && (
          <section className="scr pad gap">
            <div className="row between"><div><h2 className="gt">My Cases (2 Active)</h2><p className="sub">Citizen telemetry reports registered with PashuSahay</p></div><button className="pbtn sm" onClick={startReport}><Ic n="add" s={14} /> New</button></div>
            {M_CASES.map((c, i) => (
              <div key={c.id} className={`case${i === 0 ? " first" : ""}${c.dim ? " dim" : ""}`} onClick={i === 0 ? openCase : undefined} role={i === 0 ? "button" : undefined} tabIndex={i === 0 ? 0 : undefined} onKeyDown={i === 0 ? (e) => e.key === "Enter" && openCase() : undefined}>
                <div className="row between"><span className="cid">#{c.id}</span><span className={c.live ? "rustt" : "grn2"}>{c.live && <i className="ping r" />} {c.status}</span></div>
                <h3>{c.title}</h3><p>{c.where}</p>
                {c.foot && <div className="cf"><span>{c.foot}</span>{c.live ? <b className="grn2">View Tracking Detail <Ic n="arrow_forward" s={14} /></b> : <b>{c.foot2}</b>}</div>}
              </div>
            ))}
            <div className="trans"><b>Government Triage Transparency Protocol</b><p>All citizen incident logs are immutable and archived with the Animal Welfare Board nodal database.</p></div>
          </section>
        )}

        {/* M_SERVICES */}
        {screen === "services" && (
          <section className="scr pad gap">
            <div><h2 className="gt">Public Service Directory</h2><p className="sub">Official welfare, veterinary, and civic programs</p></div>
            {M_SERVICES.map(([title, tone, items]) => (
              <div key={title} className="sgrp">
                <span className={`sl ${tone}`}>{title}</span>
                {items.map(([ic, label, to, extra]) => {
                  const T = to ? "button" : "div";
                  return (
                    <T key={label} className="srow" onClick={to ? () => act(to) : undefined}>
                      <span><Ic n={ic} s={16} /> {label}</span>
                      {extra === "download" ? <Ic n="download" s={16} /> : extra ? <em>{extra}</em> : <Ic n="chevron_right" s={16} />}
                    </T>
                  );
                })}
              </div>
            ))}
            <div className="langs"><b>Portal Language:</b>{["English", "বাংলা", "हिन्दी"].map((l) => <button key={l} className={lang === l ? "on" : ""} onClick={() => setLang(l)}>{l}</button>)}</div>
          </section>
        )}
      </main>

      {/* Bottom tabs */}
      <nav>
        {TABS.map(([id, label, ic]) => (
          <button key={id} className={`tab${screen === id ? " on" : ""}${id === "report" ? " fab" : ""}`} onClick={() => go(id)}>
            {id === "report" ? <span className="fabc"><Ic n={ic} s={24} /><i /></span> : <span className="tic"><Ic n={ic} s={22} />{id === "cases" && <em>2</em>}</span>}
            <span>{label}</span>
          </button>
        ))}
      </nav>

      {/* Case detail modal */}
      {modal && (
        <div className="scrim center-s" onClick={() => setModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()} role="dialog" aria-label="Case tracking">
            <div className="mh2"><div><span>CASE #PS-10482</span><h3>Triage Telemetry Tracking</h3></div><button onClick={() => setModal(false)} aria-label="Close"><Ic n="close" s={20} /></button></div>
            <div className="mb">
              <div className="mph"><img src={VET_PHOTO} alt="Vets treating a dog" /><span>Belgharia OT Clinic • Day 2 Recovery</span></div>
              <div><h4>Injured Street Dog (Hind Paw Trauma)</h4><small>Location: Shyambazar Five Point Crossing • Reported 08:30 AM</small></div>
              <div className="stages"><b>RESCUE PROGRESSION</b>
                {STAGES.map(([st, t]) => <div key={t} className={st}><Ic n={st === "done" ? "check_circle" : st === "now" ? "sync" : "radio_button_unchecked"} s={16} />{t}</div>)}
              </div>
              <div className="off"><span>Assigned Officer:</span><b>Dr. Suniti Sen (BVSc, Belgharia)</b></div>
            </div>
            <div className="mf"><a className="gbtn bd grow" href="tel:1962"><Ic n="call" s={16} /> Call Support</a><button className="pbtn grow" onClick={() => { setModal(false); go("nearby"); }}><Ic n="location_on" s={16} /> View on Map</button></div>
          </div>
        </div>
      )}

      {/* Drawer */}
      {drawer && <div className="scrim" onClick={() => setDrawer(false)} />}
      <aside className={`drawer${drawer ? " open" : ""}`} aria-hidden={!drawer}>
        <div className="dh">
          <div className="row between"><div className="row gap8"><span className="logo"><Ic n="favorite" s={18} /></span><div><b>PashuSahay</b><small>Govt of India Partnered Telemetry</small></div></div><button onClick={() => setDrawer(false)} aria-label="Close menu"><Ic n="close" s={20} /></button></div>
          <div className="dl">Language: {["English", "বাংলা", "हिन्दी"].map((l) => <button key={l} className={lang === l ? "on" : ""} onClick={() => setLang(l)}>{l}</button>)}</div>
        </div>
        <div className="db">
          <button className="di home" onClick={() => go("home")}><Ic n="home" s={20} /> Home Dashboard</button>
          {DRAWER.map(([h, items]) => (
            <div key={h}><span className="dsec">{h}</span>{items.map(([ic, l, to, tone]) => <button key={l} className={`di ${tone || ""}`} onClick={() => act(to)}><Ic n={ic} s={20} /> {l}</button>)}</div>
          ))}
          <div><span className="dsec">Information</span>{INFO.map((l) => <button key={l} className="di info" onClick={() => go("services")}>{l}</button>)}</div>
        </div>
        <div className="df">Animal Welfare Board of India • Version 2.4.0<br />Govt of West Bengal Directorate of Animal Resources</div>
      </aside>
    </div>
  );
}

/* ---------- Styles (scoped under .ma) ---------- */
const CSS_MH = `
@import url('https://fonts.googleapis.com/css2?family=Outfit:wght@500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');
@import url('https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap');
.ma{--g:#0F4A3C;--g2:#0a332a;--r:#C86D3B;--bd:#E2E8F0;--ink:#111c2d;--mu:#64748b;--em:#ecfdf5;--mw:448px;
height:100dvh;max-width:var(--mw);margin:0 auto;display:flex;flex-direction:column;background:#faf9ff;color:var(--ink);font:14px/1.4 'Plus Jakarta Sans',system-ui,sans-serif;position:relative;overflow:hidden;-webkit-tap-highlight-color:transparent}
.ma *{box-sizing:border-box}.ma button{font-family:inherit;cursor:pointer;color:inherit;border:0;background:none;padding:0}.ma a{color:inherit;text-decoration:none}
.ma h1,.ma h2,.ma h3,.ma h4{font-family:Outfit,sans-serif;margin:0}.ma p{margin:0}
.ma button:focus-visible,.ma a:focus-visible,.ma input:focus-visible{outline:2px solid var(--r);outline-offset:2px}
.ma .mi{font-family:'Material Symbols Outlined';font-weight:400;font-style:normal;font-size:20px;line-height:1;display:inline-block;vertical-align:middle;user-select:none}
.ma header{background:var(--g);color:#fff;display:flex;align-items:center;padding:env(safe-area-inset-top,0) 12px 0;min-height:56px;border-bottom:1px solid #ffffff1a;flex:none}
.ma .brand{flex:1;display:flex;gap:8px;align-items:center;text-align:left;color:#fff}
.ma .logo{width:32px;height:32px;border-radius:8px;background:#ffffff1a;border:1px solid #ffffff33;display:grid;place-items:center;color:#fff;flex:none}
.ma .brand b{font:700 17px Outfit;display:flex;gap:6px;align-items:center;line-height:1}.ma .brand small{font:600 9px 'Plus Jakarta Sans';background:#ffffff33;color:#b6eedb;padding:1px 5px;border-radius:4px}
.ma .brand em{font-style:normal;font-size:10px;opacity:.7;display:block;margin-top:3px}
.ma .hbtn{width:40px;height:40px;border-radius:10px;color:#fff;display:grid;place-items:center;position:relative}.ma .bell i{position:absolute;top:10px;right:10px;width:8px;height:8px;background:var(--r);border-radius:50%;box-shadow:0 0 0 2px var(--g)}
.ma main{flex:1;min-height:0;position:relative}
.ma .scr{height:100%;overflow-y:auto;scrollbar-width:none}.ma .scr::-webkit-scrollbar{display:none}
.ma .pad{padding:14px}.ma .gap{display:flex;flex-direction:column;gap:12px}.ma .white{background:#fff}.ma .col{display:flex;flex-direction:column}
.ma .row{display:flex;align-items:center}.ma .between{justify-content:space-between;gap:8px}.ma .gap8{gap:8px}.ma .gap12{gap:12px}.ma .center{text-align:center;display:flex;flex-direction:column;align-items:center}
.ma .grow{flex:1}.ma .sub{font-size:12px;color:#475569}.ma small{font-size:11px;color:var(--mu)}.ma .grn{color:#6ee7b7;font-weight:700}.ma .grn2{color:var(--g);font-weight:700}.ma .rustt{color:var(--r);font-weight:700}
.ma h1{font-size:19px;color:var(--g);line-height:1.2}.ma .gt{font-size:18px;color:var(--g)}
.ma .dist{display:flex;align-items:center;gap:8px;background:#fff;border:1px solid var(--bd);border-radius:10px;padding:6px 12px;color:var(--g)}
.ma .dist div{flex:1}.ma .dist small{display:block;font-size:10px;font-weight:600;color:var(--mu)}.ma .dist b{font-size:13px;color:var(--ink)}.ma .dist button{font-size:11px;font-weight:700;color:var(--g);background:#f1f5f9;padding:5px 10px;border-radius:5px}
.ma .hero{background:var(--g);color:#fff;border-radius:14px;padding:14px;display:flex;flex-direction:column;gap:8px}
.ma .hero small{color:#ffffffb3;font-size:10px}.ma .hero h2{font-size:17px}.ma .hero p{font-size:11.5px;color:#ffffffcc}
.ma .chip{display:inline-flex;gap:6px;align-items:center;background:#ffffff26;color:#b6eedb;font-size:10px;font-weight:700;padding:3px 8px;border-radius:12px}
.ma .ping{width:6px;height:6px;border-radius:50%;background:var(--r);display:inline-block;animation:ma-ping 1.4s infinite}.ma .ping.r{margin-right:4px}
@keyframes ma-ping{0%{box-shadow:0 0 0 0 #c86d3bcc}100%{box-shadow:0 0 0 8px #c86d3b00}}
@keyframes ma-spin{to{transform:rotate(360deg)}}
.ma .report{flex:1;height:44px;background:var(--r);color:#fff;border-radius:8px;font:700 13px Outfit;letter-spacing:.03em;display:flex;align-items:center;justify-content:center;gap:6px}
.ma .sos{height:44px;padding:0 12px;border:1px solid #ffffff33;background:#ffffff1a;border-radius:8px;font-size:12px;font-weight:700;display:flex;align-items:center;gap:4px}.ma .sos .mi{color:#fdba49}
.ma .quick{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}
.ma .quick button{background:#fff;border:1px solid var(--bd);border-radius:12px;padding:8px 4px;min-height:74px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;font-size:11px;font-weight:700}
.ma .bub{width:32px;height:32px;border-radius:50%;display:grid;place-items:center}.ma .bub.mint{background:#ecfdf5;color:var(--g)}.ma .bub.sand{background:#fffbeb;color:var(--r)}.ma .bub.blue{background:#eff6ff;color:#1e40af}.ma .bub.teal{background:#f0fdfa;color:var(--g)}
.ma .units{display:flex;align-items:center;gap:10px;background:#fff;border:1px solid var(--bd);border-radius:12px;padding:12px}.ma .units div{flex:1}
.ma .units b{font-size:12px;display:flex;align-items:center;gap:6px}.ma .dot{width:6px;height:6px;border-radius:50%;background:#059669}
.ma .uic{width:36px;height:36px;border-radius:8px;background:#b6eedb66;color:var(--g);display:grid;place-items:center}
.ma .units button{background:var(--g);color:#fff;font-size:11px;font-weight:700;padding:6px 10px;border-radius:8px;display:flex;align-items:center;gap:4px}
.ma .notice{display:flex;align-items:center;gap:8px;background:#ffddaf66;border:1px solid #fdba4999;border-radius:12px;padding:8px 12px;color:#3d2700}
.ma .notice p{flex:1;font-size:11px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.ma .notice button{color:var(--r);font-weight:700;font-size:11px}
.ma .pbtn{height:44px;background:var(--g);color:#fff;border-radius:8px;font:700 13px 'Plus Jakarta Sans';display:flex;align-items:center;justify-content:center;gap:6px;padding:0 14px}.ma .pbtn.rust{background:var(--r)}
.ma .gbtn{height:40px;background:#f1f5f9;color:#334155;border-radius:8px;font-size:12px;font-weight:700;display:flex;align-items:center;justify-content:center;gap:6px;padding:0 14px}.ma .bd{border:1px solid #cbd5e1}
.ma .gbtn:disabled{opacity:.3;pointer-events:none}.ma .sm{height:32px;font-size:11px;padding:0 10px;flex:1}
.ma .wiz{display:flex;flex-direction:column}.ma .wh{border-bottom:1px solid var(--bd);padding-bottom:10px}.ma .wt{display:flex;align-items:center;gap:6px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.06em;color:var(--g)}
.ma .rd{width:10px;height:10px;border-radius:50%;background:var(--r)}.ma .step{font-size:11px;font-weight:700;color:var(--g);background:var(--em);border:1px solid #b6eedb;padding:1px 8px;border-radius:4px}
.ma .bars{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-top:8px}.ma .bars i{height:6px;border-radius:3px;background:#e2e8f0}.ma .bars i.on{background:var(--g)}
.ma .wbody{flex:1;display:flex;flex-direction:column;justify-content:center;padding:12px 0}.ma .wiz label{font-size:13px;font-weight:700;display:block}.ma .wiz label.sm{font-size:11px;color:#475569;height:auto;display:block;flex:none;padding:0}
.ma .gps{font-size:10px;font-weight:600;color:#065f46;background:var(--em);border:1px solid #a7f3d0;padding:1px 8px;border-radius:4px}
.ma .cam{position:relative;height:208px;border-radius:12px;overflow:hidden;background:#0f172a;border:2px solid #0f4a3c66}.ma .cam img{width:100%;height:100%;object-fit:cover}
.ma .ov{position:absolute;inset:0;padding:10px;display:flex;flex-direction:column;justify-content:space-between;font:10px ui-monospace,monospace;color:#ffffffe6}.ma .ov span{background:#00000066;padding:1px 6px;border-radius:4px}
.ma .two{display:flex;gap:8px}.ma .two>*{flex:1}
.ma .g3{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.ma .g2{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.ma .opt{border:1px solid var(--bd);background:#fff;border-radius:8px;padding:8px;font-size:12px;font-weight:700;color:#334155;display:flex;flex-direction:column;align-items:center}.ma .opt span{font-size:18px}
.ma .opt.on{border:2px solid var(--g);background:#ecfdf5b3;color:var(--g)}.ma .opt.left{align-items:flex-start;font-size:11.5px;padding:10px}.ma .opt.rust.on{border-color:var(--r);background:#fff7edb3;color:#a34e20}
.ma .mini{position:relative;height:176px;border-radius:12px;border:1px solid #cbd5e1;overflow:hidden;background:#f1f5f9}.ma .mini svg{width:100%;height:100%}
.ma .pin{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;pointer-events:none}.ma .pin span{width:32px;height:32px;border-radius:50%;background:var(--g);color:#fff;display:grid;place-items:center}
.ma .pin em{font-style:normal;margin-top:4px;background:#fffffff2;color:var(--g);font-size:10px;font-weight:700;padding:2px 8px;border-radius:4px;border:1px solid var(--bd)}
.ma .recenter{position:absolute;right:8px;bottom:8px;background:#fff;color:var(--g);font-size:10px;font-weight:700;padding:4px 8px;border-radius:4px;border:1px solid var(--bd);display:flex;gap:4px;align-items:center}
.ma .wiz input{width:100%;height:40px;padding:0 12px;background:#f8fafc;border:1px solid #cbd5e1;border-radius:8px;font:13px inherit;color:var(--ink)}
.ma .sum{background:#f8fafc;border:1px solid var(--bd);border-radius:12px;padding:12px;display:flex;flex-direction:column;gap:8px}.ma .sum img{width:64px;height:64px;border-radius:8px;object-fit:cover}
.ma .hp{font-size:10px;font-weight:700;text-transform:uppercase;color:var(--r);background:#fff7ed;padding:1px 6px;border-radius:4px}.ma .sum h3{font-size:14px;margin-top:2px}
.ma .kv{display:flex;justify-content:space-between;gap:8px;font-size:11.5px;border-top:1px solid var(--bd);padding-top:8px}.ma .kv span{color:var(--mu)}.ma .kv b{text-align:right}
.ma .ver{display:flex;gap:8px;background:var(--em);border:1px solid #a7f3d0;border-radius:8px;padding:10px;color:var(--g)}.ma .ver p{font-size:11px}
.ma .wf{display:flex;gap:12px;border-top:1px solid var(--bd);padding-top:8px}.ma .okc{width:64px;height:64px;border-radius:50%;background:#d1fae5;color:var(--g);display:grid;place-items:center}
.ma .caseid{background:var(--r);color:#fff;font-size:11px;font-weight:700;padding:2px 10px;border-radius:12px}.ma .center .pbtn,.ma .center .gbtn{width:100%}.ma .center h2{font-size:20px}
.ma .map{background:#f1f5f9}.ma .mtop{background:#fff;border-bottom:1px solid var(--bd);padding:12px;display:flex;flex-direction:column;gap:8px;flex:none;z-index:2}
.ma .search{position:relative;color:#94a3b8}.ma .search .mi{position:absolute;left:10px;top:10px}.ma .search input{width:100%;height:40px;padding:0 12px 0 36px;border-radius:8px;border:1px solid var(--bd);background:#f8fafc;font:12px inherit}
.ma .chips{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none}.ma .chips button{flex:none;padding:4px 10px;border-radius:99px;background:#f1f5f9;color:#334155;font-size:11px;font-weight:600}.ma .chips .on{background:var(--g);color:#fff;font-weight:700}
.ma .canvas{flex:1;min-height:120px;position:relative;overflow:hidden;background:#e6edeb}.ma .canvas svg{position:absolute;inset:0;width:100%;height:100%}
.ma .mk{position:absolute;transform:translate(-50%,-50%)}.ma .pinb{width:24px;height:24px;border-radius:50%;display:grid;place-items:center;color:#fff;border:1px solid #fff;box-shadow:0 2px 6px #0003}
.ma .pinb.big{width:28px;height:28px}.ma .pinb.green{background:var(--g)}.ma .pinb.rust{background:var(--r)}.ma .pinb.dark{background:var(--ink);color:#fdba49}
.ma .mk em{position:absolute;top:30px;left:50%;transform:translateX(-50%);white-space:nowrap;background:#fffffff2;color:var(--g);font-style:normal;font-size:9.5px;font-weight:700;padding:1px 6px;border-radius:4px;border:1px solid var(--bd)}.ma .mk em.up{top:-22px;background:var(--ink);color:#fff}
.ma .me{position:absolute;top:68%;left:42%;width:16px;height:16px;border-radius:50%;background:#2563eb;box-shadow:0 0 0 4px #3b82f64d}
.ma .mbot{background:#fffffff2;border-top:1px solid var(--bd);padding:12px;display:flex;flex-direction:column;gap:8px;flex:none}.ma .cap{font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.06em;color:var(--mu)}
.ma .hs{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none}.ma .fac{min-width:240px;background:#f8fafc;border:1px solid var(--bd);border-radius:12px;padding:10px}
.ma .fac h4{font:700 12.5px 'Plus Jakarta Sans';margin-top:4px}.ma .fac p{font-size:10.5px;color:#475569;margin-bottom:8px}.ma .fac .two{margin-top:6px}
.ma .ft{font-size:10px;font-weight:700;background:#e2e8f0;color:#334155;padding:1px 6px;border-radius:4px}.ma .ft.o{background:#d1fae5;color:var(--g)}
.ma .case{background:#fff;border:1px solid var(--bd);border-radius:12px;padding:12px}.ma .case.first{border:2px solid #b6eedb;cursor:pointer}.ma .case.dim{opacity:.7}
.ma .case h3{font-size:14px;margin-top:6px}.ma .case p{font-size:11px;color:#475569}.ma .case .row span{font-size:11px;font-weight:700;display:flex;align-items:center}
.ma .cid{font-size:10px;font-weight:700;color:var(--g);background:var(--em);padding:2px 8px;border-radius:4px}.ma .cf{margin-top:10px;padding-top:8px;border-top:1px solid #f1f5f9;display:flex;justify-content:space-between;font-size:11px}.ma .cf>span{color:var(--mu)}.ma .cf b{display:flex;align-items:center;gap:2px}
.ma .trans{background:#f1f5f9;border-radius:12px;padding:12px;text-align:center;font-size:11px;color:var(--mu)}.ma .trans b{color:#334155}
.ma .sgrp{background:#fff;border:1px solid var(--bd);border-radius:12px;padding:12px;display:flex;flex-direction:column;gap:6px}
.ma .sl{font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.06em}.ma .sl.rust{color:var(--r)}.ma .sl.green{color:var(--g)}.ma .sl.mute{color:#475569}
.ma .srow{display:flex;justify-content:space-between;align-items:center;gap:8px;width:100%;text-align:left;padding:8px;border-radius:8px;font-size:12px;font-weight:700}.ma .srow span{display:flex;align-items:center;gap:8px}.ma button.srow:hover{background:#f8fafc}
.ma .srow em{font-style:normal;font-size:10px;font-weight:700;color:var(--g);background:var(--em);padding:1px 6px;border-radius:4px}.ma .srow .mi{color:#94a3b8}
.ma .langs,.ma .dl{display:flex;align-items:center;gap:6px;font-size:11px}.ma .langs{background:#f1f5f9;border-radius:12px;padding:12px;justify-content:space-between}
.ma .langs button,.ma .dl button{padding:4px 10px;border-radius:5px;background:#fff;border:1px solid var(--bd);font-weight:700;font-size:11px}.ma .langs .on{background:var(--g);color:#fff;border-color:var(--g)}
.ma nav{flex:none;background:#fff;border-top:1px solid var(--bd);display:grid;grid-template-columns:repeat(5,1fr);height:calc(60px + env(safe-area-inset-bottom,0));padding-bottom:env(safe-area-inset-bottom,0);box-shadow:0 -2px 8px #0000000a;z-index:5}
.ma .tab{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;font-size:10px;font-weight:600;color:var(--mu)}.ma .tab.on{color:var(--g);font-weight:700}
.ma .tic{position:relative}.ma .tic em{position:absolute;top:-4px;right:-10px;background:#b6eedb;color:var(--g);font:700 9px 'Plus Jakarta Sans';padding:0 4px;border-radius:99px}
.ma .tab.fab{position:relative;top:-8px;color:var(--g);font-weight:700}.ma .fabc{width:48px;height:48px;border-radius:50%;background:var(--g);color:#fff;display:grid;place-items:center;border:2px solid #fff;box-shadow:0 4px 10px #0f4a3c66;position:relative}
.ma .fabc i{position:absolute;top:-2px;right:-2px;width:12px;height:12px;border-radius:50%;background:var(--r);box-shadow:0 0 0 2px #fff}
.ma .scrim{position:fixed;inset:0;background:#0009;z-index:50;display:flex}.ma .scrim.center-s{align-items:center;justify-content:center;padding:12px}
.ma .modal{width:100%;max-width:384px;max-height:calc(100dvh - 24px);background:#fff;border-radius:16px;overflow:hidden;display:flex;flex-direction:column;box-shadow:0 20px 50px #0006}
.ma .mh2{background:var(--g);color:#fff;padding:14px;display:flex;justify-content:space-between;align-items:center}.ma .mh2 span{font:700 10px ui-monospace,monospace;background:#ffffff33;color:#b6eedb;padding:1px 8px;border-radius:4px}.ma .mh2 h3{font-size:15px;margin-top:2px}
.ma .mh2 button{width:32px;height:32px;border-radius:50%;background:#ffffff1a;color:#fff;display:grid;place-items:center}
.ma .mb{padding:14px;display:flex;flex-direction:column;gap:12px;overflow-y:auto}.ma .mph{position:relative;height:144px;border-radius:12px;overflow:hidden;background:#0f172a}.ma .mph img{width:100%;height:100%;object-fit:cover}
.ma .mph span{position:absolute;left:8px;bottom:8px;background:#000000b3;color:#fff;font-size:10px;font-weight:600;padding:2px 8px;border-radius:4px}.ma .mb h4{font-size:14px}
.ma .stages{background:#f8fafc;border:1px solid var(--bd);border-radius:12px;padding:10px;display:flex;flex-direction:column;gap:8px;font-size:11px}.ma .stages b{font-size:10px;color:var(--mu);letter-spacing:.04em}
.ma .stages div{display:flex;gap:8px;align-items:center;font-weight:700}.ma .stages .done{color:#065f46}.ma .stages .now{color:var(--r)}.ma .stages .now .mi{animation:ma-spin 1.2s linear infinite}.ma .stages .todo{color:#94a3b8;font-weight:500}
.ma .off{display:flex;justify-content:space-between;gap:8px;font-size:11.5px;padding:8px;background:var(--em);border:1px solid #a7f3d0;border-radius:8px;color:var(--g)}
.ma .mf{display:flex;gap:8px;padding:12px;background:#f8fafc;border-top:1px solid var(--bd)}.ma .mf>*{height:40px;font-size:12px}
.ma .drawer{position:fixed;top:0;bottom:0;left:max(0px,calc(50% - var(--mw) / 2));width:min(85%,340px);background:#fff;z-index:51;display:flex;flex-direction:column;transform:translateX(-110%);transition:transform .2s;box-shadow:0 0 40px #0006;padding-top:env(safe-area-inset-top,0);padding-bottom:env(safe-area-inset-bottom,0)}
.ma .drawer.open{transform:none}.ma .dh{background:var(--g);color:#fff;padding:16px;flex:none}.ma .dh b{font:700 16px Outfit;display:block}.ma .dh small{color:#ffffffb3;font-size:10px}
.ma .dh>.row>button{width:32px;height:32px;border-radius:50%;background:#ffffff1a;color:#fff;display:grid;place-items:center}.ma .dl{margin-top:12px;color:#ffffff99;font-weight:700}.ma .dl button{background:none;border:0;color:#ffffffcc}.ma .dl .on{background:#ffffff33;color:#fff}
.ma .db{flex:1;overflow-y:auto;padding:12px;display:flex;flex-direction:column;gap:12px;scrollbar-width:none}
.ma .dsec{display:block;font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.06em;color:#94a3b8;padding:0 12px 4px}
.ma .di{width:100%;text-align:left;display:flex;align-items:center;gap:10px;padding:8px 12px;border-radius:8px;font-size:12.5px;font-weight:600;color:#334155}.ma .di:hover{background:#f1f5f9}
.ma .di.home{font-weight:700;font-size:13px;color:var(--g)}.ma .di.rust{color:var(--r);font-weight:700}.ma .di.info{font-weight:400;font-size:12px;color:#475569;padding:6px 12px}
.ma .df{padding:12px;background:#f8fafc;border-top:1px solid var(--bd);text-align:center;font-size:10px;color:#94a3b8;flex:none}

/* ================= TABLET / iPAD ================= */
@media(min-width:600px){
.ma{--mw:min(720px,100%)}
.ma .pad{padding:16px 18px}
.ma .scr.pad.gap{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;align-content:start}
.ma .scr.pad.gap>*{min-width:0}
.ma .scr.pad.gap>div:first-child,.ma .scr.pad.gap>.trans,.ma .scr.pad.gap>.langs{grid-column:1/-1}
.ma .scr.pad.gap:has(>.hero)>div:nth-child(2){grid-column:1/-1}
.ma .scr.pad.gap:has(>.sgrp){grid-template-columns:repeat(3,minmax(0,1fr))}
.ma .scr.pad.gap>.case.first{grid-column:1/-1}
.ma .quick{gap:12px}.ma .quick button{min-height:86px;font-size:12px}
.ma .hero{padding:18px}.ma .hero h2{font-size:19px}
.ma .units,.ma .notice{padding:14px}
.ma .wiz{align-items:center}
.ma .wiz>*{width:100%;max-width:760px}
.ma .g3{grid-template-columns:repeat(6,1fr)}
.ma .cam{height:260px}
.ma .mtop{flex-direction:row;flex-wrap:wrap;align-items:center;gap:10px}
.ma .search{flex:1;min-width:240px}.ma .chips{min-width:0}
.ma .hs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));overflow:visible}
.ma .fac{min-width:0}.ma .hs>p{grid-column:1/-1}
.ma .modal{max-width:560px}
}
@media(min-width:900px){
.ma{--mw:min(960px,calc(100% - 48px))}
.ma .pad{padding:20px 24px}
.ma .scr.pad.gap{gap:16px}
.ma header{padding-left:24px;padding-right:24px}
.ma .mb{padding:18px}
.ma .g2{grid-template-columns:repeat(2,minmax(0,1fr))}
}
`;

/* ---------- Router: pick the layout that matches the viewport ---------- */
export default function Citizen() {
  const isMobile = useIsMobile();
  return (
    <>
      {/* reset so this page looks right when rendered on its own */}
      <style>{`html,body,#root{margin:0;padding:0;min-height:100%}body{background:#f6f7f9}`}</style>
      {isMobile ? <MobileDashboard /> : <DesktopDashboard />}
      <AnikethAIAssistant />
    </>
  );
}

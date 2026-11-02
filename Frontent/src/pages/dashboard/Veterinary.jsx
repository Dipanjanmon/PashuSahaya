import AnikethAIAssistant from '../../components/AnikethAIAssistant';
import { useState, useMemo, useEffect } from "react";
import {
  LayoutDashboard, ClipboardList, PawPrint, Stethoscope, Syringe, FileText, Pill, FlaskConical, Microscope, Siren, Megaphone, Activity, IdCard, Settings, LogOut, Search, Download, Plus, AlertTriangle, MapPin, Building2, User, CheckCircle2, Clock, CircleDot, ChevronLeft, ChevronRight, ArrowRight, Printer, Snowflake, Bell, Droplets, Truck, CalendarDays, ShieldPlus, Menu, ShieldCheck, ClipboardCheck, ChevronDown, Home, FolderOpen, LayoutGrid, ArrowLeft, Phone, Navigation, X, Radio, Satellite, UserPlus, ShieldAlert, RefreshCw, Mic, Map as MapIcon, List, Hospital, Pencil, Wind, Scan, Users
} from "lucide-react";
import "./veterinary.css";

/* =========================================================================
 * Veterinary Dashboard — ONE file containing both views
 * -------------------------------------------------------------------------
 * Desktop -> full clinical portal (sidebar, tables, patient registry)
 * Mobile  -> phone UI (top bar, bottom tab nav, patients + emergency cases)
 *
 * The viewport is detected at runtime and switches live on resize.
 * ======================================================================= */

function detectMobile() {
  if (typeof window === "undefined") return false;

  const width = window.innerWidth || document.documentElement.clientWidth || 0;
  if (width <= 1024) return true;

  const ua = (typeof navigator !== "undefined" && navigator.userAgent) || "";
  const uaMobile =
    /Android|iPhone|iPad|iPod|Mobile|Tablet|Silk|Kindle|Opera Mini|IEMobile|Windows Phone|webOS|BlackBerry/i.test(ua);
  const touchPoints = (typeof navigator !== "undefined" && navigator.maxTouchPoints) || 0;
  const iPadOnMac = /Macintosh/i.test(ua) && touchPoints > 1;

  let coarse = false;
  try { coarse = window.matchMedia("(pointer: coarse)").matches; } catch (e) { /* ignore */ }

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

/* ============================ DESKTOP VIEW ============================ */
const DesktopVeterinary = (() => {

const G = "#164430"; // Clinic Green
const GD = "#0f3323";

/* ----------------------------- Initial Data ----------------------------- */
const INITIAL_STATS = [
  { label: "Assigned Cases", tag: "+3 today", tagStyle: "bg-emerald-50 text-emerald-700", value: "14", note: "Active in Ward Queue" },
  { label: "Urgent Cases", tag: "Immediate Review", tagStyle: "bg-red-100 text-red-700", value: "03", note: "Critical Triage Alerts", red: true },
  { label: "Today's Visits & Rounds", tag: "4 of 8 Done", tagStyle: "bg-stone-100 text-stone-600", value: "08", note: "4 completed • 4 pending" },
  { label: "Pending Reports & Labs", tag: "Awaiting Sign-off", tagStyle: "bg-amber-50 text-amber-700", value: "05", note: "2 pathology • 3 radiology" },
];

const INITIAL_CRITICAL = [
  {
    id: "PS-2026-01482",
    species: "Canine (Street Indie)",
    badge: "CODE RED",
    badgeStyle: "bg-red-600 text-white animate-pulse",
    condition: "Compound tibia-fibula fracture with severe active arterial hemorrhage. Secondary hypovolemic shock. Animal alert.",
    location: "Shyambazar 5-Point Crossing, Ward 12",
    unit: "Unit: Belgharia Triage Unit 04 (AMB-03)",
    status: "In Transit (ETA 8 mins)",
    statusStyle: "text-red-700 font-bold",
    vitals: "Temp: 38.6°C • HR: 144 bpm • CRT: 2.5s",
    surgeon: "Dr. Suniti Sen (Lead Trauma Surgeon)",
    type: "ot"
  },
  {
    id: "PS-2026-01509",
    species: "Bovine (Indigenous Gir Cow)",
    badge: "URGENT FIELD ALERT",
    badgeStyle: "bg-amber-50 text-amber-800 border border-amber-300 font-bold",
    condition: "Deep basal horn avulsion laceration, active myiasis (Maggot Wound Grade 2), mild pyrexia. Clean dressing applied.",
    location: "VIP Road, Kestopur Bridge, Northbound Lane",
    unit: "Unit: Barasat Dairy Task Force (Dr. Roy)",
    status: "Field Stabilization Complete",
    statusStyle: "text-blue-700 font-bold",
    vitals: "Temp: 39.8°C • Rumen Contraction: 1/2min",
    surgeon: "Dr. Amitava Roy (V.O.)",
    type: "rx"
  },
  {
    id: "PS-2026-01514",
    species: "Feline (Domestic Cat)",
    badge: "TOXICOSIS / ICU",
    badgeStyle: "bg-red-600 text-white font-bold",
    condition: "Suspected ethylene glycol ingestion; hypothermic (96.4°F), anuric, metabolic acidosis. Admitted to ICU cage 2.",
    location: "CIT Road Scheme IV-M, Beleghata",
    unit: "Unit: Salt Lake Poly OPD Desk",
    status: "In ICU Cage 02 (IV Ringers Active)",
    statusStyle: "text-amber-700 font-bold",
    vitals: "Temp: 35.8°C • Blood pH: 7.18 • Anuric",
    surgeon: "Dr. P. K. Das (Critical Care)",
    type: "lab"
  },
];

const INITIAL_CASES = [
  { id: "PS-2026-01482", species: "Canine", breed: "Street Indie Dog", loc: "Shyambazar, Ward 12", cond: "Compound hind paw fracture & arterial bleed", pri: "Critical", status: "In Transit (OT Ready)", temp: "38.6°C", hr: "144 bpm" },
  { id: "PS-2026-01509", species: "Bovine", breed: "Indigenous Gir Cow", loc: "VIP Road Near Bridge", cond: "Basal horn laceration with myiasis", pri: "Urgent", status: "Stabilized", temp: "39.8°C", hr: "68 bpm" },
  { id: "PS-2026-01465", species: "Canine", breed: "Indie Community Stray", loc: "Baghbazar Circular Rail", cond: "Sarcoptic mange & secondary dermatitis", pri: "Routine", status: "OPD Follow-up", temp: "38.2°C", hr: "110 bpm" },
  { id: "PS-2026-01422", species: "Caprine", breed: "Bengal Goat", loc: "Rajarhat Main Road", cond: "Ruminal tympany (bloat) & indigestion", pri: "Urgent", status: "In Observation", temp: "39.1°C", hr: "88 bpm" },
  { id: "PS-2026-01398", species: "Avian", breed: "Black Kite (Raptor)", loc: "Salt Lake Sector 1", cond: "Nylon manja wing laceration", pri: "Normal", status: "Aviary Rehab", temp: "41.2°C", hr: "280 bpm" },
  { id: "PS-2026-01384", species: "Equine", breed: "Mounted Police Mount", loc: "Maidan Paddock #3", cond: "Hoof thrush & tendon debridement", pri: "Routine", status: "CuSO4 Regimen", temp: "37.8°C", hr: "42 bpm" },
];

const INITIAL_REGISTRY = [
  { tag: "IN-WB-2026-8812", species: "Bovine", breed: "Gir Cow", owner: "Nadia Rural Dairy Co-op", dx: "Bovine Mastitis (Subclinical)", visit: "22 Oct 2026", by: "Dr. Sen", next: "5-day Ceftiofur course completed", rabies: "Vaccinated (Batch #R-41)" },
  { tag: "IN-WB-2026-7490", species: "Canine", breed: "Indie Stray", owner: "Arjun Mukherjee (Civic Feeder)", dx: "Post-Rabies Prophylaxis & Castration", visit: "19 Oct 2026", by: "OPD-2", next: "Suture removal & ear-notch inspection", rabies: "ARV Booster Due Nov 2027" },
  { tag: "IN-WB-2026-6104", species: "Caprine", breed: "Bengal Goat", owner: "Bikash Mondal (Livestock)", dx: "Enterotoxaemia prophylaxis", visit: "15 Oct 2026", by: "Field Camp", next: "Booster dose due in 14 days", rabies: "N/A" },
  { tag: "IN-WB-2026-9031", species: "Equine", breed: "Carriage Horse", owner: "Mohammed Salim (Hastings)", dx: "Tendon strain & hoof thrush", visit: "24 Oct 2026", by: "ER Desk", next: "CuSO4 antiseptic bath & immobilization", rabies: "Tetanus Toxoid Administered" },
];

const LAB_REPORTS = [
  { id: "LAB-2026-0418", caseId: "PS-2026-01514", animal: "Feline (Cat)", test: "Stat Blood Gas & Electrolytes", status: "Critical (Awaiting Sign-off)", ph: "7.18 (Acidosis)", pco2: "28 mmHg", hco3: "11 mEq/L", bun: "84 mg/dL", tech: "Pathologist Dr. M. Roy", time: "11:45 AM Today" },
  { id: "LAB-2026-0412", caseId: "PS-2026-01509", animal: "Bovine (Gir Cow)", test: "Horn Exudate Culture & Sensitivity", status: "Completed ✓", ph: "7.38 (Normal)", pco2: "39 mmHg", hco3: "24 mEq/L", bun: "18 mg/dL", tech: "State Micro Lab", time: "Yesterday" },
  { id: "LAB-2026-0409", caseId: "PS-2026-01482", animal: "Canine (Street Dog)", test: "Pre-Op Crossmatch & Hemogram", status: "Ready for OT", ph: "7.34 (Compensated)", pco2: "34 mmHg", hco3: "21 mEq/L", bun: "22 mg/dL", tech: "Belgachia Diagnostic Desk", time: "09:10 AM Today" },
];

const PHARMACY_INVENTORY = [
  { item: "Ceftiofur Sodium 1g Inj", cat: "3rd Gen Cephalosporin", stock: "48 Vials", unit: "10 ml vial", status: "Adequate", reorder: "20 Vials" },
  { item: "Meloxicam 5mg/ml Inj", cat: "NSAID / Analgesic", stock: "112 Vials", unit: "30 ml vial", status: "Good", reorder: "30 Vials" },
  { item: "Ringers Lactate 500ml", cat: "IV Resuscitation Fluids", stock: "280 Bags", unit: "500 ml IV", status: "Adequate", reorder: "100 Bags" },
  { item: "Rabies Immunoglobulin (eRIG)", cat: "Biological Prophylaxis", stock: "24 Vials", unit: "5 ml (1000 IU)", status: "Low Stock Alert", reorder: "20 Vials" },
  { item: "Polyvalent Snake Antivenom", cat: "Emergency Antidote", stock: "16 Vials", unit: "10 ml lyoph.", status: "Critical Reserve", reorder: "15 Vials" },
  { item: "Ivermectin 1% Sterile Sol.", cat: "Endectocide / Antiparasitic", stock: "64 Bottles", unit: "50 ml bottle", status: "Good", reorder: "15 Bottles" },
];

const SCHEDULE_ITEMS = [
  { time: "08:30 AM", state: "Done", title: "Veterinary Inpatient Ward Rounds", desc: "Salt Lake Polyclinic Ward 3: 6 canines examined, post-op dressings changed." },
  { time: "10:15 AM", state: "Done", title: "Case Review & Tele-Triage", desc: "KMC Ward 12 rapid response telephone briefing with Triage Officer Dr. A. Roy." },
  { time: "12:00 PM", state: "ACTIVE", title: "Diagnostic Blood Gas Sign-Off", desc: "Review ethylene glycol cat acidosis panel and approve sodium bicarbonate IV drip." },
  { time: "02:30 PM", state: "Upcoming", title: "Scheduled Minor Surgery (OT 2)", desc: "Wound debridement, pin fixation & cast for Street Dog Case #PS-2026-01482." },
  { time: "04:00 PM", state: "Scheduled", title: "Anti-Rabies Drive Ward Review", desc: "Quarterly coverage audit with Municipal Public Health Veterinary Inspector." },
  { time: "05:30 PM", state: "Scheduled", title: "Mobile Vet Ambulance Check", desc: "Inspection of hydraulic hoist van and cold chain vaccine transport log." },
];

/* ----------------------------- Main Dashboard Component ----------------------------- */
function VeterinaryDashboard() {
  const [activeNav, setActiveNav] = useState("overview");
  const [cases, setCases] = useState(INITIAL_CASES);
  const [registry, setRegistry] = useState(INITIAL_REGISTRY);
  const [criticalList, setCriticalList] = useState(INITIAL_CRITICAL);
  const [searchQuery, setSearchQuery] = useState("");
  const [caseFilter, setCaseFilter] = useState("all");
  const [currentTime, setCurrentTime] = useState(new Date());

  // Interactive Modals State
  const [selectedOTCase, setSelectedOTCase] = useState(null);
  const [selectedPrescribeCase, setSelectedPrescribeCase] = useState(null);
  const [selectedLabReport, setSelectedLabReport] = useState(null);
  const [showIntakeModal, setShowIntakeModal] = useState(false);
  const [toast, setToast] = useState(null);

  // New Intake Form
  const [intakeSpecies, setIntakeSpecies] = useState("Canine");
  const [intakeBreed, setIntakeBreed] = useState("Indie Stray");
  const [intakeLoc, setIntakeLoc] = useState("Shyambazar 5-Point, Ward 12");
  const [intakeCond, setIntakeCond] = useState("Laceration wound & mild shock");
  const [intakePri, setIntakePri] = useState("Urgent");
  const [intakeTemp, setIntakeTemp] = useState("38.8°C");
  const [intakeHr, setIntakeHr] = useState("120 bpm");

  // Prescription Form
  const [rxDrug, setRxDrug] = useState("Ceftiofur 1g IV OD for 5 days");
  const [rxNsaid, setRxNsaid] = useState("Meloxicam 0.2mg/kg SC OD for 3 days");
  const [rxInstructions, setRxInstructions] = useState("Sterile saline wound flush daily; keep dry in clean kennel.");

  // OT Pre-Op Checklist
  const [otFastChecked, setOtFastChecked] = useState(true);
  const [otIvChecked, setOtIvChecked] = useState(true);
  const [otConsentChecked, setOtConsentChecked] = useState(true);
  const [otAnesthesiaChecked, setOtAnesthesiaChecked] = useState(false);

  // Live IST Clock
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  };

  const handleCreateIntake = (e) => {
    e.preventDefault();
    const newId = `PS-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const newCase = {
      id: newId,
      species: intakeSpecies,
      breed: intakeBreed,
      loc: intakeLoc,
      cond: intakeCond,
      pri: intakePri,
      status: "Admitted to Ward",
      temp: intakeTemp,
      hr: intakeHr
    };
    setCases((prev) => [newCase, ...prev]);
    setShowIntakeModal(false);
    showToast(`Clinical Intake #${newId} admitted successfully!`, "success");
  };

  const handleSavePrescription = (e) => {
    e.preventDefault();
    showToast(`Clinical Prescription logged & signed for Case #${selectedPrescribeCase.id}!`, "success");
    setSelectedPrescribeCase(null);
  };

  const handleConfirmOT = () => {
    showToast(`OT 02 prepped & sterilized for Case #${selectedOTCase.id}. Surgical team alerted!`, "success");
    setSelectedOTCase(null);
  };

  const handleExportPDF = () => {
    showToast("Generating Daily Veterinary Clinical Registry PDF (1.4 MB)...", "success");
  };

  // Filtered cases
  const filteredCases = useMemo(() => {
    return cases.filter((c) => {
      const matchFilter =
        caseFilter === "all" ||
        (caseFilter === "critical" && c.pri === "Critical") ||
        (caseFilter === "urgent" && c.pri === "Urgent") ||
        (caseFilter === "routine" && (c.pri === "Routine" || c.pri === "Normal")) ||
        c.species.toLowerCase() === caseFilter.toLowerCase();

      const matchQuery =
        !searchQuery.trim() ||
        c.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.species.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.cond.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.loc.toLowerCase().includes(searchQuery.toLowerCase());

      return matchFilter && matchQuery;
    });
  }, [cases, caseFilter, searchQuery]);

  return (
    <div className="min-h-screen bg-[#FAF9F5] text-[#1B1C19] font-sans antialiased flex flex-col selection:bg-emerald-500/20">
      
      {/* 1. NATIONAL SOVEREIGN TRICOLOR RIBBON */}
      <div className="h-1.5 w-full bg-gradient-to-r from-[#FF9933] via-white to-[#138808] sticky top-0 z-[60]" />

      {/* 2. OFFICIAL VETERINARY MASTHEAD */}
      <header className="bg-[#08291F] text-[#E8EFEA] border-b border-[#14452F]/70 sticky top-1.5 z-50 shadow-sm">
        <div className="max-w-[1440px] mx-auto px-6 py-2.5 flex items-center justify-between gap-4">
          
          {/* Left: VCI Emblem & Hospital Title */}
          <div className="flex items-center gap-3.5">
            <div className="w-9 h-9 rounded-xl bg-[#14452F] text-amber-300 border border-white/10 flex items-center justify-center font-bold text-lg shadow-xs">
              <Stethoscope size={20} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold tracking-widest text-amber-300 uppercase bg-[#14452F] px-2 py-0.5 rounded border border-white/10 font-bold">
                  Veterinary Council of India • ARDD
                </span>
                <span className="text-[10px] text-emerald-200/80 font-medium">
                  VCI Reg #WB-VET-8491
                </span>
              </div>
              <h1 className="text-base font-bold text-stone-900 leading-tight">
                PashuSahay <span className="text-emerald-700 font-semibold text-xs tracking-normal">• Clinical Veterinary & Tele-Triage Portal</span>
              </h1>
            </div>
          </div>

          {/* Center: Live Clinic Status & Clock */}
          <div className="hidden xl:flex items-center gap-4 bg-[#14452F]/60 border border-white/10 rounded-full px-3.5 py-1 text-xs">
            <div className="flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600" />
              </span>
              <span className="font-semibold text-white">Polyclinic Trauma Bay Active</span>
              <span className="text-white/30">•</span>
              <span className="text-emerald-200 font-mono">
                {currentTime.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })} • {currentTime.toLocaleTimeString("en-IN")} IST
              </span>
            </div>
          </div>

          {/* Right: Actions, Return to Portal & Doctor Profile */}
          <div className="flex items-center gap-3">
            <a
              href="/"
              className="px-3 py-1.5 rounded-lg border border-white/15 bg-white/10 hover:bg-white/20 text-white text-xs font-semibold flex items-center gap-1.5 transition-all shadow-xs"
            >
              <ArrowLeft size={13} /> Return to Portal
            </a>

            <button
              onClick={() => setShowIntakeModal(true)}
              className="px-3.5 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-500 text-[#08291F] text-xs font-black flex items-center gap-1.5 shadow-sm transition-all"
            >
              <Plus size={14} /> New Clinical Intake
            </button>

            {/* Doctor Pill */}
            <div className="flex items-center gap-2 pl-2 border-l border-white/15">
              <div className="w-7 h-7 rounded-full bg-amber-400 text-[#08291F] flex items-center justify-center font-black text-xs">
                DS
              </div>
              <div className="hidden lg:block text-left text-xs leading-tight">
                <b className="block text-white">Dr. Suniti Sen</b>
                <span className="text-[10px] text-emerald-300 font-medium">Senior Veterinary Surgeon</span>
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
              Clinical Workspace
            </div>

            {[
              { id: "overview", label: "Clinical Queue", icon: LayoutDashboard, badge: "3 Urgent", badgeCls: "bg-red-100 text-red-800 font-bold animate-pulse" },
              { id: "cases", label: "Assigned Cases", icon: ClipboardList, badge: cases.length, badgeCls: "bg-emerald-100 text-emerald-800 font-bold" },
              { id: "registry", label: "Patient Registry (INAPH)", icon: PawPrint, badge: registry.length },
              { id: "lab", label: "Diagnostics & Labs", icon: FlaskConical, badge: "2 New", badgeCls: "bg-amber-100 text-amber-800 font-bold" },
              { id: "pharmacy", label: "Pharmacy & Fluids", icon: Pill, badge: "Stock" },
              { id: "teletriage", label: "Field Tele-Triage", icon: Siren, badge: "Live GPS" },
            ].map((nav) => {
              const Icon = nav.icon;
              const isActive = activeNav === nav.id;
              return (
                <button
                  key={nav.id}
                  onClick={() => setActiveNav(nav.id)}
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
                    <span className={`text-[10px] px-1.5 py-0.5 rounded font-bold ${nav.badgeCls || (isActive ? "bg-emerald-800 text-white" : "bg-stone-100 text-stone-600")}`}>
                      {nav.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Quick Doctor Desk Box */}
          <div className="mt-6 pt-4 border-t border-[#E2E8E4]">
            <div className="bg-emerald-50/70 border border-emerald-200 rounded-xl p-3 text-left">
              <div className="flex items-center gap-2 text-emerald-950 font-bold text-xs mb-1">
                <ShieldPlus size={15} className="text-emerald-700" /> Duty Roster
              </div>
              <p className="text-[11px] text-emerald-800 leading-snug mb-2">
                Shift: Morning Emergency Bay (08:00 - 16:00)<br />
                OT 2 Prepared for Orthopedic Pinning
              </p>
              <button
                onClick={handleExportPDF}
                className="w-full py-1.5 bg-white border border-stone-300 hover:bg-stone-50 text-stone-800 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 shadow-xs"
              >
                <Printer size={13} /> Export Daily Log (PDF)
              </button>
            </div>

            <div className="mt-4 px-2 text-[10px] text-stone-400 text-center leading-normal">
              State Veterinary Polyclinic Network<br />
              WBUAFS & ARDD Directorate © 2026
            </div>
          </div>
        </aside>

        {/* MAIN DISPLAY CONTENT */}
        <main className="space-y-6">

          {/* ===================== VIEW 1: CLINICAL OVERVIEW & TRIAGE ===================== */}
          {activeNav === "overview" && (
            <div className="space-y-6 animate-in fade-in duration-200">
              
              {/* TOP HEADER SUMMARY BAR */}
              <div className="flex flex-wrap items-center justify-between gap-4 bg-white border border-[#E2E8E4] rounded-xl p-5 shadow-xs">
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-lg font-bold text-stone-900">Veterinary Clinical Command & Triage</h2>
                    <span className="text-[10px] px-2 py-0.5 bg-emerald-100 text-emerald-800 font-bold rounded">
                      Ward 1–28 Grid
                    </span>
                  </div>
                  <p className="text-xs text-stone-500 mt-0.5">
                    Inpatient triage, surgical schedule, diagnostic reviews, and assigned field emergency cases across Kolkata & North 24 Parganas.
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={handleExportPDF}
                    className="px-3 py-1.5 bg-white border border-stone-300 hover:bg-stone-50 text-stone-700 rounded-lg text-xs font-semibold flex items-center gap-1.5 shadow-xs"
                  >
                    <Printer size={13} /> Export Daily Registry
                  </button>
                  <button
                    onClick={() => setShowIntakeModal(true)}
                    className="px-3.5 py-1.5 bg-[#14452F] hover:bg-[#08291F] text-white font-bold rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-xs"
                  >
                    <Plus size={14} /> New Clinical Intake
                  </button>
                </div>
              </div>

              {/* STATS OVERVIEW */}
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                {INITIAL_STATS.map((s) => (
                  <div key={s.label} className="bg-white border border-[#E2E8E4] rounded-xl p-4 shadow-xs">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs text-stone-500 font-medium">{s.label}</span>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${s.tagStyle}`}>
                        {s.tag}
                      </span>
                    </div>
                    <div className={`text-2xl font-bold mb-0.5 ${s.red ? "text-red-700" : "text-stone-900"}`}>
                      {s.value}
                    </div>
                    <div className="text-[11px] text-stone-500">{s.note}</div>
                  </div>
                ))}
              </div>

              {/* CRITICAL CODE-RED TRIAGE CARDS */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold text-stone-400 uppercase tracking-wider flex items-center gap-1.5">
                    <AlertTriangle size={14} className="text-red-600" />
                    Immediate Clinical Triage & Emergency Alerts (3)
                  </h3>
                  <span className="text-[11px] text-stone-500 font-medium">Prioritized by Trauma Grade</span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                  {criticalList.map((crit) => (
                    <div key={crit.id} className="bg-white border border-[#E2E8E4] rounded-xl p-4 shadow-xs flex flex-col justify-between space-y-3">
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-mono text-xs font-bold text-stone-900">{crit.id}</span>
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${crit.badgeStyle}`}>
                            {crit.badge}
                          </span>
                        </div>
                        <div className="text-xs font-bold text-stone-800">{crit.species}</div>
                        <p className="text-xs text-stone-600 mt-1 leading-snug">{crit.condition}</p>
                      </div>

                      <div className="space-y-1.5 bg-stone-50 p-2.5 rounded-lg border border-[#E2E8E4] text-[11px] text-stone-600 font-medium">
                        <div className="flex items-center gap-1.5">
                          <MapPin size={12} className="text-stone-400 shrink-0" />
                          <span className="truncate">{crit.location}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Activity size={12} className="text-emerald-700 shrink-0" />
                          <span>{crit.vitals}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Clock size={12} className="text-amber-600 shrink-0" />
                          <span className={crit.statusStyle}>{crit.status}</span>
                        </div>
                      </div>

                      <div>
                        {crit.type === "ot" && (
                          <button
                            onClick={() => setSelectedOTCase(crit)}
                            className="w-full py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 shadow-xs transition-colors"
                          >
                            <ShieldPlus size={13} /> Prep OT 2 & Surgical Stretcher
                          </button>
                        )}
                        {crit.type === "rx" && (
                          <button
                            onClick={() => setSelectedPrescribeCase(crit)}
                            className="w-full py-2 bg-[#14452F] hover:bg-[#08291F] text-white font-bold rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 shadow-xs transition-colors"
                          >
                            <Pill size={13} /> Review & Sign Prescription
                          </button>
                        )}
                        {crit.type === "lab" && (
                          <button
                            onClick={() => setSelectedLabReport(LAB_REPORTS[0])}
                            className="w-full py-2 bg-stone-800 hover:bg-stone-900 text-white rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 shadow-xs transition-colors"
                          >
                            <FlaskConical size={13} /> View Stat Blood Gas Panel
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* GRID: CASES TABLE & SURGICAL SCHEDULE */}
              <div className="grid grid-cols-1 xl:grid-cols-[1fr_360px] gap-6 items-start">
                
                {/* CASES TABLE */}
                <div className="bg-white border border-[#E2E8E4] rounded-xl p-5 shadow-xs space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#E2E8E4]">
                    <div>
                      <h3 className="text-sm font-bold text-stone-900">Inpatient Clinical Worklist</h3>
                      <p className="text-[11px] text-stone-500">Live patients admitted or slated for intervention.</p>
                    </div>

                    {/* Filter pills */}
                    <div className="flex items-center gap-1 bg-stone-100 p-1 rounded-lg text-xs">
                      {["all", "Critical", "Urgent", "Routine"].map((tab) => (
                        <button
                          key={tab}
                          onClick={() => setCaseFilter(tab)}
                          className={`px-2.5 py-1 rounded font-semibold transition-all ${
                            caseFilter === tab
                              ? "bg-white text-stone-900 shadow-xs"
                              : "text-stone-500 hover:text-stone-900"
                          }`}
                        >
                          {tab === "all" ? "All" : tab}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead>
                        <tr className="border-b border-[#E2E8E4] text-stone-400 font-semibold uppercase tracking-wider text-[10px]">
                          <th className="py-2.5 px-3">Case ID</th>
                          <th className="py-2.5 px-3">Animal Subject</th>
                          <th className="py-2.5 px-3">Condition</th>
                          <th className="py-2.5 px-3">Priority</th>
                          <th className="py-2.5 px-3">Status</th>
                          <th className="py-2.5 px-3 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-stone-100 text-stone-700">
                        {filteredCases.map((c) => (
                          <tr key={c.id} className="hover:bg-stone-50 transition-colors">
                            <td className="py-3 px-3 font-mono font-bold text-stone-900">{c.id}</td>
                            <td className="py-3 px-3">
                              <div className="font-bold text-stone-900">{c.species}</div>
                              <div className="text-[11px] text-stone-500">{c.breed}</div>
                            </td>
                            <td className="py-3 px-3">
                              <div className="text-stone-900">{c.cond}</div>
                              <div className="text-[11px] text-stone-400">Temp: {c.temp} • HR: {c.hr}</div>
                            </td>
                            <td className="py-3 px-3">
                              <span
                                className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                                  c.pri === "Critical"
                                    ? "bg-red-100 text-red-800"
                                    : c.pri === "Urgent"
                                    ? "bg-amber-100 text-amber-800"
                                    : "bg-stone-100 text-stone-700"
                                }`}
                              >
                                {c.pri}
                              </span>
                            </td>
                            <td className="py-3 px-3">
                              <span className="font-medium text-stone-800 text-[11px]">{c.status}</span>
                            </td>
                            <td className="py-3 px-3 text-right">
                              <div className="flex items-center justify-end gap-1.5">
                                <button
                                  onClick={() => setSelectedPrescribeCase(c)}
                                  className="px-2.5 py-1 bg-[#14452F] hover:bg-[#08291F] text-white font-bold rounded text-xs font-semibold shadow-xs"
                                >
                                  Rx Prescribe
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* SCHEDULE & ROUNDS */}
                <div className="bg-white border border-[#E2E8E4] rounded-xl p-5 shadow-xs space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-[#E2E8E4]">
                    <h3 className="text-sm font-bold text-stone-900 flex items-center gap-1.5">
                      <Clock size={16} className="text-[#164430]" /> Today's Clinical Schedule
                    </h3>
                    <span className="text-[10px] font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                      Shift #1
                    </span>
                  </div>

                  <div className="space-y-3">
                    {SCHEDULE_ITEMS.map((item, idx) => (
                      <div
                        key={idx}
                        className={`p-3 rounded-lg border text-xs space-y-1 transition-all ${
                          item.state === "ACTIVE"
                            ? "bg-amber-50/80 border-amber-300 ring-2 ring-amber-400/30"
                            : item.state === "Done"
                            ? "bg-stone-50 border-[#E2E8E4] opacity-75"
                            : "bg-white border-[#E2E8E4]"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-[10px] font-bold text-stone-500">{item.time}</span>
                          <span
                            className={`text-[9px] font-bold px-1.5 py-0.2 rounded ${
                              item.state === "ACTIVE"
                                ? "bg-amber-600 text-white animate-pulse"
                                : item.state === "Done"
                                ? "bg-emerald-100 text-emerald-800"
                                : "bg-stone-100 text-stone-600"
                            }`}
                          >
                            {item.state}
                          </span>
                        </div>
                        <div className="font-bold text-stone-900">{item.title}</div>
                        <div className="text-[11px] text-stone-500">{item.desc}</div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

              {/* PATIENT REGISTRY SUMMARY */}
              <div className="bg-white border border-[#E2E8E4] rounded-xl p-5 shadow-xs space-y-3">
                <div className="flex items-center justify-between pb-3 border-b border-[#E2E8E4]">
                  <div>
                    <h3 className="text-sm font-bold text-stone-900">National Animal Identification Registry (INAPH)</h3>
                    <p className="text-[11px] text-stone-500">Government RFID tagged livestock and community canine health records.</p>
                  </div>
                  <button
                    onClick={() => setActiveNav("registry")}
                    className="text-xs font-semibold text-emerald-800 hover:underline flex items-center gap-1"
                  >
                    View All Registry Records <ArrowRight size={13} />
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-[#E2E8E4] text-stone-400 font-semibold uppercase tracking-wider text-[10px]">
                        <th className="py-2 px-3">INAPH Tag</th>
                        <th className="py-2 px-3">Animal Subject</th>
                        <th className="py-2 px-3">Owner / Feeder Node</th>
                        <th className="py-2 px-3">Clinical Diagnosis</th>
                        <th className="py-2 px-3">Last Exam</th>
                        <th className="py-2 px-3">Rabies Status</th>
                        <th className="py-2 px-3">Prescribed Regimen</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-100 text-stone-700">
                      {registry.map((r) => (
                        <tr key={r.tag} className="hover:bg-stone-50 transition-colors">
                          <td className="py-2.5 px-3 font-mono font-bold text-emerald-900">{r.tag}</td>
                          <td className="py-2.5 px-3">
                            <span className="font-bold text-stone-900">{r.species}</span> ({r.breed})
                          </td>
                          <td className="py-2.5 px-3 text-stone-600">{r.owner}</td>
                          <td className="py-2.5 px-3 font-medium text-stone-900">{r.dx}</td>
                          <td className="py-2.5 px-3 text-stone-500">{r.visit}</td>
                          <td className="py-2.5 px-3">
                            <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200">
                              {r.rabies}
                            </span>
                          </td>
                          <td className="py-2.5 px-3 text-[11px] text-stone-500 max-w-xs truncate">{r.next}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

            </div>
          )}

          {/* ===================== VIEW 2: ASSIGNED CASES ===================== */}
          {activeNav === "cases" && (
            <div className="bg-white border border-[#E2E8E4] rounded-xl p-6 shadow-xs animate-in fade-in duration-200 space-y-5">
              
              <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#E2E8E4]">
                <div>
                  <h2 className="text-xl font-bold text-stone-900">Assigned Inpatient & Outpatient Cases</h2>
                  <p className="text-xs text-stone-500">
                    Comprehensive clinical roster of animals under treatment in Salt Lake State Polyclinic wards and ambulances.
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setShowIntakeModal(true)}
                    className="px-3.5 py-2 bg-[#14452F] hover:bg-[#08291F] text-white font-bold rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-xs"
                  >
                    <Plus size={14} /> Admit Patient
                  </button>
                </div>
              </div>

              {/* SEARCH & FILTERS */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="relative flex-1 max-w-sm">
                  <Search size={14} className="absolute left-3 top-2.5 text-stone-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search by ID, species, symptoms, or location..."
                    className="w-full pl-9 pr-3 py-1.5 bg-stone-50 border border-[#E2E8E4] rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-emerald-600"
                  />
                </div>

                <div className="flex items-center gap-1 bg-stone-100 p-1 rounded-lg text-xs">
                  {["all", "Critical", "Urgent", "Routine"].map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setCaseFilter(tab)}
                      className={`px-3 py-1 rounded font-semibold transition-all ${
                        caseFilter === tab
                          ? "bg-white text-stone-900 shadow-xs"
                          : "text-stone-500 hover:text-stone-900"
                      }`}
                    >
                      {tab === "all" ? "All Cases" : tab}
                    </button>
                  ))}
                </div>
              </div>

              {/* FULL CASES TABLE */}
              <div className="overflow-x-auto border border-[#E2E8E4] rounded-lg">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="bg-stone-50 border-b border-[#E2E8E4] text-stone-400 font-semibold uppercase tracking-wider text-[10px]">
                      <th className="py-3 px-3.5">Case Reference</th>
                      <th className="py-3 px-3.5">Species / Breed</th>
                      <th className="py-3 px-3.5">Origin Location</th>
                      <th className="py-3 px-3.5">Clinical Pathology / Trauma</th>
                      <th className="py-3 px-3.5">Vitals (T / HR)</th>
                      <th className="py-3 px-3.5">Priority</th>
                      <th className="py-3 px-3.5">Status</th>
                      <th className="py-3 px-3.5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100 text-stone-700">
                    {filteredCases.map((c) => (
                      <tr key={c.id} className="hover:bg-stone-50 transition-colors">
                        <td className="py-3.5 px-3.5 font-mono font-bold text-stone-900">{c.id}</td>
                        <td className="py-3.5 px-3.5">
                          <div className="font-bold text-stone-900">{c.species}</div>
                          <div className="text-[11px] text-stone-500">{c.breed}</div>
                        </td>
                        <td className="py-3.5 px-3.5 text-stone-600">{c.loc}</td>
                        <td className="py-3.5 px-3.5 font-medium text-stone-900">{c.cond}</td>
                        <td className="py-3.5 px-3.5 font-mono text-[11px] text-emerald-800">
                          {c.temp} • {c.hr}
                        </td>
                        <td className="py-3.5 px-3.5">
                          <span
                            className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                              c.pri === "Critical"
                                ? "bg-red-100 text-red-800"
                                : c.pri === "Urgent"
                                ? "bg-amber-100 text-amber-800"
                                : "bg-stone-100 text-stone-700"
                            }`}
                          >
                            {c.pri}
                          </span>
                        </td>
                        <td className="py-3.5 px-3.5">
                          <span className="font-semibold text-stone-800 text-[11px]">{c.status}</span>
                        </td>
                        <td className="py-3.5 px-3.5 text-right">
                          <div className="flex items-center justify-end gap-1.5">
                            <button
                              onClick={() => setSelectedPrescribeCase(c)}
                              className="px-2.5 py-1 bg-[#14452F] hover:bg-[#08291F] text-white font-bold rounded text-xs font-semibold shadow-xs"
                            >
                              Rx Prescribe
                            </button>
                            <button
                              onClick={() => setSelectedOTCase(c)}
                              className="px-2.5 py-1 bg-stone-100 hover:bg-stone-200 text-stone-800 rounded text-xs font-semibold border border-stone-300"
                            >
                              OT Prep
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

          {/* ===================== VIEW 3: PATIENT REGISTRY (INAPH) ===================== */}
          {activeNav === "registry" && (
            <div className="bg-white border border-[#E2E8E4] rounded-xl p-6 shadow-xs animate-in fade-in duration-200 space-y-5">
              
              <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#E2E8E4]">
                <div>
                  <h2 className="text-xl font-bold text-stone-900">National Livestock & Animal Health Registry (INAPH)</h2>
                  <p className="text-xs text-stone-500">
                    Official database of ear-tagged cattle, registered equines, and vaccinated community dogs across West Bengal.
                  </p>
                </div>

                <button
                  onClick={() => showToast("Exporting National INAPH Ledger batch (Excel/CSV)...", "success")}
                  className="px-3.5 py-2 bg-stone-100 hover:bg-stone-200 text-stone-800 border border-stone-300 rounded-lg text-xs font-semibold flex items-center gap-1.5"
                >
                  <Download size={14} /> Export INAPH CSV
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {registry.map((r) => (
                  <div key={r.tag} className="p-4 bg-stone-50 border border-[#E2E8E4] rounded-xl space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-bold text-emerald-900 bg-emerald-100 px-2 py-0.5 rounded">
                        RFID: {r.tag}
                      </span>
                      <span className="text-[11px] font-bold text-stone-500">Last Exam: {r.visit}</span>
                    </div>

                    <div className="text-sm font-bold text-stone-900">
                      {r.species} ({r.breed}) • <span className="font-normal text-xs text-stone-600">{r.owner}</span>
                    </div>

                    <div className="bg-white p-3 rounded-lg border border-[#E2E8E4] text-xs space-y-1">
                      <div><b>Clinical Diagnosis:</b> {r.dx}</div>
                      <div><b>Attending Officer:</b> {r.by}</div>
                      <div><b>Prophylaxis / Regimen:</b> {r.next}</div>
                      <div><b>Rabies Prophylaxis:</b> <span className="text-emerald-700 font-semibold">{r.rabies}</span></div>
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      <span className="text-[11px] text-stone-400 font-mono">Synced with Central DAHD Server</span>
                      <button
                        onClick={() => showToast(`Health Card for ${r.tag} generated!`, "success")}
                        className="px-2.5 py-1 bg-[#14452F] hover:bg-[#08291F] text-white font-bold rounded text-xs font-semibold shadow-xs"
                      >
                        Print Health Card
                      </button>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          )}

          {/* ===================== VIEW 4: DIAGNOSTICS & LABS ===================== */}
          {activeNav === "lab" && (
            <div className="bg-white border border-[#E2E8E4] rounded-xl p-6 shadow-xs animate-in fade-in duration-200 space-y-5">
              
              <div className="pb-4 border-b border-[#E2E8E4]">
                <h2 className="text-xl font-bold text-stone-900">Clinical Pathology & Diagnostic Lab Desk</h2>
                <p className="text-xs text-stone-500">
                  Real-time hemograms, microbiological swabs, and arterial blood gas panels awaiting veterinary sign-off.
                </p>
              </div>

              <div className="space-y-4">
                {LAB_REPORTS.map((lab) => (
                  <div key={lab.id} className="p-5 bg-stone-50 border border-[#E2E8E4] rounded-xl flex flex-wrap lg:flex-nowrap items-center justify-between gap-4">
                    <div className="space-y-1 max-w-lg">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-bold text-stone-700 bg-stone-200 px-2 py-0.5 rounded">
                          {lab.id}
                        </span>
                        <span className="text-xs font-bold text-stone-900">• Case {lab.caseId}</span>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-100 text-amber-800">
                          {lab.status}
                        </span>
                      </div>
                      <h3 className="text-sm font-bold text-stone-900">{lab.test} — {lab.animal}</h3>
                      <div className="text-xs text-stone-600">
                        Technician: {lab.tech} • Recorded: {lab.time}
                      </div>
                      <div className="flex items-center gap-3 text-[11px] font-mono text-stone-700 pt-1">
                        <span>pH: <b>{lab.ph}</b></span>
                        <span>pCO2: {lab.pco2}</span>
                        <span>HCO3: {lab.hco3}</span>
                        <span>BUN: {lab.bun}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setSelectedLabReport(lab)}
                        className="px-3.5 py-2 bg-[#14452F] hover:bg-[#08291F] text-white font-bold rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-xs"
                      >
                        <Eye size={13} /> View Full Panel
                      </button>
                      <button
                        onClick={() => showToast(`Lab report ${lab.id} approved and signed by Dr. Suniti Sen!`, "success")}
                        className="px-3 py-2 bg-white border border-stone-300 hover:bg-stone-50 text-stone-700 rounded-lg text-xs font-semibold"
                      >
                        Sign & Authorize
                      </button>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          )}

          {/* ===================== VIEW 5: PHARMACY & INVENTORY ===================== */}
          {activeNav === "pharmacy" && (
            <div className="bg-white border border-[#E2E8E4] rounded-xl p-6 shadow-xs animate-in fade-in duration-200 space-y-5">
              
              <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#E2E8E4]">
                <div>
                  <h2 className="text-xl font-bold text-stone-900">Hospital Pharmacy & Emergency Fluids Reserve</h2>
                  <p className="text-xs text-stone-500">
                    Live inventory ledger of injectable antibiotics, analgesics, biologicals, and IV resuscitation fluids.
                  </p>
                </div>

                <button
                  onClick={() => showToast("Pharmacy requisition order submitted to Central Medical Store!", "success")}
                  className="px-3.5 py-2 bg-[#14452F] hover:bg-[#08291F] text-white font-bold rounded-lg text-xs font-bold shadow-xs"
                >
                  Generate Reorder Requisition
                </button>
              </div>

              <div className="overflow-x-auto border border-[#E2E8E4] rounded-lg">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="bg-stone-50 border-b border-[#E2E8E4] text-stone-400 font-semibold uppercase tracking-wider text-[10px]">
                      <th className="py-3 px-3.5">Pharmaceutical Item</th>
                      <th className="py-3 px-3.5">Therapeutic Category</th>
                      <th className="py-3 px-3.5">Current Stock</th>
                      <th className="py-3 px-3.5">Unit Packaging</th>
                      <th className="py-3 px-3.5">Reserve Threshold</th>
                      <th className="py-3 px-3.5">Stock Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100 text-stone-700">
                    {PHARMACY_INVENTORY.map((med) => (
                      <tr key={med.item} className="hover:bg-stone-50 transition-colors">
                        <td className="py-3.5 px-3.5 font-bold text-stone-900">{med.item}</td>
                        <td className="py-3.5 px-3.5 text-stone-600">{med.cat}</td>
                        <td className="py-3.5 px-3.5 font-mono font-bold text-stone-900">{med.stock}</td>
                        <td className="py-3.5 px-3.5 text-stone-500">{med.unit}</td>
                        <td className="py-3.5 px-3.5 text-stone-500">{med.reorder}</td>
                        <td className="py-3.5 px-3.5">
                          <span
                            className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                              med.status.includes("Low") || med.status.includes("Critical")
                                ? "bg-red-100 text-red-800 animate-pulse"
                                : "bg-emerald-100 text-emerald-800"
                            }`}
                          >
                            {med.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

            </div>
          )}

          {/* ===================== VIEW 6: FIELD TELE-TRIAGE ===================== */}
          {activeNav === "teletriage" && (
            <div className="bg-white border border-[#E2E8E4] rounded-xl p-6 shadow-xs animate-in fade-in duration-200 space-y-5">
              
              <div className="pb-4 border-b border-[#E2E8E4]">
                <h2 className="text-xl font-bold text-stone-900">Field Tele-Triage & Ambulance Telemetry</h2>
                <p className="text-xs text-stone-500">
                  Live connection with mobile ambulances in transit. Review preliminary on-spot photo telemetry and instruct paravets.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Ambulance Unit 04 Spotlight */}
                <div className="p-5 bg-stone-50 border border-[#E2E8E4] rounded-xl space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-red-700 bg-red-100 px-2 py-0.5 rounded animate-pulse">
                      ● Active Code Red Transit
                    </span>
                    <span className="font-mono text-xs text-stone-500">Speed: 38 km/h</span>
                  </div>

                  <h3 className="text-sm font-bold text-stone-900">
                    Mobile Ambulance Unit 04 (Salt Lake SPCA)
                  </h3>
                  <p className="text-xs text-stone-600">
                    Subject: Canine Hind Paw Trauma (#PS-2026-01482). Driver: T. Ghosh. Paravet: Arjun Mukherjee.
                  </p>

                  <div className="bg-white p-3 rounded-lg border border-[#E2E8E4] text-xs space-y-1">
                    <div><b>Live GPS:</b> 22.6028° N, 88.3719° E (Shyambazar ➔ Salt Lake)</div>
                    <div><b>ETA to Polyclinic Bay:</b> <span className="font-bold text-red-600">7 Minutes</span></div>
                    <div><b>Pre-Op Prep:</b> Minor OT 2 reserved; IV crystalloids hung.</div>
                  </div>

                  <div className="pt-1 flex items-center justify-between">
                    <button
                      onClick={() => setSelectedOTCase(INITIAL_CRITICAL[0])}
                      className="px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white rounded-lg text-xs font-bold"
                    >
                      Open OT Prep Checklist
                    </button>
                    <button
                      onClick={() => showToast("Connecting voice radio to Ambulance Unit 04...", "success")}
                      className="px-3 py-1.5 bg-white border border-stone-300 hover:bg-stone-50 text-stone-700 rounded-lg text-xs font-semibold"
                    >
                      Radio Comms
                    </button>
                  </div>
                </div>

                {/* Hydraulic Unit 01 Spotlight */}
                <div className="p-5 bg-stone-50 border border-[#E2E8E4] rounded-xl space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded">
                      ● Bovine Heavy Lift Van 01
                    </span>
                    <span className="font-mono text-xs text-stone-500">Standby at Rajarhat Depot</span>
                  </div>

                  <h3 className="text-sm font-bold text-stone-900">
                    Heavy Hydraulic Crane Van (3.0-Ton Hoist)
                  </h3>
                  <p className="text-xs text-stone-600">
                    Operator: Subhashish Roy. Equipped for downer cattle, highway highway trauma, and equine sling transit.
                  </p>

                  <div className="bg-white p-3 rounded-lg border border-[#E2E8E4] text-xs space-y-1">
                    <div><b>Stationed At:</b> Rajarhat Central Gaushala Depot</div>
                    <div><b>Equipment Check:</b> Hydraulic hoist certified; bovine sling sanitized.</div>
                    <div><b>Ready for Dispatch:</b> Average suburban highway reach 25 mins.</div>
                  </div>

                  <div className="pt-1 flex items-center justify-between">
                    <button
                      onClick={() => showToast("Hydraulic Van 01 alerted for highway standby.", "success")}
                      className="px-3 py-1.5 bg-[#14452F] hover:bg-[#08291F] text-white font-bold rounded-lg text-xs font-bold"
                    >
                      Dispatch on Standby
                    </button>
                  </div>
                </div>
              </div>

            </div>
          )}

        </main>

      </div>

      {/* ===================== MODAL: NEW CLINICAL INTAKE ===================== */}
      {showIntakeModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs z-[100] flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl border border-stone-300">
            
            <div className="bg-[#164430] text-white p-5 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-200">
                  New Emergency Admission
                </span>
                <h3 className="text-base font-bold text-white mt-0.5">
                  Clinical Intake & Examination Docket
                </h3>
              </div>
              <button
                onClick={() => setShowIntakeModal(false)}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleCreateIntake} className="p-6 space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">Species</label>
                  <select
                    value={intakeSpecies}
                    onChange={(e) => setIntakeSpecies(e.target.value)}
                    className="w-full p-2 bg-stone-50 border border-stone-300 rounded-lg"
                  >
                    <option value="Canine">Canine (Dog)</option>
                    <option value="Bovine">Bovine (Cow / Bull)</option>
                    <option value="Feline">Feline (Cat)</option>
                    <option value="Caprine">Caprine (Goat)</option>
                    <option value="Equine">Equine (Horse)</option>
                    <option value="Avian">Avian (Bird)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">Breed / Identifier</label>
                  <input
                    type="text"
                    value={intakeBreed}
                    onChange={(e) => setIntakeBreed(e.target.value)}
                    className="w-full p-2 bg-stone-50 border border-stone-300 rounded-lg"
                    placeholder="e.g. Street Indie, Gir Cow"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">Incident / Origin Location</label>
                <input
                  type="text"
                  value={intakeLoc}
                  onChange={(e) => setIntakeLoc(e.target.value)}
                  className="w-full p-2 bg-stone-50 border border-stone-300 rounded-lg"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">Clinical Pathology & Wounds</label>
                <textarea
                  rows={2}
                  value={intakeCond}
                  onChange={(e) => setIntakeCond(e.target.value)}
                  className="w-full p-2 bg-stone-50 border border-stone-300 rounded-lg"
                  required
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">Triage Priority</label>
                  <select
                    value={intakePri}
                    onChange={(e) => setIntakePri(e.target.value)}
                    className="w-full p-2 bg-stone-50 border border-stone-300 rounded-lg"
                  >
                    <option value="Critical">Critical (Code Red)</option>
                    <option value="Urgent">Urgent</option>
                    <option value="Routine">Routine</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">Body Temp (°C)</label>
                  <input
                    type="text"
                    value={intakeTemp}
                    onChange={(e) => setIntakeTemp(e.target.value)}
                    className="w-full p-2 bg-stone-50 border border-stone-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">Heart Rate</label>
                  <input
                    type="text"
                    value={intakeHr}
                    onChange={(e) => setIntakeHr(e.target.value)}
                    className="w-full p-2 bg-stone-50 border border-stone-300 rounded-lg"
                  />
                </div>
              </div>

              <div className="pt-3 border-t border-[#E2E8E4] flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowIntakeModal(false)}
                  className="px-4 py-2 border border-stone-300 rounded-lg text-stone-700 hover:bg-stone-50 font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#14452F] hover:bg-[#08291F] text-white font-bold rounded-lg font-bold shadow-xs"
                >
                  Confirm Admission
                </button>
              </div>
            </form>

          </div>
        </div>
      )}

      {/* ===================== MODAL: PRESCRIPTION PAD ===================== */}
      {selectedPrescribeCase && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs z-[100] flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl border border-stone-300">
            
            <div className="bg-[#164430] text-white p-5 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-200">
                  Government Veterinary Medical Prescription
                </span>
                <h3 className="text-base font-bold text-white mt-0.5">
                  Rx Treatment Plan — {selectedPrescribeCase.id}
                </h3>
              </div>
              <button
                onClick={() => setSelectedPrescribeCase(null)}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSavePrescription} className="p-6 space-y-4 text-xs">
              <div className="bg-stone-50 p-3 rounded-lg border border-[#E2E8E4] space-y-1">
                <div><b>Patient:</b> {selectedPrescribeCase.species} ({selectedPrescribeCase.breed})</div>
                <div><b>Condition:</b> {selectedPrescribeCase.cond}</div>
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">
                  1. Antibiotic / Antimicrobial Regimen
                </label>
                <input
                  type="text"
                  value={rxDrug}
                  onChange={(e) => setRxDrug(e.target.value)}
                  className="w-full p-2.5 bg-stone-50 border border-stone-300 rounded-lg"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">
                  2. NSAID / Analgesic / Fluid Plan
                </label>
                <input
                  type="text"
                  value={rxNsaid}
                  onChange={(e) => setRxNsaid(e.target.value)}
                  className="w-full p-2.5 bg-stone-50 border border-stone-300 rounded-lg"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">
                  3. Wound Care SOP & Paravet Nursing Instructions
                </label>
                <textarea
                  rows={2}
                  value={rxInstructions}
                  onChange={(e) => setRxInstructions(e.target.value)}
                  className="w-full p-2.5 bg-stone-50 border border-stone-300 rounded-lg"
                />
              </div>

              <div className="text-[11px] text-stone-500 pt-1">
                Authorized by: <b>Dr. Suniti Sen</b> (VCI Reg #WB-VET-8491)
              </div>

              <div className="pt-3 border-t border-[#E2E8E4] flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedPrescribeCase(null)}
                  className="px-4 py-2 border border-stone-300 rounded-lg text-stone-700 hover:bg-stone-50 font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#14452F] hover:bg-[#08291F] text-white font-bold rounded-lg font-bold shadow-xs"
                >
                  Sign & Save Prescription
                </button>
              </div>
            </form>

          </div>
        </div>
      )}

      {/* ===================== MODAL: OT SURGICAL PREP ===================== */}
      {selectedOTCase && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs z-[100] flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl border border-stone-300">
            
            <div className="bg-red-700 text-white p-5 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-red-200">
                  Code Red Surgical Intervention
                </span>
                <h3 className="text-base font-bold text-white mt-0.5">
                  Operating Theater Pre-Op Checklist — {selectedOTCase.id}
                </h3>
              </div>
              <button
                onClick={() => setSelectedOTCase(null)}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white"
              >
                <X size={18} />
              </button>
            </div>

            <div className="p-6 space-y-4 text-xs">
              <div className="bg-red-50 p-3 rounded-lg border border-red-200 text-red-900 space-y-1">
                <div className="font-bold">Subject: {selectedOTCase.species}</div>
                <div>Condition: {selectedOTCase.condition || selectedOTCase.cond}</div>
              </div>

              <div className="space-y-2">
                <label className="flex items-center gap-2 p-2 rounded bg-stone-50 border border-[#E2E8E4] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={otFastChecked}
                    onChange={(e) => setOtFastChecked(e.target.checked)}
                    className="w-4 h-4 text-emerald-600 rounded"
                  />
                  <span>1. Pre-Op Fasting & Aspiration Risk Verified</span>
                </label>

                <label className="flex items-center gap-2 p-2 rounded bg-stone-50 border border-[#E2E8E4] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={otIvChecked}
                    onChange={(e) => setOtIvChecked(e.target.checked)}
                    className="w-4 h-4 text-emerald-600 rounded"
                  />
                  <span>2. Cephalic IV Catheter Placed & Ringers Lactate Infusion Running</span>
                </label>

                <label className="flex items-center gap-2 p-2 rounded bg-stone-50 border border-[#E2E8E4] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={otConsentChecked}
                    onChange={(e) => setOtConsentChecked(e.target.checked)}
                    className="w-4 h-4 text-emerald-600 rounded"
                  />
                  <span>3. Statutory Emergency Surgical Authorization Under PCA Act</span>
                </label>

                <label className="flex items-center gap-2 p-2 rounded bg-stone-50 border border-[#E2E8E4] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={otAnesthesiaChecked}
                    onChange={(e) => setOtAnesthesiaChecked(e.target.checked)}
                    className="w-4 h-4 text-emerald-600 rounded"
                  />
                  <span>4. Isoflurane Vaporizer & Atropine Emergency Pre-Med Loaded</span>
                </label>
              </div>

              <div className="pt-3 border-t border-[#E2E8E4] flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedOTCase(null)}
                  className="px-4 py-2 border border-stone-300 rounded-lg text-stone-700 hover:bg-stone-50 font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleConfirmOT}
                  className="px-5 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg font-bold shadow-xs"
                >
                  Authorize OT Staging
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* ===================== MODAL: LAB REPORT VIEWER ===================== */}
      {selectedLabReport && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs z-[100] flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl border border-stone-300">
            
            <div className="bg-stone-900 text-white p-5 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-amber-300">
                  Pathology Diagnostic Laboratory
                </span>
                <h3 className="text-base font-bold text-white mt-0.5">
                  {selectedLabReport.test}
                </h3>
              </div>
              <button
                onClick={() => setSelectedLabReport(null)}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white"
              >
                <X size={18} />
              </button>
            </div>

            <div className="p-6 space-y-4 text-xs">
              <div className="bg-stone-50 p-3 rounded-lg border border-[#E2E8E4] space-y-1">
                <div><b>Lab ID:</b> {selectedLabReport.id} • <b>Case:</b> {selectedLabReport.caseId}</div>
                <div><b>Animal:</b> {selectedLabReport.animal}</div>
                <div><b>Status:</b> {selectedLabReport.status}</div>
              </div>

              <div className="border border-[#E2E8E4] rounded-lg overflow-hidden">
                <table className="w-full text-left">
                  <thead className="bg-stone-100 text-stone-600 text-[10px] uppercase font-bold">
                    <tr>
                      <th className="p-2">Parameter</th>
                      <th className="p-2">Measured Value</th>
                      <th className="p-2">Normal Range</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100 font-mono">
                    <tr><td className="p-2 font-sans font-bold">Blood pH</td><td className="p-2 text-red-600 font-bold">{selectedLabReport.ph}</td><td className="p-2 text-stone-400">7.31 - 7.42</td></tr>
                    <tr><td className="p-2 font-sans font-bold">pCO2</td><td className="p-2">{selectedLabReport.pco2}</td><td className="p-2 text-stone-400">32 - 40 mmHg</td></tr>
                    <tr><td className="p-2 font-sans font-bold">HCO3</td><td className="p-2 text-red-600 font-bold">{selectedLabReport.hco3}</td><td className="p-2 text-stone-400">20 - 24 mEq/L</td></tr>
                    <tr><td className="p-2 font-sans font-bold">Blood Urea (BUN)</td><td className="p-2 text-red-600 font-bold">{selectedLabReport.bun}</td><td className="p-2 text-stone-400">10 - 25 mg/dL</td></tr>
                  </tbody>
                </table>
              </div>

              <div className="bg-amber-50 p-3 rounded-lg border border-amber-200 text-amber-900 leading-snug">
                <b>Clinical Pathologist Note:</b> Severe metabolic acidosis with compensatory hyperventilation. Immediate sodium bicarbonate infusion indicated.
              </div>

              <div className="pt-3 border-t border-[#E2E8E4] flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedLabReport(null)}
                  className="px-4 py-2 border border-stone-300 rounded-lg text-stone-700 hover:bg-stone-50 font-semibold"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    showToast("Lab report signed and attached to clinical record!", "success");
                    setSelectedLabReport(null);
                  }}
                  className="px-5 py-2 bg-[#14452F] hover:bg-[#08291F] text-white font-bold rounded-lg font-bold shadow-xs"
                >
                  Sign & File Report
                </button>
              </div>
            </div>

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

return VeterinaryDashboard;
})();
/* ============================= MOBILE VIEW ============================= */
const MobileVeterinary = (() => {

const G = "#164430";
const cx = (...a) => a.filter(Boolean).join(" ");

/* ------------------------------ data ------------------------------ */
const worklist = [
  { id: "CASE-VET-2026-0182", pri: "CRITICAL", priCls: "text-red-600", time: "12:30 PM", title: "Cattle (Gir Breed, Cow)", desc: "Suspected compound fracture & deep...", loc: "Barasat Ward 4, Dairy Cooperative", tag: "BOVINE", hue: "#b9854b", meta: "Assigned: Dr. Suniti Sen", state: "Awaiting Exam", stateCls: "text-amber-600", primary: true, done: false, emergency: true },
  { id: "CASE-VET-2026-0179", pri: "HIGH PRIORITY", priCls: "text-amber-600", time: "01:15 PM", title: "Canine (Indie Stray Rescue)", desc: "Parvovirus suspected • Severe...", loc: "Shyambazar 5-Point, Near Metro Gate 2", tag: "CANINE", hue: "#8aa6b8", meta: "Team: Field Unit 04 (Dr. P.K. Das)", state: "In Transit (8m)", stateCls: "text-blue-600", done: false },
  { id: "CASE-VET-2026-0165", pri: "ROUTINE", priCls: "text-stone-600 bg-stone-200 px-1.5 rounded", time: "02:45 PM", title: "Caprine (Black Bengal Goat)", desc: "Enterotoxaemia post-op examination &...", loc: "Rajarhat Community Pen 2", tag: "CAPRINE", hue: "#a89f8a", meta: "Assigned: Dr. Suniti Sen", state: "On Schedule", stateCls: "text-stone-500", done: false },
  { id: "CASE-VET-2026-0158", pri: "DONE", priCls: "text-emerald-700 bg-emerald-50 px-1.5 rounded", time: "11:15 AM", title: "Equine (Working Police Mount)", desc: "Hoof thrush debridement & tendon cold...", loc: "Maidan Mounted Police Paddock #3", tag: "EQUINE", hue: "#7a5a3c", meta: "Paravet Roy • Treatment Prescribed", state: "Record Signed", stateCls: "text-emerald-700", done: true },
];

const cases = [
  { id: "CASE-VET-2026-0182", anm: "ANM-008421", pri: "CRITICAL", color: "#c62828", title: "Bovine (Indigenous Gir Cow, Female, 4y)", cond: "Severe horn base avulsion with myiasis (Maggot Wound Grade 2) & high fever (39.8°C).", loc: "Barasat Ward 4, N ...", dist: "3.2 km away", who: "Dr. Suniti Sen (State Vet Officer)", badge: "Active Treatment", badgeCls: "bg-blue-50 text-blue-700", last: "Today, 10:45 AM", tags: ["emergency"], sec: ["Update Vitals", Activity], emergency: true },
  { id: "CASE-VET-2026-0179", anm: "ANM-007914", pri: "HIGH", color: "#d9822b", title: "Canine (Community Indie Dog, Male, Adult)", cond: "Right hindlimb carpal fracture, open wound, stabilized on-site with splint bandage.", loc: "Shyambazar Metr...", dist: "1.8 km away", who: "Field Unit 04 / Dr. P...", badge: "Minor OT Prep", badgeCls: "bg-amber-50 text-amber-700", last: "Yesterday, 04:30 PM", tags: ["emergency", "treatment"], sec: ["OT Prep Checklist", ClipboardCheck] },
  { id: "CASE-VET-2026-0165", anm: "ANM-006104", pri: "MEDIUM", color: "#2f6fd6", title: "Caprine (Bengal Goat, Female)", cond: "Enterotoxaemia prophylaxis & ruminal tympany recovery regimen.", loc: "Rajarhat Main Road", dist: "4.5 km away", who: "Dr. Suniti Sen", badge: "Follow-up Slated", badgeCls: "bg-stone-100 text-stone-600", last: "22 Oct 2026", tags: ["new"], sec: ["Prescription Log", FileText] },
  { id: "CASE-VET-2026-0158", anm: "ANM-009031", pri: "ROUTINE", color: "#9aa0a6", title: "Equine (Carriage Horse, Gelding)", cond: "Chronic bilateral hoof thrush & digital tendon strain with antiseptic dressing.", loc: "Hastings / Maidan ...", dist: "6.1 km away", who: "Paravet T. Roy (Su...", badge: "CuSO4 Regimen", badgeCls: "bg-emerald-100 text-emerald-700", last: "20 Oct 2026", tags: ["treatment"], sec: ["Field Report", FileText] },
];
const chips = [["all", "All (42)"], ["emergency", "Emergency (3)"], ["new", "New (5)"], ["treatment", "Under Treatment"]];
const priCls = { CRITICAL: "text-red-600", HIGH: "text-amber-700 bg-amber-50", MEDIUM: "text-blue-700 bg-blue-50", ROUTINE: "text-stone-600 bg-stone-100" };

const patientFilters = [["all", "All"], ["bovine", "Bovine"], ["canine", "Canine"], ["caprine", "Caprine"], ["equine", "Equine"], ["avian", "Avian"]];
const patientStats = [
  ["Registered", "3,428", "District INAPH", ""],
  ["Under Care", "26", "Active inpatients", "text-blue-700"],
  ["Vaccines Due", "19", "This cycle", "text-amber-700"],
  ["Critical", "03", "Immediate review", "text-red-600"],
];
const patients = [
  {
    tag: "ANM-008421", name: "Gauri", species: "Bovine", breed: "Indigenous Gir Cow", sex: "Female • 4 yrs",
    owner: "Barasat Ward 4 Dairy Co-op", dx: "Horn base avulsion with myiasis (Maggot Wound Grade 2)",
    last: "Today, 10:45 AM", next: "Daily dressing • Ceftiofur day 3", status: "Under Treatment",
    statusCls: "bg-blue-50 text-blue-700", hue: "#b9854b", critical: true,
    vitals: "39.8°C • 88 bpm • ~380 kg", plan: "Ceftiofur 4 mg/kg IM SID • wound lavage BID",
    vacc: "FMD booster due 05 Nov 2026",
  },
  {
    tag: "ANM-007914", name: "Kalu", species: "Canine", breed: "Community Indie Dog", sex: "Male • Adult",
    owner: "Arjun Mukherjee (Civic Feeder)", dx: "Right hindlimb carpal fracture, open wound",
    last: "Yesterday, 04:30 PM", next: "Splint review & X-ray in 3 days", status: "Stabilized",
    statusCls: "bg-amber-50 text-amber-700", hue: "#8aa6b8", critical: false,
    vitals: "38.9°C • 96 bpm • ~18 kg", plan: "Splint bandage • Meloxicam 0.2 mg/kg SID",
    vacc: "Anti-rabies given 19 Oct 2026",
  },
  {
    tag: "ANM-006104", name: "Rani", species: "Caprine", breed: "Black Bengal Goat", sex: "Female • 2 yrs",
    owner: "Bikash Mondal (Livestock)", dx: "Enterotoxaemia prophylaxis & ruminal tympany recovery",
    last: "22 Oct 2026", next: "Booster dose due 05 Nov 2026", status: "Follow-up",
    statusCls: "bg-stone-100 text-stone-600", hue: "#a89f8a", critical: false,
    vitals: "38.6°C • 78 bpm • ~24 kg", plan: "Enterotoxaemia booster • rumen stimulant",
    vacc: "ET vaccine booster due 05 Nov 2026",
  },
  {
    tag: "ANM-009031", name: "Badal", species: "Equine", breed: "Carriage Horse", sex: "Gelding • 9 yrs",
    owner: "Mohammed Salim (Hastings)", dx: "Bilateral hoof thrush & digital tendon strain",
    last: "20 Oct 2026", next: "CuSO4 bath • rest for 7 days", status: "Recovering",
    statusCls: "bg-emerald-100 text-emerald-700", hue: "#7a5a3c", critical: false,
    vitals: "37.9°C • 44 bpm • ~420 kg", plan: "CuSO4 hoof bath • cold hosing BID",
    vacc: "Tetanus booster due 18 Nov 2026",
  },
  {
    tag: "ANM-008112", name: "Tia", species: "Avian", breed: "Black Kite", sex: "Juvenile",
    owner: "Salt Lake Rescue Unit", dx: "Manja wing laceration, flight impairment",
    last: "18 Oct 2026", next: "Flight rehab assessment", status: "Rehabilitation",
    statusCls: "bg-sky-50 text-sky-800", hue: "#6b7f6a", critical: false,
    vitals: "41.2°C • 240 bpm • ~1.1 kg", plan: "Wound care • physiotherapy flights daily",
    vacc: "No routine vaccine scheduled",
  },
];

const steps = [
  ["Hemorrhage Control", "Heavy compressive sterile tourniquet placed above proximal tibial margin by citizen emergency feeder.", "COMPLETED"],
  ["Analgesia & Sedation", "IV Butorphanol / Xylazine standing sedative dose calculated for 380kg bovine.", "ADMINISTERING"],
  ["Rigid Limb Immobilization", "Custom heavy-duty Thomas splint & inflatable pneumatic support cuff pre-staged in Van 04.", "QUEUED"],
  ["IV Resuscitation (5L RL)", "Large bore 12G jugular catheter insertion for pressurized warm Ringers Lactate transit fluid infusion.", "QUEUED"],
];
const triggers = [
  ["Addl. Paravet Unit", "Request backup crew", UserPlus, "text-blue-600 bg-blue-50"],
  ["Pre-Alert Apex OT", "Belgachia Surg Room 1", Building2, "text-amber-700 bg-amber-50"],
  ["Order Whole Blood", "Stat Plasma Expanders", Droplets, "text-red-600 bg-red-50"],
  ["Police Corridor", "Traffic Escort VIP Road", ShieldAlert, "text-emerald-700 bg-emerald-50"],
];

/* ---------------------------- shared bits ---------------------------- */
const Card = ({ className, children }) => <div className={cx("bg-white rounded-2xl border border-stone-200/70 shadow-sm", className)}>{children}</div>;
const Btn = ({ className, children, ...p }) => <button className={cx("flex items-center justify-center gap-2 rounded-xl font-semibold text-[13px] active:scale-[.98] transition", className)} {...p}>{children}</button>;

function TopChrome() {
  return (
    <div className="sticky top-0 z-20 bg-[#faf9f6]">
      <div className="flex items-center justify-between px-4 py-3">
        <Menu size={22} />
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-lg grid place-items-center text-white" style={{ background: G }}><PawPrint size={18} /></div>
          <div className="leading-tight"><div className="text-[10px] font-bold tracking-wider">PASHUSAHAY</div><div className="text-[15px] font-semibold">Veterinary</div></div>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative"><Bell size={20} /><span className="absolute -top-1.5 -right-2 bg-red-600 text-white text-[9px] font-bold rounded-full w-4 h-4 grid place-items-center">4</span></div>
          <div className="w-9 h-9 rounded-full grid place-items-center text-white" style={{ background: G }}><User size={16} /></div>
        </div>
      </div>
      <div className="flex items-center justify-between px-4 py-2 bg-sky-50 text-[11px] text-sky-900">
        <span className="flex items-center gap-1.5 font-semibold"><ShieldCheck size={13} /> DISTRICT VET AUTH — Kolkata</span>
        <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />Online <ChevronDown size={11} /></span>
      </div>
      <div className="flex items-center justify-between px-4 py-2 bg-amber-50 text-[11px] text-amber-900">
        <span className="flex items-center gap-1.5"><ClipboardCheck size={13} /> Field Mode • Sync 11:48 AM • 3 pending</span>
        <button className="font-bold underline underline-offset-2">SYNC NOW</button>
      </div>
    </div>
  );
}

function BottomNav({ screen, go }) {
  const tabs = [["home", "Home", Home], ["cases", "Cases", FolderOpen], ["map", "Map", MapPin], ["patients", "Patients", PawPrint]];
  return (
    <nav className="sticky bottom-0 z-30 bg-white border-t border-stone-200 grid grid-cols-4 pt-2 pb-3">
      {tabs.map(([k, label, Icon]) => (
        <button key={k} onClick={() => go(k)} className={cx("flex flex-col items-center gap-0.5 text-[11px]", screen === k ? "font-semibold" : "text-stone-500")} style={screen === k ? { color: G } : undefined}>
          <span className="relative"><Icon size={21} />{k === "cases" && <span className="absolute -top-1.5 -right-3 bg-red-600 text-white text-[9px] font-bold rounded-full w-4 h-4 grid place-items-center">12</span>}</span>
          {label}
        </button>
      ))}
    </nav>
  );
}

/* ------------------------------ HOME ------------------------------ */
function HomeScreen({ go }) {
  const [tab, setTab] = useState("All");
  const list = worklist.filter((w) => tab === "All" || (tab === "Pending" ? !w.done : w.done));
  const census = [["Pending", "14", "Cases awaiting", "+3"], ["Critical", "03", "Immediate SOS", "●", true], ["Visits", "08", "Scheduled field", "4/8"], ["Under Care", "26", "Active inpatient"], ["Vaccines", "19", "Due this cycle"], ["Lab Tests", "05", "Serology pend."]];
  const quick = [["Intake Case", "New patient e...", Plus, "bg-[#164430] text-white"], ["Emergency SOS", "Mobile dispatc...", Siren, "bg-red-600 text-white"], ["Record Vaccine", "Rabies, FMD, ...", Syringe, "bg-white"], ["Lab Request", "Blood, swab & ...", FlaskConical, "bg-white"]];
  return (
    <div className="p-4 space-y-5">
      <Card className="p-3">
        <div className="flex justify-between text-[11px] font-semibold"><span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 bg-emerald-600 rounded-full" />KOLKATA DISTRICT JURISDICTION</span><span className="px-2 rounded bg-stone-100 text-stone-500 font-normal">Live Feed</span></div>
        <div className="flex items-center gap-3 mt-3">
          <div className="w-14 h-14 rounded-lg bg-stone-300 grid place-items-center"><User size={24} className="text-stone-500" /></div>
          <div className="flex-1"><div className="font-semibold text-[14px]">Dr. Suniti Sen & Unit 0...</div><div className="text-[11px] text-stone-500">Sector 2 Barasat • Field G...</div></div>
          <div className="text-right text-[10px] text-stone-500"><div className="text-blue-700">Battery 88%</div>Local Cache OK</div>
        </div>
      </Card>

      <div className="rounded-2xl border border-red-200 bg-red-50 p-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-red-600 text-white grid place-items-center"><AlertTriangle size={18} /></div>
          <div className="flex-1"><div className="flex justify-between text-[10px] font-semibold text-red-600"><span>IMMEDIATE TRIAGE</span><span>T-04m</span></div><div className="text-[14px] font-semibold leading-snug">3 Critical Triage Alerts in District Queue</div><div className="text-[11px] text-stone-600">Barasat compound fracture, Shyambazar Par...</div></div>
        </div>
        <div className="flex items-center justify-between mt-3 gap-2">
          <Btn onClick={() => go("emergency")} className="bg-red-600 text-white px-3 py-2 text-[12px]">View Emergency Queue <ArrowRight size={13} /></Btn>
          <span className="text-[11px] text-red-600">Ambulance dispatched (Unit 02)</span>
        </div>
      </div>

      <section>
        <div className="flex justify-between text-[11px] font-semibold mb-2"><span>OPERATIONAL CENSUS (TODAY)</span><span className="font-normal text-stone-500">Updated 11:48 AM</span></div>
        <div className="grid grid-cols-3 gap-2.5">
          {census.map(([l, v, n, t, red]) => (
            <Card key={l} className={cx("p-3", red && "!bg-red-50 !border-red-200")}>
              <div className="flex justify-between text-[10px] text-stone-500"><span>{l}</span><span className={t === "●" ? "text-red-600" : "text-amber-600"}>{t}</span></div>
              <div className={cx("text-[26px] font-semibold leading-tight mt-1", red && "text-red-600")}>{v}</div>
              <div className="text-[10px] text-stone-500 leading-tight">{n}</div>
            </Card>
          ))}
        </div>
      </section>

      <section>
        <div className="flex justify-between text-[11px] font-semibold mb-2"><span>FAST INSTITUTIONAL ACTIONS</span><span className="font-normal text-stone-500">One-Touch Form</span></div>
        <div className="grid grid-cols-2 gap-2.5">
          {quick.map(([t, s, Icon, cls]) => (
            <button key={t} onClick={() => t === "Emergency SOS" && go("emergency")} className={cx("rounded-2xl p-3.5 text-left border border-stone-200/70 min-h-[72px]", cls)}>
              <Icon size={20} className={cls.includes("white") && cls.includes("text-white") ? "" : "opacity-80"} />
              <div className="font-semibold text-[14px] mt-1.5">{t}</div><div className="text-[10px] opacity-70">{s}</div>
            </button>
          ))}
        </div>
      </section>

      <section>
        <div className="flex justify-between items-center mb-2"><h2 className="font-semibold text-[17px] flex items-center gap-2"><ClipboardCheck size={18} />Today's Worklist</h2><span className="text-[11px] text-stone-500">Friday, 24 Oct 2026</span></div>
        <div className="flex p-1 bg-stone-200/70 rounded-xl text-[12px] mb-3">
          {[["All", "All (8)"], ["Pending", "Pending (4)"], ["Completed", "Completed (4)"]].map(([k, l]) => (
            <button key={k} onClick={() => setTab(k)} className={cx("flex-1 py-1.5 rounded-lg", tab === k ? "bg-white font-semibold shadow-sm" : "text-stone-600")}>{l}</button>
          ))}
        </div>
        <div className="space-y-3">
          {list.map((w) => (
            <Card key={w.id} className="p-3.5">
              <div className="flex justify-between text-[10px] font-semibold"><span className="flex gap-2"><span className={w.priCls}>{w.pri}</span><span className="text-stone-500 font-normal">{w.id}</span></span><span className={w.priCls.split(" ")[0]}>{w.time}</span></div>
              <div className="flex gap-3 mt-2.5">
                <div className="relative w-[60px] h-[60px] rounded-lg overflow-hidden shrink-0" style={{ background: w.hue }}><span className="absolute bottom-0 inset-x-0 bg-black/50 text-white text-[8px] text-center py-0.5">{w.tag}</span></div>
                <div className="min-w-0"><div className="font-semibold text-[15px]">{w.title}</div><div className={cx("text-[12px]", w.primary ? "text-red-600" : "text-stone-500")}>{w.desc}</div><div className="text-[11px] text-stone-600 flex items-center gap-1 mt-0.5"><MapPin size={11} />{w.loc}</div></div>
              </div>
              <div className="flex justify-between items-center mt-2.5 px-2.5 py-1.5 bg-stone-50 rounded-lg text-[11px]"><span className="flex items-center gap-1.5">{w.id.endsWith("0179") ? <Truck size={13} /> : <Stethoscope size={13} />}{w.meta}</span><span className={cx("font-medium", w.stateCls)}>{w.state}</span></div>
              <div className="flex gap-2 mt-2.5">
                {w.done ? <Btn className="flex-1 bg-stone-100 py-2.5">View Clinical Summary <FileText size={14} /></Btn> : <Btn onClick={() => w.emergency && go("emergency")} className={cx("flex-1 py-2.5", w.primary ? "text-white" : "bg-stone-200")} style={w.primary ? { background: G } : undefined}>Open Case File <ArrowRight size={14} /></Btn>}
                {w.primary && <><Btn className="w-11 bg-stone-100"><Phone size={15} /></Btn><Btn className="w-11 bg-stone-100"><Navigation size={15} /></Btn></>}
              </div>
            </Card>
          ))}
        </div>
      </section>

      <section>
        <div className="flex justify-between items-center mb-2"><h2 className="font-semibold text-[16px] flex items-center gap-2"><Navigation size={17} />Field Veterinary Radar</h2><button onClick={() => go("map")} className="text-[12px] text-blue-700">View Team Radar →</button></div>
        <Card className="p-3">
          <div className="flex justify-between text-[11px] text-stone-600"><span>Active Units: <b className="text-stone-900">5 of 8 teams deployed</b></span><span>District Coverage <b>82%</b></span></div>
          <button onClick={() => go("map")} className="relative mt-3 w-full h-28 rounded-xl bg-emerald-50 overflow-hidden text-left">
            <span className="absolute top-2 left-2 bg-white text-[10px] px-2 py-1 rounded-full">Kolkata North & South Sectors</span>
            <span className="absolute top-2 right-2 bg-red-600 text-white text-[10px] px-2 py-1 rounded-full">3 Emergencies Pinpointed</span>
            <span className="absolute bottom-2 left-2 right-2 bg-white text-[10px] px-2 py-1.5 rounded-full flex justify-between"><span>● Nearest Unit: VetMobile-03 (Alipore)</span><b className="text-blue-700">ETA 12m</b></span>
          </button>
        </Card>
      </section>
    </div>
  );
}

/* ------------------------------ CASES ------------------------------ */
function CasesScreen({ go }) {
  const [q, setQ] = useState("");
  const [chip, setChip] = useState("all");
  const rows = cases.filter((c) => (chip === "all" || c.tags.includes(chip)) && `${c.id} ${c.anm} ${c.title} ${c.loc}`.toLowerCase().includes(q.toLowerCase()));
  return (
    <div className="p-4 pb-24 space-y-3">
      <Card className="p-4 flex justify-between">
        <div>
          <div className="text-[10px] font-semibold text-stone-600 flex items-center gap-1.5"><LayoutGrid size={12} />TRIAGE & CASE MANAGEMENT</div>
          <h1 className="text-[24px] font-semibold">Clinical Cases</h1>
          <div className="mt-2 flex items-center gap-2 px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-[12px] text-stone-600"><MapPin size={14} />District Scope: 42 Active Cases a... <b className="text-blue-700 text-[10px] ml-auto">KOLKATA</b></div>
        </div>
      </Card>
      <label className="flex items-center gap-2 px-3 py-3 bg-white border border-stone-200 rounded-2xl text-[13px]">
        <Search size={16} className="text-stone-500" />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search Case ID / Animal ID / Owner" className="flex-1 outline-none bg-transparent" />
        {q && <button onClick={() => setQ("")} aria-label="Clear search"><X size={15} /></button>}
      </label>
      <div className="flex gap-2 overflow-x-auto pb-1">
        {chips.map(([k, l]) => (
          <button key={k} onClick={() => setChip(k)} className={cx("shrink-0 px-4 py-2 rounded-full text-[12px] border", chip === k ? "text-white border-transparent font-semibold" : k === "emergency" ? "bg-white text-red-600 border-red-200" : "bg-white border-stone-200")} style={chip === k ? { background: G } : undefined}>{l}</button>
        ))}
      </div>
      {rows.map((c) => (
        <Card key={c.id} className="p-4 relative overflow-hidden">
          <span className="absolute left-0 inset-y-0 w-1.5" style={{ background: c.color }} />
          <div className="flex justify-between items-center text-[11px]"><span className="flex items-center gap-2 font-semibold">{c.id}<span className="bg-stone-200 text-stone-600 font-normal px-1.5 rounded text-[10px]">{c.anm}</span></span><span className={cx("font-bold text-[10px] px-1.5 rounded", priCls[c.pri])}>{c.pri}</span></div>
          <div className="text-[16px] font-semibold mt-1.5 leading-snug">{c.title}</div>
          <div className="mt-2 p-3 bg-stone-50 rounded-xl text-[12px] text-stone-800"><b>Condition:</b> {c.cond}
            <div className="flex justify-between text-[11px] text-stone-600 mt-2"><span className="flex items-center gap-1"><MapPin size={12} />{c.loc}</span><span className="text-blue-700 flex items-center gap-1"><Navigation size={11} />{c.dist}</span></div>
          </div>
          <div className="flex justify-between items-center mt-2.5 text-[11px]"><span className="flex items-center gap-1.5"><Users size={13} />Assigned: {c.who}</span><span className={cx("px-2 py-0.5 rounded-full text-[10px] font-medium", c.badgeCls)}>{c.badge}</span></div>
          <div className="text-[11px] text-stone-600 flex items-center gap-1.5 mt-1"><Clock size={12} />Last Visit: {c.last}</div>
          <div className="flex gap-2 mt-3">
            <Btn onClick={() => c.emergency && go("emergency")} className="flex-1 text-white py-3" style={{ background: G }}><FolderOpen size={15} />View Full Dossier</Btn>
            <Btn className="flex-1 bg-stone-200 py-3">{(() => { const SecIcon = c.sec[1]; return <SecIcon size={15} />; })()}{c.sec[0]}</Btn>
          </div>
        </Card>
      ))}
      {!rows.length && <p className="text-center text-[13px] text-stone-500 py-10">No cases match. Clear the search or pick All.</p>}
      <div className="flex items-center gap-3 p-3 rounded-xl bg-amber-50 text-[11px]"><RefreshCw size={18} className="text-amber-700" /><div><b className="text-[10px] text-amber-800">FIELD TRIAGE ACTIVE</b><div>3 offline clinical reports pending hospital datab...</div></div></div>
      <Btn className="sticky bottom-[76px] z-20 ml-auto text-white px-5 py-3.5 rounded-full shadow-lg" style={{ background: G }}><Plus size={17} />+ New Case Intake</Btn>
    </div>
  );
}

/* ----------------------------- PATIENTS ----------------------------- */
function PatientsScreen() {
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState("all");
  const [openId, setOpenId] = useState(null);
  const [view, setView] = useState("registry");
  const rows = patients.filter(
    (p) =>
      (filter === "all" || p.species.toLowerCase() === filter) &&
      `${p.tag} ${p.name} ${p.species} ${p.breed} ${p.owner} ${p.dx}`.toLowerCase().includes(q.toLowerCase())
  );
  return (
    <div className="p-4 pb-24 space-y-3">
      <Card className="p-4">
        <div className="text-[10px] font-semibold text-stone-600 flex items-center gap-1.5"><PawPrint size={12} />PATIENT & ANIMAL REGISTRY</div>
        <h1 className="text-[24px] font-semibold">Animal Patients</h1>
        <div className="mt-2 flex items-center gap-2 px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-[12px] text-stone-600">
          <MapPin size={14} />District Scope: 3,428 registered animals
          <b className="text-blue-700 text-[10px] ml-auto">KOLKATA</b>
        </div>
      </Card>

      <div className="flex p-1 bg-stone-200/70 rounded-xl text-[12px]">
        {[["registry", "Patient Registry"], ["emergency", "Emergency Cases"]].map(([k, l]) => (
          <button key={k} onClick={() => setView(k)} className={cx("flex-1 py-2 rounded-lg", view === k ? "bg-white font-semibold shadow-sm" : "text-stone-600")}>{l}</button>
        ))}
      </div>

      {view === "registry" && (<>
      <div className="grid grid-cols-2 gap-2.5">
        {patientStats.map(([l, v, n, cls]) => (
          <Card key={l} className="p-3">
            <div className="text-[10px] text-stone-500">{l}</div>
            <div className={cx("text-[22px] font-semibold leading-tight", cls)}>{v}</div>
            <div className="text-[10px] text-stone-500 leading-tight">{n}</div>
          </Card>
        ))}
      </div>

      <label className="flex items-center gap-2 px-3 py-3 bg-white border border-stone-200 rounded-2xl text-[13px]">
        <Search size={16} className="text-stone-500" />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search Animal ID / Name / Owner" className="flex-1 outline-none bg-transparent" />
        {q && <button onClick={() => setQ("")} aria-label="Clear search"><X size={15} /></button>}
      </label>

      <div className="flex gap-2 overflow-x-auto pb-1">
        {patientFilters.map(([k, l]) => (
          <button key={k} onClick={() => setFilter(k)} className={cx("shrink-0 px-4 py-2 rounded-full text-[12px] border", filter === k ? "text-white border-transparent font-semibold" : "bg-white border-stone-200")} style={filter === k ? { background: G } : undefined}>{l}</button>
        ))}
      </div>

      {rows.map((p) => {
        const open = openId === p.tag;
        return (
          <Card key={p.tag} className="p-4">
            <div className="flex justify-between items-center text-[11px]">
              <span className="flex items-center gap-2 font-semibold">
                {p.tag}
                <span className="bg-stone-200 text-stone-600 font-normal px-1.5 rounded text-[10px]">{p.species}</span>
              </span>
              <span className={cx("px-2 py-0.5 rounded-full text-[10px] font-medium", p.statusCls)}>{p.status}</span>
            </div>

            <div className="flex gap-3 mt-3">
              <div className="relative w-[64px] h-[64px] rounded-lg overflow-hidden shrink-0" style={{ background: p.hue }}>
                <span className="absolute bottom-0 inset-x-0 bg-black/50 text-white text-[8px] text-center py-0.5">{p.species.toUpperCase()}</span>
              </div>
              <div className="min-w-0 flex-1">
                <div className="font-semibold text-[16px] leading-snug">
                  {p.name} <span className="text-[12px] font-normal text-stone-500">({p.breed})</span>
                </div>
                <div className="text-[11px] text-stone-600">{p.sex}</div>
                <div className="text-[11px] text-stone-600 flex items-center gap-1 mt-0.5"><Users size={11} />{p.owner}</div>
              </div>
              {p.critical && <span className="h-fit bg-red-50 text-red-600 text-[9px] font-bold px-1.5 py-0.5 rounded">CRITICAL</span>}
            </div>

            <div className="mt-2 p-3 bg-stone-50 rounded-xl text-[12px] text-stone-800"><b>Diagnosis:</b> {p.dx}</div>

            <div className="grid grid-cols-1 gap-1.5 mt-2 text-[11px] text-stone-600">
              <div className="flex items-center gap-1.5"><Clock size={12} />Last Visit: {p.last}</div>
              <div className="flex items-center gap-1.5"><Syringe size={12} />Next: {p.next}</div>
            </div>

            {open && (
              <div className="mt-2 p-3 rounded-xl border border-stone-200 bg-white space-y-1.5 text-[11px]">
                <div><span className="text-stone-500">Vitals:</span> <b>{p.vitals}</b></div>
                <div><span className="text-stone-500">Treatment plan:</span> {p.plan}</div>
                <div><span className="text-stone-500">Vaccination:</span> {p.vacc}</div>
              </div>
            )}

            <div className="flex gap-2 mt-3">
              <Btn onClick={() => setOpenId(open ? null : p.tag)} className="flex-1 text-white py-3" style={{ background: G }}>
                <FileText size={15} />{open ? "Hide Patient Record" : "Open Patient Record"}
              </Btn>
              <Btn className="flex-1 bg-stone-200 py-3"><Syringe size={15} />Add Vaccination</Btn>
            </div>
          </Card>
        );
      })}

      {!rows.length && <p className="text-center text-[13px] text-stone-500 py-10">No patients match. Clear the search or pick another species.</p>}

      <div className="flex items-center gap-3 p-3 rounded-xl bg-sky-50 text-[11px]">
        <ShieldCheck size={18} className="text-sky-700" />
        <div><b className="text-[10px] text-sky-800">INAPH SYNC ACTIVE</b><div>Patient registry synced with the national animal database.</div></div>
      </div>

      <Btn className="sticky bottom-[76px] z-20 ml-auto text-white px-5 py-3.5 rounded-full shadow-lg" style={{ background: G }}><Plus size={17} />+ Register New Patient</Btn>
      </>)}

      {view === "emergency" && <EmergencyScreen embedded back={() => setView("registry")} />}
    </div>
  );
}

/* ------------------------------- MAP ------------------------------- */
function MapScreen({ go }) {
  const [view, setView] = useState("Map");
  const [asked, setAsked] = useState(false);
  const pins = [[34, 33, "Trauma #0182", "bg-red-600"], [52, 52, "Trauma #0179", "bg-red-600"], [58, 17, "Van 04 (En route)", "bg-blue-600"], [80, 62, "Van 02", "bg-blue-600"]];
  return (
    <div>
      <div className="relative h-[380px] bg-[#eef1e8] overflow-hidden">
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 0 H18 Q10 40 22 100 H0Z" fill="#cfe3ee" />
          <g stroke="#fff" strokeWidth="1.4" fill="none"><path d="M0 40 H100" /><path d="M0 75 H100" /><path d="M30 0 V100" /><path d="M65 0 V100" /></g>
          <path d="M45 0 Q60 40 52 100" stroke="#e7d9a5" strokeWidth="1.8" fill="none" />
          <circle cx="76" cy="50" r="17" fill="#d9822b22" stroke="#d9822b" strokeDasharray="1.5 1.2" strokeWidth=".4" />
        </svg>
        <div className="absolute top-3 left-3 right-3 flex gap-2">
          <label className="flex-1 flex items-center gap-2 px-3 py-2.5 bg-white rounded-2xl shadow text-[13px]"><Search size={16} /><input defaultValue="Salt Lake Sector" className="flex-1 outline-none min-w-0" /><Mic size={15} /></label>
          <div className="flex p-1 bg-white rounded-xl shadow text-[12px]">
            {[["Map", MapIcon], ["List", List]].map(([k, Icon]) => <button key={k} onClick={() => setView(k)} className={cx("px-2.5 rounded-lg flex items-center gap-1", view === k && "text-white")} style={view === k ? { background: G } : undefined}><Icon size={13} />{k}</button>)}
          </div>
        </div>
        <div className="absolute top-16 left-3 flex gap-2 text-[11px]">
          <span className="px-3 py-1.5 rounded-full text-white" style={{ background: G }}>Vet Polyclinics (6)</span>
          <span className="px-3 py-1.5 rounded-full bg-white">● Trauma Cases (9)</span>
        </div>
        {view === "Map" ? pins.map(([x, y, l, c]) => (
          <div key={l} className="absolute -translate-x-1/2 text-center" style={{ left: `${x}%`, top: `${y}%` }}>
            <div className={cx("w-8 h-8 rounded-full grid place-items-center text-white mx-auto ring-4 ring-white/60", c)}>{c.includes("red") ? <AlertTriangle size={15} /> : <Truck size={14} />}</div>
            <span className="text-[10px] bg-white/90 px-1.5 rounded">{l}</span>
          </div>
        )) : (
          <div className="absolute inset-x-3 top-28 bg-white rounded-xl p-3 text-[12px] space-y-2">{pins.map(([, , l]) => <div key={l} className="flex justify-between"><span>{l}</span><span className="text-stone-500">Live</span></div>)}</div>
        )}
        <span className="absolute left-3 bottom-3 text-[11px] bg-white px-2.5 py-1 rounded-full shadow">● Telemetry Live 10s</span>
        <span className="absolute right-3 top-[45%] bg-[#164430] text-white text-[11px] px-2.5 py-1.5 rounded-lg">Salt Lake Polyclinic</span>
      </div>

      <div className="-mt-4 relative bg-white rounded-t-3xl px-5 pt-3 pb-24 shadow-[0_-4px_16px_rgba(0,0,0,.06)]">
        <div className="w-10 h-1 bg-stone-300 rounded mx-auto mb-4" />
        <div className="flex justify-between gap-3">
          <div><span className="inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800"><CheckCircle2 size={13} />GOVT. 24X7 APEX HUB</span>
            <div className="mt-2"><span className="text-[11px] px-2 py-0.5 rounded bg-sky-50 text-sky-800">Ward 31 • Salt Lake</span></div></div>
          <div className="text-center px-3 py-2 bg-stone-100 rounded-xl h-fit"><div className="font-semibold text-[16px] flex items-center gap-1"><Navigation size={14} />1.8 km</div><div className="text-[11px] text-stone-500">6 mins ETA</div></div>
        </div>
        <h2 className="text-[22px] font-semibold leading-tight mt-1">Salt Lake State Veterinary Polyclinic</h2>
        <p className="text-[12px] text-stone-600">HB Block, Sector III, Bidhannagar, Kolkata 700106</p>

        <div className="mt-4 p-3 bg-stone-50 rounded-2xl">
          <div className="flex justify-between text-[11px] font-semibold"><span>LIVE CLINICAL STATUS</span><span className="text-emerald-700">● Ready for Admissions</span></div>
          <div className="grid grid-cols-3 gap-2 mt-2">
            {[["Duty Surgeons", "3 BVSc", "On Active Floor", ""], ["ICU Kennels", "6 Avail", "Total 12 Units", "text-blue-700"], ["Large Hoist", "Ready", "Bovine & Equi...", "text-amber-700"]].map(([a, b, c, k]) => (
              <div key={a} className="bg-white rounded-xl p-2.5 border border-stone-200/70"><div className="text-[10px] text-stone-500">{a}</div><div className={cx("text-[18px] font-semibold", k)}>{b}</div><div className="text-[10px] text-stone-500">{c}</div></div>
            ))}
          </div>
          <div className="flex items-center gap-3 mt-3">
            <div className="w-9 h-9 rounded-full bg-emerald-100 grid place-items-center"><Stethoscope size={16} /></div>
            <div className="flex-1 text-[12px]"><b className="text-[15px]">Dr. S. Roy</b><div className="text-stone-600">BVSc, MS (Surgery) • Chief Duty Vet</div></div>
            <span className="text-[11px] bg-sky-50 text-sky-800 rounded-lg px-2 py-1.5">Shift: 08:00 - 18:00</span>
          </div>
          <div className="flex flex-wrap gap-2 mt-3 text-[11px]">
            {[["Digital X-Ray", Scan], ["Minor OT 1 & 2", Hospital], ["Isolation Ward", ShieldAlert], ["Emergency O₂", Wind]].map(([l, Icon]) => <span key={l} className="flex items-center gap-1.5 px-2.5 py-1.5 bg-white rounded-lg border border-stone-200"><Icon size={13} />{l}</span>)}
          </div>
        </div>

        <Btn onClick={() => { setAsked(true); go("emergency"); }} className="w-full text-white py-4 mt-4 text-[15px]" style={{ background: G }}><Bell size={17} />Initiate Emergency Patient Referral <ArrowRight size={17} /></Btn>
        <div className="grid grid-cols-2 gap-3 mt-3">
          <Btn className="bg-sky-50 text-stone-900 py-4 text-[15px]"><Phone size={16} className="text-sky-700" />Emergency Desk</Btn>
          <Btn className="bg-stone-100 py-4 text-[15px]"><Navigation size={16} />Dispatch Van</Btn>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------- EMERGENCY ---------------------------- */
function EmergencyScreen({ back, embedded = false }) {
  const [asked, setAsked] = useState({});
  const [note, setNote] = useState("Maintain bilateral jugular lines. If arterial spurting breaks through pressure dressing, apply proximal digital pressure to femoral artery and notify OT.");
  const [sent, setSent] = useState(false);
  return (
    <div className="pb-4">
      {!embedded && (
        <div className="sticky top-0 z-20 bg-white flex items-center justify-between px-4 py-3 border-b border-stone-200">
          <div className="flex items-center gap-3"><button onClick={back} aria-label="Back"><ArrowLeft size={21} /></button><div className="w-8 h-8 rounded-lg grid place-items-center text-white" style={{ background: G }}><PawPrint size={16} /></div><b className="text-[16px]">Emergency Cases</b></div>
          <div className="w-8 h-8 rounded-full grid place-items-center text-white" style={{ background: G }}><User size={15} /></div>
        </div>
      )}
      <div className="p-3 space-y-3">
        <div className="rounded-2xl bg-red-50 border border-red-200 p-4">
          <div className="flex justify-between text-[10px]"><span className="bg-red-600 text-white font-bold px-2 py-1 rounded">● CRITICAL TRIAGE • LEVEL 1</span><span className="text-red-600 flex items-center gap-1"><Clock size={12} />18m ago</span></div>
          <div className="mt-3 flex gap-2 font-bold text-[16px] leading-snug"><Siren size={18} className="text-red-600 shrink-0 mt-0.5" />CODE RED • IMMEDIATE FIELD / OT STABILIZATION</div>
          <div className="text-[12px] mt-1">Triage Officer: <b>Dr. Suniti Sen (BVSc, PGD-Trauma)</b></div>
          <div className="flex justify-between text-[11px] text-red-700 mt-3"><span>Citizen Report #KOL-9924-E</span><span>Case UID: #VET-2026-0182</span></div>
        </div>

        <Card className="p-3">
          <div className="flex gap-3">
            <div className="relative w-[72px] h-[72px] rounded-lg bg-[#b9854b] shrink-0"><span className="absolute bottom-1 left-1 text-[9px] bg-black/60 text-white px-1 rounded">En Route</span></div>
            <div className="min-w-0"><div className="flex gap-2 items-center text-[11px]"><span className="bg-sky-50 text-sky-800 px-2 py-0.5 rounded">Bovine (Gir Cow)</span><span className="text-stone-500">Adult • ~380 kg</span></div><div className="font-semibold text-[15px] mt-1">VIP Road Incline Case</div><div className="text-[11px] text-stone-600">Kestopur Bridge Flyover Descendi... 22.5912° N, 88.4124° E • Geo-Verified</div></div>
          </div>
          <div className="mt-3 p-3 border border-red-200 rounded-xl text-[12px]"><b className="text-red-600 text-[11px] flex items-center gap-1.5"><AlertTriangle size={13} />TRAUMA ASSESSMENT</b>High-velocity vehicular impact. <span className="text-red-600 font-medium">Compound tibia-fibula fracture</span> of left hind extremity with active pulsatile hemorrhage, hypovolemic shock threat, extreme distress.</div>
        </Card>

        <Card className="p-3">
          <div className="flex justify-between items-center"><div className="flex gap-2"><Truck size={22} /><div><b className="text-[15px]">Ambulance Van 04</b><div className="text-[11px] text-stone-500">Hydraulic Bovine Lift Enabled</div></div></div><span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800">● ETA 7 MINS</span></div>
          <div className="grid grid-cols-2 gap-2 mt-3 p-2.5 bg-stone-50 rounded-xl text-[11px]"><div><span className="text-stone-500">Primary Paravet</span><div className="font-medium text-[12px]">Arjun Mukherjee (Lead)</div></div><div><span className="text-stone-500">Pilot & Heavy Handler</span><div className="font-medium text-[12px]">Tapan Ghosh (Driver)</div></div></div>
          <div className="relative h-24 mt-3 rounded-xl bg-emerald-50 overflow-hidden"><span className="absolute left-3 bottom-2 text-[12px] font-semibold">42 km/h • Uttadanga Flyover</span><span className="absolute right-2 bottom-2 bg-[#164430] text-white text-[10px] px-2 py-1 rounded">Live GPS</span></div>
          <div className="grid grid-cols-2 gap-2 mt-3"><Btn className="bg-sky-50 py-3"><Radio size={15} />Radio Unit 04</Btn><Btn className="bg-stone-200 py-3"><Satellite size={15} />Switch Tracking</Btn></div>
        </Card>

        <section>
          <div className="flex justify-between text-[11px] font-semibold mb-2 px-1"><span>IMMEDIATE ACTION TRIGGERS</span><span className="font-normal text-stone-500">1-Tap Protocol</span></div>
          <div className="grid grid-cols-2 gap-2.5">
            {triggers.map(([t, s, Icon, cls]) => (
              <button key={t} onClick={() => setAsked((a) => ({ ...a, [t]: !a[t] }))} className={cx("text-left bg-white rounded-xl p-3 border", asked[t] ? "border-emerald-500" : "border-stone-200")}>
                <span className={cx("w-8 h-8 rounded-lg grid place-items-center", cls)}><Icon size={16} /></span>
                <div className="font-semibold text-[13px] mt-1.5">{t}</div><div className={cx("text-[10px]", asked[t] ? "text-emerald-700 font-medium" : "text-stone-500")}>{asked[t] ? "Requested ✓" : s}</div>
              </button>
            ))}
          </div>
        </section>

        <Card className="p-3">
          <div className="flex justify-between items-center mb-2"><b className="text-[14px] flex items-center gap-2"><ClipboardCheck size={16} />Field Stabilization Protocol</b><span className="text-[10px] bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded">2 of 4 Active</span></div>
          <div className="space-y-2">
            {steps.map(([t, d, s], i) => (
              <div key={t} className={cx("flex gap-3 p-3 rounded-xl text-[12px]", s === "ADMINISTERING" ? "bg-sky-50 border border-sky-200" : "bg-stone-50")}>
                <span className={cx("w-6 h-6 rounded-full grid place-items-center shrink-0 text-[11px]", s === "COMPLETED" ? "text-white" : s === "ADMINISTERING" ? "bg-blue-600 text-white" : "bg-stone-200")} style={s === "COMPLETED" ? { background: G } : undefined}>{s === "COMPLETED" ? <CheckCircle2 size={14} /> : i + 1}</span>
                <div><div className="flex justify-between gap-2"><b className="text-[13px]">Step {i + 1}: {t}</b><span className={cx("text-[9px] font-bold shrink-0", s === "COMPLETED" ? "text-emerald-700" : s === "ADMINISTERING" ? "text-blue-700" : "text-stone-500")}>{s}</span></div><p className="text-stone-600 mt-0.5">{d}</p></div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-3 text-[12px]">
          <div className="flex justify-between items-center"><b className="text-[16px] leading-tight">Emergency Clinical<br />Directives</b><span className="text-[10px] text-stone-500">Doctor Command Input</span></div>
          <label className="block mt-3 text-[10px] font-semibold text-stone-500">DIRECTIVES FOR PARAVET ARJUN MUKHERJEE</label>
          <textarea value={note} onChange={(e) => setNote(e.target.value)} rows={3} className="w-full mt-1 p-3 rounded-xl bg-red-50/40 border border-red-200 outline-none text-[13px]" />
          <label className="block mt-3 text-[10px] font-semibold text-stone-500">DESIGNATED RECEIVING TRAUMA CENTER</label>
          <div className="mt-1 p-3 rounded-xl bg-sky-50 flex gap-2 items-center"><Building2 size={16} /><div className="flex-1"><b>WBUAFS Belgachia Apex OT</b><div className="text-[11px] text-stone-600">Kolkata Large Animal Surgical Wing</div></div></div>
          <label className="block mt-3 text-[10px] font-semibold text-stone-500">ASSIGNED ORTHOPEDIC CHIEF</label>
          <div className="mt-1 p-3 rounded-xl bg-stone-50 flex gap-2 items-center"><Stethoscope size={16} /><div className="flex-1"><b>Dr. S. Roy, BVSc, MS (Surg)</b><div className="text-[11px] text-stone-600">On-Standby • Surgical Bay 01 Ready</div></div><span className="text-[10px] font-bold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded">READY</span></div>
        </Card>

        <div className="p-3 rounded-xl bg-stone-100 text-[12px]"><b className="text-[10px] text-stone-500">FIELD DISPATCH BROADCAST NOTE</b><p className="mt-1">"Local traffic constables have cordoned off VIP Road slow lane. Animal is conscious but recumbent. Street feeder Subhash-da is maintaining animal's head upright."</p></div>
      </div>

      <div className={cx("sticky z-20 bg-white border-t border-stone-200 p-3", embedded ? "bottom-[60px]" : "bottom-0")}>
        <Btn onClick={() => setSent(true)} disabled={sent} className="w-full text-white py-3.5 text-[14px] disabled:opacity-80" style={{ background: sent ? "#2e7d4f" : G }}>{sent ? <><CheckCircle2 size={16} />Surgical Intake Authorized • OT Dispatched</> : <><Pencil size={15} />Authorize Surgical Intake & Dispatch OT</>}</Btn>
        <div className="text-center text-[11px] text-stone-600 mt-2">Escalate to West Bengal State Directorate & Triage Desk</div>
      </div>
    </div>
  );
}

/* ------------------------------- app ------------------------------- */
function VeterinaryMobile() {
  const [screen, setScreen] = useState("home");
  const [prev, setPrev] = useState("home");
  const go = (s) => {
    if (s === "emergency" && screen !== "emergency") setPrev(screen);
    setScreen(s);
  };
  const emergency = screen === "emergency";
  return (
    <div className="min-h-screen flex justify-center bg-stone-300" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
      <div className="w-full max-w-[430px] min-h-screen bg-[#faf9f6] text-stone-900 flex flex-col">
        {!emergency && <TopChrome />}
        <div className="flex-1">
          {screen === "home" && <HomeScreen go={go} />}
          {screen === "cases" && <CasesScreen go={go} />}
          {screen === "map" && <MapScreen go={go} />}
          {screen === "patients" && <PatientsScreen />}
          {emergency && <EmergencyScreen back={() => setScreen(prev)} />}
        </div>
        {!emergency && <BottomNav screen={screen} go={go} />}
      </div>
    </div>
  );
}

return VeterinaryMobile;
})();

/* =============================== ENTRY ================================ */
export default function Veterinary() {
  const isMobile = useIsMobile();
  return (
    <>
      {isMobile ? <MobileVeterinary /> : <DesktopVeterinary />}
      <AnikethAIAssistant />
    </>
  );
}

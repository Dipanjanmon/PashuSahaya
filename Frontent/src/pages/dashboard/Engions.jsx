import { useEffect, useState } from "react";
import "./veterinary.css";
import "./engions.css";

/* =========================================================================
 * Rescue Operations — ONE file containing both views
 * -------------------------------------------------------------------------
 * Desktop -> full NGO rescue operations portal (sidebar, live map, tables)
 * Mobile  -> phone UI (top chrome, bottom tab nav, home/cases/map/details)
 *
 * The viewport is detected at runtime and switches live on resize.
 * The two original HTML exports used different palettes under the same
 * Tailwind token names (primary, surface, ...). Both palettes are kept by
 * scoping them as CSS variables on .engions-desktop / .engions-mobile.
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
const DesktopEngions = (() => {
/* ------------------------------- helpers ------------------------------- */
const Icon = ({ n, c = "" }) => <span className={`material-symbols-outlined ${c}`}>{n}</span>;
const Pill = ({ c, children }) => <span className={`px-2 py-0.5 rounded font-label-sm text-label-sm font-bold ${c}`}>{children}</span>;
const Card = ({ className = "", children }) => <section className={`bg-surface-bright rounded-lg shadow-sm ${className}`}>{children}</section>;
const Tabs = ({ items, active, onPick }) => (
  <div className="flex items-center gap-1 bg-surface-container-low p-1 rounded-lg">
    {items.map((t) => (
      <button key={t} type="button" onClick={() => onPick?.(t)} className={`px-3 py-1 rounded font-label-sm text-label-sm ${active === t ? "bg-surface-bright text-on-surface font-semibold shadow-xs" : "text-on-surface-variant hover:bg-surface-bright/60 font-medium"}`}>{t}</button>
    ))}
  </div>
);
const Th = ({ list, p = "py-3 px-4" }) => (
  <thead><tr className="bg-surface-container-low text-on-surface-variant font-label text-label uppercase tracking-wider">
    {list.map((h, i) => <th key={h} className={`${p} ${i === list.length - 1 && /Action|Comms|Elapsed/.test(h) ? "text-right" : ""}`}>{h}</th>)}
  </tr></thead>
);
const CardHead = ({ title, badge, badgeCls, right }) => (
  <div className="p-space-md border-b border-surface-container-highest flex items-center justify-between">
    <div className="flex items-center gap-2"><h2 className="font-title text-title text-on-surface font-semibold">{title}</h2><Pill c={badgeCls}>{badge}</Pill></div>
    <span className="font-label text-label text-on-surface-variant">{right}</span>
  </div>
);

const PRI = { URGENT: "bg-tertiary-container text-on-tertiary-container", EMERGENCY: "bg-error-container text-on-error-container", NORMAL: "bg-surface-container-high text-on-surface-variant" };

/* -------------------------------- data -------------------------------- */
const nav = [
  ["Overview", [["grid_view", "Dashboard", null, null, true]]],
  ["Operations", [["inbox", "Incoming Cases", 12, "bg-error text-on-error"], ["emergency", "Active Rescues", 7, "bg-tertiary text-on-tertiary"], ["history", "Case History"]]],
  ["Field Response", [["groups", "Field Teams", 8, "bg-secondary text-on-secondary"], ["local_shipping", "Vehicles", 5, "bg-secondary text-on-secondary"], ["map", "Live Map"]]],
  ["Services", [["home_work", "Shelters"], ["medical_services", "Veterinary Support"], ["rv_hookup", "Transport"], ["folder_shared", "Animal Records"]]],
  ["Reports", [["assessment", "Rescue Reports"], ["receipt_long", "Activity Log"]]],
  ["Organization", [["corporate_fare", "Org Profile"], ["badge", "Team Members"], ["settings", "Settings"]]],
];

const metrics = [
  ["Incoming Cases", "12", "+3 since 09:00", "bg-tertiary-container text-on-tertiary-container", "3 critical triage"],
  ["Active Rescues", "7", "In Transit: 4", "bg-secondary-fixed text-on-secondary-fixed", "3 units on-site"],
  ["Teams Available", "5", "5 of 8 On Duty", "bg-primary-container text-primary", "3 on live dispatch"],
  ["Vehicles Avail.", "3", "2 Amb, 1 Hydr.", "bg-primary-container text-primary", "Fleet operational"],
  ["Vet Referrals", "4", "Belgachia / SL", "bg-secondary-fixed text-on-secondary-fixed", "2 ICU beds booked"],
  ["Completed Today", "18", "94% SLA Met", "bg-surface-container-high text-on-surface-variant", "Avg response 22m"],
];

const mapLabels = [["top-4 left-32", "HOWRAH FORESHORE"], ["top-16 left-60", "SHYAMBAZAR 5-POINT"], ["top-28 right-24", "SALT LAKE SEC 1"], ["top-48 right-12", "KESTOPUR / RAJARHAT"], ["bottom-12 left-64", "PARK CIRCUS 7-POINT"]];
const mapPins = [
  ["top-24 left-28", "bg-error text-on-error px-2 py-1 rounded shadow-md text-[11px] font-bold", "#PS-01479 (Cow Downer)", <span key="a" className="w-2 h-2 rounded-xs bg-on-error" />],
  ["top-32 left-52 z-10", "bg-tertiary text-on-tertiary px-2 py-1 rounded-full shadow-md text-[11px] font-bold ring-2 ring-surface-bright", "#PS-01482 (Dog Fracture)", <span key="b" className="w-2 h-2 rounded-full bg-on-tertiary animate-pulse" />],
  ["top-28 left-40 z-10", "bg-secondary text-on-secondary px-2 py-0.5 rounded shadow-sm text-[10px] font-semibold", "Unit 04 (AMB-03)", <Icon key="c" n="local_shipping" c="text-[13px]" />],
  ["top-44 right-44", "bg-secondary text-on-secondary px-2 py-0.5 rounded shadow-sm text-[10px] font-semibold", "Rapid Bike 02", <Icon key="d" n="two_wheeler" c="text-[13px]" />],
  ["top-20 right-32", "bg-surface-bright text-primary border border-primary px-1.5 py-0.5 rounded shadow-sm text-[10px] font-bold", "Salt Lake Vet Polyclinic", <Icon key="e" n="local_hospital" c="text-[13px] text-primary" />],
  ["bottom-24 right-40", "bg-surface-bright text-on-tertiary-container border border-tertiary px-1.5 py-0.5 rounded shadow-sm text-[10px] font-bold", "Central Shelter", <Icon key="f" n="home" c="text-[13px] text-tertiary" />],
];
const legend = [["dot", "bg-error rounded-full", "Emergency / Urgent Case"], ["dot", "bg-secondary rounded-xs", "Field Team"], ["local_shipping", "text-secondary", "Rescue Vehicle"], ["add_box", "text-primary", "Veterinary Hospital"], ["cottage", "text-tertiary", "Registered Shelter"]];

const priority = [
  ["PS-2026-01482", "URGENT", "2.4 km", "Dog (Street Indie) • Shyambazar 5-Point", "● En Route (Unit 04 / AMB-03)", "text-secondary", "Selected", true],
  ["PS-2026-01479", "EMERGENCY", "5.8 km", "Cow (Gir) • Howrah Foreshore Downer", "○ Awaiting Assignment", "text-error", "Assign Team"],
  ["PS-2026-01488", "URGENT", "3.1 km", "Caprine (Goat) • Rajarhat Main Rd", "● Responder On-Site (Bike 02)", "text-tertiary", "Track"],
  ["PS-2026-01490", "NORMAL", "1.8 km", "Avian (Black Kite) • Salt Lake Sector 1", "○ Triage Review Pending", "text-on-surface-variant", "Review"],
];
const specs = [["Animal Subject:", "Canine (Adult Male, ~18kg)"], ["Specific Spot:", "Shyambazar Metro Gate 3"], ["Assigned Unit:", "Field Unit 04 (Lead: Arjun M.)"], ["Dispatch Vehicle:", "AMB-03 (Trauma Kit Alpha)"], ["Reporter & Target Hospital:", "Amit Pal (+91 98301 xxxxx) ➔ Belgachia State Polyclinic", true]];
const controls = [["call", "Call", "text-primary"], ["navigation", "Nav", "text-secondary"], ["published_with_changes", "Stage", "text-tertiary"], ["photo_camera", "Photos (3)", "text-on-surface-variant"]];
const timeline = [
  ["Citizen Report Received", "09:42", "Geo-verified photo + coordinates logged", "bg-primary"],
  ["Triage Reviewed", "09:47", "Triaged by Triage Desk Officer Suniti", "bg-primary"],
  ["Field Unit 04 Dispatched", "09:51", null, "bg-primary"],
  ["Reached Location", "10:18", null, "bg-secondary"],
  ["Animal Secured (Active Stage)", "10:25", "Temporary splint applied; preparing vehicle load", "bg-error", true],
];

const incoming = [
  ["PS-2026-01495", "6m ago", "Canine", "Puppy Litter (4)", "Neonatal exposure, hypothermia risk", "Baghbazar Circular Rail Platform", "1.2 km", "URGENT", "New", "Review & Assign", "bg-primary text-on-primary hover:bg-on-primary-fixed-variant"],
  ["PS-2026-01494", "14m ago", "Bovine", "Working Bullock", "Traffic collision, heavy front leg laceration", "VIP Rd, Kestopur Bridge Incline", "4.6 km", "EMERGENCY", "Under Review", "Review & Assign", "bg-error text-on-error hover:bg-error/90", true],
  ["PS-2026-01492", "22m ago", "Feline", "Domestic Cat", "Trapped in open municipal storm shaft", "CIT Road, Beleghata Ward 33", "2.9 km", "URGENT", "Assigned", "Dispatch Van", "bg-surface-container-high text-on-surface hover:bg-surface-container-highest"],
  ["PS-2026-01489", "35m ago", "Avian", "Rock Pigeon", "Glass-coated manja wing entrapment in cable", "Ultadanga Crossing Footbridge", "1.5 km", "NORMAL", "Under Review", "Assign Volunteer", "bg-surface-container-high text-on-surface hover:bg-surface-container-highest"],
  ["PS-2026-01486", "50m ago", "Canine", "Indie Dog", "Deep maggot wound right ear, highly lethargic", "Dum Dum Park Ward 12", "5.2 km", "URGENT", "En Route", "Track Field Unit", "bg-surface-container-high text-on-surface hover:bg-surface-container-highest"],
];
const filterKey = { "All (12)": null, "Emergency (3)": "EMERGENCY", "Urgent (6)": "URGENT", "Normal (3)": "NORMAL" };

const ST = { en: "bg-secondary-fixed text-on-secondary-fixed", loc: "bg-tertiary-container text-on-tertiary-container", ok: "bg-primary-container text-primary" };
const teams = [
  ["Arjun Mukherjee", "Lead Para-Vet", "Shyambazar", "En Route", ST.en, "AMB-03", "2m ago", "Radio", "bg-surface-container-high text-on-surface hover:bg-surface-container-highest"],
  ["Rajesh Karmakar", "Restraint Specialist", "Kestopur", "At Location", ST.loc, "Van 01", "4m ago", "Comms", "bg-surface-container-high text-on-surface hover:bg-surface-container-highest"],
  ["Priya Mondal", "Avian Specialist", "Salt Lake Base", "Available", ST.ok, "Bike 02", "12m ago", "Assign", "bg-primary text-on-primary hover:bg-on-primary-fixed-variant"],
  ["Subhashish Roy", "Bovine Operator", "Central Depot", "Available", ST.ok, "Hydraulic 01", "18m ago", "Assign", "bg-primary text-on-primary hover:bg-on-primary-fixed-variant"],
];
const ops = [
  ["RO-2026-00482", "Canine", "Shyambazar", "Animal Secured", "In Progress", ST.en, "34m", true],
  ["RO-2026-00481", "Bovine", "Howrah", "Travel / En Route", "Dispatched", ST.loc, "20m"],
  ["RO-2026-00478", "Feline", "Park Circus", "Vet Transfer", "In Transit", ST.en, "65m"],
  ["RO-2026-00475", "Caprine", "Rajarhat", "Reunited", "Completed", ST.ok, "2h 5m"],
];

const vets = [["Belgachia State Vet Hospital", "1.8 km • Surgery Ready • Dr. Roy", "Belgachia Hospital"], ["Salt Lake State Polyclinic", "3.2 km • 24x7 ICU • 6 Beds Avail", "Salt Lake Polyclinic"], ["Beleghata Municipal Ward", "2.5 km • ABC & Wound Care • Till 20:00", "Beleghata Ward"]];
const shelters = [["PashuSahay Central Shelter", "94 / 120 (78%)", 78, "bg-primary", "26 slots available • 8 medical isolation units"], ["North Suburban Foster Gaushala", "52 / 60 (86%)", 86, "bg-tertiary", "8 slots available • 4 bovine quarantine"], ["Avian Recovery Aviary", "18 / 35 (51%)", 51, "bg-secondary", "17 slots available • 3 manja-care cages"]];
const fleet = [["AMB-03", "Trauma Canine", "Sector 2 • En Route (#PS-01482)", "On Mission", ST.en], ["AMB-01", "Rapid Ambulance", "Central Base • Driver: Tapan Pal", "Ready", ST.ok], ["Van 01", "Heavy Hydraulic", "Kestopur • Driver: Subhashish Roy", "At Location", ST.loc], ["Bike 02", "Rapid Para-Vet", "Salt Lake Base • Kit: Trauma Alpha", "Ready", ST.ok]];

const ledger = [
  ["REP-2026-0941", "RO-00475", "Caprine (Local Goat)", "Rajarhat Main Rd", "Superficial laceration cleansed & dressed; returned to verified guardian", "Closed", ST.ok],
  ["REP-2026-0940", "RO-00470", "Canine (Stray Indie)", "Maniktala Crossing", "Fractured right carpals set in fiberglass cast; admitted to ward 4", "Hospitalized", ST.en],
  ["REP-2026-0938", "RO-00468", "Avian (Black Kite)", "Sector V Tech Zone", "Nylon thread disentangled; electrolytes administered; transferred to aviary", "Sheltered", ST.loc],
];

/* ------------------------------ sections ------------------------------ */
function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-[#0B2D22] z-50 flex flex-col justify-between overflow-y-auto border-r border-[#164436]">
      <div className="flex flex-col">
        <div className="p-space-lg border-b border-[#164436]">
          <div className="flex items-center gap-space-sm">
            <div className="w-8 h-8 rounded-lg bg-primary-fixed-dim/20 flex items-center justify-center border border-[#164436]"><Icon n="pets" c="text-primary-fixed text-[20px]" /></div>
            <div><h1 className="font-title text-title text-on-primary tracking-tight">PashuSahay</h1><p className="font-label text-label text-primary-fixed-dim">Rescue Operations</p></div>
          </div>
          <div className="mt-space-md p-space-xs rounded bg-[#061e16] border border-[#164436]"><p className="font-label-sm text-label-sm text-surface-dim truncate">ABC Animal Welfare Org</p><p className="font-label-sm text-[10px] text-primary-fixed-dim/80">Node #WB-NGO-0412</p></div>
        </div>
        <nav className="px-space-sm py-space-md flex flex-col gap-space-xs">
          {nav.map(([group, items]) => (
            <div key={group} className="flex flex-col gap-space-xs">
              <div className="px-space-sm pt-space-md first:pt-space-xs pb-space-xs font-label-sm text-label-sm text-primary-fixed-dim/60 uppercase tracking-wider">{group}</div>
              {items.map(([icon, label, badge, badgeCls, active]) => (
                <a key={label} href="#" onClick={(e) => e.preventDefault()} aria-current={active ? "page" : undefined} className={`flex items-center justify-between px-space-md py-space-sm rounded-lg transition-colors ${active ? "bg-primary text-on-primary border-l-4 border-primary-fixed shadow-sm" : "text-surface-dim hover:bg-primary/40 hover:text-on-primary"}`}>
                  <div className="flex items-center gap-space-sm"><Icon n={icon} c="text-[18px]" /><span className="font-body-medium text-body-medium">{label}</span></div>
                  {badge && <span className={`px-2 py-0.5 rounded-full font-label-sm text-label-sm ${badgeCls}`}>{badge}</span>}
                </a>
              ))}
            </div>
          ))}
        </nav>
      </div>
      <div className="p-space-md border-t border-[#164436] flex flex-col gap-space-xs">
        <a href="#" onClick={(e) => e.preventDefault()} className="flex items-center gap-space-sm px-space-md py-space-sm rounded-lg text-surface-dim hover:bg-primary/40 hover:text-on-primary transition-colors"><Icon n="help" c="text-[18px]" /><span className="font-body-medium text-body-medium">Help & Support</span></a>
        <a href="#" onClick={(e) => e.preventDefault()} className="flex items-center gap-space-sm px-space-md py-space-sm rounded-lg text-error-container hover:bg-error/20 hover:text-on-error transition-colors"><Icon n="logout" c="text-[18px]" /><span className="font-body-medium text-body-medium">Sign Out</span></a>
      </div>
    </aside>
  );
}

function TopBar() {
  return (
    <header className="fixed top-0 left-64 right-0 h-16 bg-surface-bright border-b border-outline z-40 px-7 flex items-center justify-between shadow-[0_1px_3px_rgba(26,32,44,0.05)]">
      <div className="flex items-center gap-space-lg">
        <div className="flex items-center gap-space-xs font-label text-label text-on-surface-variant"><span className="text-on-surface-variant/80">Rescue Operations</span><span className="text-outline-variant">/</span><span className="font-body-medium text-on-surface">Dashboard</span></div>
        <div className="relative w-80">
          <Icon n="search" c="absolute left-3 top-2.5 text-on-surface-variant text-[18px]" />
          <input className="w-full h-10 pl-9 pr-3 rounded-lg bg-surface border border-outline text-on-surface placeholder:text-on-surface-variant font-body text-body focus:outline-none focus:border-primary focus:ring-0 transition-colors" placeholder="Search cases, animals, locations (Ctrl + K)..." type="text" />
        </div>
      </div>
      <div className="flex items-center gap-space-md">
        <div className="flex items-center gap-1.5 px-space-sm py-1 rounded-full bg-surface-container-low border border-outline font-label text-label text-on-surface"><Icon n="location_on" c="text-[15px] text-tertiary" /><span>Kolkata Metro & North 24 Pgs</span></div>
        <div className="flex items-center gap-1.5 px-space-sm py-1 rounded-full bg-primary-container border border-outline font-label text-label text-primary"><span className="w-2 h-2 rounded-full bg-primary animate-pulse" /><span>Network Live (10s sync)</span></div>
        <button className="relative p-2 rounded-lg text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface transition-colors" aria-label="Notifications"><Icon n="notifications" c="text-[20px]" /><span className="absolute top-1.5 right-1.5 w-4 h-4 rounded-full bg-error text-on-error text-[10px] flex items-center justify-center font-bold">4</span></button>
        <div className="h-6 w-px bg-outline" />
        <div className="flex items-center gap-space-sm pl-space-xs">
          <div className="text-right"><p className="font-label text-label text-on-surface leading-tight font-medium">ABC Animal Welfare Org</p><div className="flex items-center justify-end gap-1"><span className="w-1.5 h-1.5 rounded-full bg-primary" /><span className="font-label-sm text-label-sm text-primary">Status: Org Active</span></div></div>
          <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center"><Icon n="person" c="text-on-primary text-[18px]" /></div>
        </div>
      </div>
    </header>
  );
}

function MapPanel() {
  return (
    <Card className="lg:col-span-7 flex flex-col overflow-hidden">
      <div className="p-space-md flex flex-wrap items-center justify-between gap-space-sm border-b border-surface-container-highest">
        <div className="flex items-center gap-2">
          <span className="font-title text-title text-on-surface font-semibold">Live Rescue Operations</span>
          <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-primary-container text-primary font-label-sm text-label-sm font-semibold"><span className="w-2 h-2 rounded-full bg-primary animate-ping" /><span>7 Active Missions</span></div>
        </div>
        <div className="flex items-center gap-1 bg-surface-container-low p-1 rounded-lg">
          <button className="px-2.5 py-1 text-label font-body-medium rounded bg-surface-bright text-on-surface shadow-xs" type="button">Layers</button>
          <button className="px-2.5 py-1 text-label font-body-medium rounded hover:bg-surface-bright/70 text-on-surface-variant" type="button">Filter (All)</button>
          <button className="px-2.5 py-1 text-label font-body-medium rounded hover:bg-surface-bright/70 text-on-surface-variant" type="button">Current Location</button>
          <button aria-label="Toggle Fullscreen" className="p-1 rounded hover:bg-surface-bright/70 text-on-surface-variant" type="button"><Icon n="fullscreen" c="text-[18px]" /></button>
        </div>
      </div>
      <div className="relative w-full h-[420px] bg-[#E5ECE7] overflow-hidden select-none">
        <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <defs><pattern height="60" id="roadGrid" patternUnits="userSpaceOnUse" width="60"><path d="M 60 0 L 0 0 0 60" fill="none" stroke="#D1DCD5" strokeWidth="1" /></pattern></defs>
          <rect fill="url(#roadGrid)" height="100%" width="100%" />
          <path d="M -10,0 C 80,120 40,240 70,420" fill="none" stroke="#BFD7ED" strokeLinecap="round" strokeWidth="48" />
          <path d="M -10,0 C 80,120 40,240 70,420" fill="none" stroke="#90BFE0" strokeLinecap="round" strokeWidth="36" />
          {["M 120,40 L 380,120 L 580,140 L 720,260", "M 210,0 L 210,420", "M 380,120 L 410,260 L 390,420"].map((d, i) => (
            <g key={d} fill="none"><path d={d} stroke="#FFFFFF" strokeWidth={i ? 8 : 7} /><path d={d} stroke="#CBD5E0" strokeWidth={i ? 6 : 5} /></g>
          ))}
          <path d="M 160,110 L 210,135" fill="none" stroke="#2B6CB0" strokeDasharray="4,4" strokeWidth="3" />
        </svg>
        {mapLabels.map(([pos, t]) => <span key={t} className={`absolute ${pos} font-label-sm text-[11px] font-bold text-on-surface-variant/60 tracking-wider`}>{t}</span>)}
        {mapPins.map(([pos, cls, text, icon]) => (
          <div key={text} className={`absolute ${pos} transform -translate-x-1/2 -translate-y-1/2 cursor-pointer`}>
            <div className={`flex items-center gap-1.5 font-label-sm ${cls}`}>{icon}<span>{text}</span></div>
          </div>
        ))}
        <div className="absolute bottom-3 left-3 bg-surface-bright/90 backdrop-blur-xs px-2.5 py-1 rounded text-on-surface-variant font-label-sm text-[10px] font-semibold shadow-xs">N ↑ 22.5726° N, 88.3639° E</div>
      </div>
      <div className="px-space-md py-2.5 bg-surface-container-low flex flex-wrap items-center justify-between text-label font-label text-on-surface-variant border-t border-surface-container-highest">
        <div className="flex flex-wrap items-center gap-4">
          {legend.map(([k, c, t]) => (
            <div key={t} className="flex items-center gap-1.5">{k === "dot" ? <span className={`w-2.5 h-2.5 ${c}`} /> : <Icon n={k} c={`text-[14px] ${c}`} />}<span>{t}</span></div>
          ))}
        </div>
        <div className="font-label-sm text-[11px] font-medium">GPS Telemetry Refresh: <span className="text-primary font-bold">15s</span></div>
      </div>
    </Card>
  );
}

function PriorityPanel() {
  return (
    <Card className="lg:col-span-5 flex flex-col divide-y divide-surface-container-highest">
      <div className="p-space-md flex items-center justify-between">
        <div className="flex items-center gap-2"><h2 className="font-title text-title text-on-surface font-semibold">Priority Cases</h2><span className="px-2 py-0.5 rounded-full bg-error text-on-error font-label-sm text-label-sm font-semibold">4 Urgent</span></div>
        <span className="font-label text-label text-on-surface-variant">Action Required</span>
      </div>
      <div className="divide-y divide-surface-container-highest">
        {priority.map(([id, pri, dist, desc, status, statusCls, btn, sel]) => (
          <div key={id} className={`p-3 flex items-center justify-between transition-colors ${sel ? "bg-primary-container/40 hover:bg-primary-container/60" : "hover:bg-surface-container-low"}`}>
            <div className="min-w-0 space-y-0.5">
              <div className="flex items-center gap-2"><span className={`font-label text-label font-bold ${sel ? "text-primary" : "text-on-surface"}`}>{id}</span><span className={`px-1.5 rounded font-label-sm text-[10px] font-bold ${PRI[pri]}`}>{pri}</span><span className="font-label-sm text-[11px] text-on-surface-variant">{dist}</span></div>
              <p className="font-body-medium text-body-medium text-on-surface truncate">{desc}</p>
              <p className={`font-label-sm text-label-sm font-medium ${statusCls}`}>{status}</p>
            </div>
            <button type="button" className={`shrink-0 px-2.5 py-1 rounded font-label-sm text-label-sm ${sel ? "bg-primary text-on-primary font-medium hover:bg-on-primary-fixed-variant" : "bg-surface-container-high text-on-surface hover:bg-surface-container-highest"} transition-colors`}>{btn}</button>
          </div>
        ))}
      </div>
      <div className="p-space-md bg-surface-container-low space-y-space-md">
        <div>
          <div className="flex items-center gap-2"><span className="font-title-sm text-title-sm font-bold text-on-surface">Operation RO-2026-00482</span><span className="px-2 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm text-label-sm font-bold">Rescue In Progress</span></div>
          <p className="font-label text-label text-on-surface-variant">Linked Case ID: #PS-2026-01482</p>
        </div>
        <div className="grid grid-cols-2 gap-2 text-label font-label bg-surface-bright p-3 rounded-lg shadow-xs">
          {specs.map(([k, v, wide]) => <div key={k} className={wide ? "col-span-2" : ""}><span className="text-on-surface-variant block font-normal">{k}</span><span className="text-on-surface font-medium block">{v}</span></div>)}
        </div>
        <div className="grid grid-cols-4 gap-1.5">
          {controls.map(([ic, l, c]) => <button key={l} type="button" className="py-1.5 px-2 rounded bg-surface-bright hover:bg-surface-container-high text-on-surface font-label-sm text-[11px] font-medium flex items-center justify-center gap-1 shadow-xs"><Icon n={ic} c={`text-[15px] ${c}`} /><span>{l}</span></button>)}
        </div>
        <div className="space-y-2 pt-1">
          <span className="font-label text-label font-bold text-on-surface uppercase tracking-wider block">Operational Timeline</span>
          <div className="relative pl-5 space-y-3.5 before:content-[''] before:absolute before:left-2 before:top-1.5 before:bottom-1.5 before:w-0.5 before:bg-outline">
            {timeline.map(([t, time, sub, dot, hot]) => (
              <div key={t} className="relative text-label font-label">
                {hot && <span className="absolute -left-5 top-1 w-2.5 h-2.5 rounded-full bg-error animate-ping" />}
                <span className={`absolute -left-5 top-1 w-2.5 h-2.5 rounded-full ${dot} ${hot ? "" : "ring-2 ring-surface-container-low"}`} />
                <div className="flex items-center justify-between"><strong className={`font-body-medium ${hot ? "text-error" : "text-on-surface"}`}>{t}</strong><span className={`font-label-sm text-label-sm ${hot ? "text-error font-bold" : "text-on-surface-variant"}`}>{time}</span></div>
                {sub && <p className="text-on-surface-variant font-label-sm text-label-sm">{sub}</p>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </Card>
  );
}

function IncomingTable() {
  const [tab, setTab] = useState("All (12)");
  const rows = incoming.filter((r) => !filterKey[tab] || r[7] === filterKey[tab]);
  const td = "py-3 px-4";
  return (
    <Card className="overflow-hidden">
      <div className="p-space-md border-b border-surface-container-highest flex flex-wrap items-center justify-between gap-space-sm">
        <div className="flex items-center gap-3"><h2 className="font-title text-title text-on-surface font-semibold">Incoming Rescue Requests</h2><span className="px-2.5 py-0.5 rounded-full bg-tertiary-container text-on-tertiary-container font-label-sm text-label-sm font-bold">12 Unassigned</span></div>
        <div className="flex items-center gap-space-sm"><Tabs items={Object.keys(filterKey)} active={tab} onPick={setTab} /><button className="text-primary font-body-medium text-body-medium hover:underline" type="button">View All Incoming →</button></div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <Th list={["Case ID", "Reported", "Animal / Species", "Condition / Pathology", "Location", "Dist.", "Priority", "Status", "Action"]} />
          <tbody className="divide-y divide-surface-container-highest font-body text-body">
            {rows.map(([id, ago, sp, sub, cond, loc, dist, pri, status, btn, btnCls, red]) => (
              <tr key={id} className="hover:bg-surface-container-low transition-colors">
                <td className={`${td} font-body-medium text-body-medium text-on-surface font-semibold`}>{id}</td>
                <td className={`${td} text-on-surface-variant font-label text-label`}>{ago}</td>
                <td className={td}><span className="font-body-medium text-body-medium text-on-surface">{sp}</span><span className="block text-on-surface-variant font-label-sm text-label-sm">{sub}</span></td>
                <td className={`${td} ${red ? "text-error font-medium" : "text-on-surface"}`}>{cond}</td>
                <td className={`${td} text-on-surface`}>{loc}</td>
                <td className={`${td} text-on-surface-variant font-label text-label`}>{dist}</td>
                <td className={td}><span className={`px-2 py-0.5 rounded font-label-sm text-label-sm font-bold ${PRI[pri]}`}>{pri}</span></td>
                <td className={td}><span className={`px-2 py-0.5 rounded font-label-sm text-label-sm ${status === "Assigned" || status === "En Route" ? ST.en : "bg-surface-container-high text-on-surface"}`}>{status}</span></td>
                <td className={`${td} text-right`}><button type="button" className={`px-3 py-1 rounded font-body-medium text-body-medium transition-colors ${btnCls}`}>{btn}</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}

function Logistics() {
  const td = "py-2.5 px-3";
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-space-lg">
      <Card className="overflow-hidden flex flex-col">
        <CardHead title="Field Team Status" badge="5 of 8 On Duty" badgeCls="bg-primary-container text-primary" right="Live Dispatch" />
        <div className="overflow-x-auto flex-1"><table className="w-full text-left border-collapse">
          <Th p="py-2.5 px-3" list={["Lead Responder", "Area", "Status", "Vehicle", "Updated", "Comms"]} />
          <tbody className="divide-y divide-surface-container-highest font-body text-body">
            {teams.map(([n, role, area, st, stCls, veh, upd, btn, btnCls]) => (
              <tr key={n}>
                <td className={td}><span className="font-body-medium text-body-medium text-on-surface">{n}</span><span className="block text-on-surface-variant font-label-sm text-label-sm">{role}</span></td>
                <td className={`${td} text-on-surface`}>{area}</td>
                <td className={td}><span className={`px-2 py-0.5 rounded font-label-sm text-[11px] font-bold ${stCls}`}>{st}</span></td>
                <td className={`${td} text-on-surface-variant font-label text-label`}>{veh}</td>
                <td className={`${td} text-on-surface-variant font-label text-label`}>{upd}</td>
                <td className={`${td} text-right`}><button type="button" className={`px-2.5 py-1 rounded font-label-sm text-label-sm ${btnCls}`}>{btn}</button></td>
              </tr>
            ))}
          </tbody>
        </table></div>
      </Card>
      <Card className="overflow-hidden flex flex-col">
        <CardHead title="Active Rescue Operations" badge="7 In Progress" badgeCls="bg-secondary-fixed text-on-secondary-fixed" right="Live Stage Tracking" />
        <div className="overflow-x-auto flex-1"><table className="w-full text-left border-collapse">
          <Th p="py-2.5 px-3" list={["Operation", "Species", "Location", "Stage", "Status", "Elapsed"]} />
          <tbody className="divide-y divide-surface-container-highest font-body text-body">
            {ops.map(([id, sp, loc, stage, st, stCls, el, hot]) => (
              <tr key={id}>
                <td className={`${td} font-body-medium text-body-medium font-semibold ${hot ? "text-primary" : "text-on-surface"}`}>{id}</td>
                <td className={`${td} text-on-surface`}>{sp}</td><td className={`${td} text-on-surface`}>{loc}</td>
                <td className={`${td} text-on-surface font-medium`}>{stage}</td>
                <td className={td}><span className={`px-2 py-0.5 rounded font-label-sm text-[11px] font-bold ${stCls}`}>{st}</span></td>
                <td className={`${td} text-right text-on-surface-variant font-label text-label`}>{el}</td>
              </tr>
            ))}
          </tbody>
        </table></div>
      </Card>
    </div>
  );
}

function Services() {
  const Head = ({ icon, iconCls, title, right, rightCls }) => (
    <div className="flex items-center justify-between pb-space-sm border-b border-surface-container-highest">
      <div className="flex items-center gap-2"><Icon n={icon} c={`${iconCls} text-[20px]`} /><h3 className="font-title-sm text-title-sm text-on-surface font-semibold">{title}</h3></div>
      <span className={`font-label-sm text-label-sm font-bold ${rightCls}`}>{right}</span>
    </div>
  );
  const Foot = ({ children }) => <div className="pt-2 text-right"><button className="text-primary font-label-sm text-label-sm font-semibold hover:underline" type="button">{children}</button></div>;
  const box = "p-space-md flex flex-col justify-between space-y-space-md";
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-space-lg">
      <Card className={box}><div>
        <Head icon="medical_services" iconCls="text-primary" title="Veterinary Support" right="3 Facilities Active" rightCls="text-primary" />
        <div className="divide-y divide-surface-container-highest">
          {vets.map(([n, sub, aria]) => (
            <div key={n} className="py-2.5 flex items-center justify-between">
              <div className="min-w-0"><h4 className="font-body-medium text-body-medium text-on-surface truncate">{n}</h4><p className="font-label-sm text-label-sm text-on-surface-variant">{sub}</p></div>
              <div className="flex items-center gap-1 shrink-0"><button aria-label={`Call ${aria}`} className="p-1 rounded hover:bg-surface-container-low text-primary" type="button"><Icon n="call" c="text-[18px]" /></button><button className="px-2 py-0.5 rounded bg-surface-container-high text-on-surface font-label-sm text-label-sm hover:bg-surface-container-highest" type="button">Refer</button></div>
            </div>
          ))}
        </div></div><Foot>Hospital Directory & Shifts →</Foot></Card>

      <Card className={box}><div>
        <Head icon="roofing" iconCls="text-tertiary" title="Shelter & Foster Hubs" right="Total Cap: 215" rightCls="text-on-surface-variant" />
        <div className="divide-y divide-surface-container-highest">
          {shelters.map(([n, cap, pct, bar, sub]) => (
            <div key={n} className="py-2.5 space-y-1.5">
              <div className="flex justify-between items-center text-label font-label"><span className="font-medium text-on-surface">{n}</span><span className="text-on-surface-variant font-bold">{cap}</span></div>
              <div className="w-full bg-surface-container-high h-2 rounded-full overflow-hidden"><div className={`${bar} h-full rounded-full`} style={{ width: `${pct}%` }} /></div>
              <span className="font-label-sm text-[11px] text-on-surface-variant block">{sub}</span>
            </div>
          ))}
        </div></div><Foot>Shelter Intakes & Quarantine →</Foot></Card>

      <Card className={box}><div>
        <Head icon="local_shipping" iconCls="text-secondary" title="Transport Fleet Status" right="4 Active Units" rightCls="text-secondary" />
        <div className="divide-y divide-surface-container-highest">
          {fleet.map(([id, type, sub, st, stCls]) => (
            <div key={id} className="py-2 flex items-center justify-between">
              <div className="min-w-0"><div className="flex items-center gap-1.5"><h4 className="font-body-medium text-body-medium text-on-surface">{id}</h4><span className="text-on-surface-variant font-label-sm text-[10px]">{type}</span></div><p className="font-label-sm text-label-sm text-on-surface-variant">{sub}</p></div>
              <span className={`px-2 py-0.5 rounded font-label-sm text-[10px] font-bold ${stCls}`}>{st}</span>
            </div>
          ))}
        </div></div><Foot>Fleet Fuel & Telematics →</Foot></Card>
    </div>
  );
}

function Ledger() {
  const [tab, setTab] = useState("Today (18)");
  const td = "py-3 px-4";
  return (
    <Card className="overflow-hidden">
      <div className="p-space-md border-b border-surface-container-highest flex flex-wrap items-center justify-between gap-space-sm">
        <div className="flex items-center gap-3"><h2 className="font-title text-title text-on-surface font-semibold">Finalized Rescue Ledger & Reports</h2><span className="font-label-sm text-label-sm text-on-surface-variant">Official NGO Action Records</span></div>
        <Tabs items={["Today (18)", "7 Days (114)", "30 Days (482)"]} active={tab} onPick={setTab} />
      </div>
      <div className="overflow-x-auto"><table className="w-full text-left border-collapse">
        <Th list={["Report ID", "Operation ID", "Species", "Location", "Clinical Outcome & Resolution", "Disposition", "Action"]} />
        <tbody className="divide-y divide-surface-container-highest font-body text-body">
          {ledger.map(([id, op, sp, loc, out, disp, dispCls]) => (
            <tr key={id} className="hover:bg-surface-container-low transition-colors">
              <td className={`${td} font-body-medium text-body-medium text-on-surface`}>{id}</td>
              <td className={`${td} font-body-medium text-body-medium text-primary`}>{op}</td>
              <td className={`${td} text-on-surface`}>{sp}</td><td className={`${td} text-on-surface`}>{loc}</td><td className={`${td} text-on-surface`}>{out}</td>
              <td className={td}><span className={`px-2 py-0.5 rounded font-label-sm text-label-sm font-bold ${dispCls}`}>{disp}</span></td>
              <td className={td}><button type="button" className="px-2.5 py-1 rounded bg-surface-container-high text-on-surface hover:bg-surface-container-highest font-label-sm text-label-sm flex items-center gap-1 ml-auto"><Icon n="picture_as_pdf" c="text-[14px]" /><span>Download PDF</span></button></td>
            </tr>
          ))}
        </tbody>
      </table></div>
    </Card>
  );
}

/* -------------------------------- page -------------------------------- */
function RescueOperationsDashboard() {
  // Loads the fonts and Material Symbols used by this view.
  useEffect(() => {
    const add = (href) => { if (!document.querySelector(`link[href="${href}"]`)) { const l = document.createElement("link"); l.rel = "stylesheet"; l.href = href; document.head.appendChild(l); } };
    add("https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;700&family=Plus+Jakarta+Sans:wght@400;500;700&display=swap");
    add("https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap");
  }, []);

  return (
    <div className="engions-desktop bg-surface font-body text-on-surface antialiased min-h-screen">
      <Sidebar />
      <div className="pl-64">
        <TopBar />
        <main className="w-full pt-16 bg-surface px-space-lg py-space-lg min-h-screen">
          <div className="flex flex-col w-full gap-space-lg">
            <aside aria-label="Connectivity warning" className="w-full bg-tertiary-container text-on-tertiary-container px-space-md py-2.5 rounded-lg flex items-center justify-between text-body shadow-sm">
              <div className="flex items-center gap-2.5 min-w-0"><Icon n="warning" c="text-tertiary text-[20px] shrink-0" /><p className="font-body text-body truncate"><strong className="font-body-medium">Limited field connectivity detected in Sector 4 (Rajarhat corridor)</strong> — 2 field units operating offline; updates queued and auto-syncing.</p></div>
              <div className="flex items-center gap-space-sm shrink-0 font-label-sm text-label-sm">
                <button className="px-2.5 py-1 rounded bg-surface-bright text-tertiary font-body-medium hover:bg-tertiary/10 transition-colors" type="button">Retry Sync</button>
                <span className="text-outline">|</span>
                <button className="px-2.5 py-1 rounded bg-surface-bright text-on-surface-variant font-body-medium hover:bg-surface-container-high transition-colors" type="button">View Cached Operations (14)</button>
              </div>
            </aside>

            <section className="flex flex-col md:flex-row md:items-center justify-between gap-space-md">
              <div className="space-y-1">
                <div className="flex items-center gap-3"><h1 className="font-headline text-headline text-on-surface tracking-tight">Rescue Operations Dashboard</h1><span className="px-2 py-0.5 rounded-full bg-primary-container text-primary font-label-sm text-label-sm font-semibold">Live Feed</span></div>
                <p className="font-body text-body text-on-surface-variant">Monitor incoming reports, coordinate field teams and manage active animal rescue operations.</p>
                <div className="flex flex-wrap items-center gap-x-2 text-on-surface-variant font-label text-label pt-1"><span>Last updated: 2 minutes ago</span><span>•</span><span>Location: Kolkata, West Bengal</span><span>•</span><span>Municipal Ward 1–28 Grid</span><span>•</span><span className="font-medium text-primary">Node #WB-NGO-0412</span></div>
              </div>
              <div className="flex items-center gap-space-sm shrink-0">
                <button className="px-4 py-2.5 rounded-lg bg-surface-bright text-on-surface font-body-medium text-body-medium hover:bg-surface-container-low transition-colors shadow-sm" type="button">View All Cases</button>
                <button className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-primary text-on-primary font-body-medium text-body-medium hover:bg-on-primary-fixed-variant transition-colors shadow-sm" type="button"><Icon n="add_circle" c="text-[18px]" /><span>New Rescue Operation</span></button>
              </div>
            </section>

            <Card>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 divide-y lg:divide-y-0 lg:divide-x divide-surface-container-highest">
                {metrics.map(([l, v, b, bc, sub]) => (
                  <div key={l} className="p-space-md flex flex-col justify-between">
                    <span className="font-label text-label text-on-surface-variant uppercase tracking-wider">{l}</span>
                    <div className="mt-2 flex items-baseline gap-2"><span className="font-display text-display text-on-surface font-bold">{v}</span><span className={`px-1.5 py-0.5 rounded font-label-sm text-label-sm ${bc}`}>{b}</span></div>
                    <span className="font-label-sm text-label-sm text-on-surface-variant mt-1">{sub}</span>
                  </div>
                ))}
              </div>
            </Card>

            <section className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg"><MapPanel /><PriorityPanel /></section>
            <IncomingTable />
            <Logistics />
            <Services />
            <Ledger />

            <footer className="w-full bg-[#061e16] text-[#A0D1BB] px-space-md py-3 rounded-lg flex flex-col md:flex-row items-center justify-between gap-2 text-label-sm font-label-sm border border-[#164436]">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-surface-dim"><span className="font-bold text-on-primary">ABC Animal Welfare Organization</span><span>•</span><span>Registered SPCA Partner</span><span>•</span><span>Reg: WB/2016/00412</span><span>•</span><span>Jurisdiction: Kolkata Municipal Corporation (Wards 1–50)</span></div>
              <div className="flex items-center gap-4 shrink-0 text-primary-fixed"><span className="flex items-center gap-1"><Icon n="podcasts" c="text-[14px]" /><span>Field VHF: 156.800 MHz</span></span><span>•</span><span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-primary-fixed animate-pulse" /><span>1962 Telemetry Gateway Active</span></span></div>
            </footer>
          </div>
        </main>
      </div>
    </div>
  );
}

return RescueOperationsDashboard;
})();

/* ============================= MOBILE VIEW ============================= */
const MobileEngions = (() => {
const CSS = `.pb-safe{padding-bottom:env(safe-area-inset-bottom,0px)}.pt-safe{padding-top:env(safe-area-inset-top,0px)}.no-scrollbar::-webkit-scrollbar,::-webkit-scrollbar{display:none}body{margin:0;overscroll-behavior:none}`;
const U = "https://lh3.googleusercontent.com/aida-public/";
const IMG = {
  cam: U + "AB6AXuD3MrPNiM-tTRaIrlvsC-M-z7Zic_e7BZqcVkB6MGn_ZfQZgtbflKDdhUsnv9ZNoWsh6A-88eHFjKjZsexNAr8DCSZ6fttka3LWMKOf_6jyzNn7hab3DjN1ISIH0gyhBfwpDfvA2gXLCfuB0O5QNnQxF-FTq4FaxFpCNSOtYs90Cghi3vpLfEi4gRcRY7rOzPmr8xgeHywPZpASJ6i0xKHPWVmjxC9R-PsFhw4dhsF4-8hjZnn3QjnW",
  hero: U + "AB6AXuBWLKepOE3lCfDzaYiywwEaw3gCPBrZw7HsrxT9lVPfhuaIhMDNo1zEfUPDOLgMe9kYMpmQx26p8uGJisUpffUIVLeHxWYQs85Auk9uDwxGSHbOSNnBKB_zoB0OOUZ-cpzqyoiJx03sUwVXcMy3KNTcO9bjfbZZZLrVnGTgR0KanxS3w2zH34V4u7ggURfa7OOM7Lkgi6KiCNkxstIwKEqielDepowAcqXg61s1I7ORTwdn4qQjyCwO",
  c1: U + "AB6AXuCD68Ea7WoRnGeHU13dezAZTNIR6qP-FrC7_QS8Kw1wKqUtvQJKE0vqNChXUuUUmC9Eis7h7MKl5nE5lpuCfeNZ6N2ruJdOVK5Jb-TNw488Z5-ViNF6mV82DyyOj_wfWeG2L4CzAKpzH2Z7nxLJWE0YjDBdc2-RPnZsNIuUYczG0CgdNZH37JePobMJsmlSwIVRTb1ILfMe1UvsH-3Ou-L1xxENGIQbjXDtK9Zh-lcoko9G4_hY6LLP",
  c2: U + "AB6AXuAaKZR_louwAx0qm7wJzv_7PPa8ndgYo_MZihaL2ZtkGBcbVFjTfguKg_3Y2y1XCjBYzmY_GTZ_UTYwdKzD10ftcTTg2PkF20PkSuWoCEN_XjXIx9H06l-69_VNIzI48vLw-z-VRhzXpVYyQpganremNLe-0TXGAatwIMDkLwHJCXga7nZj6OCvOQQ3ozk5R8SFX1E7xHVRiEFf6DY8tVvG1nI3sII91dKSBzSL_GYiDcOSPh4_L0YX",
  c3: U + "AB6AXuCNt2KzwWHZWBOLeMDIxZaj2XXjIjK2PWcWrddefxigJZnPplUXHboo7VNFiaza6TZAUUOV2yClnBcF8WtbM2GrTMPKDzw2Q0DsJ9FQLXtOBJ5KU2U23m8UdHAmmzsNt8cQV3ABpO4r-basrTdpAXXEqje3KZNqKwNetJcUZBdGc7vkPk_QBys05byPnWJWuwKfqwgdEH35LUDynNlyWPbyo7D1MugHvrYDk3SdyOUuGMonJWePU_J4",
  c4: U + "AB6AXuApwsdLKu2TT4UQTm5dvekAphpvVnVF1zyxhbIILoAs8ByKZ8BT5Ow1YYRmC4aAAWRjKzl-ULvWiMu0ZZ0TMPZklnoNrhJLzmIfN4Fty_Kw8ixLm4AOL-DulUCi5ILBmNe2tfW6w3pVjrde8C9x69_LFi4wI4Ul6AnjtAuI_1M5HiJy9aBqN-Yc4u-6AuCURzt3Zz5NkN5nBP4RLu-ULVwPs2Llkr3cLDImIB7OBAK_kxx4U948C3f_",
  det: U + "AB6AXuCV6cuqVQbGwMy_8UQce38F3kdxZKUBo6RI4DVjsh2CUMy4BRmn1ia-UymF7Z3CM7lY5elSDNN-ndvOZj_UjTnsfYVepd1Wmw_3-0HnjcxbVxliVRByz9EIgqQygteUBfN6NNNFNDD5qtTffrOI6p8RQ4a6axGPy3k6fubZvgNkZX24AB7WoqCdan85Q1ki03MpbeQ5jtzlNut6KYJMaATpynUEBUsxFw7Sv5RFEUZsoiKwLjAiCtvy",
};

/* ------------------------------ helpers ------------------------------ */
const Icon = ({ n, c = "" }) => <span className={`material-symbols-outlined ${c}`}>{n}</span>;
const FIX = "fixed left-1/2 -translate-x-1/2 w-full max-w-[430px]";
const Card = ({ className = "", children }) => <section className={`bg-surface-bright rounded-lg shadow-sm ${className}`}>{children}</section>;
const Badge = ({ c, children }) => <span className={`font-label-sm text-label-sm px-2 py-0.5 rounded ${c}`}>{children}</span>;

/* -------------------------------- data -------------------------------- */
const tabs = [["home", "Home", "shield"], ["cases", "Cases", "emergency"], ["map", "Map", "map"], ["teams", "Teams", "group"], ["more", "More", "apps"]];

const quick = [
  ["New Intake", "add_circle", "bg-primary text-on-primary hover:bg-on-primary-container", "bg-white/10 group-hover:bg-white/20", ""],
  ["SOS Dispatch", "e911_emergency", "bg-error text-on-error hover:opacity-95", "bg-white/15 animate-pulse", ""],
  ["Ambulance", "airport_shuttle", "bg-secondary-container text-on-secondary-container hover:bg-secondary-fixed", "bg-secondary/15", "text-secondary"],
  ["Tele-Triage", "medical_services", "bg-surface-bright text-on-surface hover:bg-surface-dim", "bg-tertiary-fixed", "text-tertiary"],
];
const census = [
  ["Incoming", "12", "+3", "bg-surface", "text-on-surface-variant", "text-on-surface", "text-primary font-bold"],
  ["Critical SOS", "04", null, "bg-error-container", "text-on-error-container font-semibold", "text-error", ""],
  ["Active Run", "07", "field", "bg-secondary-container", "text-secondary font-semibold", "text-on-secondary-container", "text-secondary font-medium"],
  ["Squads", "5", "/8", "bg-surface", "text-on-surface-variant", "text-primary", "text-on-surface-variant"],
];
const infra = [["local_shipping", "text-secondary", "3 Ready", "Vehicles"], ["local_hospital", "text-tertiary", "4 Queued", "Vet Ref"], ["pets", "text-primary", "18 Beds", "Shelter Open"]];
const roster = [
  ["SS", "bg-primary-container text-on-primary-container", "Dr. Suniti Sen", "On Duty", "bg-primary text-on-primary", "Chief Surgeon • Trauma OT Polyclinic", "call", "text-primary"],
  ["AM", "bg-secondary-container text-on-secondary-container", "Arjun Mukherjee", "En Route", "bg-secondary-container text-on-secondary-container", "Lead Para-Vet • Unit 04 (Canine Spec)", "chat", "text-secondary"],
  ["RB", "bg-tertiary-fixed text-on-tertiary-fixed", "Rohan Banerjee", "Shelter Ward", "bg-surface-dim text-on-surface-variant", "Critical Inpatient Triage (18 Beds Open)", "call", "text-on-surface"],
];

const chips = [
  ["all", "All", "12", "bg-surface-bright/20 text-on-primary"],
  ["critical", "Critical", "4", "bg-error-container text-on-error-container font-semibold", "bg-error"],
  ["high", "High", "3", "bg-surface-dim text-on-surface-variant", "bg-tertiary"],
  ["medium", "Medium", "3", "bg-surface-dim text-on-surface-variant"],
  ["unassigned", "Unassigned", "5", "bg-error text-on-error", null, "warning"],
  ["assigned", "Assigned", "7", "bg-primary-container text-on-primary-container"],
  ["vet", "Under Vet Care", "4", "bg-secondary-container text-secondary"],
];

const cases = [
  { id: "01482", dossier: true, tags: ["critical", "assigned"], bar: "bg-error", src: ["bolt", "Citizen Direct SOS", "text-error"], time: "11:42 AM (6m ago)",
    badges: [["CRITICAL", "bg-error text-on-error font-bold uppercase tracking-wider"], ["Assigned / En Route", "bg-secondary-container text-secondary font-semibold"]],
    icon: ["pets", "text-primary"], animal: "Canine", sub: "(Indie Dog, ~18kg)", img: IMG.c1,
    box: ["medical_services", "text-error", "bg-error-container text-on-error-container", "Trauma:", "Compound tibia-fibula fracture, pulsatile arterial hemorrhage. Vehicular collision on transit corridor.", ""],
    geo: [["pin_drop", "text-primary", "Shyambazar 5-Point Crossing, Ward 12", "text-on-surface font-medium", "0.8 km away", "text-primary font-bold bg-primary-container px-1.5 py-0.5 rounded"], ["airport_shuttle", "text-secondary", "Field Unit 04 (Arjun M.) • AMB-02", "", "ETA 4 min", "text-secondary font-semibold"]],
    acts: [["View Dossier", "visibility", "flex-1 py-2 bg-primary text-on-primary font-bold hover:bg-on-primary-container", true], ["Call Unit", "call", "px-3 py-2 bg-secondary-container text-secondary font-semibold hover:bg-secondary hover:text-on-secondary"], ["", "navigation", "w-9 h-9 bg-surface-dim text-on-surface-variant hover:bg-surface-container-highest"]] },
  { id: "01479", tags: ["critical", "assigned"], bar: "bg-error", src: ["local_police", "Traffic Police Dispatch", "text-secondary"], time: "11:15 AM (33m ago)",
    badges: [["EMERGENCY", "bg-error text-on-error font-bold uppercase tracking-wider"], ["At Location / Securing", "bg-primary-container text-on-primary-container font-semibold"]],
    icon: ["cruelty_free", "text-tertiary"], animal: "Bovine", sub: "(Indigenous Cow, ~380kg)", img: IMG.c2,
    box: ["error_med", "text-tertiary", "bg-surface-dim text-on-surface", "Condition:", "Downer cow presentation, suspected pelvic impact trauma, severe heat dehydration. Recumbent blocking left carriageway.", "text-on-surface-variant"],
    geo: [["pin_drop", "text-primary", "Kestopur Bridge Incline, VIP Road", "text-on-surface font-medium", "2.4 km away", "text-on-surface-variant bg-surface-dim px-1.5 py-0.5 rounded"], ["rv_hookup", "text-primary", "Heavy Bovine Squad (Hydraulic Van 01)", "", "On Scene", "text-primary font-semibold"]],
    acts: [["View Dossier", "visibility", "flex-1 py-2 bg-surface-dim text-on-surface font-bold hover:bg-surface-container-highest"], ["Update Status", "assignment_turned_in", "flex-1 py-2 bg-primary text-on-primary font-bold hover:bg-on-primary-container"]] },
  { id: "01495", tags: ["high", "unassigned"], ring: true, bar: "bg-tertiary", src: ["volunteer_activism", "Feeder Network Call", "text-tertiary"], time: "11:38 AM (10m ago)",
    badges: [["HIGH PRIORITY", "bg-tertiary text-on-tertiary font-bold uppercase tracking-wider"], ["Unassigned • Action Needed", "bg-error-container text-error font-bold animate-pulse"]],
    icon: ["pest_control_rodent", "text-primary"], animal: "Canine Litter", sub: "(4 Pups, ~10 days old)", img: IMG.c3,
    box: ["flood", "text-error", "bg-surface-dim text-on-surface", "Urgent Alert:", "Open stormwater drain breach with rising water runoff. Severe neonate hypothermia risk, mother dog untraceable.", "text-on-surface-variant"],
    geo: [["pin_drop", "text-primary", "Baghbazar Circular Rail Platform, North Track", "text-on-surface font-medium", "1.2 km away", "text-primary font-bold bg-primary-container px-1.5 py-0.5 rounded"], ["person_off", "", "No Squad Assigned Yet", "", "Immediate Dispatch", "", "text-error font-semibold"]],
    acts: [["Assign Team Now", "person_add", "flex-1 py-2.5 bg-primary text-on-primary font-bold shadow-sm hover:bg-on-primary-container"], ["Dossier", "", "px-3 py-2.5 bg-surface-dim text-on-surface font-medium hover:bg-surface-container-highest"]] },
  { id: "01488", tags: ["medium", "vet"], bar: "bg-secondary", src: ["location_city", "Municipal Ward Call", "text-on-surface-variant"], time: "10:50 AM",
    badges: [["MEDIUM", "bg-secondary-container text-secondary font-bold uppercase tracking-wider"], ["Veterinary Transfer", "bg-surface-dim text-on-surface-variant font-semibold"]],
    icon: ["egg_alt", "text-primary"], animal: "Caprine", sub: "(Bengal Goat, Female)", img: IMG.c4,
    plain: ["Status:", "Deep canine bite laceration on cervical region; hemostasis achieved on-site. Transferred for surgical debridement and rabies titration."],
    geo: [["pin_drop", "text-primary", "Rajarhat Main Road • Transit Corridor", "text-on-surface", "3.1 km away", "text-on-surface-variant"], ["two_wheeler", "", "Bike Squad 02 → Belgachia State Clinic", "", "Transit 12m", "text-on-surface-variant", "text-secondary font-medium"]],
    acts: [["View Dossier", "", "flex-1 py-2 bg-surface-dim text-on-surface font-semibold hover:bg-surface-container-highest"], ["Transfer Slip", "receipt_long", "flex-1 py-2 bg-secondary-container text-secondary font-semibold hover:bg-secondary hover:text-on-secondary"]] },
  { id: "01465", tags: ["medium"], routine: true, bar: "bg-outline", src: [null, "Volunteer Rescue", "text-on-surface-variant"], time: "09:12 AM",
    badges: [["ROUTINE", "bg-surface-dim text-on-surface-variant font-bold uppercase tracking-wider"], ["Treated & Monitored", "bg-primary-container text-on-primary-container font-semibold"]],
    icon: ["raven", "text-primary"], animal: "Avian", sub: "(Black Kite Raptor)",
    plain: [null, "Glass-coated manja kite thread entrapment on right wing. Feathers carefully disentangled, antiseptic applied, test flight successful in aviary."] },
];

const stages = [
  ["01. Citizen Report Received", "11:42 AM", "Geo-tagged photographic evidence logged by bystander"],
  ["02. Incident Triaged & Verified", "11:45 AM", "Validated by Central Coordinator Dr. S. Roy"],
  ["03. Priority Assigned: Critical", "11:46 AM", "Code Red Protocol: Immediate dispatch authorized", "text-error font-medium"],
  ["04. Field Team Assigned", "11:48 AM", "Unit 04 acknowledged and locked route"],
  ["05. Team En Route", "11:50 AM", "Navigated via Central Ave at 42 km/h avg"],
  ["06. On-Site Stabilization", "ACTIVE NOW", "Hemorrhage control, bilateral limb splint, and initial IV fluids in progress."],
  ["07. Animal Secured in Ambulance", "Queued", "Hydraulic stretcher transfer into AMB-02"],
  ["08. Transit to Veterinary Hospital", "Queued", "Direct routing to WBUAFS Belgachia Minor OT 1"],
  ["09. Shelter Admission & Handover", "Queued", "Post-op intake to PashuSahay Isolation Bay 04"],
  ["10. Post-Op Recovery & Case Closed", "Pending", "Vaccination, sterilization recovery, street re-integration"],
];
const deploy = [
  ["medical_services", "bg-primary text-on-primary", "Field Unit 04", "Arjun Mukherjee (Para-Vet) • Tapan Ghosh", ["call", "bg-primary text-on-primary"]],
  ["ambulance", "bg-secondary-container text-secondary", "Ambulance 02 (AMB-02)", "Trauma Splint Kit • Hoist Active", ["radio", "bg-secondary text-on-secondary"]],
  ["local_hospital", "bg-tertiary-fixed text-on-tertiary-fixed", "WBUAFS Belgachia Veterinary Hospital", "Partner Apex OT Alerted • ETA: 8 mins post-loading"],
  ["roofing", "bg-primary-container text-on-primary-container", "PashuSahay Central Shelter Bidhannagar", "Post-Op Isolation Bay 04 Reserved"],
];
const vitals = [["Heart Rate", "142 bpm", "Elevated", "text-error"], ["Respiration", "36 bpm", "Rapid/Shallow", "text-tertiary"], ["Body Temp", "37.8 °C", "Normal range", "text-primary"]];

/* ------------------------------ chrome ------------------------------ */
function Header({ onBack }) {
  const [synced, setSynced] = useState(false);
  if (onBack)
    return (
      <header className={`${FIX} top-0 z-50 pt-safe bg-surface/90 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.04)]`}>
        <div className="h-16 px-margin flex items-center justify-between">
          <div className="flex items-center gap-space-sm"><button aria-label="Go Back" onClick={onBack} className="w-11 h-11 flex items-center justify-center text-on-surface hover:text-primary transition-colors"><Icon n="arrow_back" c="text-[24px]" /></button><h1 className="font-title text-title text-on-surface tracking-tight truncate">Case Details</h1></div>
          <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center ring-2 ring-outline/30"><Icon n="person" c="text-on-primary text-[18px]" /></div>
        </div>
      </header>
    );
  return (
    <header className={`${FIX} top-0 z-50 pt-safe bg-surface/90 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.04)]`}>
      <div className="h-28 flex flex-col justify-between">
        <div className="flex items-center justify-between px-margin h-16">
          <button aria-label="Menu" className="w-11 h-11 flex items-center justify-center text-on-surface hover:text-primary transition-colors"><Icon n="menu" c="text-[24px]" /></button>
          <div className="flex flex-col items-center text-center">
            <div className="flex items-center gap-1"><span className="font-headline text-title-sm text-primary tracking-tight font-bold">PashuSahay</span><span className="font-label text-label-sm px-1.5 py-0.5 rounded bg-primary-container text-on-primary-container font-semibold uppercase tracking-wider">OPS</span></div>
            <span className="font-label text-label-sm text-on-surface-variant font-medium">NGO Rescue Operations</span>
          </div>
          <div className="flex items-center gap-space-xs">
            <button aria-label="Notifications" className="relative w-11 h-11 flex items-center justify-center text-on-surface-variant hover:text-on-surface transition-colors"><Icon n="notifications" c="text-[22px]" /><span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-error ring-2 ring-surface" /></button>
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center ring-2 ring-outline/30" title="ABC Animal Welfare Org"><Icon n="person" c="text-on-primary text-[18px]" /></div>
          </div>
        </div>
        <div className="h-12 bg-surface-dim/70 px-margin flex items-center justify-between gap-space-xs">
          <div className="flex items-center gap-1.5 min-w-0"><span className="w-2 h-2 rounded-full bg-primary animate-pulse shrink-0" /><span className="font-label text-label-sm text-on-surface-variant truncate font-medium">Ops Active • Kolkata • WB-NGO-0412</span></div>
          <div className="flex items-center gap-1 shrink-0"><span className="font-label text-label-sm text-tertiary font-medium">Sync 11:48 AM ({synced ? 0 : 3})</span><button onClick={() => setSynced(true)} className="font-label text-label-sm text-secondary hover:text-on-secondary-container font-semibold uppercase ml-1 px-1 py-0.5 rounded hover:bg-secondary-container transition-colors">Sync Now</button></div>
        </div>
      </div>
    </header>
  );
}

function BottomNav({ screen, go }) {
  return (
    <nav className={`${FIX} bottom-0 z-50 pb-safe bg-surface/90 backdrop-blur-xl shadow-[0_-2px_12px_rgba(0,0,0,0.05)]`}>
      <div className="flex items-center justify-around h-16 px-space-xs">
        {tabs.map(([k, l, ic]) => (
          <a key={k} href="#" aria-current={screen === k ? "page" : undefined} onClick={(e) => { e.preventDefault(); go(k); }} className={`flex flex-col items-center justify-center min-w-[56px] h-12 transition-colors ${screen === k ? "text-primary font-bold" : "text-on-surface-variant hover:text-primary"}`}>
            <Icon n={ic} c="text-[22px]" /><span className="font-label text-label-sm mt-0.5">{l}</span>
          </a>
        ))}
      </div>
    </nav>
  );
}

/* -------------------------------- HOME -------------------------------- */
function Home({ open }) {
  const [sync, setSync] = useState("Sync Now");
  const doSync = () => { setSync("Syncing..."); setTimeout(() => { setSync("Synced!"); setTimeout(() => setSync("Sync Now"), 2000); }, 1200); };
  return (
    <div className="flex flex-col w-full px-margin pb-space-xl space-y-space-md">
      <Card className="p-space-sm flex items-center justify-between">
        <div className="flex items-center gap-2 min-w-0">
          <div className="w-7 h-7 rounded-full bg-primary-container flex items-center justify-center shrink-0"><Icon n="wifi" c="text-[16px] text-primary" /></div>
          <div className="flex flex-col min-w-0"><div className="flex items-center gap-1.5"><span className="font-label text-label text-on-surface font-semibold truncate">Field Mode: Connected</span><span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" /></div><span className="font-label-sm text-label-sm text-on-surface-variant truncate">3 offline reports queued</span></div>
        </div>
        <button onClick={doSync} className="shrink-0 px-2.5 py-1.5 rounded-lg bg-surface-dim hover:bg-outline text-primary font-label text-label-sm font-semibold flex items-center gap-1 transition-all active:scale-95"><Icon n="sync" c={`text-[14px] ${sync === "Syncing..." ? "animate-spin" : ""}`} /><span>{sync}</span></button>
      </Card>

      <section className="grid grid-cols-4 gap-2">
        {quick.map(([l, ic, cls, circ, icc]) => (
          <button key={l} className={`flex flex-col items-center justify-center p-2.5 rounded-lg shadow-sm transition-all active:scale-95 text-center group ${cls}`}>
            <div className={`w-9 h-9 rounded-full flex items-center justify-center mb-1 ${circ}`}><Icon n={ic} c={`text-[20px] ${icc}`} /></div>
            <span className="font-label-sm text-label-sm font-semibold leading-tight">{l}</span>
          </button>
        ))}
      </section>

      <Card className="p-3.5 space-y-2.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5"><Icon n="analytics" c="text-[18px] text-primary" /><span className="font-label text-label font-bold text-on-surface uppercase tracking-wider">Operational Census</span></div>
          <span className="font-label-sm text-label-sm text-on-surface-variant font-medium">Zone: Kolkata North</span>
        </div>
        <div className="grid grid-cols-4 gap-2 pt-1">
          {census.map(([l, v, x, bg, lc, vc, xc]) => (
            <div key={l} className={`flex flex-col p-2 rounded-lg ${bg}`}>
              <span className={`font-label-sm text-label-sm ${lc}`}>{l}</span>
              <div className="flex items-baseline gap-1 mt-0.5"><span className={`font-title text-title font-bold ${vc}`}>{v}</span>{x ? <span className={`font-label-sm text-label-sm ${xc}`}>{x}</span> : <Icon n="priority_high" c="text-[13px] text-error" />}</div>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-3 gap-2 pt-0.5">
          {infra.map(([ic, c, a, b]) => (
            <div key={b} className="flex items-center gap-1.5 p-2 bg-surface-dim/70 rounded-lg"><Icon n={ic} c={`text-[16px] ${c}`} /><div className="flex flex-col min-w-0"><span className="font-label-sm text-label-sm text-on-surface font-bold leading-none">{a}</span><span className="font-label-sm text-label-sm text-on-surface-variant truncate mt-0.5">{b}</span></div></div>
          ))}
        </div>
      </Card>

      <section className="space-y-space-sm">
        <div className="flex items-center justify-between px-0.5">
          <div className="flex items-center gap-1.5"><span className="relative flex h-2.5 w-2.5"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-error opacity-75" /><span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-error" /></span><h2 className="font-title-sm text-title-sm font-bold text-on-surface tracking-tight">Priority Incident Queue</h2></div>
          <span className="font-label-sm text-label-sm font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-error-container text-on-error-container">2 Urgent</span>
        </div>

        <article className="bg-surface-bright rounded-lg shadow-sm p-4 space-y-3 relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-error" />
          <div className="flex items-start justify-between gap-2 pt-0.5">
            <div><div className="flex items-center gap-1.5"><span className="font-label text-label font-bold text-on-surface">#CASE-2026-01482</span><span className="font-label-sm text-label-sm px-1.5 py-0.5 rounded bg-error text-on-error font-bold uppercase">CRITICAL</span></div><p className="font-body-medium text-body-medium font-semibold text-on-surface mt-1">Canine (Adult Street Dog, Male)</p></div>
            <span className="font-label-sm text-label-sm px-2 py-1 rounded bg-error-container text-on-error-container font-bold flex items-center gap-1 shrink-0"><Icon n="progress_activity" c="text-[13px] animate-spin" />ETA 4m</span>
          </div>
          <div className="relative w-full h-36 rounded-lg overflow-hidden bg-surface-dim">
            <img className="w-full h-full object-cover" alt="Rescue worker bandaging an injured community dog" src={IMG.hero} />
            <div className="absolute bottom-2 left-2 bg-on-surface/85 backdrop-blur-sm text-white px-2 py-0.5 rounded font-label-sm text-label-sm font-medium flex items-center gap-1"><Icon n="warning" c="text-[14px] text-tertiary-fixed" />Compound Tibia Fracture • Arterial Laceration</div>
          </div>
          <div className="space-y-1.5 bg-surface p-2.5 rounded-lg">
            <div className="flex items-center justify-between text-on-surface text-label"><div className="flex items-center gap-1.5 min-w-0"><Icon n="near_me" c="text-[16px] text-primary shrink-0" /><span className="font-medium truncate">Shyambazar 5-Point, Ward 12</span></div><span className="font-label-sm text-label-sm font-bold text-primary shrink-0">0.8 km</span></div>
            <div className="flex items-center justify-between text-on-surface-variant font-label-sm text-label-sm"><div className="flex items-center gap-1 truncate"><Icon n="medical_services" c="text-[15px] text-secondary shrink-0" /><span className="truncate">Unit 04 (Para-Vet Arjun M.)</span></div><span className="font-semibold text-on-surface shrink-0">AMB-02 (Rapid)</span></div>
          </div>
          <div className="flex items-center gap-2 pt-0.5">
            <button onClick={open} className="flex-1 py-2 px-3 bg-primary text-on-primary rounded-lg font-label text-label font-semibold flex items-center justify-center gap-1.5 shadow-sm active:scale-95 transition-all"><span>Open Case File</span><Icon n="arrow_forward" c="text-[16px]" /></button>
            <button aria-label="Call Field Lead" className="w-10 h-10 rounded-lg bg-surface-dim hover:bg-outline text-on-surface flex items-center justify-center shrink-0"><Icon n="call" c="text-[18px]" /></button>
            <button aria-label="Radio Frequency Dispatch" className="w-10 h-10 rounded-lg bg-surface-dim hover:bg-outline text-secondary flex items-center justify-center shrink-0"><Icon n="radio" c="text-[18px]" /></button>
          </div>
        </article>

        <article className="bg-surface-bright rounded-lg shadow-sm p-4 space-y-3 relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-tertiary" />
          <div className="flex items-start justify-between gap-2 pt-0.5">
            <div><div className="flex items-center gap-1.5"><span className="font-label text-label font-bold text-on-surface">#CASE-2026-01479</span><span className="font-label-sm text-label-sm px-1.5 py-0.5 rounded bg-tertiary-fixed text-on-tertiary-fixed font-bold uppercase">EMERGENCY</span></div><p className="font-body-medium text-body-medium font-semibold text-on-surface mt-1">Bovine (Indigenous Gir Cow)</p></div>
            <span className="font-label-sm text-label-sm px-2 py-1 rounded bg-surface-container text-on-surface font-semibold flex items-center gap-1 shrink-0"><span className="w-2 h-2 rounded-full bg-tertiary animate-pulse" />On Site</span>
          </div>
          <div className="bg-surface p-2.5 rounded-lg space-y-1.5 font-label text-label">
            <div className="flex items-start gap-1.5 text-on-surface"><Icon n="emergency_heat" c="text-[16px] text-tertiary shrink-0 mt-0.5" /><span className="text-body-medium font-body-medium">Downer cow syndrome, vehicular collision, recumbent stabilization ongoing.</span></div>
            <div className="flex items-center justify-between text-on-surface-variant font-label-sm text-label-sm pt-1"><div className="flex items-center gap-1 truncate"><Icon n="location_on" c="text-[15px] text-primary shrink-0" /><span className="truncate">Kestopur Bridge Incline (2.4 km away)</span></div><span className="font-semibold text-primary shrink-0">Heavy Van 01 (Hydraulic)</span></div>
          </div>
          <div className="flex items-center gap-2 pt-0.5">
            <button className="flex-1 py-2 px-3 bg-surface-dim hover:bg-outline text-primary rounded-lg font-label text-label font-semibold flex items-center justify-center gap-1.5 active:scale-95 transition-all"><span>Coordinate Van Lift</span><Icon n="engineering" c="text-[16px]" /></button>
            <button className="px-3 py-2 bg-surface-container hover:bg-surface-dim text-on-surface rounded-lg font-label text-label font-semibold flex items-center gap-1 shrink-0"><span>Details</span><Icon n="chevron_right" c="text-[16px]" /></button>
          </div>
        </article>
      </section>

      <Card className="p-4 space-y-3">
        <div className="flex items-center justify-between"><div className="flex items-center gap-2"><div className="w-2.5 h-2.5 rounded-full bg-secondary animate-ping" /><h3 className="font-title-sm text-title-sm font-bold text-on-surface">Live Sector Dispatch Radar</h3></div><span className="font-label-sm text-label-sm text-on-surface-variant font-medium">7 Active Missions</span></div>
        <div className="w-full h-44 rounded-lg bg-gradient-to-br from-[#e4e7e2] to-[#bfdbfe] relative overflow-hidden flex flex-col justify-between p-3">
          <div className="flex items-center justify-between">
            <span className="bg-surface/90 backdrop-blur-md px-2 py-1 rounded font-label-sm text-label-sm font-bold text-primary flex items-center gap-1 shadow-sm"><Icon n="my_location" c="text-[14px]" />Kolkata Metro Grid</span>
            <span className="bg-error/90 backdrop-blur-md text-white px-2 py-1 rounded font-label-sm text-label-sm font-bold flex items-center gap-1 shadow-sm"><Icon n="warning" c="text-[14px]" />2 High Priority</span>
          </div>
          <div className="bg-on-surface/85 backdrop-blur-md text-white p-2 rounded-lg flex items-center justify-between shadow-md">
            <div className="flex items-center gap-2 min-w-0"><div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center text-[12px] font-bold">4</div><div className="flex flex-col min-w-0"><span className="font-label-sm text-label-sm font-semibold truncate leading-none">Nearest: Field Unit 04</span><span className="font-label-sm text-label-sm text-primary-fixed truncate mt-0.5">0.8 km • Shyambazar</span></div></div>
            <span className="font-label-sm text-label-sm font-bold bg-primary text-on-primary px-2 py-0.5 rounded">Active</span>
          </div>
        </div>
        <button className="w-full py-2 px-3 bg-secondary-container text-on-secondary-container hover:bg-secondary-fixed rounded-lg font-label text-label font-bold flex items-center justify-center gap-1.5 transition-colors"><Icon n="map" c="text-[18px]" /><span>Open Full GIS Ops Tactical Map</span><Icon n="open_in_new" c="text-[16px]" /></button>
      </Card>

      <Card className="p-4 space-y-3">
        <div className="flex items-center justify-between"><div className="flex items-center gap-1.5"><Icon n="badge" c="text-[18px] text-primary" /><h3 className="font-title-sm text-title-sm font-bold text-on-surface">Daily Field & Duty Roster</h3></div><span className="font-label-sm text-label-sm text-secondary font-semibold">Shift B (08:00 - 18:00)</span></div>
        <div className="space-y-2">
          {roster.map(([ini, ic, name, tag, tc, role, act, actc]) => (
            <div key={name} className="flex items-center justify-between p-2.5 rounded-lg bg-surface">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className={`w-9 h-9 rounded-full flex items-center justify-center font-bold font-title-sm text-title-sm shrink-0 ${ic}`}>{ini}</div>
                <div className="flex flex-col min-w-0"><div className="flex items-center gap-1.5"><span className="font-body-medium text-body-medium font-bold text-on-surface truncate">{name}</span><span className={`font-label-sm text-label-sm px-1.5 rounded font-semibold uppercase ${tc}`}>{tag}</span></div><span className="font-label-sm text-label-sm text-on-surface-variant truncate">{role}</span></div>
              </div>
              <button aria-label={`Contact ${name}`} className={`w-8 h-8 rounded-full bg-surface-dim hover:bg-outline flex items-center justify-center shrink-0 ${actc}`}><Icon n={act} c="text-[16px]" /></button>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

/* -------------------------------- CASES -------------------------------- */
function Cases({ open }) {
  const [q, setQ] = useState("");
  const [chip, setChip] = useState("all");
  const [sheet, setSheet] = useState(false);
  const [tx, setTx] = useState("idle");
  const rows = cases.filter((c) => (chip === "all" || c.tags.includes(chip)) && JSON.stringify(c).toLowerCase().includes(q.toLowerCase().trim()));
  const send = () => { setTx("sending"); setTimeout(() => { setTx("done"); setTimeout(() => { setSheet(false); setTx("idle"); }, 600); }, 700); };
  return (
    <div className="flex flex-col w-full pb-16">
      <div className="px-margin pt-space-sm pb-space-xs flex flex-col gap-space-xs">
        <div className="flex items-center justify-between">
          <div><h2 className="font-headline text-title-sm text-on-surface font-bold tracking-tight">Incoming Cases & Triage</h2><p className="font-label text-label-sm text-on-surface-variant">Live Incident Ledger • Shift Alpha</p></div>
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-error-container text-on-error-container"><span className="w-1.5 h-1.5 rounded-full bg-error animate-ping" /><span className="font-label text-label-sm font-bold uppercase tracking-wider">4 Critical</span></div>
        </div>
        <div className="flex items-center gap-space-sm p-space-sm rounded-xl bg-surface-bright shadow-sm mt-1">
          <div className="relative w-12 h-12 rounded-lg bg-primary-container text-primary grid place-items-center shrink-0"><Icon n="person" c="text-[24px]" /><span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-primary ring-1 ring-surface-bright" /></div>
          <div className="flex flex-col min-w-0 flex-1"><div className="flex items-center justify-between"><span className="font-body-medium text-body-medium text-on-surface font-semibold truncate">Lead Rescuer Arjun M.</span><span className="font-label text-label-sm text-secondary font-medium">AMB-02 Active</span></div><span className="font-label text-label-sm text-on-surface-variant truncate">En route to Shyambazar 5-Point • ETA 4m</span></div>
          <button aria-label="Direct Radio Call" className="w-8 h-8 rounded-full bg-secondary-container text-secondary flex items-center justify-center shrink-0 hover:bg-secondary hover:text-on-secondary transition-colors"><Icon n="phone_in_talk" c="text-[18px]" /></button>
        </div>
        <div className="relative w-full mt-1 flex items-center">
          <Icon n="search" c="absolute left-3 text-[20px] text-on-surface-variant" />
          <input value={q} onChange={(e) => setQ(e.target.value)} className="w-full bg-surface-bright text-on-surface font-body pl-9 pr-20 py-2.5 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-primary placeholder:text-on-surface-variant/70 text-xs" placeholder="Search Case ID, Ward, Species (e.g. #01482)..." type="text" />
          <div className="absolute right-2 flex items-center gap-1">
            {q && <button aria-label="Clear Search" onClick={() => setQ("")} className="text-on-surface-variant hover:text-on-surface p-1"><Icon n="close" c="text-[18px]" /></button>}
            <button aria-label="Filter Options" className="flex items-center justify-center w-7 h-7 rounded bg-surface-dim text-on-surface hover:bg-primary-container hover:text-primary transition-colors"><Icon n="tune" c="text-[16px]" /></button>
          </div>
        </div>
        <div className="flex items-center gap-1.5 overflow-x-auto py-1.5 no-scrollbar -mx-margin px-margin">
          {chips.map(([k, l, n, nc, dot, ic]) => (
            <button key={k} onClick={() => setChip(k)} className={`flex items-center gap-1 px-3 py-1.5 rounded-full font-label text-label-sm shrink-0 transition-transform active:scale-95 ${chip === k ? "bg-primary text-on-primary font-semibold" : `${k === "unassigned" ? "bg-error-container/60 text-on-error-container font-semibold" : "bg-surface-bright text-on-surface font-medium"} shadow-sm`}`}>
              {dot && <span className={`w-1.5 h-1.5 rounded-full ${dot}`} />}{ic && <Icon n={ic} c="text-[14px]" />}<span>{l}</span>
              <span className={`px-1.5 rounded-full text-[10px] ${chip === k ? "bg-surface-bright/20 text-on-primary" : nc}`}>{n}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-space-sm px-margin mt-1">
        {rows.map((c) => (
          <div key={c.id} className={`flex flex-col rounded-xl shadow-sm overflow-hidden transition-all hover:shadow-md ${c.routine ? "bg-surface-bright/70 opacity-90 hover:opacity-100" : "bg-surface-bright"} ${c.ring ? "ring-2 ring-tertiary/20" : ""}`}>
            <div className={`h-1 w-full ${c.bar}`} />
            <div className="p-space-md flex flex-col gap-2.5">
              <div className="flex items-center justify-between text-on-surface-variant font-label text-label-sm">
                <div className="flex items-center gap-1.5 truncate"><span className="font-bold text-on-surface font-headline">#{c.id}</span><span>•</span><span className={`font-semibold flex items-center gap-0.5 ${c.src[2]}`}>{c.src[0] && <Icon n={c.src[0]} c="text-[13px]" />} {c.src[1]}</span></div>
                <span className="shrink-0 text-on-surface-variant/80">{c.time}</span>
              </div>
              <div className="flex items-start justify-between gap-2">
                <div className="flex flex-col">
                  <div className="flex items-center gap-1.5 mb-1">{c.badges.map(([t, cl]) => <Badge key={t} c={cl}>{t}</Badge>)}</div>
                  <h3 className="font-title text-title text-on-surface flex items-center gap-1.5"><Icon n={c.icon[0]} c={`${c.icon[1]} text-[20px]`} />{c.animal} <span className="font-body text-body text-on-surface-variant">{c.sub}</span></h3>
                </div>
                {c.routine ? <span className="w-7 h-7 rounded-full bg-primary-container text-primary flex items-center justify-center shrink-0"><Icon n="check_circle" c="text-[16px]" /></span>
                  : <div className="w-12 h-12 rounded-lg overflow-hidden shrink-0 bg-surface-dim"><img className="w-full h-full object-cover" alt={`${c.animal} case`} src={c.img} /></div>}
              </div>
              {c.box && <div className={`p-2.5 rounded-lg flex items-start gap-2 ${c.box[2]}`}><Icon n={c.box[0]} c={`text-[18px] ${c.box[1]} shrink-0 mt-0.5`} /><p className={`font-body text-xs leading-relaxed ${c.box[5]}`}><strong className={`font-semibold ${c.box[5] ? "text-on-surface" : ""}`}>{c.box[3]}</strong> {c.box[4]}</p></div>}
              {c.plain && <p className="font-body-medium text-xs text-on-surface-variant">{c.plain[0] && <strong className="font-semibold text-on-surface">{c.plain[0]} </strong>}{c.plain[1]}</p>}
              {c.geo ? (
                <div className="flex flex-col gap-1.5 py-1 text-xs font-label">
                  {c.geo.map(([ic, icc, t, tc, r, rc, row], i) => (
                    <div key={i} className={`flex items-center justify-between ${row || (i === 1 && c.id === "01495" ? "text-error font-semibold" : "text-on-surface-variant")}`}>
                      <div className="flex items-center gap-1.5 min-w-0"><Icon n={ic} c={`text-[16px] ${icc} shrink-0`} /><span className={`truncate ${tc}`}>{t}</span></div>
                      <span className={`shrink-0 ${rc}`}>{r}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex items-center justify-between pt-1 text-xs font-label text-on-surface-variant"><span className="flex items-center gap-1"><Icon n="pin_drop" c="text-[14px] text-primary" /> Salt Lake Sector 1</span><button className="text-secondary font-semibold hover:underline">Audit Dossier</button></div>
              )}
              {c.acts && (
                <div className="flex items-center gap-2 pt-2">
                  {c.acts.map(([l, ic, cl, dos]) => (
                    <button key={l + ic} onClick={dos ? open : undefined} aria-label={l || "Quick GPS Dispatch"} className={`rounded-lg font-label text-label-sm flex items-center justify-center gap-1 transition-colors ${cl}`}>{ic && <Icon n={ic} c={l ? "text-[16px]" : "text-[18px]"} />}{l}</button>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
        {!rows.length && <p className="text-center font-body text-on-surface-variant py-10">No cases match. Clear the search or pick All.</p>}
      </div>

      <div className="sticky bottom-20 z-40 w-full px-margin pointer-events-none mt-4"><div className="flex justify-center pointer-events-auto">
        <button onClick={() => setSheet(true)} className="flex items-center gap-2 px-5 py-3 rounded-full bg-primary text-on-primary font-label text-label font-bold shadow-lg hover:bg-on-primary-container active:scale-95 transition-all tracking-wide"><Icon n="add_circle" c="text-[20px]" /><span>Log Incident from Field</span></button>
      </div></div>

      {sheet && (
        <div className="fixed inset-0 z-[60] bg-black/40 flex items-end justify-center" onClick={() => setSheet(false)}>
          <div onClick={(e) => e.stopPropagation()} className="bg-surface-bright w-full max-w-md rounded-t-2xl p-space-lg flex flex-col gap-space-md shadow-2xl">
            <div className="flex items-center justify-between"><div className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full bg-error animate-pulse" /><h4 className="font-title text-title text-on-surface font-bold">Quick Field Dispatch</h4></div><button aria-label="Close" onClick={() => setSheet(false)} className="w-8 h-8 rounded-full bg-surface-dim text-on-surface flex items-center justify-center"><Icon n="close" c="text-[18px]" /></button></div>
            <div className="flex flex-col gap-2"><label className="font-label text-label-sm text-on-surface-variant font-semibold">Species & Condition Summary</label><input className="w-full bg-surface text-on-surface p-2.5 rounded-lg text-xs focus:ring-2 focus:ring-primary focus:outline-none" placeholder="e.g. Injured Street Dog, Hit & Run..." type="text" /></div>
            <div className="grid grid-cols-2 gap-2">
              <div className="flex flex-col gap-1"><label className="font-label text-label-sm text-on-surface-variant font-semibold">Priority Triage</label><select className="w-full bg-surface text-on-surface p-2.5 rounded-lg text-xs focus:ring-2 focus:ring-primary focus:outline-none">{["Critical (Life Threatening)", "Emergency (Severe)", "High Urgency", "Routine Care"].map((o) => <option key={o}>{o}</option>)}</select></div>
              <div className="flex flex-col gap-1"><label className="font-label text-label-sm text-on-surface-variant font-semibold">Current Ward</label><input className="w-full bg-surface text-on-surface p-2.5 rounded-lg text-xs focus:ring-2 focus:ring-primary focus:outline-none font-medium" type="text" defaultValue="Ward 12 (Auto-GPS)" /></div>
            </div>
            <button onClick={send} disabled={tx !== "idle"} className="w-full py-3 rounded-xl bg-primary text-on-primary font-label text-label font-bold flex items-center justify-center gap-1.5 shadow-md hover:bg-on-primary-container transition-colors">
              {tx === "idle" && <><Icon n="send" c="text-[18px]" /> Transmit SOS & Notify Dispatch</>}
              {tx === "sending" && <><Icon n="refresh" c="text-[18px] animate-spin" /> Transmitting...</>}
              {tx === "done" && <><Icon n="check_circle" c="text-[18px]" /> Dispatched!</>}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/* --------------------------------- MAP --------------------------------- */
function MapView({ open }) {
  const [chip, setChip] = useState(0);
  const [big, setBig] = useState(false);
  const [cam, setCam] = useState(true);
  const [nav, setNav] = useState("idle");
  const [pulse, setPulse] = useState(false);
  const bump = () => { setPulse(true); setTimeout(() => setPulse(false), 450); };
  const startNav = () => { setNav("routing"); setTimeout(() => setNav("on"), 800); };
  const share = () => { const d = { title: "Rescue Dispatch #01482", text: "Critical Canine Rescue at Shyambazar 5-Point Tram Depot.", url: window.location.href }; navigator.share ? navigator.share(d).catch(() => {}) : alert("Dispatch link copied: #CASE-2026-01482 (Shyambazar Sector)"); };
  const mchips = [[null, "Active Rescues (7)"], ["ambulance", "Ambulances (5)", "text-secondary"], ["pets", "Urgent Cases (4)", "text-error"], ["local_hospital", "Vets (6)", "text-primary"], ["home", "Shelters (3)", "text-tertiary"]];
  const pin = (top, left, cls, ic, size, title) => (
    <div className="absolute z-10 cursor-pointer -translate-x-1/2 -translate-y-1/2" style={{ top, left }} title={title}><div className={`${size} rounded-full flex items-center justify-center shadow-md ring-2 ring-surface-bright ${cls}`}><Icon n={ic} c="text-[14px]" /></div></div>
  );
  return (
    <div className="flex flex-col w-full relative select-none">
      <div className="relative z-20 px-margin pt-space-xs space-y-space-xs pointer-events-none">
        <div className="flex items-center justify-between pointer-events-auto">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-surface-bright/95 shadow-sm backdrop-blur-md"><span className="w-2 h-2 rounded-full bg-error animate-ping" /><span className="font-label text-label-sm text-on-surface font-semibold tracking-wide">GPS LIVE • 5s SYNC</span><span className="font-label text-label-sm text-on-surface-variant font-medium">| Sector 1-28 Kolkata</span></div>
          <span className="font-label text-label-sm px-2 py-0.5 rounded bg-primary-container text-on-primary-container font-semibold">WB-MUNI-GIS</span>
        </div>
        <div className="flex items-center gap-space-xs pointer-events-auto">
          <div className="flex-1 flex items-center bg-surface-bright/95 backdrop-blur-md rounded-lg shadow-sm px-3 h-11"><Icon n="search" c="text-[20px] text-on-surface-variant mr-2" /><input className="w-full bg-transparent font-body text-body text-on-surface placeholder:text-on-surface-variant focus:outline-none" placeholder="Search sector, street, or active unit..." type="text" /><button aria-label="Voice Search" className="text-on-surface-variant hover:text-primary flex items-center"><Icon n="mic" c="text-[18px]" /></button></div>
          <button onClick={bump} title="Re-center GPS" className="w-11 h-11 rounded-lg bg-surface-bright/95 backdrop-blur-md shadow-sm text-primary flex items-center justify-center hover:bg-primary hover:text-on-primary transition-colors active:scale-95"><Icon n="my_location" c="text-[22px]" /></button>
          <button title="Map Layers" className="w-11 h-11 rounded-lg bg-surface-bright/95 backdrop-blur-md shadow-sm text-on-surface flex items-center justify-center hover:bg-surface-dim transition-colors active:scale-95"><Icon n="layers" c="text-[22px]" /></button>
        </div>
        <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar pointer-events-auto">
          {mchips.map(([ic, l, c], i) => (
            <button key={l} onClick={() => setChip(i)} className={`shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full shadow-sm font-label text-label transition-transform active:scale-95 ${chip === i ? "bg-primary text-on-primary" : "bg-surface-bright/95 text-on-surface-variant hover:text-on-surface"}`}>
              {ic ? <Icon n={ic} c={`text-[14px] ${chip === i ? "" : c}`} /> : <span className="w-1.5 h-1.5 rounded-full bg-primary-fixed-dim" />}<span>{l}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="relative w-full h-[470px] -mt-16 bg-[#e4e7e2] overflow-hidden">
        <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <defs>
            <linearGradient id="riverGrad" x1="0" x2="1" y1="0" y2="1"><stop offset="0%" stopColor="#bfdbfe" stopOpacity="0.75" /><stop offset="100%" stopColor="#93c5fd" stopOpacity="0.85" /></linearGradient>
            <linearGradient id="routeGrad" x1="0%" x2="100%" y1="0%" y2="100%"><stop offset="0%" stopColor="#2B6CB0" /><stop offset="100%" stopColor="#C53030" /></linearGradient>
          </defs>
          <path d="M-10,35 C 70,120 40,290 80,470 L -10,470 Z" fill="url(#riverGrad)" />
          <g fill="none" stroke="#d5dad3" strokeWidth="2">{[[50, 380, 80, 95], [90, 390, 160, 175], [70, 390, 240, 230], [90, 390, 310, 330], [160, 170, 20, 440], [300, 315, 20, 440]].map(([a, b, c, d], i) => <line key={i} x1={a} x2={b} y1={c} y2={d} />)}</g>
          <g fill="none">
            <path d="M 120,440 L 195,280 L 220,160 L 210,50" stroke="#FFFFFF" strokeLinecap="round" strokeWidth="8" /><path d="M 120,440 L 195,280 L 220,160 L 210,50" stroke="#f1a340" strokeLinecap="round" strokeOpacity="0.75" strokeWidth="4" />
            <path d="M 60,110 L 218,162 L 350,140 L 400,200" stroke="#FFFFFF" strokeLinecap="round" strokeWidth="7" /><path d="M 60,110 L 218,162 L 350,140 L 400,200" stroke="#cbd5e1" strokeLinecap="round" strokeWidth="3" />
            <path d="M 218,162 L 310,240 L 380,330" stroke="#FFFFFF" strokeWidth="6" /><path d="M 218,162 L 310,240 L 380,330" stroke="#fbd38d" strokeWidth="3" />
          </g>
          <path className="animate-pulse" d="M 195,280 Q 205,215 218,165" fill="none" stroke="url(#routeGrad)" strokeDasharray="6,4" strokeLinecap="round" strokeWidth="4" />
        </svg>
        {[["top-16 left-6", "Hooghly River", "text-slate-400 font-semibold"], ["top-28 left-48", "Shyambazar 5-Point", "text-slate-500 font-bold"], ["top-20 right-4", "Belgachia North", "text-slate-400 font-semibold"], ["bottom-40 right-6", "Salt Lake Sector 1", "text-slate-400 font-semibold"], ["bottom-28 left-20", "Central Ave South", "text-slate-400 font-semibold"]].map(([p, t, c]) => <div key={t} className={`absolute ${p} font-label text-label-sm uppercase tracking-wider pointer-events-none ${c}`}>{t}</div>)}

        <div onClick={() => { bump(); document.getElementById("bottomSheet")?.scrollIntoView({ behavior: "smooth" }); }} className={`absolute z-10 cursor-pointer -translate-x-1/2 -translate-y-1/2 transition-transform ${pulse ? "scale-125" : ""}`} style={{ top: 165, left: 218 }}>
          <div className="relative flex items-center justify-center">
            <span className="absolute w-10 h-10 rounded-full bg-error/30 animate-ping" /><span className="absolute w-8 h-8 rounded-full bg-error/20" />
            <div className="w-8 h-8 rounded-full bg-error text-on-error flex items-center justify-center shadow-lg"><Icon n="emergency" c="text-[18px]" /></div>
            <div className="absolute -top-7 left-1/2 -translate-x-1/2 bg-surface-bright text-on-error-container px-2 py-0.5 rounded shadow-md whitespace-nowrap flex items-center gap-1 font-label text-label-sm font-bold"><span className="w-1.5 h-1.5 rounded-full bg-error" />#01482</div>
          </div>
        </div>
        <div className="absolute z-10 -translate-x-1/2 -translate-y-1/2" style={{ top: 280, left: 195 }} title="Ambulance Unit 04">
          <div className="relative flex items-center justify-center"><div className="w-7 h-7 rounded-full bg-secondary text-on-secondary flex items-center justify-center shadow-md ring-2 ring-surface-bright"><Icon n="ambulance" c="text-[16px]" /></div><div className="absolute -bottom-6 left-1/2 -translate-x-1/2 bg-secondary-container text-on-secondary-container px-1.5 py-0.5 rounded shadow font-label text-label-sm font-semibold whitespace-nowrap">Unit 04 (38 km/h)</div></div>
        </div>
        {pin(245, 315, "bg-tertiary text-on-tertiary", "warning", "w-6 h-6", "Bovine Distress #01479")}
        {pin(115, 345, "bg-primary text-on-primary", "local_hospital", "w-6 h-6", "Belgachia Apex Veterinary Hospital")}
        {pin(335, 375, "bg-surface-dim text-primary", "night_shelter", "w-6 h-6", "Salt Lake Central Shelter")}

        <div className="absolute right-3 top-28 flex flex-col gap-1.5 z-10">
          {[["explore", "Compass north", "text-error"], ["add", "Zoom in", "text-on-surface"], ["remove", "Zoom out", "text-on-surface"]].map(([ic, a, c]) => <button key={ic} aria-label={a} className="w-8 h-8 rounded-lg bg-surface-bright/95 shadow flex items-center justify-center hover:bg-surface-dim transition-colors active:scale-95"><Icon n={ic} c={`text-[18px] ${c}`} /></button>)}
        </div>
        <div className="absolute left-3 bottom-12 z-10"><button onClick={() => setCam(!cam)} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-bright/95 shadow text-on-surface hover:text-primary transition-colors backdrop-blur-md active:scale-95"><Icon n="photo_camera" c="text-[18px] text-tertiary" /><span className="font-label text-label-sm font-semibold">Triage Cam</span><span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" /></button></div>
      </div>

      <div id="bottomSheet" className={`relative z-30 bg-surface-bright rounded-t-2xl shadow-xl transition-all duration-300 ease-out flex flex-col ${big ? "-mt-44" : "-mt-10"}`}>
        <div className="w-full flex items-center justify-center pt-3 pb-2 cursor-grab" onClick={() => setBig(!big)}><div className="w-12 h-1.5 bg-outline-variant/60 rounded-full" /></div>
        <div className="px-margin pb-6 space-y-space-md">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between"><span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-error-container text-on-error-container font-label text-label-sm font-bold uppercase tracking-wider"><Icon n="timer" c="text-[14px]" />CRITICAL RESCUE MISSION • ETA 4 MINS</span><span className="font-label text-label-sm font-medium text-on-surface-variant">Priority 1 (Red)</span></div>
            <div className="flex items-start justify-between gap-2 pt-0.5">
              <div><h1 className="font-headline text-headline text-on-surface font-bold leading-tight">Canine Fracture & Trauma</h1><p className="font-label text-label text-on-surface-variant flex items-center gap-1 mt-0.5"><span className="font-semibold text-primary">#CASE-2026-01482</span><span>•</span><Icon n="pin_drop" c="text-[14px]" /><span>Shyambazar 5-Point Tram Depot (0.8 km away)</span></p></div>
              <button aria-label="Share case" onClick={share} className="w-9 h-9 rounded-full bg-surface-dim flex items-center justify-center text-on-surface-variant hover:text-primary transition-colors shrink-0"><Icon n="share" c="text-[18px]" /></button>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-space-xs pt-1">
            {[["phone_in_talk", "text-primary", "Call Unit 04"], ["radio", "text-secondary", "Radio Comm"], ["notification_important", "text-error", "Pre-Alert Vet"]].map(([ic, c, l]) => <button key={l} className="flex items-center justify-center gap-1.5 py-2 px-2 rounded-lg bg-surface-dim hover:bg-surface-container-high text-on-surface font-label text-label-sm font-semibold transition-colors"><Icon n={ic} c={`text-[18px] ${c}`} /><span>{l}</span></button>)}
          </div>
          {cam && (
            <div className="relative rounded-xl overflow-hidden bg-surface-dim shadow-sm"><div className="relative w-full h-36">
              <img className="w-full h-full object-cover" alt="Citizen offering water to a wounded stray dog" src={IMG.cam} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute bottom-2 left-3 right-3 flex items-center justify-between text-on-primary">
                <div><div className="font-label text-label-sm font-bold text-primary-fixed uppercase tracking-wider flex items-center gap-1"><Icon n="verified" c="text-[14px]" />Verified Citizen Triage Photo</div><p className="font-body text-label text-slate-100 line-clamp-1">Reported by local shopkeeper • Animal stabilized with clean water</p></div>
                <span className="font-label text-label-sm px-2 py-0.5 rounded bg-surface/30 backdrop-blur-sm text-surface font-mono">11:42 AM</span>
              </div>
            </div></div>
          )}
          <div className="bg-surface rounded-xl p-3.5 space-y-3">
            <div className="grid grid-cols-2 gap-3 pb-3">
              <div className="space-y-0.5"><span className="font-label text-label-sm text-on-surface-variant font-medium uppercase tracking-wider">Assigned Team</span><div className="flex items-center gap-1.5"><div className="w-6 h-6 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center font-bold text-[11px]">AM</div><span className="font-body-medium text-body-medium text-on-surface font-semibold truncate">Dr. Arjun M. (Para-Vet)</span></div></div>
              <div className="space-y-0.5"><span className="font-label text-label-sm text-on-surface-variant font-medium uppercase tracking-wider">Rescue Unit</span><div className="flex items-center gap-1.5"><Icon n="airport_shuttle" c="text-[18px] text-secondary" /><span className="font-body-medium text-body-medium text-on-surface font-semibold truncate">Ambulance 02 (Alpha)</span></div></div>
            </div>
            <div className="space-y-1"><span className="font-label text-label-sm text-on-surface-variant font-medium uppercase tracking-wider">First Responder Observation</span><div className="p-2.5 rounded-lg bg-surface-bright text-on-surface text-body font-body leading-relaxed flex items-start gap-2 shadow-sm"><Icon n="clinical_notes" c="text-[18px] text-tertiary shrink-0 mt-0.5" /><p>"Arterial bleeding temporarily compressed with sterile bandage by local feeder. Canine is recumbent under tram depot shed. Left hind tibia open fracture."</p></div></div>
            <div className="flex items-center justify-between text-on-surface-variant font-label text-label-sm pt-1">
              <span className="flex items-center gap-1"><Icon n="speed" c="text-[16px] text-primary" />Unit Speed: <strong className="text-on-surface">38 km/h</strong></span>
              <span className="flex items-center gap-1"><Icon n="navigation" c="text-[16px] text-secondary" />Heading: <strong className="text-on-surface">South onto APC Road</strong></span>
              <span className="flex items-center gap-1"><Icon n="inventory_2" c="text-[16px] text-tertiary" />Kit: <strong className="text-primary font-bold">READY</strong></span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-space-sm pt-1">
            <button onClick={startNav} className={`flex items-center justify-center gap-2 py-3 px-3 rounded-lg font-label text-title-sm font-semibold transition-colors shadow-sm active:scale-95 ${nav === "on" ? "bg-primary-container text-on-primary-container" : "bg-secondary-container hover:bg-secondary hover:text-on-secondary text-on-secondary-container"}`}>
              {nav === "idle" && <><Icon n="directions" c="text-[20px]" /><span>Turn-by-Turn</span></>}
              {nav === "routing" && <><Icon n="sync" c="text-[20px] animate-spin" /><span>Routing...</span></>}
              {nav === "on" && <><Icon n="near_me" c="text-[20px] text-primary" /><span>Navigating (4m)</span></>}
            </button>
            <button onClick={open} className="flex items-center justify-center gap-2 py-3 px-3 rounded-lg bg-primary hover:bg-on-primary-container text-on-primary font-label text-title-sm font-semibold transition-colors shadow-sm active:scale-95"><span>Open Full Dossier</span><Icon n="arrow_forward" c="text-[20px]" /></button>
          </div>
          <div className="text-center pt-1"><span className="font-label text-label-sm text-on-surface-variant">Incident escalated via PashuSahay Citizen Dispatch Kolkata • Log ID #OPS-26-993</span></div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------- DETAILS ------------------------------- */
function Details() {
  const [done, setDone] = useState(false);
  const advance = () => { if (window.confirm("Confirm animal secured in Ambulance 02? This advances the dossier to Stage 07 (En Route to Hospital).")) setDone(true); };
  const cur = done ? 6 : 5;
  return (
    <div className="flex flex-col w-full pb-safe">
      <div className="bg-error text-on-error px-margin py-space-sm shadow-md flex items-center justify-between">
        <div className="flex items-center gap-space-xs"><span className="inline-block w-2.5 h-2.5 rounded-full bg-white animate-ping" /><span className="font-label-sm text-label-sm uppercase tracking-wider font-semibold">Critical Triage • Level 1 • Active Field Rescue</span></div>
        <span className="font-label-sm text-label-sm px-2 py-0.5 rounded-full bg-white/20 backdrop-blur-sm">LIVE</span>
      </div>
      <div className="p-margin flex flex-col gap-space-md">
        <Card className="!rounded-xl p-space-md flex flex-col gap-space-sm">
          <div className="flex items-start justify-between gap-space-sm">
            <div className="flex flex-col"><span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">Case Reference</span><span className="font-title text-title text-primary tracking-tight">#CASE-2026-01482</span></div>
            <div className="flex items-center gap-space-xs">
              <button title="Share Dossier" className="w-9 h-9 rounded-lg bg-surface-container flex items-center justify-center text-on-surface-variant hover:text-primary"><Icon n="share" c="text-[18px]" /></button>
              <button title="Alert SPCA" className="h-9 rounded-lg bg-error-container text-on-error-container flex items-center justify-center px-2 gap-1 hover:opacity-90"><Icon n="emergency_home" c="text-[16px]" /><span className="font-label-sm text-label-sm">SPCA</span></button>
            </div>
          </div>
          <h2 className="font-headline text-headline text-on-surface leading-tight">Bilateral Tibial Fracture & Hemorrhagic Shock</h2>
          <div className="flex flex-wrap items-center gap-space-xs">
            <span className="inline-flex items-center gap-1 font-label-sm text-label-sm bg-primary-container text-on-primary-container px-2 py-1 rounded-lg"><Icon n="pets" c="text-[14px]" />Canine (Community Indie Stray)</span>
            {["Male", "Adult", "~18 kg"].map((t) => <span key={t} className="font-label-sm text-label-sm bg-surface-container text-on-surface-variant px-2 py-1 rounded-lg">{t}</span>)}
          </div>
          <div className="bg-surface-dim/50 rounded-lg p-space-sm flex items-center justify-between mt-1">
            <div className="flex items-start gap-space-xs"><Icon n="location_on" c="text-secondary text-[20px] mt-0.5" /><div className="flex flex-col"><span className="font-body-medium text-body-medium text-on-surface font-semibold">Shyambazar 5-Point Metro Gate 3</span><span className="font-label-sm text-label-sm text-on-surface-variant">22.6028° N, 88.3719° E</span></div></div>
            <a href="#map-view" onClick={(e) => e.preventDefault()} className="font-label text-label text-secondary bg-secondary-container px-2.5 py-1.5 rounded-lg flex items-center gap-1 hover:bg-secondary hover:text-on-secondary transition-colors"><span>Map</span><Icon n="open_in_new" c="text-[14px]" /></a>
          </div>
        </Card>

        <Card className="!rounded-xl p-space-md flex flex-col gap-space-sm">
          <div className="flex items-center justify-between pb-1"><div className="flex items-center gap-space-xs"><Icon n="badge" c="text-primary text-[20px]" /><h3 className="font-title-sm text-title-sm text-on-surface">Operational Deployment</h3></div><span className="font-label-sm text-label-sm bg-primary-container text-on-primary-container px-2 py-0.5 rounded-full font-semibold">Unit 04 Deployed</span></div>
          <div className="grid grid-cols-1 gap-2.5">
            {deploy.map(([ic, icc, t, s, act]) => (
              <div key={t} className="bg-surface-container rounded-lg p-space-sm flex items-center justify-between gap-space-sm">
                <div className="flex items-center gap-space-sm"><div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${icc}`}><Icon n={ic} c="text-[20px]" /></div><div className="flex flex-col"><span className="font-body-medium text-body-medium text-on-surface font-semibold">{t}</span><span className="font-label-sm text-label-sm text-on-surface-variant">{s}</span></div></div>
                {act && <button className={`w-9 h-9 rounded-full flex items-center justify-center shadow-sm hover:opacity-90 shrink-0 ${act[1]}`}><Icon n={act[0]} c="text-[18px]" /></button>}
              </div>
            ))}
          </div>
        </Card>

        <Card className="!rounded-xl p-space-md flex flex-col gap-space-sm">
          <div className="flex items-center justify-between"><div className="flex items-center gap-space-xs"><Icon n="photo_camera" c="text-primary text-[20px]" /><h3 className="font-title-sm text-title-sm text-on-surface">Field Verification & Stabilization</h3></div><span className="font-label-sm text-label-sm text-on-surface-variant">EXIF Locked</span></div>
          <div className="relative w-full rounded-xl overflow-hidden shadow-sm">
            <img className="w-full h-56 object-cover" alt="Rescue workers bandaging a wounded stray dog" src={IMG.det} />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            <div className="absolute bottom-3 left-3 right-3 text-white flex items-end justify-between"><div className="flex flex-col"><span className="font-label-sm text-label-sm font-semibold tracking-wide">Field Resuscitation & Splinting</span><span className="font-label-sm text-label-sm opacity-80">11:58 AM • Shyambazar 5-Point Crossing</span></div><span className="font-label-sm text-label-sm bg-white/20 backdrop-blur-md px-2 py-0.5 rounded font-mono">22.6028N, 88.3719E</span></div>
          </div>
          <div className="bg-surface-container rounded-lg p-space-sm flex flex-col gap-1"><span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider font-semibold">Attending Vet Field Log</span><p className="font-body text-body text-on-surface">Pressure bandage applied to proximal tibial wound. Fluid resuscitation (500ml Ringer's Lactate) initiated. Patient responsive but in severe shock. Sedative withheld until hospital vitals confirmed.</p></div>
          <div className="grid grid-cols-3 gap-space-xs pt-1">
            {vitals.map(([l, v, s, c]) => <div key={l} className="bg-surface-container rounded-lg p-space-xs flex flex-col items-center text-center"><span className="font-label-sm text-label-sm text-on-surface-variant">{l}</span><span className={`font-title-sm text-title-sm font-bold ${c}`}>{v}</span><span className={`font-label-sm text-label-sm ${c}`}>{s}</span></div>)}
          </div>
        </Card>

        <Card className="!rounded-xl p-space-md flex flex-col gap-space-md">
          <div className="flex items-center justify-between"><div className="flex items-center gap-space-xs"><Icon n="timeline" c="text-primary text-[20px]" /><h3 className="font-title-sm text-title-sm text-on-surface">Rescue Lifecycle Protocol</h3></div><span className="font-label-sm text-label-sm bg-primary-container text-on-primary-container px-2 py-0.5 rounded-full font-semibold">Stage 0{cur + 1 > 9 ? 9 : cur + 1} of 10</span></div>
          <div className="relative flex flex-col gap-4 pl-6">
            <div className="absolute left-2.5 top-2 bottom-4 w-0.5 bg-outline" />
            <div className="absolute left-2.5 top-2 w-0.5 bg-primary transition-all" style={{ height: `${cur * 10 + 5}%` }} />
            {stages.map(([t, time, sub, subc], i) => {
              const state = i < cur ? "done" : i === cur ? "active" : "todo";
              return (
                <div key={t} className={`relative flex flex-col ${state === "active" ? "bg-primary-container/40 p-2.5 rounded-lg -ml-2" : ""} ${state === "todo" ? "opacity-60" : ""}`}>
                  <div className={`absolute w-5 h-5 rounded-full flex items-center justify-center ring-4 ring-surface-bright ${state === "active" ? "-left-4 top-3 bg-primary text-on-primary shadow-sm animate-pulse" : `-left-6 ${state === "done" ? "top-0 bg-primary text-on-primary" : "top-1 bg-surface-container-highest text-on-surface-variant"}`}`}>
                    <Icon n={state === "done" ? "check" : state === "active" ? "progress_activity" : "schedule"} c="text-[13px]" />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className={`font-body-medium text-body-medium ${state === "active" ? "text-primary font-bold" : state === "done" ? "text-on-surface font-semibold" : "text-on-surface"}`}>{i === 5 && done ? "06. On-Site Stabilization" : t}</span>
                    <span className={`font-label-sm text-label-sm ${state === "active" ? "bg-primary text-on-primary px-2 py-0.5 rounded font-mono" : "text-on-surface-variant"} ${i < 6 && state !== "active" ? "font-mono" : ""}`}>{state === "active" ? "ACTIVE NOW" : i === 5 && done ? "Done" : time}</span>
                  </div>
                  <span className={`${state === "active" ? "font-body text-body text-on-surface font-medium mt-0.5" : `font-label-sm text-label-sm ${subc || "text-on-surface-variant"}`}`}>{sub}</span>
                </div>
              );
            })}
          </div>
        </Card>

        <Card className="!rounded-xl p-space-md flex flex-col gap-space-sm" >
          <div id="map-view" className="flex items-center justify-between"><div className="flex items-center gap-space-xs"><Icon n="map" c="text-primary text-[20px]" /><h3 className="font-title-sm text-title-sm text-on-surface">Live Transit Corridor</h3></div><span className="font-label-sm text-label-sm text-secondary font-semibold">2.4 km to Belgachia Apex OT</span></div>
          <div className="w-full h-44 rounded-lg shadow-inner relative flex items-end p-space-sm bg-gradient-to-br from-[#e4e7e2] to-[#bfdbfe]">
            <div className="bg-surface-bright/95 backdrop-blur-md rounded-lg p-2 text-on-surface shadow-sm w-full flex items-center justify-between"><div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-secondary animate-ping" /><span className="font-body-medium text-body-medium font-semibold">Unit 04 at Site</span></div><span className="font-label-sm text-label-sm text-on-surface-variant font-mono">ETA Belgachia: 8m</span></div>
          </div>
        </Card>
      </div>

      <div className="sticky bottom-0 z-40 bg-surface-bright/95 backdrop-blur-lg shadow-[0_-4px_16px_rgba(0,0,0,0.06)] px-margin py-3 flex flex-col gap-2">
        <button onClick={advance} disabled={done} className={`w-full text-on-primary py-3 px-4 rounded-lg font-body-medium text-body-medium flex items-center justify-center gap-2 shadow-sm transition-colors ${done ? "bg-secondary" : "bg-primary hover:bg-on-primary-container"}`}>
          <Icon n={done ? "done_all" : "check_circle"} c="text-[20px]" /><span>{done ? "Stage 07 Activated • Moving to Transit" : "Complete Stage 06 & Secure in Ambulance →"}</span>
        </button>
        <div className="grid grid-cols-2 gap-2">
          <button className="bg-surface-container hover:bg-surface-dim text-on-surface py-2.5 px-3 rounded-lg font-label text-label flex items-center justify-center gap-1.5"><Icon n="add_a_photo" c="text-[18px]" /><span>Upload Photo</span></button>
          <button className="bg-secondary-container hover:bg-secondary hover:text-on-secondary text-on-secondary-container py-2.5 px-3 rounded-lg font-label text-label flex items-center justify-center gap-1.5"><Icon n="notification_important" c="text-[18px]" /><span>Alert Belgachia OT</span></button>
        </div>
      </div>
    </div>
  );
}

/* --------------------------------- app --------------------------------- */
function RescueMobileApp() {
  const [screen, setScreen] = useState("home");
  const [from, setFrom] = useState("home");

  // Loads the fonts and Material Symbols used by this view.
  useEffect(() => {
    const add = (href) => { if (!document.querySelector(`link[href="${href}"]`)) { const l = document.createElement("link"); l.rel = "stylesheet"; l.href = href; document.head.appendChild(l); } };
    add("https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap");
    add("https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200");
  }, []);

  const go = (s) => { setScreen(s); window.scrollTo(0, 0); };
  const open = () => { setFrom(screen); go("details"); };
  const stack = screen === "details";
  const soon = (l) => <div className="p-10 text-center text-on-surface-variant font-body">{l} is not part of this demo yet. Use Home, Cases or Map.</div>;

  return (
    <div className="engions-mobile min-h-screen bg-stone-300">
      <style>{CSS}</style>
      <div className="relative w-full max-w-[430px] mx-auto min-h-screen bg-surface font-body text-on-surface antialiased">
        <Header onBack={stack ? () => go(from) : null} />
        <main className={`flex flex-col relative w-full bg-surface min-h-screen ${stack ? "pt-16" : "pt-28 pb-20"}`}>
          {screen === "home" && <Home open={open} />}
          {screen === "cases" && <Cases open={open} />}
          {screen === "map" && <MapView open={open} />}
          {screen === "details" && <Details />}
          {screen === "teams" && soon("Teams")}
          {screen === "more" && soon("More")}
        </main>
        {!stack && <BottomNav screen={screen} go={go} />}
      </div>
    </div>
  );
}

return RescueMobileApp;
})();

/* =============================== ENTRY ================================ */
export default function Engions() {
  const isMobile = useIsMobile();
  return isMobile ? <MobileEngions /> : <DesktopEngions />;
}

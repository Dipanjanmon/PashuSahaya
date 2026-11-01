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

const G = "#164430"; // clinic green
const GD = "#0f3323";

/* ----------------------------- data ----------------------------- */
const nav = [
  { group: "Clinical Operations", items: [
    { label: "Dashboard", icon: LayoutDashboard, active: true },
    { label: "Assigned Cases", icon: ClipboardList, badge: 5, badgeColor: "#2f6fd6" },
    { label: "Animal Records", icon: PawPrint },
    { label: "Veterinary Visits", icon: Stethoscope },
    { label: "Treatment Records", icon: FileText },
    { label: "Prescriptions", icon: Pill },
    { label: "Vaccination Registry", icon: Syringe },
  ]},
  { group: "Diagnostics & Lab", items: [
    { label: "Diagnostic Reports", icon: FlaskConical, badge: 2, badgeColor: "#d9822b" },
    { label: "Samples & Pathology", icon: Microscope },
  ]},
  { group: "Field & Network", items: [
    { label: "Rescue Coordination", icon: Siren },
    { label: "Public Health Advisories", icon: Megaphone },
  ]},
];
const utility = [
  { label: "Telemetry Alerts", icon: Activity },
  { label: "Dr. Profile (VCI Reg)", icon: IdCard },
  { label: "System Settings", icon: Settings },
  { label: "Sign Out", icon: LogOut },
];

const stats = [
  { label: "Assigned Cases", tag: "+3 today", tagStyle: "bg-emerald-50 text-emerald-700", value: "14", note: "Active in Ward Queue" },
  { label: "Urgent Cases", tag: "Immediate Review", tagStyle: "bg-red-100 text-red-700", value: "03", note: "Critical Triage Alerts", red: true },
  { label: "Today's Visits & Rounds", tag: "4 of 8 Done", tagStyle: "bg-stone-100 text-stone-600", value: "08", note: "4 completed • 4 pending" },
  { label: "Pending Reports & Labs", tag: "Awaiting Sign-off", tagStyle: "bg-amber-50 text-amber-700", value: "05", note: "2 pathology • 3 radiology" },
];

const critical = [
  {
    id: "PS-2026-01482", species: "Canine (Indie Stray)", badge: "CODE RED", badgeStyle: "bg-red-600 text-white",
    icon: AlertTriangle, iconBox: "bg-red-50 text-red-600",
    condition: "Compound tibia-fibula fracture with severe active arterial hemorrhage. Secondary hypovolemic shock.",
    meta: [[MapPin, "Shyambazar 5-Point Crossing, Ward 12"], [Building2, "Unit: Belgharia Triage Unit 04"]],
    status: "Status: In Transit (ETA 8 mins)", statusStyle: "text-stone-700", StatusIcon: Clock,
    action: { label: "Open Urgent Dossier & Prep OT", icon: ShieldPlus, style: "bg-red-600 text-white border-red-600" },
  },
  {
    id: "PS-2026-01509", species: "Bovine (Indigenous Gir Cow)", badge: "URGENT FIELD ALERT", badgeStyle: "bg-amber-50 text-amber-700 border border-amber-300",
    icon: Bell, iconBox: "bg-amber-50 text-amber-600",
    condition: "Deep basal horn avulsion laceration, active myiasis (Maggot Wound Grade 2), mild pyrexia.",
    meta: [[MapPin, "VIP Road, Kestopur Bridge"], [User, "Assigned: Dr. Suniti Sen (Lead)"]],
    status: "Status: Field Stabilization Complete", statusStyle: "text-blue-700", StatusIcon: CheckCircle2,
    action: { label: "Review Telemetry & Prescribe", icon: FileText, style: "bg-white text-stone-800 border-stone-300" },
  },
  {
    id: "PS-2026-01514", species: "Feline (Domestic Cat)", badge: "TOXICOSIS", badgeStyle: "bg-red-600 text-white",
    icon: Droplets, iconBox: "bg-red-50 text-red-600",
    condition: "Suspected ethylene glycol ingestion; hypothermic (96.4°F), anuric, metabolic acidosis.",
    meta: [[MapPin, "CIT Road Scheme IV-M"], [Building2, "Salt Lake Poly OPD Desk"]],
    status: "Status: In ICU Cage 02", statusStyle: "text-amber-600", StatusIcon: Activity,
    action: { label: "View Stat Blood Gas Lab", icon: FlaskConical, style: "bg-[#164430] text-white border-[#164430]" },
  },
];

const cases = [
  { id: "PS-2026-01482", species: "Canine", breed: "Street Dog", loc: "Shyambazar, W-12", cond: "Paw trauma & o...", pri: "Critical", status: "In Transit" },
  { id: "PS-2026-01509", species: "Bovine", breed: "Gir Cow", loc: "VIP Road N-bound", cond: "Deep horn lacer...", pri: "Urgent", status: "Stabilized" },
  { id: "PS-2026-01465", species: "Canine", breed: "Indie Stray", loc: "Baghbazar Circular Rail", cond: "Sarcoptic mang...", pri: "Routine", status: "OPD Follow-up" },
  { id: "PS-2026-01422", species: "Caprine", breed: "Bengal Goat", loc: "Rajarhat Main Rd", cond: "Ruminal tympan...", pri: "Urgent", status: "Observation" },
  { id: "PS-2026-01398", species: "Avian", breed: "Black Kite", loc: "Salt Lake Sector 1", cond: "Manja laceratio...", pri: "Normal", status: "Rehabilitation" },
];
const priStyle = {
  Critical: "bg-red-50 text-red-600 border-red-200",
  Urgent: "bg-amber-50 text-amber-700 border-amber-200",
  Routine: "bg-stone-50 text-stone-600 border-stone-200",
  Normal: "bg-stone-50 text-stone-600 border-stone-200",
};
const statusStyle = { Stabilized: "text-blue-700", Observation: "text-amber-600" };

const schedule = [
  { time: "08:30 AM", state: "Done", title: "Veterinary Inpatient Rounds", desc: "Salt Lake Polyclinic Ward 3: 6 canines examined, post-op dressings changed.", icon: CheckCircle2 },
  { time: "10:15 AM", state: "Done", title: "Case Review & Tele-Triage", desc: "KMC Ward 12 rapid response telephone briefing with Dr. A. Roy.", icon: CheckCircle2 },
  { time: "12:00 PM", state: "ACTIVE", title: "Diagnostic Report Sign-off", desc: "3 hemograms & 1 fungal culture swab from Belgharia Ward.", icon: CircleDot, active: true },
  { time: "02:30 PM", state: "Upcoming", title: "Scheduled Minor Surgery", desc: "Wound debridement & pin fixation for Case #PS-2026-01482.", icon: Clock },
  { time: "04:00 PM", state: "Scheduled", title: "Anti-Rabies Outreach Review", desc: "Quarterly ward coverage review with Animal Husbandry Inspector.", icon: CalendarDays },
  { time: "05:30 PM", state: "Scheduled", title: "Mobile Vet Dispatch", desc: "Gaushala field inspection along Nadia rural fringe corridor.", icon: Truck },
];

const records = [
  { tag: "IN-WB-2026-8812", species: "Bovine", breed: "Gir Cow", owner: "Nadia Rural Dairy Co-op", dx: "Bovine Mastitis (Subclinical)", visit: "22 Oct 2026", by: "Dr. Sen", next: "5-day Ceftiofur course ..." },
  { tag: "IN-WB-2026-7490", species: "Canine", breed: "Indie Stray", owner: "Arjun Mukherjee (Civic Feeder)", dx: "Post-Rabies Prophylaxis & Castration", visit: "19 Oct 2026", by: "OPD-2", next: "Suture removal & notch..." },
  { tag: "IN-WB-2026-6104", species: "Caprine", breed: "Bengal Goat", owner: "Bikash Mondal (Livestock)", dx: "Enterotoxaemia prophylaxis", visit: "15 Oct 2026", by: "Field Camp", next: "Booster dose due in 14 ..." },
  { tag: "IN-WB-2026-9031", species: "Equine", breed: "Carriage Horse", owner: "Mohammed Salim (Hastings)", dx: "Tendon strain & hoof thrush", visit: "24 Oct 2026", by: "ER Desk", next: "CuSO4 bath & immobili..." },
];

/* --------------------------- components --------------------------- */
function Sidebar() {
  const Item = ({ it }) => (
    <button
      className={`w-full flex items-center gap-3 px-3 py-2 rounded-md text-[13px] text-left transition-colors ${
        it.active ? "bg-white/15 text-white font-medium" : "text-emerald-50/80 hover:bg-white/10"
      }`}
    >
      <it.icon size={15} strokeWidth={1.75} />
      <span className="flex-1">{it.label}</span>
      {it.badge && (
        <span className="text-[10px] font-semibold text-white rounded-full w-5 h-5 grid place-items-center" style={{ background: it.badgeColor }}>
          {it.badge}
        </span>
      )}
    </button>
  );
  const Label = ({ children }) => (
    <div className="px-3 pt-5 pb-2 text-[10px] tracking-widest uppercase text-emerald-100/50">{children}</div>
  );
  return (
    <aside className="hidden lg:flex w-[260px] shrink-0 flex-col justify-between text-white" style={{ background: G }}>
      <div className="p-4">
        <div className="flex items-center gap-3 pb-4 border-b border-white/10">
          <div className="w-9 h-9 rounded-lg bg-white/10 grid place-items-center"><PawPrint size={18} /></div>
          <div className="leading-tight">
            <div className="text-[17px] font-semibold">PashuSahay</div>
            <div className="text-[9px] tracking-wider text-emerald-100/60 uppercase">Clinical Portal • VCI / DAHD</div>
          </div>
        </div>
        {nav.map((g) => (
          <div key={g.group}>
            <Label>{g.group}</Label>
            <div className="space-y-0.5">{g.items.map((it) => <Item key={it.label} it={it} />)}</div>
          </div>
        ))}
      </div>
      <div className="p-4 border-t border-white/10">
        <Label>Utility & System</Label>
        <div className="space-y-0.5">{utility.map((it) => <Item key={it.label} it={it} />)}</div>
      </div>
    </aside>
  );
}

function TopBar() {
  return (
    <header className="flex flex-wrap items-center justify-between gap-3 px-6 py-3 bg-white border-b border-stone-200 text-[12px] text-stone-600">
      <div className="flex items-center gap-2 flex-wrap">
        <span>Home / Clinical Gateway /</span>
        <span className="font-medium text-stone-800">Veterinary Dashboard</span>
        <span className="flex items-center gap-1.5 px-2 py-1 rounded-full border border-stone-200 text-[11px]">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" /> State Grid Synced (08s ago)
        </span>
        <span className="flex items-center gap-1.5 px-2 py-1 rounded-full bg-red-50 text-red-600 text-[11px] font-medium">
          <Siren size={12} /> Triage Hotline 1962
        </span>
      </div>
      <div className="flex items-center gap-3">
        <Search size={15} />
        <div className="text-right leading-tight">
          <div className="font-medium text-stone-800">Dr. Suniti Sen, B.V.Sc & A.H., M.V.Sc</div>
          <div className="text-[10px] text-stone-500">Sr. Veterinary Officer • Reg #VCI-WB-2018-0941</div>
        </div>
        <div className="w-8 h-8 rounded-full grid place-items-center text-white" style={{ background: G }}><User size={15} /></div>
      </div>
    </header>
  );
}

function Stats() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 bg-white border border-stone-200 rounded-lg divide-y sm:divide-y-0 xl:divide-x divide-stone-200">
      {stats.map((s) => (
        <div key={s.label} className="p-5 flex flex-col justify-between min-h-[100px]">
          <div className="flex items-start justify-between gap-2">
            <span className="text-[11px] tracking-wide uppercase text-stone-500">{s.label}</span>
            <span className={`text-[10px] px-2 py-0.5 rounded ${s.tagStyle}`}>{s.tag}</span>
          </div>
          <div className="flex items-baseline gap-2 mt-4">
            <span className={`text-[30px] font-semibold leading-none ${s.red ? "text-red-600" : "text-stone-900"}`}>{s.value}</span>
            <span className="text-[12px] text-stone-500">{s.note}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

function CriticalPanel() {
  return (
    <section className="rounded-lg border border-red-200 bg-white overflow-hidden">
      <div className="flex items-center justify-between px-5 py-3 bg-red-50 border-b border-red-200">
        <div className="flex items-center gap-2 text-[14px] font-medium text-red-800">
          <AlertTriangle size={16} /> Critical Priority Triage & Emergency Cases (Action Required)
        </div>
        <div className="hidden sm:flex items-center gap-1.5 text-[10px] font-semibold tracking-wide text-red-700 uppercase">
          <span className="w-1.5 h-1.5 rounded-full bg-red-600" /> High latency protocol active
        </div>
      </div>
      <div className="divide-y divide-stone-200">
        {critical.map((c) => (
          <div key={c.id} className="flex flex-col md:flex-row md:items-center gap-4 px-5 py-4">
            <div className={`w-9 h-9 shrink-0 rounded-md grid place-items-center ${c.iconBox}`}><c.icon size={16} /></div>
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2 text-[13px]">
                <span className="font-medium text-stone-900">Case #{c.id}</span>
                <span className="text-[10px] px-2 py-0.5 rounded border border-stone-300 text-stone-600">{c.species}</span>
                <span className={`text-[10px] font-semibold px-2 py-0.5 rounded ${c.badgeStyle}`}>{c.badge}</span>
              </div>
              <p className="mt-1 text-[13px] text-stone-700"><span className="text-red-600 font-medium">Condition:</span> {c.condition}</p>
              <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2 text-[11px] text-stone-600">
                {c.meta.map(([Icon, t]) => (
                  <span key={t} className="flex items-center gap-1.5"><Icon size={12} />{t}</span>
                ))}
              </div>
              <div className={`flex items-center gap-1.5 mt-1.5 text-[11px] ${c.statusStyle}`}><c.StatusIcon size={12} />{c.status}</div>
            </div>
            <button className={`shrink-0 flex items-center gap-2 px-4 py-2 rounded-md border text-[13px] font-medium hover:opacity-90 ${c.action.style}`}>
              <c.action.icon size={14} /> {c.action.label}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

function CasesTable() {
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState("All Statuses");
  const statuses = ["All Statuses", ...new Set(cases.map((c) => c.status))];
  const rows = useMemo(
    () =>
      cases.filter(
        (c) =>
          (filter === "All Statuses" || c.status === filter) &&
          `${c.id} ${c.species} ${c.breed} ${c.cond} ${c.loc}`.toLowerCase().includes(q.toLowerCase())
      ),
    [q, filter]
  );
  return (
    <section className="bg-white border border-stone-200 rounded-lg overflow-hidden">
      <div className="flex flex-wrap items-start justify-between gap-3 p-5">
        <div>
          <h2 className="text-[17px] font-medium text-stone-900 leading-snug">Assigned Cases —<br />Clinical Ledger</h2>
          <p className="text-[11px] text-stone-500 mt-1 max-w-[220px]">Active caseload under supervisory watch of Dr. Suniti Sen</p>
        </div>
        <div className="flex gap-2">
          <label className="flex items-center gap-2 px-3 py-2 border border-stone-200 rounded-md text-[12px] bg-stone-50 w-52">
            <Search size={13} className="text-stone-400" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Filter ID, species, symptom..." className="bg-transparent outline-none w-full" />
          </label>
          <select value={filter} onChange={(e) => setFilter(e.target.value)} className="px-3 py-2 border border-stone-200 rounded-md text-[12px] bg-stone-50">
            {statuses.map((s) => <option key={s}>{s}</option>)}
          </select>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-[12px] text-left">
          <thead>
            <tr className="bg-stone-50 border-y border-stone-200 text-[10px] uppercase text-stone-500">
              {["Case ID", "Animal Species", "Location", "Condition", "Priority", "Status"].map((h) => (
                <th key={h} className="px-4 py-2.5 font-medium">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100">
            {rows.map((c) => (
              <tr key={c.id} className="hover:bg-stone-50">
                <td className="px-4 py-3 font-medium text-stone-900 whitespace-nowrap">{c.id}</td>
                <td className="px-4 py-3">{c.species}<div className="text-[10px] text-stone-500">({c.breed})</div></td>
                <td className="px-4 py-3 text-stone-700">{c.loc}</td>
                <td className="px-4 py-3 text-stone-800">{c.cond}</td>
                <td className="px-4 py-3">
                  <span className={`text-[10px] font-medium px-2 py-1 rounded border ${priStyle[c.pri]}`}>{c.pri}</span>
                </td>
                <td className={`px-4 py-3 ${statusStyle[c.status] || "text-stone-700"}`}>{c.status}</td>
              </tr>
            ))}
            {!rows.length && (
              <tr><td colSpan={6} className="px-4 py-8 text-center text-stone-500">No cases match this filter. Clear the search or choose All Statuses.</td></tr>
            )}
          </tbody>
        </table>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3 border-t border-stone-200 text-[11px] text-stone-500">
        <span>Showing {rows.length} of 14 assigned cases in current duty rotation</span>
        <button className="flex items-center gap-2 text-stone-800 hover:underline"><Download size={13} /> Download Ledger Gazette (CSV)</button>
        <div className="flex items-center gap-2">
          <button className="p-1.5 border border-stone-200 rounded" aria-label="Previous page"><ChevronLeft size={12} /></button>
          <span>Page 1 of 3</span>
          <button className="p-1.5 border border-stone-200 rounded" aria-label="Next page"><ChevronRight size={12} /></button>
        </div>
      </div>
    </section>
  );
}

function Schedule() {
  return (
    <aside className="bg-white border border-stone-200 rounded-lg">
      <div className="flex items-center justify-between p-5 border-b border-stone-200">
        <div>
          <h2 className="text-[15px] font-medium text-stone-900">Today's Clinical Schedule</h2>
          <p className="text-[11px] text-stone-500 mt-0.5">Friday, 24 October 2026</p>
        </div>
        <span className="text-[10px] px-2 py-1 rounded bg-stone-100 text-stone-600">On Duty</span>
      </div>
      <ol className="p-5 space-y-4">
        {schedule.map((s) => (
          <li key={s.time} className="flex gap-3">
            <div className={`w-6 h-6 shrink-0 rounded-full grid place-items-center ${
              s.active ? "text-white" : s.state === "Done" ? "bg-emerald-50 text-emerald-600" : "bg-stone-50 text-stone-400 border border-stone-200"
            }`} style={s.active ? { background: G } : undefined}>
              <s.icon size={13} />
            </div>
            <div className={`flex-1 ${s.active ? "border border-stone-200 rounded-md p-3 bg-stone-50 -mt-1" : ""}`}>
              <div className="flex items-center justify-between text-[11px] text-stone-500">
                <span className="font-medium text-stone-700">{s.time}</span>
                <span className={s.active ? "text-[9px] font-semibold px-1.5 py-0.5 rounded bg-stone-200 text-stone-700" : ""}>{s.state}</span>
              </div>
              <div className="text-[13px] font-medium text-stone-900 mt-0.5">{s.title}</div>
              <p className="text-[11px] text-stone-500 mt-0.5 leading-snug">{s.desc}</p>
            </div>
          </li>
        ))}
      </ol>
    </aside>
  );
}

function Registry() {
  return (
    <section className="bg-white border border-stone-200 rounded-lg overflow-hidden">
      <div className="flex flex-wrap items-start justify-between gap-3 p-5">
        <div>
          <h2 className="text-[17px] font-medium text-stone-900">Recent Animal Health Records & Patient Registry</h2>
          <p className="text-[11px] text-stone-500 mt-1">Validated clinical histories, microchip IDs, and ongoing pharmacological regimens</p>
        </div>
        <div className="flex flex-col gap-2">
          <label className="flex items-center gap-2 px-3 py-2 border border-stone-200 rounded-md text-[12px] bg-stone-50 w-60">
            <Search size={13} className="text-stone-400" />
            <input placeholder="Microchip #, Tag ID, or Owner..." className="bg-transparent outline-none w-full" />
          </label>
          <select className="px-3 py-2 border border-stone-200 rounded-md text-[12px] bg-stone-50 w-40">
            <option>All Species</option><option>Bovine</option><option>Canine</option><option>Caprine</option><option>Equine</option>
          </select>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-[12px] text-left">
          <thead>
            <tr className="bg-stone-50 border-y border-stone-200 text-[10px] uppercase text-stone-500">
              {["Animal ID / Tag #", "Species & Breed", "Caretaker / Reporter", "Primary Diagnosis", "Last Clinical Visit", "Next Action / Regimen", "Dossier"].map((h) => (
                <th key={h} className="px-4 py-2.5 font-medium">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100">
            {records.map((r) => (
              <tr key={r.tag} className="hover:bg-stone-50">
                <td className="px-4 py-4 font-medium text-stone-900 whitespace-nowrap">{r.tag}</td>
                <td className="px-4 py-4">{r.species}<div className="text-[10px] text-stone-500">({r.breed})</div></td>
                <td className="px-4 py-4 text-stone-700">{r.owner}</td>
                <td className="px-4 py-4 text-stone-800">{r.dx}</td>
                <td className="px-4 py-4 whitespace-nowrap">{r.visit}<div className="text-[10px] text-stone-500">({r.by})</div></td>
                <td className="px-4 py-4 text-stone-700">{r.next}</td>
                <td className="px-4 py-4">
                  <button className="px-3 py-1.5 border border-stone-300 rounded text-[11px] text-stone-700 hover:bg-stone-100">Medical Record</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3 border-t border-stone-200 bg-stone-50 text-[11px] text-stone-500">
        <span className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
          Total active registered animals in jurisdiction: <b className="text-stone-700">3,428</b> • Fully synced with National INAPH Database
        </span>
        <span>Displaying latest 4 admissions</span>
        <button className="flex items-center gap-1.5 text-stone-800 font-medium hover:underline">View Complete Master Registry <ArrowRight size={12} /></button>
      </div>
    </section>
  );
}

/* ----------------------------- page ----------------------------- */
function VeterinaryDashboard() {
  return (
    <div className="flex min-h-screen text-stone-800" style={{ background: "#f6f5f1", fontFamily: "'Inter', system-ui, sans-serif" }}>
      <Sidebar />
      <div className="flex-1 min-w-0 flex flex-col">
        <TopBar />
        <main className="p-6 space-y-5 max-w-[1200px] w-full">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-3">
                <h1 className="text-[22px] font-semibold text-stone-900">Veterinary Clinical Dashboard</h1>
                <span className="text-[10px] px-2 py-0.5 border border-stone-300 rounded bg-white text-stone-600">Ward 1–28 Grid</span>
              </div>
              <p className="text-[12px] text-stone-500 mt-1 max-w-md">
                Inpatient triage, surgical schedule, diagnostic reviews, and assigned field emergency cases across Kolkata & North 24 Parganas.
              </p>
            </div>
            <div className="flex gap-2">
              <button className="flex items-center gap-2 px-4 py-2 bg-white border border-stone-300 rounded-md text-[13px] hover:bg-stone-50">
                <Printer size={14} /> Export Daily Registry (PDF)
              </button>
              <button className="flex items-center gap-2 px-4 py-2 rounded-md text-[13px] text-white font-medium hover:opacity-90" style={{ background: G }}>
                <Plus size={14} /> New Clinical Intake / Tele-Triage
              </button>
            </div>
          </div>

          <Stats />
          <CriticalPanel />

          <div className="grid grid-cols-1 xl:grid-cols-[1fr_340px] gap-5 items-start">
            <CasesTable />
            <Schedule />
          </div>

          <Registry />
        </main>
      </div>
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
  return isMobile ? <MobileVeterinary /> : <DesktopVeterinary />;
}

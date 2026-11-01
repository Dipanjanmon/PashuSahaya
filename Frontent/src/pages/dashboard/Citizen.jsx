import { useState, useEffect } from "react";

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

/* ---------- Data ---------- */
const NAV = ["Dashboard", "Report Animal", "My Cases", "Nearby Services", "Veterinary Services", "Rescue Network", "Advisories", "Notifications", "Profile", "Help & Support"];

const SERVICES = [
  ["📷", "Report Animal", "Submit immediate geo-tagged incident report"],
  ["📍", "Track Case", "Follow live clinical stage, ambulance ETA, and more"],
  ["🏥", "Nearby Veterinary", "Locate government polyclinics, dispensaries"],
  ["🤝", "Rescue Support", "Contact verified local SPCA, KMC squads and NGOs"],
  ["🩺", "Animal Health", "Rabies protocols, first-aid SOPs, bite care"],
  ["☎", "Emergency Contacts", "State 24x7 helpline 1962, municipal control room"],
];

const CASES = [
  { id: "PS-2026-01482", animal: "Canine (Indie Stray)", note: "Hind paw trauma / mobility loss", place: "Shyambazar 5-Point Crossing", near: "Near Tram Depot, Ward 12", when: "Today, 08:30 AM", src: "Telemetry GPS Lock", status: "Rescue In Progress", tone: "a", unit: "Field Response Unit 04", team: "Salt Lake SPCA Division", cta: "Track" },
  { id: "PS-2026-01509", animal: "Bovine (Indigenous Cow)", note: "Deep horn laceration / stable", place: "VIP Road Near Kestopur Bridge", near: "Northbound Service Lane", when: "Yesterday, 04:15 PM", src: "Citizen Photo Upload", status: "✓ Under Veterinary Care", tone: "b", unit: "Belgharia Triage Squad", team: "Dr. Amitava Roy (V.O.)", cta: "View" },
];

const STEPS = [
  ["08:30 AM", "1. Report Submitted & Logged", "Incident logged via citizen mobile portal. Automatic GPS fix Shyambazar 5–Point, Ward 12."],
  ["08:34 AM", "2. Telemetry Triaged (Severity Grade 2)", "Photo analysis flagged laceration and mobility impairment. Triage Officer Dr. S. Sen approved ambulance dispatch."],
  ["08:42 AM", "3. Mobile Animal Ambulance Dispatched", "Unit 04 (Salt Lake SPCA) rerouted from Ultadanga junction. Driver: T. Ghosh."],
  ["09:05 AM", "4. Field Responder On-Site & Stabilized", "Responder Arjun Mukherjee applied sterile wound irrigation and antiseptic compression bandage on left paw."],
  ["09:25 AM", "5. Transit to State Polyclinic (Current Stage)", "En route to Salt Lake State Veterinary Polyclinic. Telemetry odometer tracking ETA: 12 minutes.", true],
];

const ADVISORY = [
  ["Mandatory Anti-Rabies Drives:", "Free civic vaccination drives are underway in Wards 1 to 32. Registered citizen caregivers may present street packs without prior appointment."],
  ["Emergency Post-Bite Washing:", "Immediately flush bite or scratch wounds with vigorous running water and carbolic or alkaline soap for at least 15 minutes before reporting to nodal hospital."],
  ["Symptomatic Stray Reporting:", "Log an emergency ticket or contact 1962 if an animal demonstrates acute aerophobia, hypersalivation, jaw paralysis, or erratic biting behaviour."],
];

const FACILITIES = [
  { name: "Salt Lake State Veterinary Polyclinic", badge: "1.8 km", l1: "HC Block, Sector III • 24x7 Emergency Trauma, X-Ray & Surgical Desk", ok: "3 Surgeons On Duty", l2: "Ambulance Bay Active", acts: [["📞 033-2337-4102"]] },
  { name: "Beleghata Municipal Animal Ward", badge: "3.2 km", l1: "CIT Road Scheme IV-M • OPD, Sterilization & Anti-Rabies Dispensary", l2: "Open till 08:00 PM  •  Ward 33 Desk", acts: [["Call"]] },
  { name: "Belgachia Veterinary University Hospital", badge: "4.5 km", l1: "WBUAFS Campus, Kshudiram Bose Sarani • 24x7 Critical ICU & Diagnostics", ok: "Apex Referral Unit", l2: "Large Animal Facility", acts: [["Call"]] },
];

const RESCUE = [
  { name: "District SPCA Emergency Squad", badge: "Priority Triage", l1: "North Division Operations • 2 Rapid Ambulances on active road roster", l2: "Avg Response: 18 mins  •  Canine & Feline Rescue", acts: [["Call 1962", true], ["Dispatch"]] },
  { name: "Compassion Animal Welfare Society", badge: "NGO #0412", l1: "Dum Dum Road Base • Stray Rehabilitation & Post-Operative Shelter Facility", l2: "Shelter Capacity: 80%  •  On-Site Vet", acts: [["Call"], ["Directory"]] },
  { name: "Kamdhenu Bovine Care Trust", badge: "Reg #8819", l1: "Rajarhat Gaushala • Hydraulic Transit Crane Van available for bovine rescues", ok: "Heavy Animal Unit", l2: "Trauma Lift Equipped", acts: [["Call"], ["Directory"]] },
];

/* ---------- Small pieces ---------- */
const Btn = ({ children, rust, sm, ...p }) => (
  <button className={`btn${rust ? " rust" : ""}${sm ? " sm" : ""}`} {...p}>{children}</button>
);

const Card = ({ title, aside, children, className = "" }) => (
  <section className={`card ${className}`}>
    {title && (
      <div className="ch">
        <span>{title}</span>
        {aside && <small>{aside}</small>}
      </div>
    )}
    {children}
  </section>
);

const Row = ({ item, tagClass }) => (
  <div className="row">
    <div>
      <b>{item.name} <span className={tagClass}>{item.badge}</span></b>
      <small>{item.l1}</small>
      <small>{item.ok && <span className="ok">● {item.ok} &nbsp;</span>}{item.l2}</small>
    </div>
    <div className="acts">
      {item.acts.map(([label, rust]) => <Btn key={label} sm rust={rust}>{label}</Btn>)}
    </div>
  </div>
);

/* ---------- Page ---------- */
function DesktopDashboard() {
  const [active, setActive] = useState("Dashboard");

  return (
    <div className="ps">
      <style>{CSS_PS}</style>
      <div className="app">
        <aside>
          <div className="logo"><i>🐾</i><span>PashuSahay</span></div>
          {NAV.map((n) => (
            <a key={n} href="#" className={`nav${n === active ? " on" : ""}`} onClick={(e) => { e.preventDefault(); setActive(n); }}>{n}</a>
          ))}
          <div className="foot">
            <a href="#">Settings</a><a href="#">Accessibility</a><a href="#">Sign Out</a>
            <div className="legal">Ministry of Fisheries, Animal Husbandry & Dairying<br />Govt. of India Initiative © 2024</div>
          </div>
        </aside>

        <div>
          <header>
            <span className="crumb">Home / <b>Portal</b></span>
            <span className="loc">📍 Kolkata Municipal Corp, WB</span>
            <span className="search">Search case ID, tag or ward…</span>
            <span className="lang">EN | বাংলা | हिन्दी</span>
            <div className="user"><span className="av" /><div><b>Rahul Mukherjee</b>Citizen Responder</div></div>
          </header>

          <main>
            <div className="top">
              <div>
                <span className="tag">● CIVIC RESPONSE PORTAL</span>{" "}
                <span className="muted sm12">Govt. of West Bengal • ARDD</span>
                <h1>Citizen Dashboard</h1>
                <div className="muted">Report, track, and access immediate animal welfare and emergency telemetry services.</div>
              </div>
              <div className="flex"><Btn>📞 Helpline 1962</Btn><Btn rust>✱ Report Emergency</Btn></div>
            </div>

            <div className="bar">
              <span><b>Jurisdiction:</b> Kolkata Municipal Corp (Wards 1–28)</span>
              <span><b>State Grid:</b> Active Telemetry (42 Units Deployed)</span>
              <span>Synced: 2 mins ago</span>
              <span>KMC Control Room: Active</span>
              <span className="tag">Triage Tier-1</span>
            </div>

            <Card title="EMERGENCY & WELFARE SERVICE DIRECTORY" aside="Direct State & Municipal Gateway">
              <div className="dir">
                {SERVICES.map(([icon, t, d]) => (
                  <a key={t} href="#"><span className="ico">{icon}</span><div><b>{t} →</b><span>{d}</span></div></a>
                ))}
              </div>
            </Card>

            <Card>
              <div className="ch">
                <span>My Active Cases <span className="tag">{CASES.length} Active Inquiries</span></span>
                <a href="#" className="link">View Complete Case History ›</a>
              </div>
              <div className="scroll">
                <table>
                  <thead>
                    <tr>{["Case ID", "Animal", "Incident Location", "Reported", "Current Status", "Assigned Responder", ""].map((h) => <th key={h}>{h}</th>)}</tr>
                  </thead>
                  <tbody>
                    {CASES.map((c) => (
                      <tr key={c.id}>
                        <td><span className="id">{c.id}</span></td>
                        <td>{c.animal}<small>{c.note}</small></td>
                        <td>{c.place}<small>{c.near}</small></td>
                        <td>{c.when}<small>{c.src}</small></td>
                        <td><span className={`st ${c.tone}`}>{c.tone === "a" ? "● " : ""}{c.status}</span></td>
                        <td>{c.unit}<small className="ok">{c.team}</small></td>
                        <td><Btn sm rust={c.cta === "Track"}>{c.cta}</Btn></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>

            <div className="cols">
              <Card>
                <div className="ch">
                  <div>
                    Latest Case Telemetry — #PS-2026-01482
                    <small className="block">Canine (Indie Dog, Hind Paw Trauma) • Reported 08:30 AM • Zone: North Kolkata Sector 3</small>
                  </div>
                  <Btn rust sm>Transit to Polyclinic</Btn>
                </div>
                <div className="tl">
                  {STEPS.map(([time, title, body, cur]) => (
                    <div key={title} className={`step${cur ? " cur" : ""}`}>
                      <span className="dot">{cur ? "●" : "✓"}</span>
                      <div><b>{title}</b><p>{body}</p></div>
                      <time>{time}</time>
                    </div>
                  ))}
                </div>
                <div className="cap">
                  <div className="ph" />
                  <div>
                    <b>✓ Verified On-Site Telemetry Capture</b><br />
                    <span className="muted">Photographed at Shyambazar 5–Point by Responder Arjun Mukherjee (ID: KMC-VET-0982). Animal is alert, vitals non-critical.</span><br />
                    <code>GPS: 22.6028° N, 88.3719° E • Time: 09:12 AM IST</code>
                  </div>
                </div>
              </Card>

              <Card className="bul">
                <div className="hd">
                  <small>GOVERNMENT OF WEST BENGAL • ANIMAL RESOURCES DEV.</small>
                  <h3>Public Veterinary Advisory Bulletin</h3>
                </div>
                <div className="bd">
                  <span className="tag amber">Seasonal Disease Prevention Notice</span>
                  <h4>Pre-Monsoon Canine Rabies & Leptospirosis Protocols</h4>
                  <div className="muted sm12">Issued for civic compliance across Kolkata, Bidhannagar, and Howrah municipal zones in accordance with Animal Birth Control (ABC) Regulations.</div>
                  <ol>
                    {ADVISORY.map(([t, d]) => <li key={t}><b>{t}</b><span>{d}</span></li>)}
                  </ol>
                  <Btn style={{ width: "100%" }}>⬇ Download Official Gazette (PDF 1.2 MB)</Btn>
                  <div className="center"><a href="#" className="link">Locate Free Ward Vaccination Camp →</a></div>
                </div>
              </Card>
            </div>

            <div className="fac">
              <Card title="NEARBY VETERINARY FACILITIES" aside="Govt & Municipal Hubs">
                {FACILITIES.map((f) => <Row key={f.name} item={f} tagClass="km" />)}
              </Card>
              <Card title="EMPANELED RESCUE ORGANIZATIONS" aside="Verified State Partners">
                {RESCUE.map((r) => <Row key={r.name} item={r} tagClass="tag" />)}
              </Card>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}

/* ---------- Styles (scoped under .ps) ---------- */
const CSS_PS = `
.ps{--bg:#f6f7f9;--card:#fff;--ink:#1b2430;--mute:#5d6877;--line:#e3e7ee;--side:#eef1f5;--accent:#e9a84c;--accent-ink:#3a2500;--rust:#a8431f;--brown:#7a4d0a;--green:#1b7a34;--soft:#eef2fb;--chip:#fbe3d6;--chip-ink:#a8431f;--ok:#d6f5dc;
background:var(--bg);color:var(--ink);font:14px/1.45 Inter,system-ui,sans-serif}
@media(prefers-color-scheme:dark){.ps{--bg:#12161c;--card:#1b212a;--ink:#e8ecf2;--mute:#9aa6b6;--line:#2c3541;--side:#171c23;--soft:#222c3d;--chip:#4a2a1c;--chip-ink:#ffb594;--ok:#1d3d27;--green:#6fd08a}}
.ps *{box-sizing:border-box}.ps a{color:inherit;text-decoration:none}
.ps .app{display:grid;grid-template-columns:216px minmax(0,1fr);min-height:100vh}
.ps aside{background:var(--side);padding:16px 10px;display:flex;flex-direction:column;gap:2px;position:sticky;top:0;height:100vh}
.ps .logo{display:flex;align-items:center;gap:8px;font-weight:700;padding:4px 8px 18px}
.ps .logo i{width:30px;height:30px;border-radius:8px;background:#1d6b3a;display:grid;place-items:center;font-style:normal}
.ps .nav{padding:9px 12px;border-radius:8px;color:var(--mute)}
.ps .nav.on{background:var(--accent);color:var(--accent-ink);font-weight:600}
.ps .foot{margin-top:auto;font-size:12px;color:var(--mute);padding:8px 12px;border-top:1px solid var(--line)}
.ps .foot a{display:block;padding:6px 0}.ps .legal{margin-top:12px;font-size:11px}
.ps header{display:flex;flex-wrap:wrap;align-items:center;gap:14px;padding:10px 24px;background:var(--card);border-bottom:1px solid var(--line);position:sticky;top:0;z-index:5}
.ps .crumb{color:var(--mute)}.ps .crumb b{color:var(--ink);font-weight:500}
.ps .loc{background:var(--soft);border-radius:20px;padding:6px 12px;font-size:13px}
.ps .search{flex:1;max-width:340px;background:var(--bg);border:1px solid var(--line);border-radius:8px;padding:7px 12px;color:var(--mute)}
.ps .lang{margin-left:auto;font-size:13px;color:var(--mute)}
.ps .user{display:flex;gap:10px;align-items:center;font-size:12px;line-height:1.2}.ps .user b{font-size:13px;display:block}
.ps .av{width:36px;height:36px;border-radius:50%;background:var(--accent)}
.ps main{padding:20px 24px 40px;max-width:1180px}
.ps .tag{font-size:11px;font-weight:600;background:var(--chip);color:var(--chip-ink);border-radius:12px;padding:2px 9px;display:inline-block}
.ps .tag.amber{background:#fde8d2;color:var(--brown)}
.ps h1{font-size:28px;margin:6px 0 2px}
.ps .top{display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap;align-items:flex-start}
.ps .flex{display:flex;gap:10px}.ps .muted{color:var(--mute)}.ps .sm12{font-size:12px}.ps .block{display:block}.ps .center{text-align:center;margin-top:12px}
.ps .link{color:var(--rust);font-size:13px}
.ps .btn{border:1px solid var(--line);background:var(--soft);color:var(--ink);border-radius:8px;padding:9px 16px;font:600 13px Inter,system-ui,sans-serif;cursor:pointer}
.ps .btn.rust{background:var(--rust);color:#fff;border-color:var(--rust)}.ps .btn.sm{padding:6px 12px}
.ps .btn:focus-visible,.ps a:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.ps .bar{background:var(--soft);border-radius:10px;padding:12px 16px;margin:14px 0 22px;font-size:13px;display:flex;gap:20px;flex-wrap:wrap}
.ps .card{background:var(--card);border:1px solid var(--line);border-radius:10px;margin-bottom:22px;overflow:hidden}
.ps .ch{padding:14px 16px;display:flex;justify-content:space-between;align-items:center;gap:10px;border-bottom:1px solid var(--line);font-weight:600}
.ps .ch small{font-weight:400;color:var(--mute)}
.ps .dir{display:grid;grid-template-columns:repeat(3,1fr)}
.ps .dir a{padding:16px;display:flex;gap:12px;border-right:1px solid var(--line);border-bottom:1px solid var(--line)}
.ps .dir a:nth-child(3n){border-right:0}.ps .dir a:nth-last-child(-n+3){border-bottom:0}
.ps .dir b{display:block;font-size:13px}.ps .dir span{font-size:12px;color:var(--mute)}
.ps .ico{flex:none;width:38px;height:38px;border-radius:8px;background:var(--chip);display:grid;place-items:center}
.ps .scroll{overflow-x:auto}.ps table{width:100%;border-collapse:collapse;min-width:820px}
.ps th{text-align:left;font-size:11px;letter-spacing:.04em;background:var(--soft);padding:12px 14px;color:var(--mute);text-transform:uppercase}
.ps td{padding:16px 14px;border-top:1px solid var(--line);font-size:13px}
.ps td small,.ps .row small{display:block;color:var(--mute);font-size:12px}
.ps td small.ok{color:var(--green)}
.ps .id{font:12px ui-monospace,monospace;background:var(--soft);padding:3px 6px;border-radius:4px}
.ps .st{border-radius:6px;padding:5px 10px;font-weight:600;font-size:12px;white-space:nowrap}
.ps .st.a{background:var(--chip);color:var(--chip-ink)}.ps .st.b{background:var(--ok);color:var(--green)}
.ps .cols{display:grid;grid-template-columns:1.55fr 1fr;gap:22px;align-items:start}
.ps .tl{padding:8px 16px 16px}.ps .step{display:flex;gap:12px;padding:10px 0}
.ps .dot{flex:none;width:18px;height:18px;border-radius:50%;background:var(--green);color:#fff;font-size:11px;display:grid;place-items:center;margin-top:2px}
.ps .step.cur{background:var(--soft);border-radius:8px;padding:10px}.ps .step.cur .dot{background:var(--rust)}.ps .step.cur b{color:var(--rust)}
.ps .step p{margin:2px 0 0;color:var(--mute);font-size:12.5px}.ps .step b{font-size:13px}
.ps .step time{margin-left:auto;font:11px ui-monospace,monospace;color:var(--mute);white-space:nowrap}
.ps .cap{display:flex;gap:12px;background:var(--soft);border-radius:8px;padding:12px;margin:8px 16px 16px;font-size:12.5px}
.ps .cap code{font-size:11px;color:var(--mute)}
.ps .ph{flex:none;width:84px;height:68px;border-radius:6px;background:linear-gradient(135deg,#6a8f6a,#c9a66b)}
.ps .bul .hd{background:var(--brown);color:#fff;padding:18px}.ps .bul .hd small{opacity:.8;font-size:11px}
.ps .bul h3{margin:12px 0 0;font-size:15px}.ps .bul .bd{padding:16px}.ps .bul h4{margin:10px 0 4px;font-size:15px}
.ps .bul ol{margin:12px 0;padding-left:20px;font-size:13px}.ps .bul li{margin-bottom:10px}
.ps .bul li span{display:block;color:var(--mute);font-size:12px}
.ps .fac{display:grid;grid-template-columns:1fr 1fr;gap:22px}
.ps .row{padding:14px 16px;border-top:1px solid var(--line);display:flex;justify-content:space-between;gap:10px;font-size:12.5px}
.ps .row b{font-size:13.5px}.ps .acts{display:flex;gap:6px;align-items:center;flex:none}
.ps .km{background:var(--ok);color:var(--green);font-size:10.5px;padding:1px 6px;border-radius:4px;font-weight:600}
.ps .ok{color:var(--green);font-weight:600}
@media(max-width:980px){.ps .app{grid-template-columns:minmax(0,1fr)}.ps aside{display:none}.ps .cols,.ps .fac{grid-template-columns:1fr}.ps .dir{grid-template-columns:1fr 1fr}.ps .dir a{border-right:0!important;border-bottom:1px solid var(--line)!important}.ps .search,.ps .lang{display:none}}
@media(max-width:560px){.ps .dir{grid-template-columns:1fr}.ps main{padding:16px}.ps header{padding:10px 14px}}
`;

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
    </>
  );
}

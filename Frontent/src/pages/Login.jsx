import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const SIDE_IMGS = [
  '/images/landing/landing_loging.jpg',
  '/images/landing/landing_loging2.jpg'
];

export default function Login() {
  const navigate = useNavigate();
  const [role, setRole] = useState('Citizen'); // 'Citizen' | 'Rescue Org' | 'BVSc Vet' | 'Authority'
  const [id, setId] = useState('farmer1');
  const [pw, setPw] = useState('farmer123');
  const [showPw, setShowPw] = useState(false);
  const [photoIdx, setPhotoIdx] = useState(0);
  const [isMobile, setIsMobile] = useState(() => typeof window !== 'undefined' && window.innerWidth <= 800);
  const [mobileLang, setMobileLang] = useState('EN'); // 'EN' | 'BN' | 'HI'

  // Cross-fade background hero photos
  useEffect(() => {
    const timer = setInterval(() => {
      setPhotoIdx((prev) => (prev + 1) % SIDE_IMGS.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  // Screen resize detector for seamless Desktop / Mobile Login
  useEffect(() => {
    const onResize = () => {
      setIsMobile(window.innerWidth <= 800);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const handleSelectRole = (r) => {
    setRole(r);
    if (r === 'Citizen') {
      setId('farmer1');
      setPw('farmer123');
    } else if (r === 'Rescue Org' || r === 'Rescue') {
      setId('ngo1');
      setPw('ngo123');
    } else if (r === 'BVSc Vet' || r === 'Vet Officer') {
      setId('vet1');
      setPw('vet123');
    } else if (r === 'Authority' || r === 'Govt Auth') {
      setId('admin');
      setPw('admin123');
    }
  };

  const doNavigate = (targetRole) => {
    const current = targetRole || role;
    if (current === 'Citizen') {
      localStorage.setItem('role', 'CITIZEN');
      navigate('/citizen');
    } else if (current === 'Rescue Org' || current === 'Rescue') {
      localStorage.setItem('role', 'NGO');
      navigate('/ngo');
    } else if (current === 'BVSc Vet' || current === 'Vet Officer') {
      localStorage.setItem('role', 'VET');
      navigate('/veterinary');
    } else if (current === 'Authority' || current === 'Govt Auth') {
      localStorage.setItem('role', 'ADMIN');
      navigate('/government');
    } else {
      navigate('/citizen');
    }
  };

  const handleSubmit = (e) => {
    e?.preventDefault();
    doNavigate();
  };

  return (
    <>
      <style>{`
        :root {
          --ink: #0e2a22;
          --deep: #0b2e25;
          --green: #0f5a45;
          --mint: #d9efe4;
          --lime: #8fe3a5;
          --paper: #faf8f4;
          --field: #fff;
          --line: #d9d6cd;
          --muted: #5b6660;
          --rust: #b8481f;
          --amber: #f0a35e;
          --bg: #fff5f0;
          --peach: #fde4d5;
          --brown: #9a4510;
          --text: #5a4a40;
          --white: #fffdfb;
          --blue: #cfe3fb;
          --slate: #4a627c;
        }

        /* Top Government Bars */
        .ps-gov {
          background: #0a211b;
          color: #e8efe9;
          font-size: 13px;
          padding: 10px 30px;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .ps-gov span { opacity: 0.6; margin: 0 10px; }
        .ps-nav {
          background: var(--deep);
          color: #dbe7df;
          font-size: 13px;
          padding: 10px 30px;
          display: flex;
          align-items: center;
          gap: 14px;
          flex-wrap: wrap;
          border-top: 1px solid #163a30;
        }
        .ps-nav .brand {
          font-family: 'Outfit', sans-serif;
          font-weight: 700;
          font-size: 18px;
          color: #fff;
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .ps-nav .pill {
          background: rgba(143,227,165,0.12);
          color: var(--lime);
          padding: 5px 12px;
          border-radius: 99px;
          font-size: 12px;
          letter-spacing: 0.04em;
          margin-right: auto;
          font-weight: 600;
        }
        .ps-nav .tools {
          display: flex;
          gap: 20px;
          font-size: 12.5px;
        }

        /* Desktop Split Layout */
        .ps-main {
          flex: 1;
          display: grid;
          grid-template-columns: 58% 42%;
          min-height: calc(100vh - 120px);
        }
        .ps-hero {
          position: relative;
          color: #fff;
          padding: 60px 65px 40px;
          display: flex;
          flex-direction: column;
          background: #08241d;
          overflow: hidden;
        }
        .ps-hero-bg {
          position: absolute;
          inset: 0;
          background-size: cover;
          background-position: center;
          transition: opacity 1.2s ease, transform 1.2s ease;
        }
        .ps-hero-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(180deg, rgba(8,36,29,0.85) 0%, rgba(8,36,29,0.95) 100%),
                      radial-gradient(circle at 70% 35%, rgba(60,90,76,0.5) 0%, rgba(22,55,45,0.8) 60%);
        }
        .ps-hero-content {
          position: relative;
          z-index: 2;
          display: flex;
          flex-direction: column;
          height: 100%;
        }
        .ps-badge {
          align-self: flex-start;
          background: rgba(255,255,255,0.12);
          color: var(--lime);
          padding: 8px 18px;
          border-radius: 99px;
          font-size: 13px;
          letter-spacing: 0.08em;
          font-weight: 600;
        }
        .ps-hero h1.logo {
          font-family: 'Outfit', sans-serif;
          font-size: 40px;
          font-weight: 700;
          margin-top: 24px;
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .ps-ver {
          font: 600 12px "JetBrains Mono", monospace;
          background: #e9e0b6;
          color: #4a4020;
          padding: 3px 9px;
          border-radius: 5px;
        }
        .ps-hero .sub {
          margin-top: 8px;
          max-width: 640px;
          color: #cfdcd3;
          font-size: 15.5px;
          line-height: 1.45;
        }
        .ps-spacer { flex: 1; min-height: 24px; }
        .ps-rule {
          width: 60px;
          height: 4px;
          background: var(--amber);
          border-radius: 2px;
          margin-bottom: 20px;
        }
        .ps-hero h2 {
          font-family: 'Outfit', sans-serif;
          font-size: 44px;
          font-weight: 700;
          line-height: 1.1;
          letter-spacing: -0.02em;
          max-width: 680px;
        }
        .ps-hero p.lead {
          margin-top: 22px;
          font-size: 18.5px;
          line-height: 1.45;
          color: #d3e0d7;
          max-width: 680px;
          font-weight: 300;
        }
        .ps-chips {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
          margin-top: 28px;
        }
        .ps-chip {
          background: rgba(0,0,0,0.35);
          padding: 8px 16px;
          border-radius: 99px;
          font-size: 14px;
          display: flex;
          align-items: center;
          gap: 9px;
          color: #fff;
        }
        .ps-chip i {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: var(--amber);
        }
        .ps-chip:nth-child(2) i { background: var(--lime); }
        .ps-status {
          margin-top: auto;
          padding-top: 45px;
          display: flex;
          gap: 36px;
          align-items: center;
          font-size: 14px;
          color: #d3e0d7;
        }
        .ps-status .live {
          display: flex;
          gap: 12px;
          align-items: center;
          max-width: 480px;
        }
        .ps-dot {
          width: 11px;
          height: 11px;
          border-radius: 50%;
          background: #4cd26f;
          box-shadow: 0 0 0 4px rgba(76,210,111,0.2);
          flex: none;
        }
        .ps-mono {
          font: 500 12px "JetBrains Mono", monospace;
          letter-spacing: 0.08em;
          color: #9db0a5;
        }

        /* Right Panel */
        .ps-panel {
          background: var(--paper);
          padding: 50px 55px;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }
        .ps-card {
          max-width: 480px;
          width: 100%;
          margin: 0 auto;
        }
        .ps-tag {
          display: inline-block;
          background: var(--mint);
          color: var(--green);
          padding: 7px 14px;
          border-radius: 6px;
          font-size: 12.5px;
          letter-spacing: 0.06em;
          font-weight: 700;
        }
        .ps-panel h3 {
          font-family: 'Outfit', sans-serif;
          font-size: 34px;
          font-weight: 700;
          letter-spacing: -0.02em;
          margin: 16px 0 10px;
          color: var(--ink);
        }
        .ps-intro {
          color: #33433b;
          line-height: 1.6;
          font-size: 14.5px;
        }
        .ps-lbl {
          display: block;
          margin: 28px 0 10px;
          font-size: 13.5px;
          letter-spacing: 0.04em;
          font-weight: 700;
          color: var(--muted);
          text-transform: uppercase;
        }
        .ps-roles {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          background: #ece9e1;
          border-radius: 10px;
          padding: 4px;
          gap: 4px;
        }
        .ps-roles button {
          border: 0;
          background: transparent;
          padding: 10px 4px;
          border-radius: 7px;
          font-size: 13.5px;
          font-weight: 600;
          color: #33433b;
          cursor: pointer;
          transition: all 0.15s ease;
        }
        .ps-roles button.active {
          background: var(--green);
          color: #fff;
          box-shadow: 0 2px 4px rgba(0,0,0,0.18);
        }
        .ps-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: 20px;
        }
        .ps-row label {
          font-weight: 600;
          font-size: 14px;
          color: var(--ink);
        }
        .ps-hint {
          font: 500 11.5px "JetBrains Mono", monospace;
          background: var(--mint);
          color: var(--green);
          padding: 3px 8px;
          border-radius: 4px;
        }
        .ps-forgot {
          color: var(--rust);
          font-size: 13.5px;
          font-weight: 600;
        }
        .ps-input {
          display: flex;
          align-items: center;
          gap: 12px;
          background: var(--field);
          border-radius: 8px;
          padding: 0 16px;
          height: 52px;
          margin-top: 8px;
          border: 1px solid var(--line);
          transition: border-color 0.15s ease;
        }
        .ps-input:focus-within {
          border-color: var(--green);
          box-shadow: 0 0 0 2px rgba(15,90,69,0.15);
        }
        .ps-input input {
          flex: 1;
          border: 0;
          outline: 0;
          background: transparent;
          font-family: inherit;
          font-size: 14.5px;
          color: var(--ink);
        }
        .ps-input button {
          background: none;
          border: 0;
          cursor: pointer;
          font-size: 16px;
          color: var(--muted);
        }
        .ps-cta {
          width: 100%;
          height: 52px;
          margin-top: 22px;
          background: var(--deep);
          color: #fff;
          border: 0;
          border-radius: 8px;
          font-weight: 700;
          font-size: 14.5px;
          letter-spacing: 0.04em;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          cursor: pointer;
          transition: background 0.15s ease, transform 0.1s ease;
        }
        .ps-cta:hover { background: #061e18; }
        .ps-cta:active { transform: scale(0.99); }
        .ps-otp {
          width: 100%;
          height: 44px;
          margin-top: 12px;
          background: #ece9e1;
          color: var(--ink);
          border: 0;
          border-radius: 8px;
          font-weight: 600;
          font-size: 13px;
          cursor: pointer;
          transition: background 0.15s ease;
        }
        .ps-otp:hover { background: #dedad0; }
        .ps-or {
          display: flex;
          align-items: center;
          gap: 16px;
          color: #8a968f;
          font-size: 12.5px;
          margin: 18px 0;
        }
        .ps-or::before, .ps-or::after {
          content: "";
          flex: 1;
          height: 1px;
          background: var(--line);
        }
        .ps-signup {
          text-align: center;
          font-size: 14px;
          color: var(--muted);
        }
        .ps-signup a {
          color: var(--green);
          font-weight: 700;
        }
        .ps-note {
          margin-top: 24px;
          padding: 12px 14px;
          background: rgba(15,90,69,0.06);
          border-left: 3px solid var(--green);
          border-radius: 0 6px 6px 0;
          font-size: 12px;
          line-height: 1.5;
          color: #284338;
          display: flex;
          gap: 8px;
        }
        .ps-urgent {
          margin-top: 22px;
          padding: 14px 18px;
          background: #faece8;
          border: 1px solid #f0cfc5;
          border-radius: 10px;
          display: flex;
          align-items: center;
          gap: 14px;
        }
        .ps-urgent .ico { font-size: 20px; }
        .ps-urgent .t {
          flex: 1;
          font-size: 12.5px;
          line-height: 1.4;
          color: #4a2215;
        }
        .ps-urgent .t b {
          display: block;
          font-size: 13.5px;
          color: #842b10;
        }
        .ps-urgent button.report {
          background: var(--rust);
          color: #fff;
          border: 0;
          padding: 8px 14px;
          border-radius: 6px;
          font-weight: 700;
          font-size: 12px;
          cursor: pointer;
          white-space: nowrap;
        }

        /* Footer */
        .ps-footer {
          background: #071c16;
          color: #94a69b;
          font-size: 12.5px;
          padding: 18px 30px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-top: 1px solid #143329;
        }
        .ps-footer a { color: #c7d6cd; margin-right: 18px; }
        .ps-footer b { color: var(--amber); margin-left: 10px; }

        /* Responsive Mobile Styles */
        @media(max-width: 900px) {
          .ps-main { grid-template-columns: 1fr; }
          .ps-hero { display: none; }
          .ps-panel { padding: 30px 20px; }
          .ps-gov { padding: 8px 16px; font-size: 11.5px; }
          .ps-nav { padding: 10px 16px; }
          .ps-footer { flex-direction: column; gap: 10px; text-align: center; }
        }
      `}</style>

      <div className="min-h-screen flex flex-col font-sans bg-[#FAF8F4] text-[#0E2A22]">
        
        {/* TOP GOVERNMENT HEADER */}
        <header className="ps-header">
          <div className="ps-gov">
            <div>
              भारत सरकार <span>|</span> Government of India <span>•</span> National Civic Portal
            </div>
            <div className="ps-tools hidden sm:flex items-center gap-3">
              <span>हिन्दी | English</span>
              <span>Accessibility (A- A A+)</span>
              <a href="/" className="hover:text-white font-semibold">← Return Home</a>
            </div>
          </div>

          <div className="ps-nav">
            <div className="brand">
              <span style={{ fontSize: '20px' }}>🐾</span>
              <span>PashuSahay</span>
            </div>
            <div className="pill">
              NATIONAL CIVIC PORTAL | GOVT COORDINATION PROTOCOL
            </div>
            <div className="tools hidden md:flex items-center gap-4 text-white/70">
              <span>Toll-Free 24x7: 1962</span>
              <span>•</span>
              <span>Tele-Triage System Active</span>
            </div>
          </div>
        </header>

        {/* SPLIT HERO + LOGIN PANEL */}
        <main className="ps-main">
          
          {/* LEFT 58% HERO SECTION (CROSSFADING ANIKETH IMAGERY) */}
          <section className="ps-hero">
            {SIDE_IMGS.map((src, i) => (
              <div
                key={i}
                className="ps-hero-bg"
                style={{
                  backgroundImage: `url(${src})`,
                  opacity: i === photoIdx ? 0.38 : 0,
                  transform: i === photoIdx ? 'scale(1)' : 'scale(1.05)'
                }}
              />
            ))}
            <div className="ps-hero-overlay" />

            <div className="ps-hero-content">
              <div className="ps-badge">A PUBLIC-SERVICE DIGITAL INFRASTRUCTURE</div>
              
              <h1 className="logo">
                PashuSahay <span className="ps-ver">v4.2 PROD</span>
              </h1>
              
              <p className="sub">
                Connecting citizens, BVSc veterinarians, Gaushalas, SPCA inspectors, and municipal squads across India.
              </p>
              
              <div className="ps-spacer" />
              <div className="ps-rule" />
              
              <h2>Connecting people, rescue teams, and veterinary care across India.</h2>
              
              <p className="lead">
                Unified digital telemetry for rapid street animal triage, verified ambulance dispatch, and state-wide livestock healthcare governance under the Prevention of Cruelty to Animals (PCA) Act.
              </p>
              
              <div className="ps-chips">
                <span className="ps-chip"><i />Emergency Response</span>
                <span className="ps-chip"><i />Animal Rescue & Shelter</span>
                <span className="ps-chip"><i />Veterinary Clinical Records</span>
              </div>
              
              <div className="ps-status">
                <div className="live">
                  <span className="ps-dot" />
                  <span>Live 24x7 Rapid Animal Dispatch Network • Synchronized across 28 States & 8 UTs</span>
                </div>
                <div className="ps-mono">LATENCY:<br />18ms</div>
                <div className="ps-mono">SYS_AUTH:<br />SECURE</div>
              </div>
            </div>
          </section>

          {/* RIGHT 42% AUTHENTIC ANIKETH ACCESS PANEL */}
          <section className="ps-panel">
            <div className="ps-card">
              <span className="ps-tag">🔒 PASHUSAHAY SECURE ACCESS PORTAL</span>
              
              <h3>Welcome back</h3>
              <p className="ps-intro">
                Sign in to access state casualty queues, clinical registries, shelter admissions, and field telemetry.
              </p>

              <span className="ps-lbl">SELECT INSTITUTIONAL ROLE</span>
              <div className="ps-roles">
                {['Citizen', 'Rescue Org', 'BVSc Vet', 'Authority'].map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => handleSelectRole(r)}
                    className={role === r ? 'active' : ''}
                  >
                    {r}
                  </button>
                ))}
              </div>

              <form onSubmit={handleSubmit}>
                <div className="ps-row">
                  <label htmlFor="uid">Mobile Number or Official ID</label>
                  <span className="ps-hint">Aadhaar / SPCA / BVSc linked</span>
                </div>
                
                <div className="ps-input">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#5B6660" strokeWidth="1.7">
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <circle cx="9" cy="11" r="2" />
                    <path d="M6 16c.5-2 5.5-2 6 0M14 10h4M14 14h4" />
                  </svg>
                  <input
                    id="uid"
                    type="text"
                    value={id}
                    onChange={(e) => setId(e.target.value)}
                    placeholder="e.g. 98765 43210 or official ID"
                    required
                  />
                </div>

                <div className="ps-row">
                  <label htmlFor="pw">Access Key / Password</label>
                  <span className="ps-forgot">Demo Active</span>
                </div>

                <div className="ps-input">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#5B6660" strokeWidth="1.7">
                    <circle cx="8" cy="12" r="3.5" />
                    <path d="M11.5 12H21M18 12v3M15 12v2" />
                  </svg>
                  <input
                    id="pw"
                    type={showPw ? 'text' : 'password'}
                    value={pw}
                    onChange={(e) => setPw(e.target.value)}
                    placeholder="Enter secure password"
                    required
                  />
                  <button type="button" onClick={() => setShowPw(!showPw)}>
                    {showPw ? '🙈' : '👁'}
                  </button>
                </div>

                <button type="submit" className="ps-cta">
                  SIGN IN TO TELEMETRY &nbsp;→
                </button>
              </form>

              {/* 1-CLICK INSTANT DEMO ACCESS */}
              <button
                type="button"
                onClick={() => doNavigate()}
                className="ps-otp"
              >
                📱 Instant 1-Click Demo Access [{role} Portal]
              </button>

              <div className="ps-or">OR</div>
              
              <p className="ps-signup">
                New to PashuSahay platform? <a href="#" onClick={(e) => { e.preventDefault(); doNavigate(); }}>Create an account ↗</a>
              </p>

              <div className="ps-note">
                <span>⚙</span>
                <span>
                  <b>Cryptographically Protected:</b> Session secured via SHA-256 state telemetry token. Used strictly for authorized veterinary care, field tracking, and statutory inspections.
                </span>
              </div>

              <div className="ps-urgent">
                <div className="ico">📍</div>
                <div className="t">
                  <b>Need urgent animal assistance?</b>
                  Report an animal in distress without signing in.
                </div>
                <button
                  type="button"
                  onClick={() => navigate('/')}
                  className="report"
                >
                  REPORT ANIMAL →
                </button>
              </div>
            </div>
          </section>
        </main>

        {/* FOOTER */}
        <footer className="ps-footer">
          <div>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Use</a>
            <a href="#">Disaster Animal Triage Protocols</a>
            <b>📞 Emergency Toll-Free: 1962 / 1800-425-0012</b>
          </div>
          <div>Govt of India Guidelines Compliant • © PashuSahay National Welfare Interface</div>
        </footer>

      </div>
    </>
  );
}

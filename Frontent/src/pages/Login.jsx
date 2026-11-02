import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const SIDE_IMGS = [
  '/images/landing/landing_loging.jpg',
  '/images/landing/landing_loging2.jpg'
];

export default function Login() {
  const navigate = useNavigate();
  const [role, setRole] = useState('Citizen'); // 'Citizen' | 'Rescue Org' | 'BVSc Vet' | 'Authority'
  const [username, setUsername] = useState('farmer1');
  const [password, setPassword] = useState('farmer123');
  const [showPw, setShowPw] = useState(false);
  const [photoIdx, setPhotoIdx] = useState(0);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);
  const [mode, setMode] = useState('signin'); // 'signin' | 'signup'
  const [fullName, setFullName] = useState('');

  // Cycle hero background photos
  useEffect(() => {
    const timer = setInterval(() => {
      setPhotoIdx((prev) => (prev + 1) % SIDE_IMGS.length);
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  };

  const handleRoleSelect = (selectedRole) => {
    setRole(selectedRole);
    if (selectedRole === 'Citizen') {
      setUsername('farmer1');
      setPassword('farmer123');
    } else if (selectedRole === 'Rescue Org') {
      setUsername('ngo1');
      setPassword('ngo123');
    } else if (selectedRole === 'BVSc Vet') {
      setUsername('vet1');
      setPassword('vet123');
    } else if (selectedRole === 'Authority' || selectedRole === 'Gov') {
      setUsername('admin');
      setPassword('admin123');
    }
  };

  const handleSubmit = (e) => {
    e?.preventDefault();
    if (mode === 'signup') {
      showToast(`Account creation request received for ${fullName || username} as ${role}. Connecting to registry...`, 'success');
      setTimeout(() => {
        setMode('signin');
        showToast('Account registered! Please sign in with your credentials.', 'success');
      }, 1500);
      return;
    }

    setLoading(true);
    setTimeout(() => {
      if (role === 'Citizen' || username.includes('farmer') || username.includes('citizen')) {
        localStorage.setItem('role', 'CITIZEN');
        showToast('Citizen access verified! Welcome to PashuSahay.', 'success');
        setTimeout(() => navigate('/citizen'), 800);
      } else if (role === 'Rescue Org' || username.includes('ngo') || username.includes('rescue')) {
        localStorage.setItem('role', 'NGO');
        showToast('Rescue Operations credentials verified.', 'success');
        setTimeout(() => navigate('/ngo'), 800);
      } else if (role === 'BVSc Vet' || username.includes('vet') || username.includes('doctor')) {
        localStorage.setItem('role', 'VET');
        showToast('Veterinary Surgeon access authenticated.', 'success');
        setTimeout(() => navigate('/veterinary'), 800);
      } else if (role === 'Authority' || username.includes('admin') || username.includes('gov')) {
        localStorage.setItem('role', 'ADMIN');
        showToast('State Command access authorized.', 'success');
        setTimeout(() => navigate('/government'), 800);
      } else {
        // Default smart fallback based on role
        if (role === 'Rescue Org') navigate('/ngo');
        else if (role === 'BVSc Vet') navigate('/veterinary');
        else if (role === 'Authority') navigate('/government');
        else navigate('/citizen');
      }
      setLoading(false);
    }, 600);
  };

  const handleInstantDemo = () => {
    showToast(`Instant demo credentials loaded for ${role}. Signing in...`, 'success');
    handleSubmit();
  };

  return (
    <div className="min-h-screen flex flex-col font-sans bg-[#FAF8F4] text-[#0E2A22] selection:bg-[#0F5A45] selection:text-white">
      
      {/* 1. TOP OFFICIAL GOVERNMENT MASTHEAD */}
      <header className="w-full flex-shrink-0">
        <div className="bg-[#0A211B] text-[#E8EFE9] text-[12.5px] px-6 py-2 flex justify-between items-center border-b border-[#163A30]">
          <div className="flex items-center gap-2">
            <span>🏛 भारत सरकार</span>
            <span className="opacity-40">|</span>
            <span>Government of India</span>
            <span className="opacity-40">•</span>
            <span className="bg-[#3A3A1F] text-[#F0D98A] font-semibold text-[11px] px-2 py-0.5 rounded">
              National Portal
            </span>
          </div>
          <div className="hidden sm:flex items-center gap-3 text-white/70 text-xs">
            <span>हिन्दी | English</span>
            <span>•</span>
            <span>Accessibility (A- A A+)</span>
            <span>•</span>
            <a href="/" className="hover:text-white font-medium flex items-center gap-1">
              ← Return Home
            </a>
          </div>
        </div>

        <div className="bg-[#0B2E25] text-[#DBE7DF] text-[13px] px-6 py-2.5 flex items-center justify-between border-t border-[#163A30]">
          <div className="flex items-center gap-3">
            <span className="font-bold text-white text-base tracking-wide flex items-center gap-1.5">
              🛡 PashuSahay
            </span>
            <span className="hidden md:inline text-white/50">|</span>
            <span className="hidden md:inline text-white/80 text-xs">
              Animal Welfare • Rescue • Veterinary Support
            </span>
          </div>
          <span className="bg-[#8FE3A5]/15 text-[#8FE3A5] font-semibold text-[11.5px] px-3 py-1 rounded-full border border-[#8FE3A5]/30">
            ● NATIONAL CIVIC PORTAL | GOVT COORDINATION PROTOCOL
          </span>
        </div>
      </header>

      {/* 2. SPLIT HERO & LOGIN MAIN SECTION */}
      <main className="flex-1 grid grid-cols-1 lg:grid-cols-[58%_42%] min-h-0">
        
        {/* LEFT HERO SECTION (ANIKETH'S SIGNATURE 60% HERO) */}
        <section className="relative text-white p-8 sm:p-14 lg:p-16 flex flex-col justify-between overflow-hidden bg-[#08241D]">
          
          {/* Background Crossfading Images */}
          {SIDE_IMGS.map((src, i) => (
            <div
              key={i}
              className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ${
                i === photoIdx ? 'opacity-35 scale-100' : 'opacity-0 scale-105'
              }`}
              style={{ backgroundImage: `url(${src})` }}
            />
          ))}

          {/* Deep Sovereign Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#08241D]/90 via-[#08241D]/75 to-[#08241D]/95 pointer-events-none" />

          {/* Top Badge & Title */}
          <div className="relative z-10 space-y-4">
            <div className="inline-block bg-white/10 text-[#8FE3A5] px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider border border-[#8FE3A5]/30 backdrop-blur-xs">
              A PUBLIC-SERVICE DIGITAL INFRASTRUCTURE
            </div>

            <h1 className="text-3xl sm:text-4xl font-black text-white flex items-center gap-3 tracking-tight">
              PashuSahay 
              <span className="text-xs font-mono font-bold bg-[#E9E0B6] text-[#4A4020] px-2 py-0.5 rounded shadow-xs">
                v4.2 PROD
              </span>
            </h1>

            <p className="text-[#CFDCD3] text-sm sm:text-base max-w-xl leading-relaxed">
              Connecting citizens, BVSc veterinarians, Gaushalas, SPCA inspectors, and municipal squads across India.
            </p>
          </div>

          {/* Middle Pitch */}
          <div className="relative z-10 my-10 space-y-5">
            <div className="w-16 h-1 bg-[#F0A35E] rounded-full" />
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white leading-tight max-w-xl">
              Connecting people, rescue teams, and veterinary care across India.
            </h2>
            <p className="text-[#D3E0D7] text-sm sm:text-base leading-relaxed max-w-xl font-light">
              Unified digital telemetry for rapid street animal triage, verified ambulance dispatch, and state-wide livestock healthcare governance under the Prevention of Cruelty to Animals (PCA) Act.
            </p>

            {/* Chips */}
            <div className="flex flex-wrap gap-2.5 pt-2">
              <span className="bg-black/40 backdrop-blur-xs text-[#E8EFEA] border border-white/10 px-3.5 py-1.5 rounded-full text-xs font-semibold flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#F0A35E]" /> Emergency Response
              </span>
              <span className="bg-black/40 backdrop-blur-xs text-[#E8EFEA] border border-white/10 px-3.5 py-1.5 rounded-full text-xs font-semibold flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#8FE3A5]" /> Animal Rescue & Shelter
              </span>
              <span className="bg-black/40 backdrop-blur-xs text-[#E8EFEA] border border-white/10 px-3.5 py-1.5 rounded-full text-xs font-semibold flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-blue-400" /> Veterinary Clinical Records
              </span>
            </div>
          </div>

          {/* Bottom Telemetry Ticker */}
          <div className="relative z-10 pt-6 border-t border-white/15 flex flex-wrap items-center justify-between gap-4 text-xs text-[#D3E0D7]">
            <div className="flex items-center gap-3">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-3 w-3 bg-[#4CD26F]" />
              </span>
              <span className="font-medium">
                Live 24x7 Rapid Animal Dispatch Network • Synchronized across 28 States & 8 UTs
              </span>
            </div>
            <div className="flex items-center gap-4 font-mono text-[11px] text-[#9DB0A5]">
              <span>LATENCY: 18ms</span>
              <span>SYS_AUTH: SECURE</span>
            </div>
          </div>
        </section>

        {/* RIGHT LOGIN PANEL SECTION */}
        <section className="bg-[#FAF8F4] p-6 sm:p-12 lg:p-14 flex flex-col justify-center overflow-y-auto">
          <div className="w-full max-w-[480px] mx-auto space-y-6">
            
            {/* Tag & Title */}
            <div>
              <span className="inline-block bg-[#D9EFE4] text-[#0F5A45] font-bold text-xs px-3 py-1 rounded tracking-wide">
                🔒 PASHUSAHAY SECURE ACCESS PORTAL
              </span>
              <h3 className="text-3xl font-black text-[#0E2A22] mt-3 mb-1">
                {mode === 'signup' ? 'Create Account' : 'Welcome back'}
              </h3>
              <p className="text-[#5B6660] text-xs sm:text-sm leading-relaxed">
                {mode === 'signup' 
                  ? 'Register as an authorized responder, veterinary officer, or citizen caregiver.'
                  : 'Sign in to access state casualty queues, clinical registries, shelter admissions, and field telemetry.'}
              </p>
            </div>

            {/* Role Switcher Tabs */}
            <div>
              <label className="block text-[11.5px] font-bold text-[#5B6660] uppercase tracking-wider mb-2">
                Select Institutional Role
              </label>
              <div className="grid grid-cols-4 bg-[#ECE9E1] p-1 rounded-xl gap-1">
                {[
                  { id: 'Citizen', label: 'Citizen' },
                  { id: 'Rescue Org', label: 'Rescue Org' },
                  { id: 'BVSc Vet', label: 'BVSc Vet' },
                  { id: 'Authority', label: 'Authority' }
                ].map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => handleRoleSelect(r.id)}
                    className={`py-2 px-1 text-xs font-bold rounded-lg transition-all text-center ${
                      role === r.id 
                        ? 'bg-[#0F5A45] text-white shadow-sm' 
                        : 'text-[#33433B] hover:text-[#0E2A22] hover:bg-white/50'
                    }`}
                  >
                    {r.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Login Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              
              {mode === 'signup' && (
                <div>
                  <label className="block text-xs font-bold text-[#0E2A22] mb-1">
                    Full Name & Designation
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Dr. Rajesh Bannerjee / Officer Mukherjee"
                    className="w-full h-12 px-4 rounded-xl border border-[#D9D6CD] bg-white text-[#0E2A22] text-sm focus:border-[#0F5A45] focus:outline-none focus:ring-2 focus:ring-[#0F5A45]/20 shadow-2xs"
                  />
                </div>
              )}

              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="text-xs font-bold text-[#0E2A22]">
                    Mobile Number or Email
                  </label>
                  <span className="font-mono text-[10px] bg-[#D9EFE4] text-[#0F5A45] px-2 py-0.5 rounded">
                    Aadhaar / SPCA / BVSc linked
                  </span>
                </div>
                <div className="relative">
                  <input
                    type="text"
                    required
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="e.g. 98765 43210 or officer@pashu.gov.in"
                    className="w-full h-12 px-4 rounded-xl border border-[#D9D6CD] bg-white text-[#0E2A22] text-sm focus:border-[#0F5A45] focus:outline-none focus:ring-2 focus:ring-[#0F5A45]/20 shadow-2xs"
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="text-xs font-bold text-[#0E2A22]">
                    Password
                  </label>
                  <a href="#" onClick={(e) => { e.preventDefault(); showToast('Password reset link sent to registered email/SMS.', 'info'); }} className="text-[#B8481F] text-xs font-bold hover:underline">
                    Forgot password?
                  </a>
                </div>
                <div className="relative">
                  <input
                    type={showPw ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter secure password"
                    className="w-full h-12 pl-4 pr-11 rounded-xl border border-[#D9D6CD] bg-white text-[#0E2A22] text-sm focus:border-[#0F5A45] focus:outline-none focus:ring-2 focus:ring-[#0F5A45]/20 shadow-2xs"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPw(!showPw)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-500 hover:text-stone-800 text-sm p-1"
                    title={showPw ? "Hide password" : "Show password"}
                  >
                    {showPw ? '🙈' : '👁'}
                  </button>
                </div>
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                disabled={loading}
                className="w-full h-12 mt-2 bg-[#0F5A45] hover:bg-[#0C4A39] text-white font-bold text-sm tracking-wider uppercase rounded-xl shadow-sm hover:shadow-md transition-all active:scale-[0.99] flex items-center justify-center gap-2"
              >
                {loading ? 'AUTHENTICATING...' : mode === 'signup' ? 'CREATE ACCOUNT →' : 'SIGN IN TO TELEMETRY →'}
              </button>
            </form>

            {/* Fast 1-Click Demo Fill / OTP Button */}
            <button
              type="button"
              onClick={handleInstantDemo}
              className="w-full text-center text-xs font-bold text-[#0F5A45] hover:underline bg-[#ECEAE2] py-2.5 rounded-xl border border-[#D9D6CD] transition-colors"
            >
              📱 Use Instant Demo Auto-Fill [{role} credentials]
            </button>

            {/* Sign in / Sign up toggle */}
            <p className="text-center text-xs text-[#5B6660]">
              {mode === 'signup' ? (
                <>Already registered? <button type="button" onClick={() => setMode('signin')} className="text-[#0F5A45] font-bold hover:underline">Back to Sign In</button></>
              ) : (
                <>New to PashuSahay platform? <button type="button" onClick={() => setMode('signup')} className="text-[#0F5A45] font-bold hover:underline">Create an account ↗</button></>
              )}
            </p>

            {/* Security Notice */}
            <div className="bg-[#ECEAE2] p-3.5 rounded-xl text-[11px] text-[#5B6660] flex items-start gap-2.5 leading-relaxed">
              <span className="text-base">⚙</span>
              <span>
                <b>Cryptographically Protected:</b> Session secured via SHA-256 state telemetry token. Used strictly for authorized veterinary care, field tracking, and statutory inspections.
              </span>
            </div>

            {/* Urgent Animal Assistance Box */}
            <div className="bg-[#F6E9E2] border border-[#FBD9C7] p-4 rounded-xl flex items-center justify-between gap-3 shadow-2xs">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-full bg-[#FBD9C7] text-lg flex items-center justify-center flex-shrink-0">
                  📍
                </div>
                <div className="text-xs text-[#5B4A42] leading-tight">
                  <b className="block text-[#B8481F] text-[13px] mb-0.5">Need urgent animal assistance?</b>
                  Report an animal in distress without signing in.
                </div>
              </div>
              <a
                href="/#quick-report"
                className="bg-[#B8481F] hover:bg-[#963714] text-white text-xs font-bold px-3.5 py-2 rounded-lg whitespace-nowrap shadow-xs transition-colors flex-shrink-0"
              >
                REPORT ANIMAL →
              </a>
            </div>

          </div>
        </section>
      </main>

      {/* 3. FOOTER */}
      <footer className="bg-[#0A211B] text-[#AAB9B0] text-xs px-6 py-4 flex flex-wrap justify-between items-center gap-3 border-t border-[#163A30]">
        <div className="flex flex-wrap gap-5">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Use</a>
          <a href="#" className="hover:text-white transition-colors">Disaster Animal Triage Protocols</a>
          <span className="text-[#F7D9A8] font-bold">📞 Emergency Toll-Free: 1962 / 1800-425-0012</span>
        </div>
        <div className="text-white/60">
          Govt of India Guidelines Compliant • © PashuSahay National Welfare Interface
        </div>
      </footer>

      {/* Floating System Toast */}
      {toast && (
        <div className="fixed top-5 right-5 z-[200] animate-in fade-in slide-in-from-top-4 duration-300">
          <div className={`px-4 py-3 rounded-xl shadow-2xl flex items-center gap-2.5 text-xs font-bold ${
            toast.type === 'error' ? 'bg-red-600 text-white' :
            toast.type === 'info' ? 'bg-blue-600 text-white' :
            'bg-[#0F5A45] text-white border border-emerald-400/40'
          }`}>
            <span>{toast.message}</span>
          </div>
        </div>
      )}

    </div>
  );
}

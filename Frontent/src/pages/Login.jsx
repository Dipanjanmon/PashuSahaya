import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Lock, AlertTriangle, Loader2, ArrowLeft, ShieldCheck, Tractor, Shield, HeartPulse, CheckCircle } from 'lucide-react';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null); // { message, type }
  const [mounted, setMounted] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    setMounted(true);
  }, []);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      setTimeout(() => {
        if (username === 'admin') {
          localStorage.setItem('role', 'ADMIN');
          showToast('Admin access granted. Connecting to Government portal...', 'success');
          setTimeout(() => navigate('/government'), 1200);
        } else if (username === 'vet1') {
          localStorage.setItem('role', 'VET');
          showToast('Veterinarian credentials verified.', 'success');
          setTimeout(() => navigate('/veterinary'), 1200);
        } else if (username === 'ngo1') {
          localStorage.setItem('role', 'NGO');
          showToast('Rescue Operations credentials verified.', 'success');
          setTimeout(() => navigate('/engions'), 1200);
        } else if (username === 'farmer1') {
          localStorage.setItem('role', 'FARMER');
          showToast('Citizen access verified! Welcome to PashuSahay.', 'success');
          setTimeout(() => navigate('/citizen'), 1200);
        } else {
          showToast('Wrong ID or Password. Please try again.', 'error');
          setLoading(false);
        }
      }, 1000);
    } catch (err) {
      showToast('Connection error. Please check internet.', 'error');
      setLoading(false);
    }
  };

  const fillDemo = (type) => {
    if (type === 'admin') { setUsername('admin'); setPassword('admin123'); }
    if (type === 'vet') { setUsername('vet1'); setPassword('vet123'); }
    if (type === 'ngo') { setUsername('ngo1'); setPassword('ngo123'); }
    if (type === 'farmer') { setUsername('farmer1'); setPassword('farmer123'); }
  };

  return (
    <div className="min-h-screen w-full flex bg-slate-50 font-sans selection:bg-emerald-500/30 overflow-hidden relative">
      
      {/* --- PROFESSIONAL RESPONSIVE TOAST --- */}
      {toast && (
        <div className="fixed top-4 left-4 right-4 md:left-auto md:right-6 md:w-96 z-[150] animate-in slide-in-from-top-4 fade-in duration-300">
          <div className={`bg-white rounded-xl shadow-2xl border-l-4 p-4 flex items-start gap-3 ${toast.type === 'success' ? 'border-emerald-500' : 'border-red-500'}`}>
            {toast.type === 'success' ? (
              <CheckCircle size={20} className="text-emerald-500 shrink-0 mt-0.5" />
            ) : (
              <AlertTriangle size={20} className="text-red-500 shrink-0 mt-0.5" />
            )}
            <div>
              <h4 className={`text-sm font-bold ${toast.type === 'success' ? 'text-emerald-900' : 'text-red-900'}`}>
                {toast.type === 'success' ? 'Success' : 'Authentication Error'}
              </h4>
              <p className="text-xs font-medium text-slate-500 mt-0.5 leading-relaxed">{toast.message}</p>
            </div>
          </div>
        </div>
      )}

      {/* Left Panel - Beautiful Image Background */}
      <div className="hidden md:flex relative w-1/2 lg:w-[55%] flex-col justify-between overflow-hidden shadow-2xl z-10">
        
        {/* Farm / Livestock Image */}
        <div 
          className="absolute inset-0 z-0 scale-105"
          style={{
            backgroundImage: 'url("/img/hero/hero1.jpg")',
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        ></div>
        
        {/* Beautiful Gradient Overlay to make text readable */}
        <div className="absolute inset-0 z-0 bg-gradient-to-t from-emerald-950/90 via-slate-900/60 to-transparent"></div>
        <div className="absolute inset-0 z-0 bg-emerald-900/20 mix-blend-multiply"></div>

        {/* Top Content */}
        <div className="relative z-10 p-10">
          <button 
            onClick={() => navigate('/')}
            className="flex items-center gap-2 text-white/80 hover:text-white transition-colors text-sm font-semibold bg-black/20 w-max px-4 py-2 rounded-full backdrop-blur-sm border border-white/10"
          >
            <ArrowLeft size={16} /> Back to Home
          </button>
        </div>

        {/* Bottom Content / Branding */}
        <div className="relative z-10 p-12 pb-16">
          <div className="flex items-center gap-3 mb-6">
            <div className="h-14 w-14 bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center rounded-2xl shadow-xl">
               <ShieldCheck className="text-emerald-400 h-8 w-8" />
            </div>
            <span className="text-emerald-300 text-xs font-bold uppercase tracking-widest border border-emerald-400/30 px-3 py-1.5 bg-emerald-950/50 rounded-full backdrop-blur-sm">
              Govt. of India Initiative
            </span>
          </div>
          
          <h1 className="text-5xl font-black text-white tracking-tight leading-tight mb-4 drop-shadow-lg">
            Protecting Livestock, <br/>
            <span className="text-emerald-400">Empowering Farmers.</span>
          </h1>
          <p className="text-slate-200 text-lg max-w-lg leading-relaxed font-medium drop-shadow-md">
            Join the national grid to report diseases quickly, get expert veterinary help, and keep your animals healthy.
          </p>
        </div>
      </div>

      {/* Right Panel - Very Clean, Accessible Login Form */}
      <div className="w-full md:w-1/2 lg:w-[45%] flex flex-col justify-center items-center bg-white/95 backdrop-blur-3xl relative z-20 shadow-[-20px_0_40px_rgba(0,0,0,0.1)]">
        
        <div className={`w-full max-w-[400px] px-6 relative transition-all duration-700 ease-out ${mounted ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}>
          
          <div className="mb-10 text-center">
            <h2 className="text-3xl font-bold text-slate-900 tracking-tight mb-2">Welcome Back</h2>
            <p className="text-sm text-slate-500 font-medium">Please Log In to continue (এগিয়ে যেতে লগইন করুন)</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            
            {/* Simple User ID / Phone Number Field */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 ml-1 block">
                User ID or Phone Number
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <User className="h-5 w-5 text-slate-400 group-focus-within:text-emerald-600 transition-colors" />
                </div>
                <input
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full pl-12 py-3.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 text-[15px] font-medium focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 focus:bg-white transition-all shadow-sm"
                  placeholder="Enter ID or Mobile No."
                />
              </div>
            </div>

            {/* Simple Password Field */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 ml-1 block">
                Password
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-slate-400 group-focus-within:text-emerald-600 transition-colors" />
                </div>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-12 py-3.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 text-[15px] font-medium focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 focus:bg-white transition-all shadow-sm"
                  placeholder="Enter your password"
                />
              </div>
            </div>

            {/* Giant, clear login button */}
            <div className="pt-4">
              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white text-lg font-bold rounded-xl shadow-[0_4px_14px_0_rgb(5,150,105,0.39)] hover:shadow-[0_6px_20px_rgba(5,150,105,0.23)] hover:-translate-y-0.5 transition-all flex justify-center items-center gap-2 disabled:opacity-70 disabled:hover:translate-y-0"
              >
                {loading ? <Loader2 className="h-6 w-6 animate-spin" /> : 'Log In'}
              </button>
            </div>
          </form>

          {/* Simple 1-Click Demo Login for Testing */}
          <div className="mt-10">
            <div className="flex items-center gap-4 mb-5">
              <div className="h-px flex-1 bg-slate-200"></div>
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Fast Login (Demo)</span>
              <div className="h-px flex-1 bg-slate-200"></div>
            </div>
            
            <div className="grid grid-cols-4 gap-2">
              <button onClick={() => fillDemo('farmer')} type="button" className="flex flex-col items-center gap-1.5 py-3 bg-white hover:bg-amber-50 border border-slate-200 hover:border-amber-400 rounded-2xl text-slate-600 hover:text-amber-700 hover:-translate-y-1 transition-all shadow-sm hover:shadow-md">
                <Tractor size={18} className="text-amber-500" />
                <span className="text-[10px] font-bold">Citizen</span>
              </button>
              <button onClick={() => fillDemo('vet')} type="button" className="flex flex-col items-center gap-1.5 py-3 bg-white hover:bg-blue-50 border border-slate-200 hover:border-blue-400 rounded-2xl text-slate-600 hover:text-blue-700 hover:-translate-y-1 transition-all shadow-sm hover:shadow-md">
                <HeartPulse size={18} className="text-blue-500" />
                <span className="text-[10px] font-bold">Vet Doctor</span>
              </button>
              <button onClick={() => fillDemo('ngo')} type="button" className="flex flex-col items-center gap-1.5 py-3 bg-white hover:bg-teal-50 border border-slate-200 hover:border-teal-400 rounded-2xl text-slate-600 hover:text-teal-700 hover:-translate-y-1 transition-all shadow-sm hover:shadow-md">
                <ShieldCheck size={18} className="text-teal-500" />
                <span className="text-[10px] font-bold">NGO Rescue</span>
              </button>
              <button onClick={() => fillDemo('admin')} type="button" className="flex flex-col items-center gap-1.5 py-3 bg-white hover:bg-emerald-50 border border-slate-200 hover:border-emerald-400 rounded-2xl text-slate-600 hover:text-emerald-700 hover:-translate-y-1 transition-all shadow-sm hover:shadow-md">
                <Shield size={18} className="text-emerald-500" />
                <span className="text-[10px] font-bold">Govt Admin</span>
              </button>
            </div>
          </div>

          <div className="mt-10 text-center">
            <p className="text-xs font-medium text-slate-500">
              Need help logging in? <br/>
              <span className="text-emerald-600 font-bold cursor-pointer hover:underline">Call Helpline: 1962</span>
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}

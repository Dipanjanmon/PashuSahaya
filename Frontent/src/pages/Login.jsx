import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { LogIn, User, Lock, Shield, Stethoscope, Tractor, ArrowLeft, Loader2, CheckCircle2, ShieldCheck, Zap } from 'lucide-react';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { darkMode } = useTheme();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    // DEMO FALLBACK
    if (username === 'admin' && password === 'admin123') {
      localStorage.setItem('token', 'demo-token-admin');
      localStorage.setItem('role', 'ADMIN');
      navigate('/admin');
      return;
    } else if (username === 'vet1' && password === 'vet123') {
      localStorage.setItem('token', 'demo-token-ngo');
      localStorage.setItem('role', 'NGO');
      navigate('/ngo');
      return;
    } else if (username === 'farmer1' && password === 'farmer123') {
      localStorage.setItem('token', 'demo-token-farmer');
      localStorage.setItem('role', 'FARMER');
      navigate('/farmer');
      return;
    }

    try {
      const res = await fetch('/api/v1/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });
      
      const data = await res.json();
      
      if (res.ok && data.token) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        localStorage.setItem('role', data.user.role || 'ADMIN');
        
        const role = data.user.role;
        if (role === 'ADMIN' || role === 'GOVT_OFFICIAL') navigate('/admin');
        else if (role === 'FIELD_OFFICER' || role === 'VETERINARIAN') navigate('/ngo');
        else navigate('/farmer');
      } else {
        setError(data.message || 'Invalid username or password');
      }
    } catch (err) {
      setError('Failed to connect to the server. Please check if backend is running.');
    } finally {
      setLoading(false);
    }
  };

  const fillDemo = (role) => {
    if (role === 'admin') {
      setUsername('admin');
      setPassword('admin123');
    } else if (role === 'farmer') {
      setUsername('farmer1');
      setPassword('farmer123');
    } else if (role === 'vet') {
      setUsername('vet1');
      setPassword('vet123');
    }
  };

  return (
    <div className={`min-h-screen flex selection:bg-emerald-500/30 font-sans ${darkMode ? 'bg-[#0B1120]' : 'bg-[#F8FAFC]'}`}>
      
      {/* --- PREMIUM LEFT PANEL (Cinematic Branding) --- */}
      <div className="hidden lg:flex lg:w-[55%] relative overflow-hidden flex-col justify-between p-14 text-white">
        
        {/* Cinematic Background Image & Radar Overlay */}
        <img src="/img/farms/animal2.jpg" alt="Background" className="absolute inset-0 w-full h-full object-cover scale-105" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px] mix-blend-overlay"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-950 via-emerald-900/95 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B1120] via-transparent to-transparent"></div>

        {/* Content */}
        <div className="relative z-10 flex flex-col items-start">
          <Link to="/" className="inline-flex items-center gap-2 text-emerald-300 hover:text-white transition-colors mb-16 font-black uppercase tracking-widest text-[10px] bg-emerald-900/50 backdrop-blur-md px-4 py-2 rounded-full border border-emerald-500/30 hover:border-emerald-400">
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Grid
          </Link>
          
          <div className="flex items-center gap-4 mb-10 group cursor-default">
            <img 
              src="/img/icon/Neural_Knights.jpeg" 
              alt="Team Logo" 
              className="h-16 w-16 rounded-2xl shadow-2xl shadow-emerald-500/20 object-cover border border-emerald-500/30 group-hover:scale-105 transition-transform duration-500"
            />
            <div className="h-12 border-l border-emerald-700/50"></div>
            <div className="flex flex-col">
              <span className="text-4xl font-black tracking-tighter text-white drop-shadow-lg">PashuSahaya</span>
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-emerald-400">National Initiative</span>
            </div>
          </div>
          
          <h1 className="text-5xl xl:text-6xl font-black leading-[1.1] tracking-tight mb-6 drop-shadow-2xl">
            Surveillance & <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 to-emerald-500">Rapid Response.</span>
          </h1>
          
          <p className="text-emerald-100/80 text-lg max-w-lg leading-relaxed font-medium">
            Welcome to the central command portal. Access real-time analytics, dispatch rapid response teams, and track national vaccination drives securely.
          </p>
        </div>
        
        <div className="relative z-10">
          <div className="flex items-center gap-6 text-sm text-emerald-200/90 font-bold bg-emerald-950/40 backdrop-blur-xl border border-emerald-500/20 p-5 rounded-2xl w-fit">
            <div className="flex items-center gap-2"><ShieldCheck className="w-5 h-5 text-emerald-400" /> AES-256 Encrypted</div>
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-600"></div>
            <div className="flex items-center gap-2"><CheckCircle2 className="w-5 h-5 text-emerald-400" /> NIC Audited</div>
          </div>
        </div>
      </div>


      {/* --- ULTRA-PREMIUM RIGHT PANEL (Login Form) --- */}
      <div className="flex-1 flex flex-col justify-center relative">
        
        {/* Animated Background Orbs for right panel */}
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-emerald-500/5 dark:bg-emerald-500/10 rounded-full blur-[100px] -translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-amber-500/5 dark:bg-amber-500/10 rounded-full blur-[80px] translate-x-1/3 translate-y-1/3 pointer-events-none"></div>

        <div className="px-6 sm:px-12 lg:px-24 xl:px-32 relative z-10">
          
          {/* Mobile Back Button */}
          <div className="absolute top-8 left-6 lg:hidden">
            <Link to="/" className={`inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-widest px-4 py-2 rounded-full border backdrop-blur-md transition-all ${darkMode ? 'border-slate-700 bg-slate-800/50 text-slate-300 hover:text-white hover:border-emerald-500/50' : 'border-slate-200 bg-white/50 text-slate-600 hover:text-slate-900 hover:border-emerald-300'}`}>
              <ArrowLeft className="w-3.5 h-3.5" /> Back
            </Link>
          </div>

          <div className="w-full max-w-[420px] mx-auto mt-12 lg:mt-0">
            <div className="mb-10 text-center lg:text-left">
              <h2 className={`text-3xl md:text-4xl font-black tracking-tight mb-2 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                Portal Access
              </h2>
              <p className={`text-sm font-medium ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                Authenticate with your official credentials.
              </p>
            </div>

            <div className={`p-8 md:p-10 rounded-[2rem] shadow-2xl border backdrop-blur-xl ${darkMode ? 'bg-slate-900/60 border-slate-700/50 shadow-emerald-900/10' : 'bg-white/80 border-slate-200 shadow-emerald-900/5'}`}>
              
              {/* Premium Quick Demo Section */}
              <div className="mb-10">
                <div className="flex items-center justify-between mb-5">
                  <span className={`text-[9px] font-black uppercase tracking-[0.2em] ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>
                    Test Environments
                  </span>
                  <div className={`flex-1 h-px ml-4 ${darkMode ? 'bg-slate-800' : 'bg-slate-200'}`}></div>
                </div>
                
                <div className="grid grid-cols-3 gap-3">
                  <button onClick={() => fillDemo('admin')} type="button" className={`group flex flex-col items-center justify-center py-4 rounded-2xl border transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${darkMode ? 'border-slate-700 bg-slate-800/50 hover:border-blue-500/50 hover:shadow-blue-900/20 text-slate-300' : 'border-slate-200 bg-slate-50 hover:border-blue-300 hover:shadow-blue-900/10 hover:bg-white text-slate-700'}`}>
                    <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform"><Shield className="w-5 h-5 text-blue-500" /></div>
                    <span className="text-[10px] font-black uppercase tracking-wider">Admin</span>
                  </button>
                  <button onClick={() => fillDemo('vet')} type="button" className={`group flex flex-col items-center justify-center py-4 rounded-2xl border transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${darkMode ? 'border-slate-700 bg-slate-800/50 hover:border-emerald-500/50 hover:shadow-emerald-900/20 text-slate-300' : 'border-slate-200 bg-slate-50 hover:border-emerald-300 hover:shadow-emerald-900/10 hover:bg-white text-slate-700'}`}>
                    <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform"><Stethoscope className="w-5 h-5 text-emerald-500" /></div>
                    <span className="text-[10px] font-black uppercase tracking-wider">Vet</span>
                  </button>
                  <button onClick={() => fillDemo('farmer')} type="button" className={`group flex flex-col items-center justify-center py-4 rounded-2xl border transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${darkMode ? 'border-slate-700 bg-slate-800/50 hover:border-amber-500/50 hover:shadow-amber-900/20 text-slate-300' : 'border-slate-200 bg-slate-50 hover:border-amber-300 hover:shadow-amber-900/10 hover:bg-white text-slate-700'}`}>
                    <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform"><Tractor className="w-5 h-5 text-amber-500" /></div>
                    <span className="text-[10px] font-black uppercase tracking-wider">Farmer</span>
                  </button>
                </div>
              </div>

              <div className="relative mb-8">
                <div className="absolute inset-0 flex items-center">
                  <div className={`w-full border-t ${darkMode ? 'border-slate-800' : 'border-slate-200'}`}></div>
                </div>
                <div className="relative flex justify-center text-[10px] uppercase tracking-widest font-black">
                  <span className={`px-4 ${darkMode ? 'bg-[#151f32] text-slate-500' : 'bg-white text-slate-400'}`}>
                    Official Sign In
                  </span>
                </div>
              </div>

              <form className="space-y-5" onSubmit={handleLogin}>
                {error && (
                  <div className="p-4 text-xs font-bold text-red-600 bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20 rounded-xl flex items-start gap-2 animate-in fade-in slide-in-from-top-1">
                    <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{error}</span>
                  </div>
                )}

                <div>
                  <label htmlFor="username" className={`block text-[10px] font-black uppercase tracking-widest mb-2 ml-1 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                    Credential ID
                  </label>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <User className={`h-4 w-4 transition-colors ${darkMode ? 'text-slate-500 group-focus-within:text-emerald-400' : 'text-slate-400 group-focus-within:text-emerald-500'}`} />
                    </div>
                    <input
                      id="username"
                      name="username"
                      type="text"
                      required
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      className={`block w-full pl-11 sm:text-sm font-medium rounded-2xl p-3.5 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all border shadow-inner ${
                        darkMode 
                          ? 'bg-slate-950/50 border-slate-700 text-white placeholder-slate-600' 
                          : 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400'
                      }`}
                      placeholder="Enter assigned ID"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="password" className={`block text-[10px] font-black uppercase tracking-widest mb-2 ml-1 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                    Secure Password
                  </label>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <Lock className={`h-4 w-4 transition-colors ${darkMode ? 'text-slate-500 group-focus-within:text-emerald-400' : 'text-slate-400 group-focus-within:text-emerald-500'}`} />
                    </div>
                    <input
                      id="password"
                      name="password"
                      type="password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className={`block w-full pl-11 sm:text-sm font-medium rounded-2xl p-3.5 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all border shadow-inner ${
                        darkMode 
                          ? 'bg-slate-950/50 border-slate-700 text-white placeholder-slate-600' 
                          : 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400'
                      }`}
                      placeholder="••••••••••••"
                    />
                  </div>
                </div>

                <div className="pt-4">
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full flex justify-center items-center gap-2 py-4 px-4 border border-emerald-500/50 rounded-2xl shadow-[0_4px_14px_0_rgb(5,150,105,0.39)] text-sm font-black uppercase tracking-widest text-white bg-emerald-600 hover:bg-emerald-500 hover:-translate-y-1 hover:shadow-[0_6px_20px_rgba(5,150,105,0.23)] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 disabled:opacity-70 disabled:hover:translate-y-0 transition-all duration-300"
                  >
                    {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : (
                      <>
                        Authenticate <Zap className="w-4 h-4 fill-emerald-300 text-emerald-300" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
            
            <div className="mt-8 text-center flex flex-col items-center">
               <img src="https://upload.wikimedia.org/wikipedia/commons/5/55/Emblem_of_India.svg" alt="Gov" className="h-10 opacity-30 grayscale dark:brightness-200 mb-3" />
               <p className={`text-[10px] font-medium leading-relaxed ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>
                 Protected by National Informatics Centre (NIC) <br/>
                 Unauthorised access is strictly prohibited under the IT Act, 2000.
               </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

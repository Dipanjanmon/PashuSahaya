import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { LogOut, Menu, X, Bell, User, Phone, Mail } from 'lucide-react';

export default function GovtLayout({ children, role, title }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    // Scroll to top on navigation
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    navigate('/login');
  };

  const getNavItems = () => {
    if (role === 'ADMIN') {
      return [
        { name: 'National Overview', path: '/admin' },
        { name: 'Outbreak Maps', path: '/admin/maps' },
        { name: 'Resource Allocation', path: '/admin/resources' },
      ];
    } else if (role === 'NGO' || role === 'VET') {
      return [
        { name: 'Field Cases', path: '/ngo' },
        { name: 'Vaccination Log', path: '/ngo/vaccines' },
        { name: 'Lab Samples', path: '/ngo/labs' },
      ];
    } else {
      return [
        { name: 'My Dashboard', path: '/farmer' },
        { name: 'Report Disease', path: '/farmer/report' },
        { name: 'AI Vet Assistant', path: '/farmer/ai' },
      ];
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans selection:bg-emerald-500/30">
      
      {/* --- OFFICIAL TOP BAR --- */}
      <div className="bg-[#1e293b] text-white text-[11px] font-medium py-1.5 border-b border-slate-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-1 sm:gap-0">
          <div className="flex items-center gap-3">
            <span className="uppercase tracking-widest text-slate-300">Government of India</span>
            <span className="hidden sm:inline-block w-px h-3 bg-slate-600"></span>
            <span className="hidden sm:inline-block text-slate-300">Ministry of Fisheries, Animal Husbandry and Dairying</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5"><Phone size={12} className="text-emerald-400"/> Helpline: 1962</span>
            <span className="flex items-center gap-1.5"><Mail size={12} className="text-emerald-400"/> Contact Us</span>
          </div>
        </div>
      </div>

      {/* --- MAIN HEADER --- */}
      <header className="bg-white border-b border-slate-300 shadow-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 md:h-20 items-center">
            
            {/* Logo & Branding */}
            <div className="flex items-center gap-4">
              <button 
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="lg:hidden p-2 rounded border border-slate-300 bg-slate-50 text-slate-700 focus:outline-none"
              >
                {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
              
              <div className="flex items-center gap-4 cursor-pointer" onClick={() => navigate(`/${role.toLowerCase()}`)}>
                <img src="/img/icon/Neural_Knights.jpeg" alt="Logo" className="h-10 w-10 md:h-12 md:w-12 border border-slate-300 shadow-sm object-cover bg-white p-0.5 rounded-sm" />
                <div className="flex flex-col justify-center border-l-2 border-emerald-600 pl-3">
                  <h1 className="font-bold text-xl md:text-2xl leading-none tracking-tight text-slate-900">
                    PashuSahaya
                  </h1>
                  <span className="text-[10px] md:text-[11px] font-bold text-emerald-700 uppercase tracking-widest mt-1">
                    National Surveillance Grid
                  </span>
                </div>
              </div>
            </div>

            {/* Right Nav */}
            <div className="flex items-center gap-5">
              <div className="hidden md:flex flex-col text-right">
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Active Session</span>
                <span className="text-sm font-bold text-slate-900">{role}</span>
              </div>
              <div className="flex items-center gap-4 pl-4 border-l border-slate-200">
                <button className="text-slate-500 hover:text-emerald-600 transition-colors relative">
                  <Bell size={20} />
                  <span className="absolute -top-1 -right-1 h-2.5 w-2.5 rounded-full bg-red-600 border-2 border-white"></span>
                </button>
                <button 
                  onClick={handleLogout}
                  className="hidden md:flex items-center gap-2 bg-[#1e293b] hover:bg-slate-800 text-white px-4 py-2 text-xs font-bold rounded-md transition-colors"
                >
                  <LogOut size={14} />
                  <span>Secure Logout</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* --- MAIN CONTENT & SIDEBAR --- */}
      <div className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6 md:py-8 flex flex-col lg:flex-row gap-6 md:gap-8">
        
        {/* Sidebar */}
        <div className={`lg:w-64 flex-shrink-0 ${sidebarOpen ? 'block mb-6 lg:mb-0' : 'hidden'} lg:block`}>
          <nav className="bg-white rounded-md shadow-sm border border-slate-300 overflow-hidden sticky top-28">
            <div className="p-4 bg-[#1e293b] border-b border-slate-700">
              <h2 className="text-[10px] font-bold text-white uppercase tracking-widest flex items-center gap-2">
                <User size={14} className="text-emerald-400"/> {role} Dashboard
              </h2>
            </div>
            <ul className="divide-y divide-slate-100">
              {getNavItems().map((item) => (
                <li key={item.name}>
                  <button
                    onClick={() => {
                      navigate(item.path);
                      setSidebarOpen(false);
                    }}
                    className={`w-full text-left px-5 py-3.5 text-xs font-bold uppercase tracking-wider transition-colors ${
                      location.pathname === item.path 
                        ? 'bg-emerald-50 text-emerald-800 border-l-4 border-emerald-600' 
                        : 'text-slate-600 hover:bg-slate-50 hover:text-emerald-700 border-l-4 border-transparent'
                    }`}
                  >
                    {item.name}
                  </button>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Main Content Area */}
        <main className="flex-1 min-w-0">
          <div className="mb-6 flex justify-between items-end border-b-2 border-slate-800 pb-2">
            <div>
              <h2 className="text-2xl font-bold text-slate-900 tracking-tight uppercase">{title}</h2>
              <p className="text-xs text-slate-500 mt-1 font-medium tracking-wide">
                Official {role.toLowerCase()} operations. Data is strictly confidential.
              </p>
            </div>
          </div>
          
          <div className="bg-white rounded-md shadow-sm border border-slate-300 p-0 md:p-6 overflow-hidden">
            {children}
          </div>
        </main>
      </div>

      {/* --- FORMAL GOVT FOOTER --- */}
      <footer className="bg-[#1e293b] text-slate-400 text-xs py-6 border-t-4 border-[#e58a00] mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
          <p>© 2026 PashuSahaya - National Digital Livestock Mission. All Rights Reserved.</p>
          <div className="flex gap-4 font-medium">
            <button className="hover:text-white">Privacy Policy</button>
            <button className="hover:text-white">Terms of Use</button>
            <button className="hover:text-white">NIC Standard</button>
          </div>
        </div>
      </footer>
    </div>
  );
}

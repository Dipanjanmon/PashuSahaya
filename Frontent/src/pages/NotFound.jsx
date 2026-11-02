import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

export default function NotFound() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <div className="min-h-screen bg-[#FAF8F4] flex flex-col justify-between font-sans text-[#0E2A22]">
      {/* Top Gov Masthead */}
      <header className="bg-[#0A211B] text-[#E8EFE9] text-xs px-6 py-2.5 flex justify-between items-center border-b border-[#163A30]">
        <div className="flex items-center gap-2">
          <span className="font-bold text-emerald-400">🐾 PashuSahay</span>
          <span className="opacity-40">|</span>
          <span>Government of India • National Animal Welfare Telemetry</span>
        </div>
        <div className="text-white/60 text-[11.5px]">
          Toll-Free 24x7: <b className="text-amber-400">1962 / 1800-425-0012</b>
        </div>
      </header>

      {/* Main 404 Invalid Path Container */}
      <main className="flex-1 flex items-center justify-center p-6 sm:p-10">
        <div className="max-w-xl w-full bg-white rounded-2xl border border-[#D7E3DD] shadow-2xl p-8 sm:p-10 text-center animate-in fade-in zoom-in-95 duration-200">
          
          {/* Warning Icon Badge */}
          <div className="w-20 h-20 mx-auto rounded-full bg-red-50 border-4 border-red-100 flex items-center justify-center mb-6 shadow-sm">
            <span className="material-symbols-outlined text-[44px] text-red-600">
              link_off
            </span>
          </div>

          <span className="inline-block text-[11px] font-mono font-bold tracking-wider uppercase text-red-700 bg-red-100/70 border border-red-200 px-3 py-1 rounded-full mb-3">
            ERROR 404: INVALID ROUTE
          </span>

          <h1 className="text-2xl sm:text-3xl font-black text-[#0F4A3C] tracking-tight mb-3">
            Invalid Path / Page Not Found
          </h1>

          <p className="text-sm text-[#5B6660] leading-relaxed mb-6">
            The requested path <code className="bg-red-50 text-red-700 px-2 py-0.5 rounded font-mono font-bold border border-red-100">{location.pathname}</code> does not exist on the PashuSahay network or has been permanently removed.
          </p>

          <div className="bg-[#F4FAF6] border border-[#CFE6DC] rounded-xl p-4 text-left mb-6 text-xs text-[#2F6B57] space-y-1">
            <div className="font-bold text-[#0F4A3C] flex items-center gap-1.5 mb-1.5">
              <span className="material-symbols-outlined text-[16px]">info</span>
              <span>Supported Institutional Portals:</span>
            </div>
            <div className="grid grid-cols-2 gap-2 text-[12px] pt-1 font-medium">
              <button 
                type="button"
                onClick={() => navigate('/citizen')}
                className="text-left px-2.5 py-1.5 rounded-lg bg-white border border-[#CFE6DC] hover:bg-[#E6F3EC] hover:text-[#0F4A3C] transition-colors flex items-center gap-1"
              >
                <span>👤 Citizen Portal</span>
              </button>
              <button 
                type="button"
                onClick={() => navigate('/ngo')}
                className="text-left px-2.5 py-1.5 rounded-lg bg-white border border-[#CFE6DC] hover:bg-[#E6F3EC] hover:text-[#0F4A3C] transition-colors flex items-center gap-1"
              >
                <span>🚑 Rescue Org (NGO)</span>
              </button>
              <button 
                type="button"
                onClick={() => navigate('/veterinary')}
                className="text-left px-2.5 py-1.5 rounded-lg bg-white border border-[#CFE6DC] hover:bg-[#E6F3EC] hover:text-[#0F4A3C] transition-colors flex items-center gap-1"
              >
                <span>🩺 BVSc Vet Portal</span>
              </button>
              <button 
                type="button"
                onClick={() => navigate('/government')}
                className="text-left px-2.5 py-1.5 rounded-lg bg-white border border-[#CFE6DC] hover:bg-[#E6F3EC] hover:text-[#0F4A3C] transition-colors flex items-center gap-1"
              >
                <span>🏛️ Authority / Gov</span>
              </button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              onClick={() => navigate('/')}
              className="flex-1 py-3 px-6 rounded-xl bg-[#0F4A3C] hover:bg-[#0B352A] text-white font-bold text-xs tracking-wider uppercase shadow-md transition-all active:scale-[0.99] flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined text-[18px]">home</span>
              <span>Return to Home</span>
            </button>
            <button
              type="button"
              onClick={() => navigate('/login')}
              className="py-3 px-6 rounded-xl border border-[#D7E3DD] hover:bg-[#F4FAF6] text-[#0F4A3C] font-bold text-xs tracking-wider uppercase transition-colors flex items-center justify-center gap-1.5"
            >
              <span className="material-symbols-outlined text-[18px]">login</span>
              <span>Portal Login</span>
            </button>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-[#071C16] text-[#94A69B] text-xs py-4 px-6 text-center border-t border-[#143329]">
        <span>Govt of India Guidelines Compliant • © PashuSahay National Animal Emergency Infrastructure</span>
      </footer>
    </div>
  );
}

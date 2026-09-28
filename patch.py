import re

header = r'''      {/* --- ACCESSIBILITY / TOP BAR --- */}
      <div className="bg-[#1e293b] text-white text-[10px] md:text-[11px] font-medium py-1.5 border-b border-slate-700 z-50 relative">
        <div className="w-full max-w-[1720px] mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-2 md:gap-0">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 md:gap-3">
            <span className="uppercase tracking-widest text-slate-300">Government of India</span>
            <span className="hidden md:inline-block w-px h-3 bg-slate-600"></span>
            <span className="hidden md:inline-block text-slate-300">Ministry of Fisheries, Animal Husbandry and Dairying</span>
          </div>
          <div className="flex flex-wrap items-center justify-center md:justify-end gap-3 md:gap-4">
            <a href="#" className="hover:text-emerald-300 transition-colors uppercase">Skip to Main Content</a>
            <span className="w-px h-3 bg-slate-600"></span>
            <div className="flex items-center gap-2">
              <button className="px-1.5 border border-slate-600 hover:bg-slate-700">A-</button>
              <button className="px-1.5 border border-slate-600 hover:bg-slate-700">A</button>
              <button className="px-1.5 border border-slate-600 hover:bg-slate-700">A+</button>
            </div>
            <span className="w-px h-3 bg-slate-600"></span>
            <select className="bg-transparent border-none outline-none cursor-pointer uppercase hover:text-emerald-300 text-white">
              <option className="text-black" value="en">English</option>
              <option className="text-black" value="hi">हिन्दी</option>
            </select>
          </div>
        </div>
      </div>

      {/* --- IDENTITY BAR (Logo & Emblem) --- */}
      <div className={+""+elative z-40 +"$"+{dark ? 'bg-slate-900 border-slate-700' : 'bg-white border-slate-200'} py-4 px-4+""+}>
        <div className="w-full max-w-[1720px] mx-auto flex flex-col md:flex-row items-center justify-between gap-4 md:gap-0">
          
          <div className="flex items-center gap-4 cursor-pointer" onClick={() => switchModule('home')}>
            <img src="/img/icon/Neural_Knights.jpeg" alt="Emblem" className="h-12 w-12 md:h-16 md:w-16 border border-slate-300 shadow-sm object-cover bg-white p-0.5 rounded-sm" />
            <div className="flex flex-col justify-center border-l-2 border-emerald-600 pl-3 md:pl-4">
              <h1 className={+""+ont-black text-2xl md:text-3xl leading-none tracking-tight +"$"+{dark ? 'text-white' : 'text-[#0f172a]'}+""+}>
                PashuSahaya
              </h1>
              <span className="text-[10px] md:text-xs font-bold text-emerald-700 dark:text-emerald-500 uppercase tracking-widest mt-1">
                National Surveillance Grid
              </span>
              <span className={+""+	ext-[9px] md:text-[10px] font-medium mt-0.5 +"$"+{dark ? 'text-slate-400' : 'text-slate-500'}+""+}>
                Department of Animal Husbandry & Dairying
              </span>
            </div>
          </div>

          <div className="hidden lg:flex items-center gap-6">
             <div className="text-right">
                <span className={+""+lock font-black text-lg uppercase tracking-tight +"$"+{dark ? 'text-white' : 'text-[#0f172a]'}+""+}>Digital India</span>
                <span className="block text-emerald-600 text-[10px] font-bold uppercase tracking-widest">Power to Empower</span>
             </div>
             <div className="w-px h-10 bg-slate-300"></div>
             <div className="text-right">
                <span className={+""+lock font-black text-lg uppercase tracking-tight +"$"+{dark ? 'text-white' : 'text-[#0f172a]'}+""+}>G20</span>
                <span className="block text-[#ea580c] text-[10px] font-bold uppercase tracking-widest">Bharat 2026 INDIA</span>
             </div>
          </div>

        </div>
      </div>

      {/* --- STRICT NAV BAR (Sticky) --- */}
      <header className="sticky top-0 z-50 bg-[#0f172a] shadow-md border-b-2 border-emerald-600">
        <div className="w-full max-w-[1720px] mx-auto px-4 flex items-center justify-between h-14">
          
          {/* Desktop Nav */}
          <div className="hidden md:flex items-center h-full no-scrollbar overflow-x-auto">
            {navLinks.map((item) => (
              <button
                key={item.id}
                onClick={() => switchModule(item.id)}
                className={+""+whitespace-nowrap flex items-center gap-2 px-5 h-full text-xs font-bold transition-all border-b-4 +"$"+{
                  module === item.id 
                    ? 'border-emerald-500 text-white bg-white/10' 
                    : 'border-transparent text-slate-300 hover:bg-white/5 hover:text-white'
                }+""+}
              >
                <item.icon size={14} className={module === item.id ? 'text-emerald-400' : 'text-slate-400'} />
                {item.label}
              </button>
            ))}
          </div>

          {/* Right Action */}
          <div className="flex items-center gap-3 ml-auto py-2">
            <button onClick={() => navigate('/login')} className="bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-1.5 text-xs font-bold flex items-center gap-2 border border-emerald-500 rounded transition-colors shadow-sm uppercase tracking-wider">
              <LogIn size={14} /> Official Login
            </button>
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden p-1.5 rounded text-white bg-slate-800 border border-slate-700">
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute w-full left-0 bg-[#0f172a] border-b border-slate-700 shadow-xl z-50">
            {navLinks.map((item) => (
              <button
                key={item.id}
                onClick={() => { switchModule(item.id); setMobileMenuOpen(false); }}
                className={+""+w-full text-left flex items-center gap-3 px-5 py-3.5 text-sm font-bold border-l-4 transition-colors +"$"+{
                  module === item.id 
                    ? 'border-emerald-500 text-white bg-white/10' 
                    : 'border-transparent text-slate-300 hover:bg-white/5 hover:text-white'
                }+""+}
              >
                <item.icon size={16} className={module === item.id ? 'text-emerald-400' : 'text-slate-400'} />
                {item.label}
              </button>
            ))}
          </div>
        )}
      </header>'''

with open('Frontent/src/pages/Landing.jsx', 'r', encoding='utf-8') as f:
    content = f.read()

start_idx = content.find('{/* --- ACCESSIBILITY / TOP BAR --- */}')
end_idx = content.find('{/* Inner Scroll Container */}')

if start_idx != -1 and end_idx != -1:
    new_content = content[:start_idx] + header + '\n\n      ' + content[end_idx:]
    with open('Frontent/src/pages/Landing.jsx', 'w', encoding='utf-8') as f:
        f.write(new_content)
    print('Header Successfully Upgraded.')
else:
    print('Markers not found')

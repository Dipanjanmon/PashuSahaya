import re

with open('Frontent/src/pages/LandingPanes.jsx', 'r', encoding='utf-8') as f:
    content = f.read()

# Replace ModHero
mod_hero_regex = re.compile(r'function ModHero.*?<\/section>\s*\)\s*}', re.DOTALL)
new_mod_hero = '''function ModHero({ crumb, live, liveCls, title, accent, accentCls, desc, buttons, bg, overlay, ring, ringNote }) {
  return (
    <section className="relative rounded-3xl overflow-hidden shadow-2xl shadow-emerald-900/5 mb-8 border border-slate-200/50 dark:border-slate-800 fade-up">
      <img className="absolute inset-0 w-full h-full object-cover" src={IMG[bg] || bg} alt="" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:30px_30px] mix-blend-overlay"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent"></div>
      <div className="relative z-10 px-6 md:px-10 py-10 flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-4">
            <span className="inline-flex items-center gap-1.5 bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 text-[10px] md:text-xs font-black uppercase tracking-widest px-3 py-1.5 rounded-full backdrop-blur-md">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              {live}
            </span>
            <span className="text-[10px] uppercase tracking-[0.22em] text-emerald-100 font-bold bg-white/10 px-3 py-1.5 rounded-full backdrop-blur-md border border-white/20">{crumb}</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-black text-white leading-[1.1] tracking-tight">
            {title} <span className={accentCls || 'text-emerald-400'}>{accent}</span>
          </h1>
          <p className="mt-3 text-emerald-50/90 text-sm md:text-base font-medium max-w-2xl leading-relaxed">{desc}</p>
          {buttons && <div className="mt-6 flex flex-wrap gap-4">{buttons}</div>}
        </div>
        <div className="flex flex-col items-center gap-3 shrink-0">
          {ring && (
            <div className="bg-slate-900/60 backdrop-blur-md border border-white/20 rounded-2xl p-6 text-center shadow-2xl">
              <div className="text-[10px] uppercase tracking-widest text-emerald-400 font-black mb-1">{ring.label}</div>
              <div className="text-4xl font-black text-white tracking-tighter mb-1">{ring.value}</div>
              <div className={`text-xs font-bold ${ring.subCls || 'text-slate-300'}`}>{ring.sub}</div>
              <div className="text-[10px] text-slate-400 font-semibold tracking-wide mt-3 pt-3 border-t border-white/10">{ringNote}</div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}'''
content = mod_hero_regex.sub(new_mod_hero, content)

# Replace KpiRow
kpi_row_regex = re.compile(r'function KpiRow.*?<\/section>\s*\)\s*}', re.DOTALL)
new_kpi_row = '''function KpiRow({ items }) {
  return (
    <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {items.map((k, i) => (
        <div key={i} className="group bg-white dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-2xl p-5 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 fade-up relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-slate-100 to-transparent dark:from-slate-700/30 rounded-bl-full -z-10 group-hover:scale-125 transition-transform duration-500"></div>
          <div className="flex items-center justify-between mb-4">
            <span className={`text-[9px] font-black uppercase tracking-widest px-2.5 py-1 rounded-md ${k.tagCls}`}>{k.tag}</span>
            <div className={`w-10 h-10 rounded-xl ${k.iconCls} flex items-center justify-center transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110`}>
              <k.icon className="w-5 h-5" />
            </div>
          </div>
          <div className={`text-3xl font-black tracking-tighter text-slate-900 dark:text-white ${k.valueCls || ''}`}>{k.value}</div>
          <div className="text-xs font-bold text-slate-500 dark:text-slate-400 mt-1">{k.sub}</div>
        </div>
      ))}
    </section>
  )
}'''
content = kpi_row_regex.sub(new_kpi_row, content)

with open('Frontent/src/pages/LandingPanes.jsx', 'w', encoding='utf-8') as f:
    f.write(content)
print('LandingPanes updated successfully.')

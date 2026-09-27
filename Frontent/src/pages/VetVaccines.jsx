import React, { useState } from 'react';
import GovtLayout from '../layouts/GovtLayout';
import { Syringe, Plus, CheckCircle, Clock, MapPin, X, Activity } from 'lucide-react';

export default function VetVaccines() {
  const [showModal, setShowModal] = useState(false);
  const [records, setRecords] = useState([
    { id: 'VAC-2026-001', disease: 'Foot and Mouth Disease (FMD)', location: 'Village A, Block 4', target: 500, completed: 500, date: '2026-09-15', status: 'completed' },
    { id: 'VAC-2026-002', disease: 'Brucellosis', location: 'Sonipat Main District', target: 1200, completed: 840, date: '2026-09-28', status: 'ongoing' },
    { id: 'VAC-2026-003', disease: 'Lumpy Skin Disease (LSD)', location: 'Village C, Block 1', target: 300, completed: 0, date: '2026-10-05', status: 'upcoming' },
  ]);

  const [formData, setFormData] = useState({ disease: 'FMD', location: '', target: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    const newRecord = {
      id: 'VAC-2026-' + Math.floor(100 + Math.random() * 900),
      disease: formData.disease,
      location: formData.location,
      target: parseInt(formData.target) || 0,
      completed: 0,
      date: new Date().toISOString().split('T')[0],
      status: 'upcoming'
    };
    setRecords([newRecord, ...records]);
    setShowModal(false);
    setFormData({ disease: 'FMD', location: '', target: '' });
  };

  const getStatusBadge = (status) => {
    if (status === 'completed') return <span className="bg-emerald-100 text-emerald-800 border-emerald-200 px-2 py-0.5 rounded-sm border text-[10px] font-bold uppercase tracking-widest">Completed</span>;
    if (status === 'ongoing') return <span className="bg-blue-100 text-blue-800 border-blue-200 px-2 py-0.5 rounded-sm border text-[10px] font-bold uppercase tracking-widest">Ongoing</span>;
    return <span className="bg-amber-100 text-amber-800 border-amber-200 px-2 py-0.5 rounded-sm border text-[10px] font-bold uppercase tracking-widest">Upcoming</span>;
  };

  return (
    <GovtLayout role="VET" title="National Vaccination Log">
      
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <div>
          <h2 className="text-xl font-bold text-slate-900 tracking-tight">Immunization Drives</h2>
          <p className="text-sm text-slate-500 font-medium">Track and schedule block-level livestock vaccination programs.</p>
        </div>
        <button onClick={() => setShowModal(true)} className="bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2.5 rounded text-xs font-bold uppercase tracking-widest shadow-sm transition-colors flex items-center justify-center border border-emerald-700">
          <Plus size={16} className="mr-2" /> Log New Drive
        </button>
      </div>

      <div className="bg-white rounded-md border border-slate-300 shadow-sm overflow-hidden">
        <div className="border-b border-slate-300 bg-slate-50 px-6 py-4 flex items-center">
          <Syringe className="mr-2 text-slate-500" size={18} />
          <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider">Campaign Registry</h3>
        </div>

        <div className="divide-y divide-slate-200">
          {records.map((r, i) => (
            <div key={i} className="p-6 hover:bg-slate-50 transition-colors flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-sm font-bold text-slate-900">{r.id}</span>
                  {getStatusBadge(r.status)}
                  <span className="text-xs text-slate-500 font-bold">{r.date}</span>
                </div>
                
                <h4 className="text-lg font-bold text-slate-800 mb-1">{r.disease}</h4>
                <div className="flex items-center text-sm text-slate-600 mt-2">
                  <MapPin size={14} className="mr-1.5 text-slate-400" />
                  <span className="font-bold mr-1 text-slate-700">Target Zone:</span> {r.location}
                </div>
              </div>
              
              <div className="w-full md:w-64 bg-slate-50 border border-slate-200 rounded p-4 shrink-0">
                <div className="flex justify-between items-end mb-1">
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Coverage Target</span>
                  <span className="text-sm font-bold text-slate-900">{r.completed} / {r.target}</span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-2 mt-2 overflow-hidden mb-3">
                  <div 
                    className={`h-2 rounded-full ${r.status === 'completed' ? 'bg-emerald-500' : 'bg-blue-500'}`} 
                    style={{ width: `${Math.min(100, (r.completed / r.target) * 100)}%` }}
                  ></div>
                </div>
                <div className="flex justify-end border-t border-slate-200 pt-3">
                   <button 
                     onClick={() => setRecords(records.filter(record => record.id !== r.id))}
                     className="text-[10px] font-bold uppercase tracking-wider text-red-500 hover:text-red-700 hover:bg-red-50 px-3 py-1 rounded transition-colors flex items-center gap-1"
                   >
                     <X size={12} /> Cancel Drive
                   </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* NEW DRIVE MODAL */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-md shadow-2xl w-full max-w-md border border-slate-300 overflow-hidden flex flex-col">
            <div className="px-5 py-4 border-b border-slate-200 bg-slate-50 flex justify-between items-center">
              <h3 className="text-base font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
                <Syringe size={18} className="text-emerald-600" /> Schedule Immunization
              </h3>
              <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-slate-700"><X size={20}/></button>
            </div>
            <form onSubmit={handleSubmit} className="p-5">
              <div className="space-y-4">
                <div>
                  <label className="text-xs font-bold text-slate-700 mb-2 block">Disease Target</label>
                  <select 
                    required 
                    value={formData.disease}
                    onChange={(e) => setFormData({...formData, disease: e.target.value})}
                    className="w-full border border-slate-300 rounded p-2.5 text-sm font-medium bg-slate-50 outline-none focus:border-emerald-500 focus:ring-1"
                  >
                    <option value="Foot and Mouth Disease (FMD)">Foot and Mouth Disease (FMD)</option>
                    <option value="Brucellosis">Brucellosis</option>
                    <option value="Lumpy Skin Disease (LSD)">Lumpy Skin Disease (LSD)</option>
                    <option value="Peste des Petits Ruminants (PPR)">PPR (Goats/Sheep)</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700 mb-2 block">Location / Block Name</label>
                  <input 
                    type="text" 
                    required 
                    value={formData.location}
                    onChange={(e) => setFormData({...formData, location: e.target.value})}
                    className="w-full border border-slate-300 rounded p-2.5 text-sm font-medium bg-white outline-none focus:border-emerald-500 focus:ring-1" 
                    placeholder="e.g. Village B, District 4"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700 mb-2 block">Target Livestock Count</label>
                  <input 
                    type="number" 
                    required 
                    min="1"
                    value={formData.target}
                    onChange={(e) => setFormData({...formData, target: e.target.value})}
                    className="w-full border border-slate-300 rounded p-2.5 text-sm font-medium bg-white outline-none focus:border-emerald-500 focus:ring-1" 
                    placeholder="Number of doses required"
                  />
                </div>
              </div>
              <div className="flex gap-3 pt-6 mt-2 border-t border-slate-100">
                <button type="button" onClick={() => setShowModal(false)} className="flex-1 py-2 border border-slate-300 bg-white rounded text-xs font-bold text-slate-700 uppercase tracking-wider hover:bg-slate-50">Cancel</button>
                <button type="submit" className="flex-1 py-2 border border-emerald-700 bg-emerald-600 rounded text-xs font-bold text-white uppercase tracking-wider hover:bg-emerald-500 shadow-sm">Schedule Drive</button>
              </div>
            </form>
          </div>
        </div>
      )}

    </GovtLayout>
  );
}

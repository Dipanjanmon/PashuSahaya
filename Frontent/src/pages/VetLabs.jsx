import React, { useState } from 'react';
import GovtLayout from '../layouts/GovtLayout';
import { FlaskConical, Plus, CheckCircle, Clock, MapPin, X, FileSearch, AlertTriangle } from 'lucide-react';

export default function VetLabs() {
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [showResultModal, setShowResultModal] = useState(null);
  
  const [samples, setSamples] = useState([
    { id: 'LAB-7742', caseId: 'CAS-9922', type: 'Blood Serum', location: 'Village C, Block 1', date: '2026-09-24', status: 'completed', result: 'Positive for LSD. Initiate quarantine protocols.' },
    { id: 'LAB-7745', caseId: 'CAS-9930', type: 'Tissue Biopsy', location: 'Village A, Block 4', date: '2026-09-25', status: 'pending', result: null },
    { id: 'LAB-7746', caseId: 'CAS-9910', type: 'Nasal Swab', location: 'Village B, Block 2', date: '2026-09-20', status: 'completed', result: 'Negative for FMD. Confirmed standard viral pneumonia.' },
  ]);

  const [formData, setFormData] = useState({ caseId: '', type: 'Blood Serum', location: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    const newSample = {
      id: 'LAB-' + Math.floor(1000 + Math.random() * 9000),
      caseId: formData.caseId,
      type: formData.type,
      location: formData.location,
      date: new Date().toISOString().split('T')[0],
      status: 'pending',
      result: null
    };
    setSamples([newSample, ...samples]);
    setShowSubmitModal(false);
    setFormData({ caseId: '', type: 'Blood Serum', location: '' });
  };

  return (
    <GovtLayout role="VET" title="Laboratory Sample Tracking">
      
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <div>
          <h2 className="text-xl font-bold text-slate-900 tracking-tight">Pathology Diagnostics</h2>
          <p className="text-sm text-slate-500 font-medium">Track field samples sent to regional veterinary laboratories.</p>
        </div>
        <button onClick={() => setShowSubmitModal(true)} className="bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2.5 rounded text-xs font-bold uppercase tracking-widest shadow-sm transition-colors flex items-center justify-center border border-emerald-700">
          <Plus size={16} className="mr-2" /> Submit Sample
        </button>
      </div>

      <div className="bg-white rounded-md border border-slate-300 shadow-sm overflow-hidden min-h-[400px]">
        <div className="border-b border-slate-300 bg-slate-50 px-6 py-4 flex items-center">
          <FlaskConical className="mr-2 text-slate-500" size={18} />
          <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider">Sample Registry</h3>
        </div>

        <div className="divide-y divide-slate-200">
          {samples.map((s, i) => (
            <div key={i} className="p-6 hover:bg-slate-50 transition-colors flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-sm font-black text-slate-900">{s.id}</span>
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Case: {s.caseId}</span>
                  {s.status === 'completed' ? (
                    <span className="bg-emerald-100 text-emerald-800 border-emerald-200 px-2 py-0.5 rounded-sm border text-[10px] font-bold uppercase tracking-widest flex items-center gap-1"><CheckCircle size={10}/> Analyzed</span>
                  ) : (
                    <span className="bg-amber-100 text-amber-800 border-amber-200 px-2 py-0.5 rounded-sm border text-[10px] font-bold uppercase tracking-widest flex items-center gap-1"><Clock size={10}/> Processing</span>
                  )}
                  <span className="text-xs text-slate-500 font-bold ml-auto md:ml-0">{s.date}</span>
                </div>
                
                <h4 className="text-base font-bold text-slate-800 mb-1">{s.type}</h4>
                <div className="flex items-center text-sm text-slate-600 mt-2">
                  <MapPin size={14} className="mr-1.5 text-slate-400" />
                  <span className="font-bold mr-1 text-slate-700">Origin:</span> {s.location}
                </div>
              </div>
              
              <div className="shrink-0 mt-2 md:mt-0">
                {s.status === 'completed' ? (
                  <button onClick={() => setShowResultModal(s)} className="w-full md:w-auto px-4 py-2 border border-emerald-600 text-emerald-700 bg-emerald-50 rounded text-xs font-bold uppercase tracking-wider hover:bg-emerald-100 transition-colors flex items-center justify-center gap-2 shadow-sm">
                    <FileSearch size={14} /> View Report
                  </button>
                ) : (
                  <button disabled className="w-full md:w-auto px-4 py-2 border border-slate-200 text-slate-400 bg-slate-50 rounded text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 cursor-not-allowed">
                    <Clock size={14} /> Awaiting Lab
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* VIEW RESULT MODAL */}
      {showResultModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-md shadow-2xl w-full max-w-md border border-slate-300 overflow-hidden flex flex-col">
            <div className="px-5 py-4 border-b border-slate-200 bg-slate-50 flex justify-between items-center">
              <h3 className="text-base font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
                <FlaskConical size={18} className="text-emerald-600" /> Lab Report: {showResultModal.id}
              </h3>
              <button onClick={() => setShowResultModal(null)} className="text-slate-400 hover:text-slate-700"><X size={20}/></button>
            </div>
            <div className="p-6">
              <div className="mb-4">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Associated Case / Location</p>
                <p className="text-sm font-bold text-slate-900">{showResultModal.caseId} • {showResultModal.location}</p>
              </div>
              <div className="mb-6">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Sample Type</p>
                <p className="text-sm font-bold text-slate-900">{showResultModal.type}</p>
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded p-4 border-l-4 border-l-slate-800">
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2">Diagnostic Findings</p>
                <p className="text-sm font-medium text-slate-800 leading-relaxed">{showResultModal.result}</p>
                {showResultModal.result.toLowerCase().includes('positive') && (
                  <div className="mt-3 flex items-start gap-2 text-red-700 bg-red-50 p-2 rounded border border-red-200">
                    <AlertTriangle size={14} className="shrink-0 mt-0.5"/>
                    <p className="text-xs font-bold uppercase tracking-wider">Pathogen Detected. Follow strict bio-security guidelines.</p>
                  </div>
                )}
              </div>
            </div>
            <div className="px-5 py-4 border-t border-slate-200 bg-slate-50 flex justify-end">
              <button onClick={() => setShowResultModal(null)} className="px-5 py-2 border border-slate-300 bg-white rounded text-xs font-bold text-slate-700 uppercase tracking-wider hover:bg-slate-100">Close Record</button>
            </div>
          </div>
        </div>
      )}

      {/* NEW SAMPLE MODAL */}
      {showSubmitModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-md shadow-2xl w-full max-w-md border border-slate-300 overflow-hidden flex flex-col">
            <div className="px-5 py-4 border-b border-slate-200 bg-slate-50 flex justify-between items-center">
              <h3 className="text-base font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
                <Plus size={18} className="text-emerald-600" /> Dispatch New Sample
              </h3>
              <button onClick={() => setShowSubmitModal(false)} className="text-slate-400 hover:text-slate-700"><X size={20}/></button>
            </div>
            <form onSubmit={handleSubmit} className="p-5">
              <div className="space-y-4">
                <div>
                  <label className="text-xs font-bold text-slate-700 mb-2 block">Link to Field Case ID</label>
                  <input 
                    type="text" 
                    required 
                    value={formData.caseId}
                    onChange={(e) => setFormData({...formData, caseId: e.target.value.toUpperCase()})}
                    className="w-full border border-slate-300 rounded p-2.5 text-sm font-medium bg-white outline-none focus:border-emerald-500 focus:ring-1 uppercase" 
                    placeholder="e.g. CAS-9925"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700 mb-2 block">Specimen Type</label>
                  <select 
                    required 
                    value={formData.type}
                    onChange={(e) => setFormData({...formData, type: e.target.value})}
                    className="w-full border border-slate-300 rounded p-2.5 text-sm font-medium bg-slate-50 outline-none focus:border-emerald-500 focus:ring-1"
                  >
                    <option value="Blood Serum">Blood Serum</option>
                    <option value="Tissue Biopsy">Tissue Biopsy</option>
                    <option value="Nasal/Oral Swab">Nasal/Oral Swab</option>
                    <option value="Milk Sample">Milk Sample</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700 mb-2 block">Collection Location</label>
                  <input 
                    type="text" 
                    required 
                    value={formData.location}
                    onChange={(e) => setFormData({...formData, location: e.target.value})}
                    className="w-full border border-slate-300 rounded p-2.5 text-sm font-medium bg-white outline-none focus:border-emerald-500 focus:ring-1" 
                    placeholder="e.g. Village B, District 4"
                  />
                </div>
              </div>
              <div className="flex gap-3 pt-6 mt-2 border-t border-slate-100">
                <button type="button" onClick={() => setShowSubmitModal(false)} className="flex-1 py-2 border border-slate-300 bg-white rounded text-xs font-bold text-slate-700 uppercase tracking-wider hover:bg-slate-50">Cancel</button>
                <button type="submit" className="flex-1 py-2 border border-emerald-700 bg-emerald-600 rounded text-xs font-bold text-white uppercase tracking-wider hover:bg-emerald-500 shadow-sm">Submit to Lab</button>
              </div>
            </form>
          </div>
        </div>
      )}

    </GovtLayout>
  );
}

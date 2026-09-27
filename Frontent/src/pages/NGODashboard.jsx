import React, { useState, useEffect } from 'react';
import GovtLayout from '../layouts/GovtLayout';
import { ClipboardList, CheckCircle, Clock, Syringe, ChevronRight, MapPin, Eye, FileText, X, AlertTriangle, ShieldCheck, Activity, Camera } from 'lucide-react';
import AIHelpDesk from '../components/AIHelpDesk';

export default function NGODashboard() {
  const [activeTab, setActiveTab] = useState('pending');
  const [selectedCase, setSelectedCase] = useState(null);
  const [updateCaseId, setUpdateCaseId] = useState(null);
  const [actionNotes, setActionNotes] = useState('');
  const [expandedImage, setExpandedImage] = useState(null);
  
  // Real-time persistent state via localStorage
  const getInitialCases = () => {
    const stored = localStorage.getItem('pashu_cases');
    if (stored) return JSON.parse(stored);
    
    const initial = [
      { id: 'CAS-9921', farmer: 'Suresh Das', animal: 'Cow', symptoms: 'High fever, blisters on mouth', location: 'Village A, Block 4', status: 'pending', date: '2026-09-25 09:30 AM', aiRisk: 'HIGH', diagnosis: 'Foot and Mouth Disease (FMD)' },
      { id: 'CAS-9922', farmer: 'Amit Patel', animal: 'Buffalo', symptoms: 'Reduced milk yield, lethargy', location: 'Village C, Block 1', status: 'pending', date: '2026-09-24 02:15 PM', aiRisk: 'MEDIUM', diagnosis: 'Lumpy Skin Disease Suspected' },
      { id: 'CAS-9910', farmer: 'Ramesh Singh', animal: 'Goat', symptoms: 'Coughing, nasal discharge', location: 'Village B, Block 2', status: 'resolved', date: '2026-09-20 11:00 AM', aiRisk: 'LOW', diagnosis: 'Common Cold / Pneumonia' },
    ];
    localStorage.setItem('pashu_cases', JSON.stringify(initial));
    return initial;
  };

  const [cases, setCases] = useState(getInitialCases);

  // Listen for real-time incoming cases from the Farmer tab
  useEffect(() => {
    const handleStorageChange = (e) => {
      if (e.key === 'pashu_cases' && e.newValue) {
        setCases(JSON.parse(e.newValue));
        // Play an alert sound for realism
        try {
          const audio = new Audio('/img/alert.mp3'); 
          audio.play();
        } catch (err) {}
      }
    };
    
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const handleResolve = (e) => {
    e.preventDefault();
    const updated = cases.map(c => c.id === updateCaseId ? { ...c, status: 'resolved' } : c);
    setCases(updated);
    localStorage.setItem('pashu_cases', JSON.stringify(updated));
    setUpdateCaseId(null);
    setActionNotes('');
  };

  const pendingCount = cases.filter(c => c.status === 'pending').length;
  const resolvedCount = cases.filter(c => c.status === 'resolved').length;

  return (
    <GovtLayout role="VET" title="Veterinary Operations Hub">
      
      {/* KPI Section - Strict Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white p-5 rounded-md border border-slate-300 border-l-4 border-l-amber-500 shadow-sm flex justify-between items-start">
          <div>
            <p className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">Pending Field Cases</p>
            <h3 className="text-3xl font-bold text-slate-900 mt-1 tracking-tight">{pendingCount}</h3>
          </div>
          <div className="p-1.5 bg-slate-100 rounded border border-slate-200">
             <Clock className="text-amber-500" size={20} />
          </div>
        </div>
        
        <div className="bg-white p-5 rounded-md border border-slate-300 border-l-4 border-l-emerald-600 shadow-sm flex justify-between items-start">
          <div>
            <p className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">Cases Resolved</p>
            <h3 className="text-3xl font-bold text-slate-900 mt-1 tracking-tight">{resolvedCount}</h3>
          </div>
          <div className="p-1.5 bg-slate-100 rounded border border-slate-200">
            <CheckCircle className="text-emerald-600" size={20} />
          </div>
        </div>
        
        <div className="bg-white p-5 rounded-md border border-slate-300 border-l-4 border-l-blue-600 shadow-sm flex justify-between items-start">
          <div>
            <p className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">Active MVU Units</p>
            <h3 className="text-3xl font-bold text-slate-900 mt-1 tracking-tight">4</h3>
          </div>
          <div className="p-1.5 bg-slate-100 rounded border border-slate-200">
            <Syringe className="text-blue-600" size={20} />
          </div>
        </div>
      </div>

      {/* Case Management Table */}
      <div className="bg-white rounded-md border border-slate-300 shadow-sm overflow-hidden relative min-h-[400px]">
        
        {/* Table Header/Tabs */}
        <div className="border-b border-slate-300 bg-slate-50 px-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-3">
          <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider flex items-center">
            <ClipboardList className="mr-2 text-slate-500" size={16} />
            Live Incident Queue
          </h3>
          <div className="flex gap-2">
            <button 
              onClick={() => setActiveTab('pending')}
              className={`px-4 py-2 text-xs font-bold uppercase tracking-wider rounded border ${activeTab === 'pending' ? 'bg-amber-50 text-amber-700 border-amber-300' : 'bg-white text-slate-600 border-slate-300 hover:bg-slate-50'}`}
            >
              Pending ({pendingCount})
            </button>
            <button 
              onClick={() => setActiveTab('resolved')}
              className={`px-4 py-2 text-xs font-bold uppercase tracking-wider rounded border ${activeTab === 'resolved' ? 'bg-emerald-50 text-emerald-700 border-emerald-300' : 'bg-white text-slate-600 border-slate-300 hover:bg-slate-50'}`}
            >
              Resolved ({resolvedCount})
            </button>
          </div>
        </div>

        {/* Data List */}
        <div className="divide-y divide-slate-200">
          {cases.filter(c => c.status === activeTab).length === 0 ? (
            <div className="p-10 text-center text-slate-500 font-medium">No cases found in this category.</div>
          ) : (
            cases.filter(c => c.status === activeTab).map((c, i) => (
              <div key={i} className={`p-5 hover:bg-slate-50 transition-colors flex flex-col md:flex-row md:items-center justify-between gap-4 ${c.date === 'Just Now' ? 'bg-amber-50/30 animate-pulse' : ''}`}>
                
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-1">
                    <span className="text-sm font-bold text-slate-900">{c.id}</span>
                    <span className={`text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-sm border ${c.status === 'pending' ? 'bg-amber-100 text-amber-800 border-amber-200' : 'bg-emerald-100 text-emerald-800 border-emerald-200'}`}>
                      {c.status}
                    </span>
                    {c.aiRisk === 'HIGH' && (
                       <span className="text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-sm border bg-red-100 text-red-800 border-red-200 flex items-center gap-1">
                         <AlertTriangle size={10}/> High Risk
                       </span>
                    )}
                    <span className="text-xs text-slate-500 font-bold">{c.date}</span>
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2 mt-2">
                    <div className="flex items-center text-sm text-slate-600">
                      <FileText size={14} className="mr-2 text-slate-400" />
                      <span className="font-bold mr-1 text-slate-700">Patient:</span> {c.farmer}'s {c.animal}
                    </div>
                    <div className="flex items-center text-sm text-slate-600">
                      <MapPin size={14} className="mr-2 text-slate-400" />
                      <span className="font-bold mr-1 text-slate-700">Location:</span> {c.location}
                    </div>
                  </div>
                </div>
                
                <div className="flex gap-2 shrink-0 border-t md:border-t-0 pt-3 md:pt-0 mt-3 md:mt-0">
                  <button onClick={() => setSelectedCase(c)} className="flex items-center gap-1.5 px-4 py-2 bg-white border border-slate-300 rounded text-xs font-bold text-slate-700 uppercase tracking-wider hover:bg-slate-50 transition-colors">
                    <Eye size={14} /> View
                  </button>
                  {c.status === 'pending' && (
                    <button onClick={() => setUpdateCaseId(c.id)} className="flex items-center gap-1.5 px-4 py-2 bg-emerald-600 border border-emerald-700 rounded text-xs font-bold text-white uppercase tracking-wider hover:bg-emerald-500 transition-colors">
                      Update <ChevronRight size={14} />
                    </button>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* --- VIEW MODAL --- */}
      {selectedCase && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white rounded-md shadow-2xl w-full max-w-2xl border border-slate-300 overflow-hidden flex flex-col max-h-[90vh]">
            <div className="px-6 py-4 border-b border-slate-200 bg-slate-50 flex justify-between items-center">
              <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <ShieldCheck className="text-emerald-600" size={20}/>
                Case Details: {selectedCase.id}
              </h3>
              <button onClick={() => setSelectedCase(null)} className="text-slate-400 hover:text-slate-700"><X size={20}/></button>
            </div>
            <div className="p-6 overflow-y-auto">
              <div className="grid grid-cols-2 gap-6 mb-6">
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Farmer / Reporter</p>
                  <p className="text-sm font-bold text-slate-900">{selectedCase.farmer}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Location</p>
                  <p className="text-sm font-bold text-slate-900">{selectedCase.location}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Reported Symptoms</p>
                  <p className="text-sm font-medium text-slate-700">{selectedCase.symptoms}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Timestamp</p>
                  <p className="text-sm font-medium text-slate-700">{selectedCase.date}</p>
                </div>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-md p-4 mb-6">
                <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-3 flex items-center gap-1.5"><Activity size={12}/> AI Clinical Triage</h4>
                <div className="flex items-center gap-4">
                  <div 
                    onClick={() => selectedCase.image && setExpandedImage(selectedCase.image)}
                    className={`h-20 w-20 bg-slate-200 rounded border border-slate-300 flex items-center justify-center shrink-0 overflow-hidden ${selectedCase.image ? 'cursor-pointer hover:ring-2 hover:ring-emerald-500 transition-all shadow-sm' : ''}`}
                    title={selectedCase.image ? "Click to enlarge clinical photo" : ""}
                  >
                    {selectedCase.image ? (
                      <img src={selectedCase.image} alt="Clinical Scan" className="h-full w-full object-cover hover:scale-110 transition-transform duration-300" />
                    ) : (
                      <Camera size={24} className="text-slate-400" />
                    )}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900">{selectedCase.diagnosis}</p>
                    <p className="text-xs text-slate-500 mt-1">Machine Learning Confidence: 94.2%</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="px-6 py-4 border-t border-slate-200 bg-slate-50 flex justify-end gap-3">
              <button onClick={() => setSelectedCase(null)} className="px-4 py-2 border border-slate-300 bg-white rounded text-xs font-bold text-slate-700 uppercase tracking-wider hover:bg-slate-50">Close Window</button>
            </div>
          </div>
        </div>
      )}

      {/* --- UPDATE / ACTION MODAL --- */}
      {updateCaseId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white rounded-md shadow-2xl w-full max-w-md border border-slate-300 overflow-hidden flex flex-col">
            <div className="px-5 py-4 border-b border-slate-200 bg-slate-50 flex justify-between items-center">
              <h3 className="text-base font-bold text-slate-900 uppercase tracking-wider">Take Action: {updateCaseId}</h3>
              <button onClick={() => setUpdateCaseId(null)} className="text-slate-400 hover:text-slate-700"><X size={20}/></button>
            </div>
            <form onSubmit={handleResolve} className="p-5">
              <div className="mb-4">
                <label className="text-xs font-bold text-slate-700 mb-2 block">Action Taken</label>
                <select required className="w-full border border-slate-300 rounded p-2.5 text-sm font-medium bg-slate-50 outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500">
                  <option value="">Select official protocol...</option>
                  <option value="medication">Prescribed Medication / Tele-consult</option>
                  <option value="mvu">Dispatched Mobile Vet Unit (MVU)</option>
                  <option value="quarantine">Initiated Quarantine Protocol</option>
                  <option value="false_alarm">False Alarm / Resolved</option>
                </select>
              </div>
              <div className="mb-6">
                <label className="text-xs font-bold text-slate-700 mb-2 block">Clinical Notes (Optional)</label>
                <textarea 
                  rows="3" 
                  value={actionNotes}
                  onChange={(e) => setActionNotes(e.target.value)}
                  className="w-full border border-slate-300 rounded p-2.5 text-sm font-medium bg-white outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500" 
                  placeholder="Enter medical notes or dispatch IDs..."
                ></textarea>
              </div>
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setUpdateCaseId(null)} className="flex-1 py-2 border border-slate-300 bg-white rounded text-xs font-bold text-slate-700 uppercase tracking-wider hover:bg-slate-50">Cancel</button>
                <button type="submit" className="flex-1 py-2 border border-emerald-700 bg-emerald-600 rounded text-xs font-bold text-white uppercase tracking-wider hover:bg-emerald-500">Confirm & Resolve</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* --- EXPANDED IMAGE MODAL --- */}
      {expandedImage && (
        <div 
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/95 backdrop-blur-sm animate-in fade-in"
          onClick={() => setExpandedImage(null)}
        >
          <button 
            className="absolute top-6 right-6 text-slate-400 hover:text-white transition-colors bg-black/50 p-2 rounded-full"
            onClick={() => setExpandedImage(null)}
          >
            <X size={28} />
          </button>
          <img 
            src={expandedImage} 
            alt="Expanded Clinical Scan" 
            className="max-w-full max-h-[90vh] object-contain rounded-md shadow-2xl border border-white/10" 
            onClick={(e) => e.stopPropagation()} 
          />
        </div>
      )}

      {/* Floating AI Assistant added to Bottom Right */}
      <AIHelpDesk />

    </GovtLayout>
  );
}

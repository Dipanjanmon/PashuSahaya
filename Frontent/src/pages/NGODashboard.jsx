import React, { useState } from 'react';
import GovtLayout from '../layouts/GovtLayout';
import { ClipboardList, CheckCircle, Clock, Syringe, ChevronRight, MapPin, Eye, FileText } from 'lucide-react';

export default function NGODashboard() {
  const [activeTab, setActiveTab] = useState('pending');

  const cases = [
    { id: 'CAS-9921', animal: 'Cow', symptoms: 'High fever, blisters on mouth', location: 'Village A, Block 4', status: 'pending', date: '2026-09-25' },
    { id: 'CAS-9922', animal: 'Buffalo', symptoms: 'Reduced milk yield, lethargy', location: 'Village C, Block 1', status: 'pending', date: '2026-09-24' },
    { id: 'CAS-9910', animal: 'Goat', symptoms: 'Coughing, nasal discharge', location: 'Village B, Block 2', status: 'resolved', date: '2026-09-20' },
  ];

  return (
    <GovtLayout role="VET" title="Field Operations Hub">
      
      {/* KPI Section - Strict Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white p-5 rounded-md border border-slate-300 border-l-4 border-l-amber-500 shadow-sm flex justify-between items-start">
          <div>
            <p className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">Pending Field Visits</p>
            <h3 className="text-3xl font-bold text-slate-900 mt-1 tracking-tight">12</h3>
          </div>
          <div className="p-1.5 bg-slate-100 rounded border border-slate-200">
             <Clock className="text-amber-500" size={20} />
          </div>
        </div>
        
        <div className="bg-white p-5 rounded-md border border-slate-300 border-l-4 border-l-emerald-600 shadow-sm flex justify-between items-start">
          <div>
            <p className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">Cases Resolved (Month)</p>
            <h3 className="text-3xl font-bold text-slate-900 mt-1 tracking-tight">84</h3>
          </div>
          <div className="p-1.5 bg-slate-100 rounded border border-slate-200">
            <CheckCircle className="text-emerald-600" size={20} />
          </div>
        </div>
        
        <div className="bg-white p-5 rounded-md border border-slate-300 border-l-4 border-l-blue-600 shadow-sm flex justify-between items-start">
          <div>
            <p className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">Vaccines Administered</p>
            <h3 className="text-3xl font-bold text-slate-900 mt-1 tracking-tight">450</h3>
          </div>
          <div className="p-1.5 bg-slate-100 rounded border border-slate-200">
            <Syringe className="text-blue-600" size={20} />
          </div>
        </div>
      </div>

      {/* Case Management */}
      <div className="bg-white rounded-md border border-slate-300 shadow-sm overflow-hidden">
        
        {/* Table Header/Tabs */}
        <div className="border-b border-slate-300 bg-slate-50 px-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-3">
          <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider flex items-center">
            <ClipboardList className="mr-2 text-slate-500" size={16} />
            Assigned Field Cases
          </h3>
          <div className="flex gap-2">
            <button 
              onClick={() => setActiveTab('pending')}
              className={`px-4 py-2 text-xs font-bold uppercase tracking-wider rounded border ${activeTab === 'pending' ? 'bg-amber-50 text-amber-700 border-amber-200' : 'bg-white text-slate-600 border-slate-300 hover:bg-slate-50'}`}
            >
              Pending (2)
            </button>
            <button 
              onClick={() => setActiveTab('resolved')}
              className={`px-4 py-2 text-xs font-bold uppercase tracking-wider rounded border ${activeTab === 'resolved' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-white text-slate-600 border-slate-300 hover:bg-slate-50'}`}
            >
              Resolved (1)
            </button>
          </div>
        </div>

        {/* Data List (Flat, Strict rows instead of floating cards) */}
        <div className="divide-y divide-slate-200">
          {cases.filter(c => c.status === activeTab).length === 0 ? (
            <div className="p-10 text-center text-slate-500 font-medium">No cases found in this category.</div>
          ) : (
            cases.filter(c => c.status === activeTab).map((c, i) => (
              <div key={i} className="p-5 hover:bg-slate-50 transition-colors flex flex-col md:flex-row md:items-center justify-between gap-4">
                
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-1">
                    <span className="text-sm font-bold text-slate-900">{c.id}</span>
                    <span className={`text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-sm border ${c.status === 'pending' ? 'bg-amber-100 text-amber-800 border-amber-200' : 'bg-emerald-100 text-emerald-800 border-emerald-200'}`}>
                      {c.status}
                    </span>
                    <span className="text-xs text-slate-500 font-medium">{c.date}</span>
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2 mt-2">
                    <div className="flex items-center text-sm text-slate-600">
                      <FileText size={14} className="mr-2 text-slate-400" />
                      <span className="font-bold mr-1 text-slate-700">Patient:</span> {c.animal} - {c.symptoms}
                    </div>
                    <div className="flex items-center text-sm text-slate-600">
                      <MapPin size={14} className="mr-2 text-slate-400" />
                      <span className="font-bold mr-1 text-slate-700">Location:</span> {c.location}
                    </div>
                  </div>
                </div>
                
                <div className="flex gap-2 shrink-0 border-t md:border-t-0 pt-3 md:pt-0 mt-3 md:mt-0">
                  <button className="flex items-center gap-1.5 px-4 py-2 bg-white border border-slate-300 rounded text-xs font-bold text-slate-700 uppercase tracking-wider hover:bg-slate-50 transition-colors">
                    <Eye size={14} /> View
                  </button>
                  {c.status === 'pending' && (
                    <button className="flex items-center gap-1.5 px-4 py-2 bg-emerald-600 border border-emerald-700 rounded text-xs font-bold text-white uppercase tracking-wider hover:bg-emerald-500 transition-colors">
                      Update <ChevronRight size={14} />
                    </button>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>

    </GovtLayout>
  );
}

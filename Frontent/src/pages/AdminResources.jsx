import React, { useState, useEffect } from 'react';
import GovtLayout from '../layouts/GovtLayout';
import { PackageSearch, Truck, ShieldCheck, FileText } from 'lucide-react';
import AIHelpDesk from '../components/AIHelpDesk';

export default function AdminResources() {
  const [cases, setCases] = useState(() => {
    const stored = localStorage.getItem('pashu_cases');
    if (stored) return JSON.parse(stored);
    return [];
  });

  useEffect(() => {
    const handleStorageChange = (e) => {
      if (e.key === 'pashu_cases' && e.newValue) {
        setCases(JSON.parse(e.newValue));
      }
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  // Calculate strict real metrics for resources
  const emergencyDispatches = cases.filter(c => c.type === 'visit_request').length;
  const standardReports = cases.filter(c => c.type !== 'visit_request').length;
  const casesResolved = cases.filter(c => c.status === 'resolved').length;
  const casesPending = cases.filter(c => c.status === 'pending').length;

  return (
    <GovtLayout role="ADMIN" title="Resource Allocation & Logistics">
      
      <div className="bg-white p-6 rounded-md border border-slate-300 shadow-sm mb-6 flex flex-col md:flex-row justify-between md:items-center gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2 mb-2">
            <PackageSearch className="text-emerald-600" /> National Resource Management
          </h2>
          <p className="text-sm text-slate-500">Live tracker of Mobile Vet Units (MVUs) deployed, reports processed, and case resolution bandwidth based on real grid data.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        
        <div className="bg-slate-900 text-white p-5 rounded-md shadow-lg border border-slate-700 relative overflow-hidden">
          <div className="absolute -right-4 -bottom-4 opacity-10"><Truck size={100} /></div>
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1 relative z-10">Total MVU Dispatches</p>
          <p className="text-4xl font-black relative z-10">{emergencyDispatches}</p>
          <div className="mt-4 pt-3 border-t border-slate-700 text-xs font-bold text-emerald-400 relative z-10">Emergency Vehicles Requested</div>
        </div>

        <div className="bg-white p-5 rounded-md shadow-sm border border-slate-300 relative overflow-hidden">
          <div className="absolute -right-4 -bottom-4 opacity-5"><FileText size={100} /></div>
          <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1 relative z-10">Standard Reports</p>
          <p className="text-4xl font-black text-slate-800 relative z-10">{standardReports}</p>
          <div className="mt-4 pt-3 border-t border-slate-200 text-xs font-bold text-slate-500 relative z-10">Awaiting or processed via AI Triage</div>
        </div>

        <div className="bg-white p-5 rounded-md shadow-sm border border-slate-300 relative overflow-hidden">
          <div className="absolute -right-4 -bottom-4 opacity-5 text-emerald-600"><ShieldCheck size={100} /></div>
          <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1 relative z-10">Cases Resolved by Vets</p>
          <p className="text-4xl font-black text-emerald-600 relative z-10">{casesResolved}</p>
          <div className="mt-4 pt-3 border-t border-slate-200 text-xs font-bold text-slate-500 relative z-10">Closed / Addressed successfully</div>
        </div>

        <div className="bg-white p-5 rounded-md shadow-sm border border-slate-300 relative overflow-hidden">
          <div className="absolute -right-4 -bottom-4 opacity-5 text-amber-500"><PackageSearch size={100} /></div>
          <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1 relative z-10">Pending Queue Workload</p>
          <p className="text-4xl font-black text-amber-600 relative z-10">{casesPending}</p>
          <div className="mt-4 pt-3 border-t border-slate-200 text-xs font-bold text-slate-500 relative z-10">Current bandwidth strain</div>
        </div>

      </div>

      <div className="bg-white border border-slate-300 shadow-sm rounded-md overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200 bg-slate-50">
          <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider">Live Case Log Breakdown</h3>
        </div>
        <div className="divide-y divide-slate-100">
          {cases.length === 0 ? (
            <div className="p-10 text-center text-slate-500 font-medium">No real data available to track resources.</div>
          ) : (
            cases.map((c, i) => (
              <div key={i} className="p-4 hover:bg-slate-50 transition-colors grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
                <div className="md:col-span-1">
                  <span className="text-xs font-bold text-slate-900 block">{c.id}</span>
                  <span className="text-[10px] font-bold text-slate-400 uppercase">{c.date}</span>
                </div>
                <div className="md:col-span-1 text-sm font-medium text-slate-700">
                  {c.location}
                </div>
                <div className="md:col-span-1">
                  {c.type === 'visit_request' ? (
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold bg-purple-100 text-purple-800 px-2 py-1 rounded border border-purple-200 uppercase tracking-widest">
                      <Truck size={10}/> MVU Dispatched
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold bg-blue-100 text-blue-800 px-2 py-1 rounded border border-blue-200 uppercase tracking-widest">
                      <FileText size={10}/> Tele-Triage
                    </span>
                  )}
                </div>
                <div className="md:col-span-1 text-right">
                  <span className={`text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded border ${c.status === 'pending' ? 'bg-amber-50 text-amber-700 border-amber-200' : 'bg-emerald-50 text-emerald-700 border-emerald-200'}`}>
                    {c.status}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      <AIHelpDesk />
    </GovtLayout>
  );
}

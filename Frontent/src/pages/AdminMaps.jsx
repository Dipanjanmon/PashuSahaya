import React, { useState, useEffect } from 'react';
import GovtLayout from '../layouts/GovtLayout';
import { Map as MapIcon, MapPin, AlertTriangle } from 'lucide-react';
import AIHelpDesk from '../components/AIHelpDesk';

export default function AdminMaps() {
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

  // Calculate actual outbreaks grouped by location based on real data
  const locationData = cases.reduce((acc, c) => {
    const loc = c.location || 'Unknown Area';
    if (!acc[loc]) {
      acc[loc] = { total: 0, critical: 0, cases: [] };
    }
    acc[loc].total += 1;
    if (c.aiRisk === 'URGENT' || c.aiRisk === 'HIGH') {
      acc[loc].critical += 1;
    }
    acc[loc].cases.push(c);
    return acc;
  }, {});

  const locations = Object.keys(locationData).sort((a, b) => locationData[b].critical - locationData[a].critical);

  return (
    <GovtLayout role="ADMIN" title="National Outbreak Maps">
      
      <div className="bg-white p-6 rounded-md border border-slate-300 shadow-sm mb-6">
        <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2 mb-2">
          <MapIcon className="text-emerald-600" /> Geographic Disease Clusters
        </h2>
        <p className="text-sm text-slate-500">Live monitoring of outbreak densities and critical zones based on real-time data submitted by farmers and veterinarians across the National Grid.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {locations.length === 0 ? (
          <div className="col-span-full p-10 text-center bg-slate-50 border border-dashed border-slate-300 rounded-md text-slate-500 font-medium">
            No geographical data recorded in the national grid yet.
          </div>
        ) : (
          locations.map(loc => {
            const data = locationData[loc];
            const isCritical = data.critical > 0;
            
            return (
              <div key={loc} className={`bg-white rounded-md border ${isCritical ? 'border-red-300 shadow-[0_0_15px_rgba(220,38,38,0.1)]' : 'border-slate-300'} overflow-hidden flex flex-col`}>
                <div className={`px-4 py-3 border-b flex justify-between items-center ${isCritical ? 'bg-red-50 border-red-200' : 'bg-slate-50 border-slate-200'}`}>
                  <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2">
                    <MapPin size={16} className={isCritical ? 'text-red-500' : 'text-slate-400'} /> {loc}
                  </h3>
                  {isCritical && <span className="flex h-2.5 w-2.5 rounded-full bg-red-600 animate-pulse"></span>}
                </div>
                <div className="p-5 flex-1">
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Total Cases</p>
                      <p className="text-2xl font-black text-slate-800">{data.total}</p>
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Critical/Urgent</p>
                      <p className="text-2xl font-black text-red-600">{data.critical}</p>
                    </div>
                  </div>
                  
                  {isCritical && (
                    <div className="bg-red-50 border border-red-100 rounded p-2 text-xs text-red-800 font-medium flex items-start gap-2 mt-4">
                      <AlertTriangle size={14} className="shrink-0 mt-0.5" />
                      <span>Warning: High cluster of urgent cases detected. Prioritize MVU deployment to this sector.</span>
                    </div>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>

      <AIHelpDesk />
    </GovtLayout>
  );
}

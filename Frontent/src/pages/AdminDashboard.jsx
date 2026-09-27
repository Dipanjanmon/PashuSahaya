import React, { useState, useEffect } from 'react';
import GovtLayout from '../layouts/GovtLayout';
import { Activity, AlertTriangle, ShieldCheck, Map, ArrowRight, Download, Eye, X, Camera, ShieldAlert, Trash2 } from 'lucide-react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';
import AIHelpDesk from '../components/AIHelpDesk';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend
);

export default function AdminDashboard() {
  // Real-Time Global State
  const [cases, setCases] = useState(() => {
    const stored = localStorage.getItem('pashu_cases');
    if (stored) return JSON.parse(stored);
    return [];
  });

  const [selectedCase, setSelectedCase] = useState(null);
  const [expandedImage, setExpandedImage] = useState(null);

  // Sync real-time updates from Farmer/Vet tabs
  useEffect(() => {
    const handleStorageChange = (e) => {
      if (e.key === 'pashu_cases' && e.newValue) {
        setCases(JSON.parse(e.newValue));
      }
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  // Admin Case Override (Delete)
  const handleAdminDelete = (id) => {
    if (window.confirm("ADMIN OVERRIDE: Are you sure you want to permanently delete this case record from the national grid?")) {
      const updated = cases.filter(c => c.id !== id);
      setCases(updated);
      localStorage.setItem('pashu_cases', JSON.stringify(updated));
    }
  };

  // Dynamic Metrics
  const activeCasesCount = cases.filter(c => c.status === 'pending').length;
  const criticalOutbreaksCount = cases.filter(c => c.aiRisk === 'URGENT' || c.aiRisk === 'HIGH').length;
  const resolvedCasesCount = cases.filter(c => c.status === 'resolved').length;

  // Dynamic Data Calculation for Chart (Strictly Real Data)
  const fmdCount = cases.filter(c => c.diagnosis?.toUpperCase().includes('FMD') || c.diagnosis?.toUpperCase().includes('FOOT')).length;
  const lsdCount = cases.filter(c => c.diagnosis?.toUpperCase().includes('LSD') || c.diagnosis?.toUpperCase().includes('LUMPY')).length;
  const respCount = cases.filter(c => c.diagnosis?.toUpperCase().includes('PNEUMONIA') || c.diagnosis?.toUpperCase().includes('COLD')).length;
  const mvuCount = cases.filter(c => c.type === 'visit_request').length;
  const otherCount = cases.length - (fmdCount + lsdCount + respCount + mvuCount);

  const barData = {
    labels: ['FMD', 'LSD', 'Respiratory', 'MVU Dispatch', 'Other'],
    datasets: [
      {
        label: 'Live Incident Distribution',
        data: [fmdCount, lsdCount, respCount, mvuCount, otherCount],
        backgroundColor: ['#dc2626', '#f59e0b', '#3b82f6', '#8b5cf6', '#64748b'],
        borderRadius: 4,
      }
    ],
  };

  const barOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'top', labels: { font: { family: 'Inter', weight: 'bold' } } },
    },
    scales: {
      y: { grid: { color: '#e2e8f0' }, beginAtZero: true, ticks: { stepSize: 1 } },
      x: { grid: { display: false } }
    }
  };

  return (
    <GovtLayout role="ADMIN" title="National Command Center">
      
      {/* Top Priority Metrics - Dynamic from Real-Time Queue */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="bg-white p-5 rounded-md border border-slate-300 shadow-sm border-l-4 border-l-red-600 flex flex-col justify-between">
          <div className="flex justify-between items-start mb-2">
            <p className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">Active Live Cases</p>
            <div className="p-1.5 bg-slate-100 rounded border border-slate-200">
              <Activity size={20} className="text-red-600" />
            </div>
          </div>
          <div>
            <h3 className="text-3xl font-bold text-slate-900 tracking-tight">{activeCasesCount}</h3>
            <p className="text-xs font-bold text-slate-400 mt-1 uppercase tracking-wider animate-pulse text-red-500">Live Updating Grid</p>
          </div>
        </div>
        
        <div className="bg-white p-5 rounded-md border border-slate-300 shadow-sm border-l-4 border-l-amber-500 flex flex-col justify-between">
          <div className="flex justify-between items-start mb-2">
            <p className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">Critical Outbreaks</p>
            <div className="p-1.5 bg-slate-100 rounded border border-slate-200">
              <AlertTriangle size={20} className="text-amber-500" />
            </div>
          </div>
          <div>
            <h3 className="text-3xl font-bold text-slate-900 tracking-tight">{criticalOutbreaksCount}</h3>
            <p className="text-xs font-bold text-slate-400 mt-1 uppercase tracking-wider">High Risk Zones</p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-md border border-slate-300 shadow-sm border-l-4 border-l-emerald-600 flex flex-col justify-between">
          <div className="flex justify-between items-start mb-2">
            <p className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">Total Resolved</p>
            <div className="p-1.5 bg-slate-100 rounded border border-slate-200">
              <ShieldCheck size={20} className="text-emerald-600" />
            </div>
          </div>
          <div>
            <h3 className="text-3xl font-bold text-slate-900 tracking-tight">{resolvedCasesCount}</h3>
            <p className="text-xs font-bold text-slate-400 mt-1 uppercase tracking-wider">Cases closed by Vets</p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-md border border-slate-300 shadow-sm border-l-4 border-l-slate-600 flex flex-col justify-between">
          <div className="flex justify-between items-start mb-2">
            <p className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">Active Field Units</p>
            <div className="p-1.5 bg-slate-100 rounded border border-slate-200">
              <Map size={20} className="text-slate-600" />
            </div>
          </div>
          <div>
            <h3 className="text-3xl font-bold text-slate-900 tracking-tight">342</h3>
            <p className="text-xs font-bold text-slate-400 mt-1 uppercase tracking-wider">Fully operational</p>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        
        {/* Live National Feed - Connected to LocalStorage */}
        <div className="xl:col-span-2 bg-white rounded-md border border-slate-300 shadow-sm overflow-hidden flex flex-col min-h-[400px]">
          <div className="px-5 py-4 border-b border-slate-200 bg-[#1e293b] flex justify-between items-center">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <Activity size={16} className="text-emerald-400"/> Live National Grid Feed
            </h3>
            <span className="text-[10px] font-bold text-slate-300 uppercase tracking-widest border border-slate-600 bg-slate-800 px-2 py-0.5 rounded">All Districts</span>
          </div>
          <div className="divide-y divide-slate-200 flex-1 overflow-y-auto max-h-[600px]">
            {cases.length === 0 ? (
              <div className="p-10 text-center text-slate-500 font-medium">No live cases recorded in the grid.</div>
            ) : (
              cases.map((c, i) => (
                <div key={i} className="p-5 hover:bg-slate-50 transition-colors flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-1">
                      <span className="text-sm font-bold text-slate-900">{c.id}</span>
                      <span className={`text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-sm border ${c.status === 'pending' ? 'bg-amber-100 text-amber-800 border-amber-200' : 'bg-emerald-100 text-emerald-800 border-emerald-200'}`}>
                        {c.status}
                      </span>
                      {c.aiRisk && c.aiRisk !== 'LOW' && (
                         <span className={`text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-sm border flex items-center gap-1 ${c.aiRisk === 'URGENT' ? 'bg-red-600 text-white border-red-700' : 'bg-red-100 text-red-800 border-red-200'}`}>
                           <AlertTriangle size={10}/> {c.aiRisk} RISK
                         </span>
                      )}
                      <span className="text-xs text-slate-500 font-bold ml-auto md:ml-0">{c.date}</span>
                    </div>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 mt-2">
                      <div className="text-sm text-slate-600">
                        <span className="font-bold text-slate-700 block text-[10px] uppercase tracking-widest">Incident</span> 
                        {c.type === 'visit_request' ? <span className="text-red-600 font-bold">EMERGENCY MVU DISPATCH</span> : `${c.farmer}'s ${c.animal}`}
                      </div>
                      <div className="text-sm text-slate-600">
                        <span className="font-bold text-slate-700 block text-[10px] uppercase tracking-widest">Grid Location</span> 
                        {c.location}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex gap-2 shrink-0 border-t md:border-t-0 pt-3 md:pt-0 mt-3 md:mt-0">
                    <button onClick={() => setSelectedCase(c)} className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-slate-300 rounded text-[10px] font-bold text-slate-700 uppercase tracking-wider hover:bg-slate-50 transition-colors shadow-sm">
                      <Eye size={14} /> Inspect
                    </button>
                    <button onClick={() => handleAdminDelete(c.id)} className="flex items-center gap-1.5 px-3 py-1.5 bg-red-50 border border-red-200 rounded text-[10px] font-bold text-red-700 uppercase tracking-wider hover:bg-red-100 transition-colors shadow-sm">
                      <Trash2 size={14} /> Override
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
        
        {/* Analytics Section */}
        <div className="bg-white rounded-md border border-slate-300 shadow-sm overflow-hidden flex flex-col h-full">
          <div className="px-5 py-4 border-b border-slate-200 bg-slate-50 flex justify-between items-center">
            <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider flex items-center gap-2">
              <ShieldAlert className="text-slate-600" size={16} /> National Trends
            </h3>
            <button className="text-[10px] font-bold text-slate-500 hover:text-emerald-600 uppercase tracking-wider flex items-center gap-1 border border-slate-300 px-2 py-1 rounded bg-white">
              <Download size={12}/> Export
            </button>
          </div>
          <div className="p-4 flex-1">
            <Bar options={barOptions} data={barData} />
          </div>
          <div className="p-5 border-t border-slate-200 bg-slate-50">
            <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-3">AI Intervention Summary</h4>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-xs font-bold text-slate-700 mb-1">
                  <span>AI Triage Accuracy</span>
                  <span>94.2%</span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-1.5"><div className="bg-emerald-500 h-1.5 rounded-full" style={{width: '94%'}}></div></div>
              </div>
              <div>
                <div className="flex justify-between text-xs font-bold text-slate-700 mb-1">
                  <span>MVU Dispatch Response Time</span>
                  <span>14 mins</span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-1.5"><div className="bg-blue-500 h-1.5 rounded-full" style={{width: '80%'}}></div></div>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* --- ADMIN INSPECT MODAL --- */}
      {selectedCase && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-md shadow-2xl w-full max-w-2xl border border-slate-300 overflow-hidden flex flex-col max-h-[90vh]">
            <div className="px-6 py-4 border-b border-slate-700 bg-[#1e293b] flex justify-between items-center">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <ShieldCheck className="text-emerald-400" size={20}/>
                ADMIN INSPECTION: {selectedCase.id}
              </h3>
              <button onClick={() => setSelectedCase(null)} className="text-slate-400 hover:text-white"><X size={20}/></button>
            </div>
            <div className="p-6 overflow-y-auto">
              <div className="grid grid-cols-2 gap-6 mb-6">
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Farmer / Reporter</p>
                  <p className="text-sm font-bold text-slate-900">{selectedCase.farmer}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">National Grid Location</p>
                  <p className="text-sm font-bold text-slate-900">{selectedCase.location}</p>
                </div>
                <div className="col-span-2">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Reported Symptoms / Reason</p>
                  <p className="text-sm font-medium text-slate-700 bg-slate-50 p-3 rounded border border-slate-200">{selectedCase.symptoms}</p>
                </div>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-md p-4 mb-6">
                <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-3 flex items-center gap-1.5"><Activity size={12}/> AI Clinical Triage System</h4>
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
            <div className="px-6 py-4 border-t border-slate-200 bg-slate-50 flex justify-between gap-3">
               <button onClick={() => { handleAdminDelete(selectedCase.id); setSelectedCase(null); }} className="px-4 py-2 bg-red-50 border border-red-200 rounded text-[10px] font-bold text-red-700 uppercase tracking-wider hover:bg-red-100 transition-colors flex items-center gap-2 shadow-sm">
                 <Trash2 size={14} /> Delete Record
               </button>
               <button onClick={() => setSelectedCase(null)} className="px-5 py-2 border border-slate-300 bg-white rounded text-xs font-bold text-slate-700 uppercase tracking-wider hover:bg-slate-50 shadow-sm">Close Inspection</button>
            </div>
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

      {/* AI HelpDesk included globally on Admin */}
      <AIHelpDesk />

    </GovtLayout>
  );
}

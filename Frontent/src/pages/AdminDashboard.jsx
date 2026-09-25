import React from 'react';
import GovtLayout from '../layouts/GovtLayout';
import { Activity, AlertTriangle, ShieldCheck, Map, ArrowRight, Download } from 'lucide-react';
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
import { Line } from 'react-chartjs-2';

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
  const lineData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'FMD Cases Reported',
        data: [120, 190, 150, 80, 60, 45],
        borderColor: '#dc2626',
        backgroundColor: 'rgba(220, 38, 38, 0.5)',
        tension: 0.1, // Flatter, more formal line
        borderWidth: 2,
        pointRadius: 4,
      },
      {
        label: 'Vaccinations Administered',
        data: [200, 300, 450, 600, 750, 800],
        borderColor: '#059669', // Emerald 600
        backgroundColor: 'rgba(5, 150, 105, 0.1)',
        tension: 0.1,
        borderWidth: 2,
        pointRadius: 4,
        fill: true,
      }
    ],
  };

  const lineOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'top', labels: { font: { family: 'Inter', weight: 'bold' } } },
      title: { display: false },
    },
    scales: {
      y: { grid: { color: '#e2e8f0' } },
      x: { grid: { display: false } }
    }
  };

  const statCards = [
    { title: 'Total Active Cases', value: '1,245', icon: <Activity size={20} className="text-red-600" />, trend: '-12% this month', border: 'border-l-red-600' },
    { title: 'High Risk Zones', value: '14', icon: <AlertTriangle size={20} className="text-amber-500" />, trend: '2 new zones', border: 'border-l-amber-500' },
    { title: 'Vaccinated Livestock', value: '2.4M', icon: <ShieldCheck size={20} className="text-emerald-600" />, trend: '+400k this month', border: 'border-l-emerald-600' },
    { title: 'Active Field Units', value: '342', icon: <Map size={20} className="text-slate-600" />, trend: 'Fully operational', border: 'border-l-slate-600' },
  ];

  return (
    <GovtLayout role="ADMIN" title="National Command Center">
      
      {/* Stat Cards - Strict Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {statCards.map((stat, index) => (
          <div key={index} className={`bg-white p-5 rounded-md border border-slate-300 shadow-sm border-l-4 ${stat.border} flex flex-col justify-between`}>
            <div className="flex justify-between items-start mb-2">
              <p className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">{stat.title}</p>
              <div className="p-1.5 bg-slate-100 rounded border border-slate-200">
                {stat.icon}
              </div>
            </div>
            <div>
              <h3 className="text-3xl font-bold text-slate-900 tracking-tight">{stat.value}</h3>
              <p className="text-xs font-bold text-slate-400 mt-1 uppercase tracking-wider">{stat.trend}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Main Content Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Chart Section */}
        <div className="lg:col-span-2 bg-white rounded-md border border-slate-300 shadow-sm overflow-hidden flex flex-col">
          <div className="px-5 py-4 border-b border-slate-200 bg-slate-50 flex justify-between items-center">
            <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider">National Disease Trends vs Vaccination</h3>
            <button className="text-xs font-bold text-slate-500 hover:text-emerald-600 flex items-center gap-1 uppercase tracking-wider">
              <Download size={14}/> Export
            </button>
          </div>
          <div className="p-6 flex-1 min-h-[300px]">
            <Line options={lineOptions} data={lineData} />
          </div>
        </div>
        
        {/* Urgent Alerts Section */}
        <div className="bg-white rounded-md border border-slate-300 shadow-sm overflow-hidden flex flex-col">
          <div className="px-5 py-4 border-b border-slate-200 bg-slate-50 flex items-center gap-2">
            <AlertTriangle className="text-red-600" size={16} />
            <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider">Priority National Alerts</h3>
          </div>
          <div className="p-0 flex-1 divide-y divide-slate-100">
            
            <div className="p-4 hover:bg-slate-50 transition-colors border-l-4 border-l-red-600">
              <div className="flex justify-between items-start mb-1">
                <p className="text-sm font-bold text-slate-900">LSD Outbreak Detected</p>
                <span className="text-[10px] font-bold text-slate-400">10m ago</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">Rajasthan District - Immediate quarantine protocols activated. MVU dispatched.</p>
            </div>

            <div className="p-4 hover:bg-slate-50 transition-colors border-l-4 border-l-amber-500">
              <div className="flex justify-between items-start mb-1">
                <p className="text-sm font-bold text-slate-900">Vaccine Shortage</p>
                <span className="text-[10px] font-bold text-slate-400">2h ago</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">FMD vaccines running low in Hubli Zone 4. Re-allocation required.</p>
            </div>

            <div className="p-4 hover:bg-slate-50 transition-colors border-l-4 border-l-emerald-600">
              <div className="flex justify-between items-start mb-1">
                <p className="text-sm font-bold text-slate-900">New NGO Registered</p>
                <span className="text-[10px] font-bold text-slate-400">1d ago</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">PashuCare Foundation is now active in Pune grid.</p>
            </div>

          </div>
          <div className="p-3 bg-slate-50 border-t border-slate-200">
            <button className="w-full py-2 flex items-center justify-center gap-2 text-xs font-bold text-slate-700 uppercase tracking-wider border border-slate-300 rounded bg-white hover:bg-slate-100 transition-colors">
              View All Alerts <ArrowRight size={14}/>
            </button>
          </div>
        </div>

      </div>
    </GovtLayout>
  );
}

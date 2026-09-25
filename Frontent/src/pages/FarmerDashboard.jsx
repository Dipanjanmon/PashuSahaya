import React from 'react';
import GovtLayout from '../layouts/GovtLayout';
import { Camera, MessageSquare, AlertOctagon, HeartPulse, ChevronRight, PhoneCall, ShieldAlert, FileText } from 'lucide-react';

export default function FarmerDashboard() {
  return (
    <GovtLayout role="FARMER" title="किसान पोर्टल (Farmer Dashboard)">
      
      {/* Welcome Banner (Strict Govt Notification Style) */}
      <div className="bg-emerald-50 border border-emerald-200 border-l-4 border-l-emerald-600 rounded-r-md p-5 mb-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-bold text-emerald-900 tracking-tight">Welcome, Rajesh Kumar</h3>
          <p className="text-xs text-emerald-700 mt-1 font-bold uppercase tracking-widest">
            Village: Sonipat, Haryana &nbsp;|&nbsp; Reg. Livestock: 4
          </p>
        </div>
        <button className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2.5 rounded text-xs font-bold uppercase tracking-widest shadow-sm transition-colors flex items-center justify-center border border-emerald-700">
          <HeartPulse size={16} className="mr-2" />
          Request Vet Visit
        </button>
      </div>

      {/* Primary Actions - Strict Formal Grid */}
      <div className="mb-8">
        <h4 className="text-[11px] font-bold text-slate-500 uppercase tracking-widest mb-3 border-b-2 border-slate-200 pb-1">
          Quick Actions / त्वरित कार्यवाही
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          
          <button className="group bg-white p-5 rounded-md border border-slate-300 hover:border-emerald-600 hover:bg-slate-50 transition-colors flex items-start text-left shadow-sm">
            <div className="p-2.5 bg-slate-100 border border-slate-200 rounded shrink-0 mr-4">
              <Camera size={24} className="text-slate-700 group-hover:text-emerald-700 transition-colors" />
            </div>
            <div className="flex-1">
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-1">Report Disease</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                बीमारी की रिपोर्ट करें (Upload Photo)
              </p>
            </div>
            <ChevronRight size={18} className="text-slate-400 group-hover:text-emerald-600 self-center" />
          </button>

          <button className="group bg-white p-5 rounded-md border border-slate-300 hover:border-emerald-600 hover:bg-slate-50 transition-colors flex items-start text-left shadow-sm">
            <div className="p-2.5 bg-slate-100 border border-slate-200 rounded shrink-0 mr-4">
              <MessageSquare size={24} className="text-slate-700 group-hover:text-emerald-700 transition-colors" />
            </div>
            <div className="flex-1">
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-1">Chat with AI Vet</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                पशु चिकित्सक से बात करें (WhatsApp)
              </p>
            </div>
            <ChevronRight size={18} className="text-slate-400 group-hover:text-emerald-600 self-center" />
          </button>

        </div>
      </div>

      {/* Alerts / Formal Notification Panel */}
      <div className="bg-white rounded-md border border-slate-300 shadow-sm overflow-hidden">
        <div className="bg-red-50 px-5 py-3 border-b border-red-200 flex items-center gap-2">
          <ShieldAlert className="text-red-700" size={18} />
          <h3 className="text-sm font-bold text-red-900 uppercase tracking-wider">Local Area Alerts (अलर्ट)</h3>
        </div>
        <div className="p-0 divide-y divide-slate-100">
          <div className="p-5 flex items-start gap-4 border-l-4 border-l-red-600">
             <AlertOctagon className="text-red-600 shrink-0 mt-0.5" size={16} />
             <div>
               <p className="text-sm font-bold text-slate-900 mb-1">FMD (Foot and Mouth Disease) Detected</p>
               <p className="text-xs text-slate-600 leading-relaxed font-medium">
                 Outbreak detected in neighboring village (5km away). Please restrict livestock movement. <br/>
                 <span className="text-red-600">पड़ोसी गांव में बीमारी पाई गई है। कृपया पशुओं की आवाजाही सीमित करें।</span>
               </p>
             </div>
          </div>
          
          <div className="p-5 flex items-start gap-4 border-l-4 border-l-slate-300 bg-slate-50">
             <FileText className="text-slate-500 shrink-0 mt-0.5" size={16} />
             <div>
               <p className="text-sm font-bold text-slate-900 mb-1">Upcoming Vaccination Drive</p>
               <p className="text-xs text-slate-600 leading-relaxed font-medium">
                 NADCP Phase 3 scheduled for your block next week. <br/>
                 <span className="text-slate-600">अगले सप्ताह आपके ब्लॉक में टीकाकरण अभियान निर्धारित है।</span>
               </p>
             </div>
          </div>
        </div>
        <div className="p-3 bg-slate-50 border-t border-slate-200">
           <button className="w-full flex items-center justify-center gap-2 text-xs font-bold text-slate-700 uppercase tracking-wider bg-white border border-slate-300 rounded py-2 hover:bg-slate-100 transition-colors">
              <PhoneCall size={14} /> Contact Helpline (1962)
           </button>
        </div>
      </div>

    </GovtLayout>
  );
}

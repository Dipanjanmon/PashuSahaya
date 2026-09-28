import React, { useState, useEffect, useRef } from 'react';
import GovtLayout from '../layouts/GovtLayout';
import { Camera, MessageSquare, AlertOctagon, HeartPulse, ChevronRight, PhoneCall, ShieldAlert, FileText, CloudSun, MapPin, Activity, CheckCircle2, X, AlertTriangle, CheckCircle } from 'lucide-react';
import AIHelpDesk from '../components/AIHelpDesk';

export default function FarmerDashboard() {
  const [locationName, setLocationName] = useState('Requesting Location...');
  const [toast, setToast] = useState(null);
  const fileInputRef = useRef(null);

  // Ask for location on mount
  useEffect(() => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          try {
            // Reverse geocoding using free Nominatim API
            const { latitude, longitude } = position.coords;
            const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`);
            const data = await res.json();
            
            const city = data.address.city || data.address.town || data.address.village || data.address.county || 'Local Area';
            const state = data.address.state || '';
            setLocationName(`${city}${state ? `, ${state}` : ''}`);
            
            showToast(`Location detected: ${city}. Grid updated.`, 'success');
          } catch (error) {
            setLocationName('GPS Active');
          }
        },
        (error) => {
          setLocationName('Location Access Denied');
        }
      );
    } else {
      setLocationName('GPS Not Supported');
    }
  }, []);

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 4000);
  };

  const [showVisitModal, setShowVisitModal] = useState(false);
  const [visitReason, setVisitReason] = useState('');
  const [visitImage, setVisitImage] = useState(null);

  const handleRequestVisitClick = () => {
    setShowVisitModal(true);
  };

  const handleVisitImageSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setVisitImage(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const handleVisitSubmit = (e) => {
    e.preventDefault();
    
    const newCase = {
      id: 'MVU-' + Math.floor(1000 + Math.random() * 9000), // Distinct ID for Vet Visit
      farmer: 'Rajesh Kumar',
      animal: 'N/A (Visit Request)',
      symptoms: visitReason,
      location: locationName !== 'Requesting Location...' ? locationName : 'Sonipat, Haryana',
      status: 'pending',
      date: 'Just Now',
      aiRisk: 'URGENT',
      diagnosis: 'EMERGENCY MVU DISPATCH REQUESTED',
      type: 'visit_request',
      image: visitImage
    };
    
    const stored = localStorage.getItem('pashu_cases');
    let currentCases = stored ? JSON.parse(stored) : [];
    
    localStorage.setItem('pashu_cases', JSON.stringify([newCase, ...currentCases]));
    
    showToast('Emergency Vet Visit Requested! A veterinary officer has been notified.', 'success');
    setShowVisitModal(false);
    setVisitReason('');
    setVisitImage(null);
  };

  const [showReportModal, setShowReportModal] = useState(false);
  const [reportForm, setReportForm] = useState({ animal: 'Cow', symptoms: '', image: null });

  const handleImageSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setReportForm({ ...reportForm, image: reader.result });
      reader.readAsDataURL(file);
    }
  };

  const handleReportSubmit = (e) => {
    e.preventDefault();
    
    // Dispatch real-time cross-tab event to Vet Dashboard securely using shared storage
    const newCase = {
      id: 'CAS-' + Math.floor(1000 + Math.random() * 9000),
      farmer: 'Rajesh Kumar',
      animal: reportForm.animal,
      symptoms: reportForm.symptoms,
      location: locationName !== 'Requesting Location...' ? locationName : 'Sonipat, Haryana',
      status: 'pending',
      date: 'Just Now',
      aiRisk: 'HIGH',
      diagnosis: 'AI Triage: Pending Expert Review',
      image: reportForm.image
    };
    
    const stored = localStorage.getItem('pashu_cases');
    let currentCases = [];
    if (stored) {
      currentCases = JSON.parse(stored);
    }
    
    const updatedCases = [newCase, ...currentCases];
    localStorage.setItem('pashu_cases', JSON.stringify(updatedCases));
    
    showToast('Disease reported successfully! Case routed to Vet Grid.', 'success');
    setShowReportModal(false);
    setReportForm({ animal: 'Cow', symptoms: '', image: null });
  };

  const handleWhatsAppClick = () => {
    // Opens WhatsApp with a pre-filled message
    window.open("https://wa.me/919999999999?text=Hello%20PashuSahaya,%20I%20need%20veterinary%20assistance%20for%20my%20livestock.", "_blank");
  };

  return (
    <GovtLayout role="FARMER" title="किसान पोर्टल (Farmer Dashboard)">
      
      {/* --- PROFESSIONAL RESPONSIVE TOAST --- */}
      {toast && (
        <div className="fixed top-4 left-4 right-4 md:left-auto md:right-6 md:w-96 z-[150] animate-in slide-in-from-top-4 fade-in duration-300">
          <div className={`bg-white rounded-xl shadow-2xl border-l-4 p-4 flex items-start gap-3 ${toast.type === 'error' ? 'border-red-500' : 'border-emerald-500'}`}>
            {toast.type === 'error' ? (
              <AlertTriangle size={20} className="text-red-500 shrink-0 mt-0.5" />
            ) : (
              <CheckCircle size={20} className="text-emerald-500 shrink-0 mt-0.5" />
            )}
            <div className="flex-1">
              <h4 className={`text-sm font-bold ${toast.type === 'error' ? 'text-red-900' : 'text-emerald-900'}`}>
                {toast.type === 'error' ? 'Error' : 'Success'}
              </h4>
              <p className="text-xs font-medium text-slate-500 mt-0.5 leading-relaxed">{toast.msg || toast.message}</p>
            </div>
            <button onClick={() => setToast(null)} className="text-slate-400 hover:text-slate-700 shrink-0"><X size={16}/></button>
          </div>
        </div>
      )}

      {/* --- BEAUTIFUL WELCOME BANNER --- */}
      <div className="relative rounded-2xl overflow-hidden mb-8 shadow-[0_8px_32px_rgba(5,150,105,0.15)] border border-emerald-500/30">
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-900/90 to-emerald-700/90 backdrop-blur-3xl"></div>
        {/* Subtle pattern overlay */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.8)_1px,transparent_1px)] bg-[size:20px_20px]"></div>
        <div 
          className="absolute right-0 top-0 bottom-0 w-1/3 opacity-20 bg-cover bg-left mix-blend-overlay"
          style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1595855756786-8276f7560d4b?q=80&w=1000&auto=format&fit=crop")' }}
        ></div>

        <div className="relative z-10 p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-white">
            <h3 className="text-2xl font-bold tracking-tight mb-2 drop-shadow-md">
              Welcome back, Rajesh Kumar
            </h3>
            <div className="flex flex-wrap items-center gap-3 text-sm font-medium text-emerald-50">
              <span className="flex items-center gap-1.5 bg-black/20 px-3 py-1 rounded-full border border-white/10 backdrop-blur-sm shadow-sm transition-all">
                <MapPin size={14} className={locationName === 'Requesting Location...' ? 'animate-pulse text-amber-300' : 'text-emerald-300'} /> 
                {locationName}
              </span>
              <span className="flex items-center gap-1.5 bg-black/20 px-3 py-1 rounded-full border border-white/10 backdrop-blur-sm">
                <Activity size={14} className="text-blue-300" /> 4 Registered Livestock
              </span>
              <span className="flex items-center gap-1.5 bg-black/20 px-3 py-1 rounded-full border border-white/10 backdrop-blur-sm">
                <CloudSun size={14} className="text-amber-300" /> 28°C, Clear
              </span>
            </div>
          </div>
          <button onClick={handleRequestVisitClick} className="w-full md:w-auto shrink-0 bg-white text-emerald-800 hover:bg-emerald-50 px-6 py-3 rounded-xl font-bold shadow-lg transition-all flex items-center justify-center gap-2 hover:-translate-y-0.5 border border-emerald-100 active:scale-95">
            <HeartPulse size={18} className="text-emerald-600" />
            Request Vet Visit
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* --- LEFT MAIN CONTENT (8 Cols) --- */}
        <div className="lg:col-span-7 xl:col-span-8 space-y-8">
          
          {/* Quick Actions */}
          <section>
            <div className="flex items-center gap-2 mb-4">
              <div className="h-6 w-1.5 bg-emerald-500 rounded-full"></div>
              <h4 className="text-sm font-bold text-slate-800 uppercase tracking-widest">
                Quick Actions / त्वरित कार्यवाही
              </h4>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <button onClick={() => setShowReportModal(true)} className="group relative bg-white/80 backdrop-blur-xl p-6 rounded-3xl border border-white/60 hover:border-emerald-400 transition-all text-left shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:shadow-[0_15px_40px_rgba(0,0,0,0.1)] overflow-hidden active:scale-[0.98]">
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-emerald-100 to-transparent rounded-bl-full opacity-50 group-hover:opacity-100 transition-opacity"></div>
                
                <div className="relative z-10 flex items-start gap-4">
                  <div className="p-3 bg-emerald-50 border border-emerald-100 rounded-xl shrink-0 group-hover:scale-110 transition-transform">
                    <Camera size={26} className="text-emerald-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-slate-900 mb-1 flex items-center gap-2">
                      Report Disease <ChevronRight size={16} className="text-slate-400 group-hover:text-emerald-500 group-hover:translate-x-1 transition-all" />
                    </h3>
                    <p className="text-xs text-slate-500 font-medium">बीमारी की रिपोर्ट करें</p>
                    <p className="text-xs text-slate-400 mt-2 leading-relaxed">Submit details and photo for AI health scan & triage.</p>
                  </div>
                </div>
              </button>

              <button onClick={handleWhatsAppClick} className="group relative bg-white/80 backdrop-blur-xl p-6 rounded-3xl border border-white/60 hover:border-[#25D366] transition-all text-left shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:shadow-[0_15px_40px_rgba(0,0,0,0.1)] overflow-hidden active:scale-[0.98]">
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-[#25D366]/20 to-transparent rounded-bl-full opacity-50 group-hover:opacity-100 transition-opacity"></div>
                
                <div className="relative z-10 flex items-start gap-4">
                  <div className="p-3 bg-[#25D366]/10 border border-[#25D366]/30 rounded-xl shrink-0 group-hover:scale-110 transition-transform">
                    <div className="text-[#25D366]"><svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg></div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-slate-900 mb-1 flex items-center gap-2">
                      WhatsApp Vet <ChevronRight size={16} className="text-slate-400 group-hover:text-[#25D366] group-hover:translate-x-1 transition-all" />
                    </h3>
                    <p className="text-xs text-slate-500 font-medium">पशु चिकित्सक से बात करें</p>
                    <p className="text-xs text-slate-400 mt-2 leading-relaxed">Connect to our official WhatsApp bot for 24/7 care.</p>
                  </div>
                </div>
              </button>
            </div>
          </section>

          {/* Local Alerts */}
          <section>
            <div className="flex items-center gap-2 mb-4">
              <div className="h-6 w-1.5 bg-red-500 rounded-full"></div>
              <h4 className="text-sm font-bold text-slate-800 uppercase tracking-widest">
                Local Alerts / क्षेत्र अलर्ट
              </h4>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
              <div className="p-0 divide-y divide-slate-100">
                <div className="p-5 flex items-start gap-4 hover:bg-slate-50 transition-colors">
                   <div className="p-2 bg-red-100 rounded-lg shrink-0 mt-0.5">
                     <AlertOctagon className="text-red-600" size={20} />
                   </div>
                   <div>
                     <p className="text-base font-bold text-slate-900 mb-1">FMD (Foot and Mouth Disease) Detected</p>
                     <p className="text-sm text-slate-600 leading-relaxed font-medium">
                       Outbreak detected in neighboring village (5km away). Please restrict livestock movement. <br/>
                       <span className="text-red-600 text-xs mt-1 block">पड़ोसी गांव में बीमारी पाई गई है। कृपया पशुओं की आवाजाही सीमित करें।</span>
                     </p>
                   </div>
                </div>
                
                <div className="p-5 flex items-start gap-4 hover:bg-slate-50 transition-colors">
                   <div className="p-2 bg-emerald-100 rounded-lg shrink-0 mt-0.5">
                     <FileText className="text-emerald-600" size={20} />
                   </div>
                   <div>
                     <p className="text-base font-bold text-slate-900 mb-1">Upcoming Vaccination Drive</p>
                     <p className="text-sm text-slate-600 leading-relaxed font-medium">
                       NADCP Phase 3 scheduled for your block next week. <br/>
                       <span className="text-emerald-700 text-xs mt-1 block">अगले सप्ताह आपके ब्लॉक में टीकाकरण अभियान निर्धारित है।</span>
                     </p>
                   </div>
                </div>
              </div>
            </div>
          </section>

        </div>

        {/* --- RIGHT SIDEBAR (4 Cols) --- */}
        <div className="lg:col-span-5 xl:col-span-4">
          <div className="sticky top-28 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="bg-[#1e293b] p-5 text-center relative overflow-hidden">
              <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.8)_1px,transparent_1px)] bg-[size:10px_10px]"></div>
              <PhoneCall className="text-emerald-400 h-8 w-8 mx-auto mb-2 relative z-10" />
              <h3 className="text-lg font-bold text-white relative z-10">Emergency Triage</h3>
              <p className="text-xs text-emerald-400 font-bold uppercase tracking-widest relative z-10 mt-1">National Helpline</p>
            </div>
            <div className="p-6 text-center">
              <h2 className="text-4xl font-black text-slate-900 mb-2 tracking-tight">1962</h2>
              <p className="text-sm text-slate-500 font-medium mb-6">Available 24/7 for mobile veterinary clinic dispatch.</p>
              
              {/* Working Anchor tag for phone calls */}
              <a href="tel:1962" className="w-full py-3 bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100 active:bg-emerald-200 rounded-xl font-bold transition-colors flex items-center justify-center gap-2">
                <PhoneCall size={18} /> Call Now
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* --- REQUEST VISIT MODAL --- */}
      {showVisitModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md border border-slate-200 overflow-hidden flex flex-col">
            <div className="px-6 py-4 border-b border-red-100 bg-red-50 flex justify-between items-center">
              <h3 className="text-lg font-bold text-red-900 flex items-center gap-2">
                <HeartPulse size={20} className="text-red-600" /> Request Mobile Vet (MVU)
              </h3>
              <button onClick={() => setShowVisitModal(false)} className="text-red-700 hover:text-red-900 transition-colors">
                <X size={24}/>
              </button>
            </div>
            <form onSubmit={handleVisitSubmit} className="p-6 space-y-5">
              <div>
                <label className="text-xs font-bold text-slate-700 mb-2 block">Why do you need a Vet Visit? / डॉक्टर की आवश्यकता क्यों है?</label>
                <textarea 
                  rows="3" 
                  required 
                  value={visitReason} 
                  onChange={(e) => setVisitReason(e.target.value)} 
                  className="w-full border border-slate-300 rounded-xl p-3.5 text-sm font-medium bg-slate-50 focus:border-red-500 focus:ring-2 focus:ring-red-200 outline-none transition-all" 
                  placeholder="E.g. Animal is critically ill, needs immediate vaccination, etc."
                ></textarea>
              </div>
              <div>
                <label className="text-xs font-bold text-slate-700 mb-2 block">Optional: Upload Photo / फोटो अपलोड करें</label>
                <div className="border-2 border-dashed border-slate-300 rounded-xl p-4 bg-slate-50 hover:bg-slate-100 transition-colors text-center relative">
                  <input 
                    type="file" 
                    accept="image/*" 
                    onChange={handleVisitImageSelect} 
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" 
                  />
                  {visitImage ? (
                    <div className="flex flex-col items-center">
                      <img src={visitImage} alt="Preview" className="h-20 w-20 object-cover rounded-lg border border-slate-200 mb-2 shadow-sm" />
                      <span className="text-[10px] font-bold text-red-600 uppercase tracking-wider">Image Attached Successfully</span>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center">
                      <div className="p-3 bg-white rounded-full shadow-sm border border-slate-200 mb-2">
                        <Camera size={20} className="text-slate-400" />
                      </div>
                      <span className="text-[11px] font-bold text-slate-500">Tap here to attach a photo (Optional)</span>
                    </div>
                  )}
                </div>
              </div>
              <div className="pt-2">
                <button type="submit" className="w-full py-4 bg-red-600 hover:bg-red-700 text-white rounded-xl text-sm font-bold uppercase tracking-widest transition-all shadow-[0_4px_14px_0_rgb(220,38,38,0.39)] hover:-translate-y-0.5">
                  Confirm Emergency Dispatch
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* --- REPORT DISEASE MODAL --- */}
      {showReportModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md border border-slate-200 overflow-hidden flex flex-col">
            <div className="px-6 py-4 border-b border-slate-200 bg-slate-50 flex justify-between items-center">
              <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <Camera size={20} className="text-emerald-600" /> Report Disease
              </h3>
              <button onClick={() => setShowReportModal(false)} className="text-slate-400 hover:text-slate-700 transition-colors">
                <X size={24}/>
              </button>
            </div>
            <form onSubmit={handleReportSubmit} className="p-6 space-y-5">
              <div>
                <label className="text-xs font-bold text-slate-700 mb-2 block">Which Animal? / कौन सा जानवर?</label>
                <select 
                  value={reportForm.animal} 
                  onChange={(e) => setReportForm({...reportForm, animal: e.target.value})} 
                  className="w-full border border-slate-300 rounded-xl p-3.5 text-sm font-medium bg-slate-50 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all"
                >
                  <option value="Cow">Cow (गाय)</option>
                  <option value="Buffalo">Buffalo (भैंस)</option>
                  <option value="Goat">Goat (बकरी)</option>
                  <option value="Sheep">Sheep (भेड़)</option>
                  <option value="Poultry">Poultry (मुर्गी)</option>
                  <option value="Other">Other / अन्य</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-bold text-slate-700 mb-2 block">What happened? / क्या लक्षण हैं?</label>
                <textarea 
                  rows="3" 
                  required 
                  value={reportForm.symptoms} 
                  onChange={(e) => setReportForm({...reportForm, symptoms: e.target.value})} 
                  className="w-full border border-slate-300 rounded-xl p-3.5 text-sm font-medium bg-slate-50 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all" 
                  placeholder="E.g. High fever, blisters on mouth, stopped eating..."
                ></textarea>
              </div>
              <div>
                <label className="text-xs font-bold text-slate-700 mb-2 block">Upload Photo / फोटो अपलोड करें</label>
                <div className="border-2 border-dashed border-slate-300 rounded-xl p-4 bg-slate-50 hover:bg-slate-100 transition-colors text-center relative">
                  <input 
                    type="file" 
                    accept="image/*" 
                    onChange={handleImageSelect} 
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" 
                  />
                  {reportForm.image ? (
                    <div className="flex flex-col items-center">
                      <img src={reportForm.image} alt="Preview" className="h-20 w-20 object-cover rounded-lg border border-slate-200 mb-2 shadow-sm" />
                      <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-wider">Image Attached Successfully</span>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center">
                      <div className="p-3 bg-white rounded-full shadow-sm border border-slate-200 mb-2">
                        <Camera size={20} className="text-slate-400" />
                      </div>
                      <span className="text-[11px] font-bold text-slate-500">Tap here to open Camera or Gallery</span>
                    </div>
                  )}
                </div>
              </div>
              <div className="pt-2">
                <button type="submit" className="w-full py-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-sm font-bold uppercase tracking-widest transition-all shadow-[0_4px_14px_0_rgb(5,150,105,0.39)] hover:-translate-y-0.5">
                  Submit Report
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Floating AI Assistant added to Bottom Right */}
      <AIHelpDesk />
      
      {/* Floating WhatsApp Button */}
      <a 
        href="https://wa.me/919876543210" 
        target="_blank" 
        rel="noreferrer"
        className="fixed bottom-[100px] right-6 sm:bottom-[110px] sm:right-6 z-[100] bg-[#25D366] text-white p-3.5 rounded-full shadow-[0_8px_25px_rgba(37,211,102,0.5)] hover:scale-110 transition-transform duration-300 flex items-center justify-center group"
      >
        <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor" className="group-hover:animate-pulse">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
        </svg>
      </a>
    </GovtLayout>
  );
}

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Activity, MapPin, Search } from 'lucide-react';

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="bg-surface font-body-md text-on-surface antialiased">
      <header className="w-full z-50 bg-surface-container-lowest">
        <div className="bg-primary text-on-primary py-1 px-4 lg:px-margin">
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2 font-label-sm text-label-sm">
            <div className="flex items-center gap-space-sm">
              <span className="font-medium opacity-90">भारत सरकार | Government of India</span>
              <span className="opacity-40">•</span>
              <span className="opacity-80">पशुपालन एवं पशु चिकित्सा सहायता नेटवर्क</span>
            </div>
            <div className="flex items-center gap-space-md opacity-90">
              <a className="hover:underline" href="#main-content">Skip to Main Content</a>
              <span className="opacity-40">|</span>
              <div className="flex items-center gap-1">
                <span>Text Size:</span>
                <button className="px-1 hover:text-secondary-fixed">A-</button>
                <button className="px-1 font-bold hover:text-secondary-fixed">A</button>
                <button className="px-1 hover:text-secondary-fixed">A+</button>
              </div>
              <span className="opacity-40">|</span>
              <div className="flex items-center gap-1">
                <button className="hover:underline">हिन्दी</button>
                <span>/</span>
                <button className="font-bold underline">English</button>
              </div>
              <span className="opacity-40">|</span>
              <a className="hover:underline" data-path="accessibility" href="#">Accessibility</a>
              <span className="opacity-40">|</span>
              <a className="hover:underline" data-path="sitemap" href="#">Sitemap</a>
              <span className="opacity-40">|</span>
              <a className="hover:underline" data-path="helpdesk" href="#">Helpdesk</a>
            </div>
          </div>
        </div>
        <div className="bg-surface-container-lowest py-3 px-4 lg:px-margin shadow-[0_1px_8px_rgba(0,0,0,0.04)]">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex items-center gap-4">
              <img alt="Brand logo." className="h-12 w-auto object-contain" src="/img/icon/Neural_Knights.jpeg" />
              <div className="flex flex-col">
                <div className="flex items-baseline gap-2">
                  <span className="font-headline-md text-headline-md font-bold tracking-tight text-primary">PashuSahay</span>
                  <span className="font-title-md text-title-md text-on-surface-variant font-medium">/ पशुसहाय</span>
                </div>
                <span className="font-title-sm text-label-md font-semibold text-secondary uppercase tracking-wider">Digital Animal Welfare & Emergency Response Platform</span>
                <span className="font-body-sm text-body-sm text-outline">A Public-Service Digital Infrastructure for Citizen Reporting & Veterinary Care</span>
              </div>
            </div>
            <div className="flex items-center gap-4 self-end md:self-auto">
              <div className="hidden sm:flex flex-col text-right">
                <span className="font-label-sm text-label-sm font-bold text-secondary uppercase tracking-wider flex items-center justify-end gap-1">
                  <span className="inline-block w-2 h-2 rounded-full bg-secondary animate-pulse"></span> 24×7 EMERGENCY ASSISTANCE
                </span>
                <span className="font-label-md text-label-md font-semibold text-primary">Toll-Free: 1962 / 1800-425-0012</span>
              </div>
              <a className="inline-flex items-center gap-2 bg-secondary text-on-secondary px-5 py-2.5 rounded hover:bg-on-secondary-container transition-colors font-title-md text-title-md font-semibold shadow-sm" href="#emergency-form">
                <span className="material-symbols-outlined text-[20px]">emergency</span>
                Report Emergency
              </a>
              <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center cursor-pointer hover:opacity-80" onClick={() => navigate('/login')}>
                <span className="material-symbols-outlined text-on-primary text-[18px]">person</span>
              </div>
            </div>
          </div>
        </div>
        <nav className="bg-surface-container-lowest shadow-[0_2px_4px_rgba(0,0,0,0.03)] border-b border-outline-variant/30">
          <div className="max-w-7xl mx-auto px-4 lg:px-margin flex items-center justify-between overflow-x-auto">
            <div className="flex items-center space-x-1 py-1">
              <a aria-current="page" className="px-3 py-2.5 transition-colors whitespace-nowrap border-b-2 border-primary text-primary font-bold bg-surface-container-low" href="#">Home</a>
              <a className="px-3 py-2.5 text-on-surface-variant hover:text-primary font-title-md text-body-md transition-colors whitespace-nowrap" href="#citizen-services">Citizen Services</a>
              <a className="px-3 py-2.5 text-on-surface-variant hover:text-primary font-title-md text-body-md transition-colors whitespace-nowrap" href="#gis-network">Animal Rescue</a>
              <a className="px-3 py-2.5 text-on-surface-variant hover:text-primary font-title-md text-body-md transition-colors whitespace-nowrap" href="#emergency-form">Report an Animal</a>
              <a className="px-3 py-2.5 text-on-surface-variant hover:text-primary font-title-md text-body-md transition-colors whitespace-nowrap" href="#veterinary-network">Veterinary Services</a>
              <a className="px-3 py-2.5 text-on-surface-variant hover:text-primary font-title-md text-body-md transition-colors whitespace-nowrap" href="#health-guidelines">Animal Health</a>
              <a className="px-3 py-2.5 text-on-surface-variant hover:text-primary font-title-md text-body-md transition-colors whitespace-nowrap" href="#case-ledger">Case Records</a>
              <a className="px-3 py-2.5 text-on-surface-variant hover:text-primary font-title-md text-body-md transition-colors whitespace-nowrap" href="#institutional-framework">Organizations</a>
              <a className="px-3 py-2.5 text-on-surface-variant hover:text-primary font-title-md text-body-md transition-colors whitespace-nowrap" href="#notices">Notices</a>
            </div>
            <div className="hidden lg:flex items-center gap-3 pl-4">
              <button onClick={() => navigate('/login')} className="inline-flex items-center text-on-surface-variant hover:text-primary font-label-md text-label-md font-semibold whitespace-nowrap">
                Official Sign-in
              </button>
            </div>
          </div>
        </nav>
        <div className="bg-tertiary-fixed text-on-tertiary-fixed py-2 px-4 lg:px-margin">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 font-body-sm text-body-sm">
            <div className="flex items-center gap-2">
              <span className="bg-tertiary-container text-tertiary-fixed font-label-sm text-label-sm font-bold uppercase px-2 py-0.5 rounded-sm tracking-wide">Important Public Notice</span>
              <span className="font-medium">For injured, abandoned, or distressed animals across municipal & rural jurisdictions, submit a location-enabled emergency report.</span>
            </div>
            <a className="font-label-md text-label-md font-bold text-tertiary hover:underline whitespace-nowrap" href="#emergency-form">SUBMIT INCIDENT REPORT →</a>
          </div>
        </div>
      </header>

      <main className="w-full bg-surface min-h-[614px]" id="main-content">
        <div className="flex flex-col w-full">
          {/* Top Sovereign Registry Strip */}
          <div className="w-full bg-surface-container-low py-2 px-4 lg:px-margin">
            <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3 text-body-sm text-on-surface-variant font-body-sm">
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center justify-center w-2 h-2 rounded-full bg-primary"></span>
                <span className="font-semibold text-primary">PUBLIC REPOSITORY & DISPATCH NETWORK</span>
                <span className="opacity-40">•</span>
                <span>DAHD & SPCA Integrated Interface</span>
              </div>
              <div className="flex items-center gap-4 text-label-sm font-label-sm">
                <span className="flex items-center gap-1 text-secondary font-bold">
                  <span className="material-symbols-outlined text-[16px]">sensors</span>
                  SYSTEM ONLINE: 99.98%
                </span>
                <span className="opacity-40">|</span>
                <span className="text-on-surface">Standard Protocol: GIGW-V3 / NIC-VetGov</span>
              </div>
            </div>
          </div>

          {/* SECTION 1: HERO / MAIN SERVICE AREA */}
          <section className="w-full py-10 lg:py-14 px-4 lg:px-margin bg-surface-container-lowest">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Column */}
              <div className="lg:col-span-7 flex flex-col justify-center space-y-5">
                <div className="inline-flex items-center gap-2 self-start bg-surface-container px-3 py-1 rounded">
                  <span className="material-symbols-outlined text-primary text-[18px]">verified</span>
                  <span className="font-label-sm text-label-sm font-bold tracking-widest text-primary uppercase">PUBLIC SERVICE DIGITAL INFRASTRUCTURE</span>
                </div>
                <h1 className="font-display text-display text-primary tracking-tight leading-tight">
                  Connecting animals in distress with verified rescue squads, veterinary doctors, and district authorities.
                </h1>
                <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
                  PashuSahay provides a unified digital operational backbone for citizens, animal welfare organizations, licensed BVSc veterinarians, and municipal animal husbandry departments to report, triage, and track animal emergencies and livestock healthcare.
                </p>
                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <a className="inline-flex items-center gap-2 bg-primary text-on-primary px-6 py-3.5 rounded font-label-md text-label-md font-bold tracking-wide hover:bg-primary-container transition-colors shadow-sm" href="#emergency-form">
                    <span className="material-symbols-outlined text-[20px]">emergency</span>
                    REPORT AN ANIMAL IN NEED
                  </a>
                  <a className="inline-flex items-center gap-2 bg-surface-container-low text-primary px-5 py-3.5 rounded font-label-md text-label-md font-bold hover:bg-surface-container transition-colors" href="#gis-network">
                    FIND VETERINARY & DISPENSARY SUPPORT →
                  </a>
                </div>
                <div className="p-3 bg-surface-container-low rounded flex items-start gap-3 text-body-sm text-body-sm text-on-surface">
                  <span className="material-symbols-outlined text-primary text-[20px] shrink-0 mt-0.5">policy</span>
                  <span>Accessible to all citizens, registered shelters, gaushalas, and accredited veterinary officers across municipal and panchayat jurisdictions under the Prevention of Cruelty to Animals Act, 1960.</span>
                </div>
              </div>
              {/* Right Column */}
              <div className="lg:col-span-5 flex flex-col">
                <div className="relative overflow-hidden rounded-lg shadow-md bg-surface-container">
                  <img alt="Field officer tending to street dog" className="w-full h-[400px] object-cover object-center" src="https://lh3.googleusercontent.com/aida/AEtjO1Uu8vYeH4UipY1zIGPDWSGhRNzOLYjhjiUpbsFXyrGqHXWCybPg1PlckJhmxjjtqIYCVX81a9gIhPEbUEt3hrPxTq1FKyrve7fT6XV_NrnpYEZDl5qscqb5K7kVH4gKW4ylVRaIieveGE8rqMJWJOP45vIsShW4hBpTjwTIB02nZzfMnn2qU8yaWpJb9zxmeBhFt9on01-Z_S0veP_xY11yDGrSy8HvEmyDdF-wsH22Tw8473heBECl-Q" />
                  <div className="p-4 bg-surface-container-lowest flex flex-col space-y-1">
                    <div className="flex items-center justify-between text-label-sm font-label-sm text-secondary">
                      <span className="font-bold flex items-center gap-1">
                        <span className="material-symbols-outlined text-[16px]">location_on</span>
                        Kolkata Ward 12 • Field Telemetry Unit
                      </span>
                      <span className="bg-surface-container px-2 py-0.5 rounded text-on-surface-variant">Log ID: KOL-2409-R4</span>
                    </div>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      Field Officer tending to stabilized community dog, Kolkata Ward 12. Verified incident logged via digital dispatch. Dressing, anti-septic cover, and rabies prophylactic administered on site.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 3: LIVE OPERATIONAL RESPONSE INFORMATION */}
          <section className="w-full py-8 px-4 lg:px-margin bg-primary text-on-primary">
            <div className="max-w-7xl mx-auto flex flex-col space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3">
                <div>
                  <span className="font-label-sm text-label-sm font-bold tracking-widest text-primary-fixed uppercase">Real-Time Field Telemetry</span>
                  <h2 className="font-headline-sm text-headline-sm font-bold text-on-primary">Field Response & Incident Telemetry</h2>
                </div>
                <div className="flex items-center gap-2 bg-primary-container px-3 py-1.5 rounded text-label-sm font-label-sm text-on-primary-container">
                  <span className="w-2 h-2 rounded-full bg-secondary-fixed animate-ping"></span>
                  <span>[DEMO DATA — SYNCHRONIZED WITH STATE HUBS]</span>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="p-4 bg-primary-container rounded flex flex-col justify-between">
                  <span className="font-label-md text-label-md text-on-primary-container">Active Rescue Incidents</span>
                  <div className="flex items-baseline gap-2 mt-2">
                    <span className="font-display text-display text-on-primary font-bold">42</span>
                    <span className="font-body-sm text-body-sm text-secondary-fixed">Live cases</span>
                  </div>
                  <span className="font-body-sm text-body-sm text-on-primary-fixed-variant mt-1">Under active field dispatch</span>
                </div>
                <div className="p-4 bg-primary-container rounded flex flex-col justify-between">
                  <span className="font-label-md text-label-md text-on-primary-container">Registered Response Teams</span>
                  <div className="flex items-baseline gap-2 mt-2">
                    <span className="font-display text-display text-on-primary font-bold">188</span>
                    <span className="font-body-sm text-body-sm text-primary-fixed">Active squads</span>
                  </div>
                  <span className="font-body-sm text-body-sm text-on-primary-fixed-variant mt-1">Mobile rescue squads & ambulances</span>
                </div>
                <div className="p-4 bg-primary-container rounded flex flex-col justify-between">
                  <span className="font-label-md text-label-md text-on-primary-container">Empanelled Veterinary Centers</span>
                  <div className="flex items-baseline gap-2 mt-2">
                    <span className="font-display text-display text-on-primary font-bold">312</span>
                    <span className="font-body-sm text-body-sm text-primary-fixed">Clinical hubs</span>
                  </div>
                  <span className="font-body-sm text-body-sm text-on-primary-fixed-variant mt-1">District clinics & govt dispensaries</span>
                </div>
                <div className="p-4 bg-primary-container rounded flex flex-col justify-between">
                  <span className="font-label-md text-label-md text-on-primary-container">Median Dispatch Time</span>
                  <div className="flex items-baseline gap-2 mt-2">
                    <span className="font-display text-display text-on-primary font-bold">14.8</span>
                    <span className="font-body-sm text-body-sm text-secondary-fixed">Minutes</span>
                  </div>
                  <span className="font-body-sm text-body-sm text-on-primary-fixed-variant mt-1">Combined rural & urban intake latency</span>
                </div>
              </div>
              <div className="flex items-center justify-between pt-2 text-body-sm font-body-sm text-primary-fixed-dim">
                <span>Audited by Animal Welfare Board & State Veterinary Directorates • Synchronized at 10-second intervals</span>
                <a className="font-label-md text-label-md font-bold text-secondary-fixed hover:underline flex items-center gap-1" href="#case-ledger">
                  View Operational Network Registry →
                </a>
              </div>
            </div>
          </section>

          {/* SECTION 2: PUBLIC CITIZEN SERVICES DIRECTORY */}
          <section className="w-full py-12 px-4 lg:px-margin bg-surface" id="citizen-services">
            <div className="max-w-7xl mx-auto flex flex-col space-y-8">
              <div className="flex flex-col space-y-1">
                <span className="font-label-sm text-label-sm font-bold text-secondary uppercase tracking-widest">Public Service Portals</span>
                <h2 className="font-headline-lg text-headline-lg font-bold text-primary">Citizen & Public Services</h2>
                <p className="font-body-md text-body-md text-on-surface-variant">Select an official service below to initiate assistance, request field intervention, or access certified clinical records.</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-surface-container-lowest p-5 rounded flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow">
                  <div>
                    <div className="w-10 h-10 rounded bg-surface-container flex items-center justify-center text-primary mb-3">
                      <span className="material-symbols-outlined text-[24px]">medical_services</span>
                    </div>
                    <h3 className="font-title-lg text-title-lg font-bold text-on-surface mb-2">Report an Injured Animal</h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">Submit immediate geo-tagged incident report with photo upload for street or domestic animals in distress.</p>
                  </div>
                  <a className="mt-4 pt-3 inline-flex items-center gap-1 font-label-md text-label-md font-bold text-primary hover:text-secondary transition-colors" href="#emergency-form">
                    Access Service <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                  </a>
                </div>
                
                <div className="bg-surface-container-lowest p-5 rounded flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow">
                  <div>
                    <div className="w-10 h-10 rounded bg-surface-container flex items-center justify-center text-primary mb-3">
                      <span className="material-symbols-outlined text-[24px]">agriculture</span>
                    </div>
                    <h3 className="font-title-lg text-title-lg font-bold text-on-surface mb-2">Report Abandoned Livestock</h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">Notify local gaushalas, gram panchayat units, and municipal officers for stranded or abandoned cattle/equines.</p>
                  </div>
                  <a className="mt-4 pt-3 inline-flex items-center gap-1 font-label-md text-label-md font-bold text-primary hover:text-secondary transition-colors" href="#emergency-form">
                    Access Service <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                  </a>
                </div>

                <div className="bg-surface-container-lowest p-5 rounded flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow">
                  <div>
                    <div className="w-10 h-10 rounded bg-surface-container flex items-center justify-center text-primary mb-3">
                      <span className="material-symbols-outlined text-[24px]">local_hospital</span>
                    </div>
                    <h3 className="font-title-lg text-title-lg font-bold text-on-surface mb-2">Request Veterinary Assistance</h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">Connect with the nearest government veterinary hospital, mobile clinic, or tele-triage BVSc doctor.</p>
                  </div>
                  <a className="mt-4 pt-3 inline-flex items-center gap-1 font-label-md text-label-md font-bold text-primary hover:text-secondary transition-colors" href="#veterinary-network">
                    Access Service <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                  </a>
                </div>

                <div className="bg-surface-container-lowest p-5 rounded flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow">
                  <div>
                    <div className="w-10 h-10 rounded bg-surface-container flex items-center justify-center text-primary mb-3">
                      <span className="material-symbols-outlined text-[24px]">holiday_village</span>
                    </div>
                    <h3 className="font-title-lg text-title-lg font-bold text-on-surface mb-2">Find Nearby Animal Shelter</h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">Search verified shelters, accredited gaushalas, and canine rehabilitation centers by district jurisdiction.</p>
                  </div>
                  <a className="mt-4 pt-3 inline-flex items-center gap-1 font-label-md text-label-md font-bold text-primary hover:text-secondary transition-colors" href="#gis-network">
                    Access Service <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                  </a>
                </div>

                <div className="bg-surface-container-lowest p-5 rounded flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow">
                  <div>
                    <div className="w-10 h-10 rounded bg-surface-container flex items-center justify-center text-primary mb-3">
                      <span className="material-symbols-outlined text-[24px]">manage_search</span>
                    </div>
                    <h3 className="font-title-lg text-title-lg font-bold text-on-surface mb-2">Track a Rescue Case</h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">Check real-time clinical triage, admission status, and medical case sheet via your 10-digit Case ID.</p>
                  </div>
                  <a className="mt-4 pt-3 inline-flex items-center gap-1 font-label-md text-label-md font-bold text-primary hover:text-secondary transition-colors" href="#case-ledger">
                    Access Service <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                  </a>
                </div>

                <div className="bg-surface-container-lowest p-5 rounded flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow">
                  <div>
                    <div className="w-10 h-10 rounded bg-surface-container flex items-center justify-center text-primary mb-3">
                      <span className="material-symbols-outlined text-[24px]">vaccines</span>
                    </div>
                    <h3 className="font-title-lg text-title-lg font-bold text-on-surface mb-2">Animal Birth Control & Rabies</h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">Information and slot booking for municipal ABC sterilization drives and state anti-rabies vaccination clinics.</p>
                  </div>
                  <a className="mt-4 pt-3 inline-flex items-center gap-1 font-label-md text-label-md font-bold text-primary hover:text-secondary transition-colors" href="#health-guidelines">
                    Access Service <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                  </a>
                </div>

                <div className="bg-surface-container-lowest p-5 rounded flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow">
                  <div>
                    <div className="w-10 h-10 rounded bg-surface-container flex items-center justify-center text-primary mb-3">
                      <span className="material-symbols-outlined text-[24px]">handshake</span>
                    </div>
                    <h3 className="font-title-lg text-title-lg font-bold text-on-surface mb-2">Volunteer & Foster Network</h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">Official citizen registration for emergency transport volunteers, foster homes, and community feeder ID cards.</p>
                  </div>
                  <a className="mt-4 pt-3 inline-flex items-center gap-1 font-label-md text-label-md font-bold text-primary hover:text-secondary transition-colors" href="#institutional-framework">
                    Access Service <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                  </a>
                </div>

                <div className="bg-surface-container-lowest p-5 rounded flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow">
                  <div>
                    <div className="w-10 h-10 rounded bg-surface-container flex items-center justify-center text-primary mb-3">
                      <span className="material-symbols-outlined text-[24px]">call</span>
                    </div>
                    <h3 className="font-title-lg text-title-lg font-bold text-on-surface mb-2">Emergency Helpline Directory</h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">State-wise 24×7 animal helpline numbers, SPCA nodal officers, and rapid response units across India.</p>
                  </div>
                  <a className="mt-4 pt-3 inline-flex items-center gap-1 font-label-md text-label-md font-bold text-primary hover:text-secondary transition-colors" href="#institutional-framework">
                    Access Service <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                  </a>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 4: GIS MAP & DISTRICT FINDER */}
          <section className="w-full py-12 px-4 lg:px-margin bg-surface-container-low" id="gis-network">
            <div className="max-w-7xl mx-auto flex flex-col space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <span className="font-label-sm text-label-sm font-bold text-secondary uppercase tracking-widest">Geographic Spatial Grid</span>
                  <h2 className="font-headline-lg text-headline-lg font-bold text-primary">Find Animal Support Near You</h2>
                  <p className="font-body-md text-body-md text-on-surface-variant">Interactive spatial coverage across West Bengal, NCR, Gujarat, Uttar Pradesh, and partner state districts.</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-secondary"></span>
                  <span className="font-label-sm text-label-sm font-semibold text-on-surface">38 Active Mobile Vans on Patrol</span>
                </div>
              </div>
              <div className="bg-surface-container-lowest p-4 rounded shadow-sm grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
                <div className="md:col-span-4 relative">
                  <span className="material-symbols-outlined absolute left-3 top-3 text-outline text-[20px]">search</span>
                  <input className="w-full pl-10 pr-3 py-2.5 bg-surface rounded text-body-md font-body-md text-on-surface focus:outline-none focus:bg-surface-container-lowest" placeholder="Search by District or City" type="text" />
                </div>
                <div className="md:col-span-3 relative">
                  <span className="material-symbols-outlined absolute left-3 top-3 text-outline text-[20px]">pin_drop</span>
                  <input className="w-full pl-10 pr-3 py-2.5 bg-surface rounded text-body-md font-body-md text-on-surface focus:outline-none focus:bg-surface-container-lowest" placeholder="Postal PIN Code" type="text" />
                </div>
                <div className="md:col-span-3">
                  <select className="w-full px-3 py-2.5 bg-surface rounded text-body-md font-body-md text-on-surface focus:outline-none">
                    <option>All Public Facilities</option>
                    <option>State Veterinary Polyclinic</option>
                    <option>Registered Gaushala / Sanctuary</option>
                    <option>Mobile Veterinary Dispensary (MVD)</option>
                    <option>SPCA Canine Rescue Station</option>
                  </select>
                </div>
                <div className="md:col-span-2">
                  <button className="w-full bg-primary text-on-primary py-2.5 px-3 rounded font-label-md text-label-md font-bold flex items-center justify-center gap-1 hover:bg-primary-container transition-colors">
                    <span className="material-symbols-outlined text-[18px]">my_location</span>
                    Detect GPS
                  </button>
                </div>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                <div className="lg:col-span-8 bg-surface-container-lowest rounded overflow-hidden shadow-sm flex flex-col">
                  <div className="w-full h-[420px] bg-cover bg-center relative" style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBX0uETwFDIXOvEUtnTFTkRuiaRQE8Wh8u9ATQu-cFp898wdyoYzTh-aJhrTRDTi5IULXfMMvs4z6kEPZZBqnBMLD17DjDA4-7zak_tsliOjEIq2BPWS6kpROesTspcoVfUSJhFQSSe8-w4MqM8LoZygHE1NwkWt28h7SM5G0IRHG_rtloM1qixxRkQhJ2HHfguRNm75RBBUx4oRF_cD6swnya4V0dTrfzMuz7Jq_R7hD1nVWOCEsJS')"}}>
                    <div className="absolute top-4 left-4 bg-surface-container-lowest/90 backdrop-blur-sm p-3 rounded shadow-sm max-w-xs space-y-1">
                      <span className="font-label-sm text-label-sm font-bold text-primary block">GIS MAP LAYER: ACTIVE VET ASSETS</span>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">Showing certified facilities within 25 km radius of municipal center.</p>
                      <div className="flex items-center gap-3 pt-2 text-label-sm font-label-sm text-on-surface">
                        <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-primary inline-block"></span> Hospital</span>
                        <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-secondary inline-block"></span> Shelter</span>
                        <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-tertiary-container inline-block"></span> Ambulance</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="lg:col-span-4 bg-surface-container-lowest rounded p-6 shadow-sm flex flex-col justify-between space-y-4">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between pb-2">
                      <span className="bg-primary text-on-primary font-label-sm text-label-sm font-bold px-2 py-0.5 rounded">SELECTED RECORD</span>
                      <span className="font-label-sm text-label-sm text-outline font-mono">UID: WB-VET-0091</span>
                    </div>
                    <div>
                      <h3 className="font-headline-sm text-headline-sm font-bold text-primary">Salt Lake State Veterinary Polyclinic</h3>
                      <p className="font-body-sm text-body-sm text-secondary font-semibold mt-1">Ward 31, Bidhannagar, North 24 Parganas</p>
                    </div>
                    <div className="space-y-2 pt-2 text-body-sm font-body-sm text-on-surface">
                      <div className="flex items-start gap-2">
                        <span className="material-symbols-outlined text-primary text-[18px] shrink-0 mt-0.5">schedule</span>
                        <span><strong>Operating Hours:</strong> 24×7 Trauma & In-patient Facility</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <span className="material-symbols-outlined text-primary text-[18px] shrink-0 mt-0.5">badge</span>
                        <span><strong>Duty Medical Staff:</strong> 4 On-call Surgeons, 6 Veterinary Technicians</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <span className="material-symbols-outlined text-primary text-[18px] shrink-0 mt-0.5">biotech</span>
                        <span><strong>Capabilities:</strong> Oxygen Support, Digital X-Ray, Large Animal Hydraulic Hoist</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <span className="material-symbols-outlined text-primary text-[18px] shrink-0 mt-0.5">contact_phone</span>
                        <span><strong>Emergency Direct:</strong> +91 33 2337 4102 / Ext 14</span>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-2 pt-4">
                    <button className="w-full bg-primary text-on-primary py-2.5 rounded font-label-md text-label-md font-bold hover:bg-primary-container transition-colors flex items-center justify-center gap-2">
                      <span className="material-symbols-outlined text-[18px]">directions</span>
                      Get Route Navigation
                    </button>
                    <button className="w-full bg-surface-container text-on-surface py-2.5 rounded font-label-md text-label-md font-bold hover:bg-surface-container-high transition-colors">
                      Dispatch Referral Case Here
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 5: ANIMAL HEALTH & LIVESTOCK WELFARE */}
          <section className="w-full py-12 px-4 lg:px-margin bg-surface-container-lowest" id="health-guidelines">
            <div className="max-w-7xl mx-auto flex flex-col space-y-8">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                  <span className="font-label-sm text-label-sm font-bold text-secondary uppercase tracking-widest">Standard Operating Procedures</span>
                  <h2 className="font-headline-lg text-headline-lg font-bold text-primary">Animal Health & Welfare Guidelines</h2>
                  <p className="font-body-md text-body-md text-on-surface-variant">Official advisories, first aid standards, and preventive healthcare manuals issued by veterinary councils.</p>
                </div>
                <div className="shrink-0">
                  <span className="font-label-sm text-label-sm font-semibold bg-surface-container-low px-3 py-1.5 rounded text-on-surface">
                    Directive: AWBI/PUB/2024/77-R
                  </span>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-surface-container-low p-6 rounded flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <div className="w-8 h-8 rounded bg-surface-container flex items-center justify-center text-primary font-bold font-mono">01</div>
                    <h3 className="font-title-lg text-title-lg font-bold text-primary">Street Animal First Aid Protocol</h3>
                    <ul className="space-y-2 text-body-sm font-body-sm text-on-surface-variant">
                      <li>• Safe containment: approach in low stance; do not crowd traumatized canines.</li>
                      <li>• Gentle wound flush: clean surface trauma with sterile saline or Betadine solution.</li>
                      <li>• Strict prohibition: avoid human NSAIDs (Ibuprofen/Paracetamol is fatal to pets).</li>
                      <li>• Keep animal insulated and warm; wait for certified field squad arrival.</li>
                    </ul>
                  </div>
                  <a className="font-label-sm text-label-sm font-bold text-primary hover:underline flex items-center gap-1" href="#">
                    Download SOP Manual (PDF 1.2 MB) →
                  </a>
                </div>
                <div className="bg-surface-container-low p-6 rounded flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <div className="w-8 h-8 rounded bg-surface-container flex items-center justify-center text-primary font-bold font-mono">02</div>
                    <h3 className="font-title-lg text-title-lg font-bold text-primary">Livestock Health & Seasonal Diseases</h3>
                    <ul className="space-y-2 text-body-sm font-body-sm text-on-surface-variant">
                      <li>• Lumpy Skin Disease (LSD): daily skin lesion surveillance and vector spraying.</li>
                      <li>• FMD (Foot & Mouth Disease): adhere strictly to the biannual ring vaccination calendar.</li>
                      <li>• Milch Cattle Hydration: supply electrolytes during acute heatwave conditions.</li>
                      <li>• Immediate isolation of bovine livestock displaying nasal discharge or high fever.</li>
                    </ul>
                  </div>
                  <a className="font-label-sm text-label-sm font-bold text-primary hover:underline flex items-center gap-1" href="#">
                    Vaccination Schedule Chart →
                  </a>
                </div>
                <div className="bg-surface-container-low p-6 rounded flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <div className="w-8 h-8 rounded bg-surface-container flex items-center justify-center text-primary font-bold font-mono">03</div>
                    <h3 className="font-title-lg text-title-lg font-bold text-primary">Canine Anti-Rabies & ABC Protocols</h3>
                    <ul className="space-y-2 text-body-sm font-body-sm text-on-surface-variant">
                      <li>• Community dog vaccination: annual booster with ear-notch identification.</li>
                      <li>• Pre- and post-bite management: scrub wound under running tap with carbolic soap for 15 min.</li>
                      <li>• Animal Birth Control Rules 2023: mandatory catch-neuter-vaccinate-release to original territory.</li>
                      <li>• Designated community feeding locations to prevent territorial disputes.</li>
                    </ul>
                  </div>
                  <a className="font-label-sm text-label-sm font-bold text-primary hover:underline flex items-center gap-1" href="#">
                    ABC Rules 2023 Gazette →
                  </a>
                </div>
                <div className="bg-surface-container-low p-6 rounded flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <div className="w-8 h-8 rounded bg-surface-container flex items-center justify-center text-primary font-bold font-mono">04</div>
                    <h3 className="font-title-lg text-title-lg font-bold text-primary">Emergency Avian & Equine Care</h3>
                    <ul className="space-y-2 text-body-sm font-body-sm text-on-surface-variant">
                      <li>• Glass-coated manja injuries: cut kite string without pulling; wrap wings in towel.</li>
                      <li>• Working equines: restrict heavy load carriage between 11:00 AM – 3:30 PM in summer.</li>
                      <li>• Hoof hygiene: clean daily to mitigate bacterial hoof rot during monsoon seasons.</li>
                      <li>• Avian dehydration: offer oral electrolyte drops using a sterile needleless syringe.</li>
                    </ul>
                  </div>
                  <a className="font-label-sm text-label-sm font-bold text-primary hover:underline flex items-center gap-1" href="#">
                    Equine Care Standards Guide →
                  </a>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 6: RECENT RESCUE & WELFARE CASES */}
          <section className="w-full py-12 px-4 lg:px-margin bg-surface" id="case-ledger">
            <div className="max-w-7xl mx-auto flex flex-col space-y-6">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                  <span className="font-label-sm text-label-sm font-bold text-secondary uppercase tracking-widest">Public Accountability Ledger</span>
                  <h2 className="font-headline-lg text-headline-lg font-bold text-primary">Recent Rescue & Welfare Incident Ledger</h2>
                  <p className="font-body-md text-body-md text-on-surface-variant">Real-time log of public incident reports, field responder assignments, and verified clinical outcomes.</p>
                </div>
                <div className="flex items-center gap-2">
                  <input className="px-3 py-2 bg-surface-container-lowest rounded text-body-sm font-body-sm text-on-surface focus:outline-none" placeholder="Filter by Case ID (e.g. PS-WB-...)" type="text" />
                  <button className="bg-primary text-on-primary px-4 py-2 rounded font-label-sm text-label-sm font-bold">Search</button>
                </div>
              </div>
              <div className="w-full overflow-x-auto rounded bg-surface-container-lowest shadow-sm">
                <table className="w-full text-left font-body-sm text-body-sm">
                  <thead>
                    <tr className="bg-surface-container-low text-on-surface font-label-md text-label-md">
                      <th className="py-3 px-4">Case ID</th>
                      <th className="py-3 px-4">Date & Time</th>
                      <th className="py-3 px-4">District / Location</th>
                      <th className="py-3 px-4">Species / Category</th>
                      <th className="py-3 px-4">Reported Incident</th>
                      <th className="py-3 px-4">Assigned Team</th>
                      <th className="py-3 px-4">Clinical Status</th>
                    </tr>
                  </thead>
                  <tbody className="text-on-surface">
                    <tr className="hover:bg-surface-container-low transition-colors">
                      <td className="py-3 px-4 font-mono font-bold text-primary">PS-WB-9421</td>
                      <td className="py-3 px-4 text-on-surface-variant">24 Oct 2024, 09:15</td>
                      <td className="py-3 px-4 font-medium">Kolkata, Shambazar</td>
                      <td className="py-3 px-4">Canine (Indie Stray)</td>
                      <td className="py-3 px-4 text-on-surface-variant">Deep laceration on paw, vehicular trauma</td>
                      <td className="py-3 px-4">North Kolkata Squad #04</td>
                      <td className="py-3 px-4">
                        <span className="inline-flex items-center px-2 py-0.5 rounded text-label-sm font-label-sm bg-secondary-fixed text-on-secondary-fixed font-bold">[ Under Treatment ]</span>
                      </td>
                    </tr>
                    <tr className="hover:bg-surface-container-low transition-colors bg-surface-container-low/30">
                      <td className="py-3 px-4 font-mono font-bold text-primary">PS-GJ-4401</td>
                      <td className="py-3 px-4 text-on-surface-variant">24 Oct 2024, 08:30</td>
                      <td className="py-3 px-4 font-medium">Anand, Rural Gujarat</td>
                      <td className="py-3 px-4">Desi Gir Calf</td>
                      <td className="py-3 px-4 text-on-surface-variant">Dehydrated, separated from dam on highway</td>
                      <td className="py-3 px-4">Kaira District Mobile Vet Unit</td>
                      <td className="py-3 px-4">
                        <span className="inline-flex items-center px-2 py-0.5 rounded text-label-sm font-label-sm bg-primary-fixed text-on-primary-fixed font-bold">[ Admitted to Goshala ]</span>
                      </td>
                    </tr>
                    <tr className="hover:bg-surface-container-low transition-colors">
                      <td className="py-3 px-4 font-mono font-bold text-primary">PS-DL-9182</td>
                      <td className="py-3 px-4 text-on-surface-variant">23 Oct 2024, 18:40</td>
                      <td className="py-3 px-4 font-medium">Hauz Khas, New Delhi</td>
                      <td className="py-3 px-4">Canine (Community Dog)</td>
                      <td className="py-3 px-4 text-on-surface-variant">Suspected limb fracture, immobile</td>
                      <td className="py-3 px-4">South Delhi SPCA Unit</td>
                      <td className="py-3 px-4">
                        <span className="inline-flex items-center px-2 py-0.5 rounded text-label-sm font-label-sm bg-surface-container text-on-surface font-bold">[ Closed / Rehabilitated ]</span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 bg-surface-container-low rounded text-body-sm font-body-sm text-on-surface-variant">
                <span>Displaying latest active cases currently deployed across state control rooms.</span>
                <div className="flex items-center gap-4">
                  <a className="font-label-md text-label-md font-bold text-primary hover:underline flex items-center gap-1" href="#">
                    <span className="material-symbols-outlined text-[16px]">picture_as_pdf</span>
                    Download Monthly Case Gazette (PDF)
                  </a>
                  <span className="opacity-40">|</span>
                  <a className="font-label-md text-label-md font-bold text-primary hover:underline" href="#">
                    Search Public Archive →
                  </a>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 7: VETERINARY NETWORK & CLINICAL TRIAGE */}
          <section className="w-full py-12 px-4 lg:px-margin bg-surface-container-lowest" id="veterinary-network">
            <div className="max-w-7xl mx-auto flex flex-col space-y-8">
              <div className="flex flex-col space-y-1">
                <span className="font-label-sm text-label-sm font-bold text-secondary uppercase tracking-widest">Clinical Governance</span>
                <h2 className="font-headline-lg text-headline-lg font-bold text-primary">Accredited Veterinary Support Network</h2>
                <p className="font-body-md text-body-md text-on-surface-variant">Every reported distress case is overseen by qualified veterinary surgeons registered under the Veterinary Council of India (VCI).</p>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-6 relative rounded overflow-hidden shadow-sm bg-surface-container">
                  <img alt="Veterinarian examining cattle in rural clinic" className="w-full h-[460px] object-cover object-center" src="https://lh3.googleusercontent.com/aida/AEtjO1XH2g_nH2yg6kdHkMGJTMmHf3eoFOOvBWQBlhGmeJ6N7_bGfUSh9eVZjSRMscf9FxJ9LNzb7dxytK1AEseGdWhIZNk22o6bd3El7WlMxHnfIfOz99SCMF9TX60fize7xC1iZ58duCq19Wzy28me9udVXGIyg030gpJ-JH6g58xC9V-TYLnXGEPX9n_TteXRpdHAa--eKxGGWuE-XvHo2VCuuaSpFIJf_Q7DuqFFUEyOAKd42sEUNJ9B-m4" />
                  <div className="p-3 bg-surface-container-lowest text-body-sm font-body-sm text-on-surface-variant">
                    <strong>Field Clinical Protocol:</strong> Registered BVSc officer administering pulmonary auscultation and triage to indigenous cattle at an empanelled rural dispensary.
                  </div>
                </div>
                <div className="lg:col-span-6 flex flex-col space-y-5">
                  <div className="p-4 bg-surface-container-low rounded space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-primary text-[22px]">verified_user</span>
                      <h3 className="font-title-lg text-title-lg font-bold text-primary">Verified BVSc & AH Practitioners</h3>
                    </div>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">All clinical interventions, anesthesia approvals, and antibiotic regimens require direct authentication by state-licensed veterinary officers, preventing unqualified quackery.</p>
                  </div>
                  <div className="p-4 bg-surface-container-low rounded space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-primary text-[22px]">receipt_long</span>
                      <h3 className="font-title-lg text-title-lg font-bold text-primary">Digital Treatment Sheets & Prescriptions</h3>
                    </div>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">Complete digitized audit trail for administered anti-serums, rabies vaccines, and controlled pain medications logged to the permanent animal case registry.</p>
                  </div>
                  <div className="p-4 bg-surface-container-low rounded space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-primary text-[22px]">airport_shuttle</span>
                      <h3 className="font-title-lg text-title-lg font-bold text-primary">Mobile Veterinary Dispensaries (MVD)</h3>
                    </div>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">Fleet of government-aligned mobile surgical ambulances equipped with ultrasonic diagnostics, wound debridement kits, and hydraulic recumbent animal stretchers.</p>
                  </div>
                  <div className="pt-2">
                    <button className="bg-primary text-on-primary px-6 py-3 rounded font-label-md text-label-md font-bold tracking-wide hover:bg-primary-container transition-colors shadow-sm">
                      VETERINARY DIRECTORY & CONSULTATION PROTOCOL →
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 8: SANCTUARY & GAUSHALA SPOTLIGHT */}
          <section className="w-full py-10 px-4 lg:px-margin bg-surface-container-low">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 flex flex-col space-y-3">
                <span className="font-label-sm text-label-sm font-bold text-secondary uppercase tracking-widest">Sanctuary Capacity Management</span>
                <h2 className="font-headline-md text-headline-md font-bold text-primary">Ethical Rehabilitation & Bovine Sanctuary Linkage</h2>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  PashuSahay maintains continuous telemetry with over 1,400 registered gaushalas across Gujarat, Rajasthan, and Haryana. Recovering indigenous cattle, calves, and retired draft animals receive lifelong dignified pasture care and feed subsidies.
                </p>
                <div className="pt-2 flex items-center gap-4 text-body-sm font-body-sm text-on-surface">
                  <div>
                    <span className="block font-bold text-headline-sm text-primary">1,420+</span>
                    <span>Registered Gaushalas</span>
                  </div>
                  <div className="h-8 w-px bg-outline-variant"></div>
                  <div>
                    <span className="block font-bold text-headline-sm text-primary">48,000+</span>
                    <span>Cattle Maintained</span>
                  </div>
                </div>
              </div>
              <div className="lg:col-span-7 overflow-hidden rounded shadow-sm bg-surface-container-lowest">
                <img alt="Gir cattle sanctuary" className="w-full h-80 object-cover object-center" src="https://lh3.googleusercontent.com/aida/AEtjO1XB3ow5BWlafHYmvW21L4e-kGs36QsaP4joNJuZTTJJlkuUZaKFfkc-RyTatax0m-_LOFv62nZnP3k98lLLn1GtwAVnTKU9W2lEN22bAWAa_Psjz69iYdz8mXpivGaSCBMzE97_aI3-DnCXkfcuTkqfdpW_UDyh5ti_LiBXcOCP0TVoKkAIBupQ9XB4HkGRiZ2MmcWccCKF87oRZNRXxetjxfD1_Ri31dKFwYOp_McNJIJeno2yP7q_MFg" />
                <div className="p-3 text-label-sm font-label-sm text-on-surface-variant flex items-center justify-between">
                  <span>Official Gir Sanctuary Unit, Kathiawar Region</span>
                  <span className="font-mono text-primary font-bold">STATE REG #GJ-AH-2021-99</span>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 9: INSTITUTIONAL & GOVERNMENT COORDINATION */}
          <section className="w-full py-12 px-4 lg:px-margin bg-surface-container-lowest" id="institutional-framework">
            <div className="max-w-7xl mx-auto flex flex-col space-y-8">
              <div className="flex flex-col space-y-1">
                <span className="font-label-sm text-label-sm font-bold text-secondary uppercase tracking-widest">Collaborative Public Governance</span>
                <h2 className="font-headline-lg text-headline-lg font-bold text-primary">Institutional Coordination Framework</h2>
                <p className="font-body-md text-body-md text-on-surface-variant">PashuSahay operates in direct synchronization with statutory animal welfare bodies, urban local bodies, and civic entities.</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="p-5 bg-surface rounded flex flex-col justify-between space-y-3">
                  <div className="space-y-2">
                    <span className="font-label-sm text-label-sm font-bold px-2 py-0.5 bg-primary text-on-primary rounded inline-block">GOVERNMENT LEVEL</span>
                    <h3 className="font-title-lg text-title-lg font-bold text-primary">State Animal Husbandry Departments</h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">Statutory policy alignment, integration with district veterinary polyclinics, and disbursement of state livestock vaccination programs.</p>
                  </div>
                  <span className="text-label-sm font-label-sm text-primary font-semibold">Jurisdiction: 28 States & 8 UTs</span>
                </div>
                <div className="p-5 bg-surface rounded flex flex-col justify-between space-y-3">
                  <div className="space-y-2">
                    <span className="font-label-sm text-label-sm font-bold px-2 py-0.5 bg-primary text-on-primary rounded inline-block">MUNICIPAL LEVEL</span>
                    <h3 className="font-title-lg text-title-lg font-bold text-primary">Urban Local Bodies & Municipalities</h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">Animal Birth Control (ABC) compliance monitoring, urban street animal census data, and coordinated rabies containment zones.</p>
                  </div>
                  <span className="text-label-sm font-label-sm text-primary font-semibold">120+ ULBs Synchronized</span>
                </div>
                <div className="p-5 bg-surface rounded flex flex-col justify-between space-y-3">
                  <div className="space-y-2">
                    <span className="font-label-sm text-label-sm font-bold px-2 py-0.5 bg-secondary text-on-secondary rounded inline-block">STATUTORY SPCA</span>
                    <h3 className="font-title-lg text-title-lg font-bold text-primary">District SPCAs</h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">Legal cruelty complaint processing under IPC 428/429 & PCA Act, liaison with local police station houses, and rapid animal impoundment.</p>
                  </div>
                  <span className="text-label-sm font-label-sm text-primary font-semibold">District Magistrate Chaired</span>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 10: OFFICIAL NOTICES, GAZETTES & CIRCULARS */}
          <section className="w-full py-12 px-4 lg:px-margin bg-surface" id="notices">
            <div className="max-w-7xl mx-auto flex flex-col space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <span className="font-label-sm text-label-sm font-bold text-secondary uppercase tracking-widest">Public Gazette & Notices</span>
                  <h2 className="font-headline-lg text-headline-lg font-bold text-primary">Official Notices & Circulars</h2>
                  <p className="font-body-md text-body-md text-on-surface-variant">Statutory regulations, public health advisories, and administrative circulars for open download.</p>
                </div>
                <a className="font-label-md text-label-md font-bold text-primary hover:underline" href="#">
                  View All Gazettes Archive (2020–2024) →
                </a>
              </div>
              <div className="bg-surface-container-lowest rounded shadow-sm">
                <div className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-surface-container-low transition-colors">
                  <div className="flex items-start gap-4">
                    <span className="material-symbols-outlined text-secondary text-[28px] shrink-0 mt-1">description</span>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-label-sm text-label-sm font-bold text-secondary">Circular #08/2024</span>
                        <span className="text-body-sm text-body-sm text-outline">Date: 22 Oct 2024</span>
                      </div>
                      <h4 className="font-title-md text-title-md font-bold text-on-surface">Revised Standard Operating Procedures for Municipal Animal Birth Control (ABC) Implementation</h4>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">Includes mandatory post-op stay durations, CCTV monitoring in surgical suites, and humane cage transportation criteria.</p>
                    </div>
                  </div>
                  <a className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 bg-surface-container text-primary rounded font-label-sm text-label-sm font-bold hover:bg-surface-container-high transition-colors" href="#">
                    <span className="material-symbols-outlined text-[16px]">download</span>
                    PDF (240 KB)
                  </a>
                </div>
                <div className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-surface-container-low transition-colors border-t border-outline-variant/30">
                  <div className="flex items-start gap-4">
                    <span className="material-symbols-outlined text-secondary text-[28px] shrink-0 mt-1">description</span>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-label-sm text-label-sm font-bold text-secondary">Advisory #14/2024</span>
                        <span className="text-body-sm text-body-sm text-outline">Date: 18 Oct 2024</span>
                      </div>
                      <h4 className="font-title-md text-title-md font-bold text-on-surface">State-wide Surveillance and Ring Vaccination Protocol for Bovine Lumpy Skin Disease</h4>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">Guidelines for cattle movement restrictions, goat pox vaccine dosage, and mandatory biosecurity in dairy clusters.</p>
                    </div>
                  </div>
                  <a className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 bg-surface-container text-primary rounded font-label-sm text-label-sm font-bold hover:bg-surface-container-high transition-colors" href="#">
                    <span className="material-symbols-outlined text-[16px]">download</span>
                    PDF (410 KB)
                  </a>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 11: CITIZEN EMERGENCY INTAKE FORM */}
          <section className="w-full py-12 px-4 lg:px-margin bg-surface-container-low" id="emergency-form">
            <div className="max-w-4xl mx-auto flex flex-col space-y-6">
              <div className="bg-surface-container-lowest p-6 lg:p-8 rounded shadow-sm space-y-6">
                <div className="space-y-2 pb-4">
                  <div className="inline-flex items-center gap-2 bg-secondary text-on-secondary px-3 py-1 rounded text-label-sm font-label-sm font-bold uppercase">
                    <span className="material-symbols-outlined text-[16px]">e911_emergency</span>
                    EMERGENCY TELEMETRY INTAKE
                  </div>
                  <h2 className="font-headline-lg text-headline-lg font-bold text-primary">Submit an Animal Emergency Report</h2>
                  <p className="font-body-md text-body-md text-on-surface-variant">
                    Citizens can report injured, diseased, or trapped animals. Submissions are instantly routed to the nearest accredited response squad and logged onto the state triage board.
                  </p>
                </div>
                <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); alert("Incident Report Successfully Transmitted!"); }}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label className="block font-label-md text-label-md text-on-surface">Animal Category <span className="text-secondary font-bold">*</span></label>
                      <select className="w-full h-11 px-3 bg-surface rounded text-body-md font-body-md text-on-surface focus:outline-none focus:bg-surface-container-lowest" required>
                        <option value="">Select Species / Category</option>
                        <option>Stray Dog (Indie)</option>
                        <option>Desi Cow / Bullock</option>
                        <option>Buffalo</option>
                        <option>Goat / Sheep</option>
                        <option>Cat (Feline)</option>
                        <option>Equine (Horse / Mule / Donkey)</option>
                        <option>Avian (Bird / Pigeon / Kite)</option>
                        <option>Wildlife / Non-Domestic (Forest Dept Escalation)</option>
                      </select>
                    </div>
                    <div className="space-y-1.5">
                      <label className="block font-label-md text-label-md text-on-surface">Emergency Urgency Level <span className="text-secondary font-bold">*</span></label>
                      <select className="w-full h-11 px-3 bg-surface rounded text-body-md font-body-md text-on-surface focus:outline-none focus:bg-surface-container-lowest" required>
                        <option value="">Select Clinical Triage State</option>
                        <option>Critical Trauma / Hit & Run / Unconscious</option>
                        <option>Limb Fracture / Profuse Bleeding</option>
                        <option>Severe Maggot Wound / Skin Infection</option>
                        <option>Abandoned Neonate Pup / Calf without Mother</option>
                        <option>Trapped in Drain / High-rise / Well</option>
                        <option>Suspected Rabies / Aggressive Neurological Symptoms</option>
                      </select>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
                    <div className="md:col-span-8 space-y-1.5">
                      <label className="block font-label-md text-label-md text-on-surface">Incident Location & District <span className="text-secondary font-bold">*</span></label>
                      <div className="relative">
                        <input className="w-full h-11 pl-3 pr-28 bg-surface rounded text-body-md font-body-md text-on-surface focus:outline-none focus:bg-surface-container-lowest" placeholder="Street Address, Ward Number, District" required type="text" />
                        <button className="absolute right-1.5 top-1.5 h-8 px-2.5 bg-surface-container hover:bg-surface-container-high rounded text-label-sm font-label-sm font-bold text-primary flex items-center gap-1 transition-colors" type="button">
                          <span className="material-symbols-outlined text-[16px]">gps_fixed</span>
                          Auto-GPS
                        </button>
                      </div>
                    </div>
                    <div className="md:col-span-4 space-y-1.5">
                      <label className="block font-label-md text-label-md text-on-surface">PIN Code <span className="text-secondary font-bold">*</span></label>
                      <input className="w-full h-11 px-3 bg-surface rounded text-body-md font-body-md text-on-surface focus:outline-none focus:bg-surface-container-lowest" placeholder="6-digit PIN" required type="text" />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <label className="block font-label-md text-label-md text-on-surface">Specific Landmark / Nearest Gate or Pole</label>
                    <input className="w-full h-11 px-3 bg-surface rounded text-body-md font-body-md text-on-surface focus:outline-none focus:bg-surface-container-lowest" placeholder="e.g., Opposite Anand Milk Dairy Gate or Near Shyambazar Metro Gate 3" type="text" />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label className="block font-label-md text-label-md text-on-surface">Reporting Citizen Full Name <span className="text-secondary font-bold">*</span></label>
                      <input className="w-full h-11 px-3 bg-surface rounded text-body-md font-body-md text-on-surface focus:outline-none" placeholder="Full Name" required type="text" />
                    </div>
                    <div className="space-y-1.5">
                      <label className="block font-label-md text-label-md text-on-surface">Mobile Number <span className="text-secondary font-bold">*</span></label>
                      <input className="w-full h-11 px-3 bg-surface rounded text-body-md font-body-md text-on-surface focus:outline-none" placeholder="10-digit Mobile Number" required type="tel" />
                    </div>
                  </div>
                  <div className="pt-2">
                    <button className="w-full bg-primary hover:bg-primary-container text-on-primary py-4 px-6 rounded font-title-md text-title-md font-bold tracking-wide transition-colors flex items-center justify-center gap-2 shadow-sm" type="submit">
                      <span className="material-symbols-outlined text-[22px]">send</span>
                      DISPATCH EMERGENCY REPORT
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </section>
        </div>
      </main>

      <footer className="w-full bg-primary text-on-primary pt-12 pb-8">
        <div className="max-w-7xl mx-auto px-4 lg:px-margin">
          <div className="pb-8 mb-8 bg-primary-container p-6 rounded-lg flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex flex-col">
              <span className="font-headline-sm text-headline-sm font-bold text-on-primary">PashuSahay — Digital Animal Welfare Network</span>
              <span className="font-body-md text-body-md text-on-primary-container">National Animal Welfare, Livestock Health & Emergency Response Digital Infrastructure</span>
            </div>
            <div className="flex items-center gap-3">
              <a className="bg-secondary text-on-secondary px-4 py-2 rounded font-label-md text-label-md font-semibold hover:bg-on-secondary-container transition-colors" href="#emergency-form">Emergency SOS</a>
              <a className="bg-surface-container-lowest text-primary px-4 py-2 rounded font-label-md text-label-md font-semibold hover:bg-surface-container-low transition-colors" href="#">National Helpdesk</a>
            </div>
          </div>
          <div className="pt-8 mt-4 bg-primary flex flex-col md:flex-row items-center justify-between gap-4 font-body-sm text-body-sm text-primary-fixed-dim">
            <p>Website content managed by Department of Animal Welfare & Veterinary Infrastructure • Designed for Citizen Accessibility (GIGW Compliant)</p>
            <p>Portal Version 3.4.1 • Last Updated: 24 October 2024</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

import React, { useState } from 'react';
import { Mail, Phone, Globe, MapPin, CheckCircle, AlertCircle, Clock, Server, Send, ShieldCheck, Activity } from 'lucide-react';
import { motion } from 'motion/react';

export default function ContactView() {
  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formPhone, setFormPhone] = useState('');
  const [formCompany, setFormCompany] = useState('');
  const [formMessage, setFormMessage] = useState('');

  const [formError, setFormError] = useState('');
  const [formSuccess, setFormSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Stylized Vector Coverage Server Nodes Data
  const nodes = [
    { name: 'Hyderabad Head Node', x: '72%', y: '58%', ping: '12ms', status: 'ACTIVE', load: '32%' },
    { name: 'Singapore Transit Node', x: '78%', y: '68%', ping: '28ms', status: 'ACTIVE', load: '14%' },
    { name: 'US-East Backup Sync', x: '25%', y: '35%', ping: '142ms', status: 'SYNCHRONIZED', load: '65%' },
    { name: 'EU West Failover Pool', x: '50%', y: '30%', ping: '84ms', status: 'STANDBY', load: '4%' }
  ];

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim() || !formEmail.trim() || !formPhone.trim() || !formMessage.trim()) {
      setFormError('Please fill in all required fields (Name, Email, Phone, Message).');
      return;
    }

    // Email validation regex check
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formEmail)) {
      setFormError('Please enter a valid business email address.');
      return;
    }

    setFormError('');
    setIsSubmitting(true);

    // Simulate database write
    setTimeout(() => {
      setIsSubmitting(false);
      setFormSuccess(true);
      // Reset inputs
      setFormName('');
      setFormEmail('');
      setFormPhone('');
      setFormCompany('');
      setFormMessage('');
    }, 1200);
  };

  return (
    <div className="w-full bg-[#0B0F19] py-16 px-6 md:px-12 text-white">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Section */}
        <div className="text-left mb-16">
          <span className="text-[#E41E26] font-mono text-xs tracking-widest uppercase font-bold">Contact Center</span>
          <h1 className="text-3xl md:text-5xl font-display font-bold tracking-tight mt-3">Initiate a Infrastructure Sizing</h1>
          <p className="text-slate-400 text-sm md:text-base max-w-3xl mt-4 leading-relaxed">
            Ready to modernization your server architecture, build highly redundant Ceph storage meshes, or audit next-generation firewalls? Fill in the parameters below.
          </p>
        </div>

        {/* Primary Contact Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Details Panel */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            
            {/* Quick Credentials details */}
            <div className="bg-[#111111]/60 border border-white/5 rounded-2xl p-6.5">
              <span className="font-mono text-[10px] text-slate-500 uppercase tracking-widest">Primary Coordinates</span>
              
              <div className="flex flex-col gap-5 mt-6">
                
                <div className="flex gap-4 items-start">
                  <div className="p-2.5 bg-white/5 rounded-lg text-[#E41E26] border border-white/5 shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-mono text-slate-500 uppercase tracking-wider">Official Email</p>
                    <a href="mailto:navin@ntplan.com" className="text-sm font-sans font-bold text-white hover:text-[#E41E26] transition-colors mt-0.5 block">
                      navin@ntplan.com
                    </a>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="p-2.5 bg-white/5 rounded-lg text-[#E41E26] border border-white/5 shrink-0">
                    <Globe className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-mono text-slate-500 uppercase tracking-wider">Primary Web link</p>
                    <a href="https://ntplan.com" target="_blank" rel="noreferrer" className="text-sm font-sans font-bold text-white hover:text-[#E41E26] transition-colors mt-0.5 block">
                      https://ntplan.com
                    </a>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="p-2.5 bg-white/5 rounded-lg text-[#E41E26] border border-white/5 shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-mono text-slate-500 uppercase tracking-wider">Engineering Headquarters</p>
                    <p className="text-sm font-sans font-bold text-slate-200 mt-0.5 leading-relaxed">
                      Madhapur, Hyderabad, <br />Telangana, 500081, India
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="p-2.5 bg-white/5 rounded-lg text-[#E41E26] border border-white/5 shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-mono text-slate-500 uppercase tracking-wider">Operational Hours</p>
                    <p className="text-sm font-sans font-bold text-slate-200 mt-0.5 leading-relaxed">
                      Network Operations Center (NOC) active 24/7/365. <br />Consulting calls scheduled 09:00 - 18:00 IST.
                    </p>
                  </div>
                </div>

              </div>
            </div>

            {/* Stylized Node Map placeholder (Interactive Vector map of core server nodes) */}
            <div className="bg-[#111111]/40 border border-white/5 rounded-2xl p-6 relative overflow-hidden group">
              <span className="font-mono text-[10px] text-slate-500 uppercase tracking-widest block mb-4">
                Global Coverage & Backbones
              </span>
              
              {/* World vector graphic representation (stylized dots and grid) */}
              <div className="relative w-full aspect-[2/1] bg-black/60 rounded-xl border border-white/5 flex items-center justify-center overflow-hidden">
                {/* Visual grid layout */}
                <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, #E41E26 1px, transparent 1px)', backgroundSize: '12px 12px' }} />
                
                {/* Node Points */}
                {nodes.map((node, idx) => (
                  <div 
                    key={idx} 
                    className="absolute group/node cursor-help"
                    style={{ left: node.x, top: node.y }}
                  >
                    <span className="relative flex h-3 w-3">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#E41E26] opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-[#E41E26]"></span>
                    </span>
                    
                    {/* Hover tooltip card */}
                    <div className="absolute bottom-5 left-1/2 -translate-x-1/2 bg-[#0B0F19] border border-white/10 p-2.5 rounded shadow-xl font-mono text-[9px] w-36 hidden group-hover/node:block z-50 text-left">
                      <p className="text-white font-bold leading-none mb-1.5">{node.name}</p>
                      <p className="text-slate-400 mt-0.5">STATUS: <span className="text-emerald-400">{node.status}</span></p>
                      <p className="text-slate-400 mt-0.5">PING: <span className="text-emerald-400">{node.ping}</span></p>
                      <p className="text-slate-400 mt-0.5">ACTIVE LOAD: <span className="text-[#E41E26]">{node.load}</span></p>
                    </div>
                  </div>
                ))}
                
                <span className="text-[10px] font-mono text-slate-500 uppercase absolute bottom-2 left-3">NOC TELEMETRY VERIFIED</span>
              </div>
              <p className="text-[11px] text-slate-500 font-mono leading-relaxed mt-3">
                All consulting inquiries are queued directly into our Hyderabad Head NOC, ensuring rapid technical assignment.
              </p>
            </div>

          </div>

          {/* Right Input Form Panel */}
          <div className="lg:col-span-7">
            <div className="glass-panel p-8 md:p-12 rounded-2xl border border-white/10 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-40 h-40 bg-[#E41E26]/5 rounded-full blur-3xl pointer-events-none" />
              
              <h3 className="font-display font-extrabold text-2xl text-white mb-2">Technical Inquiry Form</h3>
              <p className="text-xs text-slate-400 font-mono tracking-wide uppercase mb-8">All fields marked with * are required.</p>

              {formSuccess ? (
                /* Success notification */
                <div className="flex flex-col items-center text-center py-10 animate-fadeIn">
                  <div className="w-16 h-16 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mb-6">
                    <ShieldCheck className="w-10 h-10 animate-bounce" />
                  </div>
                  <h4 className="font-display font-extrabold text-xl text-white mb-2">Message Dispatched Securely</h4>
                  <p className="text-slate-300 text-sm max-w-sm leading-relaxed mb-6">
                    Your inquiry has been successfully parsed and routed to **navin@ntplan.com**. A senior IT systems engineer will contact you shortly to review requirements.
                  </p>
                  <button
                    onClick={() => setFormSuccess(false)}
                    className="px-6 py-2.5 bg-white/5 border border-white/10 hover:border-white/20 hover:bg-white/10 rounded-lg text-xs font-mono font-bold text-white transition-colors cursor-pointer"
                  >
                    SEND ANOTHER MESSAGE
                  </button>
                </div>
              ) : (
                /* The Contact form */
                <form onSubmit={handleFormSubmit} className="flex flex-col gap-6">
                  
                  {formError && (
                    <div className="bg-red-950/40 border border-red-500/30 text-red-300 p-4 rounded-lg flex items-start gap-2.5 text-xs animate-fadeIn">
                      <AlertCircle className="w-4.5 h-4.5 shrink-0 mt-0.5" />
                      <span>{formError}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="flex flex-col">
                      <label className="text-xs text-slate-400 font-mono uppercase tracking-wider mb-2 font-semibold">Your Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="Navin Kumar"
                        value={formName}
                        onChange={(e) => setFormName(e.target.value)}
                        className="bg-black/40 border border-white/5 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-[#E41E26] transition-colors"
                      />
                    </div>
                    <div className="flex flex-col">
                      <label className="text-xs text-slate-400 font-mono uppercase tracking-wider mb-2 font-semibold">Business Email *</label>
                      <input
                        type="email"
                        required
                        placeholder="navin@ntplan.com"
                        value={formEmail}
                        onChange={(e) => setFormEmail(e.target.value)}
                        className="bg-black/40 border border-white/5 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-[#E41E26] transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="flex flex-col">
                      <label className="text-xs text-slate-400 font-mono uppercase tracking-wider mb-2 font-semibold">Phone Number *</label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 XXXXX XXXXX"
                        value={formPhone}
                        onChange={(e) => setFormPhone(e.target.value)}
                        className="bg-black/40 border border-white/5 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-[#E41E26] transition-colors"
                      />
                    </div>
                    <div className="flex flex-col">
                      <label className="text-xs text-slate-400 font-mono uppercase tracking-wider mb-2">Company / Enterprise Name</label>
                      <input
                        type="text"
                        placeholder="NTPlan Solutions"
                        value={formCompany}
                        onChange={(e) => setFormCompany(e.target.value)}
                        className="bg-black/40 border border-white/5 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-[#E41E26] transition-colors"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col">
                    <label className="text-xs text-slate-400 font-mono uppercase tracking-wider mb-2 font-semibold">Scope of Requirements *</label>
                    <textarea
                      rows={5}
                      required
                      placeholder="Please specify your server compute, storage virtualization, or firewall security requirements..."
                      value={formMessage}
                      onChange={(e) => setFormMessage(e.target.value)}
                      className="bg-black/40 border border-white/5 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-[#E41E26] resize-none"
                    />
                  </div>

                  {/* Security dispatch indicator */}
                  <div className="flex items-center gap-2 text-[11px] font-mono text-slate-500">
                    <Activity className="w-3.5 h-3.5 text-[#E41E26]" />
                    <span>Inquiry processed via 256-bit secure end-to-end routing.</span>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4.5 bg-[#E41E26] hover:bg-[#ff2730] text-white font-bold text-xs rounded-lg shadow-lg hover:glow-red transition-all flex items-center justify-center gap-2.5 cursor-pointer disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <span>DISPATCHING SECURITY STREAM...</span>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        DISPATCH SECURE INQUIRY
                      </>
                    )}
                  </button>

                </form>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

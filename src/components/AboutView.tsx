import React from 'react';
import { Shield, Server, Users, Award, Terminal, CheckCircle2, ChevronRight } from 'lucide-react';

export default function AboutView() {
  const values = [
    {
      icon: <Shield className="w-6 h-6 text-[#E41E26]" />,
      title: 'Operational Security First',
      desc: 'All network blueprints route through Next-Generation Firewalls with continuous intrusion verification loops to block active lateral threats.'
    },
    {
      icon: <Server className="w-6 h-6 text-[#E41E26]" />,
      title: 'Systems Redundancy',
      desc: 'We engineer with an absolute aversion to single points of failure. Storage mirrors, virtual machine routers, and switches are fully doubled.'
    },
    {
      icon: <Users className="w-6 h-6 text-[#E41E26]" />,
      title: 'Master Systems Engineers',
      desc: 'Our engineers maintain active credentials from core vendors. We speak in bare metal, hypervisor kernels, and routing tables, not sales pitch.'
    }
  ];

  const steps = [
    {
      num: '01',
      title: 'Requirements Gathering',
      desc: 'We analyze your computational demands, storage growth metrics, network bandwidth constraints, and security compliance objectives.'
    },
    {
      num: '02',
      title: 'Systems & Network Design',
      desc: 'Our engineers draft detailed, redundant topology maps, storage block diagrams, and hardware bill of materials (BOM) with strict failover paths.'
    },
    {
      num: '03',
      title: 'Testing & Pre-Staging',
      desc: 'We validate storage IOPS limits, hypervisor clustering behaviors, and backup automation strategies prior to physical installation.'
    },
    {
      num: '04',
      title: 'Deployment & Managed Support',
      desc: 'Our certified engineers execute clean cable management, server racking, OS provisioning, and establish continuous monitoring alerts.'
    }
  ];

  return (
    <div className="w-full bg-[#0B0F19] py-16 px-6 md:px-12 text-white">
      <div className="max-w-7xl mx-auto">
        
        {/* Intro Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-24">
          <div className="lg:col-span-7 text-left">
            <span className="text-[#E41E26] font-mono text-xs tracking-widest uppercase font-bold">About NTPlan Solutions</span>
            <h1 className="text-3xl md:text-5xl font-display font-bold tracking-tight mt-3 mb-6">Building the Backbone of Modern Enterprises</h1>
            <p className="text-slate-300 text-sm md:text-base leading-relaxed mb-6">
              NTPlan Solutions is a trusted enterprise IT infrastructure company delivering reliable, scalable, and secure technology solutions for businesses across industries. We specialize in:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8 text-sm text-slate-300">
              {[
                'Enterprise Infrastructure Planning',
                'Data Center Design',
                'Server Solutions',
                'Storage Solutions',
                'Virtualization',
                'Cloud Infrastructure',
                'Network Design',
                'Cyber Security',
                'Backup & Disaster Recovery',
                'Managed IT Services',
                'Infrastructure Monitoring',
                'IT Consulting'
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#E41E26] shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              Our core engineering philosophy is simple: **Operational Integrity**. We do not compromise on hardware sizing, we do not bypass backup verifications, and we build systems prepared to survive catastrophic equipment failures without data corruption.
            </p>
          </div>
          <div className="lg:col-span-5 bg-[#111111] border border-white/10 p-8 rounded-2xl relative overflow-hidden flex flex-col justify-between text-left">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#E41E26]/5 rounded-full blur-3xl pointer-events-none" />
            
            <span className="font-mono text-xs text-slate-500 uppercase tracking-widest">Our Mission</span>
            <p className="text-lg text-white font-display font-bold italic mt-4 mb-6">
              "To eliminate operational vulnerability from corporate computing estates through rigorous physical blueprints, software-defined clustering, and high-fidelity network protection."
            </p>
            
            <div className="flex gap-4 pt-6 border-t border-white/5 items-center">
              <div className="w-10 h-10 rounded-full bg-[#E41E26] flex items-center justify-center font-display font-bold text-white text-xs">NK</div>
              <div>
                <p className="text-sm font-sans font-bold text-white">Navin Kumar</p>
                <p className="text-xs font-mono text-slate-400">Founder & Chief Systems Engineer</p>
              </div>
            </div>
          </div>
        </div>

        {/* 2. Operational Values */}
        <div className="mb-24">
          <div className="text-center mb-16">
            <span className="text-[#E41E26] font-mono text-xs tracking-widest uppercase font-bold">Operational Pillars</span>
            <h2 className="text-2xl md:text-3xl font-display font-bold tracking-tight mt-3">Our Core Engineering Values</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((v, idx) => (
              <div key={idx} className="bg-[#111111] p-8 rounded-2xl border border-white/10 hover:border-[#E41E26]/20 transition-all duration-300 text-left">
                <div className="p-3 bg-white/5 rounded-lg w-fit mb-6 text-[#E41E26] border border-white/10">
                  {v.icon}
                </div>
                <h3 className="font-display font-bold text-lg text-white mb-2">{v.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 3. Engineering Process */}
        <div className="mb-24">
          <div className="text-center mb-16">
            <span className="text-[#E41E26] font-mono text-xs tracking-widest uppercase font-bold">Methodology</span>
            <h2 className="text-2xl md:text-3xl font-display font-bold tracking-tight mt-3">Our Core Deployment Methodology</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-7xl mx-auto text-left">
            {steps.map((st, idx) => (
              <div key={idx} className="bg-[#111111] p-6 rounded-2xl border border-white/5 relative overflow-hidden group hover:border-[#E41E26]/20 transition-all duration-300">
                <span className="absolute -top-3 -right-3 font-display font-extrabold text-5xl text-white/[0.02] group-hover:text-[#E41E26]/[0.04] transition-all font-mono select-none">
                  {st.num}
                </span>
                
                <span className="font-display font-extrabold text-xl text-[#E41E26] tracking-widest font-mono block mb-3">
                  {st.num}
                </span>
                <h3 className="font-display font-bold text-base text-white mb-2">{st.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{st.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 4. Credentials & Certifications List */}
        <div className="bg-[#111111] border border-white/10 rounded-2xl p-8 md:p-12 text-center relative overflow-hidden">
          <span className="text-[#E41E26] font-mono text-xs tracking-widest uppercase font-bold mb-4 inline-block">Rigorous Standards</span>
          <h2 className="text-2xl md:text-3xl font-display font-extrabold text-white mb-8">Verified Engineering Certifications</h2>
          
          <div className="flex flex-wrap justify-center gap-4">
            {['Cisco CCIE', 'Fortinet NSE 4-7', 'VMware VCDX', 'Palo Alto PCNSE', 'AWS Solutions Professional', 'Red Hat Certified Engineer (RHCE)', 'Proxmox Certified', 'ITIL v4 Expert'].map((cert, idx) => (
              <div key={idx} className="bg-white/5 border border-white/10 px-4.5 py-3 rounded-lg font-mono text-xs text-slate-300 hover:border-white/20 transition-colors flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                {cert}
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}

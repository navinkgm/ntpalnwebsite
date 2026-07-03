import React, { useState } from 'react';
import { Page, Project } from '../types';
import { SOLUTIONS, PROJECTS, TECHNOLOGIES } from '../data';
import { ShieldCheck, Cpu, Zap, Award, Clock, ArrowRight, Star, ChevronLeft, ChevronRight, Server, Database, Globe } from 'lucide-react';

interface HomeViewProps {
  setCurrentPage: (page: Page) => void;
}

export default function HomeView({ setCurrentPage }: HomeViewProps) {
  const [activeProjectIdx, setActiveProjectIdx] = useState(0);

  const stats = [
    { value: '99.999%', label: 'SLA Target Commitments', desc: 'Designing high-availability hypervisor structures with no single points of failure.' },
    { value: 'Active-Active', label: 'Systems Redundancy', desc: 'Fully doubled physical storage replication, server nodes, and network switches.' },
    { value: '24×7×365', label: 'Telemetry Monitoring', desc: 'Proactive alert configuration and automated system status logging.' },
    { value: 'Immutable', label: 'Data Integrity Protection', desc: 'Deploying air-gapped and write-once-read-many (WORM) backup policies.' }
  ];

  const highlights = [
    {
      icon: <ShieldCheck className="w-8 h-8 text-[#E41E26]" />,
      title: 'Enterprise Cyber Security',
      desc: 'Locking down workloads with double-authenticated Fortinet NGFW policies, deep packet decryptions, and strict network segmentation.'
    },
    {
      icon: <Cpu className="w-8 h-8 text-[#E41E26]" />,
      title: 'NVIDIA GPU Clusters',
      desc: 'Expert-level vGPU configuration permitting research divisions to dynamically slice and share dedicated artificial intelligence pipelines.'
    },
    {
      icon: <Zap className="w-8 h-8 text-[#E41E26]" />,
      title: 'VMware-to-Proxmox Migrations',
      desc: 'Ditching heavy recurring licensing subscriptions. We migrate local system nodes directly into high-availability Proxmox VE environments.'
    },
    {
      icon: <Award className="w-8 h-8 text-[#E41E26]" />,
      title: 'Certified Expert Engineers',
      desc: 'Our staff holds professional certifications from Cisco (CCIE), VMware (VCDX), Fortinet (NSE), and Palo Alto Networks (PCNSE).'
    }
  ];

  const handleNextProject = () => {
    setActiveProjectIdx((prev) => (prev + 1) % PROJECTS.length);
  };

  const handlePrevProject = () => {
    setActiveProjectIdx((prev) => (prev - 1 + PROJECTS.length) % PROJECTS.length);
  };

  return (
    <div className="w-full bg-[#0B0F19] text-white">
      {/* 1. Core Corporate Statistics */}
      <section className="py-16 bg-black/40 border-b border-white/5 px-6 md:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((item, idx) => (
            <div key={idx} className="bg-[#111111] p-6 rounded-2xl border border-white/10 flex flex-col hover:border-[#E41E26]/30 transition-all duration-300 relative overflow-hidden group text-left">
              <div className="absolute top-0 right-0 w-24 h-24 bg-[#E41E26]/5 blur-[30px] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
              <span className="font-display font-extrabold text-3xl md:text-4xl text-[#E41E26] tracking-tight">{item.value}</span>
              <span className="font-sans font-semibold text-white mt-2 text-sm">{item.label}</span>
              <span className="font-sans text-xs text-slate-400 mt-2 leading-relaxed">{item.desc}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Solutions Summary */}
      <section className="py-20 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="text-center mb-16 flex flex-col items-center">
          <span className="text-[#E41E26] font-mono text-xs tracking-widest uppercase font-bold mb-3">Enterprise Capabilities</span>
          <h2 className="text-3xl md:text-4xl font-display font-bold tracking-tight">
            Our Enterprise Infrastructure Solutions
          </h2>
          <p className="text-slate-400 text-sm md:text-base max-w-2xl mt-4 leading-relaxed">
            We deliver state-of-the-art server networks, storage, and cloud systems meticulously calibrated for performance and zero single points of failure.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SOLUTIONS.slice(0, 3).map((sol) => (
            <div key={sol.id} className="bg-[#111111] p-8 rounded-2xl border border-white/10 flex flex-col justify-between hover:border-[#E41E26]/40 transition-all duration-300 relative overflow-hidden group text-left">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#E41E26]/5 blur-[40px] pointer-events-none" />
              <div>
                <div className="w-12 h-12 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center mb-6 text-[#E41E26] group-hover:bg-[#E41E26] group-hover:text-white transition-all duration-300">
                  {sol.iconName === 'Server' ? <Server className="w-6 h-6" /> : sol.iconName === 'Cloud' ? <Globe className="w-6 h-6" /> : <Cpu className="w-6 h-6" />}
                </div>
                <h3 className="font-display font-bold text-lg text-white mb-2">{sol.title}</h3>
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#E41E26] mb-4 font-semibold">{sol.subtitle}</p>
                <p className="text-xs text-slate-400 leading-relaxed mb-6">{sol.description}</p>
              </div>
              <button
                onClick={() => setCurrentPage('solutions')}
                className="inline-flex items-center gap-1.5 text-[#E41E26] font-sans text-xs font-semibold hover:text-white mt-auto group/btn cursor-pointer"
              >
                Learn More
                <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Why Choose NTPlan (Bento Grid) */}
      <section className="py-20 px-6 md:px-12 bg-black/30 border-y border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
            <div className="lg:col-span-6 text-left">
              <span className="text-[#E41E26] font-mono text-xs tracking-widest uppercase font-bold">The NTPlan Advantage</span>
              <h2 className="text-3xl md:text-4xl font-display font-bold tracking-tight mt-3">
                Why Global Enterprises <br />Trust NTPlan Solutions
              </h2>
            </div>
            <div className="lg:col-span-6">
              <p className="text-slate-400 text-sm leading-relaxed text-left">
                We design and operate networks that cannot afford to pause. Through meticulous hardware selection, rigorous stress testing, and next-generation failover automation, we protect your mission-critical operations.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {highlights.map((item, idx) => (
              <div key={idx} className="bg-[#111111] p-8 rounded-2xl border border-white/10 flex gap-6 items-start hover:border-[#E41E26]/30 transition-all relative overflow-hidden group text-left">
                <div className="absolute top-0 right-0 w-24 h-24 bg-[#E41E26]/5 blur-[30px] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                <div className="p-3 bg-white/5 border border-white/10 rounded-xl shrink-0 text-[#E41E26]">
                  {item.icon}
                </div>
                <div>
                  <h3 className="font-display font-bold text-lg text-white mb-2">{item.title}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Strategic Technology Vendor Alliances */}
      <section className="py-16 px-6 md:px-12 bg-[#0B0F19]">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-slate-500 font-mono text-[10px] tracking-[0.25em] uppercase font-bold mb-8">COMPATIBLE HARDWARE & SOFTWARE ECOSYSTEM</p>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
            {TECHNOLOGIES.map((tech, idx) => (
              <div 
                key={idx} 
                className="px-4 py-3.5 bg-[#111111] border border-white/10 rounded-xl flex flex-col items-center justify-center hover:border-[#E41E26]/30 hover:scale-[1.02] transition-all cursor-default select-none group"
              >
                <span className="text-slate-400 font-mono text-xs font-bold group-hover:text-[#E41E26] transition-colors">{tech.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Enterprise Case Studies (Interactive Portfolio Slide) */}
      <section className="py-20 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-4">
          <div className="text-left">
            <span className="text-[#E41E26] font-mono text-xs tracking-widest uppercase font-bold">Designs</span>
            <h2 className="text-3xl md:text-4xl font-display font-bold tracking-tight mt-3">Reference Architectures</h2>
          </div>
          <div className="flex gap-2">
            <button
              onClick={handlePrevProject}
              className="p-3 bg-white/5 hover:bg-white/10 rounded-lg text-white border border-white/10 transition-colors cursor-pointer"
              aria-label="Previous Design"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={handleNextProject}
              className="p-3 bg-white/5 hover:bg-white/10 rounded-lg text-white border border-white/10 transition-colors cursor-pointer"
              aria-label="Next Design"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Project Card */}
        <div className="bg-[#111111] rounded-2xl border border-white/10 p-8 md:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative overflow-hidden group text-left">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#E41E26]/5 blur-[70px] pointer-events-none" />
          <div className="lg:col-span-7 flex flex-col justify-center">
            <span className="text-xs text-[#E41E26] font-mono font-bold uppercase tracking-wider">{PROJECTS[activeProjectIdx].category}</span>
            <h3 className="font-display font-bold text-2xl md:text-3xl text-white mt-3 leading-tight">{PROJECTS[activeProjectIdx].title}</h3>
            <p className="text-sm font-mono text-slate-400 mt-1">{PROJECTS[activeProjectIdx].client}</p>
            <p className="text-slate-300 text-sm leading-relaxed mt-6">{PROJECTS[activeProjectIdx].description}</p>
            
            <div className="flex flex-wrap gap-2 mt-8">
              {PROJECTS[activeProjectIdx].technologies.map((t, idx) => (
                <span key={idx} className="bg-white/5 px-3 py-1 rounded text-xs text-slate-300 font-mono border border-white/10">
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col items-center justify-center text-center p-6 bg-black/40 border border-white/10 rounded-xl">
            <p className="text-[#E41E26] font-display text-3xl md:text-4xl font-extrabold tracking-tight">
              {PROJECTS[activeProjectIdx].stats}
            </p>
            <p className="text-xs text-slate-400 font-mono tracking-widest uppercase mt-2">Design Spec Metric</p>
            <div className="w-12 h-[1px] bg-white/10 my-6" />
            <p className="text-xs text-slate-400 leading-relaxed">
              Meticulously planned by our IT infrastructure systems engineering team. Meets 100% of standard enterprise redundancy guidelines.
            </p>
          </div>
        </div>
      </section>

      {/* 6. Action CTA Banner */}
      <section className="py-24 px-6 md:px-12 bg-gradient-to-br from-[#111111] via-[#0B0F19] to-black text-center border-t border-white/5 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-[#E41E26]/10 rounded-full blur-[80px] pointer-events-none" />
        <div className="relative max-w-4xl mx-auto z-10 flex flex-col items-center">
          <span className="text-[#E41E26] font-mono text-xs tracking-widest uppercase font-bold mb-4">Enterprise Scaling Call</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-extrabold tracking-tight text-white mb-6 leading-tight">
            Need Enterprise IT Infrastructure? <br />
            Let's Build Your Future Together.
          </h2>
          <p className="text-slate-300 text-sm md:text-base max-w-xl leading-relaxed mb-10">
            Schedule a session with Navin Kumar and our team of senior IT infrastructure systems engineers. We provide full BOM pricing and performance simulations.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => setCurrentPage('contact')}
              className="px-8 py-4 bg-[#E41E26] text-white font-sans font-medium rounded-lg hover:glow-red hover:bg-[#ff2730] transition-all duration-300 cursor-pointer animate-none"
            >
              Contact Us Now
            </button>
            <button
              onClick={() => setCurrentPage('contact')}
              className="px-8 py-4 bg-white/5 text-white font-sans font-medium rounded-lg border border-white/10 hover:bg-white/10 transition-colors cursor-pointer"
            >
              Schedule Technical Call
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

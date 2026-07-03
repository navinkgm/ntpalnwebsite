import React, { useState } from 'react';
import { SOLUTIONS } from '../data';
import { SolutionItem } from '../types';
import { CheckCircle2, Shield, Server, Cloud, Cpu, RotateCcw, AlertTriangle, ArrowRight, Layers, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function SolutionsView() {
  const [activeSolutionId, setActiveSolutionId] = useState(SOLUTIONS[0].id);

  const activeSolution = SOLUTIONS.find(s => s.id === activeSolutionId) || SOLUTIONS[0];

  const getIcon = (name: string, className: string = "w-5 h-5") => {
    switch (name) {
      case 'Server': return <Server className={className} />;
      case 'Cloud': return <Cloud className={className} />;
      case 'Cpu': return <Cpu className={className} />;
      case 'ShieldAlert': return <Shield className={className} />;
      case 'RotateCcw': return <RotateCcw className={className} />;
      default: return <Layers className={className} />;
    }
  };

  return (
    <div className="w-full bg-[#0B0F19] py-16 px-6 md:px-12 text-white">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Section */}
        <div className="text-left mb-12">
          <span className="text-[#E41E26] font-mono text-xs tracking-widest uppercase font-bold">Solutions Stack</span>
          <h1 className="text-3xl md:text-5xl font-display font-bold tracking-tight mt-3">Enterprise Infrastructure Design</h1>
          <p className="text-slate-400 text-sm md:text-base max-w-3xl mt-4 leading-relaxed">
            Engineered for bulletproof performance and massive scalability. Select a solution node below to explore its hardware design, hypervisor layers, and operational guarantees.
          </p>
        </div>

        {/* Interactive Layout: Left Tabs Sidebar, Right Deep details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Solutions Navigation Sidebar */}
          <div className="lg:col-span-4 flex flex-col gap-3">
            {SOLUTIONS.map((sol) => {
              const isActive = sol.id === activeSolutionId;
              return (
                <button
                  key={sol.id}
                  onClick={() => setActiveSolutionId(sol.id)}
                  className={`w-full text-left p-5 rounded-2xl border transition-all duration-300 flex items-center gap-4 group cursor-pointer ${
                    isActive
                      ? 'bg-gradient-to-r from-[#E41E26]/10 to-transparent border-[#E41E26] shadow-md shadow-[#E41E26]/5'
                      : 'bg-[#111111] border-white/10 hover:border-[#E41E26]/20'
                  }`}
                >
                  <div className={`p-3 rounded-xl border transition-colors shrink-0 ${
                    isActive
                      ? 'bg-[#E41E26] text-white border-[#E41E26]'
                      : 'bg-white/5 text-slate-400 border-white/10 group-hover:text-white group-hover:border-white/20'
                  }`}>
                    {getIcon(sol.iconName)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className={`font-display text-sm font-bold tracking-tight truncate ${isActive ? 'text-white font-extrabold' : 'text-slate-300'}`}>
                      {sol.title}
                    </h3>
                    <p className="text-[10px] text-slate-500 truncate font-mono mt-0.5">{sol.subtitle}</p>
                  </div>
                  <ArrowRight className={`w-4 h-4 shrink-0 transition-transform ${isActive ? 'text-[#E41E26] translate-x-1' : 'text-slate-600 group-hover:text-slate-400'}`} />
                </button>
              );
            })}
          </div>

          {/* Solutions Detail Panel */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSolutionId}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="bg-[#111111] p-8 md:p-12 rounded-2xl border border-white/10 flex flex-col gap-8 relative overflow-hidden text-left"
              >
                {/* Visual Systems Accent */}
                <div className="absolute top-0 right-0 p-10 opacity-[0.02] pointer-events-none">
                  {getIcon(activeSolution.iconName, "w-64 h-64 text-[#E41E26]")}
                </div>

                {/* Solution Info Header */}
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="bg-[#E41E26]/10 border border-[#E41E26]/20 text-[#E41E26] text-[10px] font-mono uppercase font-bold px-3 py-1 rounded-full">
                      Engineered Module
                    </span>
                    <span className="text-slate-500 font-mono text-xs">|</span>
                    <span className="text-slate-400 font-mono text-xs uppercase tracking-wider">{activeSolution.subtitle}</span>
                  </div>
                  <h2 className="font-display font-extrabold text-2xl md:text-3xl text-white mt-4">{activeSolution.title}</h2>
                  <p className="text-slate-300 text-sm md:text-base leading-relaxed mt-6">{activeSolution.description}</p>
                </div>

                {/* Interactive System State Representation (Visual box) */}
                <div className="bg-black/40 border border-white/10 rounded-2xl p-6 font-mono text-xs">
                  <div className="flex items-center justify-between pb-3 border-b border-white/5 text-slate-500 mb-4 text-[10px]">
                    <span className="flex items-center gap-1.5 uppercase font-bold">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#E41E26] animate-pulse"></span>
                      SYSTEM STATE GRAPH
                    </span>
                    <span>ACTIVE CONNECTIONS: SECURE</span>
                  </div>

                  {activeSolution.id === 'enterprise-infra' && (
                    <div className="flex flex-col gap-3">
                      <div className="flex items-center justify-between bg-white/5 p-3 rounded">
                        <span className="text-slate-400">Dell PowerEdge Core Nodes</span>
                        <span className="text-emerald-400 font-bold">[ONLINE / SIZED]</span>
                      </div>
                      <div className="flex items-center justify-between bg-white/5 p-3 rounded">
                        <span className="text-slate-400">SAN Controller Array (NVMe)</span>
                        <span className="text-emerald-400 font-bold">[100,000+ IOPS]</span>
                      </div>
                      <div className="flex items-center justify-between bg-white/5 p-3 rounded">
                        <span className="text-slate-400">Aggregation Network Ring</span>
                        <span className="text-emerald-400 font-bold">[4x 40GbE LACP]</span>
                      </div>
                    </div>
                  )}

                  {activeSolution.id === 'hybrid-private-cloud' && (
                    <div className="flex flex-col gap-3">
                      <div className="flex items-center justify-between bg-white/5 p-3 rounded">
                        <span className="text-slate-400">Proxmox VE Cluster Engine</span>
                        <span className="text-emerald-400 font-bold">[ACTIVE / KVM CORE]</span>
                      </div>
                      <div className="flex items-center justify-between bg-white/5 p-3 rounded">
                        <span className="text-slate-400">VMware Integration Adaptor</span>
                        <span className="text-orange-400 font-bold">[MIGRATION READIED]</span>
                      </div>
                      <div className="flex items-center justify-between bg-white/5 p-3 rounded">
                        <span className="text-slate-400">Hybrid Cloud AWS Storage Bridge</span>
                        <span className="text-emerald-400 font-bold">[SYNCED / ENCRYPTED]</span>
                      </div>
                    </div>
                  )}

                  {activeSolution.id === 'ai-gpu-infra' && (
                    <div className="flex flex-col gap-3">
                      <div className="flex items-center justify-between bg-white/5 p-3 rounded">
                        <span className="text-slate-400">NVIDIA H100 GPU Arrays</span>
                        <span className="text-emerald-400 font-bold">[8-NODE INTERCONNECT]</span>
                      </div>
                      <div className="flex items-center justify-between bg-white/5 p-3 rounded">
                        <span className="text-slate-400">vGPU Slice Configurations</span>
                        <span className="text-[#E41E26] font-bold">[MIG - ACTIVE Slices: 32]</span>
                      </div>
                      <div className="flex items-center justify-between bg-white/5 p-3 rounded">
                        <span className="text-slate-400">Mellanox InfiniBand Switch Fabric</span>
                        <span className="text-emerald-400 font-bold">[LOW LATENCY PASS]</span>
                      </div>
                    </div>
                  )}

                  {activeSolution.id === 'cyber-security-ha' && (
                    <div className="flex flex-col gap-3">
                      <div className="flex items-center justify-between bg-white/5 p-3 rounded">
                        <span className="text-slate-400">Palo Alto Next-Gen Firewall HA</span>
                        <span className="text-emerald-400 font-bold">[ACTIVE-ACTIVE PAIR]</span>
                      </div>
                      <div className="flex items-center justify-between bg-white/5 p-3 rounded">
                        <span className="text-slate-400">Ceph Replication Pool Status</span>
                        <span className="text-emerald-400 font-bold">[3x SYNCHRONOUS COPIES]</span>
                      </div>
                      <div className="flex items-center justify-between bg-white/5 p-3 rounded">
                        <span className="text-slate-400">LAN Micro-segmentation Rules</span>
                        <span className="text-emerald-400 font-bold">[ZERO TRUST ENFORCED]</span>
                      </div>
                    </div>
                  )}

                  {activeSolution.id === 'disaster-recovery-dr' && (
                    <div className="flex flex-col gap-3">
                      <div className="flex items-center justify-between bg-white/5 p-3 rounded">
                        <span className="text-slate-400">Immutable Storage Vault</span>
                        <span className="text-[#E41E26] font-bold">[WORM LOCK ACTIVE]</span>
                      </div>
                      <div className="flex items-center justify-between bg-white/5 p-3 rounded">
                        <span className="text-slate-400">Proxmox Backup Server Sync</span>
                        <span className="text-emerald-400 font-bold">[DAILY VERIFIED]</span>
                      </div>
                      <div className="flex items-center justify-between bg-white/5 p-3 rounded">
                        <span className="text-slate-400">Disaster Recovery Sandbox</span>
                        <span className="text-emerald-400 font-bold">[RTO: 15 MIN COMPLIANT]</span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Solution Features checklist */}
                <div>
                  <h4 className="font-display font-bold text-sm text-white mb-4">Core Deliverables & Integrations:</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {activeSolution.features.map((feat, idx) => (
                      <div key={idx} className="flex gap-3 items-start">
                        <CheckCircle2 className="w-5 h-5 text-[#E41E26] shrink-0 mt-0.5" />
                        <span className="text-sm text-slate-300 leading-relaxed">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tech Keywords Tag Strips */}
                <div className="pt-6 border-t border-white/5 flex flex-wrap items-center gap-2">
                  <span className="text-xs text-slate-500 font-mono uppercase tracking-wider mr-2">Compatible Technology Stack:</span>
                  {activeSolution.techKeywords.map((tech, idx) => (
                    <span key={idx} className="px-3 py-1 bg-white/5 text-slate-300 border border-white/10 rounded text-xs font-mono">
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Informative FAQs at bottom of solutions */}
        <div className="mt-24 border-t border-white/5 pt-20">
          <div className="text-center mb-12">
            <span className="text-[#E41E26] font-mono text-xs tracking-widest uppercase font-bold">Strategic Q&A</span>
            <h2 className="text-2xl md:text-3xl font-display font-bold tracking-tight mt-3">Solutions Implementation FAQ</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <div className="bg-[#111111] p-6 rounded-2xl border border-white/10 text-left">
              <h3 className="font-display font-bold text-base text-white mb-2 flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-[#E41E26]" />
                How does VMware to Proxmox VE migration work?
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                We implement a non-destructive stage-based strategy. We set up Proxmox virtual nodes in parallel to your running ESXi. Virtual disk formats are streamed directly via secure 10G storage pipelines. Downtime is constrained strictly to the final VM shutdown, snapshot merge, and reboot, often completing in under 3 minutes per VM.
              </p>
            </div>
            <div className="bg-[#111111] p-6 rounded-2xl border border-white/10 text-left">
              <h3 className="font-display font-bold text-base text-white mb-2 flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-[#E41E26]" />
                What are immutable ransomware backups?
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Immutable backups utilize Write-Once-Read-Many (WORM) hardware storage parameters. Once backup scripts complete a daily sync, the sector locks for a configurable window (e.g. 14 days). Even if a malicious attacker compromises domain admin keys, they cannot delete, rewrite, or lock these immutable repositories, safeguarding recovery.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

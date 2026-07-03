import React, { useEffect, useRef, useState } from 'react';
import { Page } from '../types';
import { ArrowRight, Calendar, Server, Play, Terminal, Shield, Cpu, RefreshCw, X, Globe, Mail, Lock, Settings, Headphones, CheckCircle2, Gauge, LineChart, Users } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import NTPlanLogo from './NTPlanLogo';

interface HeroProps {
  setCurrentPage: (page: Page) => void;
}

export default function Hero({ setCurrentPage }: HeroProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [showDemo, setShowDemo] = useState(false);
  const [terminalLogs, setTerminalLogs] = useState<string[]>([]);
  const [demoStep, setDemoStep] = useState(0);
  const [isProvisioning, setIsProvisioning] = useState(false);

  // Background Interactive Network Node Constellation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || window.innerWidth);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 650);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.parentElement?.clientWidth || window.innerWidth;
      height = canvas.height = canvas.parentElement?.clientHeight || 650;
    };

    window.addEventListener('resize', handleResize);

    // Node blueprint
    interface Node {
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      color: string;
      isServer: boolean;
    }

    const nodes: Node[] = [];
    const nodeCount = Math.min(Math.floor(width / 22), 48);

    for (let i = 0; i < nodeCount; i++) {
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        radius: Math.random() * 2.5 + 1.5,
        color: Math.random() > 0.85 ? '#E41E26' : '#475569',
        isServer: Math.random() > 0.9,
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      
      // Draw Grid Lines (abstract blueprint style)
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.02)';
      ctx.lineWidth = 1;
      const gridSize = 60;
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Draw Connection lines between nearby nodes
      for (let i = 0; i < nodes.length; i++) {
        const n1 = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const n2 = nodes[j];
          const dist = Math.hypot(n1.x - n2.x, n1.y - n2.y);
          if (dist < 150) {
            const alpha = (1 - dist / 150) * 0.12;
            ctx.strokeStyle = n1.color === '#E41E26' || n2.color === '#E41E26'
              ? `rgba(228, 30, 38, ${alpha * 1.5})`
              : `rgba(148, 163, 184, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(n1.x, n1.y);
            ctx.lineTo(n2.x, n2.y);
            ctx.stroke();
          }
        }
      }

      // Draw and update nodes
      nodes.forEach((node) => {
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        ctx.fillStyle = node.color;
        ctx.shadowBlur = node.color === '#E41E26' ? 10 : 0;
        ctx.shadowColor = '#E41E26';
        ctx.fill();
        ctx.shadowBlur = 0; // reset

        // Server rack animation overlay
        if (node.isServer) {
          ctx.strokeStyle = 'rgba(228, 30, 38, 0.2)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(node.x, node.y, 12, 0, Math.PI * 2);
          ctx.stroke();
        }

        // Move
        node.x += node.vx;
        node.y += node.vy;

        // Bounce boundaries
        if (node.x < 0 || node.x > width) node.vx *= -1;
        if (node.y < 0 || node.y > height) node.vy *= -1;
      });

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // Demo Command Terminal Simulation Code
  const runInteractiveDemo = () => {
    setShowDemo(true);
    setTerminalLogs([
      'NTPlan Infrastructure Orchestrator v4.12.0',
      'Establishing secure shell link with local server nodes...',
      'Nodes online: 5 hypervisors detected.',
      'Ready. Press "PROVISION HIGH-AVAILABILITY CLUSTER" below.'
    ]);
    setDemoStep(0);
    setIsProvisioning(false);
  };

  const executeProvisioning = () => {
    if (isProvisioning) return;
    setIsProvisioning(true);
    setDemoStep(1);
    
    const logs = [
      'Initializing bare-metal hypervisor cluster...',
      'Target: 5x Dell PowerEdge R760 nodes',
      'Configuring hardware-level RAID-10 pools (Ceph virtual layer)',
      'Allocating 512 Placement Groups for standard storage pool',
      'Deploying Proxmox VE hypervisor kernel on bare metal...',
      'Registering Corosync cluster service [ClusterID: NTP-CORE-HA]',
      'Establishing secure VLAN networks (LAN: 10, Storage: 20, Management: 99)...',
      'Routing traffic through high-availability Palo Alto Firewall clusters...',
      'Deploying redundant immutable backup synchronizers (Proxmox Backup Server)...',
      'Booting master node controllers...',
      'SUCCESS: 5/5 Server Nodes ONLINE. Cluster active. High Availability Operational.',
      'Uptime telemetry reporting: 99.999% status.'
    ];

    let index = 0;
    const interval = setInterval(() => {
      if (index < logs.length) {
        setTerminalLogs(prev => [...prev, `[${new Date().toLocaleTimeString()}] ${logs[index]}`]);
        index++;
      } else {
        clearInterval(interval);
        setIsProvisioning(false);
        setDemoStep(2);
      }
    }, 450);
  };

  return (
    <div className="relative w-full bg-[#070a11] overflow-hidden py-16 lg:py-24 px-6 md:px-12 flex flex-col justify-center border-b border-white/10">
      {/* Background Interactive Nodes Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none z-0"
      />

      {/* Decorative Radial Background Glares & High-tech Network Circles */}
      <div className="absolute top-1/4 right-0 w-[600px] h-[600px] bg-[#E41E26]/5 rounded-full blur-[140px] pointer-events-none z-0" />
      <div className="absolute -left-20 bottom-10 w-[400px] h-[400px] bg-slate-900/40 rounded-full blur-[120px] pointer-events-none z-0" />
      
      {/* Animated Red Laser Lines and Circle Orbits from the Banner */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1/2 h-full opacity-15 pointer-events-none z-0 overflow-hidden hidden lg:block">
        <svg viewBox="0 0 500 500" className="w-full h-full text-[#E41E26]">
          <circle cx="350" cy="250" r="180" stroke="currentColor" strokeWidth="1" fill="none" className="animate-pulse" />
          <circle cx="350" cy="250" r="280" stroke="currentColor" strokeWidth="0.5" fill="none" />
          <path d="M 0 250 C 150 250, 200 150, 350 250" stroke="currentColor" strokeWidth="1.5" fill="none" strokeDasharray="5,5" />
          <path d="M 100 100 C 200 300, 300 400, 500 350" stroke="currentColor" strokeWidth="2" fill="none" />
          <path d="M 50 400 C 200 350, 300 150, 350 250" stroke="currentColor" strokeWidth="1" fill="none" />
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto w-full z-10 flex flex-col gap-12 lg:gap-16">
        
        {/* Main Banner Visual Content Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text and Branding Panel */}
          <div className="lg:col-span-7 flex flex-col text-left">
            {/* Tagline Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 w-fit mb-6 text-[#E41E26] font-mono text-xs font-semibold tracking-wider uppercase">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#E41E26] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#E41E26]"></span>
              </span>
              Enterprise IT Infrastructure Planning & Management
            </div>

            {/* Exact Slogan - Building Reliable Enterprise IT Infrastructure */}
            <h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl xl:text-6xl text-white tracking-tight leading-[1.15] mb-6 uppercase">
              Building Reliable <br />
              <span className="text-[#E41E26]">Enterprise IT Infrastructure</span>
            </h1>

            {/* Exact Subheading */}
            <p className="text-sm sm:text-base text-slate-300 font-sans max-w-2xl mb-10 leading-relaxed">
              Helping organizations design, deploy, manage, and optimize secure, scalable, and future-ready IT infrastructure solutions.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <button
                onClick={() => setCurrentPage('contact')}
                className="px-6 py-3.5 bg-[#E41E26] hover:bg-[#ff2730] text-white font-sans font-semibold rounded-xl hover:glow-red transition-all duration-300 flex items-center justify-center gap-2 group cursor-pointer text-sm"
              >
                Get Started
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => setCurrentPage('contact')}
                className="px-6 py-3.5 bg-zinc-900/80 backdrop-blur-sm text-white hover:text-white font-sans font-semibold rounded-xl border border-white/10 hover:border-[#E41E26]/30 hover:bg-white/5 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer text-sm"
              >
                <Calendar className="w-4 h-4 text-[#E41E26]" />
                Schedule Consultation
              </button>

              <button
                onClick={runInteractiveDemo}
                className="px-4 py-2 bg-zinc-950/40 backdrop-blur-sm text-slate-400 font-mono text-[10px] rounded-lg border border-white/5 hover:border-[#E41E26]/20 hover:text-white transition-all duration-300 flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Terminal className="w-3.5 h-3.5 text-[#E41E26]" />
                Interactive Console
              </button>
            </div>

            {/* Exact Banner Rounded Contact Pill Container */}
            <div className="inline-flex flex-wrap items-center gap-4 px-5 py-3 rounded-2xl bg-black/40 border border-white/10 w-fit text-xs font-mono text-slate-400">
              <span className="flex items-center gap-1.5 hover:text-white transition-colors">
                <Globe className="w-4 h-4 text-[#E41E26]" />
                <a href="https://ntplan.com" target="_blank" rel="noreferrer">ntplan.com</a>
              </span>
              <span className="text-slate-700">|</span>
              <span className="flex items-center gap-1.5 hover:text-white transition-colors">
                <Mail className="w-4 h-4 text-[#E41E26]" />
                <a href="mailto:navin@ntplan.com">navin@ntplan.com</a>
              </span>
            </div>
          </div>

          {/* Right Immersive Brand Showcase - Highlighting the Official Identity */}
          <div className="lg:col-span-5 relative w-full flex justify-center items-center">
            <div className="w-full bg-[#111111]/60 border border-white/10 rounded-3xl p-8 sm:p-12 relative overflow-hidden flex flex-col justify-center items-center shadow-2xl shadow-black/80 group hover:border-[#E41E26]/20 transition-all duration-500">
              {/* Subtle tech background patterns */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-[#E41E26]/5 rounded-full blur-3xl pointer-events-none animate-pulse" />
              
              <div className="relative z-10 w-full flex flex-col items-center justify-center">
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6 }}
                  className="w-full max-w-[260px] sm:max-w-[310px]"
                >
                  <NTPlanLogo 
                    className="w-full h-auto drop-shadow-[0_0_20px_rgba(228,30,38,0.2)]" 
                    vertical={true} 
                    lightBg={false} 
                  />
                </motion.div>
              </div>
            </div>
          </div>

        </div>

        {/* Exact Banner Competency Circular Icons Grid */}
        <div className="border-t border-b border-white/10 py-10 lg:py-12">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6 lg:gap-8 justify-center">
            {[
              {
                title: 'IT Infrastructure',
                subtitle: 'Design & Deployment',
                icon: <Server className="w-5 h-5 text-white" />
              },
              {
                title: 'Cloud Solutions',
                subtitle: '& Migration',
                icon: <Globe className="w-5 h-5 text-white" />
              },
              {
                title: 'Network & Security',
                subtitle: 'Solutions',
                icon: <Lock className="w-5 h-5 text-white" />
              },
              {
                title: 'Monitoring &',
                subtitle: 'Managed Services',
                icon: <Settings className="w-5 h-5 text-white" />
              },
              {
                title: 'IT Consulting',
                subtitle: '& Support',
                icon: <Headphones className="w-5 h-5 text-white" />
              }
            ].map((comp, idx) => (
              <div key={idx} className="flex flex-col items-center text-center group cursor-default col-span-1">
                {/* Red outline circle with red circle and icon inside */}
                <div className="relative w-16 h-16 rounded-full flex items-center justify-center border-2 border-[#E41E26] bg-black/60 shadow-lg shadow-[#E41E26]/10 mb-4 group-hover:scale-105 transition-all duration-300">
                  <div className="absolute inset-1 rounded-full border border-dashed border-[#E41E26]/30 animate-spin" style={{ animationDuration: '20s' }} />
                  <div className="relative w-12 h-12 rounded-full bg-gradient-to-br from-[#E41E26] to-[#7f0c10] flex items-center justify-center shadow-inner">
                    {comp.icon}
                  </div>
                </div>
                <h4 className="font-sans font-bold text-xs text-white uppercase tracking-wider leading-tight">{comp.title}</h4>
                <p className="font-mono text-[9px] text-slate-500 uppercase tracking-widest mt-1 leading-snug">{comp.subtitle}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Exact Banner bottom-right trust indicators and status badges */}
        <div className="flex flex-wrap items-center justify-between gap-6 pt-2 font-mono text-xs">
          {/* Left spacer/tag */}
          <span className="text-slate-500 uppercase tracking-widest text-[10px] font-bold">NTPlan Solutions Architecture Compliance</span>
          
          {/* Grid of badges */}
          <div className="flex flex-wrap items-center gap-4 lg:gap-8">
            {[
              { title: 'Secure', subtitle: 'Infrastructure', icon: <CheckCircle2 className="w-4 h-4" /> },
              { title: 'Optimized', subtitle: 'Performance', icon: <Gauge className="w-4 h-4" /> },
              { title: 'Scalable', subtitle: 'Solutions', icon: <LineChart className="w-4 h-4" /> },
              { title: 'Trusted', subtitle: 'Partner', icon: <Users className="w-4 h-4" /> }
            ].map((badge, idx) => (
              <div key={idx} className="flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-xl text-slate-300 hover:border-[#E41E26]/30 hover:bg-[#E41E26]/5 transition-all">
                <div className="text-[#E41E26]">
                  {badge.icon}
                </div>
                <div className="text-left">
                  <span className="text-[10px] font-bold block leading-none uppercase text-white">{badge.title}</span>
                  <span className="text-[9px] text-slate-500 font-medium uppercase tracking-wider">{badge.subtitle}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Terminal Orchestration Demo Popup Modal */}
      <AnimatePresence>
        {showDemo && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-[#0B0F19] border border-white/10 rounded-xl w-full max-w-3xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]"
            >
              {/* Terminal Title Bar */}
              <div className="bg-[#111111] px-5 py-4 border-b border-white/5 flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-[#E41E26]" />
                  <span className="font-mono text-sm text-slate-300 font-bold">NTPlan-Infrastructure-Orchestrator.sh</span>
                </div>
                <button
                  onClick={() => setShowDemo(false)}
                  className="text-slate-400 hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Terminal Logs Content */}
              <div className="p-6 bg-black flex-1 overflow-y-auto font-mono text-xs text-emerald-400 min-h-[300px] max-h-[400px] flex flex-col gap-1.5 scroll-smooth">
                {terminalLogs.map((log, idx) => (
                  <div key={idx} className="whitespace-pre-wrap leading-relaxed animate-fadeIn">
                    {log.startsWith('SUCCESS') ? (
                      <span className="text-emerald-300 font-bold bg-emerald-950/50 px-2 py-0.5 rounded border border-emerald-500/20">{log}</span>
                    ) : log.includes('SUCCESS') || log.includes('ONLINE') ? (
                      <span className="text-emerald-300 font-bold">{log}</span>
                    ) : log.startsWith('NTPlan') ? (
                      <span className="text-white font-bold">{log}</span>
                    ) : (
                      <span>{log}</span>
                    )}
                  </div>
                ))}
                {isProvisioning && (
                  <div className="flex items-center gap-2 text-slate-400 mt-2 animate-pulse">
                    <RefreshCw className="w-3.5 h-3.5 animate-spin text-[#E41E26]" />
                    <span>Deploying system assets, please wait...</span>
                  </div>
                )}
              </div>

              {/* Terminal Footer Controls */}
              <div className="bg-[#111111] px-6 py-5 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4">
                <span className="text-xs font-mono text-slate-400">
                  {demoStep === 0 && 'Action Required: Initialize node configuration.'}
                  {demoStep === 1 && 'Status: Deploying hypervisor environments.'}
                  {demoStep === 2 && 'Status: Cluster healthy. Ready to deploy client VMs.'}
                </span>

                <div className="flex gap-3">
                  {demoStep === 0 && (
                    <button
                      onClick={executeProvisioning}
                      className="px-5 py-2.5 bg-[#E41E26] hover:bg-[#ff2730] text-white font-mono text-xs font-bold rounded shadow-lg flex items-center gap-2 cursor-pointer"
                    >
                      <Cpu className="w-4 h-4" />
                      PROVISION HIGH-AVAILABILITY CLUSTER
                    </button>
                  )}
                  {demoStep === 2 && (
                    <button
                      onClick={() => {
                        setShowDemo(false);
                        setCurrentPage('contact');
                      }}
                      className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-mono text-xs font-bold rounded shadow-lg flex items-center gap-2 cursor-pointer"
                    >
                      <Shield className="w-4 h-4" />
                      ORDER SIMILAR SETUP FOR MY BUSINESS
                    </button>
                  )}
                  <button
                    onClick={() => setShowDemo(false)}
                    className="px-5 py-2.5 bg-white/5 hover:bg-white/10 text-white font-mono text-xs rounded border border-white/10 transition-colors cursor-pointer"
                  >
                    Close console
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

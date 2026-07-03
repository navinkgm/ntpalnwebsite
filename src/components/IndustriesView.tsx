import React from 'react';
import { INDUSTRIES } from '../data';
import { HeartPulse, GraduationCap, Factory, Briefcase, ShoppingBag, Cpu, Check, Award, Activity } from 'lucide-react';

export default function IndustriesView() {
  const getIcon = (name: string, className: string = "w-6 h-6 text-[#E41E26]") => {
    switch (name) {
      case 'HeartPulse': return <HeartPulse className={className} />;
      case 'GraduationCap': return <GraduationCap className={className} />;
      case 'Factory': return <Factory className={className} />;
      case 'Briefcase': return <Briefcase className={className} />;
      case 'ShoppingBag': return <ShoppingBag className={className} />;
      case 'Cpu': return <Cpu className={className} />;
      default: return <Award className={className} />;
    }
  };

  return (
    <div className="w-full bg-[#0B0F19] py-16 px-6 md:px-12 text-white">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Section */}
        <div className="text-left mb-16">
          <span className="text-[#E41E26] font-mono text-xs tracking-widest uppercase font-bold">Market Verticals</span>
          <h1 className="text-3xl md:text-5xl font-display font-bold tracking-tight mt-3">Targeted Industry Deployments</h1>
          <p className="text-slate-400 text-sm md:text-base max-w-3xl mt-4 leading-relaxed">
            Every sector has unique security compliance, system loads, and hardware constraints. We engineer bespoke, reliable solutions that adhere strictly to your vertical standards.
          </p>
        </div>

        {/* Industry Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {INDUSTRIES.map((ind) => (
            <div 
              key={ind.id} 
              className="bg-[#111111] rounded-2xl border border-white/10 p-8 flex flex-col justify-between hover:border-[#E41E26]/20 transition-all duration-300 relative group overflow-hidden text-left"
            >
              {/* Top Details & Icon */}
              <div>
                <div className="flex justify-between items-start mb-6 gap-4">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-[#E41E26]/10 border border-[#E41E26]/20 rounded-xl">
                      {getIcon(ind.iconName)}
                    </div>
                    <h3 className="font-display font-extrabold text-xl text-white tracking-tight">{ind.name}</h3>
                  </div>
                  {/* Verified Metric Badge */}
                  <span className="bg-white/5 border border-white/10 text-[#E41E26] font-mono text-[10px] uppercase font-bold px-3 py-1.5 rounded-lg shrink-0">
                    {ind.statsText}
                  </span>
                </div>

                <p className="text-slate-300 text-sm leading-relaxed mb-6">
                  {ind.description}
                </p>

                {/* Challenges checklist */}
                <div className="mb-6">
                  <h4 className="text-xs font-mono text-[#E41E26] uppercase tracking-wider font-bold mb-3">Key Technical Challenges Resolved:</h4>
                  <ul className="flex flex-col gap-2.5">
                    {ind.challengesSolved.map((chal, idx) => (
                      <li key={idx} className="flex gap-2.5 items-start">
                        <Check className="w-4 h-4 text-[#E41E26] shrink-0 mt-0.5" />
                        <span className="text-xs text-slate-300 leading-relaxed">{chal}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Real World Use Case Snippet */}
              <div className="bg-black/40 border border-white/10 p-4.5 rounded-xl font-mono text-[11px] text-slate-400 mt-4">
                <span className="text-white font-bold flex items-center gap-1.5 uppercase tracking-wider text-[10px] mb-1.5">
                  <Activity className="w-3.5 h-3.5 text-[#E41E26]" />
                  Active Client Use-Case:
                </span>
                <p className="leading-relaxed">
                  {ind.useCase}
                </p>
              </div>

            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

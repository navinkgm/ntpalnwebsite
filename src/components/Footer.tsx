import React from 'react';
import { Page } from '../types';
import { Mail, Shield, Globe, Linkedin, Facebook, Github, Youtube, Terminal, ArrowRight } from 'lucide-react';
import NTPlanLogo from './NTPlanLogo';

interface FooterProps {
  setCurrentPage: (page: Page) => void;
}

export default function Footer({ setCurrentPage }: FooterProps) {
  
  const handleNavClick = (page: Page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full bg-[#070a11] border-t border-white/5 pt-16 pb-8 px-6 md:px-12 text-slate-400 font-sans text-sm">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-12 border-b border-white/5">
        
        {/* Brand Column */}
        <div className="lg:col-span-4 flex flex-col gap-5 text-left">
          <div 
            onClick={() => handleNavClick('home')} 
            className="flex items-center gap-1.5 cursor-pointer group"
          >
            <NTPlanLogo className="w-9 h-9 group-hover:scale-[1.02] transition-transform" />
          </div>
          
          <p className="text-xs leading-relaxed text-slate-400">
            NTPlan Solutions delivers state-of-the-art server infrastructure design, cloud virtualization orchestrations, and 24/7 managed IT services for global enterprises.
          </p>

          <div className="flex gap-4 mt-2">
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hover:text-white transition-colors">
              <Linkedin className="w-5 h-5" />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook" className="hover:text-white transition-colors">
              <Facebook className="w-5 h-5" />
            </a>
            <a href="https://github.com" target="_blank" rel="noreferrer" aria-label="GitHub" className="hover:text-white transition-colors">
              <Github className="w-5 h-5" />
            </a>
            <a href="https://youtube.com" target="_blank" rel="noreferrer" aria-label="YouTube" className="hover:text-white transition-colors">
              <Youtube className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Quick Links Column */}
        <div className="lg:col-span-2 flex flex-col gap-4 text-left">
          <h4 className="font-mono text-xs font-bold text-white uppercase tracking-wider">Solutions</h4>
          <ul className="flex flex-col gap-2.5 text-xs">
            <li>
              <button onClick={() => handleNavClick('solutions')} className="hover:text-white transition-colors cursor-pointer">
                Private Cloud Platforms
              </button>
            </li>
            <li>
              <button onClick={() => handleNavClick('solutions')} className="hover:text-white transition-colors cursor-pointer">
                AI & GPU Virtualization
              </button>
            </li>
            <li>
              <button onClick={() => handleNavClick('solutions')} className="hover:text-white transition-colors cursor-pointer">
                HA Server Clustering
              </button>
            </li>
            <li>
              <button onClick={() => handleNavClick('solutions')} className="hover:text-white transition-colors cursor-pointer">
                Ransomware-Resilient DR
              </button>
            </li>
          </ul>
        </div>

        {/* Services Column */}
        <div className="lg:col-span-2 flex flex-col gap-4 text-left">
          <h4 className="font-mono text-xs font-bold text-white uppercase tracking-wider">Services</h4>
          <ul className="flex flex-col gap-2.5 text-xs">
            <li>
              <button onClick={() => handleNavClick('services')} className="hover:text-white transition-colors cursor-pointer">
                Sizing & Sourcing
              </button>
            </li>
            <li>
              <button onClick={() => handleNavClick('services')} className="hover:text-white transition-colors cursor-pointer">
                Hypervisor Provisioning
              </button>
            </li>
            <li>
              <button onClick={() => handleNavClick('services')} className="hover:text-white transition-colors cursor-pointer">
                Core Network Design
              </button>
            </li>
            <li>
              <button onClick={() => handleNavClick('services')} className="hover:text-white transition-colors cursor-pointer">
                Next-Gen Firewalls
              </button>
            </li>
          </ul>
        </div>

        {/* Resources Column */}
        <div className="lg:col-span-2 flex flex-col gap-4 text-left">
          <h4 className="font-mono text-xs font-bold text-white uppercase tracking-wider">Resources</h4>
          <ul className="flex flex-col gap-2.5 text-xs">
            <li>
              <button onClick={() => handleNavClick('about')} className="hover:text-white transition-colors cursor-pointer">
                About Us
              </button>
            </li>
            <li>
              <button onClick={() => handleNavClick('careers')} className="hover:text-white transition-colors cursor-pointer">
                Careers Hub
              </button>
            </li>
            <li>
              <button onClick={() => handleNavClick('blog')} className="hover:text-white transition-colors cursor-pointer">
                Insights Blog
              </button>
            </li>
            <li>
              <button onClick={() => handleNavClick('contact')} className="hover:text-white transition-colors cursor-pointer">
                Contact Office
              </button>
            </li>
          </ul>
        </div>

        {/* Legal Column */}
        <div className="lg:col-span-2 flex flex-col gap-4 text-left">
          <h4 className="font-mono text-xs font-bold text-white uppercase tracking-wider">Legal & Compliance</h4>
          <ul className="flex flex-col gap-2.5 text-xs">
            <li>
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">SLA Guarantees</a>
            </li>
            <li>
              <span className="flex items-center gap-1 text-[10px] text-emerald-400 font-mono">
                <Shield className="w-3 h-3 shrink-0" />
                HIPAA / PCI-DSS compliant
              </span>
            </li>
          </ul>
        </div>

      </div>

      {/* Bottom Sub Footer */}
      <div className="max-w-7xl mx-auto pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-mono text-slate-500">
        <div>
          <p>© 2026 NTPlan Solutions. All Rights Reserved.</p>
        </div>
        <div className="flex items-center gap-6">
          <span className="flex items-center gap-1">
            <Terminal className="w-3.5 h-3.5 text-[#E41E26]" />
            NOC Hyderabad
          </span>
          <span>|</span>
          <a href="mailto:navin@ntplan.com" className="hover:text-white transition-colors">navin@ntplan.com</a>
        </div>
      </div>
    </footer>
  );
}

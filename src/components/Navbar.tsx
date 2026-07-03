import React, { useState } from 'react';
import { Page } from '../types';
import { Menu, X, Phone, Mail, Terminal, Shield } from 'lucide-react';
import NTPlanLogo from './NTPlanLogo';

interface NavbarProps {
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
}

export default function Navbar({ currentPage, setCurrentPage }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems: { label: string; value: Page }[] = [
    { label: 'Home', value: 'home' },
    { label: 'Solutions', value: 'solutions' },
    { label: 'Services', value: 'services' },
    { label: 'Industries', value: 'industries' },
    { label: 'About', value: 'about' },
    { label: 'Careers', value: 'careers' },
    { label: 'Blog', value: 'blog' },
    { label: 'Contact', value: 'contact' },
  ];

  const handleNavClick = (page: Page) => {
    setCurrentPage(page);
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 w-full transition-all duration-300">
      {/* Top Banner Contact Strip - Premium Enterprise Vibe */}
      <div className="hidden md:flex w-full bg-[#111111]/90 border-b border-white/5 py-2 px-6 justify-between items-center text-xs text-slate-400 font-mono">
        <div className="flex items-center gap-6">
          <span className="flex items-center gap-1.5">
            <Shield className="w-3.5 h-3.5 text-[#E41E26]" />
            Enterprise Infrastructure Specialists
          </span>
          <span className="flex items-center gap-1.5 hover:text-white transition-colors">
            <Mail className="w-3.5 h-3.5 text-[#E41E26]" />
            <a href="mailto:navin@ntplan.com">navin@ntplan.com</a>
          </span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-[#E41E26]">HQ: Hyderabad, India</span>
          <span className="text-slate-500">|</span>
          <a href="https://ntplan.com" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">https://ntplan.com</a>
        </div>
      </div>

      {/* Main Glassmorphic Header */}
      <nav className="w-full bg-[#0B0F19]/80 backdrop-blur-md border-b border-white/5 py-4 px-6 md:px-12 flex justify-between items-center">
        {/* Brand Logo with Red Accent */}
        <div 
          onClick={() => handleNavClick('home')} 
          className="flex items-center gap-1.5 cursor-pointer group select-none hover:opacity-95 transition-opacity"
        >
          <NTPlanLogo className="w-11 h-11 group-hover:scale-[1.03] transition-transform" />
        </div>

        {/* Desktop Navigation Links */}
        <ul className="hidden lg:flex items-center gap-1 xl:gap-2">
          {navItems.map((item) => (
            <li key={item.value}>
              <button
                onClick={() => handleNavClick(item.value)}
                className={`relative px-4 py-2 font-sans text-sm font-medium transition-colors duration-200 rounded-md cursor-pointer ${
                  currentPage === item.value
                    ? 'text-[#E41E26] bg-white/5 font-semibold'
                    : 'text-slate-300 hover:text-white hover:bg-white/5'
                }`}
              >
                {item.label}
                {currentPage === item.value && (
                  <span className="absolute bottom-1 left-4 right-4 h-[2px] bg-[#E41E26] rounded-full" />
                )}
              </button>
            </li>
          ))}
        </ul>

        {/* Action Button - Book Consultation */}
        <div className="hidden lg:flex items-center gap-4">
          <button
            onClick={() => handleNavClick('contact')}
            className="px-5 py-2.5 bg-gradient-to-r from-[#E41E26] to-[#af141b] text-white font-sans text-sm font-medium rounded-lg shadow-md hover:glow-red transition-all duration-300 hover:scale-[1.02] cursor-pointer"
          >
            Book Consultation
          </button>
        </div>

        {/* Mobile Menu Toggle Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex lg:hidden text-slate-300 hover:text-white p-2 rounded-md hover:bg-white/5 transition-colors focus:outline-none cursor-pointer"
          aria-label="Toggle navigation menu"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile Drawer (Overlay) */}
      {isOpen && (
        <div className="lg:hidden absolute top-[100%] left-0 w-full bg-[#0B0F19] border-b border-white/10 shadow-2xl z-50 flex flex-col py-6 px-6 animate-fadeIn">
          <ul className="flex flex-col gap-2 mb-6">
            {navItems.map((item) => (
              <li key={item.value}>
                <button
                  onClick={() => handleNavClick(item.value)}
                  className={`w-full text-left px-4 py-3 rounded-lg text-base font-medium transition-colors ${
                    currentPage === item.value
                      ? 'text-[#E41E26] bg-[#E41E26]/10 font-bold'
                      : 'text-slate-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
          <button
            onClick={() => handleNavClick('contact')}
            className="w-full py-3 bg-gradient-to-r from-[#E41E26] to-[#af141b] text-white font-sans text-base font-semibold rounded-lg shadow-md text-center hover:bg-[#ff2730] transition-colors"
          >
            Book Consultation
          </button>
        </div>
      )}
    </header>
  );
}

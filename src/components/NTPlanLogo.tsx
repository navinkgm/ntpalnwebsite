import React, { useState } from 'react';

interface NTPlanLogoProps {
  className?: string;
  iconOnly?: boolean;
  lightBg?: boolean;
  vertical?: boolean;
}

export default function NTPlanLogo({ 
  className = 'w-10 h-10', 
  iconOnly = false, 
  lightBg = false,
  vertical = false
}: NTPlanLogoProps) {
  // Red primary color from brand guidelines
  const redColor = '#E41E26';
  // Contrast color that is black on light bg, and white on dark bg
  const contrastColor = lightBg ? '#111111' : '#FFFFFF';
  
  // Outer server rack outline color
  const rackStroke = lightBg ? '#333333' : '#4A5568';
  const rackFill = lightBg ? '#111111' : '#1F2937';

  const [imgError, setImgError] = useState(false);

  const logoImgOrSvg = !imgError ? (
    <img 
      src="/logo.png" 
      alt="NTPlan Logo" 
      className={`${className} object-contain`}
      referrerPolicy="no-referrer"
      onError={() => setImgError(true)}
    />
  ) : (
    <svg 
      viewBox="0 0 500 450" 
      className={className} 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      aria-label="NTPlan Logo Emblem"
    >
      {/* Background Server Rack (positioned behind N's diagonal) */}
      <rect x="165" y="105" width="75" height="175" rx="6" fill={rackFill} stroke={rackStroke} strokeWidth="3" />
      {/* Server Slot Lines and Status Indicators */}
      <line x1="175" y1="125" x2="230" y2="125" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
      <circle cx="180" cy="137" r="3.5" fill={redColor} />
      <circle cx="192" cy="137" r="3.5" fill="#10B981" />
      
      <line x1="175" y1="150" x2="230" y2="150" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
      <circle cx="180" cy="162" r="3.5" fill="#10B981" />
      
      <line x1="175" y1="175" x2="230" y2="175" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
      <circle cx="180" cy="187" r="3.5" fill="#10B981" />
      <circle cx="192" cy="187" r="3.5" fill="#10B981" />
      
      <line x1="175" y1="200" x2="230" y2="200" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
      <circle cx="180" cy="212" r="3.5" fill={redColor} />
      
      <line x1="175" y1="225" x2="230" y2="225" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
      
      <line x1="175" y1="250" x2="230" y2="250" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />

      {/* Main Bold Red N */}
      {/* Left Column of N */}
      <path d="M118 95 H154 V405 H118 Z" fill={redColor} />
      {/* Diagonal and Right Column of N */}
      <path d="M154 95 L245 405 H277 V192 H245 V330 L154 95 Z" fill={redColor} />

      {/* Black Power Cable wrapped around the bottom of N (now dynamic for dark/light themes) */}
      <path 
        d="M231 405 C175 425, 130 425, 130 365 V240 H110" 
        stroke={contrastColor} 
        strokeWidth="16" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
      />
      {/* Black Power Plug head plugged into N's left leg (now dynamic) */}
      <rect x="103" y="195" width="14" height="42" rx="3" fill={contrastColor} />
      <rect x="107" y="183" width="6" height="12" fill={contrastColor} />
      <circle cx="119" cy="165" r="4.5" fill={redColor} />

      {/* Black P (shares/borders the N right column) (now dynamic) */}
      {/* Stem of P */}
      <path d="M276 192 H312 V405 H276 Z" fill={contrastColor} />
      {/* Loop of P */}
      <path d="M312 192 C370 192, 415 225, 415 282 C415 338, 370 371, 312 371 H292 V337 H312 C348 337, 378 317, 378 282 C378 247, 348 226, 312 226 H276 V192 Z" fill={contrastColor} />

      {/* Red Standby Power Symbol inside P's loop */}
      <circle cx="347" cy="282" r="22" stroke={redColor} strokeWidth="7" fill="none" />
      <line x1="347" y1="260" x2="347" y2="282" stroke={redColor} strokeWidth="7" strokeLinecap="round" />
      
      {/* Horizontal Speed lines on loop */}
      <line x1="243" y1="235" x2="295" y2="235" stroke={redColor} strokeWidth="6" strokeLinecap="round" />
      <line x1="243" y1="255" x2="295" y2="255" stroke={redColor} strokeWidth="6" strokeLinecap="round" />
      <circle cx="305" cy="235" r="4.5" fill={redColor} />
      <circle cx="305" cy="255" r="4.5" fill={redColor} />

      <line x1="243" y1="275" x2="320" y2="275" stroke={redColor} strokeWidth="6" strokeLinecap="round" />
      <line x1="243" y1="295" x2="320" y2="295" stroke={redColor} strokeWidth="6" strokeLinecap="round" />
      <circle cx="330" cy="295" r="4.5" fill={redColor} />
    </svg>
  );

  if (iconOnly) {
    return logoImgOrSvg;
  }

  if (vertical) {
    return (
      <div className="flex flex-col items-center text-center select-none">
        {logoImgOrSvg}
        <div className="flex flex-col items-center mt-4">
          <span className="font-sans font-extrabold text-2xl sm:text-3xl tracking-tight leading-none uppercase">
            <span className="text-[#E41E26]">NT</span><span className={lightBg ? 'text-[#111111]' : 'text-white'}>Plan</span>
          </span>
          <span className="text-[10px] sm:text-xs tracking-wide text-slate-400 font-sans mt-2.5 font-semibold uppercase">
            Enterprise IT Infrastructure Planning & Management
          </span>
        </div>
      </div>
    );
  }

  // Horizontal layout
  return (
    <div className="flex items-center gap-3.5 select-none">
      {logoImgOrSvg}
      <div className="flex flex-col text-left">
        <span className="font-sans font-extrabold text-lg sm:text-xl tracking-tight leading-none uppercase">
          <span className="text-[#E41E26]">NT</span><span className={lightBg ? 'text-[#111111]' : 'text-white'}>Plan</span>
        </span>
        <span className="text-[9px] tracking-normal text-slate-400 font-sans mt-1.5 font-bold uppercase">
          Enterprise IT Infrastructure Planning & Management
        </span>
      </div>
    </div>
  );
}

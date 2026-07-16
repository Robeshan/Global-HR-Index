import React, { useState, useRef, useEffect } from 'react';
import { Badge } from '../../shared/types';
import { X, Download, ShieldCheck, FileCode, Check, Lock } from 'lucide-react';

interface BadgeGeneratorModalProps {
  badge: Badge;
  companyName: string;
  verificationCode: string;
  onClose: () => void;
  isPaid?: boolean;
  onUpgradePrompt?: () => void;
}

export const BadgeGeneratorModal: React.FC<BadgeGeneratorModalProps> = ({
  badge,
  companyName,
  verificationCode,
  onClose,
  isPaid = false,
  onUpgradePrompt,
}) => {
  const [year, setYear] = useState('2026');
  const [customCompany, setCustomCompany] = useState(companyName);
  const [copied, setCopied] = useState(false);
  const svgRef = useRef<SVGSVGElement | null>(null);

  // Set colors and texts based on slug
  let middleTextLine1 = "Listed on";
  let middleTextLine2 = "GlobalHRIndex";
  let ribbonText = "APPROVED LISTING";
  let primaryColor = "#4E41B5"; // blue/purple
  let ribbonBgColor = "#4E41B5";
  let ribbonFoldColor = "#352A93";

  if (badge.slug === 'verified-hr-website' || badge.id === 'badge-verified-web') {
    middleTextLine1 = "Verified";
    middleTextLine2 = "HR Website";
    ribbonText = "VERIFIED DOMAIN";
    primaryColor = "#1B5E20"; // green
    ribbonBgColor = "#1B5E20";
    ribbonFoldColor = "#123F15";
  } else if (badge.slug === 'top-10-category' || badge.id === 'badge-top10-cat') {
    middleTextLine1 = "Top 10";
    middleTextLine2 = "Category Leader";
    ribbonText = "CATEGORY LEADER";
    primaryColor = "#F57C00"; // orange/gold
    ribbonBgColor = "#F57C00";
    ribbonFoldColor = "#B25600";
  } else if (badge.slug === 'best-reviewed' || badge.id === 'badge-best-reviewed') {
    middleTextLine1 = "Best Reviewed";
    middleTextLine2 = "HR Platform";
    ribbonText = "BEST REVIEWED";
    primaryColor = "#3F51B5"; // indigo
    ribbonBgColor = "#3F51B5";
    ribbonFoldColor = "#2C387E";
  } else if (badge.slug === 'rising-star' || badge.id === 'badge-rising-star') {
    middleTextLine1 = "Rising Star";
    middleTextLine2 = "HR Tech";
    ribbonText = "RISING STAR";
    primaryColor = "#0288D1"; // sky blue
    ribbonBgColor = "#0288D1";
    ribbonFoldColor = "#01579B";
  } else if (badge.slug === 'premium-partner' || badge.id === 'badge-premium-partner') {
    middleTextLine1 = "Premium";
    middleTextLine2 = "HR Partner";
    ribbonText = "PREMIUM PARTNER";
    primaryColor = "#D81B60"; // pink/rose
    ribbonBgColor = "#D81B60";
    ribbonFoldColor = "#880E4F";
  } else if (badge.slug === 'featured-vendor' || badge.id === 'badge-featured-co') {
    middleTextLine1 = "Featured";
    middleTextLine2 = "HR Provider";
    ribbonText = "FEATURED VENDOR";
    primaryColor = "#8E24AA"; // purple
    ribbonBgColor = "#8E24AA";
    ribbonFoldColor = "#4A148C";
  }

  const handleDownloadSvg = () => {
    if (!isPaid) {
      if (onUpgradePrompt) onUpgradePrompt();
      return;
    }
    if (!svgRef.current) return;
    const svgString = new XMLSerializer().serializeToString(svgRef.current);
    const svgBlob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
    const blobURL = URL.createObjectURL(svgBlob);
    const downloadLink = document.createElement('a');
    downloadLink.href = blobURL;
    downloadLink.download = `${badge.slug}-${year}.svg`;
    document.body.appendChild(downloadLink);
    downloadLink.click();
    document.body.removeChild(downloadLink);
    URL.revokeObjectURL(blobURL);
  };

  const handleDownloadPng = () => {
    if (!isPaid) {
      if (onUpgradePrompt) onUpgradePrompt();
      return;
    }
    if (!svgRef.current) return;
    const svgString = new XMLSerializer().serializeToString(svgRef.current);
    const svgBlob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
    const blobURL = URL.createObjectURL(svgBlob);
    
    const image = new Image();
    image.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 1000;
      canvas.height = 1000;
      const context = canvas.getContext('2d');
      if (context) {
        // Draw clear background
        context.clearRect(0, 0, 1000, 1000);
        context.drawImage(image, 0, 0, 1000, 1000);
        
        try {
          const pngDataUrl = canvas.toDataURL('image/png');
          const downloadLink = document.createElement('a');
          downloadLink.href = pngDataUrl;
          downloadLink.download = `${badge.slug}-${year}.png`;
          document.body.appendChild(downloadLink);
          downloadLink.click();
          document.body.removeChild(downloadLink);
        } catch (err) {
          console.error("Failed to generate PNG directly, downloading SVG instead.", err);
          handleDownloadSvg();
        }
      }
      URL.revokeObjectURL(blobURL);
    };
    image.src = blobURL;
  };

  const embedCode = `<a href="https://hrindex.global/badges/verify/${verificationCode}" target="_blank" rel="noopener noreferrer">
  <img src="https://hrindex.global/resources/badges/${badge.slug}.png" alt="Global HR Index Verified - ${badge.name}" width="150" height="150" style="border:none;" />
</a>`;

  const copyEmbed = () => {
    if (!isPaid) {
      if (onUpgradePrompt) onUpgradePrompt();
      return;
    }
    navigator.clipboard.writeText(embedCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center z-50 p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-4xl w-full border border-[#E8E5DC] shadow-2xl overflow-hidden flex flex-col md:flex-row animate-fadeIn my-8">
        
        {/* Left Side: Badge Graphic Preview */}
        <div className="md:w-1/2 bg-[#111C24] p-8 flex flex-col items-center justify-center relative min-h-[400px]">
          <div className="absolute top-4 left-4 bg-white/10 px-3 py-1 rounded-full text-[10px] uppercase font-bold text-slate-300 tracking-wider">
            Live Generation Preview
          </div>
          
          <div className="w-full max-w-[320px] aspect-square drop-shadow-xl">
            <svg 
              ref={svgRef}
              xmlns="http://www.w3.org/2000/svg" 
              viewBox="0 0 400 400" 
              className="w-full h-full"
            >
              {/* Shield background & outline */}
              <path d="M 40 40 C 40 40, 200 10, 200 10 C 200 10, 360 40, 360 40 C 360 40, 370 260, 200 380 C 30 260, 40 40, 40 40 Z" fill="#111C24" stroke={primaryColor} strokeWidth="12" strokeLinejoin="round" />
              
              {/* White top background path */}
              <path d="M 46 46 C 46 46, 200 16, 200 16 C 200 16, 354 46, 354 46 L 354 150 C 354 150, 200 190, 200 190 C 200 190, 46 150, 46 150 Z" fill="#FFFFFF" />
              
              {/* Global HR Index Logo Symbol */}
              <path d="M 148 102 C 132 102, 118 116, 118 132 C 118 148, 132 162, 148 162 C 160 162, 168 154, 171 142 L 148 142 L 148 130 L 183 130 C 184 133, 184 136, 184 139 C 184 161, 167 175, 146 175 C 119 175, 101 154, 101 131 C 101 106, 120 85, 148 85 C 163 85, 176 92, 183 102 L 170 113 C 165 107, 157 102, 148 102 Z" fill="#111C24" />
              <rect x="193" y="108" width="12" height="54" rx="3" fill={primaryColor} />
              <circle cx="199" cy="94" r="7" fill={primaryColor} />
              
              {/* Text: Global HR Index */}
              <text x="218" y="117" fontFamily="'Inter', -apple-system, BlinkMacSystemFont, sans-serif" fontWeight="800" fontSize="22" fill="#111C24">Global</text>
              <text x="218" y="143" fontFamily="'Inter', -apple-system, BlinkMacSystemFont, sans-serif" fontWeight="800" fontSize="22" fill={primaryColor}>HR Index</text>
              
              {/* Subtitle: GLOBAL HR DIRECTORY */}
              <line x1="105" y1="195" x2="295" y2="195" stroke="#E2DCCE" strokeWidth="1.5" />
              <text x="200" y="206" fontFamily="'Inter', -apple-system, BlinkMacSystemFont, sans-serif" fontWeight="700" fontSize="8" fill="#968A73" letterSpacing="2.5" textAnchor="middle">GLOBAL HR DIRECTORY</text>
              
              {/* Dots on the sides */}
              <g fill="#5F6D7E" opacity="0.3">
                <circle cx="70" cy="205" r="2.5" /><circle cx="82" cy="205" r="2.5" />
                <circle cx="70" cy="217" r="2.5" /><circle cx="82" cy="217" r="2.5" />
                <circle cx="70" cy="229" r="2.5" /><circle cx="82" cy="229" r="2.5" />
                <circle cx="318" cy="205" r="2.5" /><circle cx="330" cy="205" r="2.5" />
                <circle cx="318" cy="217" r="2.5" /><circle cx="330" cy="217" r="2.5" />
                <circle cx="318" cy="229" r="2.5" /><circle cx="330" cy="229" r="2.5" />
              </g>

              {/* Middle Big Text */}
              <text x="200" y="185" fontFamily="'Inter', -apple-system, BlinkMacSystemFont, sans-serif" fontWeight="800" fontSize="20" fill="#FFFFFF" textAnchor="middle">{middleTextLine1}</text>
              <text x="200" y="215" fontFamily="'Inter', -apple-system, BlinkMacSystemFont, sans-serif" fontWeight="800" fontSize="22" fill="#FFFFFF" text-anchor="middle">{middleTextLine2}</text>
              
              {/* Ribbon banner */}
              <path d="M 20 255 L 380 255 L 370 288 L 30 288 Z" fill={ribbonBgColor} />
              <path d="M 20 255 L 30 288 L 10 273 Z" fill={ribbonFoldColor} />
              <path d="M 380 255 L 370 288 L 390 273 Z" fill={ribbonFoldColor} />
              
              {/* Banner text */}
              <text x="200" y="276" fontFamily="'Inter', -apple-system, BlinkMacSystemFont, sans-serif" fontWeight="800" fontSize="12" fill="#FFFFFF" textAnchor="middle" letterSpacing="3.5">{ribbonText}</text>
              
              {/* Bottom year */}
              <text x="200" y="325" fontFamily="'Inter', -apple-system, BlinkMacSystemFont, sans-serif" fontWeight="800" fontSize="24" fill="#FFFFFF" textAnchor="middle" letterSpacing="5">{year}</text>
              
              {/* Small verification watermark */}
              <text x="200" y="355" fontFamily="'Courier New', Courier, monospace" fontSize="9" fill="#94A3B8" opacity="0.8" textAnchor="middle" letterSpacing="1">ID: {verificationCode}</text>
            </svg>
          </div>
        </div>

        {/* Right Side: Options & Actions */}
        <div className="md:w-1/2 p-8 flex flex-col justify-between space-y-6 bg-white text-left">
          
          {/* Header */}
          <div className="flex justify-between items-start">
            <div>
              <span className="inline-block bg-[#151515] text-white text-[9px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-full mb-2">
                Verified Asset Engine
              </span>
              <h3 className="font-black text-slate-900 text-xl leading-tight font-sans">
                {badge.name}
              </h3>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                Configure your verified security badge parameters. Generated files pull direct authentication references from our directory.
              </p>
            </div>
            <button 
              onClick={onClose}
              className="text-slate-400 hover:text-slate-600 p-1.5 hover:bg-slate-100 rounded-full transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Configuration Form */}
          <div className="space-y-4 font-sans text-xs">
            <div className="space-y-1.5">
              <label className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500">Corporate Target Name</label>
              <input 
                type="text" 
                value={customCompany}
                onChange={(e) => setCustomCompany(e.target.value)}
                disabled
                className="w-full bg-[#FCFAF5] border border-slate-200 text-slate-500 rounded-xl px-3.5 py-2.5 font-semibold focus:outline-none cursor-not-allowed"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500">Verified Year</label>
                <select 
                  value={year}
                  onChange={(e) => setYear(e.target.value)}
                  className="w-full bg-white border border-slate-200 text-slate-800 rounded-xl px-3.5 py-2.5 font-semibold focus:outline-none focus:border-slate-800 cursor-pointer"
                >
                  <option value="2026">2026 Listing</option>
                  <option value="2027">2027 (Advance)</option>
                  <option value="2025">2025 (Historical)</option>
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500">Verification ID</label>
                <input 
                  type="text" 
                  value={verificationCode}
                  disabled
                  className="w-full bg-[#FCFAF5] border border-slate-200 text-slate-500 rounded-xl px-3.5 py-2.5 font-mono font-bold cursor-not-allowed focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Download and Integration Action Area */}
          <div className="space-y-4 border-t border-[#F1EFE9] pt-6">
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={handleDownloadPng}
                className={`${!isPaid ? 'bg-slate-400 hover:bg-slate-500' : 'bg-[#151515] hover:bg-black'} text-white py-3 px-4 rounded-xl font-bold uppercase tracking-wider text-[11px] flex items-center justify-center gap-1.5 transition-colors cursor-pointer shadow-sm font-sans`}
              >
                {!isPaid ? <Lock className="w-4 h-4 text-slate-200" /> : <Download className="w-4 h-4" />}
                <span>Download PNG {!isPaid && "🔒"}</span>
              </button>
              <button
                onClick={handleDownloadSvg}
                className="bg-white border border-slate-300 hover:bg-slate-50 text-slate-800 py-3 px-4 rounded-xl font-bold uppercase tracking-wider text-[11px] flex items-center justify-center gap-1.5 transition-colors cursor-pointer shadow-xs font-sans"
              >
                {!isPaid ? <Lock className="w-4 h-4 text-slate-400" /> : <Download className="w-4 h-4" />}
                <span>Download SVG {!isPaid && "🔒"}</span>
              </button>
            </div>

            {/* Static Embed code info */}
            <div className="bg-[#F7F5EF] border border-[#E8E5DC] rounded-xl p-4.5 space-y-3 relative overflow-hidden">
              {!isPaid && (
                <div className="absolute inset-0 bg-slate-900/85 flex flex-col items-center justify-center text-center p-3 z-10 backdrop-blur-[1px]">
                  <Lock className="w-5 h-5 text-indigo-400 mb-1" />
                  <p className="text-[10px] font-bold text-white uppercase tracking-wider">Embed Widget Locked</p>
                  <p className="text-[9px] text-slate-300 max-w-[220px] leading-tight">Upgrade your subscription to unlock dynamic HTML tracking widgets.</p>
                </div>
              )}
              <div className="flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-wider text-slate-700">
                <FileCode className="w-4 h-4 text-indigo-600" />
                <span>HTML Widget Embed Snippet</span>
              </div>
              <pre className="text-[10px] font-mono text-slate-600 bg-white/70 p-2.5 rounded-lg border border-slate-150 overflow-x-auto max-h-16 leading-tight select-all">
                {embedCode}
              </pre>
              <div className="flex justify-between items-center text-[10px] text-slate-500">
                <span className="flex items-center gap-1 text-emerald-700 font-semibold">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Verified dynamic tracking link</span>
                </span>
                <button 
                  onClick={copyEmbed}
                  className="font-bold uppercase tracking-wider hover:text-indigo-600 transition-colors cursor-pointer text-[9px] bg-white border border-slate-200 py-1 px-2 rounded"
                >
                  {copied ? 'Copied!' : 'Copy Snippet'}
                </button>
              </div>
            </div>
          </div>

        </div>
        
      </div>
    </div>
  );
};

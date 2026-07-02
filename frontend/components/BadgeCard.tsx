import React, { useState } from 'react';
import { Badge } from '../../shared/types';
import { Award, Copy, Check, ShieldCheck, Code, ExternalLink } from 'lucide-react';

interface BadgeCardProps {
  badge: Badge;
  companyName?: string;
  verificationCode?: string;
  showEmbed?: boolean;
}

export const BadgeCard: React.FC<BadgeCardProps> = ({ 
  badge, 
  companyName = "Your Company Name", 
  verificationCode = "VER-DEMO-CODE",
  showEmbed = false 
}) => {
  const [copied, setCopied] = useState(false);

  const embedCode = `<a href="https://hrindex.global/badges/verify/${verificationCode}" target="_blank" rel="noopener noreferrer">
  <img src="https://hrindex.global/assets/badges/${badge.slug}.svg" alt="HR Index Verified Partner Badge - ${badge.name}" width="150" height="150" style="border:none;" />
</a>`;

  const copyEmbed = () => {
    navigator.clipboard.writeText(embedCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={`border border-[#E8E5DC] bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow`}>
      <div className="flex items-center gap-4 mb-4">
        {/* Badge Visual Icon */}
        <div className={`w-14 h-14 rounded-full border flex items-center justify-center ${badge.design_style.bgColor} ${badge.design_style.borderColor} shrink-0`}>
          <Award className={`w-8 h-8 ${badge.design_style.iconColor}`} />
        </div>

        <div>
          <span className="inline-block bg-[#151515] text-white text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full mb-1">
            {badge.type} TIER
          </span>
          <h4 className="font-bold text-[#111111] text-base leading-tight">
            {badge.name}
          </h4>
        </div>
      </div>

      <p className="text-xs text-[#667085] leading-relaxed mb-4">
        {badge.description}
      </p>

      {/* Requirement Info */}
      <div className="bg-[#F7F5EF] rounded-xl p-3 border border-[#E8E5DC] text-xs space-y-1 mb-4">
        <div className="font-semibold text-[#111111] uppercase tracking-wider text-[10px] text-gray-500">Eligibility Criteria:</div>
        <div className="text-gray-700 font-medium">{badge.requirement}</div>
      </div>

      {showEmbed ? (
        <div className="space-y-2 pt-2 border-t border-[#F1EFE9]">
          <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[#667085]">
            <div className="flex items-center gap-1">
              <Code className="w-3.5 h-3.5" />
              <span>HTML Embed Code</span>
            </div>
            <span className="text-gray-400 font-mono text-[9px]">{verificationCode}</span>
          </div>

          <div className="relative">
            <pre className="text-[10px] font-mono text-gray-600 bg-gray-50 rounded-lg p-2.5 overflow-x-auto max-h-20 select-all border border-[#E8E5DC] leading-tight">
              {embedCode}
            </pre>
            <button
              onClick={copyEmbed}
              className="absolute right-1 top-1 bg-white border border-[#E8E5DC] hover:bg-gray-100 p-1.5 rounded-md text-[#111111] transition-colors cursor-pointer"
              title="Copy embed code"
            >
              {copied ? (
                <Check className="w-3.5 h-3.5 text-green-600" />
              ) : (
                <Copy className="w-3.5 h-3.5 text-[#667085]" />
              )}
            </button>
          </div>

          <div className="flex justify-between items-center text-[11px] pt-1 text-[#667085]">
            <span className="flex items-center gap-1 text-[#446633] font-medium">
              <ShieldCheck className="w-3.5 h-3.5 text-[#8BAE7C]" />
              <span>Embed is verified & active</span>
            </span>
          </div>
        </div>
      ) : (
        <div className="flex items-center justify-between text-xs text-[#667085] pt-2 border-t border-[#F1EFE9]">
          <span>Assigned to certified listings</span>
          <div className="flex items-center gap-1 text-xs text-[#151515] font-semibold">
            <span>Verify Status</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </div>
        </div>
      )}
    </div>
  );
};

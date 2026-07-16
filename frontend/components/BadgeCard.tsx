import React, { useState } from 'react';
import { Badge } from '../../shared/types';
import { Award, Copy, Check, ShieldCheck, Code, Lock, Image as ImageIcon, AlertCircle } from 'lucide-react';

interface BadgeCardProps {
  badge: Badge;
  companyName?: string;
  verificationCode?: string;
  isPremium?: boolean;
  isPaid?: boolean;
  isClaimed?: boolean;
  isActiveFree?: boolean;
  onToggleActiveFree?: () => void;
  onGenerate?: () => void;
  onClaim?: () => void;
  onUpgradePrompt?: () => void;
}

export const BadgeCard: React.FC<BadgeCardProps> = ({ 
  badge, 
  companyName = "Your Company Name", 
  verificationCode = "VER-DEMO-CODE",
  isPremium = false,
  isPaid = false,
  isClaimed = false,
  isActiveFree = false,
  onToggleActiveFree,
  onGenerate,
  onClaim,
  onUpgradePrompt
}) => {
  const [copied, setCopied] = useState(false);

  const embedCode = `<a href="https://hrindex.global/badges/verify/${verificationCode}" target="_blank" rel="noopener noreferrer">
  <img src="https://hrindex.global/resources/badges/${badge.slug}.png" alt="HR Index Verified Partner Badge - ${badge.name}" width="150" height="150" style="border:none;" />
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
    <div className={`border rounded-2xl p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between h-full bg-white ${
      isClaimed 
        ? (!isPaid && !isActiveFree ? 'border-dashed border-slate-300 opacity-80' : 'border-[#E8E5DC]') 
        : 'border-slate-200 bg-slate-50/50'
    }`}>
      
      <div>
        {/* Badge Header: Visual Icon and Tag */}
        <div className="flex items-center justify-between gap-4 mb-4">
          <div className="flex items-center gap-3">
            <div className={`w-12 h-12 rounded-full border flex items-center justify-center ${badge.design_style.bgColor} ${badge.design_style.borderColor} shrink-0`}>
              <Award className={`w-6 h-6 ${badge.design_style.iconColor}`} />
            </div>

            <div>
              <span className={`inline-block text-[8px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full mb-0.5 ${
                badge.type === 'Free' ? 'bg-slate-100 text-slate-700' :
                badge.type === 'Earned' ? 'bg-indigo-50 text-indigo-700' :
                'bg-amber-50 text-amber-800'
              }`}>
                {badge.type} TIER
              </span>
              <h4 className="font-extrabold text-[#111111] text-sm leading-tight">
                {badge.name}
              </h4>
            </div>
          </div>

          {/* Active status indicator for Free listings */}
          {isClaimed && !isPaid && onToggleActiveFree && (
            <button
              onClick={onToggleActiveFree}
              className={`text-[9px] font-bold uppercase tracking-wider px-2.5 py-1.5 rounded-lg border cursor-pointer transition-colors ${
                isActiveFree 
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-700' 
                  : 'bg-white border-slate-200 text-slate-500 hover:bg-slate-50'
              }`}
            >
              {isActiveFree ? 'Active (Generating)' : 'Inactive'}
            </button>
          )}

          {isClaimed && isPaid && (
            <span className="bg-indigo-50 border border-indigo-100 text-indigo-700 text-[9px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-lg">
              Unlocked
            </span>
          )}
        </div>

        {/* Badge description */}
        <p className="text-xs text-[#667085] leading-relaxed mb-4">
          {badge.description}
        </p>

        {/* Eligibility Details */}
        <div className="bg-[#F7F5EF] rounded-xl p-3 border border-[#E8E5DC] text-xs space-y-0.5 mb-4">
          <div className="font-extrabold text-slate-500 uppercase tracking-wider text-[9px]">Eligibility Criteria:</div>
          <div className="text-slate-800 font-semibold">{badge.requirement}</div>
        </div>
      </div>

      {/* Footer Actions */}
      <div className="space-y-3 pt-3 border-t border-[#F1EFE9]">
        {isClaimed ? (
          <div className="space-y-3">
            {/* Generate Button */}
            {(!isPaid && isActiveFree) || isPaid ? (
              <button
                onClick={onGenerate}
                className="w-full bg-[#151515] hover:bg-black text-white text-[10px] font-bold uppercase tracking-wider py-2.5 rounded-xl transition-all cursor-pointer shadow-xs flex items-center justify-center gap-1.5 font-sans"
              >
                <ImageIcon className="w-3.5 h-3.5 text-indigo-400" />
                <span>Generate Badge Image</span>
              </button>
            ) : (
              <div className="flex items-center gap-1.5 text-slate-400 bg-slate-100 border border-slate-200 py-2.5 px-3 rounded-xl text-[10px] font-semibold select-none">
                <AlertCircle className="w-3.5 h-3.5" />
                <span>Activate badge to enable image generation</span>
              </div>
            )}

            {/* Embed code section (conditional based on subscription) */}
            {isPaid ? (
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-[10px] font-extrabold uppercase tracking-wider text-slate-500">
                  <div className="flex items-center gap-1">
                    <Code className="w-3.5 h-3.5 text-indigo-600" />
                    <span>HTML Embed Code</span>
                  </div>
                  <span className="text-slate-400 font-mono text-[9px]">{verificationCode}</span>
                </div>

                <div className="relative">
                  <pre className="text-[9px] font-mono text-slate-600 bg-slate-50 rounded-lg p-2.5 overflow-x-auto max-h-14 select-all border border-slate-200 leading-none">
                    {embedCode}
                  </pre>
                  <button
                    onClick={copyEmbed}
                    className="absolute right-1 top-1 bg-white border border-slate-200 hover:bg-slate-50 p-1.5 rounded-md text-[#111111] transition-colors cursor-pointer"
                    title="Copy embed code"
                  >
                    {copied ? (
                      <Check className="w-3 h-3 text-emerald-600" />
                    ) : (
                      <Copy className="w-3 h-3 text-slate-500" />
                    )}
                  </button>
                </div>
              </div>
            ) : (
              <div 
                onClick={onUpgradePrompt}
                className="bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl p-2.5 flex items-center justify-between cursor-pointer group transition-colors"
              >
                <span className="flex items-center gap-1.5 text-slate-500 text-[10px] font-semibold">
                  <Lock className="w-3.5 h-3.5 text-slate-400 group-hover:text-slate-600 transition-colors" />
                  <span>HTML Embed Code locked</span>
                </span>
                <span className="text-indigo-600 font-black uppercase text-[8px] tracking-wider bg-indigo-50 px-2 py-0.5 rounded-full border border-indigo-100">
                  Upgrade
                </span>
              </div>
            )}
          </div>
        ) : (
          <div>
            {/* Unclaimed badge actions */}
            <button
              onClick={isPaid ? onClaim : onUpgradePrompt}
              className="w-full bg-white hover:bg-slate-50 border border-slate-300 text-slate-800 text-[10px] font-extrabold uppercase tracking-wider py-2.5 rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5 font-sans"
            >
              {!isPaid && <Lock className="w-3.5 h-3.5 text-slate-400" />}
              <span>
                {badge.id === 'badge-verified-web' ? 'Request Domain Verification' : 'Claim Trust Badge'}
              </span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

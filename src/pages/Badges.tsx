import React, { useState, useMemo } from 'react';
import { useApp } from '../AppContext';
import { BadgeCard } from '../components/BadgeCard';
import { Award, ShieldCheck, CheckCircle2, Search, Info, HelpCircle } from 'lucide-react';

interface BadgesProps {
  initialCode?: string;
  setView: (view: string) => void;
}

export const Badges: React.FC<BadgesProps> = ({ initialCode, setView }) => {
  const { badges, companyBadges, companies } = useApp();
  const [searchCode, setSearchCode] = useState(initialCode || '');
  const [searched, setSearched] = useState(!!initialCode);

  // Look up verification
  const verificationResult = useMemo(() => {
    if (!searchCode.trim()) return null;
    const code = searchCode.trim().toUpperCase();
    const link = companyBadges.find(cb => cb.verification_code.toUpperCase() === code);
    if (!link) return null;

    const badge = badges.find(b => b.id === link.badge_id);
    const company = companies.find(c => c.id === link.company_id);

    return { link, badge, company };
  }, [companyBadges, badges, companies, searchCode]);

  const handleVerifySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearched(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12 text-left animate-fadeIn">
      
      {/* 1. Header segment */}
      <div className="bg-white border border-[#E8E5DC] rounded-[28px] p-6 md:p-8 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="space-y-2 max-w-2xl text-left">
          <span className="inline-block bg-[#151515] text-[#F7F5EF] text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
            Trust & Transparency
          </span>
          <h1 className="text-3xl font-extrabold text-[#111111] tracking-tight">Verified Trust Badge Program</h1>
          <p className="text-sm text-[#667085] leading-relaxed">
            Our trust badges recognize verified compliance, organic ratings performance, and technical standards. Verify or embed official widgets seamlessly.
          </p>
        </div>

        <Award className="w-16 h-16 text-[#E7C76F] hidden md:block shrink-0 stroke-[1.5]" />
      </div>

      {/* 2. Interactive Verification Portal block */}
      <div className="bg-[#FCFAF5] border-2 border-dashed border-[#C5BFA5] rounded-3xl p-6 md:p-8 space-y-6">
        <div className="text-left space-y-1">
          <h3 className="font-bold text-base text-[#111111] flex items-center gap-1.5 uppercase tracking-wider text-xs">
            <ShieldCheck className="w-5 h-5 text-[#8BAE7C]" />
            <span>Official Badge Validation Portal</span>
          </h3>
          <p className="text-xs text-[#667085]">Paste a badge verification code to confirm active registry status (e.g. try: <strong className="font-mono text-black">VER-CO-1-LISTED</strong> or <strong className="font-mono text-black">VER-CO-3-FEATURED</strong>).</p>
        </div>

        <form onSubmit={handleVerifySubmit} className="max-w-2xl flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-3.5 w-4 h-4 text-gray-400" />
            <input 
              type="text" 
              required
              placeholder="Enter validation code (e.g. VER-CO-1-LISTED)..."
              value={searchCode}
              onChange={(e) => {
                setSearchCode(e.target.value);
                setSearched(false);
              }}
              className="w-full bg-white border border-[#E8E5DC] rounded-xl pl-10 pr-4 py-3 text-xs font-mono font-bold focus:outline-none focus:border-black text-[#111111]"
            />
          </div>
          <button 
            type="submit"
            className="bg-[#151515] hover:bg-black text-white px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-wider shrink-0 cursor-pointer"
          >
            Check Registry
          </button>
        </form>

        {searched && (
          <div className="border-t border-[#E8E5DC] pt-6 animate-fadeIn">
            {verificationResult ? (
              <div className="bg-white border border-[#EBF7E7] rounded-2xl p-6 shadow-sm grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-8 space-y-3">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-[#8BAE7C]" />
                    <span className="text-xs font-bold uppercase tracking-wider text-[#446633]">Verified Active Credential</span>
                  </div>

                  <div className="space-y-1.5 text-left">
                    <h4 className="font-extrabold text-base text-[#111111]">
                      {verificationResult.badge?.name}
                    </h4>
                    <p className="text-xs text-[#667085]">
                      Assigned to: <strong className="text-black font-semibold">{verificationResult.company?.name}</strong> based in {verificationResult.company?.city}, {verificationResult.company?.country}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-[10px] font-mono text-gray-500 pt-2 border-t border-gray-100 max-w-md">
                    <div>
                      <span className="block uppercase tracking-wider">Issued Timestamp</span>
                      <strong className="text-black">{verificationResult.link.issue_date}</strong>
                    </div>
                    <div>
                      <span className="block uppercase tracking-wider">Expiry Timestamp</span>
                      <strong className="text-black">{verificationResult.link.expiry_date}</strong>
                    </div>
                  </div>
                </div>

                <div className="md:col-span-4 flex justify-center border-t md:border-t-0 md:border-l border-[#F1EFE9] pt-4 md:pt-0 md:pl-6">
                  {verificationResult.badge && (
                    <div className={`w-32 h-32 rounded-full border flex flex-col items-center justify-center p-3 text-center ${verificationResult.badge.design_style.bgColor} ${verificationResult.badge.design_style.borderColor}`}>
                      <Award className={`w-12 h-12 ${verificationResult.badge.design_style.iconColor}`} />
                      <span className="text-[9px] font-bold uppercase mt-1 leading-tight tracking-wider text-black">
                        {verificationResult.badge.name}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="bg-white border border-red-200 rounded-2xl p-6 text-center text-red-700 space-y-2">
                <div className="font-bold uppercase text-xs tracking-wider">⚠️ Code Invalid or Expired</div>
                <p className="text-xs text-[#667085] max-w-md mx-auto">
                  We could not find any active credentials registered under code "{searchCode.toUpperCase()}". Please review character sequences and try again.
                </p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* 3. Badges Grid catalogs */}
      <div className="space-y-6">
        <div>
          <h2 className="text-xl font-extrabold text-[#111111] tracking-tight">Active Badge Catalog</h2>
          <p className="text-xs text-[#667085]">Our available trust categories. Listings can earn these dynamically through performance metrics.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {badges.map(badge => (
            <BadgeCard 
              key={badge.id}
              badge={badge}
              showEmbed={false}
            />
          ))}
        </div>
      </div>

      {/* FAQs */}
      <div className="border-t border-[#E8E5DC] pt-8 space-y-4">
        <h3 className="font-extrabold text-xs uppercase tracking-wider text-[#111111]">Badge Program FAQ</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-[#667085] leading-relaxed">
          <div className="space-y-1.5">
            <h5 className="font-bold text-[#111111]">Is there any cost for badges?</h5>
            <p>Our baseline badges ("Listed on HR Index" and "Verified Website") are 100% free. "Leader" and "Best Reviewed" are earned organically. Premium tags require active subscription plans.</p>
          </div>
          <div className="space-y-1.5">
            <h5 className="font-bold text-[#111111]">How do I request a verified domain check?</h5>
            <p>Simply register your company or claim your profile and request verification inside the Vendor Dashboard. Our trust coordinators review operations inside 48 business hours.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

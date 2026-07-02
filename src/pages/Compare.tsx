import React, { useState, useMemo } from 'react';
import { useApp } from '../AppContext';
import { RatingStars } from '../components/RatingStars';
import { ArrowLeft, Check, X, Sparkles, Building, Globe, Scale } from 'lucide-react';

interface CompareProps {
  initialSlugA?: string;
  initialSlugB?: string;
  setView: (view: string) => void;
}

export const Compare: React.FC<CompareProps> = ({ initialSlugA, initialSlugB, setView }) => {
  const { companies, getCompanyAverageRating, getCompanyReviews, getCompanyRankingScore } = useApp();

  const approvedCompanies = useMemo(() => {
    return companies.filter(c => c.status === 'Approved');
  }, [companies]);

  // Compare slots
  const [slotA, setSlotA] = useState<string>(() => {
    if (initialSlugA) {
      const co = approvedCompanies.find(c => c.slug === initialSlugA);
      return co ? co.id : approvedCompanies[0]?.id || '';
    }
    return approvedCompanies[0]?.id || '';
  });

  const [slotB, setSlotB] = useState<string>(() => {
    if (initialSlugB) {
      const co = approvedCompanies.find(c => c.slug === initialSlugB);
      return co ? co.id : approvedCompanies[1]?.id || '';
    }
    return approvedCompanies[1]?.id || '';
  });

  const [slotC, setSlotC] = useState<string>(''); // Optional 3rd comparison slot

  const coA = approvedCompanies.find(c => c.id === slotA);
  const coB = approvedCompanies.find(c => c.id === slotB);
  const coC = approvedCompanies.find(c => c.id === slotC);

  // Strength/Weakness generator based on company size/type
  const getDynamicAnalysis = (coId: string) => {
    const item = companies.find(c => c.id === coId);
    if (!item) return { strengths: [], weaknesses: [] };

    if (item.main_category_id === 'payroll-software' || item.main_category_id === 'hris-software') {
      return {
        strengths: ['Automated statutory calculations', 'Self-service mobile pay-slips', 'Compliance safe logs'],
        weaknesses: ['Integration takes 3-4 days', 'Requires technical onboarding']
      };
    } else if (item.main_category_id === 'recruitment-agencies' || item.main_category_id === 'rpo-companies') {
      return {
        strengths: ['Rapid candidate pipeline', 'Deep local talent mapping', 'Vetted senior screening'],
        weaknesses: ['Premium placement commission rates', 'Requires exclusive retainer option']
      };
    } else if (item.main_category_id === 'eor-providers' || item.main_category_id === 'peo-providers') {
      return {
        strengths: ['Onboard remote specialists in days', 'Unified multi-currency invoicing', 'Full foreign legal coverage'],
        weaknesses: ['Fixed monthly contractor fees', 'Limited direct localized support SLA']
      };
    }

    return {
      strengths: ['High aggregate ratings', 'Proven corporate track record', 'Responsive customer service'],
      weaknesses: ['Pricing requires custom RFP quote', 'Aesthetic could feel standard corporate']
    };
  };

  const analysisA = useMemo(() => getDynamicAnalysis(slotA), [slotA]);
  const analysisB = useMemo(() => getDynamicAnalysis(slotB), [slotB]);
  const analysisC = useMemo(() => getDynamicAnalysis(slotC), [slotC]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8 text-left animate-fadeIn">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E8E5DC] pb-5">
        <div className="space-y-1">
          <button 
            onClick={() => setView('categories')} 
            className="flex items-center gap-1.5 text-xs text-[#667085] hover:text-[#111111] font-semibold mb-2 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Categories</span>
          </button>
          <h1 className="text-3xl font-extrabold text-[#111111] tracking-tight flex items-center gap-2">
            <Scale className="w-7 h-7 text-[#8BAE7C]" />
            <span>Interactive Platform Compare Tool</span>
          </h1>
          <p className="text-xs text-[#667085]">Compare credentials, star ratings, and pricing parameters side-by-side.</p>
        </div>
      </div>

      {/* Select comparison selectors */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 bg-white border border-[#E8E5DC] rounded-[20px] p-6 shadow-sm">
        <div className="space-y-1 text-left">
          <label className="text-[11px] font-bold uppercase tracking-wider text-[#667085]">Slot A (Primary)</label>
          <select 
            value={slotA} 
            onChange={(e) => setSlotA(e.target.value)}
            className="w-full bg-[#F7F5EF] border border-[#E8E5DC] rounded-xl px-3 py-2.5 text-xs font-semibold text-[#111111] focus:outline-none focus:border-black cursor-pointer"
          >
            {approvedCompanies.map(c => (
              <option key={c.id} value={c.id}>{c.name} ({c.city})</option>
            ))}
          </select>
        </div>

        <div className="space-y-1 text-left">
          <label className="text-[11px] font-bold uppercase tracking-wider text-[#667085]">Slot B (Secondary)</label>
          <select 
            value={slotB} 
            onChange={(e) => setSlotB(e.target.value)}
            className="w-full bg-[#F7F5EF] border border-[#E8E5DC] rounded-xl px-3 py-2.5 text-xs font-semibold text-[#111111] focus:outline-none focus:border-black cursor-pointer"
          >
            {approvedCompanies.map(c => (
              <option key={c.id} value={c.id}>{c.name} ({c.city})</option>
            ))}
          </select>
        </div>

        <div className="space-y-1 text-left">
          <label className="text-[11px] font-bold uppercase tracking-wider text-[#667085]">Slot C (Optional Auxiliary)</label>
          <select 
            value={slotC} 
            onChange={(e) => setSlotC(e.target.value)}
            className="w-full bg-[#F7F5EF] border border-[#E8E5DC] rounded-xl px-3 py-2.5 text-xs font-semibold text-[#111111] focus:outline-none focus:border-black cursor-pointer"
          >
            <option value="">-- Select Third Vendor --</option>
            {approvedCompanies.filter(c => c.id !== slotA && c.id !== slotB).map(c => (
              <option key={c.id} value={c.id}>{c.name} ({c.city})</option>
            ))}
          </select>
        </div>
      </div>

      {/* Comparison Grid Table */}
      <div className="bg-white border border-[#E8E5DC] rounded-[20px] overflow-hidden shadow-sm">
        <table className="w-full text-xs text-left border-collapse font-sans">
          <thead>
            <tr className="bg-[#FCFAF5] border-b border-[#E8E5DC] text-[11px] uppercase tracking-wider text-[#667085]">
              <th className="p-4 md:p-6 font-extrabold w-1/4">Parameters</th>
              <th className="p-4 md:p-6 font-extrabold w-1/4 text-[#111111]">{coA ? coA.name : 'Slot A Empty'}</th>
              <th className="p-4 md:p-6 font-extrabold w-1/4 text-[#111111]">{coB ? coB.name : 'Slot B Empty'}</th>
              <th className="p-4 md:p-6 font-extrabold w-1/4 text-[#111111]">{coC ? coC.name : '(Slot C Empty)'}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F1EFE9]">
            {/* 1. Star Rating */}
            <tr>
              <td className="p-4 md:p-6 font-semibold text-gray-500">Aggregate Rating</td>
              <td className="p-4 md:p-6">
                {coA ? <RatingStars rating={getCompanyAverageRating(coA.id)} count={getCompanyReviews(coA.id).filter(r => r.status === 'Approved').length} /> : '-'}
              </td>
              <td className="p-4 md:p-6">
                {coB ? <RatingStars rating={getCompanyAverageRating(coB.id)} count={getCompanyReviews(coB.id).filter(r => r.status === 'Approved').length} /> : '-'}
              </td>
              <td className="p-4 md:p-6">
                {coC ? <RatingStars rating={getCompanyAverageRating(coC.id)} count={getCompanyReviews(coC.id).filter(r => r.status === 'Approved').length} /> : '-'}
              </td>
            </tr>

            {/* 2. HR Index Score */}
            <tr>
              <td className="p-4 md:p-6 font-semibold text-gray-500">Platform Trust Score</td>
              <td className="p-4 md:p-6">
                {coA ? (
                  <div className="flex items-center gap-1.5 font-mono">
                    <span className="font-extrabold text-sm">{getCompanyRankingScore(coA.id)}</span>
                    <span className="text-gray-400">/100</span>
                  </div>
                ) : '-'}
              </td>
              <td className="p-4 md:p-6">
                {coB ? (
                  <div className="flex items-center gap-1.5 font-mono">
                    <span className="font-extrabold text-sm">{getCompanyRankingScore(coB.id)}</span>
                    <span className="text-gray-400">/100</span>
                  </div>
                ) : '-'}
              </td>
              <td className="p-4 md:p-6">
                {coC ? (
                  <div className="flex items-center gap-1.5 font-mono">
                    <span className="font-extrabold text-sm">{getCompanyRankingScore(coC.id)}</span>
                    <span className="text-gray-400">/100</span>
                  </div>
                ) : '-'}
              </td>
            </tr>

            {/* 3. Base Location */}
            <tr>
              <td className="p-4 md:p-6 font-semibold text-gray-500">Operation Suffix Hub</td>
              <td className="p-4 md:p-6">{coA ? `${coA.city}, ${coA.country}` : '-'}</td>
              <td className="p-4 md:p-6">{coB ? `${coB.city}, ${coB.country}` : '-'}</td>
              <td className="p-4 md:p-6">{coC ? `${coC.city}, ${coC.country}` : '-'}</td>
            </tr>

            {/* 4. Sizing */}
            <tr>
              <td className="p-4 md:p-6 font-semibold text-gray-500">Team Sizing bracket</td>
              <td className="p-4 md:p-6">{coA ? `${coA.company_size} employees` : '-'}</td>
              <td className="p-4 md:p-6">{coB ? `${coB.company_size} employees` : '-'}</td>
              <td className="p-4 md:p-6">{coC ? `${coC.company_size} employees` : '-'}</td>
            </tr>

            {/* 5. Founded */}
            <tr>
              <td className="p-4 md:p-6 font-semibold text-gray-500">Founded Year</td>
              <td className="p-4 md:p-6 font-mono">{coA?.founded_year || '-'}</td>
              <td className="p-4 md:p-6 font-mono">{coB?.founded_year || '-'}</td>
              <td className="p-4 md:p-6 font-mono">{coC?.founded_year || '-'}</td>
            </tr>

            {/* 6. Pricing */}
            <tr>
              <td className="p-4 md:p-6 font-semibold text-gray-500">Pricing Structures</td>
              <td className="p-4 md:p-6 font-semibold">{coA?.pricing_model || '-'}</td>
              <td className="p-4 md:p-6 font-semibold">{coB?.pricing_model || '-'}</td>
              <td className="p-4 md:p-6 font-semibold">{coC?.pricing_model || '-'}</td>
            </tr>

            {/* 7. Targets */}
            <tr>
              <td className="p-4 md:p-6 font-semibold text-gray-500">Best For Target</td>
              <td className="p-4 md:p-6">{coA ? coA.target_customers.join(', ') : '-'}</td>
              <td className="p-4 md:p-6">{coB ? coB.target_customers.join(', ') : '-'}</td>
              <td className="p-4 md:p-6">{coC ? coC.target_customers.join(', ') : '-'}</td>
            </tr>

            {/* 8. Strengths */}
            <tr>
              <td className="p-4 md:p-6 font-semibold text-gray-500 text-green-700">Audit Strengths</td>
              <td className="p-4 md:p-6 text-left">
                {coA ? (
                  <ul className="space-y-1.5">
                    {analysisA.strengths.map(s => (
                      <li key={s} className="flex items-start gap-1">
                        <Check className="w-3.5 h-3.5 text-green-600 shrink-0 mt-0.5" />
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                ) : '-'}
              </td>
              <td className="p-4 md:p-6 text-left">
                {coB ? (
                  <ul className="space-y-1.5">
                    {analysisB.strengths.map(s => (
                      <li key={s} className="flex items-start gap-1">
                        <Check className="w-3.5 h-3.5 text-green-600 shrink-0 mt-0.5" />
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                ) : '-'}
              </td>
              <td className="p-4 md:p-6 text-left">
                {coC ? (
                  <ul className="space-y-1.5">
                    {analysisC.strengths.map(s => (
                      <li key={s} className="flex items-start gap-1">
                        <Check className="w-3.5 h-3.5 text-green-600 shrink-0 mt-0.5" />
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                ) : '-'}
              </td>
            </tr>

            {/* 9. Weaknesses */}
            <tr>
              <td className="p-4 md:p-6 font-semibold text-gray-500 text-red-700">Audit Weaknesses</td>
              <td className="p-4 md:p-6 text-left">
                {coA ? (
                  <ul className="space-y-1.5">
                    {analysisA.weaknesses.map(w => (
                      <li key={w} className="flex items-start gap-1 text-gray-600">
                        <X className="w-3.5 h-3.5 text-red-500 shrink-0 mt-0.5" />
                        <span>{w}</span>
                      </li>
                    ))}
                  </ul>
                ) : '-'}
              </td>
              <td className="p-4 md:p-6 text-left">
                {coB ? (
                  <ul className="space-y-1.5">
                    {analysisB.weaknesses.map(w => (
                      <li key={w} className="flex items-start gap-1 text-gray-600">
                        <X className="w-3.5 h-3.5 text-red-500 shrink-0 mt-0.5" />
                        <span>{w}</span>
                      </li>
                    ))}
                  </ul>
                ) : '-'}
              </td>
              <td className="p-4 md:p-6 text-left">
                {coC ? (
                  <ul className="space-y-1.5">
                    {analysisC.weaknesses.map(w => (
                      <li key={w} className="flex items-start gap-1 text-gray-600">
                        <X className="w-3.5 h-3.5 text-red-500 shrink-0 mt-0.5" />
                        <span>{w}</span>
                      </li>
                    ))}
                  </ul>
                ) : '-'}
              </td>
            </tr>

            {/* 10. CTAs */}
            <tr className="bg-[#FCFAF5]">
              <td className="p-4 md:p-6 font-semibold text-gray-500">Actions</td>
              <td className="p-4 md:p-6 text-left">
                {coA ? (
                  <button 
                    onClick={() => setView(`company/${coA.slug}`)}
                    className="bg-[#151515] text-[#F7F5EF] px-4 py-2 rounded-xl hover:bg-black font-semibold uppercase text-[10px]"
                  >
                    View coA Profile
                  </button>
                ) : '-'}
              </td>
              <td className="p-4 md:p-6 text-left">
                {coB ? (
                  <button 
                    onClick={() => setView(`company/${coB.slug}`)}
                    className="bg-[#151515] text-[#F7F5EF] px-4 py-2 rounded-xl hover:bg-black font-semibold uppercase text-[10px]"
                  >
                    View coB Profile
                  </button>
                ) : '-'}
              </td>
              <td className="p-4 md:p-6 text-left">
                {coC ? (
                  <button 
                    onClick={() => setView(`company/${coC.slug}`)}
                    className="bg-[#151515] text-[#F7F5EF] px-4 py-2 rounded-xl hover:bg-black font-semibold uppercase text-[10px]"
                  >
                    View coC Profile
                  </button>
                ) : '-'}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

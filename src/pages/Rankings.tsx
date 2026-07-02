import React, { useState, useMemo } from 'react';
import { useApp } from '../AppContext';
import { RatingStars } from '../components/RatingStars';
import { Star, ShieldAlert, Award, ArrowRight, ArrowLeft, Info, HelpCircle } from 'lucide-react';

interface RankingsProps {
  initialSlug?: string;
  setView: (view: string) => void;
}

export const Rankings: React.FC<RankingsProps> = ({ initialSlug, setView }) => {
  const { 
    rankings, rankingEntries, companies, categories, 
    getCompanyAverageRating, getCompanyReviews, getCompanyRankingScore 
  } = useApp();

  const [selectedRankingSlug, setSelectedRankingSlug] = useState<string | undefined>(initialSlug);

  const activeRanking = useMemo(() => {
    if (!selectedRankingSlug) return null;
    return rankings.find(r => r.slug === selectedRankingSlug);
  }, [rankings, selectedRankingSlug]);

  const activeCategory = useMemo(() => {
    if (!activeRanking) return null;
    return categories.find(cat => cat.id === activeRanking.category_id);
  }, [categories, activeRanking]);

  // Settle matched entries
  const matchedEntries = useMemo(() => {
    if (!activeRanking) return [];

    const entries = rankingEntries.filter(re => re.ranking_id === activeRanking.id);
    // Sort organic vs sponsored correctly: Sort by rank position
    return entries.sort((a, b) => a.rank_position - b.rank_position);
  }, [rankingEntries, activeRanking]);

  if (activeRanking) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8 text-left animate-fadeIn">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E8E5DC] pb-4">
          <div className="space-y-1">
            <button 
              onClick={() => setSelectedRankingSlug(undefined)} 
              className="flex items-center gap-1.5 text-xs text-[#667085] hover:text-[#111111] font-semibold mb-2 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Rankings List</span>
            </button>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#111111] tracking-tight flex items-center gap-2">
              <Star className="w-6 h-6 text-[#E7C76F] fill-[#E7C76F]" />
              <span>{activeRanking.title}</span>
            </h1>
            <p className="text-xs text-[#667085]">Official Dynamic trust hierarchy for {activeRanking.year}.</p>
          </div>
        </div>

        {/* Methodology card */}
        <div className="bg-[#FCFAF5] border border-[#E8E5DC] rounded-2xl p-6 space-y-3">
          <h4 className="font-bold text-xs uppercase tracking-wider text-[#8A6D29] flex items-center gap-1">
            <Info className="w-4 h-4 text-[#E7C76F]" />
            <span>Ranking Methodology</span>
          </h4>
          <p className="text-xs text-[#667085] leading-relaxed">
            {activeRanking.methodology} Organic scoring recalculates live. Sponsored or paid partner slots are visually distinguished using yellow border markings.
          </p>
        </div>

        {/* Ranked rosters list */}
        <div className="bg-white border border-[#E8E5DC] rounded-[20px] overflow-hidden shadow-sm">
          <table className="w-full text-xs text-left border-collapse font-sans">
            <thead>
              <tr className="bg-[#F7F5EF] border-b border-[#E8E5DC] text-[10px] uppercase tracking-wider text-[#667085]">
                <th className="p-4 font-extrabold w-16 text-center">Rank</th>
                <th className="p-4 font-extrabold">Company Provider</th>
                <th className="p-4 font-extrabold">Aggregate Rating</th>
                <th className="p-4 font-extrabold text-center">Dynamic Trust Score</th>
                <th className="p-4 font-extrabold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F1EFE9]">
              {matchedEntries.map(entry => {
                const co = companies.find(c => c.id === entry.company_id);
                if (!co) return null;

                const liveAvgRating = getCompanyAverageRating(co.id);
                const liveScore = getCompanyRankingScore(co.id);
                const approvedReviewCount = getCompanyReviews(co.id).filter(r => r.status === 'Approved').length;

                return (
                  <tr 
                    key={entry.id} 
                    className={`hover:bg-[#FCFAF5] transition-colors ${
                      entry.is_sponsored ? 'bg-[#FFFDF6] border-l-4 border-l-[#E7C76F]' : ''
                    }`}
                  >
                    <td className="p-4 text-center font-mono font-bold text-sm text-[#111111]">
                      {entry.is_sponsored ? (
                        <span className="text-xs text-[#8A6D29] uppercase tracking-wider font-extrabold">SPONS</span>
                      ) : (
                        `#0${entry.rank_position}`
                      )}
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-lg bg-[#151515] text-white flex items-center justify-center font-bold text-xs">
                          {co.logo_url}
                        </div>
                        <div className="text-left">
                          <span className="font-bold text-sm text-[#111111] hover:text-blue-600 cursor-pointer block leading-tight" onClick={() => setView(`company/${co.slug}`)}>
                            {co.name}
                          </span>
                          <span className="text-[10px] text-gray-500">{co.city}, {co.country}</span>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <RatingStars rating={liveAvgRating} count={approvedReviewCount} size="sm" />
                    </td>
                    <td className="p-4 text-center font-mono font-bold text-[#111111]">
                      <span className="text-sm">{liveScore}</span>
                      <span className="text-[10px] text-gray-400">/100</span>
                    </td>
                    <td className="p-4 text-right">
                      <button 
                        onClick={() => setView(`company/${co.slug}`)}
                        className="bg-[#151515] text-white hover:bg-black font-semibold uppercase text-[10px] py-1.5 px-3 rounded-lg"
                      >
                        View Profile
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* CTA */}
        <div className="bg-[#151515] text-white rounded-3xl p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1.5">
            <h4 className="font-bold text-lg">Are you operating a verified HR service?</h4>
            <p className="text-xs text-gray-400">Register with HR Index. Scale your client review logs and climb our annual organic rankings.</p>
          </div>
          <button 
            onClick={() => setView('add-company')}
            className="bg-white text-black font-bold px-6 py-3 rounded-xl text-xs uppercase tracking-wider shrink-0"
          >
            Submit Listing
          </button>
        </div>
      </div>
    );
  }

  // Rankings List view (when no detail ranking is selected)
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10 text-left animate-fadeIn">
      <div>
        <h1 className="text-3xl font-extrabold text-[#111111] tracking-tight">Dynamic HR Authority Rankings</h1>
        <p className="text-sm text-[#667085] mt-1.5 max-w-2xl leading-relaxed">
          The industry trust score rankings represent transparent, algorithmic, and audited hierarchies of human resources service and technology providers.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {rankings.map(rank => {
          const categoryObj = categories.find(c => c.id === rank.category_id);
          const entriesCount = rankingEntries.filter(re => re.ranking_id === rank.id).length;

          return (
            <div 
              key={rank.id}
              onClick={() => setSelectedRankingSlug(rank.slug)}
              className="bg-white border border-[#E8E5DC] rounded-2xl p-6 hover:shadow-md hover:border-[#151515] transition-all cursor-pointer group flex flex-col justify-between h-48"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="inline-block bg-[#FFF9E6] text-[#8A6D29] text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border border-[#FFEBB3]">
                    {rank.year} Edition
                  </span>
                  <span className="text-gray-400 font-mono text-[10px] font-bold">
                    {entriesCount} Ranked
                  </span>
                </div>
                <h3 className="font-bold text-[#111111] text-base group-hover:text-blue-600 transition-colors">
                  {rank.title}
                </h3>
                <p className="text-xs text-[#667085] line-clamp-2 leading-relaxed">
                  {rank.description}
                </p>
              </div>

              <div className="text-xs font-semibold text-[#151515] pt-2 flex items-center gap-1 group-hover:gap-1.5 transition-all">
                <span>Browse score breakout</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

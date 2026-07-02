import React from 'react';
import { Company, Category } from '../../shared/types';
import { useApp } from '../AppContext';
import { RatingStars } from './RatingStars';
import { CheckCircle, Award, ArrowUpRight, HelpCircle, MapPin, Building, Calendar, CircleDollarSign, Bookmark } from 'lucide-react';

interface CompanyCardProps {
  company: Company;
  onClick: () => void;
  onCompareToggle?: (id: string) => void;
  isComparing?: boolean;
}

export const CompanyCard: React.FC<CompanyCardProps> = ({ 
  company, 
  onClick, 
  onCompareToggle, 
  isComparing = false 
}) => {
  const { 
    categories, 
    getCompanyAverageRating, 
    getCompanyReviews, 
    getCompanyBadgesList, 
    getCompanyRankingScore,
    bookmarkedCompanyIds,
    toggleBookmarkCompany
  } = useApp();

  const mainCategory = categories.find(cat => cat.id === company.main_category_id);
  const avgRating = getCompanyAverageRating(company.id);
  const reviewsCount = getCompanyReviews(company.id).filter(r => r.status === 'Approved').length;
  const companyBadges = getCompanyBadgesList(company.id);
  const score = getCompanyRankingScore(company.id);

  const isBookmarked = bookmarkedCompanyIds.includes(company.id);

  return (
    <div 
      className={`relative group bg-white border border-[#E8E5DC] rounded-[20px] p-6 transition-all duration-300 hover:shadow-[0_20px_60px_rgba(17,17,17,0.06)] hover:border-[#151515] ${
        company.is_featured ? 'ring-1 ring-[#E7C76F] bg-gradient-to-br from-white to-[#FCF9F2]' : ''
      }`}
    >
      {/* Featured ribbon / badge */}
      {company.is_featured && (
        <span className="absolute top-4 right-4 bg-[#FFEBB3] text-[#8A6D29] text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border border-[#E7C76F]">
          Featured placement
        </span>
      )}

      <div className="flex flex-col lg:flex-row gap-6 items-start lg:items-center">
        {/* Logo block */}
        <div 
          onClick={onClick}
          className="w-16 h-16 rounded-[14px] bg-[#151515] text-[#F7F5EF] flex items-center justify-center font-bold text-xl tracking-tight shrink-0 shadow-sm group-hover:scale-105 transition-transform cursor-pointer"
        >
          {company.logo_url}
        </div>

        {/* Content detail */}
        <div className="flex-1 min-w-0 space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <h3 
              onClick={onClick}
              className="text-lg font-bold text-[#111111] leading-tight hover:text-blue-600 transition-colors cursor-pointer"
            >
              {company.name}
            </h3>

            {company.is_verified && (
              <span className="inline-flex items-center gap-1 bg-[#EBF7E7] text-[#446633] text-[11px] font-medium px-2 py-0.5 rounded-full border border-[#D4EAD0]">
                <CheckCircle className="w-3 h-3 text-[#8BAE7C]" />
                <span>Verified</span>
              </span>
            )}

            {/* Main Category */}
            {mainCategory && (
              <span className="bg-[#DDEBFF] text-[#1D4ED8] text-[11px] font-medium px-2 py-0.5 rounded-full">
                {mainCategory.name}
              </span>
            )}
          </div>

          <p className="text-sm text-[#667085] line-clamp-2 max-w-2xl leading-relaxed">
            {company.description}
          </p>

          {/* Metadata strips */}
          <div className="flex flex-wrap items-center gap-y-1.5 gap-x-4 text-xs text-[#667085] pt-1">
            <div className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5" />
              <span>{company.city}, {company.country}</span>
            </div>
            <div className="flex items-center gap-1">
              <Building className="w-3.5 h-3.5" />
              <span>{company.company_size} employees</span>
            </div>
            <div className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              <span>Founded {company.founded_year}</span>
            </div>
            <div className="flex items-center gap-1">
              <CircleDollarSign className="w-3.5 h-3.5" />
              <span>{company.pricing_model}</span>
            </div>
          </div>
        </div>

        {/* Score & Rating details */}
        <div className="flex lg:flex-col items-start lg:items-end justify-between w-full lg:w-auto shrink-0 pt-4 lg:pt-0 border-t lg:border-t-0 border-[#E8E5DC] gap-4">
          {/* Trust rating metrics */}
          <div className="space-y-1 text-left lg:text-right">
            <RatingStars rating={avgRating} count={reviewsCount} />
            <div className="text-[11px] text-[#667085]">Verified Client Reviews</div>
          </div>

          {/* Dynamic Platform Score */}
          <div className="flex items-center gap-2">
            <div className="text-right hidden sm:block">
              <div className="text-xs font-bold text-[#111111] font-mono">HR INDEX SCORE</div>
              <div className="text-[10px] text-[#667085] uppercase">Transparent 100-pt algorithm</div>
            </div>
            <div className="w-12 h-12 bg-[#F7F5EF] border border-[#E8E5DC] rounded-xl flex flex-col items-center justify-center text-[#111111]">
              <span className="text-sm font-extrabold font-mono leading-none">{score}</span>
              <span className="text-[9px] text-[#667085] font-mono leading-none mt-0.5">/100</span>
            </div>
          </div>
        </div>
      </div>

      {/* Earned badges row */}
      {companyBadges.length > 0 && (
        <div className="mt-4 pt-3 border-t border-[#F1EFE9] flex flex-wrap items-center gap-2.5">
          <span className="text-[11px] font-medium uppercase tracking-wider text-[#667085] flex items-center gap-1">
            <Award className="w-3.5 h-3.5" />
            <span>Earned Badges:</span>
          </span>
          <div className="flex flex-wrap gap-1.5">
            {companyBadges.slice(0, 4).map((badge) => (
              <span 
                key={badge.id}
                className={`inline-flex items-center gap-1 text-[11px] font-medium px-2.5 py-0.5 rounded-full border ${badge.design_style.bgColor} ${badge.design_style.textColor} ${badge.design_style.borderColor}`}
              >
                <span>{badge.name}</span>
              </span>
            ))}
            {companyBadges.length > 4 && (
              <span className="text-xs text-[#667085] font-semibold font-mono">+{companyBadges.length - 4} more</span>
            )}
          </div>
        </div>
      )}

      {/* Action Footer row inside card */}
      <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
        <div className="flex items-center gap-4">
          {onCompareToggle ? (
            <label className="inline-flex items-center gap-2.5 text-xs text-slate-500 font-semibold cursor-pointer hover:text-indigo-600 select-none transition-colors group/cb">
              <input 
                type="checkbox"
                checked={isComparing}
                onChange={() => onCompareToggle(company.id)}
                className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500/30 w-4 h-4 cursor-pointer transition-all hover:border-indigo-400 focus:border-indigo-500"
              />
              <span>Add to Compare</span>
            </label>
          ) : null}

          <button
            onClick={(e) => {
              e.stopPropagation();
              toggleBookmarkCompany(company.id);
            }}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-amber-500 transition-colors cursor-pointer select-none"
            title={isBookmarked ? "Remove from Saved" : "Save to Favorites"}
          >
            <Bookmark className={`w-3.5 h-3.5 transition-colors ${isBookmarked ? 'fill-current text-amber-500' : 'text-slate-400'}`} />
            <span>{isBookmarked ? 'Saved' : 'Save'}</span>
          </button>
        </div>

        <button 
          onClick={onClick}
          className="inline-flex items-center gap-1 text-xs font-semibold text-[#151515] hover:gap-1.5 transition-all cursor-pointer"
        >
          <span>View profile detail</span>
          <ArrowUpRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

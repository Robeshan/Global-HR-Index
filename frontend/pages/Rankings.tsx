import React, { useState, useMemo } from 'react';
import { useApp } from '../AppContext';
import { RatingStars } from '../components/RatingStars';
import { calculateCompanyScore, getRankedCompanies } from '../../shared/ranking/rankingRules';
import { CENTRAL_CATEGORIES } from '../../shared/constants/categories';
import { CENTRAL_COUNTRIES, CENTRAL_REGIONS } from '../../shared/constants/countries';
import { 
  Award, ShieldAlert, Star, Info, HelpCircle, ArrowRight, ArrowLeft, 
  MapPin, CheckCircle, ExternalLink, Sliders, ChevronDown, Check, Play, HelpCircle as HelpIcon
} from 'lucide-react';

interface RankingsProps {
  initialSlug?: string;
  setView: (view: string) => void;
}

export const Rankings: React.FC<RankingsProps> = ({ initialSlug, setView }) => {
  const { companies, reviews, rankingConfig, companyBadges, subscriptions } = useApp();

  // Navigation / Filters State
  const [scope, setScope] = useState<'global' | 'country' | 'region' | 'annual'>('global');
  const [selectedCategorySlug, setSelectedCategorySlug] = useState<string>('recruitment-agencies');
  const [selectedCountrySlug, setSelectedCountrySlug] = useState<string>('united-states');
  const [selectedRegionSlug, setSelectedRegionSlug] = useState<string>('north-america');
  const [selectedYear, setSelectedYear] = useState<number>(2026);
  const [selectedAnnualType, setSelectedAnnualType] = useState<'all' | 'software' | 'best-reviewed' | 'rising-tech'>('all');

  // Track active company for "Transparency Details Modal" or inline expand
  const [expandedCompanyId, setExpandedCompanyId] = useState<string | null>(null);

  // Derive dynamic title based on filters
  const rankingTitle = useMemo(() => {
    const categoryName = CENTRAL_CATEGORIES.find(c => c.slug === selectedCategorySlug)?.name || 'HR Companies';
    if (scope === 'global') {
      return `Top ${categoryName} Globally`;
    } else if (scope === 'country') {
      const countryName = CENTRAL_COUNTRIES.find(c => c.slug === selectedCountrySlug)?.name || 'United States';
      return `Top ${categoryName} in ${countryName}`;
    } else if (scope === 'region') {
      const regionName = CENTRAL_REGIONS.find(r => r.slug === selectedRegionSlug)?.name || 'North America';
      return `Top ${categoryName} in ${regionName}`;
    } else {
      if (selectedAnnualType === 'software') return `Best HR Software ${selectedYear}`;
      if (selectedAnnualType === 'best-reviewed') return `Best Reviewed HR Companies ${selectedYear}`;
      if (selectedAnnualType === 'rising-tech') return `Rising HR Tech Companies ${selectedYear}`;
      return `Top HR Companies ${selectedYear}`;
    }
  }, [scope, selectedCategorySlug, selectedCountrySlug, selectedRegionSlug, selectedYear, selectedAnnualType]);

  // Compute rankings dynamically using shared ranking service rules
  const rankingResults = useMemo(() => {
    // Basic structural arguments
    let catFilter = selectedCategorySlug;
    let countryFilter = scope === 'country' ? selectedCountrySlug : undefined;
    let regionFilter = scope === 'region' ? selectedRegionSlug : undefined;

    if (scope === 'annual') {
      // Annual uses custom category classifications
      catFilter = ''; // Evaluated over larger list or specific filter
    }

    let { sponsored, organic } = getRankedCompanies(companies, reviews, {
      categorySlug: catFilter ? catFilter : undefined,
      countrySlug: countryFilter,
      region: regionFilter,
    }, rankingConfig, companyBadges, subscriptions);

    // Special annual list filters
    if (scope === 'annual') {
      if (selectedAnnualType === 'software') {
        // filter software categories
        const softwareCats = ['hris-software', 'payroll-software', 'ats-software', 'performance-software'];
        sponsored = sponsored.filter(r => softwareCats.includes(r.company.main_category_id));
        organic = organic.filter(r => softwareCats.includes(r.company.main_category_id));
      } else if (selectedAnnualType === 'best-reviewed') {
        sponsored = sponsored.filter(r => r.score >= 85);
        organic = organic.filter(r => r.score >= 85);
      } else if (selectedAnnualType === 'rising-tech') {
        const techCats = ['hris-software', 'payroll-software', 'ats-software'];
        sponsored = sponsored.filter(r => techCats.includes(r.company.main_category_id) && r.company.founded_year >= 2018);
        organic = organic.filter(r => techCats.includes(r.company.main_category_id) && r.company.founded_year >= 2018);
      }
    }

    return { sponsored, organic };
  }, [companies, reviews, scope, selectedCategorySlug, selectedCountrySlug, selectedRegionSlug, selectedAnnualType, selectedYear, rankingConfig, companyBadges, subscriptions]);

  const totalEligible = rankingResults.sponsored.length + rankingResults.organic.length;

  // Static FAQ for Ranking pages
  const faqItems = [
    {
      q: "How does the Global HR Index score companies?",
      a: "Our ranking algorithm scores companies out of 100 based on verified details (15pts), review volume and sentiment (25pts), completeness of public profiles (15pts), category relevance (10pts), website experience (10pts), case studies (10pts), user engagement metrics (10pts), and profile freshness (5pts)."
    },
    {
      q: "Do premium or paid users automatically rank #1?",
      a: "No. Paid/Sponsored entries are separated visually and labeled clearly as 'Featured' or 'Sponsored'. The 'Organic Ranking' is strictly mathematical based on the 100-point algorithm."
    },
    {
      q: "How are ranking ties and subscription priorities resolved?",
      a: "Organic directory listings are prioritized by subscription tiers (Premium/Future Featured, then Starter, then Free). Within each tier, companies are sorted by their organic index score. If multiple companies hold identical index scores, ties are strictly resolved in alphabetical order (A to Z) by company name."
    },
    {
      q: "How can my company claim or submit a profile?",
      a: "Click the 'Add Your Company' button below, fill out your business profile, and select your primary categories. Profiles are approved by our moderators within 24 hours."
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 text-left animate-fadeIn">
      {/* Title block */}
      <div className="mb-8">
        <span className="text-xs font-bold text-blue-600 uppercase tracking-widest block mb-1">Algorithmic HR Rankings</span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#111111] tracking-tight mb-2">
          {rankingTitle}
        </h1>
        <p className="text-sm text-gray-500 max-w-3xl">
          Compare validated human resources providers, software platforms, and staffing consulting firms compiled based on peer feedback, service quality, and transparency metrics.
        </p>
      </div>

      {/* Control Tabs & Filters Sidebar/Row hybrid */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Left column filters */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-[#FAF9F5] border border-[#E8E5DC] rounded-2xl p-5 space-y-5">
            <h3 className="font-bold text-xs uppercase tracking-wider text-gray-400 flex items-center gap-1.5 pb-2 border-b border-[#E8E5DC]">
              <Sliders className="w-4.5 h-4.5 text-gray-400" />
              <span>Rankings Filter</span>
            </h3>

            {/* Scope Selection */}
            <div className="space-y-1.5">
              <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-500">Scope</label>
              <div className="grid grid-cols-2 gap-1 bg-white p-1 rounded-lg border border-[#E8E5DC]">
                {(['global', 'country', 'region', 'annual'] as const).map(s => (
                  <button
                    key={s}
                    onClick={() => {
                      setScope(s);
                      setExpandedCompanyId(null);
                    }}
                    className={`text-[11px] font-bold py-1.5 px-2 rounded-md capitalize transition-all ${
                      scope === s 
                        ? 'bg-[#151515] text-white' 
                        : 'text-gray-600 hover:text-black hover:bg-gray-100'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Category Filter (hidden for annual scope as it uses custom subgroups) */}
            {scope !== 'annual' && (
              <div className="space-y-1.5">
                <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-500">Category Focus</label>
                <select
                  value={selectedCategorySlug}
                  onChange={(e) => setSelectedCategorySlug(e.target.value)}
                  className="w-full text-xs bg-white border border-[#E8E5DC] rounded-lg p-2 font-medium focus:outline-none focus:border-black"
                >
                  {CENTRAL_CATEGORIES.map(cat => (
                    <option key={cat.slug} value={cat.slug}>{cat.name}</option>
                  ))}
                </select>
              </div>
            )}

            {/* Specific Scope Subfilters */}
            {scope === 'country' && (
              <div className="space-y-1.5">
                <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-500">Select Country</label>
                <select
                  value={selectedCountrySlug}
                  onChange={(e) => setSelectedCountrySlug(e.target.value)}
                  className="w-full text-xs bg-white border border-[#E8E5DC] rounded-lg p-2 font-medium focus:outline-none focus:border-black"
                >
                  {CENTRAL_COUNTRIES.map(c => (
                    <option key={c.slug} value={c.slug}>{c.name}</option>
                  ))}
                </select>
              </div>
            )}

            {scope === 'region' && (
              <div className="space-y-1.5">
                <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-500">Select Region</label>
                <select
                  value={selectedRegionSlug}
                  onChange={(e) => setSelectedRegionSlug(e.target.value)}
                  className="w-full text-xs bg-white border border-[#E8E5DC] rounded-lg p-2 font-medium focus:outline-none focus:border-black"
                >
                  {CENTRAL_REGIONS.map(r => (
                    <option key={r.slug} value={r.slug}>{r.name}</option>
                  ))}
                </select>
              </div>
            )}

            {scope === 'annual' && (
              <>
                <div className="space-y-1.5">
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-500">Annual Category</label>
                  <select
                    value={selectedAnnualType}
                    onChange={(e) => setSelectedAnnualType(e.target.value as any)}
                    className="w-full text-xs bg-white border border-[#E8E5DC] rounded-lg p-2 font-medium focus:outline-none focus:border-black"
                  >
                    <option value="all">All HR Companies</option>
                    <option value="software">Top HR Software</option>
                    <option value="best-reviewed">Best Reviewed HR</option>
                    <option value="rising-tech">Rising HR Tech</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-500">Year</label>
                  <select
                    value={selectedYear}
                    onChange={(e) => setSelectedYear(parseInt(e.target.value))}
                    className="w-full text-xs bg-white border border-[#E8E5DC] rounded-lg p-2 font-medium focus:outline-none focus:border-black"
                  >
                    <option value={2026}>2026 Edition</option>
                    <option value={2025}>2025 Edition</option>
                  </select>
                </div>
              </>
            )}

            <div className="text-[11px] text-gray-400 bg-white border border-dashed border-[#E8E5DC] p-3 rounded-xl">
              <span className="font-bold text-gray-600 block">Scope Eligibility:</span>
              <span>Showing eligible firms matching category, country, and licensing guidelines.</span>
            </div>
          </div>

          {/* Transparent Score guidelines */}
          <div className="bg-[#FAF9F5] border border-[#E8E5DC] rounded-2xl p-5 space-y-3 text-xs text-gray-600">
            <h4 className="font-bold text-xs text-black uppercase tracking-wider flex items-center gap-1">
              <Info className="w-4 h-4 text-blue-600" />
              <span>Score Transparency</span>
            </h4>
            <p className="text-[11px]">Rank score (max 100) measures:</p>
            <ul className="space-y-1 text-[11px] list-disc pl-4 font-medium text-gray-500">
              <li>Verified details (15 points)</li>
              <li>Reviews & ratings (25 points)</li>
              <li>Profile completeness (15 points)</li>
              <li>Category relevance (10 points)</li>
              <li>Website & code quality (10 points)</li>
              <li>Case studies & proof (10 points)</li>
              <li>Engagement metrics (10 points)</li>
              <li>Recent freshness (5 points)</li>
            </ul>
            <div className="border-t border-[#E8E5DC] pt-2.5 mt-2 space-y-1 text-[10px] text-gray-500">
              <span className="font-extrabold text-black uppercase tracking-wider block mb-1">Tie-Breaker & Paid Order Rules:</span>
              <p>• Directory positions prioritize company active subscription tier order (Premium & Featured first, then Starter, then Free).</p>
              <p>• Free users and non-subscribers are ranked in normal score order.</p>
              <p>• If companies have identical index scores within their tier, they are ranked alphabetically (A to Z) by name.</p>
            </div>
          </div>
        </div>

        {/* Right column list */}
        <div className="lg:col-span-3 space-y-6">
          {/* Metadata Bar */}
          <div className="bg-white border border-[#E8E5DC] rounded-xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-medium text-gray-500">
            <div className="flex items-center gap-2">
              <span className="bg-[#EBF7E7] text-[#446633] px-2 py-0.5 rounded-full text-[10px] font-bold">
                {totalEligible} Providers Found
              </span>
              <span>matching correct category scope requirements.</span>
            </div>
            <button 
              onClick={() => setView('add-company')}
              className="text-blue-600 hover:underline font-bold text-xs flex items-center gap-1 shrink-0"
            >
              <span>Submit Your Company</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Sponsored/Featured Placements section */}
          {rankingResults.sponsored.length > 0 && (
            <div className="space-y-3 text-left">
              <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#8A6D29]">
                <Award className="w-4 h-4 text-[#E7C76F] fill-[#E7C76F]" />
                <span>Featured & Sponsored Providers</span>
                <span className="text-gray-400 font-normal normal-case italic ml-1">Sponsored placements do not alter organic ranking position calculations</span>
              </div>

              <div className="space-y-4">
                {rankingResults.sponsored.map((result) => {
                  const co = result.company;
                  const isExpanded = expandedCompanyId === co.id;
                  const approvedCount = reviews.filter(r => r.company_id === co.id && (r.status === 'Approved' || r.verification_status === 'Published')).length;
                  const avgRating = approvedCount > 0 
                    ? reviews.filter(r => r.company_id === co.id && (r.status === 'Approved' || r.verification_status === 'Published')).reduce((sum, r) => sum + r.rating, 0) / approvedCount
                    : 0;

                  return (
                    <div 
                      key={co.id} 
                      className="bg-[#FFFDF6] border-2 border-[#FFEBB3] hover:border-[#E7C76F] rounded-2xl p-5 shadow-sm transition-all"
                    >
                      <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
                        <div className="flex items-start gap-3">
                          <div className="w-12 h-12 bg-black text-white rounded-xl flex items-center justify-center font-extrabold text-sm border border-gray-100 shadow-sm shrink-0">
                            {co.logo_url}
                          </div>
                          <div>
                            <div className="flex items-center gap-2 flex-wrap">
                              <h3 
                                onClick={() => setView(`company/${co.slug}`)}
                                className="font-extrabold text-base text-[#111111] hover:text-blue-600 cursor-pointer"
                              >
                                {co.name}
                              </h3>
                              <span className="inline-block bg-[#FFEBB3] text-[#8A6D29] text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full">
                                Featured
                              </span>
                            </div>
                            <p className="text-[11px] text-gray-400 font-medium flex items-center gap-1.5 mt-0.5">
                              <MapPin className="w-3.5 h-3.5 text-gray-400" />
                              <span>{co.city}, {co.country}</span>
                              <span>•</span>
                              <span>Founded {co.founded_year}</span>
                              <span>•</span>
                              <span>{co.company_size} Employees</span>
                            </p>
                          </div>
                        </div>

                        {/* Rating block */}
                        <div className="flex flex-col sm:items-end shrink-0">
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-sm text-[#111111]">{result.score}</span>
                            <span className="text-[10px] text-gray-400 font-semibold uppercase tracking-wider">Index Score</span>
                          </div>
                          <RatingStars rating={avgRating} count={approvedCount} size="xs" />
                        </div>
                      </div>

                      <p className="text-xs text-gray-600 mt-3 leading-relaxed">
                        {co.description}
                      </p>

                      {/* Expanding Score Transparency details */}
                      <div className="mt-4 pt-3 border-t border-[#F5EED8] flex flex-wrap items-center justify-between gap-3">
                        <button
                          onClick={() => setExpandedCompanyId(isExpanded ? null : co.id)}
                          className="text-xs font-bold text-[#8A6D29] hover:underline flex items-center gap-1"
                        >
                          <Info className="w-3.5 h-3.5" />
                          <span>{isExpanded ? 'Hide' : 'Show'} Rank score transparency breakdown</span>
                        </button>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => setView(`company/${co.slug}`)}
                            className="bg-white border border-[#E8E5DC] hover:border-black text-black text-[11px] font-bold uppercase tracking-wider py-1.5 px-3 rounded-lg"
                          >
                            Read Reviews
                          </button>
                          <a
                            href={co.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-[#151515] hover:bg-black text-white text-[11px] font-bold uppercase tracking-wider py-1.5 px-3 rounded-lg flex items-center gap-1"
                          >
                            <span>Visit Site</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      </div>

                      {/* Score break out table */}
                      {isExpanded && (
                        <div className="mt-4 p-4 bg-[#FAF9F5] border border-[#EBF7E7] rounded-xl text-[11px] text-gray-600 space-y-3">
                          <h4 className="font-bold text-xs text-[#111111] uppercase tracking-wider pb-1 border-b border-[#F1EFE9]">100-Point Algorithmic Breakdown</h4>
                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                            <div>
                              <span className="text-gray-400 block">Verified business:</span>
                              <strong className="text-black text-xs font-bold">{result.breakdown.verifiedDetails} / 15</strong>
                            </div>
                            <div>
                              <span className="text-gray-400 block">Review weight:</span>
                              <strong className="text-black text-xs font-bold">{result.breakdown.reviewQualityCount} / 25</strong>
                            </div>
                            <div>
                              <span className="text-gray-400 block">Profile complet.:</span>
                              <strong className="text-black text-xs font-bold">{result.breakdown.profileCompleteness} / 15</strong>
                            </div>
                            <div>
                              <span className="text-gray-400 block">Category relevance:</span>
                              <strong className="text-black text-xs font-bold">{result.breakdown.categoryRelevance} / 10</strong>
                            </div>
                            <div>
                              <span className="text-gray-400 block">Website experience:</span>
                              <strong className="text-black text-xs font-bold">{result.breakdown.webQuality} / 10</strong>
                            </div>
                            <div>
                              <span className="text-gray-400 block">Case studies & proof:</span>
                              <strong className="text-black text-xs font-bold">{result.breakdown.caseStudies} / 10</strong>
                            </div>
                            <div>
                              <span className="text-gray-400 block">User engagement:</span>
                              <strong className="text-black text-xs font-bold">{result.breakdown.userEngagement} / 10</strong>
                            </div>
                            <div>
                              <span className="text-gray-400 block">Freshness factor:</span>
                              <strong className="text-black text-xs font-bold">{result.breakdown.freshness} / 5</strong>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Organic Rankings section */}
          <div className="space-y-3">
            <div className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
              Organic Algorithmic Ranking
            </div>

            {rankingResults.organic.length === 0 ? (
              <div className="bg-[#FAF9F5] border border-dashed border-[#E8E5DC] rounded-2xl p-10 text-center space-y-2">
                <ShieldAlert className="w-8 h-8 text-gray-300 mx-auto" />
                <h3 className="font-bold text-sm text-[#111111]">No eligible companies found for this ranking.</h3>
                <p className="text-xs text-gray-400 max-w-sm mx-auto">
                  Try broadening your category or country filters, or register your company to be evaluated.
                </p>
              </div>
            ) : (
              <div className="bg-white border border-[#E8E5DC] rounded-2xl overflow-hidden shadow-sm divide-y divide-[#F1EFE9]">
                {rankingResults.organic.map((result) => {
                  const co = result.company;
                  const isExpanded = expandedCompanyId === co.id;
                  const approvedCount = reviews.filter(r => r.company_id === co.id && (r.status === 'Approved' || r.verification_status === 'Published')).length;
                  const avgRating = approvedCount > 0 
                    ? reviews.filter(r => r.company_id === co.id && (r.status === 'Approved' || r.verification_status === 'Published')).reduce((sum, r) => sum + r.rating, 0) / approvedCount
                    : 0;

                  return (
                    <div 
                      key={co.id} 
                      className={`p-5 transition-colors hover:bg-[#FCFAF5] ${isExpanded ? 'bg-[#FCFAF5]' : ''}`}
                    >
                      <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
                        <div className="flex items-start gap-4">
                          {/* Rank Badge */}
                          <div className="w-8 h-8 rounded-full bg-[#151515] text-white flex items-center justify-center font-mono font-bold text-xs shrink-0 shadow-sm">
                            #{result.rankPosition}
                          </div>
                          <div className="flex items-start gap-3">
                            <div className="w-10 h-10 bg-[#333333] text-white rounded-lg flex items-center justify-center font-extrabold text-xs shrink-0">
                              {co.logo_url}
                            </div>
                            <div>
                              <h3 
                                onClick={() => setView(`company/${co.slug}`)}
                                className="font-extrabold text-sm text-[#111111] hover:text-blue-600 cursor-pointer block leading-tight"
                              >
                                {co.name}
                              </h3>
                              <p className="text-[11px] text-gray-400 font-medium flex items-center gap-1.5 mt-1">
                                <MapPin className="w-3.5 h-3.5 text-gray-400" />
                                <span>{co.city}, {co.country}</span>
                                <span>•</span>
                                <span>{co.company_size} Employees</span>
                              </p>
                            </div>
                          </div>
                        </div>

                        {/* Rating block */}
                        <div className="flex flex-col sm:items-end shrink-0 pl-12 sm:pl-0">
                          <div className="flex items-center gap-1.5">
                            <span className="font-extrabold text-sm text-black">{result.score}</span>
                            <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">Score</span>
                          </div>
                          <RatingStars rating={avgRating} count={approvedCount} size="xs" />
                        </div>
                      </div>

                      <p className="text-xs text-gray-600 mt-3 pl-12 leading-relaxed">
                        {co.description}
                      </p>

                      <div className="mt-4 pt-3 border-t border-dashed border-gray-100 pl-12 flex flex-wrap items-center justify-between gap-3">
                        <button
                          onClick={() => setExpandedCompanyId(isExpanded ? null : co.id)}
                          className="text-xs font-bold text-gray-500 hover:text-black hover:underline flex items-center gap-1"
                        >
                          <Info className="w-3.5 h-3.5" />
                          <span>{isExpanded ? 'Hide' : 'Show'} Rank score transparency breakdown</span>
                        </button>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => setView(`company/${co.slug}`)}
                            className="bg-white border border-[#E8E5DC] hover:border-black text-black text-[10px] font-bold uppercase tracking-wider py-1.5 px-3 rounded-lg"
                          >
                            Read Reviews
                          </button>
                          <a
                            href={co.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-white border border-black hover:bg-black hover:text-white text-black text-[10px] font-bold uppercase tracking-wider py-1.5 px-3 rounded-lg flex items-center gap-1"
                          >
                            <span>Visit Website</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      </div>

                      {/* Expanded breakdown */}
                      {isExpanded && (
                        <div className="mt-4 ml-12 p-4 bg-[#FAF9F5] border border-gray-200 rounded-xl text-[11px] text-gray-600 space-y-3">
                          <h4 className="font-bold text-xs text-[#111111] uppercase tracking-wider pb-1 border-b border-gray-200">100-Point Algorithmic Breakdown</h4>
                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                            <div>
                              <span className="text-gray-400 block">Verified business:</span>
                              <strong className="text-black text-xs font-bold">{result.breakdown.verifiedDetails} / 15</strong>
                            </div>
                            <div>
                              <span className="text-gray-400 block">Review weight:</span>
                              <strong className="text-black text-xs font-bold">{result.breakdown.reviewQualityCount} / 25</strong>
                            </div>
                            <div>
                              <span className="text-gray-400 block">Profile complet.:</span>
                              <strong className="text-black text-xs font-bold">{result.breakdown.profileCompleteness} / 15</strong>
                            </div>
                            <div>
                              <span className="text-gray-400 block">Category relevance:</span>
                              <strong className="text-black text-xs font-bold">{result.breakdown.categoryRelevance} / 10</strong>
                            </div>
                            <div>
                              <span className="text-gray-400 block">Website experience:</span>
                              <strong className="text-black text-xs font-bold">{result.breakdown.webQuality} / 10</strong>
                            </div>
                            <div>
                              <span className="text-gray-400 block">Case studies & proof:</span>
                              <strong className="text-black text-xs font-bold">{result.breakdown.caseStudies} / 10</strong>
                            </div>
                            <div>
                              <span className="text-gray-400 block">User engagement:</span>
                              <strong className="text-black text-xs font-bold">{result.breakdown.userEngagement} / 10</strong>
                            </div>
                            <div>
                              <span className="text-gray-400 block">Freshness factor:</span>
                              <strong className="text-black text-xs font-bold">{result.breakdown.freshness} / 5</strong>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Transparent Methodology Panel */}
          <div className="bg-[#FAF9F5] border border-[#E8E5DC] rounded-2xl p-6 text-left space-y-4">
            <h3 className="font-extrabold text-base text-black flex items-center gap-2">
              <Award className="w-5 h-5 text-blue-600" />
              <span>Global HR Index Ranking Methodology Transparency</span>
            </h3>
            <p className="text-xs text-gray-600 leading-relaxed">
              Every provider profile inside Global HR Index receives an automatically compiled ranking score based on eight core trust criteria. Our system completely avoids arbitrary placement metrics or raw fee bidding algorithms. We strictly separate paid/featured partner slots from the organic ranking listings, ensuring maximum integrity for HR software buyers and consulting stakeholders.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              <div className="bg-white border border-[#E8E5DC] p-4 rounded-xl space-y-1">
                <h4 className="font-bold text-xs text-black">Organic Score Calculations</h4>
                <p className="text-[11px] text-gray-500 leading-relaxed">
                  Calculated using live reviewer email validations, client referral surveys, profile audits, and technical capabilities data points.
                </p>
              </div>
              <div className="bg-white border border-[#E8E5DC] p-4 rounded-xl space-y-1">
                <h4 className="font-bold text-xs text-black">Sponsorship Guidelines</h4>
                <p className="text-[11px] text-gray-500 leading-relaxed">
                  Featured partners pay subscription packages to obtain visibility boosts in a dedicated Featured panel. These are clearly labeled as sponsored and are excluded from the organic list.
                </p>
              </div>
            </div>
          </div>

          {/* FAQ Section */}
          <div className="space-y-4 text-left">
            <h3 className="font-bold text-lg text-black flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-gray-500" />
              <span>Frequently Asked Questions</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-1 gap-4">
              {faqItems.map((item, idx) => (
                <div key={idx} className="bg-white border border-[#E8E5DC] rounded-xl p-5 space-y-2">
                  <h4 className="font-bold text-sm text-black">{item.q}</h4>
                  <p className="text-xs text-gray-500 leading-relaxed">{item.a}</p>
                </div>
              ))}
            </div>
          </div>

          {/* CTA Footer */}
          <div className="bg-[#151515] text-white rounded-3xl p-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-1.5">
              <h4 className="font-extrabold text-lg">Are you operating a US-based or Global HR provider?</h4>
              <p className="text-xs text-gray-400">Register with Global HR Index. Complete your checklist to scale reviews and climb our algorithmic organic rankings.</p>
            </div>
            <button 
              onClick={() => setView('add-company')}
              className="bg-white text-black font-extrabold px-6 py-3 rounded-xl text-xs uppercase tracking-wider shrink-0 hover:bg-gray-100 transition-colors"
            >
              Add Your Company
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

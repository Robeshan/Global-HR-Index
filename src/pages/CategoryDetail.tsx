import React, { useState, useMemo } from 'react';
import { useApp } from '../AppContext';
import { CompanyCard } from '../components/CompanyCard';
import { AdSlot } from '../components/AdSlot';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { 
  SlidersHorizontal, Check, AlertCircle, Info, HelpCircle, 
  ArrowUpDown, Search, Layers, X, Plus, Sparkles 
} from 'lucide-react';

interface CategoryDetailProps {
  categorySlug: string;
  setView: (view: string) => void;
  compareList: string[];
  setCompareList: React.Dispatch<React.SetStateAction<string[]>>;
}

export const CategoryDetail: React.FC<CategoryDetailProps> = ({ 
  categorySlug, 
  setView,
  compareList,
  setCompareList
}) => {
  const { companies, categories, countries, getCompanyAverageRating, getCompanyReviews, getCompanyRankingScore } = useApp();

  // Find active category
  const activeCategory = useMemo(() => {
    return categories.find(cat => cat.slug === categorySlug);
  }, [categories, categorySlug]);

  // Sidebar Filter States
  const [selectedCountry, setSelectedCountry] = useState('All');
  const [minRating, setMinRating] = useState<number>(0);
  const [selectedSize, setSelectedSize] = useState('All');
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [sortBy, setSortBy] = useState('score'); // 'score', 'rating', 'reviews', 'name'
  const [localSearch, setLocalSearch] = useState('');

  // Settle matched companies
  const matchedCompanies = useMemo(() => {
    if (!activeCategory) return [];

    let list = companies.filter(c => 
      c.main_category_id === activeCategory.id && 
      c.status === 'Approved'
    );

    // Apply country filter
    if (selectedCountry !== 'All') {
      list = list.filter(c => c.country === selectedCountry);
    }

    // Apply rating filter
    if (minRating > 0) {
      list = list.filter(c => getCompanyAverageRating(c.id) >= minRating);
    }

    // Apply size filter
    if (selectedSize !== 'All') {
      list = list.filter(c => c.company_size === selectedSize);
    }

    // Apply verified toggle
    if (verifiedOnly) {
      list = list.filter(c => c.is_verified);
    }

    // Apply local search query
    if (localSearch.trim()) {
      const q = localSearch.toLowerCase();
      list = list.filter(c => 
        c.name.toLowerCase().includes(q) || 
        c.description.toLowerCase().includes(q)
      );
    }

    // Apply sorting
    return list.sort((a, b) => {
      if (sortBy === 'score') {
        return getCompanyRankingScore(b.id) - getCompanyRankingScore(a.id);
      }
      if (sortBy === 'rating') {
        return getCompanyAverageRating(b.id) - getCompanyAverageRating(a.id);
      }
      if (sortBy === 'reviews') {
        const revA = getCompanyReviews(a.id).filter(r => r.status === 'Approved').length;
        const revB = getCompanyReviews(b.id).filter(r => r.status === 'Approved').length;
        return revB - revA;
      }
      if (sortBy === 'name') {
        return a.name.localeCompare(b.name);
      }
      return 0;
    });
  }, [companies, activeCategory, selectedCountry, minRating, selectedSize, verifiedOnly, sortBy, localSearch]);

  if (!activeCategory) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center space-y-4">
        <AlertCircle className="w-12 h-12 text-red-500 mx-auto" />
        <h2 className="text-xl font-bold">Category Not Found</h2>
        <p className="text-xs text-[#667085]">The specified HR directory category slug does not exist on our servers.</p>
        <button onClick={() => setView('categories')} className="bg-[#151515] text-[#F7F5EF] px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider">Back to Categories</button>
      </div>
    );
  }

  // Toggle comparing lists
  const handleCompareToggle = (companyId: string) => {
    setCompareList(prev => {
      if (prev.includes(companyId)) {
        return prev.filter(id => id !== companyId);
      } else {
        if (prev.length >= 3) {
          alert('You can compare a maximum of 3 HR vendors at once.');
          return prev;
        }
        return [...prev, companyId];
      }
    });
  };

  const selectedCompanies = useMemo(() => {
    return compareList
      .map(id => companies.find(c => c.id === id))
      .filter((c): c is NonNullable<typeof c> => !!c);
  }, [compareList, companies]);

  const handleClearFilters = () => {
    setSelectedCountry('All');
    setMinRating(0);
    setSelectedSize('All');
    setVerifiedOnly(false);
    setLocalSearch('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 text-left animate-fadeIn">
      {/* Breadcrumb row */}
      <Breadcrumbs 
        levels={[
          { name: 'Categories', view: 'categories' },
          { name: activeCategory.name }
        ]} 
        setView={setView} 
      />

      {/* Category header intro */}
      <div className="bg-white border border-[#E8E5DC] rounded-[28px] p-6 md:p-8 space-y-4 shadow-sm relative overflow-hidden">
        <div className="absolute right-6 top-6 w-12 h-12 rounded-full bg-[#EBF7E7] flex items-center justify-center border border-[#D4EAD0] hidden md:flex text-[#446633]">
          <Layers className="w-6 h-6" />
        </div>
        <div className="space-y-2 max-w-3xl">
          <span className="inline-block bg-[#151515] text-[#F7F5EF] text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
            Verified Verticals
          </span>
          <h1 className="text-3xl font-extrabold text-[#111111] tracking-tight">{activeCategory.name} Directory</h1>
          <p className="text-sm text-[#667085] leading-relaxed">
            {activeCategory.description} Compare trust profiles, customer feedback scores, and pricing details.
          </p>
        </div>
      </div>

      {/* Main filter + listing layout */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
        
        {/* Filter Sidebar */}
        <div className="bg-white border border-[#E8E5DC] rounded-[20px] p-6 space-y-6 lg:sticky lg:top-24 shadow-sm">
          <div className="flex items-center justify-between border-b border-[#F1EFE9] pb-3">
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-[#151515]" />
              <span className="font-extrabold text-sm uppercase tracking-wider text-[#111111]">Refine Sourcing</span>
            </div>
            <button 
              onClick={handleClearFilters}
              className="text-[10px] font-bold text-red-600 hover:underline uppercase tracking-wider cursor-pointer"
            >
              Reset Filters
            </button>
          </div>

          {/* Local search within category */}
          <div className="space-y-1.5 text-left">
            <label className="text-[11px] font-bold uppercase tracking-wider text-[#667085]">Vendor Search</label>
            <div className="relative">
              <input 
                type="text" 
                placeholder="Type name..."
                value={localSearch}
                onChange={(e) => setLocalSearch(e.target.value)}
                className="w-full bg-[#F7F5EF] border border-[#E8E5DC] rounded-xl text-xs px-3 py-2 text-[#111111] placeholder-gray-400 focus:outline-none focus:border-black"
              />
              {localSearch && (
                <button onClick={() => setLocalSearch('')} className="absolute right-2.5 top-2.5 text-[#667085]">
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Country filter */}
          <div className="space-y-1.5 text-left">
            <label className="text-[11px] font-bold uppercase tracking-wider text-[#667085]">Geographic Hub</label>
            <select 
              value={selectedCountry}
              onChange={(e) => setSelectedCountry(e.target.value)}
              className="w-full bg-[#F7F5EF] border border-[#E8E5DC] rounded-xl text-xs px-3 py-2.5 text-[#111111] focus:outline-none focus:border-black cursor-pointer"
            >
              <option value="All">All Regions / Global</option>
              {countries.map(c => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          {/* Rating filter */}
          <div className="space-y-1.5 text-left">
            <label className="text-[11px] font-bold uppercase tracking-wider text-[#667085]">Min Star Rating ({minRating || 'Any'}★)</label>
            <div className="flex gap-1">
              {[0, 3, 4, 4.5].map((stars) => (
                <button
                  key={stars}
                  onClick={() => setMinRating(stars)}
                  className={`flex-1 py-1.5 rounded-lg border text-xs font-mono font-bold transition-all ${
                    minRating === stars
                      ? 'bg-[#151515] border-[#151515] text-white'
                      : 'border-[#E8E5DC] bg-[#F7F5EF] text-[#667085] hover:border-black'
                  }`}
                >
                  {stars === 0 ? 'Any' : `${stars}+`}
                </button>
              ))}
            </div>
          </div>

          {/* Company size filter */}
          <div className="space-y-1.5 text-left">
            <label className="text-[11px] font-bold uppercase tracking-wider text-[#667085]">Staff Sizing</label>
            <select 
              value={selectedSize}
              onChange={(e) => setSelectedSize(e.target.value)}
              className="w-full bg-[#F7F5EF] border border-[#E8E5DC] rounded-xl text-xs px-3 py-2.5 text-[#111111] focus:outline-none focus:border-black cursor-pointer"
            >
              <option value="All">All Sizing brackets</option>
              <option value="1-10">1-10 specialists</option>
              <option value="11-50">11-50 specialists</option>
              <option value="51-200">51-200 specialists</option>
              <option value="201-500">201-500 specialists</option>
              <option value="500+">500+ Enterprise tier</option>
            </select>
          </div>

          {/* Verified toggle */}
          <div className="flex items-center justify-between pt-2 border-t border-[#F1EFE9]">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#667085] flex items-center gap-1">
              <Info className="w-3.5 h-3.5 text-blue-500" />
              <span>Verified Listings Only</span>
            </span>
            <input 
              type="checkbox"
              checked={verifiedOnly}
              onChange={() => setVerifiedOnly(!verifiedOnly)}
              className="w-4 h-4 rounded border-[#E8E5DC] text-[#151515] focus:ring-black cursor-pointer"
            />
          </div>

          {/* Advertisement Placement Sidebar */}
          <AdSlot id={`ad-cat-detail-sidebar-${categorySlug}`} placementName="Listing Sidebar Ad" size="sidebar" />
        </div>

        {/* Directory Listings block */}
        <div className="lg:col-span-3 space-y-6">
          
          {/* List Toolbar Sorters */}
          <div className="bg-white border border-[#E8E5DC] rounded-xl px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs">
            <div className="font-mono text-[#667085]">
              Showing <strong className="text-black font-sans font-bold">{matchedCompanies.length}</strong> qualified HR vendor{matchedCompanies.length !== 1 ? 's' : ''} matched
            </div>

            <div className="flex items-center gap-2">
              <span className="text-gray-400 font-mono flex items-center gap-1">
                <ArrowUpDown className="w-3.5 h-3.5" />
                <span>Sort Directory:</span>
              </span>
              <select 
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-[#F7F5EF] border border-[#E8E5DC] rounded-lg px-2.5 py-1 text-xs font-semibold focus:outline-none focus:border-black cursor-pointer"
              >
                <option value="score">Index Score (Highest)</option>
                <option value="rating">Rating (Highest)</option>
                <option value="reviews">Review Volume</option>
                <option value="name">Company Name (A-Z)</option>
              </select>
            </div>
          </div>

          {/* Matched listings loop */}
          {matchedCompanies.length > 0 ? (
            <div className="space-y-6">
              {matchedCompanies.map(co => (
                <CompanyCard 
                  key={co.id}
                  company={co}
                  onClick={() => setView(`company/${co.slug}`)}
                  onCompareToggle={handleCompareToggle}
                  isComparing={compareList.includes(co.id)}
                />
              ))}
            </div>
          ) : (
            <div className="bg-white border border-[#E8E5DC] rounded-3xl p-12 text-center space-y-4">
              <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 mx-auto">
                🔍
              </div>
              <h3 className="font-bold text-lg text-[#111111]">No matches found</h3>
              <p className="text-xs text-[#667085] max-w-md mx-auto leading-relaxed">
                We couldn’t find any verified vendors matching your exact parameters. Try widening your geographic search or star rating preferences.
              </p>
              <button 
                onClick={handleClearFilters}
                className="bg-[#151515] text-[#F7F5EF] px-5 py-2 rounded-xl text-xs font-bold uppercase"
              >
                Reset Filters
              </button>
            </div>
          )}

          {/* Ad Slot Bottom Banner */}
          <AdSlot id={`ad-cat-detail-bottom-${categorySlug}`} placementName="Listing Base Banner" size="leaderboard" />

          {/* Dynamic Comparative Drawer Tray (Sticky Bottom bar when comparing items) */}
          {compareList.length > 0 && (
            <div className="sticky bottom-4 left-0 w-full bg-slate-900 text-white rounded-2xl p-4 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-4 border border-slate-800 z-[40] animate-fadeIn">
              <div className="flex flex-col sm:flex-row items-center gap-4 w-full md:w-auto">
                <div className="flex items-center gap-3 shrink-0">
                  <div className="w-9 h-9 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center font-bold shrink-0 border border-indigo-500/20">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div className="text-left">
                    <div className="text-xs font-bold font-sans tracking-wide">Vendor Comparison Tray</div>
                    <div className="text-[10px] text-slate-400 leading-tight">
                      Selected <strong className="text-white font-mono">{compareList.length} / 3</strong> providers
                    </div>
                  </div>
                </div>

                {/* Selected company pills */}
                <div className="flex flex-wrap gap-2 w-full sm:w-auto">
                  {selectedCompanies.map(co => (
                    <div 
                      key={co.id}
                      className="inline-flex items-center gap-1.5 bg-slate-800/80 hover:bg-slate-800 text-xs px-2.5 py-1.5 rounded-xl border border-slate-700/60 text-slate-200 transition-all font-semibold"
                    >
                      <div className="w-4 h-4 rounded bg-indigo-600 text-white flex items-center justify-center font-bold text-[9px] font-mono select-none">
                        {co.logo_url}
                      </div>
                      <span className="truncate max-w-[100px]">{co.name}</span>
                      <button 
                        onClick={() => handleCompareToggle(co.id)}
                        className="text-slate-400 hover:text-white transition-colors p-0.5 rounded-full hover:bg-slate-700 cursor-pointer"
                        title="Remove from comparison"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                  {compareList.length < 3 && (
                    <div className="hidden sm:flex items-center gap-1 px-3 py-1.5 text-[10px] font-bold font-mono uppercase tracking-wider text-slate-500 border border-dashed border-slate-800 rounded-xl">
                      + Add {3 - compareList.length} more
                    </div>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-4 shrink-0 w-full md:w-auto justify-end">
                <button 
                  onClick={() => setCompareList([])}
                  className="text-xs text-slate-400 hover:text-white font-bold transition-colors cursor-pointer"
                >
                  Clear Selection
                </button>
                <button 
                  onClick={() => {
                    if (compareList.length === 1) {
                      alert('Please select at least two companies to compare.');
                    } else if (compareList.length === 2) {
                      const coAObj = companies.find(c => c.id === compareList[0]);
                      const coBObj = companies.find(c => c.id === compareList[1]);
                      if (coAObj && coBObj) {
                        setView(`compare/${coAObj.slug}-vs-${coBObj.slug}`);
                      }
                    } else {
                      // Standard compare list view
                      setView('compare');
                    }
                  }}
                  className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold px-4 py-2.5 rounded-xl text-xs uppercase tracking-wider flex items-center gap-2 transition-all cursor-pointer shadow-lg shadow-indigo-600/10 active:scale-95"
                >
                  <span>Compare Now</span>
                  <span className="bg-indigo-800 text-white px-2 py-0.5 rounded-full text-[9px] font-mono font-bold leading-none">{compareList.length}</span>
                </button>
              </div>
            </div>
          )}

          {/* SEO Content block & FAQs */}
          <div className="border-t border-[#E8E5DC] pt-12 space-y-8 text-left">
            <div className="space-y-3">
              <h3 className="font-extrabold text-lg text-[#111111] uppercase tracking-wider text-xs">Sourcing Guide: {activeCategory.name}</h3>
              <p className="text-xs text-[#667085] leading-relaxed">
                When auditing {activeCategory.name} vendors, looking beyond baseline licensing is essential. We recommend investigating:
              </p>
              <ul className="list-disc pl-5 text-xs text-[#667085] space-y-2 leading-relaxed">
                <li><strong>Compliance Standard Audits:</strong> Verify whether localized tax updates, labor law notifications, or nationalization policies are hardcoded into the platform update loops.</li>
                <li><strong>Employee Experience:</strong> Does the self-service suite minimize tickets? Request client testimonials or run candidate trials.</li>
                <li><strong>Security Safeguards:</strong> ISO certifications, GDPR, or SOC2 listings are vital for holding employee payroll documents.</li>
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="font-extrabold text-xs uppercase tracking-wider text-[#111111]">Frequently Asked Questions (FAQ)</h4>
              <div className="space-y-3">
                <div className="bg-white border border-[#E8E5DC] rounded-xl p-4">
                  <h5 className="font-bold text-xs text-[#111111] flex items-center gap-1">
                    <HelpCircle className="w-3.5 h-3.5 text-[#8BAE7C]" />
                    <span>How does HR Index calculate organic positioning?</span>
                  </h5>
                  <p className="text-xs text-[#667085] mt-1.5 leading-relaxed pl-4.5">
                    We use a multi-factor transparent formula weighting verified credentials (15 pts), verified reviews (25 pts), and profile completeness (15 pts). No provider can pay to adjust their organic rank score.
                  </p>
                </div>
                <div className="bg-white border border-[#E8E5DC] rounded-xl p-4">
                  <h5 className="font-bold text-xs text-[#111111] flex items-center gap-1">
                    <HelpCircle className="w-3.5 h-3.5 text-[#8BAE7C]" />
                    <span>What does the "Verified Listing" status indicate?</span>
                  </h5>
                  <p className="text-xs text-[#667085] mt-1.5 leading-relaxed pl-4.5">
                    Verified status indicates that the company has completed standard corporate email and domain registration checks managed directly by platform trust administrators.
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

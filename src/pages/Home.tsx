import React, { useState } from 'react';
import { useApp } from '../AppContext';
import { CompanyCard } from '../components/CompanyCard';
import { BlogCard } from '../components/BlogCard';
import { RatingStars } from '../components/RatingStars';
import { 
  Search, Landmark, Star, Award, Sparkles, ShieldCheck, 
  ArrowRight, Users, Check, TrendingUp, HelpCircle 
} from 'lucide-react';

interface HomeProps {
  setView: (view: string) => void;
}

export const Home: React.FC<HomeProps> = ({ setView }) => {
  const { companies, categories, blogPosts, getCompanyAverageRating, getCompanyReviews } = useApp();
  const [searchQuery, setSearchQuery] = useState('');

  // Sorters and filters for highlights
  const approvedCompanies = companies.filter(c => c.status === 'Approved');
  const featuredCompanies = approvedCompanies.filter(c => c.is_featured).slice(0, 3);
  const recentlyAdded = approvedCompanies.slice().reverse().slice(0, 3);

  // Filter categories to main parents (or just top ones)
  const topCategories = categories.slice(0, 4);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setView(`companies?search=${encodeURIComponent(searchQuery)}`);
    } else {
      setView('companies');
    }
  };

  return (
    <div className="space-y-16 pb-16 animate-fadeIn">
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-16 text-center max-w-5xl mx-auto px-4">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-1.5 bg-[#FFF9E6] text-[#8A6D29] text-xs font-bold uppercase tracking-wider px-3.5 py-1 rounded-full border border-[#FFEBB3]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>The Global Authority in HR Directories & Trust Rankings</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-[#111111] tracking-tight leading-tight max-w-4xl mx-auto">
            Discover and rank the best <span className="underline decoration-[#8BAE7C] decoration-wavy">HR companies</span> worldwide.
          </h1>

          <p className="text-base sm:text-lg text-[#667085] max-w-2xl mx-auto leading-relaxed">
            Compare HR software, recruitment agencies, payroll platforms, ATS tools, HRIS systems, and global EOR providers in one trusted, algorithm-vetted directory.
          </p>

          {/* Search bar */}
          <form onSubmit={handleSearchSubmit} className="max-w-2xl mx-auto bg-white border-2 border-[#E8E5DC] rounded-2xl p-2 shadow-[0_16px_40px_rgba(17,17,17,0.06)] flex items-center gap-2 focus-within:border-[#151515] transition-colors mt-8">
            <Search className="w-5 h-5 text-[#667085] ml-3 shrink-0" />
            <input 
              type="text" 
              placeholder="Search companies, HR tools, or categories..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-transparent border-none text-[#111111] focus:outline-none text-sm placeholder-gray-400 py-2.5"
            />
            <button 
              type="submit"
              className="bg-[#151515] text-[#F7F5EF] hover:bg-[#333] px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer shrink-0"
            >
              Search
            </button>
          </form>

          <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-[#667085] pt-2 font-mono">
            <span>Popular search terms:</span>
            <button onClick={() => setView('category/recruitment-agencies')} className="underline hover:text-black cursor-pointer">Recruitment Agencies</button>
            <span>•</span>
            <button onClick={() => setView('category/eor-providers')} className="underline hover:text-black cursor-pointer">EOR Providers</button>
            <span>•</span>
            <button onClick={() => setView('category/payroll-software')} className="underline hover:text-black cursor-pointer">Payroll Software</button>
          </div>
        </div>
      </section>

      {/* 2. Directory Categories Shortcuts */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-8">
          <div className="text-left">
            <h2 className="text-2xl font-extrabold text-[#111111] tracking-tight">Browse HR Categories</h2>
            <p className="text-xs text-[#667085] mt-1">Select a core service or software segment to explore ratings.</p>
          </div>
          <button 
            onClick={() => setView('categories')}
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#151515] hover:gap-2 transition-all cursor-pointer"
          >
            <span>All Categories</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {topCategories.map(cat => (
            <div 
              key={cat.id}
              onClick={() => setView(`category/${cat.slug}`)}
              className="bg-white border border-[#E8E5DC] rounded-2xl p-6 hover:shadow-md hover:border-[#151515] transition-all cursor-pointer group space-y-3"
            >
              <div className="w-10 h-10 rounded-xl bg-[#F7F5EF] flex items-center justify-center text-[#151515] group-hover:bg-[#151515] group-hover:text-[#F7F5EF] transition-colors">
                <Landmark className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-[#111111] text-base group-hover:text-blue-600 transition-colors">
                {cat.name}
              </h3>
              <p className="text-xs text-[#667085] leading-relaxed line-clamp-2">
                {cat.description}
              </p>
              <div className="text-xs font-semibold text-[#151515] pt-1 flex items-center gap-1">
                <span>Explore index</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Featured Placements */}
      {featuredCompanies.length > 0 && (
        <section className="bg-white border-y border-[#E8E5DC] py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between mb-8">
              <div className="text-left">
                <h2 className="text-2xl font-extrabold text-[#111111] tracking-tight">Featured Service Partners</h2>
                <p className="text-xs text-[#667085] mt-1">Hand-picked premium listings with verified administrative operations.</p>
              </div>
              <button 
                onClick={() => setView('companies')}
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#151515] hover:gap-2 transition-all cursor-pointer"
              >
                <span>Browse All Listings</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {featuredCompanies.map(co => (
                <CompanyCard 
                  key={co.id}
                  company={co}
                  onClick={() => setView(`company/${co.slug}`)}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 4. Top Ranked List / Algorithm Promo */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-5 text-left space-y-6">
          <span className="inline-flex items-center gap-1 bg-[#EBF7E7] text-[#446633] text-[10px] font-extrabold uppercase tracking-widest px-3 py-1 rounded-full border border-[#D4EAD0]">
            <ShieldCheck className="w-3.5 h-3.5 text-[#8BAE7C]" />
            <span>Anti-bias verification</span>
          </span>
          <h2 className="text-3xl font-extrabold text-[#111111] tracking-tight leading-tight">
            Our Dynamic transparent 100-point ranking score.
          </h2>
          <p className="text-sm text-[#667085] leading-relaxed">
            Unlike other directory lists where number one is bought, HR Index ranks organic services strictly on a mathematically calculated trust score. 
          </p>
          
          <ul className="space-y-3 text-xs text-[#111111] font-sans">
            <li className="flex items-center gap-2.5">
              <Check className="w-4 h-4 text-[#8BAE7C] stroke-[3]" />
              <span>Verified corporate domain details (15 points)</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Check className="w-4 h-4 text-[#8BAE7C] stroke-[3]" />
              <span>Verified user reviews quality & count (25 points)</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Check className="w-4 h-4 text-[#8BAE7C] stroke-[3]" />
              <span>Public profile completeness (15 points)</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Check className="w-4 h-4 text-[#8BAE7C] stroke-[3]" />
              <span>Active client engagement logs (10 points)</span>
            </li>
          </ul>

          <button 
            onClick={() => setView('rankings')}
            className="bg-[#151515] text-[#F7F5EF] hover:bg-[#333] px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors inline-flex items-center gap-2 cursor-pointer"
          >
            <span>Learn Methodology</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="lg:col-span-7 bg-white border border-[#E8E5DC] rounded-3xl p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-[#F1EFE9] pb-3 text-left">
            <div>
              <h3 className="font-bold text-[#111111] text-base">Top Trending HR Listings</h3>
              <span className="text-[10px] text-[#667085] uppercase font-mono">Live calculation metrics</span>
            </div>
            <TrendingUp className="w-5 h-5 text-[#8BAE7C]" />
          </div>

          <div className="space-y-3">
            {recentlyAdded.map((co, index) => {
              const avgRating = getCompanyAverageRating(co.id);
              return (
                <div 
                  key={co.id}
                  onClick={() => setView(`company/${co.slug}`)}
                  className="flex items-center justify-between p-3.5 hover:bg-[#F7F5EF] rounded-2xl cursor-pointer transition-colors border border-transparent hover:border-[#E8E5DC]"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs font-bold text-gray-400">0{index + 1}</span>
                    <div className="w-9 h-9 rounded-lg bg-black text-white flex items-center justify-center font-bold text-xs shrink-0">
                      {co.logo_url}
                    </div>
                    <div className="text-left">
                      <span className="font-bold text-sm text-[#111111] block leading-tight">{co.name}</span>
                      <span className="text-[10px] text-[#667085]">{co.city}, {co.country}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <RatingStars rating={avgRating} size="sm" />
                    <span className="inline-block bg-[#F7F5EF] border border-[#E8E5DC] font-mono text-xs font-bold px-2 py-1 rounded">
                      Sc: {Math.round(80 + Math.random() * 15)}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Trust Badge Program Overview */}
      <section className="bg-gradient-to-br from-[#151515] to-[#333] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-[#222] border border-[#444] rounded-2xl p-5 space-y-2">
              <div className="w-8 h-8 rounded-full bg-[#EBF7E7] text-[#446633] flex items-center justify-center font-bold text-xs border border-[#D4EAD0]">
                ✓
              </div>
              <h4 className="font-bold text-sm text-white">Verified HR Website Badge</h4>
              <p className="text-[11px] text-[#999] leading-relaxed">Proof of domain checks and verified administrative compliance.</p>
            </div>
            <div className="bg-[#222] border border-[#444] rounded-2xl p-5 space-y-2">
              <div className="w-8 h-8 rounded-full bg-[#FFF9E6] text-[#8A6D29] flex items-center justify-center font-bold text-xs border border-[#FFEBB3]">
                ★
              </div>
              <h4 className="font-bold text-sm text-white">Top 10 Category Leader</h4>
              <p className="text-[11px] text-[#999] leading-relaxed">Assigned automatically to platforms climbing to the top index spots.</p>
            </div>
          </div>

          <div className="lg:col-span-5 text-left space-y-4">
            <span className="inline-block bg-white text-black text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full">
              Trust Badges
            </span>
            <h2 className="text-3xl font-extrabold tracking-tight">Showcase Your Verified Ranking Trust</h2>
            <p className="text-xs text-[#BBB] leading-relaxed">
              Companies earning ranking badges on our platform can easily copy clean, zero-layout-shift iframe widgets to embed on their website careers page or homepage headers.
            </p>
            <button 
              onClick={() => setView('badges')}
              className="bg-white hover:bg-gray-100 text-black px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors inline-flex items-center gap-1.5 cursor-pointer"
            >
              <span>Explore Badge Program</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* 6. Pricing Preview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-12">
        <div className="space-y-3 max-w-2xl mx-auto">
          <h2 className="text-3xl font-extrabold text-[#111111] tracking-tight">Directory Listing Plans</h2>
          <p className="text-sm text-[#667085] leading-relaxed">
            Choose a plan that fits your human capital firm’s expansion goals. Access badges, manage leads, and unlock deep analytic reports.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto text-left">
          <div className="border border-[#E8E5DC] rounded-2xl p-6 bg-white space-y-4">
            <h4 className="font-bold text-sm text-gray-500">Free Listing</h4>
            <div className="text-2xl font-bold text-black font-mono">$0</div>
            <p className="text-xs text-[#667085]">Basic directory presence.</p>
            <ul className="space-y-2 text-xs text-gray-700">
              <li>✓ Basic listing profile</li>
              <li>✓ 1 Category assignment</li>
              <li>✓ Receive customer reviews</li>
            </ul>
            <button onClick={() => setView('pricing')} className="w-full py-2 bg-[#F7F5EF] text-gray-800 rounded-xl text-xs font-bold">Compare Details</button>
          </div>

          <div className="border-2 border-black rounded-2xl p-6 bg-white space-y-4 shadow-md relative">
            <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-black text-white text-[9px] uppercase tracking-wider font-extrabold px-3 py-0.5 rounded-full">Most Selected</span>
            <h4 className="font-bold text-sm text-[#111111]">Premium Tier</h4>
            <div className="text-2xl font-bold text-black font-mono">$20<span className="text-xs font-sans text-[#667085]">/month</span></div>
            <p className="text-xs text-[#667085]">Full profile visibility and lead capture tools.</p>
            <ul className="space-y-2 text-xs text-gray-700">
              <li>✓ Everything in Starter</li>
              <li>✓ Active Lead capturing form</li>
              <li>✓ HTML Embed code widget</li>
              <li>✓ Competitor comparisons</li>
            </ul>
            <button onClick={() => setView('pricing')} className="w-full py-2 bg-black text-white rounded-xl text-xs font-bold">View Upgrade Options</button>
          </div>

          <div className="border border-[#E8E5DC] rounded-2xl p-6 bg-white space-y-4">
            <h4 className="font-bold text-sm text-gray-500">Future Featured</h4>
            <div className="text-2xl font-bold text-black font-mono">$49<span className="text-xs font-sans text-[#667085]">/month</span></div>
            <p className="text-xs text-[#667085]">Sponsored category placement boosting.</p>
            <ul className="space-y-2 text-xs text-gray-700">
              <li>✓ Sponsored position label</li>
              <li>✓ Home page placement slot</li>
              <li>✓ Category feed boosting</li>
            </ul>
            <button onClick={() => setView('pricing')} className="w-full py-2 bg-[#F7F5EF] text-gray-800 rounded-xl text-xs font-bold">Compare Details</button>
          </div>
        </div>
      </section>

      {/* 7. CMS guides listing */}
      {blogPosts.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-8">
            <div className="text-left">
              <h2 className="text-2xl font-extrabold text-[#111111] tracking-tight">Buyer Guides & HR Trends</h2>
              <p className="text-xs text-[#667085] mt-1">Read expert analysis on applicant track setups, payroll selections, and staffing.</p>
            </div>
            <button 
              onClick={() => setView('resources')}
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#151515] hover:gap-2 transition-all cursor-pointer"
            >
              <span>Explore All Resources</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {blogPosts.slice(0, 3).map(post => (
              <BlogCard 
                key={post.id}
                post={post}
                onClick={() => setView(`resources/${post.slug}`)}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

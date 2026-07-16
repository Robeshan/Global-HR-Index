import React, { useState } from 'react';
import { useApp } from '../AppContext';
import { RatingStars } from '../components/RatingStars';
import { 
  Search, Landmark, Star, Award, ShieldCheck, 
  ArrowRight, Users, Globe, Building, Layers, 
  DollarSign, GraduationCap, Heart, Scale, Briefcase
} from 'lucide-react';

interface HomeProps {
  setView: (view: string) => void;
}

export const Home: React.FC<HomeProps> = ({ setView }) => {
  const { companies, categories, getCompanyAverageRating } = useApp();
  const [searchQuery, setSearchQuery] = useState('');

  const approvedCompanies = companies.filter(c => c.status === 'Approved');
  const featuredCompanies = approvedCompanies.slice(0, 6);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setView(`companies?search=${encodeURIComponent(searchQuery)}`);
    } else {
      setView('companies');
    }
  };

  const getCategoryUrl = (slug: string) => {
    const cat = categories.find(c => c.slug === slug || c.id === slug);
    return cat ? `category/${cat.slug}` : 'categories';
  };

  return (
    <div className="space-y-16 pb-20 animate-fadeIn max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* 1. Hero Section (Left: Info, Right: Rotating Globe) */}
      <section className="relative overflow-hidden pt-12 pb-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left column: Text & Search */}
        <div className="lg:col-span-7 text-left space-y-6">
          <div className="inline-flex items-center gap-1.5 bg-slate-100 text-slate-800 text-[11px] font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full border border-slate-200">
            <ShieldCheck className="w-3.5 h-3.5 text-indigo-600" />
            <span>The Global Authority in HR Directories & Trust Rankings</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-[#111111] tracking-tight leading-tight">
            Discover. Compare. Connect with the Best <span className="text-indigo-600">HR Solutions</span>.
          </h1>

          <p className="text-base sm:text-lg text-[#667085] max-w-2xl leading-relaxed">
            Global HR Index helps businesses find trusted HR software and service providers worldwide.
          </p>

          {/* Elegant Capsule Search bar */}
          <form onSubmit={handleSearchSubmit} className="max-w-xl bg-white border-2 border-[#E8E5DC] rounded-full p-1.5 shadow-[0_16px_40px_rgba(17,17,17,0.06)] flex items-center gap-2 focus-within:border-indigo-600 transition-all">
            <Search className="w-5 h-5 text-[#667085] ml-4 shrink-0" />
            <input 
              type="text" 
              placeholder="Search solutions, companies..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-transparent border-none text-[#111111] focus:outline-none text-sm placeholder-gray-400 py-3"
            />
            <button 
              type="submit"
              className="bg-indigo-600 text-white hover:bg-indigo-700 px-7 py-3 rounded-full text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer shrink-0"
            >
              Search
            </button>
          </form>

          {/* Under-search metrics */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 pt-4 text-xs text-[#667085]">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-indigo-600" />
              <div>
                <span className="font-bold text-[#111111]">Trusted & Verified</span>
                <span className="mx-1 text-slate-300">|</span>
                <span>Quality providers</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Globe className="w-4 h-4 text-indigo-600" />
              <div>
                <span className="font-bold text-[#111111]">Global Coverage</span>
                <span className="mx-1 text-slate-300">|</span>
                <span>150+ countries</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-indigo-600" />
              <div>
                <span className="font-bold text-[#111111]">Unbiased Listings</span>
                <span className="mx-1 text-slate-300">|</span>
                <span>Independent reviews</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right column: High-fidelity SVG Globe Graphic */}
        <div className="lg:col-span-5 flex items-center justify-center">
          <div className="relative w-full max-w-[420px] aspect-square flex items-center justify-center p-4">
            <svg viewBox="0 0 500 500" className="w-full h-full text-indigo-600" fill="none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <radialGradient id="globe-glow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#6366F1" stopOpacity="0.15" />
                  <stop offset="70%" stopColor="#4F46E5" stopOpacity="0.04" />
                  <stop offset="100%" stopColor="#312E81" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="grid-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#818CF8" stopOpacity="0.35" />
                  <stop offset="50%" stopColor="#4F46E5" stopOpacity="0.15" />
                  <stop offset="100%" stopColor="#312E81" stopOpacity="0.05" />
                </linearGradient>
              </defs>

              {/* Glowing outer background */}
              <circle cx="250" cy="250" r="230" fill="url(#globe-glow)" />

              {/* Curved globe frame with slower smooth rotation */}
              <g className="animate-spin-slow origin-[250px_250px]">
                {/* Outer boundary rings */}
                <circle cx="250" cy="250" r="200" stroke="url(#grid-grad)" strokeWidth="1" strokeDasharray="3 4" />
                <circle cx="250" cy="250" r="170" stroke="url(#grid-grad)" strokeWidth="0.75" />
                
                {/* Longitudes and Latitudes curved coordinate grid */}
                <ellipse cx="250" cy="250" rx="140" ry="200" stroke="url(#grid-grad)" strokeWidth="0.75" />
                <ellipse cx="250" cy="250" rx="80" ry="200" stroke="url(#grid-grad)" strokeWidth="0.75" strokeDasharray="4 2" />
                <ellipse cx="250" cy="250" rx="200" ry="140" stroke="url(#grid-grad)" strokeWidth="0.75" />
                <ellipse cx="250" cy="250" rx="200" ry="80" stroke="url(#grid-grad)" strokeWidth="0.75" strokeDasharray="4 2" />

                {/* Grid Axes */}
                <path d="M 50 250 L 450 250" stroke="url(#grid-grad)" strokeWidth="0.5" strokeDasharray="2 4" />
                <path d="M 250 50 L 250 450" stroke="url(#grid-grad)" strokeWidth="0.5" strokeDasharray="2 4" />

                {/* Additional curved latitude layers */}
                <path d="M 70 170 Q 250 210 430 170" stroke="url(#grid-grad)" strokeWidth="0.75" fill="none" />
                <path d="M 70 330 Q 250 290 430 330" stroke="url(#grid-grad)" strokeWidth="0.75" fill="none" />
                <path d="M 130 90 Q 250 120 370 90" stroke="url(#grid-grad)" strokeWidth="0.75" fill="none" />
                <path d="M 130 410 Q 250 380 370 410" stroke="url(#grid-grad)" strokeWidth="0.75" fill="none" />

                {/* Overlay Network connection paths */}
                <path d="M 150 160 L 250 170 L 350 160" stroke="url(#grid-grad)" strokeWidth="0.75" fill="none" />
                <path d="M 170 250 L 250 250 L 330 250" stroke="url(#grid-grad)" strokeWidth="0.75" fill="none" />
                <path d="M 140 310 L 250 330 L 360 310" stroke="url(#grid-grad)" strokeWidth="0.75" fill="none" />
                <path d="M 250 170 L 250 250 L 250 330" stroke="url(#grid-grad)" strokeWidth="0.75" fill="none" />

                {/* Visual Intersecting connection nodes */}
                <circle cx="250" cy="50" r="4.5" className="fill-indigo-600 animate-pulse" />
                <circle cx="110" cy="110" r="4" className="fill-indigo-500" />
                <circle cx="390" cy="110" r="4" className="fill-indigo-600" />
                <circle cx="250" cy="170" r="4" className="fill-indigo-500" />
                <circle cx="170" cy="250" r="5" className="fill-indigo-600 animate-pulse" />
                <circle cx="330" cy="250" r="4" className="fill-indigo-500" />
                <circle cx="250" cy="330" r="4" className="fill-indigo-500" />
                <circle cx="110" cy="390" r="4" className="fill-indigo-500" />
                <circle cx="390" cy="390" r="4.5" className="fill-indigo-600" />
                
                <circle cx="150" cy="160" r="4" className="fill-indigo-400" />
                <circle cx="350" cy="160" r="4" className="fill-indigo-500" />
                <circle cx="140" cy="310" r="4" className="fill-indigo-600" />
                <circle cx="360" cy="310" r="4" className="fill-indigo-500" />
                <circle cx="250" cy="250" r="5.5" className="fill-indigo-700 animate-pulse" />
              </g>
            </svg>
          </div>
        </div>
      </section>

      {/* 2. Horizontal Stats Banner (Centered container) */}
      <section className="bg-white border border-[#E8E5DC] rounded-3xl shadow-sm p-6 sm:p-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 divide-y sm:divide-y-0 lg:divide-x divide-slate-100">
          
          {/* Stat 1 */}
          <div className="flex items-center gap-4 justify-start sm:justify-center lg:justify-start lg:pl-4 first:pl-0">
            <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
              <Building className="w-5 h-5" />
            </div>
            <div className="text-left">
              <div className="text-2xl font-black text-[#111111] leading-none">12,500+</div>
              <div className="text-xs font-bold text-slate-800 mt-1">Companies Listed</div>
              <div className="text-[10px] text-slate-400">Across 150+ countries</div>
            </div>
          </div>

          {/* Stat 2 */}
          <div className="flex items-center gap-4 justify-start sm:justify-center lg:justify-start lg:pl-6 pt-6 sm:pt-0">
            <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
              <Layers className="w-5 h-5" />
            </div>
            <div className="text-left">
              <div className="text-2xl font-black text-[#111111] leading-none">350+</div>
              <div className="text-xs font-bold text-slate-800 mt-1">Solution Categories</div>
              <div className="text-[10px] text-slate-400">Covering every HR need</div>
            </div>
          </div>

          {/* Stat 3 */}
          <div className="flex items-center gap-4 justify-start sm:justify-center lg:justify-start lg:pl-6 pt-6 sm:pt-0">
            <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
              <Star className="w-5 h-5 fill-indigo-600 text-indigo-600" />
            </div>
            <div className="text-left">
              <div className="text-2xl font-black text-[#111111] leading-none">8,000+</div>
              <div className="text-xs font-bold text-slate-800 mt-1">Verified Reviews</div>
              <div className="text-[10px] text-slate-400">From real users</div>
            </div>
          </div>

          {/* Stat 4 */}
          <div className="flex items-center gap-4 justify-start sm:justify-center lg:justify-start lg:pl-6 pt-6 sm:pt-0">
            <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
              <Users className="w-5 h-5" />
            </div>
            <div className="text-left">
              <div className="text-2xl font-black text-[#111111] leading-none">250K+</div>
              <div className="text-xs font-bold text-slate-800 mt-1">Monthly Visitors</div>
              <div className="text-[10px] text-slate-400">HR leaders trust us</div>
            </div>
          </div>

        </div>
      </section>

      {/* 3. Browse by Category */}
      <section className="space-y-8">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-[#111111] tracking-tight">Browse by Category</h2>
          <p className="text-xs text-[#667085] mt-2">Select a core segment to discover, evaluate and source best-performing partners.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-4">
          
          {/* Card 1: Talent Acquisition */}
          <div 
            onClick={() => setView(getCategoryUrl('recruitment-agencies'))}
            className="bg-white border border-[#E8E5DC] rounded-2xl p-5 hover:shadow-md hover:border-indigo-600 hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col justify-between group"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-4 group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-300">
                <Users className="w-5 h-5" />
              </div>
              <h3 className="font-extrabold text-[#111111] text-sm group-hover:text-indigo-600 transition-colors leading-tight">
                Talent Acquisition
              </h3>
              <p className="text-[11px] text-[#667085] mt-1.5 leading-snug">
                Find, attract & hire top talent
              </p>
            </div>
          </div>

          {/* Card 2: HR Management */}
          <div 
            onClick={() => setView(getCategoryUrl('hris-software'))}
            className="bg-white border border-[#E8E5DC] rounded-2xl p-5 hover:shadow-md hover:border-indigo-600 hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col justify-between group"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-4 group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-300">
                <Briefcase className="w-5 h-5" />
              </div>
              <h3 className="font-extrabold text-[#111111] text-sm group-hover:text-indigo-600 transition-colors leading-tight">
                HR Management
              </h3>
              <p className="text-[11px] text-[#667085] mt-1.5 leading-snug">
                Core HR & workforce management
              </p>
            </div>
          </div>

          {/* Card 3: Payroll & Benefits */}
          <div 
            onClick={() => setView(getCategoryUrl('payroll-software'))}
            className="bg-white border border-[#E8E5DC] rounded-2xl p-5 hover:shadow-md hover:border-indigo-600 hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col justify-between group"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-4 group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-300">
                <DollarSign className="w-5 h-5" />
              </div>
              <h3 className="font-extrabold text-[#111111] text-sm group-hover:text-indigo-600 transition-colors leading-tight">
                Payroll & Benefits
              </h3>
              <p className="text-[11px] text-[#667085] mt-1.5 leading-snug">
                Payroll, benefits & compensation
              </p>
            </div>
          </div>

          {/* Card 4: Performance Management */}
          <div 
            onClick={() => setView(getCategoryUrl('performance-management-software'))}
            className="bg-white border border-[#E8E5DC] rounded-2xl p-5 hover:shadow-md hover:border-indigo-600 hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col justify-between group"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-4 group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-300">
                <Landmark className="w-5 h-5" />
              </div>
              <h3 className="font-extrabold text-[#111111] text-sm group-hover:text-indigo-600 transition-colors leading-tight">
                Performance
              </h3>
              <p className="text-[11px] text-[#667085] mt-1.5 leading-snug">
                Track, evaluate & improve performance
              </p>
            </div>
          </div>

          {/* Card 5: Learning & Development */}
          <div 
            onClick={() => setView(getCategoryUrl('hr-consulting-firms'))}
            className="bg-white border border-[#E8E5DC] rounded-2xl p-5 hover:shadow-md hover:border-indigo-600 hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col justify-between group"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-4 group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-300">
                <GraduationCap className="w-5 h-5" />
              </div>
              <h3 className="font-extrabold text-[#111111] text-sm group-hover:text-indigo-600 transition-colors leading-tight">
                Learning & Dev
              </h3>
              <p className="text-[11px] text-[#667085] mt-1.5 leading-snug">
                Upskill teams & drive growth
              </p>
            </div>
          </div>

          {/* Card 6: Employee Experience */}
          <div 
            onClick={() => setView(getCategoryUrl('employer-branding-agencies'))}
            className="bg-white border border-[#E8E5DC] rounded-2xl p-5 hover:shadow-md hover:border-indigo-600 hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col justify-between group"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-4 group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-300">
                <Heart className="w-5 h-5" />
              </div>
              <h3 className="font-extrabold text-[#111111] text-sm group-hover:text-indigo-600 transition-colors leading-tight">
                Employee Exp
              </h3>
              <p className="text-[11px] text-[#667085] mt-1.5 leading-snug">
                Engagement, wellbeing & culture
              </p>
            </div>
          </div>

          {/* Card 7: View All Categories */}
          <div 
            onClick={() => setView('categories')}
            className="bg-indigo-50/50 border border-indigo-100 rounded-2xl p-5 hover:shadow-md hover:border-indigo-600 hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col justify-between group"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center mb-4 group-hover:bg-indigo-700 transition-colors duration-300">
                <Layers className="w-5 h-5" />
              </div>
              <h3 className="font-extrabold text-indigo-700 text-sm group-hover:text-indigo-900 transition-colors leading-tight">
                View All
              </h3>
              <p className="text-[11px] text-indigo-600 mt-1.5 leading-snug">
                Explore 350+ software categories
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* 4. Featured HR Solutions */}
      <section className="space-y-6 pt-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-extrabold text-[#111111] tracking-tight">Featured HR Solutions</h2>
          <button 
            onClick={() => setView('companies')}
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-indigo-600 hover:text-indigo-800 hover:gap-2 transition-all cursor-pointer"
          >
            <span>View all solutions</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
          {featuredCompanies.map(co => {
            const rating = getCompanyAverageRating(co.id);
            const categoryName = categories.find(cat => cat.id === co.main_category_id)?.name || 'HR Solution';
            const tier = co.target_customers?.[0] || 'Enterprise';

            return (
              <div 
                key={co.id}
                onClick={() => setView(`company/${co.slug}`)}
                className="bg-white border border-[#E8E5DC] rounded-2xl p-4 hover:shadow-md hover:border-indigo-600 hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col justify-between h-full group"
              >
                <div className="space-y-3">
                  
                  {/* Top info row */}
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-lg bg-indigo-50 border border-indigo-100 text-[#111111] font-bold flex items-center justify-center shrink-0 text-xs group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-300">
                      {co.logo_url || co.name.substring(0, 2)}
                    </div>
                    <div className="min-w-0 text-left">
                      <h3 className="font-extrabold text-xs text-[#111111] truncate leading-tight group-hover:text-indigo-600 transition-colors">
                        {co.name}
                      </h3>
                      <div className="flex items-center gap-1 mt-0.5">
                        <RatingStars rating={rating} size="xs" />
                        <span className="text-[10px] font-bold text-[#111111]">{rating.toFixed(1)}</span>
                      </div>
                    </div>
                  </div>

                </div>

                {/* Bottom details row */}
                <div className="mt-4 pt-3 border-t border-[#F1EFE9] flex items-center justify-between gap-1">
                  <span className="text-[9px] font-bold text-[#667085] truncate uppercase tracking-wider">
                    {categoryName}
                  </span>
                  <span className="bg-indigo-50 text-indigo-700 text-[8px] font-black uppercase tracking-wider px-1.5 py-0.5 rounded">
                    {tier}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. Why Global HR Index? */}
      <section className="space-y-8 pt-4">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-[#111111] tracking-tight">Why Global HR Index?</h2>
          <p className="text-xs text-[#667085] mt-2">The world's leading, anti-bias verification registry for strategic vendor selection.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* Box 1 */}
          <div className="bg-white border border-[#E8E5DC] rounded-2xl p-6 text-left space-y-4">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <Search className="w-5 h-5" />
            </div>
            <div className="space-y-1.5">
              <h3 className="font-extrabold text-[#111111] text-base">Discover with Confidence</h3>
              <p className="text-xs text-[#667085] leading-relaxed">
                Find the right HR solutions with detailed insights and real, verified administrative reviews.
              </p>
            </div>
          </div>

          {/* Box 2 */}
          <div className="bg-white border border-[#E8E5DC] rounded-2xl p-6 text-left space-y-4">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <Scale className="w-5 h-5" />
            </div>
            <div className="space-y-1.5">
              <h3 className="font-extrabold text-[#111111] text-base">Compare with Clarity</h3>
              <p className="text-xs text-[#667085] leading-relaxed">
                Side-by-side technical and operational comparisons help you choose the best organizational fit.
              </p>
            </div>
          </div>

          {/* Box 3 */}
          <div className="bg-white border border-[#E8E5DC] rounded-2xl p-6 text-left space-y-4">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <Users className="w-5 h-5" />
            </div>
            <div className="space-y-1.5">
              <h3 className="font-extrabold text-[#111111] text-base">Connect with Ease</h3>
              <p className="text-xs text-[#667085] leading-relaxed">
                Reach out to trusted providers, unlock transparent pricing catalogs, and make smarter decisions.
              </p>
            </div>
          </div>

          {/* Box 4 */}
          <div className="bg-white border border-[#E8E5DC] rounded-2xl p-6 text-left space-y-4">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <Award className="w-5 h-5" />
            </div>
            <div className="space-y-1.5">
              <h3 className="font-extrabold text-[#111111] text-base">Always Independent</h3>
              <p className="text-xs text-[#667085] leading-relaxed">
                We are completely vendor-neutral, 100-point algorithm-driven, and committed to transparency.
              </p>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
};

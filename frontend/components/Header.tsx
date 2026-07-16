import React, { useState, useMemo, useEffect, useRef } from 'react';
import { useApp } from '../AppContext';
import { UserRole } from '../../shared/types';
import { 
  Menu, X, ShieldAlert, Award, Star, Library, Landmark, User as UserIcon, 
  LayoutDashboard, Settings2, Plus, ArrowRight, Search, Building, Folder, 
  ChevronDown, BookOpen, Layers, CheckCircle, TrendingUp, HelpCircle, FileText,
  Bookmark, ShieldCheck, Scale, BarChart2, Megaphone
} from 'lucide-react';

interface HeaderProps {
  currentView: string;
  setView: (view: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentView, setView }) => {
  const { currentUser, setCurrentUser, switchUserRole, availableRoles, companies, categories, rankings, badges, blogPosts, vendorArticles } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showRoleDropdown, setShowRoleDropdown] = useState(false);

  // Dropdown states for Desktop Navbar
  const [activeDropdown, setActiveDropdown] = useState<'categories' | 'rankings' | 'insights' | 'badges' | null>(null);
  const dropdownTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Accordion states for Mobile Hamburger Menu
  const [mobileAccordions, setMobileAccordions] = useState({
    categories: false,
    rankings: false,
    insights: false,
    badges: false
  });

  // Search states
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [selectedResultIndex, setSelectedResultIndex] = useState(-1);
  const searchContainerRef = useRef<HTMLDivElement>(null);

  // Dropdown menu definitions matching the requested list
  const dropdownMenus = {
    categories: [
      { name: 'HR Software Vertical', slug: 'categories', description: 'Complete SaaS software lists', icon: Settings2 },
      { name: 'Recruitment Agencies', slug: 'category/recruitment-agencies', description: 'Top technical & executive recruiters', icon: Building },
      { name: 'Payroll Software', slug: 'category/payroll-software', description: 'Automated tax & pay compliance', icon: CheckCircle },
      { name: 'ATS Platforms', slug: 'category/ats-software', description: 'Applicant tracking & hiring systems', icon: Layers },
      { name: 'HRIS Platforms', slug: 'category/hris-software', description: 'Central personnel directory software', icon: Landmark },
      { name: 'Employer Branding Agencies', slug: 'category/employer-branding-agencies', description: 'Talent attraction experts', icon: TrendingUp },
      { name: 'EOR Providers', slug: 'category/eor-providers', description: 'Employer of Record international hiring', icon: ShieldCheck },
      { name: 'Staffing Companies', slug: 'category/staffing-companies', description: 'Flexible contracting solutions', icon: UsersIcon }
    ],
    rankings: [
      { name: 'Global Rankings 2026', slug: 'rankings', description: 'World-wide elite performance review', icon: Star },
      { name: 'Country Rankings', slug: 'rankings', description: 'United States & localized recruiting leaders', icon: Landmark },
      { name: 'Annual HR Tech Awards', slug: 'rankings', description: 'Top HR lists of the calendar year', icon: Award },
      { name: 'Top HR Software List', slug: 'rankings/global-hr-software', description: 'Vetted list of HRIS software leaders', icon: CheckCircle },
      { name: 'Top Recruitment List', slug: 'rankings/us-recruitment-agencies', description: 'Highest score recruiting firms', icon: UsersIcon },
      { name: 'Ranking Methodology', slug: 'reviews-policy', description: 'How our proprietary index measures quality', icon: Scale }
    ],
    insights: [
      { name: 'HR Software Guides', slug: 'resources', description: 'In-depth procurement tutorials', icon: FileText },
      { name: 'Recruitment Guides', slug: 'resources', description: 'Candidate sourcing cheat sheets', icon: BookOpen },
      { name: 'Payroll & HRIS Guides', slug: 'resources', description: 'Regulatory withholdings breakdowns', icon: CheckCircle },
      { name: 'Employer Branding Tips', slug: 'resources', description: 'Improving application CTR', icon: TrendingUp },
      { name: 'HR Tech Trends 2026', slug: 'resources', description: 'Global HR research & industry trends index', icon: ActivityIcon }
    ],
    badges: [
      { name: 'Trust Badge Overview', slug: 'badges', description: 'The certification program parameters', icon: Award },
      { name: 'Verified HR Website Badge', slug: 'badges', description: 'Assigned on domain checks', icon: CheckCircle },
      { name: 'Top HR Company Badges', slug: 'badges', description: 'Awarded to top 10 scoring listings', icon: Star },
      { name: 'Badge Verification Portal', slug: 'badges', description: 'Check cryptographic verification codes', icon: ShieldCheck }
    ]
  };

  // Custom helper to render small icon inside dropdown without importing other lucide components
  function UsersIcon(props: any) {
    return (
      <svg {...props} className={props.className || "w-4 h-4"} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    );
  }

  function ActivityIcon(props: any) {
    return (
      <svg {...props} className={props.className || "w-4 h-4"} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    );
  }

  // Handle Hover actions for desktop menus
  const handleDropdownMouseEnter = (menu: 'categories' | 'rankings' | 'insights' | 'badges') => {
    if (dropdownTimeoutRef.current) {
      clearTimeout(dropdownTimeoutRef.current);
    }
    setActiveDropdown(menu);
  };

  const handleDropdownMouseLeave = () => {
    dropdownTimeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 150);
  };

  useEffect(() => {
    return () => {
      if (dropdownTimeoutRef.current) {
        clearTimeout(dropdownTimeoutRef.current);
      }
    };
  }, []);

  // Multi-model search query mechanism
  const filteredResults = useMemo(() => {
    if (!searchQuery.trim()) return { categories: [], companies: [], rankings: [], badges: [], insights: [] };
    const query = searchQuery.toLowerCase().trim();
    
    const matchedCompanies = companies.filter(c => 
      c.status === 'Approved' && (
        c.name.toLowerCase().includes(query) ||
        (c.description && c.description.toLowerCase().includes(query)) ||
        (c.city && c.city.toLowerCase().includes(query)) ||
        (c.country && c.country.toLowerCase().includes(query))
      )
    );
    
    const matchedCategories = categories.filter(cat => 
      cat.name.toLowerCase().includes(query) ||
      (cat.description && cat.description.toLowerCase().includes(query))
    );

    const matchedRankings = rankings.filter(r =>
      r.title.toLowerCase().includes(query) ||
      (r.description && r.description.toLowerCase().includes(query))
    );

    const matchedBadges = badges.filter(b =>
      b.name.toLowerCase().includes(query) ||
      (b.description && b.description.toLowerCase().includes(query))
    );

    const matchedInsights = [
      ...blogPosts.map(bp => ({ id: bp.id, title: bp.title, slug: bp.slug, type: 'blog' as const, author: bp.author })),
      ...vendorArticles.filter(va => va.status === 'Published').map(va => ({ id: va.id, title: va.title, slug: va.slug, type: 'article' as const, author: va.author }))
    ].filter(i => i.title.toLowerCase().includes(query));

    return {
      categories: matchedCategories.slice(0, 3),
      companies: matchedCompanies.slice(0, 4),
      rankings: matchedRankings.slice(0, 3),
      badges: matchedBadges.slice(0, 3),
      insights: matchedInsights.slice(0, 3)
    };
  }, [searchQuery, companies, categories, rankings, badges, blogPosts, vendorArticles]);

  // Flattened results with distinctive metadata and layout fields
  const flatResults = useMemo(() => {
    const list: { type: 'category' | 'company' | 'ranking' | 'badge' | 'insight'; id: string; name: string; slug: string; subText?: string; extra?: string }[] = [];
    
    filteredResults.categories.forEach(cat => {
      list.push({ type: 'category', id: cat.id, name: cat.name, slug: `category/${cat.slug}`, subText: cat.description || 'Vetted Vertical Listing Directory' });
    });

    filteredResults.companies.forEach(co => {
      list.push({ type: 'company', id: co.id, name: co.name, slug: `company/${co.slug}`, subText: co.description || `${co.city}, ${co.country}`, extra: co.pricing_model });
    });

    filteredResults.rankings.forEach(r => {
      list.push({ type: 'ranking', id: r.id, name: r.title, slug: `rankings/${r.slug}`, subText: r.description || 'Performance Review Matrix' });
    });

    filteredResults.badges.forEach(b => {
      list.push({ type: 'badge', id: b.id, name: b.name, slug: 'badges', subText: b.description || 'Verification Certifications' });
    });

    filteredResults.insights.forEach(i => {
      list.push({ type: 'insight', id: i.id, name: i.title, slug: `resources/${i.slug}`, subText: `Insight article by ${i.author}` });
    });

    return list;
  }, [filteredResults]);

  const handleSelectResult = (item: { type: string; slug: string }) => {
    setView(item.slug);
    setSearchQuery('');
    setIsSearchFocused(false);
    setSelectedResultIndex(-1);
    setMobileMenuOpen(false);
  };

  // Keyboard accessibility
  const handleInputKeyDown = (e: React.KeyboardEvent) => {
    if (flatResults.length === 0) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedResultIndex(prev => (prev + 1) % flatResults.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedResultIndex(prev => (prev - 1 + flatResults.length) % flatResults.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (selectedResultIndex >= 0 && selectedResultIndex < flatResults.length) {
        handleSelectResult(flatResults[selectedResultIndex]);
      } else {
        handleSelectResult(flatResults[0]);
      }
    }
  };

  useEffect(() => {
    setSelectedResultIndex(-1);
  }, [searchQuery]);

  // Click outside listener to collapse panels
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(event.target as Node)) {
        setIsSearchFocused(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsSearchFocused(false);
        setSelectedResultIndex(-1);
      }
      
      if (event.key === '/' && 
          document.activeElement?.tagName !== 'INPUT' && 
          document.activeElement?.tagName !== 'TEXTAREA') {
        event.preventDefault();
        setIsSearchFocused(true);
        const input = searchContainerRef.current?.querySelector('input');
        input?.focus();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200">
      {/* Superuser Role simulation panel */}
      <div className="bg-slate-900 text-slate-300 py-2.5 px-6 text-xs font-mono flex flex-wrap items-center justify-between gap-2 z-50 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <span className="text-slate-400">Enterprise Demo Workspace:</span>
          <span className="text-indigo-400 font-bold">LIVE_SANDBOX_ACTIVE</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-indigo-300 font-bold text-[11px] tracking-wider uppercase">Active Persona: {currentUser.role}</span>
          <div className="relative">
            <button 
              onClick={() => setShowRoleDropdown(!showRoleDropdown)}
              className="bg-slate-800 hover:bg-slate-700 text-slate-200 py-1.5 px-3 rounded-lg text-xs flex items-center gap-1.5 cursor-pointer font-bold border border-slate-700 transition-colors"
            >
              <UserIcon className="w-3.5 h-3.5 text-indigo-400" />
              <span>Access Persona</span>
              <span className="text-[10px] text-slate-400">▼</span>
            </button>
            {showRoleDropdown && (
              <div className="absolute right-0 mt-2 w-64 bg-white border border-slate-200 rounded-xl shadow-xl py-2 text-slate-900 z-[100] text-left">
                <div className="px-3 py-1.5 border-b border-slate-100 text-[10px] uppercase tracking-wider font-bold text-slate-400">
                  Delegate Admin Workspace Access
                </div>
                {availableRoles.map(item => (
                  <button
                    key={item.label}
                    onClick={() => {
                      switchUserRole(item.role);
                      if (item.label.includes('Premium')) {
                        setCurrentUser({
                          id: 'user-vendor-2',
                          name: 'PayRollio Co.',
                          email: 'anjali@payrollio.example.com',
                          role: 'Company User',
                          companyId: 'co-2',
                          created_at: new Date().toISOString()
                        });
                      } else if (item.label.includes('Free')) {
                        setCurrentUser({
                          id: 'user-vendor-1',
                          name: 'TalentLanka Solutions Co.',
                          email: 'growthmarketing@intalent.asia',
                          role: 'Company User',
                          companyId: 'co-1',
                          created_at: new Date().toISOString()
                        });
                      }
                      setShowRoleDropdown(false);
                    }}
                    className={`w-full text-left px-4 py-2.5 text-xs flex flex-col hover:bg-slate-50 transition-colors cursor-pointer ${
                      currentUser.role === item.role && currentUser.email === item.email ? 'bg-slate-50 font-bold text-indigo-600' : ''
                    }`}
                  >
                    <span className="font-semibold text-slate-900">{item.label}</span>
                    <span className="text-[10px] text-slate-500 font-mono">{item.email}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Brand Logo */}
          <div className="flex items-center gap-8">
            <button 
              onClick={() => { setView('home'); setMobileMenuOpen(false); }}
              className="flex items-center gap-3 group cursor-pointer"
            >
              <div className="w-8 h-8 bg-indigo-600 rounded-sm transform rotate-45 flex items-center justify-center shadow-lg shadow-indigo-100 group-hover:scale-105 transition-transform">
                <div className="w-4 h-4 bg-white transform -rotate-12"></div>
              </div>
              <div className="text-left">
                <span className="font-extrabold text-lg tracking-tight text-slate-900 uppercase">HR Index</span>
                <span className="block text-[9px] uppercase font-mono tracking-widest text-slate-400 font-semibold leading-none">Parallel Registry</span>
              </div>
            </button>

            {/* Desktop Navigation with dropdown menus */}
            <nav className="hidden md:flex items-center gap-1.5 z-50">
              
              {/* Home button */}
              <button
                onClick={() => setView('home')}
                className={`px-3 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  currentView === 'home'
                    ? 'bg-indigo-50 text-indigo-700 font-extrabold' 
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                Home
              </button>
              
              {/* Directories Dropdown */}
              <div 
                className="relative"
                onMouseEnter={() => handleDropdownMouseEnter('categories')}
                onMouseLeave={handleDropdownMouseLeave}
              >
                <button
                  onClick={() => setView('categories')}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                    currentView === 'categories' || currentView === 'category'
                      ? 'bg-indigo-50 text-indigo-700' 
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  <span>Directories</span>
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${activeDropdown === 'categories' ? 'rotate-180 text-indigo-600' : ''}`} />
                </button>
                {activeDropdown === 'categories' && (
                  <div className="absolute top-full left-0 mt-1 w-96 bg-white border border-slate-200 rounded-xl shadow-2xl py-3.5 grid grid-cols-1 gap-1 z-50 animate-fadeIn">
                    <div className="px-4 pb-2 border-b border-slate-100 mb-1.5 flex justify-between items-center">
                      <span className="text-[10px] font-extrabold tracking-widest text-slate-400 uppercase font-mono">HR Directory Verticals</span>
                      <button onClick={() => { setView('categories'); setActiveDropdown(null); }} className="text-[10px] text-indigo-600 font-semibold hover:underline">View All &rarr;</button>
                    </div>
                    <div className="max-h-[380px] overflow-y-auto px-1.5 space-y-0.5">
                      {dropdownMenus.categories.map(subItem => {
                        const Icon = subItem.icon;
                        return (
                          <button
                            key={subItem.name}
                            onClick={() => { setView(subItem.slug); setActiveDropdown(null); }}
                            className="w-full text-left px-3.5 py-2 hover:bg-slate-50 rounded-lg flex items-start gap-3 transition-colors cursor-pointer group"
                          >
                            <div className="p-1.5 bg-slate-50 text-slate-500 rounded-lg group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-colors">
                              <Icon className="w-4 h-4" />
                            </div>
                            <div>
                              <div className="text-xs font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">{subItem.name}</div>
                              <div className="text-[10px] text-slate-400 font-medium truncate w-64">{subItem.description}</div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              {/* Rankings Dropdown */}
              <div 
                className="relative"
                onMouseEnter={() => handleDropdownMouseEnter('rankings')}
                onMouseLeave={handleDropdownMouseLeave}
              >
                <button
                  onClick={() => setView('rankings')}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                    currentView === 'rankings'
                      ? 'bg-indigo-50 text-indigo-700' 
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  <span>Rankings</span>
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${activeDropdown === 'rankings' ? 'rotate-180 text-indigo-600' : ''}`} />
                </button>
                {activeDropdown === 'rankings' && (
                  <div className="absolute top-full left-0 mt-1 w-96 bg-white border border-slate-200 rounded-xl shadow-2xl py-3.5 grid grid-cols-1 gap-1 z-50 animate-fadeIn">
                    <div className="px-4 pb-2 border-b border-slate-100 mb-1.5">
                      <span className="text-[10px] font-extrabold tracking-widest text-slate-400 uppercase font-mono">Performance Audits 2026</span>
                    </div>
                    <div className="px-1.5 space-y-0.5">
                      {dropdownMenus.rankings.map(subItem => {
                        const Icon = subItem.icon;
                        return (
                          <button
                            key={subItem.name}
                            onClick={() => { setView(subItem.slug); setActiveDropdown(null); }}
                            className="w-full text-left px-3.5 py-2 hover:bg-slate-50 rounded-lg flex items-start gap-3 transition-colors cursor-pointer group"
                          >
                            <div className="p-1.5 bg-slate-50 text-slate-500 rounded-lg group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-colors">
                              <Icon className="w-4 h-4" />
                            </div>
                            <div>
                              <div className="text-xs font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">{subItem.name}</div>
                              <div className="text-[10px] text-slate-400 font-medium">{subItem.description}</div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              {/* Insights Dropdown */}
              <div 
                className="relative"
                onMouseEnter={() => handleDropdownMouseEnter('insights')}
                onMouseLeave={handleDropdownMouseLeave}
              >
                <button
                  onClick={() => setView('resources')}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                    currentView === 'resources'
                      ? 'bg-indigo-50 text-indigo-700' 
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  <span>Insights</span>
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${activeDropdown === 'insights' ? 'rotate-180 text-indigo-600' : ''}`} />
                </button>
                {activeDropdown === 'insights' && (
                  <div className="absolute top-full left-0 mt-1 w-96 bg-white border border-slate-200 rounded-xl shadow-2xl py-3.5 grid grid-cols-1 gap-1 z-50 animate-fadeIn">
                    <div className="px-4 pb-2 border-b border-slate-100 mb-1.5">
                      <span className="text-[10px] font-extrabold tracking-widest text-slate-400 uppercase font-mono">Procurement Resources</span>
                    </div>
                    <div className="px-1.5 space-y-0.5">
                      {dropdownMenus.insights.map(subItem => {
                        const Icon = subItem.icon;
                        return (
                          <button
                            key={subItem.name}
                            onClick={() => { setView(subItem.slug); setActiveDropdown(null); }}
                            className="w-full text-left px-3.5 py-2 hover:bg-slate-50 rounded-lg flex items-start gap-3 transition-colors cursor-pointer group"
                          >
                            <div className="p-1.5 bg-slate-50 text-slate-500 rounded-lg group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-colors">
                              <Icon className="w-4 h-4" />
                            </div>
                            <div>
                              <div className="text-xs font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">{subItem.name}</div>
                              <div className="text-[10px] text-slate-400 font-medium">{subItem.description}</div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              {/* Trust Badges Dropdown */}
              <div 
                className="relative"
                onMouseEnter={() => handleDropdownMouseEnter('badges')}
                onMouseLeave={handleDropdownMouseLeave}
              >
                <button
                  onClick={() => setView('badges')}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                    currentView === 'badges'
                      ? 'bg-indigo-50 text-indigo-700' 
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  <span>Badges</span>
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${activeDropdown === 'badges' ? 'rotate-180 text-indigo-600' : ''}`} />
                </button>
                {activeDropdown === 'badges' && (
                  <div className="absolute top-full left-0 mt-1 w-96 bg-white border border-slate-200 rounded-xl shadow-2xl py-3.5 grid grid-cols-1 gap-1 z-50 animate-fadeIn">
                    <div className="px-4 pb-2 border-b border-slate-100 mb-1.5">
                      <span className="text-[10px] font-extrabold tracking-widest text-slate-400 uppercase font-mono">Certification Badges</span>
                    </div>
                    <div className="px-1.5 space-y-0.5">
                      {dropdownMenus.badges.map(subItem => {
                        const Icon = subItem.icon;
                        return (
                          <button
                            key={subItem.name}
                            onClick={() => { setView(subItem.slug); setActiveDropdown(null); }}
                            className="w-full text-left px-3.5 py-2 hover:bg-slate-50 rounded-lg flex items-start gap-3 transition-colors cursor-pointer group"
                          >
                            <div className="p-1.5 bg-slate-50 text-slate-500 rounded-lg group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-colors">
                              <Icon className="w-4 h-4" />
                            </div>
                            <div>
                              <div className="text-xs font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">{subItem.name}</div>
                              <div className="text-[10px] text-slate-400 font-medium">{subItem.description}</div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              {/* Compare Click button */}
              <button
                onClick={() => setView('compare')}
                className={`px-3 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  currentView === 'compare'
                    ? 'bg-indigo-600 text-white shadow-md' 
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                Compare
              </button>

              {/* Pricing Click button */}
              <button
                onClick={() => setView('pricing')}
                className={`px-3 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  currentView === 'pricing'
                    ? 'bg-indigo-600 text-white shadow-md' 
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                Pricing
              </button>

              {/* Claim My Business button */}
              <button
                onClick={() => setView('claim')}
                className={`px-3 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  currentView === 'claim'
                    ? 'bg-indigo-50 text-indigo-700 font-extrabold' 
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                Claim My Business
              </button>

              {/* Advertise button */}
              <button
                onClick={() => setView('advertise')}
                className={`px-3 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  currentView === 'advertise'
                    ? 'bg-indigo-50 text-indigo-700 font-extrabold' 
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                Advertise
              </button>

            </nav>
          </div>

          {/* Improved Wider Navbar Search Bar */}
          <div ref={searchContainerRef} className="relative flex-1 max-w-sm lg:max-w-md xl:max-w-lg mx-6 hidden md:block">
            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
              <input
                type="text"
                placeholder="Search companies, categories, resources, rankings... (Press /)"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setIsSearchFocused(true)}
                onKeyDown={handleInputKeyDown}
                className="w-full pl-10 pr-10 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-600 focus:bg-white transition-all text-slate-900 placeholder:text-slate-400 shadow-inner"
              />
              {searchQuery ? (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-0.5 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              ) : (
                <kbd className="absolute right-3 top-1/2 -translate-y-1/2 hidden lg:inline-flex h-4.5 select-none items-center gap-0.5 rounded border border-slate-200 bg-white px-2 font-mono text-[9px] font-bold text-slate-400 leading-none">
                  /
                </kbd>
              )}
            </div>

            {/* Custom wider, modern suggestion popover with distinctive categorization */}
            {isSearchFocused && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-slate-200 rounded-xl shadow-2xl overflow-hidden z-[100] animate-fadeIn flex flex-col max-h-[500px]">
                
                {/* Statistics header */}
                <div className="px-4 py-2.5 bg-slate-50 border-b border-slate-100 flex items-center justify-between text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">
                  <span>Vetted Sourcing Index search</span>
                  <span>{searchQuery ? `${flatResults.length} matches` : 'popular recommendations'}</span>
                </div>

                <div className="overflow-y-auto p-2 space-y-3">
                  {!searchQuery.trim() ? (
                    // Default Command suggestions list
                    <div>
                      <div className="px-2.5 py-1 text-[9px] font-extrabold text-slate-400 uppercase tracking-wider font-mono">Suggested Directories</div>
                      <div className="grid grid-cols-2 gap-1 p-1">
                        <button onClick={() => handleSelectResult({ type: 'cat', slug: 'category/payroll-software' })} className="text-left px-3 py-2 bg-slate-50 hover:bg-indigo-50 hover:text-indigo-700 text-slate-700 font-semibold text-xs rounded-lg transition-colors flex items-center gap-2"><CheckCircle className="w-3.5 h-3.5 text-indigo-500" /> Payroll Software</button>
                        <button onClick={() => handleSelectResult({ type: 'cat', slug: 'category/recruitment-agencies' })} className="text-left px-3 py-2 bg-slate-50 hover:bg-indigo-50 hover:text-indigo-700 text-slate-700 font-semibold text-xs rounded-lg transition-colors flex items-center gap-2"><Building className="w-3.5 h-3.5 text-indigo-500" /> Sourcing Agencies</button>
                        <button onClick={() => handleSelectResult({ type: 'cat', slug: 'category/eor-providers' })} className="text-left px-3 py-2 bg-slate-50 hover:bg-indigo-50 hover:text-indigo-700 text-slate-700 font-semibold text-xs rounded-lg transition-colors flex items-center gap-2"><ShieldCheck className="w-3.5 h-3.5 text-indigo-500" /> EOR Providers</button>
                        <button onClick={() => handleSelectResult({ type: 'cat', slug: 'category/ats-software' })} className="text-left px-3 py-2 bg-slate-50 hover:bg-indigo-50 hover:text-indigo-700 text-slate-700 font-semibold text-xs rounded-lg transition-colors flex items-center gap-2"><Layers className="w-3.5 h-3.5 text-indigo-500" /> ATS Sourcing</button>
                      </div>
                    </div>
                  ) : flatResults.length === 0 ? (
                    <div className="py-8 px-4 text-center text-slate-500 text-xs">
                      <Search className="w-8 h-8 text-slate-300 mx-auto mb-2.5" />
                      <p className="font-bold">No vetted records match &ldquo;{searchQuery}&rdquo;</p>
                      <p className="text-[10px] text-slate-400 mt-1">Try other search keys like "Northbridge", "Payroll", or "Recruitment"</p>
                    </div>
                  ) : (
                    <div className="space-y-3.5">
                      {/* 1. Category matches */}
                      {filteredResults.categories.length > 0 && (
                        <div>
                          <div className="px-2.5 py-1 text-[9px] font-extrabold text-slate-400 uppercase tracking-wider font-mono">Matching Categories</div>
                          <div className="space-y-0.5">
                            {filteredResults.categories.map(cat => {
                              const fIndex = flatResults.findIndex(item => item.type === 'category' && item.id === cat.id);
                              const isSelected = fIndex === selectedResultIndex;
                              return (
                                <button
                                  key={cat.id}
                                  onClick={() => handleSelectResult({ type: 'category', slug: `category/${cat.slug}` })}
                                  onMouseEnter={() => setSelectedResultIndex(fIndex)}
                                  className={`w-full text-left px-3 py-2 rounded-lg flex items-center gap-3 transition-colors ${isSelected ? 'bg-indigo-50 text-indigo-700' : 'hover:bg-slate-50'}`}
                                >
                                  <Folder className="w-4 h-4 text-slate-400 shrink-0" />
                                  <div className="flex-1 min-w-0">
                                    <div className="text-xs font-bold truncate">{cat.name}</div>
                                    <div className="text-[10px] text-slate-400 truncate font-medium">{cat.description}</div>
                                  </div>
                                  <span className="text-[9px] font-extrabold font-mono px-1.5 py-0.5 bg-slate-100 text-slate-400 rounded uppercase tracking-wider shrink-0">Category</span>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      {/* 2. Company matches */}
                      {filteredResults.companies.length > 0 && (
                        <div>
                          <div className="px-2.5 py-1 text-[9px] font-extrabold text-slate-400 uppercase tracking-wider font-mono">Vetted Companies & Products</div>
                          <div className="space-y-0.5">
                            {filteredResults.companies.map(co => {
                              const fIndex = flatResults.findIndex(item => item.type === 'company' && item.id === co.id);
                              const isSelected = fIndex === selectedResultIndex;
                              return (
                                <button
                                  key={co.id}
                                  onClick={() => handleSelectResult({ type: 'company', slug: `company/${co.slug}` })}
                                  onMouseEnter={() => setSelectedResultIndex(fIndex)}
                                  className={`w-full text-left px-3 py-2 rounded-lg flex items-center gap-3 transition-colors ${isSelected ? 'bg-indigo-50 text-indigo-700' : 'hover:bg-slate-50'}`}
                                >
                                  <div className="w-7 h-7 bg-slate-100 border border-slate-200 rounded text-[10px] font-extrabold flex items-center justify-center text-slate-600 shrink-0 uppercase font-mono shadow-sm">
                                    {co.logo_url ? co.logo_url : co.name.substring(0, 2)}
                                  </div>
                                  <div className="flex-1 min-w-0">
                                    <div className="text-xs font-bold truncate">{co.name}</div>
                                    <div className="text-[10px] text-slate-400 truncate font-mono">{co.city}, {co.country}</div>
                                  </div>
                                  <span className="text-[9px] font-extrabold font-mono px-1.5 py-0.5 bg-indigo-50 text-indigo-600 rounded uppercase tracking-wider shrink-0">Vendor</span>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      {/* 3. Rankings matches */}
                      {filteredResults.rankings.length > 0 && (
                        <div>
                          <div className="px-2.5 py-1 text-[9px] font-extrabold text-slate-400 uppercase tracking-wider font-mono">Proprietary Rankings</div>
                          <div className="space-y-0.5">
                            {filteredResults.rankings.map(r => {
                              const fIndex = flatResults.findIndex(item => item.type === 'ranking' && item.id === r.id);
                              const isSelected = fIndex === selectedResultIndex;
                              return (
                                <button
                                  key={r.id}
                                  onClick={() => handleSelectResult({ type: 'ranking', slug: `rankings/${r.slug}` })}
                                  onMouseEnter={() => setSelectedResultIndex(fIndex)}
                                  className={`w-full text-left px-3 py-2 rounded-lg flex items-center gap-3 transition-colors ${isSelected ? 'bg-indigo-50 text-indigo-700' : 'hover:bg-slate-50'}`}
                                >
                                  <Star className="w-4 h-4 text-amber-400 shrink-0" />
                                  <div className="flex-1 min-w-0">
                                    <div className="text-xs font-bold truncate">{r.title}</div>
                                    <div className="text-[10px] text-slate-400 truncate font-medium">{r.description}</div>
                                  </div>
                                  <span className="text-[9px] font-extrabold font-mono px-1.5 py-0.5 bg-amber-50 text-amber-700 rounded uppercase tracking-wider shrink-0">Ranking</span>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      {/* 4. Badges matches */}
                      {filteredResults.badges.length > 0 && (
                        <div>
                          <div className="px-2.5 py-1 text-[9px] font-extrabold text-slate-400 uppercase tracking-wider font-mono">Verification Badges</div>
                          <div className="space-y-0.5">
                            {filteredResults.badges.map(b => {
                              const fIndex = flatResults.findIndex(item => item.type === 'badge' && item.id === b.id);
                              const isSelected = fIndex === selectedResultIndex;
                              return (
                                <button
                                  key={b.id}
                                  onClick={() => handleSelectResult({ type: 'badge', slug: 'badges' })}
                                  onMouseEnter={() => setSelectedResultIndex(fIndex)}
                                  className={`w-full text-left px-3 py-2 rounded-lg flex items-center gap-3 transition-colors ${isSelected ? 'bg-indigo-50 text-indigo-700' : 'hover:bg-slate-50'}`}
                                >
                                  <Award className="w-4 h-4 text-emerald-500 shrink-0" />
                                  <div className="flex-1 min-w-0">
                                    <div className="text-xs font-bold truncate">{b.name}</div>
                                    <div className="text-[10px] text-slate-400 truncate font-medium">{b.description}</div>
                                  </div>
                                  <span className="text-[9px] font-extrabold font-mono px-1.5 py-0.5 bg-emerald-50 text-emerald-700 rounded uppercase tracking-wider shrink-0">Badge</span>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      {/* 5. Insights matches */}
                      {filteredResults.insights.length > 0 && (
                        <div>
                          <div className="px-2.5 py-1 text-[9px] font-extrabold text-slate-400 uppercase tracking-wider font-mono">Resources & Guides</div>
                          <div className="space-y-0.5">
                            {filteredResults.insights.map(i => {
                              const fIndex = flatResults.findIndex(item => item.type === 'insight' && item.id === i.id);
                              const isSelected = fIndex === selectedResultIndex;
                              return (
                                <button
                                  key={i.id}
                                  onClick={() => handleSelectResult({ type: 'insight', slug: `resources/${i.slug}` })}
                                  onMouseEnter={() => setSelectedResultIndex(fIndex)}
                                  className={`w-full text-left px-3 py-2 rounded-lg flex items-center gap-3 transition-colors ${isSelected ? 'bg-indigo-50 text-indigo-700' : 'hover:bg-slate-50'}`}
                                >
                                  <FileText className="w-4 h-4 text-slate-400 shrink-0" />
                                  <div className="flex-1 min-w-0">
                                    <div className="text-xs font-bold truncate">{i.title}</div>
                                    <div className="text-[10px] text-slate-400 truncate font-mono">By {i.author}</div>
                                  </div>
                                  <span className="text-[9px] font-extrabold font-mono px-1.5 py-0.5 bg-slate-100 text-slate-500 rounded uppercase tracking-wider shrink-0">Resource</span>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Hotkeys instructions bar */}
                <div className="p-2.5 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-[9px] text-slate-400 font-mono">
                  <span className="flex items-center gap-1">
                    <kbd className="px-1 bg-white border border-slate-200 rounded shadow-sm">↑↓</kbd>
                    <span>Navigate</span>
                  </span>
                  <span className="flex items-center gap-1">
                    <kbd className="px-1.5 bg-white border border-slate-200 rounded shadow-sm">Enter</kbd>
                    <span>Open Link</span>
                  </span>
                  <span className="flex items-center gap-1">
                    <kbd className="px-1 bg-white border border-slate-200 rounded shadow-sm">Esc</kbd>
                    <span>Collapse</span>
                  </span>
                </div>

              </div>
            )}

          </div>

          {/* User CTA actions block */}
          <div className="hidden md:flex items-center gap-3">
            {currentUser.role === 'Super Admin' && (
              <button
                onClick={() => setView('admin')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold tracking-wider uppercase border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer`}
              >
                <ShieldAlert className="w-4 h-4 text-indigo-600" />
                <span>Admin Panel</span>
              </button>
            )}

            {currentUser.role === 'Company User' && (
              <button
                onClick={() => setView('dashboard')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold tracking-wider uppercase border border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 transition-colors cursor-pointer`}
              >
                <LayoutDashboard className="w-4 h-4 text-emerald-600" />
                <span>Vendor Dashboard</span>
              </button>
            )}

            {currentUser.role === 'Visitor' && (
              <button
                onClick={() => setView('claim')}
                className="text-slate-500 hover:text-slate-900 text-xs font-bold uppercase tracking-wider px-3 py-2 cursor-pointer transition-colors"
              >
                Claim Profile
              </button>
            )}

            <button
              onClick={() => setView('add-company')}
              className="bg-slate-900 hover:bg-slate-800 text-white px-5 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer shadow-md"
            >
              <Plus className="w-4 h-4 text-indigo-400" />
              <span>Add Your Company</span>
            </button>
          </div>

          {/* Mobile Hamburg Trigger icon */}
          <div className="flex items-center md:hidden gap-2">
            {currentUser.role === 'Super Admin' && (
              <button
                onClick={() => setView('admin')}
                className="bg-[#FFF9E6] text-[#8A6D29] p-2.5 rounded-xl"
              >
                <ShieldAlert className="w-5 h-5" />
              </button>
            )}
            {currentUser.role === 'Company User' && (
              <button
                onClick={() => setView('dashboard')}
                className="bg-[#EBF7E7] text-[#446633] p-2.5 rounded-xl"
              >
                <LayoutDashboard className="w-5 h-5" />
              </button>
            )}
            <button
              onClick={() => {
                setMobileMenuOpen(true);
                setTimeout(() => {
                  const input = document.querySelector('input[placeholder*="Search companies"]') as HTMLInputElement;
                  input?.focus();
                }, 100);
              }}
              className="p-2.5 bg-white border border-slate-200 rounded-xl text-slate-900 cursor-pointer shadow-sm"
              title="Search platform"
            >
              <Search className="w-5 h-5" />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 bg-white border border-slate-200 rounded-xl text-slate-900 cursor-pointer shadow-sm"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Fully-featured responsive mobile menu drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200 bg-slate-50 px-4 pt-4 pb-10 space-y-4 shadow-2xl absolute top-[100%] left-0 w-full animate-fadeIn z-[99] max-h-[85vh] overflow-y-auto">
          
          {/* Mobile search */}
          <div className="relative pt-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
              <input
                type="text"
                placeholder="Search companies, categories, resources, rankings, badges..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-10 py-3 bg-white border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-600 text-slate-900"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-0.5 rounded-full hover:bg-slate-100 text-slate-400"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Mobile query results */}
            {searchQuery.trim() && (
              <div className="mt-2 bg-white border border-slate-200 rounded-xl shadow-lg max-h-72 overflow-y-auto divide-y divide-slate-100">
                {flatResults.length === 0 ? (
                  <div className="p-4 text-center text-slate-400 text-xs font-semibold">No vetted matching records found</div>
                ) : (
                  <div className="p-1.5 space-y-1">
                    {flatResults.map(item => (
                      <button
                        key={`${item.type}-${item.id}`}
                        onClick={() => handleSelectResult(item)}
                        className="w-full text-left px-3 py-2 rounded-lg hover:bg-slate-50 flex items-center justify-between gap-3 text-slate-700 text-xs font-bold"
                      >
                        <span className="truncate flex items-center gap-2">
                          {item.type === 'company' && <Building className="w-3.5 h-3.5 text-slate-400" />}
                          {item.type === 'category' && <Folder className="w-3.5 h-3.5 text-slate-400" />}
                          {item.type === 'ranking' && <Star className="w-3.5 h-3.5 text-amber-400" />}
                          {item.type === 'badge' && <Award className="w-3.5 h-3.5 text-emerald-500" />}
                          {item.type === 'insight' && <FileText className="w-3.5 h-3.5 text-slate-400" />}
                          <span className="truncate">{item.name}</span>
                        </span>
                        <span className="text-[8px] font-mono px-1 py-0.5 bg-slate-100 rounded uppercase font-extrabold shrink-0 text-slate-400">{item.type === 'insight' ? 'resource' : item.type}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Accordion List for Mobile Navigation menu */}
          <div className="space-y-2">
            
            {/* Mobile Home button */}
            <button
              onClick={() => { setView('home'); setMobileMenuOpen(false); }}
              className="w-full text-left px-4 py-3 border border-slate-200 bg-white hover:bg-slate-50 rounded-xl text-sm font-bold uppercase tracking-wider text-slate-800 flex items-center gap-2 shadow-xs"
            >
              <LayoutDashboard className="w-4 h-4 text-indigo-500" />
              <span>Home</span>
            </button>

            {/* Mobile Claim My Business button */}
            <button
              onClick={() => { setView('claim'); setMobileMenuOpen(false); }}
              className="w-full text-left px-4 py-3 border border-slate-200 bg-white hover:bg-slate-50 rounded-xl text-sm font-bold uppercase tracking-wider text-slate-800 flex items-center gap-2 shadow-xs"
            >
              <Building className="w-4 h-4 text-indigo-500" />
              <span>Claim My Business</span>
            </button>

            {/* Mobile Advertise button */}
            <button
              onClick={() => { setView('advertise'); setMobileMenuOpen(false); }}
              className="w-full text-left px-4 py-3 border border-slate-200 bg-white hover:bg-slate-50 rounded-xl text-sm font-bold uppercase tracking-wider text-slate-800 flex items-center gap-2 shadow-xs"
            >
              <Megaphone className="w-4 h-4 text-indigo-500" />
              <span>Advertise</span>
            </button>
            
            {/* 1. Directories Accordion */}
            <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
              <button
                onClick={() => setMobileAccordions(prev => ({ ...prev, categories: !prev.categories }))}
                className="w-full flex items-center justify-between px-4 py-3 bg-white hover:bg-slate-50 text-slate-800 text-sm font-bold uppercase tracking-wider"
              >
                <span className="flex items-center gap-2">
                  <Landmark className="w-4 h-4 text-indigo-500" />
                  <span>Directories</span>
                </span>
                <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${mobileAccordions.categories ? 'rotate-180' : ''}`} />
              </button>
              {mobileAccordions.categories && (
                <div className="bg-slate-50 border-t border-slate-100 p-2 space-y-1 divide-y divide-slate-100/50">
                  {dropdownMenus.categories.map(cat => (
                    <button
                      key={cat.name}
                      onClick={() => handleSelectResult({ type: 'cat', slug: cat.slug })}
                      className="w-full text-left pl-6 pr-4 py-2.5 text-xs text-slate-600 font-bold hover:text-indigo-600 hover:bg-white rounded-lg transition-colors flex items-center gap-2"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-slate-300"></span>
                      <span>{cat.name}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* 2. Rankings Accordion */}
            <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
              <button
                onClick={() => setMobileAccordions(prev => ({ ...prev, rankings: !prev.rankings }))}
                className="w-full flex items-center justify-between px-4 py-3 bg-white hover:bg-slate-50 text-slate-800 text-sm font-bold uppercase tracking-wider"
              >
                <span className="flex items-center gap-2">
                  <Star className="w-4 h-4 text-indigo-500" />
                  <span>Rankings</span>
                </span>
                <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${mobileAccordions.rankings ? 'rotate-180' : ''}`} />
              </button>
              {mobileAccordions.rankings && (
                <div className="bg-slate-50 border-t border-slate-100 p-2 space-y-1">
                  {dropdownMenus.rankings.map(rank => (
                    <button
                      key={rank.name}
                      onClick={() => handleSelectResult({ type: 'ranking', slug: rank.slug })}
                      className="w-full text-left pl-6 pr-4 py-2.5 text-xs text-slate-600 font-bold hover:text-indigo-600 hover:bg-white rounded-lg transition-colors flex items-center gap-2"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-slate-300"></span>
                      <span>{rank.name}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* 3. Insights Accordion */}
            <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
              <button
                onClick={() => setMobileAccordions(prev => ({ ...prev, insights: !prev.insights }))}
                className="w-full flex items-center justify-between px-4 py-3 bg-white hover:bg-slate-50 text-slate-800 text-sm font-bold uppercase tracking-wider"
              >
                <span className="flex items-center gap-2">
                  <Library className="w-4 h-4 text-indigo-500" />
                  <span>Insights</span>
                </span>
                <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${mobileAccordions.insights ? 'rotate-180' : ''}`} />
              </button>
              {mobileAccordions.insights && (
                <div className="bg-slate-50 border-t border-slate-100 p-2 space-y-1">
                  {dropdownMenus.insights.map(ins => (
                    <button
                      key={ins.name}
                      onClick={() => handleSelectResult({ type: 'insight', slug: ins.slug })}
                      className="w-full text-left pl-6 pr-4 py-2.5 text-xs text-slate-600 font-bold hover:text-indigo-600 hover:bg-white rounded-lg transition-colors flex items-center gap-2"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-slate-300"></span>
                      <span>{ins.name}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* 4. Badges Accordion */}
            <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
              <button
                onClick={() => setMobileAccordions(prev => ({ ...prev, badges: !prev.badges }))}
                className="w-full flex items-center justify-between px-4 py-3 bg-white hover:bg-slate-50 text-slate-800 text-sm font-bold uppercase tracking-wider"
              >
                <span className="flex items-center gap-2">
                  <Award className="w-4 h-4 text-indigo-500" />
                  <span>Trust Badges</span>
                </span>
                <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${mobileAccordions.badges ? 'rotate-180' : ''}`} />
              </button>
              {mobileAccordions.badges && (
                <div className="bg-slate-50 border-t border-slate-100 p-2 space-y-1">
                  {dropdownMenus.badges.map(bad => (
                    <button
                      key={bad.name}
                      onClick={() => handleSelectResult({ type: 'badge', slug: bad.slug })}
                      className="w-full text-left pl-6 pr-4 py-2.5 text-xs text-slate-600 font-bold hover:text-indigo-600 hover:bg-white rounded-lg transition-colors flex items-center gap-2"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-slate-300"></span>
                      <span>{bad.name}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Compare simple button */}
            <button
              onClick={() => { setView('compare'); setMobileMenuOpen(false); }}
              className={`w-full text-left px-4 py-3 border border-slate-200 bg-white hover:bg-slate-50 rounded-xl text-sm font-bold uppercase tracking-wider text-slate-800 flex items-center gap-2 ${currentView === 'compare' ? 'ring-2 ring-indigo-500' : ''}`}
            >
              <Bookmark className="w-4 h-4 text-indigo-500" />
              <span>Compare Tools</span>
            </button>

            {/* Pricing simple button */}
            <button
              onClick={() => { setView('pricing'); setMobileMenuOpen(false); }}
              className={`w-full text-left px-4 py-3 border border-slate-200 bg-white hover:bg-slate-50 rounded-xl text-sm font-bold uppercase tracking-wider text-slate-800 flex items-center gap-2 ${currentView === 'pricing' ? 'ring-2 ring-indigo-500' : ''}`}
            >
              <Settings2 className="w-4 h-4 text-indigo-500" />
              <span>Pricing & Badging</span>
            </button>

          </div>

          <div className="pt-4 border-t border-slate-200 space-y-2">
            {currentUser.role === 'Visitor' && (
              <button
                onClick={() => { setView('claim'); setMobileMenuOpen(false); }}
                className="w-full text-center py-3 bg-white border border-slate-200 rounded-xl text-xs font-bold uppercase tracking-wider text-slate-700"
              >
                Claim Profile
              </button>
            )}
            
            <button
              onClick={() => { setView('add-company'); setMobileMenuOpen(false); }}
              className="w-full text-center py-3 bg-slate-900 text-white rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-md"
            >
              <Plus className="w-4 h-4 text-indigo-400" />
              <span>Add Your Company</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

import React, { useState, useMemo, useEffect, useRef } from 'react';
import { useApp } from '../AppContext';
import { UserRole } from '../../shared/types';
import { Menu, X, ShieldAlert, Award, Star, Library, Landmark, User as UserIcon, LayoutDashboard, Settings2, Plus, ArrowRight, Search, Building, Folder } from 'lucide-react';

interface HeaderProps {
  currentView: string;
  setView: (view: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentView, setView }) => {
  const { currentUser, switchUserRole, availableRoles, companies, categories } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showRoleDropdown, setShowRoleDropdown] = useState(false);

  // Search states
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [selectedResultIndex, setSelectedResultIndex] = useState(-1);
  const searchContainerRef = useRef<HTMLDivElement>(null);

  const navigation = [
    { name: 'Directories', view: 'categories', icon: Landmark },
    { name: 'Rankings', view: 'rankings', icon: Star },
    { name: 'Trust Badges', view: 'badges', icon: Award },
    { name: 'Resources & Blog', view: 'resources', icon: Library },
    { name: 'Pricing Plans', view: 'pricing', icon: Settings2 },
  ];

  // Memoized search queries
  const filteredResults = useMemo(() => {
    if (!searchQuery.trim()) return { categories: [], companies: [] };
    const query = searchQuery.toLowerCase().trim();
    
    // Only search approved companies in the search directory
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

    return {
      categories: matchedCategories.slice(0, 4), // Limit to top 4 categories
      companies: matchedCompanies.slice(0, 5)     // Limit to top 5 companies
    };
  }, [searchQuery, companies, categories]);

  // Combine categories and companies for simple linear index key selection
  const flatResults = useMemo(() => {
    const list: { type: 'category' | 'company'; id: string; name: string; slug: string; subText?: string }[] = [];
    
    filteredResults.categories.forEach(cat => {
      list.push({
        type: 'category',
        id: cat.id,
        name: cat.name,
        slug: cat.slug,
        subText: 'Category directory'
      });
    });

    filteredResults.companies.forEach(co => {
      list.push({
        type: 'company',
        id: co.id,
        name: co.name,
        slug: co.slug,
        subText: `${co.city}, ${co.country}`
      });
    });

    return list;
  }, [filteredResults]);

  // Handle result selection
  const handleSelectResult = (item: { type: 'category' | 'company'; slug: string }) => {
    if (item.type === 'category') {
      setView(`category/${item.slug}`);
    } else {
      setView(`company/${item.slug}`);
    }
    setSearchQuery('');
    setIsSearchFocused(false);
    setSelectedResultIndex(-1);
  };

  // Input key controls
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
        // Select the very first option if none is selected
        handleSelectResult(flatResults[0]);
      }
    }
  };

  // Reset keyboard highlight index when query changes
  useEffect(() => {
    setSelectedResultIndex(-1);
  }, [searchQuery]);

  // Handle keyboard shortcuts (/) and click outsides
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
      
      // If pressing / outside of any inputs, focus search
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
      {/* Simulation/testing topbar banner */}
      <div className="bg-slate-900 text-slate-300 py-2.5 px-6 text-xs font-mono flex flex-wrap items-center justify-between gap-2 z-50 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <span className="text-slate-400">Sandbox System:</span>
          <span className="text-indigo-400 font-bold">LIVE_SYNC_ACTIVE</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-indigo-300 font-bold text-[11px] tracking-wider uppercase">Active Role: {currentUser.role}</span>
          <div className="relative">
            <button 
              onClick={() => setShowRoleDropdown(!showRoleDropdown)}
              className="bg-slate-800 hover:bg-slate-700 text-slate-200 py-1 px-3 rounded-lg text-xs flex items-center gap-1.5 cursor-pointer font-bold border border-slate-700 transition-colors"
            >
              <UserIcon className="w-3.5 h-3.5 text-indigo-400" />
              <span>Simulate Role</span>
              <span className="text-[10px] text-slate-400">▼</span>
            </button>
            {showRoleDropdown && (
              <div className="absolute right-0 mt-2 w-64 bg-white border border-slate-200 rounded-xl shadow-xl py-2 text-slate-900 z-[100] text-left">
                <div className="px-3 py-1.5 border-b border-slate-100 text-[10px] uppercase tracking-wider font-bold text-slate-400">
                  Select user simulation role
                </div>
                {availableRoles.map(item => (
                  <button
                    key={item.label}
                    onClick={() => {
                      switchUserRole(item.role);
                      // Custom setup based on specific email
                      if (item.label.includes('Premium')) {
                        // Force change current user profile specifically
                        useApp().setCurrentUser({
                          id: 'user-vendor-1',
                          name: 'TalentLanka Solutions Co.',
                          email: 'growthmarketing@intalent.asia',
                          role: 'Company User',
                          companyId: 'co-1',
                          created_at: new Date().toISOString()
                        });
                      } else if (item.label.includes('Free')) {
                        useApp().setCurrentUser({
                          id: 'user-vendor-2',
                          name: 'PayRollio Co.',
                          email: 'anjali@payrollio.example.com',
                          role: 'Company User',
                          companyId: 'co-2',
                          created_at: new Date().toISOString()
                        });
                      }
                      setShowRoleDropdown(false);
                    }}
                    className={`w-full text-left px-4 py-2 text-xs flex flex-col hover:bg-slate-50 transition-colors cursor-pointer ${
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
          {/* Logo */}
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

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-1.5">
              {navigation.map((item) => {
                const Icon = item.icon;
                const isActive = currentView === item.view || currentView.startsWith(item.view + '/');
                return (
                  <button
                    key={item.name}
                    onClick={() => setView(item.view)}
                    className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                      isActive 
                        ? 'bg-indigo-600 text-white shadow-md shadow-indigo-100' 
                        : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.name}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Search Input Container */}
          <div ref={searchContainerRef} className="relative flex-1 max-w-xs lg:max-w-sm mx-4 hidden md:block">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search directory... (Press /)"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setIsSearchFocused(true)}
                onKeyDown={handleInputKeyDown}
                className="w-full pl-9 pr-8 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 focus:bg-white transition-all text-slate-900 placeholder:text-slate-400"
              />
              {searchQuery ? (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-0.5 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
                >
                  <X className="w-3 h-3" />
                </button>
              ) : (
                <kbd className="absolute right-2.5 top-1/2 -translate-y-1/2 hidden lg:inline-flex h-4 select-none items-center gap-0.5 rounded border border-slate-200 bg-white px-1.5 font-mono text-[9px] font-bold text-slate-400 leading-none">
                  /
                </kbd>
              )}
            </div>

            {/* Real-time search results popup */}
            {isSearchFocused && searchQuery.trim() && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-slate-200 rounded-xl shadow-xl overflow-hidden z-[100] animate-fadeIn flex flex-col max-h-[420px] overflow-y-auto">
                {/* Header statistics */}
                <div className="px-3.5 py-2 bg-slate-50 border-b border-slate-100 flex items-center justify-between text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">
                  <span>Search Results</span>
                  <span>{flatResults.length} found</span>
                </div>

                {flatResults.length === 0 ? (
                  <div className="p-6 text-center text-slate-500 text-xs">
                    <Search className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                    <p className="font-semibold">No results found for &ldquo;{searchQuery}&rdquo;</p>
                    <p className="text-[10px] text-slate-400 mt-1">Check your spelling or try another keyword</p>
                  </div>
                ) : (
                  <div className="p-1.5 space-y-1">
                    {/* Categories section */}
                    {filteredResults.categories.length > 0 && (
                      <div>
                        <div className="px-2.5 py-1 text-[9px] font-bold text-slate-400 uppercase tracking-widest font-mono">
                          Categories
                        </div>
                        {filteredResults.categories.map((cat, idx) => {
                          const flatIndex = flatResults.findIndex(item => item.type === 'category' && item.id === cat.id);
                          const isSelected = flatIndex === selectedResultIndex;
                          return (
                            <button
                              key={cat.id}
                              onClick={() => handleSelectResult({ type: 'category', slug: cat.slug })}
                              onMouseEnter={() => setSelectedResultIndex(flatIndex)}
                              className={`w-full text-left px-2.5 py-2 rounded-lg flex items-center gap-3 transition-all cursor-pointer ${
                                isSelected ? 'bg-indigo-50 text-indigo-700 font-bold' : 'hover:bg-slate-50 text-slate-700'
                              }`}
                            >
                              <Folder className={`w-4 h-4 ${isSelected ? 'text-indigo-600' : 'text-slate-400'}`} />
                              <div className="flex-1 min-w-0">
                                <div className="text-xs font-semibold truncate">{cat.name}</div>
                                <div className="text-[10px] text-slate-400 truncate font-normal">{cat.description}</div>
                              </div>
                              <ArrowRight className="w-3 h-3 text-slate-300 shrink-0" />
                            </button>
                          );
                        })}
                      </div>
                    )}

                    {/* Companies section */}
                    {filteredResults.companies.length > 0 && (
                      <div className="pt-1.5 border-t border-slate-100">
                        <div className="px-2.5 py-1 text-[9px] font-bold text-slate-400 uppercase tracking-widest font-mono">
                          Companies & Software
                        </div>
                        {filteredResults.companies.map((co, idx) => {
                          const flatIndex = flatResults.findIndex(item => item.type === 'company' && item.id === co.id);
                          const isSelected = flatIndex === selectedResultIndex;
                          return (
                            <button
                              key={co.id}
                              onClick={() => handleSelectResult({ type: 'company', slug: co.slug })}
                              onMouseEnter={() => setSelectedResultIndex(flatIndex)}
                              className={`w-full text-left px-2.5 py-2 rounded-lg flex items-center gap-3 transition-all cursor-pointer ${
                                isSelected ? 'bg-indigo-50 text-indigo-700 font-bold' : 'hover:bg-slate-50 text-slate-700'
                              }`}
                            >
                              <Building className={`w-4 h-4 ${isSelected ? 'text-indigo-600' : 'text-slate-400'}`} />
                              <div className="flex-1 min-w-0">
                                <div className="text-xs font-semibold truncate">{co.name}</div>
                                <div className="text-[10px] text-slate-400 truncate font-normal font-mono">{co.city}, {co.country}</div>
                              </div>
                              <span className="text-[9px] font-bold px-1.5 py-0.5 bg-slate-100 text-slate-500 rounded font-mono uppercase shrink-0">
                                {co.pricing_model}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                )}
                
                {/* Keyboard tips */}
                <div className="p-2 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-[9px] text-slate-400 font-mono">
                  <span className="flex items-center gap-1">
                    <kbd className="px-1 bg-white border border-slate-200 rounded shadow-sm">↑↓</kbd>
                    <span>Navigate</span>
                  </span>
                  <span className="flex items-center gap-1">
                    <kbd className="px-1 bg-white border border-slate-200 rounded shadow-sm">Enter</kbd>
                    <span>Select</span>
                  </span>
                  <span className="flex items-center gap-1">
                    <kbd className="px-1 bg-white border border-slate-200 rounded shadow-sm">Esc</kbd>
                    <span>Close</span>
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* User CTA Actions */}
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

          {/* Mobile hamburger menu */}
          <div className="flex items-center md:hidden gap-2">
            {currentUser.role === 'Super Admin' && (
              <button
                onClick={() => setView('admin')}
                className="bg-[#FFF9E6] text-[#8A6D29] p-2 rounded-xl"
              >
                <ShieldAlert className="w-5 h-5" />
              </button>
            )}
            {currentUser.role === 'Company User' && (
              <button
                onClick={() => setView('dashboard')}
                className="bg-[#EBF7E7] text-[#446633] p-2 rounded-xl"
              >
                <LayoutDashboard className="w-5 h-5" />
              </button>
            )}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 bg-white border border-slate-200 rounded-xl text-slate-900 cursor-pointer shadow-sm"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu slideout */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200 bg-slate-50 px-4 pt-4 pb-6 space-y-3 shadow-xl absolute top-[100%] left-0 w-full animate-fadeIn z-[99]">
          
          {/* Mobile Real-time search component */}
          <div className="relative pt-1 pb-3 border-b border-slate-200">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search directory..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-8 py-2.5 bg-white border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 text-slate-900"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-0.5 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Mobile search results drop inline */}
            {searchQuery.trim() && (
              <div className="mt-2 bg-white border border-slate-200 rounded-xl shadow-lg max-h-60 overflow-y-auto divide-y divide-slate-100 overflow-x-hidden">
                {flatResults.length === 0 ? (
                  <div className="p-4 text-center text-slate-400 text-xs font-semibold">
                    No results found
                  </div>
                ) : (
                  <>
                    {filteredResults.categories.length > 0 && (
                      <div className="p-2">
                        <div className="px-2 py-1 text-[9px] font-bold text-slate-400 uppercase tracking-widest font-mono">
                          Categories
                        </div>
                        {filteredResults.categories.map(cat => (
                          <button
                            key={cat.id}
                            onClick={() => {
                              handleSelectResult({ type: 'category', slug: cat.slug });
                              setMobileMenuOpen(false);
                            }}
                            className="w-full text-left px-2.5 py-1.5 rounded-lg hover:bg-slate-50 text-slate-700 text-xs font-bold flex items-center gap-2 truncate cursor-pointer"
                          >
                            <Folder className="w-3.5 h-3.5 text-slate-400" />
                            <span className="truncate">{cat.name}</span>
                          </button>
                        ))}
                      </div>
                    )}
                    {filteredResults.companies.length > 0 && (
                      <div className="p-2">
                        <div className="px-2 py-1 text-[9px] font-bold text-slate-400 uppercase tracking-widest font-mono">
                          Companies
                        </div>
                        {filteredResults.companies.map(co => (
                          <button
                            key={co.id}
                            onClick={() => {
                              handleSelectResult({ type: 'company', slug: co.slug });
                              setMobileMenuOpen(false);
                            }}
                            className="w-full text-left px-2.5 py-1.5 rounded-lg hover:bg-slate-50 text-slate-700 text-xs font-bold flex items-center gap-2 truncate cursor-pointer"
                          >
                            <Building className="w-3.5 h-3.5 text-slate-400" />
                            <span className="truncate">{co.name}</span>
                          </button>
                        ))}
                      </div>
                    )}
                  </>
                )}
              </div>
            )}
          </div>

          <div className="space-y-1">
            {navigation.map((item) => {
              const Icon = item.icon;
              const isActive = currentView === item.view;
              return (
                <button
                  key={item.name}
                  onClick={() => {
                    setView(item.view);
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left text-sm font-semibold uppercase tracking-wider ${
                    isActive 
                      ? 'bg-indigo-600 text-white shadow-md' 
                      : 'text-slate-600 hover:text-slate-900 hover:bg-white'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.name}</span>
                </button>
              );
            })}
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
              className="w-full text-center py-3 bg-slate-900 text-white rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2"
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

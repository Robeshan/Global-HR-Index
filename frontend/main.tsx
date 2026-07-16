import React, { useState, useEffect, Component } from 'react';
import { createRoot } from 'react-dom/client';
import { AppProvider, useApp } from './AppContext';
import { Header } from './components/Header';
import { Home } from './pages/Home';
import { Rankings } from './pages/Rankings';
import { Resources } from './pages/Resources';
import { CompanyProfile } from './pages/CompanyProfile';
import { AdminPanel } from './pages/Admin';
import { Dashboard } from './pages/Dashboard';
import { Advertise } from './pages/Advertise';
import { RatingStars } from './components/RatingStars';
import { CompanyCard } from './components/CompanyCard';
import { AdSlot } from './components/AdSlot';
import { 
  Building, CheckCircle, ChevronRight, HelpCircle, ArrowRight, ArrowLeft, 
  Layers, Star, Shield, Award, MapPin, Calendar, Users, Briefcase, 
  Link as LinkIcon, DollarSign, Send, BadgeAlert, Code, Check, X, RefreshCw, Info
} from 'lucide-react';
import './index.css';

// Custom views to ensure React Hooks are not called conditionally
interface ClaimViewProps {
  companies: any[];
  submitClaim: (claim: any) => void;
  setView: (view: string) => void;
}

const ClaimView: React.FC<ClaimViewProps> = ({ companies, submitClaim, setView }) => {
  const [claimCompanyId, setClaimCompanyId] = useState('');
  const [claimName, setClaimName] = useState('');
  const [claimEmail, setClaimEmail] = useState('');
  const [claimDomain, setClaimDomain] = useState('');
  const [claimMessage, setClaimMessage] = useState('');
  const [claimSubmitted, setClaimSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!claimCompanyId || !claimName || !claimEmail || !claimDomain) {
      alert('Please fill out all required fields.');
      return;
    }

    submitClaim({
      company_id: claimCompanyId,
      requester_name: claimName,
      requester_email: claimEmail,
      business_domain: claimDomain,
      message: claimMessage
    });

    setClaimSubmitted(true);
  };

  const unclaimedCompanies = companies.filter(c => c.status === 'Approved' && !c.owner_user_id);

  return (
    <div className="max-w-2xl mx-auto px-4 py-16 space-y-8 animate-fadeIn text-left">
      <div className="space-y-2 border-b border-[#E8E5DC] pb-6">
        <h1 className="text-3xl font-extrabold text-[#111111] tracking-tight">Claim Your Business Profile</h1>
        <p className="text-sm text-[#667085]">
          Verify ownership of your corporate listing to update company details, response to reviews, and manage inbound buyer leads.
        </p>
      </div>

      {claimSubmitted ? (
        <div className="bg-white border border-[#E8E5DC] rounded-3xl p-10 text-center space-y-4">
          <div className="w-12 h-12 bg-[#EBF7E7] text-[#446633] rounded-full flex items-center justify-center mx-auto border border-[#D4EAD0]">
            ✓
          </div>
          <h3 className="font-bold text-lg text-[#111111]">Claim Submitted Successfully!</h3>
          <p className="text-xs text-[#667085] leading-relaxed max-w-md mx-auto">
            Our trust operations department will check that your domain matching email "{claimEmail}" complies with business domain "{claimDomain}". Vetting takes approximately 24 hours.
          </p>
          <button onClick={() => setView('home')} className="mt-4 bg-[#151515] text-[#F7F5EF] px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider">Back to Home</button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="bg-white border border-[#E8E5DC] rounded-3xl p-8 space-y-5">
          <div className="space-y-1">
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 font-mono">Select Company Listing</label>
            <select 
              value={claimCompanyId} 
              onChange={(e) => setClaimCompanyId(e.target.value)}
              className="w-full bg-[#FCFAF5] border border-[#E8E5DC] focus:border-black rounded-xl p-3 text-xs focus:outline-none"
              required
            >
              <option value="">-- Choose a Seeded Vendor Profile --</option>
              {unclaimedCompanies.map(c => (
                <option key={c.id} value={c.id}>{c.name} ({c.city}, {c.country})</option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 font-mono">Your Full Name</label>
              <input 
                type="text" 
                value={claimName} 
                onChange={(e) => setClaimName(e.target.value)}
                className="w-full bg-[#FCFAF5] border border-[#E8E5DC] focus:border-black rounded-xl p-3 text-xs focus:outline-none" 
                placeholder="e.g. Sarah Jenkins"
                required
              />
            </div>
            <div className="space-y-1">
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 font-mono">Corporate Email</label>
              <input 
                type="email" 
                value={claimEmail} 
                onChange={(e) => setClaimEmail(e.target.value)}
                className="w-full bg-[#FCFAF5] border border-[#E8E5DC] focus:border-black rounded-xl p-3 text-xs focus:outline-none" 
                placeholder="e.g. sjenkins@company.com"
                required
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 font-mono">Company Website Domain</label>
            <input 
              type="text" 
              value={claimDomain} 
              onChange={(e) => setClaimDomain(e.target.value)}
              className="w-full bg-[#FCFAF5] border border-[#E8E5DC] focus:border-black rounded-xl p-3 text-xs focus:outline-none" 
              placeholder="e.g. www.company.com"
              required
            />
          </div>

          <div className="space-y-1">
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 font-mono">Verification message</label>
            <textarea 
              rows={4}
              value={claimMessage} 
              onChange={(e) => setClaimMessage(e.target.value)}
              className="w-full bg-[#FCFAF5] border border-[#E8E5DC] focus:border-black rounded-xl p-3 text-xs focus:outline-none leading-relaxed" 
              placeholder="Briefly state your job role or provide link to LinkedIn profile verifying authorization..."
            />
          </div>

          <button 
            type="submit" 
            className="w-full py-3 bg-[#151515] hover:bg-black text-[#F7F5EF] rounded-xl text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
          >
            Submit Profile Claim
          </button>
        </form>
      )}
    </div>
  );
};

interface AddCompanyViewProps {
  categories: any[];
  addCompany: (company: any) => void;
  setView: (view: string) => void;
}

const AddCompanyView: React.FC<AddCompanyViewProps> = ({ categories, addCompany, setView }) => {
  const [name, setName] = useState('');
  const [website, setWebsite] = useState('');
  const [description, setDescription] = useState('');
  const [about, setAbout] = useState('');
  const [city, setCity] = useState('');
  const [country, setCountry] = useState('United States');
  const [mainCategoryId, setMainCategoryId] = useState('');
  const [foundedYear, setFoundedYear] = useState(2020);
  const [companySize, setCompanySize] = useState('11-50');
  const [pricingModel, setPricingModel] = useState('Quote Based');
  const [logoUrl, setLogoUrl] = useState('H');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !website || !description || !mainCategoryId) {
      alert('Please fill out all required fields.');
      return;
    }

    addCompany({
      name,
      slug: name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
      website,
      logo_url: logoUrl || name.charAt(0).toUpperCase(),
      description,
      about: about || description,
      country,
      city,
      founded_year: Number(foundedYear),
      company_size: companySize,
      main_category_id: mainCategoryId,
      subcategories: [],
      pricing_model: pricingModel,
      target_customers: ['SMEs', 'Enterprise'],
      languages: ['English'],
      regions_served: ['Global']
    });

    setSubmitted(true);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-16 space-y-8 animate-fadeIn text-left">
      <div className="space-y-2 border-b border-[#E8E5DC] pb-6">
        <h1 className="text-3xl font-extrabold text-[#111111] tracking-tight">Submit a New HR Service Provider</h1>
        <p className="text-sm text-[#667085]">
          Get your platform or administrative operations listed on the global authority directory for HR tech.
        </p>
      </div>

      {submitted ? (
        <div className="bg-white border border-[#E8E5DC] rounded-3xl p-10 text-center space-y-4">
          <div className="w-12 h-12 bg-[#EBF7E7] text-[#446633] rounded-full flex items-center justify-center mx-auto border border-[#D4EAD0]">
            ✓
          </div>
          <h3 className="font-bold text-lg text-[#111111]">Listing Submitted Successfully!</h3>
          <p className="text-xs text-[#667085] leading-relaxed max-w-md mx-auto">
            Thank you! Your company submission for "{name}" has been routed to our listing review committee. If approved, it will go live within 24 hours.
          </p>
          <div className="pt-2 flex justify-center gap-3">
            <button onClick={() => { setSubmitted(false); setName(''); setWebsite(''); }} className="bg-white border border-[#E8E5DC] hover:border-black text-black px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider">Submit Another</button>
            <button onClick={() => setView('home')} className="bg-[#151515] text-[#F7F5EF] px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider">Back to Home</button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="bg-white border border-[#E8E5DC] rounded-3xl p-8 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 font-mono">Company Name</label>
              <input 
                type="text" 
                value={name} 
                onChange={(e) => {
                  setName(e.target.value);
                  if (e.target.value) setLogoUrl(e.target.value.charAt(0).toUpperCase());
                }}
                className="w-full bg-[#FCFAF5] border border-[#E8E5DC] focus:border-black rounded-xl p-3 text-xs focus:outline-none" 
                placeholder="e.g. TalentStream HR"
                required
              />
            </div>
            <div className="space-y-1">
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 font-mono">Website URL</label>
              <input 
                type="url" 
                value={website} 
                onChange={(e) => setWebsite(e.target.value)}
                className="w-full bg-[#FCFAF5] border border-[#E8E5DC] focus:border-black rounded-xl p-3 text-xs focus:outline-none" 
                placeholder="e.g. https://www.talentstream.com"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-1">
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 font-mono">Primary Category</label>
              <select 
                value={mainCategoryId} 
                onChange={(e) => setMainCategoryId(e.target.value)}
                className="w-full bg-[#FCFAF5] border border-[#E8E5DC] focus:border-black rounded-xl p-3 text-xs focus:outline-none"
                required
              >
                <option value="">-- Select Category --</option>
                {categories.map(cat => (
                  <option key={cat.id} value={cat.id}>{cat.name}</option>
                ))}
              </select>
            </div>
            <div className="space-y-1">
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 font-mono">Logo Initials (1-2 chars)</label>
              <input 
                type="text" 
                maxLength={2}
                value={logoUrl} 
                onChange={(e) => setLogoUrl(e.target.value.toUpperCase())}
                className="w-full bg-[#FCFAF5] border border-[#E8E5DC] focus:border-black rounded-xl p-3 text-xs focus:outline-none font-bold" 
                placeholder="e.g. TS"
                required
              />
            </div>
            <div className="space-y-1">
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 font-mono">Pricing Model</label>
              <select 
                value={pricingModel} 
                onChange={(e) => setPricingModel(e.target.value)}
                className="w-full bg-[#FCFAF5] border border-[#E8E5DC] focus:border-black rounded-xl p-3 text-xs focus:outline-none"
              >
                <option value="Quote Based">Quote Based</option>
                <option value="Free">Free</option>
                <option value="Subscription">Subscription</option>
                <option value="Pay per Hire">Pay per Hire</option>
                <option value="Free Trial">Free Trial</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            <div className="space-y-1 sm:col-span-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 font-mono">City / Location</label>
              <input 
                type="text" 
                value={city} 
                onChange={(e) => setCity(e.target.value)}
                className="w-full bg-[#FCFAF5] border border-[#E8E5DC] focus:border-black rounded-xl p-3 text-xs focus:outline-none" 
                placeholder="e.g. Chicago"
              />
            </div>
            <div className="space-y-1">
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 font-mono">Founded Year</label>
              <input 
                type="number" 
                value={foundedYear} 
                onChange={(e) => setFoundedYear(Number(e.target.value))}
                className="w-full bg-[#FCFAF5] border border-[#E8E5DC] focus:border-black rounded-xl p-3 text-xs focus:outline-none font-mono" 
                required
              />
            </div>
            <div className="space-y-1">
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 font-mono">Team Size</label>
              <select 
                value={companySize} 
                onChange={(e) => setCompanySize(e.target.value)}
                className="w-full bg-[#FCFAF5] border border-[#E8E5DC] focus:border-black rounded-xl p-3 text-xs focus:outline-none"
              >
                <option value="1-10">1-10 employees</option>
                <option value="11-50">11-50 employees</option>
                <option value="51-200">51-200 employees</option>
                <option value="201-500">201-500 employees</option>
                <option value="500+">500+ employees</option>
              </select>
            </div>
          </div>

          <div className="space-y-1">
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 font-mono">Short Description (Max 180 chars)</label>
            <input 
              type="text" 
              maxLength={180}
              value={description} 
              onChange={(e) => setDescription(e.target.value)}
              className="w-full bg-[#FCFAF5] border border-[#E8E5DC] focus:border-black rounded-xl p-3 text-xs focus:outline-none" 
              placeholder="e.g. Next-generation ATS and interview scheduling platform for technical teams."
              required
            />
          </div>

          <div className="space-y-1">
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 font-mono">Long Description / About Company</label>
            <textarea 
              rows={5}
              value={about} 
              onChange={(e) => setAbout(e.target.value)}
              className="w-full bg-[#FCFAF5] border border-[#E8E5DC] focus:border-black rounded-xl p-3 text-xs focus:outline-none leading-relaxed" 
              placeholder="Provide in-depth information about your products, client list, specific compliance levels, and company history..."
            />
          </div>

          <button 
            type="submit" 
            className="w-full py-3 bg-[#151515] hover:bg-black text-[#F7F5EF] rounded-xl text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
          >
            Submit to Review Registry
          </button>
        </form>
      )}
    </div>
  );
};

interface BadgesViewProps {
  companies: any[];
}

const BadgesView: React.FC<BadgesViewProps> = ({ companies }) => {
  const [selectedCoId, setSelectedCoId] = useState('');
  const [selectedBadge, setSelectedBadge] = useState('verified');

  const activeCo = companies.find(c => c.id === selectedCoId);
  const hostUrl = window.location.origin;

  const iframeCode = activeCo ? `<iframe src="${hostUrl}/badge-preview/${activeCo.id}?type=${selectedBadge}" width="160" height="160" frameborder="0" scrolling="no" style="border:none; overflow:hidden;" title="${activeCo.name} Trust Badge"></iframe>` : '';

  return (
    <div className="max-w-4xl mx-auto px-4 py-12 space-y-10 animate-fadeIn text-left">
      <div className="space-y-2 border-b border-[#E8E5DC] pb-6">
        <h1 className="text-3xl font-extrabold text-[#111111] tracking-tight">Cryptographic Trust Badge Widgets</h1>
        <p className="text-sm text-[#667085]">
          Configure and copy iframe codes to display your vetted trust score or verification status directly on your company's website.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        {/* Widget Configurator */}
        <div className="md:col-span-7 bg-white border border-[#E8E5DC] rounded-3xl p-6 space-y-5">
          <h3 className="font-bold text-sm text-[#111111] border-b border-[#F1EFE9] pb-2 font-mono uppercase">1. Configure Badge Parameters</h3>

          <div className="space-y-1">
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 font-mono">Select Your Company</label>
            <select 
              value={selectedCoId} 
              onChange={(e) => setSelectedCoId(e.target.value)}
              className="w-full bg-[#FCFAF5] border border-[#E8E5DC] focus:border-black rounded-xl p-3 text-xs focus:outline-none"
            >
              <option value="">-- Choose active company --</option>
              {companies.filter(c => c.status === 'Approved').map(c => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 font-mono">Select Badge Design</label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div 
                onClick={() => setSelectedBadge('verified')}
                className={`border p-4 rounded-2xl cursor-pointer hover:border-[#151515] transition-all space-y-1 ${selectedBadge === 'verified' ? 'border-2 border-black bg-[#FCFAF5]' : 'border-[#E8E5DC]'}`}
              >
                <div className="font-bold text-xs">Verified Member Badge</div>
                <div className="text-[10px] text-gray-400">Shows official compliance verification badge status.</div>
              </div>
              <div 
                onClick={() => setSelectedBadge('top10')}
                className={`border p-4 rounded-2xl cursor-pointer hover:border-[#151515] transition-all space-y-1 ${selectedBadge === 'top10' ? 'border-2 border-black bg-[#FCFAF5]' : 'border-[#E8E5DC]'}`}
              >
                <div className="font-bold text-xs">Top Leader Badge</div>
                <div className="text-[10px] text-gray-400">Highlights elite algorithmic placement standing.</div>
              </div>
            </div>
          </div>

          {activeCo && (
            <div className="space-y-2 pt-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 font-mono">2. Embed HTML IFrame Code</label>
              <div className="relative">
                <pre className="bg-gray-900 text-gray-100 p-4 rounded-xl text-[10px] font-mono overflow-x-auto select-all leading-normal max-h-36">
                  {iframeCode}
                </pre>
                <button 
                  onClick={() => {
                    navigator.clipboard.writeText(iframeCode);
                    alert('HTML Iframe Code copied to clipboard!');
                  }}
                  className="absolute top-2 right-2 bg-white text-black text-[9px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md border border-gray-300 hover:bg-gray-100"
                >
                  Copy
                </button>
              </div>
              <p className="text-[10px] text-gray-400 leading-normal">
                Copy and paste this HTML block into your website footers, sidebar layouts, or career portals. No external assets required.
              </p>
            </div>
          )}
        </div>

        {/* Widget Live Preview */}
        <div className="md:col-span-5 bg-[#FCFAF5] border border-[#E8E5DC] rounded-3xl p-6 text-center space-y-6">
          <h3 className="font-bold text-sm text-[#111111] border-b border-[#E8E5DC] pb-2 font-mono uppercase">Live Widget Preview</h3>

          {activeCo ? (
            <div className="flex flex-col items-center justify-center space-y-4 py-8">
              <div className="w-40 h-40 bg-white rounded-2xl border-2 border-[#111111] flex flex-col items-center justify-center p-4 relative shadow-sm">
                {selectedBadge === 'verified' ? (
                  <>
                    <div className="bg-[#EBF7E7] text-[#446633] text-[9px] font-bold tracking-widest uppercase px-2 py-0.5 rounded border border-[#D4EAD0] mb-2">VERIFIED VENDOR</div>
                    <CheckCircle className="w-12 h-12 text-[#8BAE7C] mb-1" />
                    <div className="font-bold text-xs text-center leading-tight">{activeCo.name}</div>
                    <div className="text-[8px] font-mono text-gray-400 mt-1">HR INDEX APPROVED</div>
                  </>
                ) : (
                  <>
                    <div className="bg-[#FFF9E6] text-[#8A6D29] text-[9px] font-bold tracking-widest uppercase px-2 py-0.5 rounded border border-[#FFEBB3] mb-2">TOP RANKED</div>
                    <Award className="w-12 h-12 text-[#E7C76F] mb-1" />
                    <div className="font-bold text-xs text-center leading-tight">{activeCo.name}</div>
                    <div className="text-[8px] font-mono text-gray-400 mt-1">INDEX LEADERS 2026</div>
                  </>
                )}
              </div>
              <span className="text-[10px] text-gray-400 font-mono">160 x 160 px responsive widget frame</span>
            </div>
          ) : (
            <div className="py-20 text-gray-400 text-xs font-mono">
              Select a company from the parameters block to see live widget rendering
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// Main Router wrapper component inside the AppProvider
const AppContent: React.FC = () => {
  const [view, setView] = useState<string>(() => {
    // Initial view parsing on bootstrap
    const pathname = window.location.pathname;
    if (pathname.startsWith('/badge-preview/')) {
      return pathname.substring(1);
    } else if (pathname !== '/' && pathname.length > 1) {
      return pathname.substring(1);
    }
    return 'home';
  });
  const [compareList, setCompareList] = useState<any[]>([]);

  const { 
    companies, categories, reviews, claims, submitClaim, addCompany,
    getCompanyAverageRating, getCompanyReviews, getCompanyBadgesList, getCompanyRankingScore,
    toasts, removeToast, showToast, pricingPlans, pricingFeatures
  } = useApp();

  // Handle popstate for browser back/forward buttons
  useEffect(() => {
    const handlePopState = () => {
      const pathname = window.location.pathname;
      if (pathname.startsWith('/badge-preview/')) {
        setView(pathname.substring(1));
      } else if (pathname === '/') {
        setView('home');
      } else {
        setView(pathname.substring(1));
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Scroll to top on view changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [view]);

  // Handle URL navigation back and forth (simple pushState if needed, but in-app routing is highly reliable)
  const handleSetView = (newView: string) => {
    setView(newView);
    if (newView === 'home') {
      window.history.pushState({}, '', '/');
    } else if (!newView.startsWith('badge-preview/')) {
      window.history.pushState({}, '', `/${newView}`);
    }
  };

  // Toggle company on comparison list
  const toggleCompareCompany = (co: any) => {
    setCompareList(prev => {
      const exists = prev.find(item => {
        if (typeof item === 'string') return item === co.id;
        return item.id === co.id;
      });

      if (exists) {
        return prev.filter(item => {
          const itemId = typeof item === 'string' ? item : item.id;
          return itemId !== co.id;
        });
      } else {
        if (prev.length > 0) {
          const firstItem = prev[0];
          const firstItemCategory = typeof firstItem === 'string'
            ? companies.find(c => c.id === firstItem)?.main_category_id
            : firstItem.main_category_id;

          if (firstItemCategory && firstItemCategory !== co.main_category_id) {
            alert('Comparison is only allowed between companies within the same category.');
            return prev;
          }
        }

        if (prev.length >= 3) {
          alert('You can compare a maximum of 3 companies simultaneously.');
          return prev;
        }
        return [...prev, co];
      }
    });
  };

  // Route Dispatcher
  const renderCurrentPage = () => {
    // 1. Static/Simple Matchings
    if (view === 'home') {
      return <Home setView={handleSetView} />;
    }
    if (view === 'rankings') {
      return <Rankings setView={handleSetView} />;
    }
    if (view === 'resources') {
      return <Resources setView={handleSetView} />;
    }
    if (view === 'admin') {
      return <AdminPanel setView={handleSetView} />;
    }
    if (view === 'dashboard') {
      return <Dashboard setView={handleSetView} />;
    }

    if (view.startsWith('badge-preview/')) {
      const pathParts = view.replace('badge-preview/', '').split('?');
      const companyId = pathParts[0];
      const searchParams = new URLSearchParams(window.location.search);
      const badgeType = searchParams.get('type') || 'verified';

      const activeCo = companies.find(c => c.id === companyId);
      if (!activeCo) {
        return (
          <div className="w-40 h-40 flex items-center justify-center p-4 text-center text-[10px] font-bold text-red-500 bg-white border-2 border-red-500 rounded-2xl">
            Vendor Not Found
          </div>
        );
      }

      return (
        <div className="w-40 h-40 bg-white rounded-2xl border-2 border-[#111111] flex flex-col items-center justify-center p-4 relative shadow-sm text-center">
          {badgeType === 'verified' ? (
            <>
              <div className="bg-[#EBF7E7] text-[#446633] text-[9px] font-bold tracking-widest uppercase px-2 py-0.5 rounded border border-[#D4EAD0] mb-2">VERIFIED VENDOR</div>
              <CheckCircle className="w-12 h-12 text-[#8BAE7C] mb-1" />
              <div className="font-bold text-xs leading-tight text-[#111111]">{activeCo.name}</div>
              <div className="text-[8px] font-mono text-gray-400 mt-1">HR INDEX APPROVED</div>
            </>
          ) : (
            <>
              <div className="bg-[#FFF9E6] text-[#8A6D29] text-[9px] font-bold tracking-widest uppercase px-2 py-0.5 rounded border border-[#FFEBB3] mb-2">TOP RANKED</div>
              <Award className="w-12 h-12 text-[#E7C76F] mb-1" />
              <div className="font-bold text-xs leading-tight text-[#111111]">{activeCo.name}</div>
              <div className="text-[8px] font-mono text-gray-400 mt-1">INDEX LEADERS 2026</div>
            </>
          )}
        </div>
      );
    }

    // 2. Dynamic Matches (Company Profile, Category Detail, Blog/Insights detail, Rankings detail)
    if (view.startsWith('company/')) {
      const companySlug = view.replace('company/', '');
      return (
        <CompanyProfile 
          companySlug={companySlug} 
          setView={handleSetView} 
          compareList={compareList} 
          setCompareList={setCompareList} 
        />
      );
    }

    if (view.startsWith('category/')) {
      const categorySlug = view.replace('category/', '');
      const category = categories.find(cat => cat.slug === categorySlug);
      
      if (!category) {
        return (
          <div className="max-w-4xl mx-auto py-20 px-4 text-center">
            <h2 className="text-2xl font-bold text-[#111111]">Category Not Found</h2>
            <p className="text-gray-500 mt-2">The requested category slug "{categorySlug}" could not be located in our index.</p>
            <button onClick={() => setView('home')} className="mt-6 bg-[#151515] text-[#F7F5EF] px-5 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider">Back to Home</button>
          </div>
        );
      }

      // Filter approved companies belonging to this category
      const matchedCompanies = companies.filter(co => 
        co.status === 'Approved' && 
        (co.main_category_id === category.id || (co.subcategories && co.subcategories.includes(category.id)))
      );

      return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10 animate-fadeIn">
          {/* Category Breadcrumbs & Header */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between border-b border-[#E8E5DC] pb-8 gap-4">
            <div className="text-left space-y-2 max-w-3xl">
              <div className="flex items-center gap-1 text-xs text-gray-500 font-mono">
                <button onClick={() => setView('home')} className="hover:underline">Home</button>
                <ChevronRight className="w-3 h-3" />
                <button onClick={() => setView('categories')} className="hover:underline">Categories</button>
                <ChevronRight className="w-3 h-3" />
                <span className="text-[#111111] font-medium">{category.name}</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-[#111111] tracking-tight">{category.name} Directory</h1>
              <p className="text-sm text-[#667085] leading-relaxed">{category.description || category.meta_description}</p>
            </div>

            <div className="shrink-0 flex items-center gap-3">
              {compareList.length > 0 && (
                <button 
                  onClick={() => setView('compare')}
                  className="bg-[#EBF7E7] text-[#446633] border border-[#D4EAD0] px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-2"
                >
                  <RefreshCw className="w-4 h-4 animate-spin-slow" />
                  <span>Compare ({compareList.length}) Selected</span>
                </button>
              )}
              <button 
                onClick={() => setView('add-company')}
                className="bg-black hover:bg-gray-800 text-white px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider"
              >
                Submit Provider
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Main Listings Stream */}
            <div className="lg:col-span-8 space-y-6">
              <div className="flex items-center justify-between text-xs text-gray-500 font-mono pb-2">
                <span>Showing {matchedCompanies.length} vetting-approved service partners</span>
                <span>Sorted by Trust Score</span>
              </div>

              {matchedCompanies.length === 0 ? (
                <div className="bg-white border border-[#E8E5DC] rounded-3xl p-12 text-center space-y-4">
                  <div className="w-12 h-12 bg-[#FCFAF5] rounded-full flex items-center justify-center mx-auto text-[#8A6D29]">
                    <Layers className="w-6 h-6" />
                  </div>
                  <h3 className="text-base font-bold text-[#111111]">No Vetted Listings Yet</h3>
                  <p className="text-xs text-gray-500 max-w-md mx-auto">
                    We are currently vetting and ranking firms for this vertical. If you represent an eligible firm, apply to be listed today.
                  </p>
                  <button onClick={() => setView('add-company')} className="bg-[#151515] text-[#F7F5EF] px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider">Submit Listing</button>
                </div>
              ) : (
                <div className="space-y-6">
                  {matchedCompanies.map(co => (
                    <CompanyCard 
                      key={co.id}
                      company={co}
                      onClick={() => setView(`company/${co.slug}`)}
                      onCompareToggle={() => toggleCompareCompany(co)}
                      isComparing={!!compareList.find(item => item.id === co.id)}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Sidebar with Ads Slot & Resources */}
            <div className="lg:col-span-4 space-y-6">
              <AdSlot id="sidebar-category" size="sidebar" />

              <div className="bg-[#FCFAF5] border border-[#E8E5DC] rounded-3xl p-6 text-left space-y-4">
                <div className="inline-flex items-center gap-1.5 bg-[#FFF9E6] text-[#8A6D29] text-[10px] font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-full border border-[#FFEBB3]">
                  <Shield className="w-3 h-3" />
                  <span>Trust Certification</span>
                </div>
                <h4 className="font-bold text-sm text-[#111111]">Is your firm represented?</h4>
                <p className="text-xs text-[#667085] leading-relaxed">
                  Claim your profile to customize administrative details, capture hot inbound corporate leads, and display trust certification badges on your website!
                </p>
                <div className="pt-2 flex flex-col gap-2">
                  <button onClick={() => setView('claim')} className="w-full text-center py-2.5 bg-[#151515] hover:bg-black text-[#F7F5EF] rounded-xl text-xs font-bold uppercase tracking-wider">Claim Profile</button>
                  <button onClick={() => setView('pricing')} className="w-full text-center py-2.5 bg-white border border-[#E8E5DC] hover:border-[#151515] text-[#111111] rounded-xl text-xs font-bold uppercase tracking-wider">Premium Pricing</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    }

    if (view.startsWith('resources/')) {
      const resourceSlug = view.replace('resources/', '');
      return <Resources initialSlug={resourceSlug} setView={handleSetView} />;
    }

    if (view.startsWith('rankings/')) {
      const rankingsSlug = view.replace('rankings/', '');
      return <Rankings initialSlug={rankingsSlug} setView={handleSetView} />;
    }

    // 3. Fully-fledged static views defined as custom layouts for high-fidelity completeness
    if (view === 'categories') {
      return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8 animate-fadeIn text-left">
          <div className="space-y-3 max-w-3xl">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#111111] tracking-tight">Vetted HR Software & Service Categories</h1>
            <p className="text-sm text-[#667085] leading-relaxed">
              Explore our comprehensive directories containing certified ratings and trust indices for each major HR vertical.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pt-4">
            {categories.map(cat => {
              const matchedCount = companies.filter(c => c.status === 'Approved' && (c.main_category_id === cat.id || (c.subcategories && c.subcategories.includes(cat.id)))).length;
              return (
                <div 
                  key={cat.id}
                  onClick={() => setView(`category/${cat.slug}`)}
                  className="bg-white border border-[#E8E5DC] rounded-3xl p-6 hover:shadow-md hover:border-[#151515] transition-all cursor-pointer group flex flex-col justify-between h-56 text-left"
                >
                  <div className="space-y-3">
                    <div className="w-10 h-10 rounded-xl bg-[#F7F5EF] flex items-center justify-center text-[#151515] group-hover:bg-[#151515] group-hover:text-[#F7F5EF] transition-colors">
                      <Layers className="w-5 h-5" />
                    </div>
                    <h3 className="font-bold text-base text-[#111111] group-hover:text-blue-600 transition-colors">{cat.name}</h3>
                    <p className="text-xs text-[#667085] line-clamp-2 leading-relaxed">{cat.description}</p>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-dashed border-[#F1EFE9]">
                    <span className="text-[10px] bg-gray-100 px-2 py-0.5 rounded-full font-mono text-gray-500 font-semibold">{matchedCount} Listing{matchedCount !== 1 ? 's' : ''}</span>
                    <span className="text-xs font-bold text-black flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                      <span>Explore Segment</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      );
    }

    if (view === 'compare') {
      const handleRemoveFromCompare = (id: string) => {
        setCompareList(prev => prev.filter(item => item.id !== id));
      };

      return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10 animate-fadeIn text-left">
          <div className="space-y-2 border-b border-[#E8E5DC] pb-8">
            <h1 className="text-3xl font-extrabold text-[#111111] tracking-tight">Side-by-Side Product Comparison</h1>
            <p className="text-sm text-[#667085]">
              Evaluate administrative features, pricing plans, employees metrics, and verified customer review counts.
            </p>
          </div>

          {compareList.length === 0 ? (
            <div className="bg-white border border-[#E8E5DC] rounded-3xl p-16 text-center space-y-6 max-w-2xl mx-auto">
              <div className="w-14 h-14 bg-[#FCFAF5] rounded-full flex items-center justify-center mx-auto text-[#8A6D29]">
                <RefreshCw className="w-7 h-7" />
              </div>
              <h3 className="text-lg font-bold text-[#111111]">Your comparison tray is empty</h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                Browse our curated categories index and click the comparison checkbox on any vetted provider listing to add them to this real-time overview matrix.
              </p>
              <button onClick={() => setView('categories')} className="bg-[#151515] text-[#F7F5EF] px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-wider">Browse HR Directory</button>
            </div>
          ) : (
            <div className="overflow-x-auto bg-white border border-[#E8E5DC] rounded-3xl shadow-sm">
              <table className="w-full border-collapse text-left text-sm text-[#111111]">
                <thead>
                  <tr className="bg-[#F7F5EF] border-b border-[#E8E5DC]">
                    <th className="p-6 font-mono text-xs uppercase tracking-wider text-gray-400 w-1/4">Key Metrics</th>
                    {compareList.map(co => (
                      <th key={co.id} className="p-6 w-1/4 relative border-l border-[#E8E5DC]">
                        <button 
                          onClick={() => handleRemoveFromCompare(co.id)}
                          className="absolute top-4 right-4 text-gray-400 hover:text-red-500"
                          title="Remove from comparison"
                        >
                          <X className="w-4 h-4" />
                        </button>
                        <div className="space-y-2">
                          <div className="w-10 h-10 rounded-lg bg-black text-white flex items-center justify-center font-bold text-xs">
                            {co.logo_url}
                          </div>
                          <h4 className="font-bold text-base leading-tight mt-2">{co.name}</h4>
                          <span className="text-[10px] text-gray-500 font-mono">{co.city}, {co.country}</span>
                        </div>
                      </th>
                    ))}
                    {compareList.length < 3 && (
                      <th className="p-6 w-1/4 bg-gray-50/50 text-center border-l border-[#E8E5DC]">
                        <button 
                          onClick={() => setView('categories')}
                          className="inline-flex flex-col items-center justify-center gap-2 text-xs font-bold text-gray-400 hover:text-black transition-colors"
                        >
                          <span className="w-8 h-8 rounded-full border-2 border-dashed border-gray-300 flex items-center justify-center text-lg">+</span>
                          <span>Add Firm</span>
                        </button>
                      </th>
                    )}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F1EFE9]">
                  {/* Rating */}
                  <tr>
                    <td className="p-6 font-bold text-xs uppercase font-mono tracking-tight bg-gray-50/30 text-[#667085]">Verified Rating</td>
                    {compareList.map(co => {
                      const avg = getCompanyAverageRating(co.id);
                      const approvedReviews = getCompanyReviews(co.id).filter(r => r.status === 'Approved');
                      return (
                        <td key={co.id} className="p-6 border-l border-[#E8E5DC]">
                          <div className="space-y-1">
                            <div className="text-base font-bold font-mono">{avg.toFixed(1)} / 5.0</div>
                            <RatingStars rating={avg} count={approvedReviews.length} size="sm" />
                          </div>
                        </td>
                      );
                    })}
                    {compareList.length < 3 && <td className="bg-gray-50/10 border-l border-[#E8E5DC]"></td>}
                  </tr>

                  {/* Algorithm Score */}
                  <tr>
                    <td className="p-6 font-bold text-xs uppercase font-mono tracking-tight bg-gray-50/30 text-[#667085]">Index score</td>
                    {compareList.map(co => (
                      <td key={co.id} className="p-6 border-l border-[#E8E5DC] font-semibold text-sm">
                        <span className="bg-[#EBF7E7] text-[#446633] px-2.5 py-1 rounded font-mono font-bold text-xs">
                          {getCompanyRankingScore(co.id)} / 100
                        </span>
                      </td>
                    ))}
                    {compareList.length < 3 && <td className="bg-gray-50/10 border-l border-[#E8E5DC]"></td>}
                  </tr>

                  {/* Pricing Model */}
                  <tr>
                    <td className="p-6 font-bold text-xs uppercase font-mono tracking-tight bg-gray-50/30 text-[#667085]">Pricing Model</td>
                    {compareList.map(co => (
                      <td key={co.id} className="p-6 border-l border-[#E8E5DC] text-xs font-medium">
                        {co.pricing_model || 'Quote Based'}
                      </td>
                    ))}
                    {compareList.length < 3 && <td className="bg-gray-50/10 border-l border-[#E8E5DC]"></td>}
                  </tr>

                  {/* Target Market */}
                  <tr>
                    <td className="p-6 font-bold text-xs uppercase font-mono tracking-tight bg-gray-50/30 text-[#667085]">Target Customers</td>
                    {compareList.map(co => (
                      <td key={co.id} className="p-6 border-l border-[#E8E5DC]">
                        <div className="flex flex-wrap gap-1">
                          {co.target_customers?.map((tgt: string) => (
                            <span key={tgt} className="bg-gray-100 text-gray-600 text-[10px] px-2 py-0.5 rounded">{tgt}</span>
                          )) || <span className="text-gray-400">-</span>}
                        </div>
                      </td>
                    ))}
                    {compareList.length < 3 && <td className="bg-gray-50/10 border-l border-[#E8E5DC]"></td>}
                  </tr>

                  {/* Employee size */}
                  <tr>
                    <td className="p-6 font-bold text-xs uppercase font-mono tracking-tight bg-gray-50/30 text-[#667085]">Company Size</td>
                    {compareList.map(co => (
                      <td key={co.id} className="p-6 border-l border-[#E8E5DC] text-xs font-medium">
                        {co.company_size || '11-50'} Employees
                      </td>
                    ))}
                    {compareList.length < 3 && <td className="bg-gray-50/10 border-l border-[#E8E5DC]"></td>}
                  </tr>

                  {/* Founded */}
                  <tr>
                    <td className="p-6 font-bold text-xs uppercase font-mono tracking-tight bg-gray-50/30 text-[#667085]">Founded Year</td>
                    {compareList.map(co => (
                      <td key={co.id} className="p-6 border-l border-[#E8E5DC] font-mono text-xs text-gray-500">
                        {co.founded_year || '2018'}
                      </td>
                    ))}
                    {compareList.length < 3 && <td className="bg-gray-50/10 border-l border-[#E8E5DC]"></td>}
                  </tr>

                  {/* About excerpt */}
                  <tr>
                    <td className="p-6 font-bold text-xs uppercase font-mono tracking-tight bg-gray-50/30 text-[#667085]">About Brief</td>
                    {compareList.map(co => (
                      <td key={co.id} className="p-6 border-l border-[#E8E5DC] text-xs text-[#667085] leading-relaxed line-clamp-4">
                        {co.description}
                      </td>
                    ))}
                    {compareList.length < 3 && <td className="bg-gray-50/10 border-l border-[#E8E5DC]"></td>}
                  </tr>

                  {/* Actions */}
                  <tr>
                    <td className="p-6 bg-gray-50/30"></td>
                    {compareList.map(co => (
                      <td key={co.id} className="p-6 border-l border-[#E8E5DC]">
                        <button 
                          onClick={() => setView(`company/${co.slug}`)}
                          className="w-full text-center py-2 bg-[#151515] hover:bg-black text-[#F7F5EF] rounded-xl text-xs font-bold uppercase tracking-wider transition-colors"
                        >
                          View Full Profile
                        </button>
                      </td>
                    ))}
                    {compareList.length < 3 && <td className="bg-gray-50/10 border-l border-[#E8E5DC]"></td>}
                  </tr>
                </tbody>
              </table>
            </div>
          )}
        </div>
      );
    }

    if (view === 'pricing') {
      return (
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12 animate-fadeIn text-left">
          <div className="space-y-3 text-center max-w-3xl mx-auto">
            <span className="inline-flex items-center gap-1.5 bg-slate-100 text-slate-700 text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full border border-slate-200">
              <Award className="w-3.5 h-3.5 text-slate-700" />
              <span>Corporate Directory Program</span>
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#111111] tracking-tight">Vetted Vendor Listing Plans</h1>
            <p className="text-base text-[#667085]">
              Claim your profile, configure lead magnets, capture inbound buyer RFQs, and display trust certification badges!
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {pricingPlans.filter(p => p.status === 'Active').map((plan) => {
              const features = pricingFeatures
                .filter(f => f.plan_id === plan.id)
                .sort((a, b) => a.sort_order - b.sort_order);

              let accentColor = 'text-emerald-600';
              if (plan.id === 'plan-premium' || plan.is_featured) {
                accentColor = 'text-indigo-600';
              }

              return (
                <div 
                  key={plan.id}
                  className={`bg-white rounded-3xl p-6 flex flex-col justify-between h-[540px] relative ${
                    plan.is_featured 
                      ? 'border-2 border-[#151515] shadow-md md:-translate-y-2' 
                      : 'border border-[#E8E5DC]'
                  }`}
                >
                  {plan.is_featured && (
                    <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#151515] text-[#F7F5EF] text-[9px] uppercase tracking-wider font-extrabold px-3.5 py-1 rounded-full border border-black">
                      Most Selected
                    </span>
                  )}
                  <div className="space-y-5">
                    <div>
                      <h4 className={`font-bold text-xs uppercase tracking-widest ${accentColor} font-mono`}>
                        {plan.name}
                      </h4>
                      <div className="text-3xl font-extrabold text-[#111111] font-mono mt-2.5">
                        {plan.price}
                        {plan.price !== '$0' && plan.price !== 'Free' && (
                          <span className="text-xs font-sans text-[#667085] font-normal">/month</span>
                        )}
                      </div>
                      <p className="text-[11px] text-gray-500 mt-1.5 leading-relaxed">
                        {plan.description}
                      </p>
                    </div>

                    <ul className="space-y-2.5 text-xs text-[#111111] overflow-y-auto max-h-[220px] pr-1">
                      {features.map((feature) => (
                        <li key={feature.id} className="flex items-start gap-2">
                          <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                          <span className="text-[11px]">{feature.feature_text}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-4">
                    {plan.id === 'plan-free' ? (
                      <button 
                        onClick={() => showToast('Basic tier is already activated for all seeded vendors!', 'info')} 
                        className="w-full py-2.5 bg-[#F7F5EF] hover:bg-gray-200 text-[#111111] rounded-xl text-[11px] font-bold uppercase tracking-wider transition-colors cursor-pointer"
                      >
                        Seeded Default
                      </button>
                    ) : (
                      <button 
                        onClick={() => showToast(`Enterprise Checkout: Subscription upgrades can be activated in your secure Vendor Dashboard under the Claim Profile panel.`, 'info')} 
                        className={`w-full py-2.5 rounded-xl text-[11px] font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                          plan.is_featured 
                            ? 'bg-[#151515] hover:bg-black text-[#F7F5EF]' 
                            : 'bg-[#F7F5EF] text-[#111111] hover:bg-gray-200'
                        }`}
                      >
                        Select {plan.name.replace(' Plan', '').replace(' Bundle', '')}
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      );
    }

    if (view === 'claim') {
      return <ClaimView companies={companies} submitClaim={submitClaim} setView={handleSetView} />;
    }

    if (view === 'advertise') {
      return <Advertise setView={handleSetView} />;
    }

    if (view === 'add-company') {
      return <AddCompanyView categories={categories} addCompany={addCompany} setView={handleSetView} />;
    }

    if (view === 'badges') {
      return <BadgesView companies={companies} />;
    }

    // Default Fallback
    return <Home setView={handleSetView} />;
  };

  if (view.startsWith('badge-preview/')) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-transparent">
        {renderCurrentPage()}
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#FDFCF7] text-[#111111] font-sans antialiased selection:bg-[#FFEBB3] selection:text-[#8A6D29]">
      <Header currentView={view} setView={handleSetView} />
      
      {/* Dynamic Rendered Page Content Area */}
      <main className="flex-grow pt-16">
        {renderCurrentPage()}
      </main>

      {/* Global Minimalist Footer */}
      <footer className="bg-[#151515] text-[#F7F5EF] py-12 border-t border-[#333]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8 text-left">
          <div className="space-y-4">
            <span className="text-base font-extrabold tracking-tight text-white block">HR INDEX</span>
            <p className="text-xs text-[#999] leading-relaxed">
              The Global Vetting Authority in human capital indices, software directories, and cryptographic agency certifications.
            </p>
          </div>
          <div>
            <h5 className="font-bold text-xs uppercase tracking-wider text-[#999] font-mono mb-4">Directories</h5>
            <ul className="space-y-2 text-xs">
              <li><button onClick={() => setView('category/recruitment-agencies')} className="text-gray-400 hover:text-white">Recruitment Agencies</button></li>
              <li><button onClick={() => setView('category/eor-providers')} className="text-gray-400 hover:text-white">EOR Providers</button></li>
              <li><button onClick={() => setView('category/payroll-software')} className="text-gray-400 hover:text-white">Payroll Platforms</button></li>
              <li><button onClick={() => setView('categories')} className="text-gray-400 hover:text-white">Browse All Categories</button></li>
            </ul>
          </div>
          <div>
            <h5 className="font-bold text-xs uppercase tracking-wider text-[#999] font-mono mb-4">Integrations</h5>
            <ul className="space-y-2 text-xs">
              <li><button onClick={() => setView('badges')} className="text-gray-400 hover:text-white">Trust Badges Program</button></li>
              <li><button onClick={() => setView('claim')} className="text-gray-400 hover:text-white">Claim Vendor profile</button></li>
              <li><button onClick={() => setView('pricing')} className="text-gray-400 hover:text-white">Premium Tier Pricing</button></li>
              <li><button onClick={() => setView('add-company')} className="text-gray-400 hover:text-white">Submit Provider Listing</button></li>
            </ul>
          </div>
          <div>
            <h5 className="font-bold text-xs uppercase tracking-wider text-[#999] font-mono mb-4">Administration</h5>
            <ul className="space-y-2 text-xs col-span-1">
              <li><button onClick={() => setView('admin')} className="text-gray-400 hover:text-white">Super Admin Dashboard</button></li>
              <li><button onClick={() => setView('dashboard')} className="text-gray-400 hover:text-white">Vendor Portal Hub</button></li>
              <li className="text-gray-400 font-mono text-[9px] pt-2">© 2026 HR Directory Inc. All Rights Reserved.</li>
            </ul>
          </div>
        </div>
      </footer>

      {/* Floating Toast Notifications */}
      {toasts && toasts.length > 0 && (
        <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 max-w-sm w-full pointer-events-none">
          {toasts.map(toast => (
            <div
              key={toast.id}
              className={`p-4 rounded-xl shadow-xl flex items-start gap-3 border pointer-events-auto text-left bg-white transition-all duration-300 ${
                toast.type === 'success' 
                  ? 'border-emerald-100 text-slate-800 shadow-emerald-950/5' 
                  : toast.type === 'error' 
                    ? 'border-rose-100 text-slate-800 shadow-rose-950/5' 
                    : 'border-blue-100 text-slate-800 shadow-blue-950/5'
              }`}
            >
              {toast.type === 'success' && (
                <div className="w-5 h-5 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center shrink-0 border border-emerald-100">
                  <Check className="w-3 h-3" />
                </div>
              )}
              {toast.type === 'error' && (
                <div className="w-5 h-5 bg-rose-50 text-rose-600 rounded-full flex items-center justify-center shrink-0 border border-rose-100">
                  <X className="w-3 h-3" />
                </div>
              )}
              {toast.type === 'info' && (
                <div className="w-5 h-5 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center shrink-0 border border-blue-100">
                  <Info className="w-3 h-3" />
                </div>
              )}
              <div className="flex-grow space-y-0.5">
                <p className="text-xs font-semibold leading-relaxed text-slate-900">{toast.message}</p>
              </div>
              <button
                onClick={() => removeToast(toast.id)}
                className="text-slate-400 hover:text-slate-600 shrink-0 p-0.5 rounded hover:bg-slate-50 transition-colors cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// Visual Error Boundary to handle runtime exceptions gracefully
class ErrorBoundary extends Component<
  { children: React.ReactNode },
  { hasError: boolean; error: Error | null }
> {
  props!: { children: React.ReactNode };
  state = { hasError: false, error: null as Error | null };

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error("ErrorBoundary caught an uncaught exception:", error, errorInfo);
  }

  handleReset = () => {
    try {
      localStorage.clear();
    } catch (e) {
      console.warn("Failed to clear localStorage:", e);
    }
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#FDFCF7] text-[#111111] font-sans flex flex-col justify-center items-center p-6 text-center">
          <div className="max-w-md w-full bg-white border border-[#E8E5DC] rounded-3xl p-8 space-y-6 shadow-sm">
            <div className="w-12 h-12 bg-red-50 text-red-600 rounded-full flex items-center justify-center mx-auto border border-red-100">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <div className="space-y-2">
              <h1 className="text-xl font-extrabold tracking-tight">An Unexpected Error Occurred</h1>
              <p className="text-xs text-[#667085] leading-relaxed">
                The application encountered a runtime rendering issue. This is usually caused by outdated or corrupted local storage state.
              </p>
            </div>
            {this.state.error && (
              <div className="bg-[#FCFAF5] border border-[#E8E5DC] rounded-xl p-3 text-[11px] font-mono text-left text-red-700 max-h-32 overflow-auto">
                {this.state.error.toString()}
              </div>
            )}
            <div className="flex flex-col gap-2 pt-2">
              <button
                onClick={this.handleReset}
                className="w-full py-3 bg-[#151515] hover:bg-black text-[#F7F5EF] rounded-2xl text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
              >
                Clear Cache & Reset
              </button>
              <button
                onClick={() => window.location.reload()}
                className="w-full py-3 bg-white border border-[#E8E5DC] hover:border-[#151515] rounded-2xl text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
              >
                Try Reloading Only
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

// Application Bootstrap Entrypoint
const container = document.getElementById('root');
if (container) {
  const root = createRoot(container);
  root.render(
    <React.StrictMode>
      <AppProvider>
        <ErrorBoundary>
          <AppContent />
        </ErrorBoundary>
      </AppProvider>
    </React.StrictMode>
  );
}

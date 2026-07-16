import React, { useState, useMemo } from 'react';
import { useApp } from '../AppContext';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { RatingStars } from '../components/RatingStars';
import { ReviewCard } from '../components/ReviewCard';
import { AdSlot } from '../components/AdSlot';
import { 
  CheckCircle, Globe, Mail, Phone, Calendar, Users, 
  MapPin, HelpCircle, Star, ArrowRight, ShieldCheck, 
  ListCollapse, MessageSquarePlus, DollarSign, Award, Send, X, Bookmark
} from 'lucide-react';

interface CompanyProfileProps {
  companySlug: string;
  setView: (view: string) => void;
  compareList: string[];
  setCompareList: React.Dispatch<React.SetStateAction<string[]>>;
}

export const CompanyProfile: React.FC<CompanyProfileProps> = ({ companySlug, setView, compareList, setCompareList }) => {
  const { 
    companies, categories, reviews, submitLead, submitReview, submitClaim,
    getCompanyAverageRating, getCompanyReviews, getCompanyBadgesList, getCompanyRankingScore, currentUser,
    bookmarkedCompanyIds, toggleBookmarkCompany, updateReviewVerificationStatus, showToast
  } = useApp();

  // Find active company
  const company = useMemo(() => {
    return companies.find(c => c.slug === companySlug);
  }, [companies, companySlug]);

  // Lead Form state
  const [leadName, setLeadName] = useState('');
  const [leadEmail, setLeadEmail] = useState('');
  const [leadPhone, setLeadPhone] = useState('');
  const [leadCompany, setLeadCompany] = useState('');
  const [leadRequirement, setLeadRequirement] = useState('');
  const [leadBudget, setLeadBudget] = useState('');
  const [leadMsg, setLeadMsg] = useState('');
  const [leadSuccess, setLeadSuccess] = useState(false);

  // Review Form state
  const [reviewName, setReviewName] = useState('');
  const [reviewEmail, setReviewEmail] = useState('');
  const [reviewTitle, setReviewTitle] = useState('');
  const [reviewCompany, setReviewCompany] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewType, setReviewType] = useState<'Client' | 'User' | 'Candidate' | 'Partner'>('Client');
  const [reviewPros, setReviewPros] = useState('');
  const [reviewCons, setReviewCons] = useState('');
  const [reviewComment, setReviewComment] = useState('');
  const [reviewRecommend, setReviewRecommend] = useState(true);
  const [reviewSuccess, setReviewSuccess] = useState(false);
  const [reviewEmailError, setReviewEmailError] = useState('');
  const [submittedReviewEmail, setSubmittedReviewEmail] = useState('');
  const [simulatedVerified, setSimulatedVerified] = useState(false);

  // Claim state
  const [claimSuccess, setClaimSuccess] = useState(false);

  const matchedCategory = useMemo(() => {
    if (!company) return null;
    return categories.find(cat => cat.id === company.main_category_id);
  }, [categories, company]);

  const approvedReviews = useMemo(() => {
    if (!company) return [];
    return reviews.filter(r => r.company_id === company.id && (r.status === 'Approved' || r.verification_status === 'Verified Customer' || r.verification_status === 'Disputed' || r.verification_status === 'Published'));
  }, [reviews, company]);

  const selectedCompanies = useMemo(() => {
    return compareList
      .map(item => {
        if (typeof item === 'string') {
          return companies.find(c => c.id === item);
        }
        return item;
      })
      .filter((c): c is NonNullable<typeof c> => !!c);
  }, [compareList, companies]);

  if (!company) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center space-y-4">
        <h2 className="text-xl font-bold">Vendor Profile Not Found</h2>
        <p className="text-xs text-[#667085]">The requested HR vendor slug does not exist on our servers.</p>
        <button onClick={() => setView('home')} className="bg-[#151515] text-[#F7F5EF] px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider">Back to Home</button>
      </div>
    );
  }

  const avgRating = getCompanyAverageRating(company.id);
  const totalBadges = getCompanyBadgesList(company.id);
  const score = getCompanyRankingScore(company.id);

  // Find alternatives/similar
  const alternatives = companies
    .filter(c => c.main_category_id === company.main_category_id && c.id !== company.id && c.status === 'Approved')
    .slice(0, 3);

  const handleCompareToggle = (id: string) => {
    const co = companies.find(c => c.id === id);
    if (!co) return;

    setCompareList((prev: any[]) => {
      const exists = prev.find(item => {
        if (typeof item === 'string') return item === id;
        return item?.id === id;
      });

      if (exists) {
        return prev.filter(item => {
          const itemId = typeof item === 'string' ? item : item?.id;
          return itemId !== id;
        });
      } else {
        // Enforce same-category constraint
        if (prev.length > 0) {
          const firstItem = prev[0];
          const firstItemCategory = typeof firstItem === 'string'
            ? companies.find(c => c.id === firstItem)?.main_category_id
            : firstItem?.main_category_id;

          if (firstItemCategory && firstItemCategory !== co.main_category_id) {
            showToast('Comparison is only allowed between companies within the same category.', 'error');
            return prev;
          }
        }

        if (prev.length >= 3) {
          showToast('You can compare a maximum of 3 companies simultaneously.', 'error');
          return prev;
        }
        return [...prev, co];
      }
    });
  };

  // Handlers
  const handleLeadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!leadName || !leadEmail || !leadCompany || !leadRequirement) {
      showToast('Please fill out all mandatory fields.', 'error');
      return;
    }
    submitLead({
      company_id: company.id,
      name: leadName,
      email: leadEmail,
      phone: leadPhone || undefined,
      company_name: leadCompany,
      requirement: leadRequirement,
      budget: leadBudget || undefined,
      message: leadMsg,
      source_page: `/company/${company.slug}`
    });
    setLeadSuccess(true);
    // Reset
    setLeadName('');
    setLeadEmail('');
    setLeadPhone('');
    setLeadCompany('');
    setLeadRequirement('');
    setLeadBudget('');
    setLeadMsg('');
    setTimeout(() => setLeadSuccess(false), 5000);
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setReviewEmailError('');

    if (!reviewName || !reviewEmail || !reviewTitle || !reviewComment || !reviewPros || !reviewCons) {
      showToast('Please complete all fields for the trust review validation.', 'error');
      return;
    }

    const publicDomains = ['gmail.com', 'yahoo.com', 'outlook.com', 'hotmail.com', 'protonmail.com', 'proton.me', 'aol.com', 'icloud.com', 'zoho.com', 'mail.com'];
    const emailDomain = reviewEmail.split('@')[1]?.toLowerCase().trim();
    
    if (!emailDomain || publicDomains.includes(emailDomain)) {
      setReviewEmailError('Review Blocked: We only accept business/corporate email addresses (e.g., name@yourcompany.com). Public email providers like Gmail, Yahoo, Hotmail, and Proton are rejected to prevent fraud.');
      return;
    }

    // Save reviewer email for simulation
    const emailToSimulate = reviewEmail;
    setSubmittedReviewEmail(emailToSimulate);
    setSimulatedVerified(false);

    submitReview({
      company_id: company.id,
      reviewer_name: reviewName,
      reviewer_email: emailToSimulate,
      reviewer_job_title: reviewTitle,
      reviewer_company: reviewCompany || 'Independent',
      review_type: reviewType,
      rating: reviewRating,
      pros: reviewPros,
      cons: reviewCons,
      comment: reviewComment,
      would_recommend: reviewRecommend
    });

    setReviewSuccess(true);
    
    // Reset inputs
    setReviewName('');
    setReviewEmail('');
    setReviewTitle('');
    setReviewCompany('');
    setReviewPros('');
    setReviewCons('');
    setReviewComment('');
  };

  const handleClaimRequest = () => {
    submitClaim({
      company_id: company.id,
      requester_name: currentUser.name,
      requester_email: currentUser.email,
      requester_phone: '',
      message: `Direct claim request from active user role ${currentUser.role}`,
      business_domain: company.website ? company.website.replace('https://', '').replace('http://', '').split('/')[0] : 'admin.domain.com'
    });
    setClaimSuccess(true);
    setTimeout(() => setClaimSuccess(false), 5000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 text-left animate-fadeIn">
      {/* Breadcrumbs */}
      <Breadcrumbs 
        levels={[
          { name: 'Categories', view: 'categories' },
          { name: matchedCategory?.name || 'Services', view: matchedCategory ? `category/${matchedCategory.slug}` : undefined },
          { name: company.name }
        ]} 
        setView={setView} 
      />

      {/* 1. Profile Header Hero */}
      <div className="bg-white border border-[#E8E5DC] rounded-[28px] p-6 md:p-8 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative overflow-hidden">
        {company.is_featured && (
          <span className="absolute top-0 right-0 bg-[#FFF9E6] text-[#8A6D29] text-[10px] font-bold uppercase tracking-wider px-4 py-1.5 rounded-bl-2xl border-l border-b border-[#FFEBB3]">
            Sponsor placement
          </span>
        )}

        <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-center">
          {/* Logo block */}
          <div className="w-20 h-20 bg-[#151515] text-white rounded-2xl flex items-center justify-center font-bold text-2xl tracking-tight shrink-0 shadow">
            {company.logo_url}
          </div>

          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#111111] tracking-tight leading-none">
                {company.name}
              </h1>
              {company.is_verified && (
                <span className="inline-flex items-center gap-1 bg-[#EBF7E7] text-[#446633] text-[11px] font-semibold px-2.5 py-0.5 rounded-full border border-[#D4EAD0]">
                  <CheckCircle className="w-3.5 h-3.5 text-[#8BAE7C]" />
                  <span>Verified Website</span>
                </span>
              )}
            </div>

            <p className="text-sm text-[#667085] leading-relaxed max-w-2xl">
              {company.description}
            </p>

            <div className="flex flex-wrap items-center gap-y-1.5 gap-x-4 text-xs pt-1 text-gray-500">
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5" />
                <span>{company.city}, {company.country}</span>
              </span>
              <span>•</span>
              <span className="hover:underline text-blue-600 font-medium">
                <a href={company.website} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1">
                  <Globe className="w-3.5 h-3.5" />
                  <span>Visit website</span>
                </a>
              </span>
            </div>
          </div>
        </div>

        {/* Action button bar */}
        <div className="flex flex-row md:flex-col gap-3 w-full md:w-auto pt-4 md:pt-0 border-t md:border-t-0 border-[#E8E5DC] shrink-0">
          <button 
            onClick={() => handleCompareToggle(company.id)}
            className={`flex-1 md:flex-none text-center px-4 py-2.5 rounded-xl text-xs font-bold uppercase border tracking-wider transition-all cursor-pointer ${
              compareList.some(item => (typeof item === 'string' ? item === company.id : item?.id === company.id))
                ? 'bg-indigo-600 text-white border-indigo-600 shadow-md shadow-indigo-600/10' 
                : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700'
            }`}
          >
            {compareList.some(item => (typeof item === 'string' ? item === company.id : item?.id === company.id)) ? '✓ Added to Compare' : '＋ Add to Compare'}
          </button>

          <button 
            onClick={() => toggleBookmarkCompany(company.id)}
            className={`flex-1 md:flex-none flex items-center justify-center gap-1.5 text-center px-4 py-2.5 rounded-xl text-xs font-bold uppercase border tracking-wider transition-all cursor-pointer ${
              bookmarkedCompanyIds.includes(company.id)
                ? 'bg-amber-500 hover:bg-amber-600 text-white border-amber-500 shadow-md shadow-amber-500/15' 
                : 'bg-white hover:bg-slate-50 border-[#E8E5DC] text-slate-700'
            }`}
          >
            <Bookmark className={`w-3.5 h-3.5 ${bookmarkedCompanyIds.includes(company.id) ? 'fill-current text-white' : 'text-slate-400'}`} />
            <span>{bookmarkedCompanyIds.includes(company.id) ? 'Bookmarked' : 'Bookmark Profile'}</span>
          </button>

          {!company.owner_user_id ? (
            <button 
              onClick={handleClaimRequest}
              disabled={claimSuccess}
              className={`flex-1 md:flex-none text-center px-4 py-2.5 rounded-xl text-xs font-bold uppercase border tracking-wider transition-colors cursor-pointer ${
                claimSuccess 
                  ? 'bg-[#EBF7E7] text-[#446633] border-[#D4EAD0]' 
                  : 'bg-white hover:bg-gray-50 border-[#E8E5DC] text-gray-700'
              }`}
            >
              {claimSuccess ? 'Claim Submitted' : 'Claim Profile'}
            </button>
          ) : (
            <span className="text-xs text-[#8BAE7C] font-semibold text-center md:text-right py-1">
              ✓ Profile claimed & managed
            </span>
          )}

          <a 
            href="#rfq-form"
            className="flex-1 md:flex-none text-center bg-[#151515] hover:bg-[#333] text-white font-bold px-5 py-2.5 rounded-xl text-xs uppercase tracking-wider transition-colors shadow-sm"
          >
            Request Quote
          </a>
        </div>
      </div>

      {/* 2. Main content grids */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left column (About, Quick facts, Services) */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* About Segment */}
          <div className="bg-white border border-[#E8E5DC] rounded-[20px] p-6 md:p-8 space-y-4 shadow-sm">
            <h2 className="text-lg font-bold text-[#111111] border-b border-[#F1EFE9] pb-2.5 uppercase tracking-wider text-xs">
              Overview & Capabilities
            </h2>
            <p className="text-sm text-gray-700 leading-relaxed font-sans whitespace-pre-wrap">
              {company.about}
            </p>
          </div>

          {/* Quick Facts panel */}
          <div className="bg-white border border-[#E8E5DC] rounded-[20px] p-6 shadow-sm space-y-4">
            <h2 className="text-lg font-bold text-[#111111] border-b border-[#F1EFE9] pb-2.5 uppercase tracking-wider text-xs">
              Platform Quick Facts
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-sans">
              <div className="flex justify-between py-2 border-b border-[#F1EFE9]">
                <span className="text-[#667085] flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Main Headquarter</span>
                </span>
                <span className="font-semibold text-[#111111]">{company.city}, {company.country}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-[#F1EFE9]">
                <span className="text-[#667085] flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Founded Year</span>
                </span>
                <span className="font-semibold text-[#111111]">{company.founded_year}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-[#F1EFE9]">
                <span className="text-[#667085] flex items-center gap-1">
                  <Users className="w-3.5 h-3.5" />
                  <span>Company Sizing</span>
                </span>
                <span className="font-semibold text-[#111111]">{company.company_size} employees</span>
              </div>
              <div className="flex justify-between py-2 border-b border-[#F1EFE9]">
                <span className="text-[#667085] flex items-center gap-1">
                  <DollarSign className="w-3.5 h-3.5" />
                  <span>Pricing Model</span>
                </span>
                <span className="font-semibold text-[#111111]">{company.pricing_model}</span>
              </div>
            </div>

            {/* Target, Language, Regions arrays */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-2 text-xs">
              <div className="space-y-1">
                <span className="font-bold uppercase tracking-wider text-[10px] text-gray-500">Target Customers</span>
                <div className="flex flex-wrap gap-1">
                  {(company.target_customers || []).map(t => (
                    <span key={t} className="bg-[#DDEBFF] text-[#1D4ED8] px-2 py-0.5 rounded text-[10px]">{t}</span>
                  ))}
                </div>
              </div>
              <div className="space-y-1">
                <span className="font-bold uppercase tracking-wider text-[10px] text-gray-500">Operation Languages</span>
                <div className="flex flex-wrap gap-1">
                  {(company.languages || []).map(t => (
                    <span key={t} className="bg-gray-100 text-gray-600 px-2 py-0.5 rounded text-[10px]">{t}</span>
                  ))}
                </div>
              </div>
              <div className="space-y-1">
                <span className="font-bold uppercase tracking-wider text-[10px] text-gray-500">Regions Serviced</span>
                <div className="flex flex-wrap gap-1">
                  {(company.regions_served || []).map(t => (
                    <span key={t} className="bg-[#EBF7E7] text-[#446633] px-2 py-0.5 rounded text-[10px]">{t}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* AdSense Placement After Intro */}
          <AdSlot id={`ad-company-after-intro-${company.slug}`} placementName="Profile Mid-Post Ad" size="leaderboard" />

          {/* Services offered & Allocations */}
          {((company.main_services && company.main_services.length > 0) || (company.other_services && company.other_services.length > 0)) ? (
            <div className="bg-white border border-[#E8E5DC] rounded-[20px] p-6 shadow-sm space-y-6">
              <div>
                <h2 className="text-sm font-extrabold text-[#111111] uppercase tracking-wider flex items-center gap-2">
                  <span>Service Capabilities & Allocation</span>
                </h2>
                <p className="text-[11px] text-gray-500 mt-0.5">Verified distribution of focus across operational services.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-gray-700">
                {/* Main Services */}
                {company.main_services && company.main_services.length > 0 && (
                  <div className="space-y-3">
                    <h3 className="font-bold text-[11px] uppercase tracking-wider text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-lg inline-block">
                      Main Services
                    </h3>
                    <div className="space-y-3">
                      {company.main_services.map((srv, idx) => (
                        <div key={idx} className="space-y-1">
                          <div className="flex justify-between font-semibold text-slate-800 text-xs">
                            <span>{srv.name}</span>
                            <span className="font-mono">{srv.percentage}%</span>
                          </div>
                          <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                            <div className="bg-indigo-600 h-full rounded-full transition-all duration-500" style={{ width: `${srv.percentage}%` }} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Other Services */}
                {company.other_services && company.other_services.length > 0 && (
                  <div className="space-y-3">
                    <h3 className="font-bold text-[11px] uppercase tracking-wider text-sky-700 bg-sky-50 px-2.5 py-1 rounded-lg inline-block">
                      Other Services
                    </h3>
                    <div className="space-y-3">
                      {company.other_services.map((srv, idx) => (
                        <div key={idx} className="space-y-1">
                          <div className="flex justify-between font-semibold text-slate-800 text-xs">
                            <span>{srv.name}</span>
                            <span className="font-mono">{srv.percentage}%</span>
                          </div>
                          <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                            <div className="bg-sky-400 h-full rounded-full transition-all duration-500" style={{ width: `${srv.percentage}%` }} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Legacy Subcategories fallback if present */}
              {company.subcategories && company.subcategories.length > 0 && (
                <div className="border-t border-slate-100 pt-4">
                  <div className="font-bold text-[10px] text-slate-400 uppercase tracking-wider mb-2">Search specialties mapping:</div>
                  <div className="flex flex-wrap gap-1.5">
                    {company.subcategories.map(catId => {
                      const subCat = categories.find(c => c.id === catId);
                      return (
                        <span key={catId} className="bg-slate-50 text-slate-600 border border-slate-200 px-2.5 py-0.5 rounded-full text-[10px] font-medium">
                          {subCat?.name || catId}
                        </span>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          ) : (
            company.subcategories && company.subcategories.length > 0 && (
              <div className="bg-white border border-[#E8E5DC] rounded-[20px] p-6 shadow-sm space-y-3">
                <h2 className="text-lg font-bold text-[#111111] border-b border-[#F1EFE9] pb-2.5 uppercase tracking-wider text-xs">
                  Capabilities Checklist
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-gray-700">
                  {company.subcategories.map(catId => {
                    const subCat = categories.find(c => c.id === catId);
                    return (
                      <div key={catId} className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#8BAE7C]" />
                        <span>{subCat?.name || catId} Specialist</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )
          )}

          {/* Suggested Alternatives */}
          {alternatives.length > 0 && (
            <div className="bg-white border border-slate-200 rounded-[20px] p-6 shadow-sm space-y-5">
              <div className="border-b border-slate-100 pb-3 flex items-center justify-between">
                <div>
                  <h2 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider flex items-center gap-2">
                    <Award className="w-4 h-4 text-indigo-500" />
                    <span>Suggested Alternatives</span>
                  </h2>
                  <p className="text-[11px] text-slate-400 mt-1">Similar providers in the {matchedCategory?.name || 'same'} category directory.</p>
                </div>
                <span className="text-[10px] font-bold font-mono text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full uppercase">
                  {matchedCategory?.name}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {alternatives.map(alt => {
                  const isAltComparing = compareList.some(item => (typeof item === 'string' ? item === alt.id : item?.id === alt.id));
                  const altRating = getCompanyAverageRating(alt.id);
                  return (
                    <div 
                      key={alt.id}
                      className={`border rounded-2xl p-4 flex flex-col justify-between transition-all group/alt relative bg-slate-50/50 hover:bg-white hover:shadow-md ${
                        isAltComparing ? 'border-indigo-600/80 ring-2 ring-indigo-500/10' : 'border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      {/* Top content */}
                      <div className="space-y-3">
                        <div className="flex items-start justify-between">
                          {/* Logo */}
                          <div 
                            onClick={() => setView(`company/${alt.slug}`)}
                            className="w-10 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center font-bold text-base cursor-pointer hover:scale-105 transition-transform"
                          >
                            {alt.logo_url}
                          </div>
                          
                          {/* View Profile small button */}
                          <button 
                            onClick={() => setView(`company/${alt.slug}`)}
                            className="text-[10px] font-bold text-slate-400 hover:text-indigo-600 flex items-center gap-0.5 group-hover/alt:translate-x-0.5 transition-all cursor-pointer uppercase tracking-wider"
                          >
                            <span>Profile</span>
                            <ArrowRight className="w-3 h-3" />
                          </button>
                        </div>

                        <div className="space-y-1">
                          <h4 
                            onClick={() => setView(`company/${alt.slug}`)}
                            className="font-bold text-slate-800 text-xs hover:text-indigo-600 transition-colors cursor-pointer leading-snug truncate"
                            title={alt.name}
                          >
                            {alt.name}
                          </h4>
                          
                          <div className="flex items-center gap-1.5 text-[10px] text-slate-400">
                            <MapPin className="w-3 h-3 text-slate-300 shrink-0" />
                            <span className="truncate">{alt.city}, {alt.country}</span>
                          </div>
                        </div>

                        {/* Rating block */}
                        <div className="flex items-center gap-1 bg-white border border-slate-100/80 px-2 py-1 rounded-xl w-max shadow-sm/30">
                          <span className="text-amber-500 text-[10px]">★</span>
                          <span className="font-bold font-mono text-[10px] text-slate-700">{altRating.toFixed(1)}</span>
                          <span className="text-slate-300 text-[9px]">/5</span>
                        </div>
                      </div>

                      {/* Bottom Compare Trigger checkbox */}
                      <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                        <label className="inline-flex items-center gap-2 text-xs text-slate-500 font-semibold cursor-pointer hover:text-indigo-600 select-none transition-colors w-full group/cb">
                          <input 
                            type="checkbox"
                            checked={isAltComparing}
                            onChange={() => handleCompareToggle(alt.id)}
                            className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500/30 w-4 h-4 cursor-pointer transition-all hover:border-indigo-400 focus:border-indigo-500"
                          />
                          <span className="text-[10px] uppercase tracking-wider">Add to Compare</span>
                        </label>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

        </div>

        {/* Right column (Trust Score, Badges, RFQ Form) */}
        <div className="lg:col-span-4 space-y-8">
          
          {/* Dynamic Trust Score Breakout */}
          <div className="bg-[#151515] text-white rounded-[20px] p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#AAA]">Dynamic Trust Score</span>
              <span className="text-[#8BAE7C] text-xs font-mono font-bold">100-pt Metric</span>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-[#222] border border-[#333] rounded-2xl flex flex-col items-center justify-center shrink-0">
                <span className="text-2xl font-extrabold font-mono text-white leading-none">{score}</span>
                <span className="text-[10px] text-gray-500 font-mono mt-0.5">/100</span>
              </div>
              <div className="text-xs text-[#DDD] space-y-0.5">
                <div className="font-bold">Algorithmic Rank Score</div>
                <p className="text-[10px] text-[#888] leading-tight">Calculated based on verified domain profiles and client retention surveys.</p>
              </div>
            </div>
          </div>

          {/* Earned Badges block */}
          {totalBadges.length > 0 && (
            <div className="bg-white border border-[#E8E5DC] rounded-[20px] p-6 shadow-sm space-y-3">
              <h3 className="font-bold text-xs uppercase tracking-wider text-gray-500 flex items-center gap-1.5">
                <Award className="w-4 h-4 text-[#E7C76F]" />
                <span>Earned Badges ({totalBadges.length})</span>
              </h3>
              <div className="space-y-2">
                {totalBadges.map(badge => (
                  <div 
                    key={badge.id}
                    onClick={() => setView(`badges/verify/VER-${company.id.toUpperCase()}-${badge.slug.substring(0, 5).toUpperCase()}`)}
                    className={`flex items-center gap-3 p-2.5 rounded-xl border cursor-pointer transition-colors hover:bg-opacity-80 ${badge.design_style.bgColor} ${badge.design_style.borderColor}`}
                    title="Click to check verification stamp"
                  >
                    <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center shrink-0 border border-inherit">
                      <Award className={`w-4 h-4 ${badge.design_style.iconColor}`} />
                    </div>
                    <div className="text-left">
                      <div className={`font-bold text-xs leading-none ${badge.design_style.textColor}`}>{badge.name}</div>
                      <span className="text-[9px] text-[#667085] leading-none block mt-0.5">Click to verify stamp</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* RFQ / Lead captures form */}
          <div id="rfq-form" className="bg-white border border-[#E8E5DC] rounded-[20px] p-6 shadow-sm space-y-4">
            <div className="border-b border-[#F1EFE9] pb-3 text-left">
              <h3 className="font-bold text-[#111111] text-sm flex items-center gap-1.5 uppercase tracking-wider text-xs">
                <Send className="w-4 h-4 text-[#8BAE7C]" />
                <span>Submit RFP / Message</span>
              </h3>
              <p className="text-[11px] text-[#667085] mt-1">Connect with the {company.name} client team.</p>
            </div>

            {leadSuccess ? (
              <div className="bg-[#EBF7E7] border border-[#D4EAD0] text-[#446633] rounded-xl p-4 text-xs text-center space-y-2">
                <div className="font-bold">✓ RFP Sent Successfully!</div>
                <p>The vendor has received your requirements and will reply via your corporate email within 24 business hours.</p>
              </div>
            ) : (
              <form onSubmit={handleLeadSubmit} className="space-y-3.5 text-xs text-left">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-[#667085]">Full Name *</label>
                  <input 
                    type="text" 
                    required
                    placeholder="Amanda Smith"
                    value={leadName}
                    onChange={(e) => setLeadName(e.target.value)}
                    className="w-full bg-[#F7F5EF] border border-[#E8E5DC] rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-black"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-[#667085]">Work Email *</label>
                    <input 
                      type="email" 
                      required
                      placeholder="amanda@company.com"
                      value={leadEmail}
                      onChange={(e) => setLeadEmail(e.target.value)}
                      className="w-full bg-[#F7F5EF] border border-[#E8E5DC] rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-black"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-[#667085]">Phone (Optional)</label>
                    <input 
                      type="tel" 
                      placeholder="+65 9123 4567"
                      value={leadPhone}
                      onChange={(e) => setLeadPhone(e.target.value)}
                      className="w-full bg-[#F7F5EF] border border-[#E8E5DC] rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-black"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-[#667085]">Organization Name *</label>
                  <input 
                    type="text" 
                    required
                    placeholder="Innovate Singapore"
                    value={leadCompany}
                    onChange={(e) => setLeadCompany(e.target.value)}
                    className="w-full bg-[#F7F5EF] border border-[#E8E5DC] rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-black"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-[#667085]">Core Requirement *</label>
                  <select 
                    required
                    value={leadRequirement}
                    onChange={(e) => setLeadRequirement(e.target.value)}
                    className="w-full bg-[#F7F5EF] border border-[#E8E5DC] rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-black cursor-pointer"
                  >
                    <option value="">-- Choose Segment --</option>
                    <option value="Offshore Talent Recruiting">Offshore Talent Recruiting</option>
                    <option value="Executive Sourcing Search">Executive Sourcing Search</option>
                    <option value="SaaS Payroll Migration">SaaS Payroll Migration</option>
                    <option value="EOR Global Onboarding">EOR Global Onboarding</option>
                    <option value="Strategic Advisory Consultation">Strategic Advisory Consultation</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-[#667085]">Estimated Budget</label>
                  <input 
                    type="text" 
                    placeholder="e.g. $5,000 / month"
                    value={leadBudget}
                    onChange={(e) => setLeadBudget(e.target.value)}
                    className="w-full bg-[#F7F5EF] border border-[#E8E5DC] rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-black"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-[#667085]">Message Details</label>
                  <textarea 
                    rows={3}
                    placeholder="Share brief project specs..."
                    value={leadMsg}
                    onChange={(e) => setLeadMsg(e.target.value)}
                    className="w-full bg-[#F7F5EF] border border-[#E8E5DC] rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-black"
                  />
                </div>

                <button 
                  type="submit"
                  className="w-full bg-[#151515] hover:bg-black text-white py-3 rounded-xl text-xs font-bold uppercase tracking-wider shadow cursor-pointer transition-colors"
                >
                  Submit Quote Request
                </button>
              </form>
            )}
          </div>

        </div>

      </div>

      {/* 3. Customer Reviews Section */}
      <div className="border-t border-[#E8E5DC] pt-12 space-y-8 text-left">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#F1EFE9] pb-4">
          <div className="space-y-1">
            <h2 className="text-xl font-extrabold text-[#111111] tracking-tight">Customer Review Hub</h2>
            <p className="text-xs text-[#667085]">Verified ratings from active users, HR administrators, and placement candidates.</p>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <div className="flex items-center gap-1.5">
              <RatingStars rating={avgRating} count={approvedReviews.length} size="lg" />
            </div>
            <a 
              href="#review-form-block"
              className="bg-[#151515] hover:bg-[#333] text-white font-bold px-4 py-2.5 rounded-xl text-xs uppercase tracking-wider inline-flex items-center gap-1.5"
            >
              <MessageSquarePlus className="w-4 h-4" />
              <span>Write a Review</span>
            </a>
          </div>
        </div>

        {/* Reviews stream */}
        {approvedReviews.length > 0 ? (
          <div className="space-y-6">
            {approvedReviews.map(rev => (
              <ReviewCard key={rev.id} review={rev} />
            ))}
          </div>
        ) : (
          <div className="bg-white border border-[#E8E5DC] rounded-3xl p-12 text-center space-y-3">
            <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center text-gray-400 mx-auto">
              ★
            </div>
            <h4 className="font-bold text-[#111111]">No approved reviews yet</h4>
            <p className="text-xs text-[#667085]">Be the very first professional to share your collaboration experience with this vendor.</p>
          </div>
        )}

        {/* 4. Write a Review Block Form */}
        <div id="review-form-block" className="bg-white border border-[#E8E5DC] rounded-[20px] p-6 md:p-8 shadow-sm space-y-6">
          <div className="text-left space-y-1 border-b border-[#F1EFE9] pb-3">
            <h3 className="font-bold text-[#111111] text-base uppercase tracking-wider text-xs">Share Your Service Experience</h3>
            <p className="text-xs text-[#667085]">Help directories make better, transparent ranking determinations. Review takes 3 minutes.</p>
          </div>

          {reviewSuccess ? (
            <div className="bg-[#EBF7E7] border border-[#D4EAD0] text-[#446633] rounded-2xl p-6 text-xs text-left space-y-4 shadow-sm">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-sm shrink-0">
                  ✓
                </div>
                <div>
                  <h4 className="font-bold text-emerald-900 text-sm">Review Submitted (Phase 1/3 Complete)</h4>
                  <p className="text-emerald-800 mt-1">To ensure absolute ranking trust, the platform has generated a verification token and dispatched a confirmation link to your business email <strong>{submittedReviewEmail}</strong>.</p>
                </div>
              </div>

              {!simulatedVerified ? (
                <div className="bg-white border border-emerald-200 rounded-xl p-4 space-y-3">
                  <div className="font-bold text-gray-900 uppercase tracking-wider text-[10px]">💡 ENTERPRISE SANDBOX UTILITY</div>
                  <p className="text-gray-600">In the live production environment, the reviewer confirms via their secure corporate inbox. For this sandbox demonstration, authorize verification instantly:</p>
                  
                  <button
                    type="button"
                    onClick={() => {
                      // Find the new review
                      const newlyCreated = reviews.find(r => r.reviewer_email === submittedReviewEmail && r.company_id === company.id);
                      if (newlyCreated) {
                        updateReviewVerificationStatus(newlyCreated.id, 'Waiting for Vendor');
                        setSimulatedVerified(true);
                      } else {
                        showToast('Could not find newly created review. Please try again.', 'error');
                      }
                    }}
                    className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-4 py-2.5 rounded-lg text-[10px] uppercase tracking-wider transition-colors inline-flex items-center gap-2 cursor-pointer"
                  >
                    Authorize Verification Link Instantly
                  </button>
                </div>
              ) : (
                <div className="bg-[#ECFDF5] border border-[#A7F3D0] text-[#047857] rounded-xl p-4 space-y-2">
                  <div className="font-bold uppercase tracking-wider text-[10px] flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                    <span>✓ Email Verified! (Phase 2/3 Complete)</span>
                  </div>
                  <p className="text-xs text-[#065F46]">Your corporate identity has been verified as <strong>{submittedReviewEmail}</strong>. The review's status is now <strong>'Waiting for Vendor Verification'</strong>.</p>
                  <p className="text-xs text-[#065F46]">The vendor <strong>{company.name}</strong> has received a notification to verify if you are a genuine customer in their client records! You can switch roles to <strong>Company Vendor</strong> to access the Vendor Dispute Portal.</p>
                  
                  <button
                    type="button"
                    onClick={() => {
                      setReviewSuccess(false);
                      setSimulatedVerified(false);
                    }}
                    className="mt-2 text-emerald-800 hover:text-emerald-950 font-bold underline cursor-pointer"
                  >
                    Submit another review
                  </button>
                </div>
              )}
            </div>
          ) : (
            <form onSubmit={handleReviewSubmit} className="space-y-5 text-xs text-left">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-[#667085]">Reviewer Name *</label>
                  <input 
                    type="text" 
                    required
                    placeholder="Saman Perera"
                    value={reviewName}
                    onChange={(e) => setReviewName(e.target.value)}
                    className="w-full bg-[#F7F5EF] border border-[#E8E5DC] rounded-xl px-3 py-2.5 focus:outline-none focus:border-black"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-[#667085]">Professional Email * (Will not be public)</label>
                  <input 
                    type="email" 
                    required
                    placeholder="saman@company.com"
                    value={reviewEmail}
                    onChange={(e) => setReviewEmail(e.target.value)}
                    className={`w-full bg-[#F7F5EF] border ${reviewEmailError ? 'border-red-500 bg-red-50/10' : 'border-[#E8E5DC]'} rounded-xl px-3 py-2.5 focus:outline-none focus:border-black`}
                  />
                  {reviewEmailError && (
                    <p className="text-[10px] text-red-600 font-semibold leading-tight mt-1">{reviewEmailError}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-[#667085]">Job Title *</label>
                  <input 
                    type="text" 
                    required
                    placeholder="HR Manager / Chief Technical Lead"
                    value={reviewTitle}
                    onChange={(e) => setReviewTitle(e.target.value)}
                    className="w-full bg-[#F7F5EF] border border-[#E8E5DC] rounded-xl px-3 py-2.5 focus:outline-none focus:border-black"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-[#667085]">Company / Organization Suffix</label>
                  <input 
                    type="text" 
                    placeholder="Innovate Tech"
                    value={reviewCompany}
                    onChange={(e) => setReviewCompany(e.target.value)}
                    className="w-full bg-[#F7F5EF] border border-[#E8E5DC] rounded-xl px-3 py-2.5 focus:outline-none focus:border-black"
                  />
                </div>
              </div>

              {/* Grid rating selector */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
                <div className="space-y-1 text-left">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-[#667085]">Vetting Relationship *</label>
                  <select
                    value={reviewType}
                    onChange={(e) => setReviewType(e.target.value as any)}
                    className="w-full bg-[#F7F5EF] border border-[#E8E5DC] rounded-xl px-3 py-2.5 focus:outline-none focus:border-black cursor-pointer"
                  >
                    <option value="Client">Client (Corporate Contract Holder)</option>
                    <option value="User">User (Employee using system)</option>
                    <option value="Candidate">Candidate (Recruited Professional)</option>
                    <option value="Partner">Partner (Strategic Collaborator)</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-[#667085] block">Aggregate Vetting Star Rating *</label>
                  <div className="flex items-center gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        type="button"
                        key={star}
                        onClick={() => setReviewRating(star)}
                        className="text-2xl transition-transform hover:scale-110 cursor-pointer"
                      >
                        <span className={star <= reviewRating ? 'text-[#F6C96D]' : 'text-gray-200'}>★</span>
                      </button>
                    ))}
                    <span className="font-mono text-xs font-bold text-gray-500 ml-2">{reviewRating} out of 5 stars</span>
                  </div>
                </div>
              </div>

              {/* Pros & Cons */}
              <div className="space-y-3">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-green-700">What are the Pros? What went exceptionally well? *</label>
                  <textarea 
                    required
                    rows={2}
                    placeholder="We loved the fast hiring candidate sourcing turnarounds and professional support..."
                    value={reviewPros}
                    onChange={(e) => setReviewPros(e.target.value)}
                    className="w-full bg-[#F7F5EF] border border-[#E8E5DC] rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-black"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-red-700">What are the Cons? What can be improved? *</label>
                  <textarea 
                    required
                    rows={2}
                    placeholder="The setup timeline delayed slightly by two weeks, but execution was highly complete..."
                    value={reviewCons}
                    onChange={(e) => setReviewCons(e.target.value)}
                    className="w-full bg-[#F7F5EF] border border-[#E8E5DC] rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-black"
                  />
                </div>
              </div>

              {/* Overall comment */}
              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase tracking-wider text-[#667085]">Overall Summary / Comment *</label>
                <textarea 
                  required
                  rows={3}
                  placeholder="Share a general overview of your HR partnership..."
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                  className="w-full bg-[#F7F5EF] border border-[#E8E5DC] rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-black"
                />
              </div>

              {/* Recommend toggle */}
              <div className="flex items-center gap-2">
                <input 
                  type="checkbox"
                  id="rec"
                  checked={reviewRecommend}
                  onChange={() => setReviewRecommend(!reviewRecommend)}
                  className="w-4 h-4 rounded border-[#E8E5DC] text-black focus:ring-black cursor-pointer"
                />
                <label htmlFor="rec" className="text-xs text-[#111111] cursor-pointer font-sans font-medium">
                  I would highly recommend this vendor/software to other professional HR peers.
                </label>
              </div>

              <button 
                type="submit"
                className="bg-[#151515] hover:bg-black text-white px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all shadow"
              >
                Submit Professional Review
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Dynamic Comparative Drawer Tray (Sticky Bottom bar when comparing items) */}
      {compareList.length > 0 && (
        <div className="sticky bottom-4 left-0 w-full bg-slate-900 text-white rounded-2xl p-4 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-4 border border-slate-800 z-[40] animate-fadeIn">
          <div className="flex flex-col sm:flex-row items-center gap-4 w-full md:w-auto">
            <div className="flex items-center gap-3 shrink-0">
              <div className="w-9 h-9 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center font-bold shrink-0 border border-indigo-500/20">
                <ShieldCheck className="w-4 h-4" />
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
                if (compareList.length < 2) {
                  showToast('Please select at least 2 vendors to launch comparison.', 'info');
                } else {
                  const ids = compareList.map(item => typeof item === 'string' ? item : item?.id);
                  const sortedList = [...ids].sort();
                  const urlPath = sortedList.join('-vs-');
                  setView(`compare/${urlPath}`);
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
    </div>
  );
};

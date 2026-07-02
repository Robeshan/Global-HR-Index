import React, { useState, useMemo } from 'react';
import { useApp } from '../AppContext';
import { DashboardSidebar } from '../components/DashboardSidebar';
import { RatingStars } from '../components/RatingStars';
import { BadgeCard } from '../components/BadgeCard';
import { CompanyCard } from '../components/CompanyCard';
import { 
  Building2, Layers, Award, MessageSquare, BarChart3, MailOpen, 
  Settings2, Plus, Trash2, CheckCircle, AlertCircle, Eye, 
  MousePointer, Calendar, Sparkles, CreditCard, Lock, Bookmark
} from 'lucide-react';

interface DashboardProps {
  setView: (view: string) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ setView }) => {
  const { 
    currentUser, companies, reviews, leads, subscriptions, payments, 
    badges, companyBadges, getCompanyAverageRating, getCompanyReviews, 
    getCompanyBadgesList, getCompanyRankingScore, upgradeSubscription,
    setCompanies, setReviews, setLeads,
    bookmarkedCompanyIds, toggleBookmarkCompany,
    vendorArticles, createVendorArticle, updateReviewVerificationStatus
  } = useApp();

  // Find the company claimed by this user
  const company = useMemo(() => {
    return companies.find(c => c.id === currentUser.companyId || c.owner_user_id === currentUser.id);
  }, [companies, currentUser]);

  const [activeTab, setActiveTab] = useState(company ? 'overview' : 'saved');

  const bookmarkedCompanies = useMemo(() => {
    return companies.filter(c => bookmarkedCompanyIds.includes(c.id));
  }, [companies, bookmarkedCompanyIds]);

  const subscription = useMemo(() => {
    if (!company) return null;
    return subscriptions.find(s => s.company_id === company.id && s.status === 'Active');
  }, [subscriptions, company]);

  const isPremium = subscription?.plan_name === 'Premium' || subscription?.plan_name === 'Future Featured';

  // State forms
  const [name, setName] = useState(company?.name || '');
  const [website, setWebsite] = useState(company?.website || '');
  const [city, setCity] = useState(company?.city || '');
  const [country, setCountry] = useState(company?.country || '');
  const [desc, setDesc] = useState(company?.description || '');
  const [about, setAbout] = useState(company?.about || '');
  const [updateSuccess, setUpdateSuccess] = useState(false);

  // New service state
  const [newSubcategory, setNewSubcategory] = useState('');

  // CMS Articles Form States
  const [articleTitle, setArticleTitle] = useState('');
  const [articleCategory, setArticleCategory] = useState('Regulatory Compliance');
  const [articleExcerpt, setArticleExcerpt] = useState('');
  const [articleContent, setArticleContent] = useState('');
  const [articleImage, setArticleImage] = useState('');
  const [articleTags, setArticleTags] = useState('');
  const [articleAuthor, setArticleAuthor] = useState('');
  const [showArticleForm, setShowArticleForm] = useState(false);
  const [articleSuccess, setArticleSuccess] = useState(false);

  // Review Disputes States
  const [disputedReviewId, setDisputedReviewId] = useState<string | null>(null);
  const [disputeReasonInput, setDisputeReasonInput] = useState('');

  // Settle active tab and form values on role switcher/company change
  React.useEffect(() => {
    if (!company && activeTab !== 'saved') {
      setActiveTab('saved');
    }
  }, [company, activeTab]);

  React.useEffect(() => {
    setName(company?.name || '');
    setWebsite(company?.website || '');
    setCity(company?.city || '');
    setCountry(company?.country || '');
    setDesc(company?.description || '');
    setAbout(company?.about || '');
  }, [company]);

  // Settle numbers
  const companyReviews = useMemo(() => {
    if (!company) return [];
    return reviews.filter(r => r.company_id === company.id);
  }, [reviews, company]);

  const approvedReviews = companyReviews.filter(r => r.status === 'Approved');

  const companyLeads = useMemo(() => {
    if (!company) return [];
    return leads.filter(l => l.company_id === company.id);
  }, [leads, company]);

  const companyPayments = useMemo(() => {
    if (!company) return [];
    return payments.filter(p => p.company_id === company.id);
  }, [payments, company]);

  const activeBadgesList = useMemo(() => {
    if (!company) return [];
    return getCompanyBadgesList(company.id);
  }, [company, companyBadges]);

  const companyArticles = useMemo(() => {
    if (!company) return [];
    return vendorArticles.filter(a => a.company_id === company.id);
  }, [vendorArticles, company]);

  // Profile save
  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!company) return;
    // Simulate updating central state
    const saved = localStorage.getItem('hr_companies');
    if (saved) {
      const all: any[] = JSON.parse(saved);
      const updated = all.map(c => {
        if (c.id === company.id) {
          return { ...c, name, website, city, country, description: desc, about, updated_at: new Date().toISOString() };
        }
        return c;
      });
      localStorage.setItem('hr_companies', JSON.stringify(updated));
      // Trigger a state reload
      alert('Profile details updated successfully inside persistent state!');
      setUpdateSuccess(true);
      setTimeout(() => setUpdateSuccess(false), 3000);
    }
  };

  const handleAddService = (e: React.FormEvent) => {
    e.preventDefault();
    if (!company || !newSubcategory.trim()) return;
    // Simulate appending to subcategories array
    const saved = localStorage.getItem('hr_companies');
    if (saved) {
      const all: any[] = JSON.parse(saved);
      const updated = all.map(c => {
        if (c.id === company.id) {
          const subs = c.subcategories || [];
          if (!subs.includes(newSubcategory)) {
            return { ...c, subcategories: [...subs, newSubcategory.trim()] };
          }
        }
        return c;
      });
      localStorage.setItem('hr_companies', JSON.stringify(updated));
      alert(`Service specialty "${newSubcategory}" added!`);
      setNewSubcategory('');
    }
  };

  const handleCreateArticle = (e: React.FormEvent) => {
    e.preventDefault();
    if (!company) return;

    if (!articleTitle || !articleExcerpt || !articleContent || !articleAuthor) {
      alert('Please fill out all required fields to submit this industry research article.');
      return;
    }

    createVendorArticle({
      company_id: company.id,
      title: articleTitle,
      slug: articleTitle.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
      category: articleCategory,
      excerpt: articleExcerpt,
      content: articleContent,
      featured_image: articleImage || 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80',
      tags: articleTags ? articleTags.split(',').map(t => t.trim().toLowerCase()) : [],
      author: articleAuthor
    });

    setArticleSuccess(true);
    // Reset Form
    setArticleTitle('');
    setArticleExcerpt('');
    setArticleContent('');
    setArticleImage('');
    setArticleTags('');
    setArticleAuthor('');
    setTimeout(() => {
      setArticleSuccess(false);
      setShowArticleForm(false);
    }, 4000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row gap-8 items-stretch animate-fadeIn text-left">
      
      {/* Dashboard sidebar navigation component */}
      <DashboardSidebar 
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        setView={setView}
        isPremium={isPremium}
      />

      {/* Primary Workspace */}
      <div className="flex-1 bg-white border border-[#E8E5DC] rounded-[24px] p-6 md:p-8 min-w-0 shadow-sm space-y-6">
        
        {/* TAB: MY SAVED FAVORITES */}
        {activeTab === 'saved' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-extrabold text-[#111111]">My Saved Favorites</h2>
                <p className="text-xs text-[#667085] mt-0.5">Access and manage your bookmarked HR vendor profiles and services.</p>
              </div>
            </div>

            {!company && (
              <div className="bg-gradient-to-r from-indigo-50 to-blue-50 border border-indigo-100/80 rounded-2xl p-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div className="space-y-1">
                  <h4 className="font-bold text-sm text-indigo-950 flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-indigo-600" />
                    <span>Are you an HR Vendor?</span>
                  </h4>
                  <p className="text-xs text-indigo-700/80 max-w-xl leading-relaxed">
                    Submit your company profile or verify your ownership to gain access to analytics tracking, trust badges certification, and receive verified client leads.
                  </p>
                </div>
                <div className="flex gap-2 shrink-0">
                  <button 
                    onClick={() => setView('add-company')} 
                    className="bg-indigo-600 hover:bg-indigo-700 text-white text-[11px] font-bold uppercase tracking-wider px-3.5 py-2 rounded-xl transition-all shadow-sm cursor-pointer"
                  >
                    Submit Vendor Listing
                  </button>
                  <button 
                    onClick={() => setView('claim-profile')} 
                    className="bg-white border border-indigo-150 text-indigo-600 hover:bg-indigo-50/50 text-[11px] font-bold uppercase tracking-wider px-3.5 py-2 rounded-xl transition-all cursor-pointer"
                  >
                    Claim Profile
                  </button>
                </div>
              </div>
            )}

            {bookmarkedCompanies.length > 0 ? (
              <div className="grid grid-cols-1 gap-6">
                {bookmarkedCompanies.map(co => (
                  <CompanyCard 
                    key={co.id}
                    company={co}
                    onClick={() => setView(`company/${co.slug}`)}
                  />
                ))}
              </div>
            ) : (
              <div className="border border-[#E8E5DC] rounded-2xl p-12 text-center bg-[#FCFAF5] space-y-4">
                <Bookmark className="w-12 h-12 text-[#667085] mx-auto opacity-40" />
                <div className="space-y-1">
                  <h3 className="font-bold text-base text-[#111111]">No Saved Favorites Yet</h3>
                  <p className="text-xs text-[#667085] max-w-sm mx-auto leading-relaxed">
                    Browse our vetted directory of HR service providers and bookmark profiles to keep track of your favorites here.
                  </p>
                </div>
                <button 
                  onClick={() => setView('categories')}
                  className="inline-flex items-center gap-1 bg-[#151515] hover:bg-black text-white text-[11px] font-bold px-4 py-2.5 rounded-xl transition-all uppercase tracking-wider cursor-pointer"
                >
                  Explore Vetted Directory
                </button>
              </div>
            )}
          </div>
        )}

        {/* TAB 1: OVERVIEW METRICS */}
        {company && activeTab === 'overview' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-extrabold text-[#111111]">Vendor Console Overview</h2>
              <p className="text-xs text-[#667085] mt-0.5">Summary of directory page performance and lead acquisitions.</p>
            </div>

            {/* Grid statistics */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 font-sans">
              <div className="border border-[#E8E5DC] rounded-xl p-4 space-y-1.5 bg-[#FCFAF5]">
                <div className="flex items-center justify-between text-[#667085]">
                  <span className="text-[11px] font-bold uppercase tracking-wider">Profile Views</span>
                  <Eye className="w-4 h-4" />
                </div>
                <div className="text-2xl font-extrabold text-[#111111] font-mono">1,482</div>
                <span className="text-[9px] text-[#8BAE7C] font-semibold">↑ 12% vs last 30 days</span>
              </div>

              <div className="border border-[#E8E5DC] rounded-xl p-4 space-y-1.5 bg-[#FCFAF5]">
                <div className="flex items-center justify-between text-[#667085]">
                  <span className="text-[11px] font-bold uppercase tracking-wider">Website Clicks</span>
                  <MousePointer className="w-4 h-4" />
                </div>
                <div className="text-2xl font-extrabold text-[#111111] font-mono">315</div>
                <span className="text-[9px] text-[#8BAE7C] font-semibold">↑ 21.3% click-through</span>
              </div>

              <div className="border border-[#E8E5DC] rounded-xl p-4 space-y-1.5 bg-[#FCFAF5]">
                <div className="flex items-center justify-between text-[#667085]">
                  <span className="text-[11px] font-bold uppercase tracking-wider">RFQ Leads</span>
                  <MailOpen className="w-4 h-4" />
                </div>
                <div className="text-2xl font-extrabold text-[#111111] font-mono">{companyLeads.length}</div>
                <span className="text-[9px] text-gray-500 font-semibold">{companyLeads.filter(l => l.status === 'New').length} unread leads</span>
              </div>

              <div className="border border-[#E8E5DC] rounded-xl p-4 space-y-1.5 bg-[#FCFAF5]">
                <div className="flex items-center justify-between text-[#667085]">
                  <span className="text-[11px] font-bold uppercase tracking-wider">Trust rating</span>
                  <Award className="w-4 h-4" />
                </div>
                <div className="text-2xl font-extrabold text-[#111111] font-mono">
                  {getCompanyAverageRating(company.id) || 'N/A'}
                </div>
                <span className="text-[9px] text-gray-500 font-semibold">From {approvedReviews.length} verified reviews</span>
              </div>
            </div>

            {/* Profile Health Score card */}
            <div className="border border-[#E8E5DC] rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="space-y-1">
                <h4 className="font-bold text-sm text-[#111111] flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-[#E7C76F]" />
                  <span>Platform Ranking Score Health: <strong className="font-mono text-base">{getCompanyRankingScore(company.id)}/100</strong></span>
                </h4>
                <p className="text-xs text-[#667085] max-w-2xl leading-relaxed">
                  Your organic rating positions are powered by profile completeness, active customer star reviews, and administrative domains checking. Fill out your services and about fields to climb higher.
                </p>
              </div>

              <button 
                onClick={() => setActiveTab('profile')}
                className="bg-[#151515] text-[#F7F5EF] hover:bg-black font-bold uppercase text-xs py-2 px-4 rounded-xl shadow shrink-0"
              >
                Complete Profile
              </button>
            </div>
          </div>
        )}

        {/* TAB 2: COMPANY PROFILE EDIT */}
        {activeTab === 'profile' && (
          <form onSubmit={handleProfileSave} className="space-y-6 text-xs text-left">
            <div>
              <h2 className="text-xl font-extrabold text-[#111111]">Company Registry Profile</h2>
              <p className="text-xs text-[#667085] mt-0.5">This data renders directly in the public directories page.</p>
            </div>

            {updateSuccess && (
              <div className="bg-[#EBF7E7] border border-[#D4EAD0] text-[#446633] p-4 rounded-xl text-xs font-semibold">
                ✓ Directory profile metadata successfully updated in storage.
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-wider text-[#667085]">Company Name *</label>
                <input 
                  type="text" 
                  required
                  value={name} 
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-[#F7F5EF] border border-[#E8E5DC] rounded-xl px-3 py-2.5 text-xs text-[#111111] focus:outline-none focus:border-black"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-wider text-[#667085]">Corporate Website Domain *</label>
                <input 
                  type="url" 
                  required
                  value={website} 
                  onChange={(e) => setWebsite(e.target.value)}
                  className="w-full bg-[#F7F5EF] border border-[#E8E5DC] rounded-xl px-3 py-2.5 text-xs text-[#111111] focus:outline-none focus:border-black"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-wider text-[#667085]">City Suffix</label>
                <input 
                  type="text" 
                  value={city} 
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full bg-[#F7F5EF] border border-[#E8E5DC] rounded-xl px-3 py-2.5 text-xs text-[#111111] focus:outline-none focus:border-black"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-wider text-[#667085]">Country Suffix</label>
                <input 
                  type="text" 
                  value={country} 
                  onChange={(e) => setCountry(e.target.value)}
                  className="w-full bg-[#F7F5EF] border border-[#E8E5DC] rounded-xl px-3 py-2.5 text-xs text-[#111111] focus:outline-none focus:border-black"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-bold uppercase tracking-wider text-[#667085]">Short Directory Headline Card *</label>
              <input 
                type="text" 
                required
                maxLength={160}
                value={desc} 
                onChange={(e) => setDesc(e.target.value)}
                className="w-full bg-[#F7F5EF] border border-[#E8E5DC] rounded-xl px-3 py-2.5 text-xs text-[#111111] focus:outline-none focus:border-black"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-bold uppercase tracking-wider text-[#667085]">About Company / Full Scope Description *</label>
              <textarea 
                rows={6}
                required
                value={about} 
                onChange={(e) => setAbout(e.target.value)}
                className="w-full bg-[#F7F5EF] border border-[#E8E5DC] rounded-xl px-3 py-2.5 text-xs text-[#111111] focus:outline-none focus:border-black leading-relaxed font-sans"
              />
            </div>

            <button 
              type="submit"
              className="bg-[#151515] hover:bg-black text-white py-3 px-6 rounded-xl font-bold uppercase tracking-wider shadow cursor-pointer transition-colors"
            >
              Save Registry details
            </button>
          </form>
        )}

        {/* TAB 3: SERVICES specialty */}
        {activeTab === 'services' && (
          <div className="space-y-6 text-left">
            <div>
              <h2 className="text-xl font-extrabold text-[#111111]">Capability Specialties</h2>
              <p className="text-xs text-[#667085] mt-0.5">Specify service segments and capabilities keywords to refine category query mapping.</p>
            </div>

            <form onSubmit={handleAddService} className="flex gap-3 max-w-md text-xs">
              <input 
                type="text" 
                placeholder="e.g. Executive Staffing, Statutory payroll, PEO"
                value={newSubcategory}
                onChange={(e) => setNewSubcategory(e.target.value)}
                className="flex-1 bg-[#F7F5EF] border border-[#E8E5DC] rounded-xl px-3 py-2 text-xs text-[#111111] focus:outline-none focus:border-black"
              />
              <button 
                type="submit"
                className="bg-[#151515] hover:bg-black text-white px-4 py-2.5 rounded-xl font-bold uppercase tracking-wider shrink-0"
              >
                Add Specialty
              </button>
            </form>

            <div className="space-y-3">
              <h4 className="font-bold text-xs uppercase tracking-wider text-gray-500">Active Directory Tags</h4>
              <div className="flex flex-wrap gap-2 text-xs">
                {company.subcategories?.map(sub => (
                  <span 
                    key={sub}
                    className="inline-flex items-center gap-1.5 bg-[#DDEBFF] text-[#1D4ED8] px-3 py-1 rounded-full font-semibold border border-[#D0E3FC]"
                  >
                    <span>{sub} Specialist</span>
                  </span>
                )) || <span className="text-gray-400">No specialties registered yet.</span>}
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: REVIEWS RESPONSES */}
        {activeTab === 'reviews' && (
          <div className="space-y-6 text-left">
            <div>
              <h2 className="text-xl font-extrabold text-[#111111]">Client Review Hub</h2>
              <p className="text-xs text-[#667085] mt-0.5">Monitor and respond to customer feedback to sustain score transparency.</p>
            </div>

            {companyReviews.length > 0 ? (
              <div className="space-y-4 font-sans text-xs">
                {companyReviews.map(rev => (
                  <div key={rev.id} className="border border-[#E8E5DC] rounded-xl p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <strong className="text-sm font-bold text-black block">{rev.reviewer_name}</strong>
                        <span className="text-[10px] text-gray-400">{rev.reviewer_job_title} at {rev.reviewer_company}</span>
                      </div>
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                        rev.status === 'Approved' ? 'bg-[#EBF7E7] text-[#446633]' : 'bg-[#FCF4E3] text-[#B87A00]'
                      }`}>
                        {rev.status}
                      </span>
                    </div>

                    <RatingStars rating={rev.rating} size="sm" />
                    <p className="italic text-gray-600">"{rev.comment}"</p>

                    {/* Respond input area */}
                    <div className="bg-[#F7F5EF] p-3 rounded-lg border border-[#E8E5DC] space-y-2">
                      <div className="font-bold text-[10px] text-gray-500 uppercase tracking-wider">Official Response:</div>
                      <input 
                        type="text" 
                        placeholder="Thank you for your valuable feedback, we appreciate our collaboration..."
                        className="w-full bg-white border border-[#E8E5DC] rounded px-2.5 py-1 text-xs focus:outline-none"
                      />
                      <button className="bg-black text-white font-bold text-[9px] uppercase tracking-wider px-3 py-1 rounded cursor-pointer">
                        Post Response
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="border border-dashed border-[#E8E5DC] rounded-2xl p-8 text-center text-gray-400">
                No customer reviews logged on this registry profile yet.
              </div>
            )}
          </div>
        )}

        {/* TAB: REVIEW DISPUTES */}
        {activeTab === 'disputes' && (
          <div className="space-y-6 text-left">
            <div className="border-b border-[#F1EFE9] pb-4">
              <h2 className="text-xl font-extrabold text-[#111111]">Review Trust & Verification Center</h2>
              <p className="text-xs text-[#667085] mt-0.5">Sustain the absolute transparency of your Global HR Index rating by verifying genuine customer collaborations or disputing unverified claims.</p>
            </div>

            {/* Awaiting Action Reviews */}
            <div className="space-y-4">
              <h3 className="font-bold text-xs uppercase tracking-wider text-[#B87A00] flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#B87A00] animate-pulse"></span>
                <span>Awaiting Your Verification ({companyReviews.filter(r => r.status === 'Pending' && r.verification_status === 'Waiting for Vendor').length})</span>
              </h3>

              {companyReviews.filter(r => r.status === 'Pending' && r.verification_status === 'Waiting for Vendor').length > 0 ? (
                <div className="space-y-4 text-xs font-sans">
                  {companyReviews.filter(r => r.status === 'Pending' && r.verification_status === 'Waiting for Vendor').map(rev => (
                    <div key={rev.id} className="border border-amber-200 bg-[#FFFDF9] rounded-2xl p-5 space-y-4 shadow-sm">
                      <div className="flex flex-wrap items-start justify-between gap-2 border-b border-amber-100 pb-2">
                        <div>
                          <strong className="text-sm font-bold text-[#111111]">{rev.reviewer_name}</strong>
                          <span className="text-gray-500 block text-[10px]">{rev.reviewer_job_title} at <strong>{rev.reviewer_company}</strong></span>
                        </div>
                        <span className="bg-blue-50 text-blue-700 text-[9px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border border-blue-200">
                          ✓ Verified Corporate Email
                        </span>
                      </div>

                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <RatingStars rating={rev.rating} size="sm" />
                          <span className="text-[10px] text-gray-400">Relationship: <strong>{rev.review_type}</strong></span>
                        </div>
                        <p className="text-gray-700 italic">"{rev.comment}"</p>
                      </div>

                      {/* Dispute prompt state */}
                      {disputedReviewId === rev.id ? (
                        <div className="bg-red-50/50 border border-red-200 rounded-xl p-4 space-y-3">
                          <label className="block font-bold text-red-900 uppercase tracking-wider text-[9px]">Reason for Official Dispute *</label>
                          <p className="text-gray-600 text-[11px] leading-relaxed">Specify why this reviewer is not matching your client databases. The Platform Super Admin will audit this reason alongside the reviewer's corporate email domain to make a final resolution.</p>
                          <textarea
                            rows={2}
                            required
                            placeholder="e.g. We have audited our CRM registers and found no record of a client contract or service history matching this name or company suffix..."
                            value={disputeReasonInput}
                            onChange={(e) => setDisputeReasonInput(e.target.value)}
                            className="w-full bg-white border border-red-200 rounded-lg p-2.5 text-xs text-[#111111] focus:outline-none focus:ring-1 focus:ring-red-400"
                          />
                          <div className="flex gap-2">
                            <button
                              type="button"
                              onClick={() => {
                                if (!disputeReasonInput.trim()) {
                                  alert('Please specify a valid dispute reason.');
                                  return;
                                }
                                updateReviewVerificationStatus(rev.id, 'Disputed', disputeReasonInput);
                                setDisputedReviewId(null);
                                setDisputeReasonInput('');
                                alert('Review successfully disputed! Status changed to Under Review. Platform admins have been notified.');
                              }}
                              className="bg-red-600 hover:bg-red-700 text-white font-bold px-3 py-1.5 rounded-lg text-[10px] uppercase tracking-wider transition-colors"
                            >
                              Submit Official Dispute
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setDisputedReviewId(null);
                                setDisputeReasonInput('');
                              }}
                              className="bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold px-3 py-1.5 rounded-lg text-[10px] uppercase tracking-wider transition-colors"
                            >
                              Cancel
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="flex flex-wrap gap-2 pt-1">
                          <button
                            type="button"
                            onClick={() => {
                              updateReviewVerificationStatus(rev.id, 'Verified Customer');
                              alert('Review approved! Thank you for validating your customer engagement.');
                            }}
                            className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-4 py-2 rounded-xl text-[10px] uppercase tracking-wider transition-colors inline-flex items-center gap-1 cursor-pointer"
                          >
                            ✓ Confirm As Our Client
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setDisputedReviewId(rev.id);
                              setDisputeReasonInput('');
                            }}
                            className="bg-red-50 border border-red-200 text-red-700 hover:bg-red-100 font-bold px-4 py-2 rounded-xl text-[10px] uppercase tracking-wider transition-colors cursor-pointer"
                          >
                            ⚠️ Dispute Client Claim
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="border border-dashed border-gray-200 rounded-2xl p-6 text-center text-gray-400 text-xs">
                  All current reviews have been verified! No pending verification actions needed.
                </div>
              )}
            </div>

            {/* Historical Verification Center Logs */}
            <div className="space-y-4 pt-4 border-t border-[#F1EFE9]">
              <h3 className="font-bold text-xs uppercase tracking-wider text-gray-500">Historical Trust Resolutions</h3>
              
              {companyReviews.filter(r => r.verification_status && r.verification_status !== 'Pending Email' && r.verification_status !== 'Waiting for Vendor').length > 0 ? (
                <div className="space-y-3 text-xs font-sans">
                  {companyReviews.filter(r => r.verification_status && r.verification_status !== 'Pending Email' && r.verification_status !== 'Waiting for Vendor').map(rev => {
                    const isDisputed = rev.verification_status === 'Disputed' || rev.status === 'Flagged';
                    const isVerified = rev.verification_status === 'Verified Customer' || rev.verification_status === 'Published';
                    
                    return (
                      <div key={rev.id} className="border border-gray-100 rounded-xl p-4 bg-gray-50/50 space-y-2">
                        <div className="flex items-center justify-between gap-4">
                          <div>
                            <strong className="text-gray-900 font-semibold">{rev.reviewer_name}</strong>
                            <span className="text-[10px] text-gray-400 block">{rev.reviewer_job_title} at {rev.reviewer_company}</span>
                          </div>
                          {isDisputed && (
                            <span className="bg-amber-50 text-amber-700 text-[8px] font-extrabold uppercase px-2.5 py-0.5 rounded-full border border-amber-200">
                              Disputed / Under Admin Review
                            </span>
                          )}
                          {isVerified && (
                            <span className="bg-emerald-50 text-emerald-700 text-[8px] font-extrabold uppercase px-2.5 py-0.5 rounded-full border border-emerald-200">
                              ✓ Verified Customer Approved
                            </span>
                          )}
                          {rev.verification_status === 'Rejected' && (
                            <span className="bg-red-50 text-red-700 text-[8px] font-extrabold uppercase px-2.5 py-0.5 rounded-full border border-red-200">
                              Rejected
                            </span>
                          )}
                        </div>
                        {rev.dispute_reason && (
                          <div className="text-[11px] text-gray-500 bg-white border border-gray-100 rounded p-2.5 italic">
                            <strong>Dispute claim:</strong> "{rev.dispute_reason}"
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="text-xs text-gray-400">No historically resolved review disputes logged.</div>
              )}
            </div>
          </div>
        )}

        {/* TAB: INDUSTRY INSIGHTS CMS */}
        {activeTab === 'insights' && (
          <div className="space-y-6 text-left">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#F1EFE9] pb-4">
              <div>
                <h2 className="text-xl font-extrabold text-[#111111]">Industry Insights CMS</h2>
                <p className="text-xs text-[#667085] mt-0.5">Publish research reports, compliance studies, or technology sourcing checklists directly onto the Global HR Index resources center.</p>
              </div>
              {!showArticleForm && (
                <button
                  type="button"
                  onClick={() => setShowArticleForm(true)}
                  className="bg-[#151515] hover:bg-black text-white text-xs font-bold uppercase tracking-wider px-4 py-2.5 rounded-xl transition-all cursor-pointer shadow inline-flex items-center gap-1.5"
                >
                  <Plus className="w-4 h-4" />
                  <span>Create Research Article</span>
                </button>
              )}
            </div>

            {showArticleForm ? (
              <form onSubmit={handleCreateArticle} className="space-y-5 text-xs text-left">
                {articleSuccess && (
                  <div className="bg-[#EBF7E7] border border-[#D4EAD0] text-[#446633] p-4 rounded-xl text-xs font-semibold">
                    ✓ Industry Insights article submitted successfully! It has been added to the Super Admin queue for content check.
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-[#667085]">Article Title *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Navigating US Compliance for EOR Teams"
                      value={articleTitle}
                      onChange={(e) => setArticleTitle(e.target.value)}
                      className="w-full bg-[#F7F5EF] border border-[#E8E5DC] rounded-xl px-3 py-2.5 focus:outline-none focus:border-black"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-[#667085]">Author & Designation *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Sarah Jenkins, Chief Legal Counsel"
                      value={articleAuthor}
                      onChange={(e) => setArticleAuthor(e.target.value)}
                      className="w-full bg-[#F7F5EF] border border-[#E8E5DC] rounded-xl px-3 py-2.5 focus:outline-none focus:border-black"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-[#667085]">Category Segment *</label>
                    <select
                      value={articleCategory}
                      onChange={(e) => setArticleCategory(e.target.value)}
                      className="w-full bg-[#F7F5EF] border border-[#E8E5DC] rounded-xl px-3 py-2.5 focus:outline-none focus:border-black cursor-pointer"
                    >
                      <option value="Regulatory Compliance">Regulatory Compliance</option>
                      <option value="HR Software Sourcing">HR Software Sourcing</option>
                      <option value="Global Employment Sourcing">Global Employment Sourcing</option>
                      <option value="ATS & Recruitment Tech">ATS & Recruitment Tech</option>
                      <option value="PEO & EOR Frameworks">PEO & EOR Frameworks</option>
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-[#667085]">Cover Image URL (Optional)</label>
                    <input
                      type="url"
                      placeholder="e.g. https://images.unsplash.com/photo-..."
                      value={articleImage}
                      onChange={(e) => setArticleImage(e.target.value)}
                      className="w-full bg-[#F7F5EF] border border-[#E8E5DC] rounded-xl px-3 py-2.5 focus:outline-none focus:border-black font-mono"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-[#667085]">Excerpt / Brief Overview * (1-2 sentences)</label>
                  <input
                    type="text"
                    required
                    placeholder="Short summary displayed on search indexes and category listings..."
                    value={articleExcerpt}
                    onChange={(e) => setArticleExcerpt(e.target.value)}
                    className="w-full bg-[#F7F5EF] border border-[#E8E5DC] rounded-xl px-3 py-2.5 focus:outline-none focus:border-black"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-[#667085]">Tags (Comma-separated, e.g. compliance, eor, global)</label>
                  <input
                    type="text"
                    placeholder="e.g. offshore, compliance, irs, eor"
                    value={articleTags}
                    onChange={(e) => setArticleTags(e.target.value)}
                    className="w-full bg-[#F7F5EF] border border-[#E8E5DC] rounded-xl px-3 py-2.5 focus:outline-none focus:border-black"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-[#667085]">Full Article Body * (Supports basic markdown)</label>
                  <textarea
                    rows={8}
                    required
                    placeholder="Write your research content here..."
                    value={articleContent}
                    onChange={(e) => setArticleContent(e.target.value)}
                    className="w-full bg-[#F7F5EF] border border-[#E8E5DC] rounded-xl p-3 focus:outline-none focus:border-black leading-relaxed font-mono"
                  />
                </div>

                <div className="flex gap-2.5">
                  <button
                    type="submit"
                    className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-5 py-3 rounded-xl uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    Submit for Registry Moderation
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowArticleForm(false)}
                    className="bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold px-5 py-3 rounded-xl uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            ) : (
              <div className="space-y-6">
                {/* Stats summary */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="border border-[#E8E5DC] rounded-xl p-4 bg-[#FCFAF5]">
                    <div className="text-[9px] font-bold uppercase tracking-wider text-gray-400">Published Insights</div>
                    <div className="text-xl font-extrabold text-[#111111] font-mono mt-1">
                      {companyArticles.filter(a => a.status === 'Published').length}
                    </div>
                  </div>
                  <div className="border border-[#E8E5DC] rounded-xl p-4 bg-[#FCFAF5]">
                    <div className="text-[9px] font-bold uppercase tracking-wider text-gray-400">Awaiting Moderation</div>
                    <div className="text-xl font-extrabold text-[#111111] font-mono mt-1 text-amber-600">
                      {companyArticles.filter(a => a.status === 'Submitted for Review').length}
                    </div>
                  </div>
                  <div className="border border-[#E8E5DC] rounded-xl p-4 bg-[#FCFAF5]">
                    <div className="text-[9px] font-bold uppercase tracking-wider text-gray-400">Rejected / Revisions</div>
                    <div className="text-xl font-extrabold text-[#111111] font-mono mt-1 text-red-600">
                      {companyArticles.filter(a => a.status === 'Rejected').length}
                    </div>
                  </div>
                </div>

                {/* Article registry list */}
                {companyArticles.length > 0 ? (
                  <div className="grid grid-cols-1 gap-4 font-sans text-xs">
                    {companyArticles.map(art => {
                      let statusBadge = 'bg-gray-100 text-gray-600 border-gray-200';
                      if (art.status === 'Published') statusBadge = 'bg-[#EBF7E7] text-[#446633] border-[#D4EAD0]';
                      else if (art.status === 'Submitted for Review') statusBadge = 'bg-[#FCF4E3] text-[#B87A00] border-[#FCEECF]';
                      else if (art.status === 'Rejected') statusBadge = 'bg-[#FFF5F5] text-[#A94442] border-[#F2DEDE]';

                      return (
                        <div key={art.id} className="border border-[#E8E5DC] rounded-xl p-4 bg-white hover:border-black transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                          <div className="space-y-1 max-w-xl">
                            <div className="flex items-center gap-2">
                              <span className="text-[9px] font-bold uppercase text-indigo-600 font-mono tracking-wider">{art.category}</span>
                              <span className={`px-2 py-0.2 rounded-full text-[8px] font-bold uppercase border ${statusBadge}`}>
                                {art.status}
                              </span>
                            </div>
                            <h4 className="font-bold text-sm text-[#111111] leading-snug">{art.title}</h4>
                            <p className="text-gray-500 text-[11px] leading-relaxed truncate">{art.excerpt}</p>
                            <span className="text-[9px] text-gray-400 font-mono block">By {art.author} • Submitted {new Date(art.created_at).toLocaleDateString()}</span>
                          </div>

                          <div className="shrink-0 flex flex-col items-start sm:items-end gap-1.5">
                            {art.status === 'Rejected' && art.rejection_reason && (
                              <div className="bg-red-50 text-red-700 p-2.5 rounded border border-red-100 text-[10px] leading-relaxed max-w-xs text-left">
                                <strong>Rejection Reason:</strong> {art.rejection_reason}
                              </div>
                            )}
                            {art.status === 'Published' && (
                              <span className="text-emerald-700 text-[10px] font-bold flex items-center gap-1">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span>
                                Live on Directory Resources
                              </span>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="border border-dashed border-gray-200 rounded-2xl p-10 text-center text-gray-400 text-xs space-y-2">
                    <p>No industry insights or research reports registered on your account.</p>
                    <button
                      type="button"
                      onClick={() => setShowArticleForm(true)}
                      className="text-indigo-600 font-bold hover:underline cursor-pointer"
                    >
                      Write your first insight article and earn +10 profile health points!
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* TAB 5: TRUST BADGES EMBEDS */}
        {activeTab === 'badges' && (
          <div className="space-y-6 text-left">
            <div>
              <h2 className="text-xl font-extrabold text-[#111111]">Trust Badge Embed Widgets</h2>
              <p className="text-xs text-[#667085] mt-0.5">Integrate dynamically verified trust marks onto your marketing homepages or hiring pages.</p>
            </div>

            {activeBadgesList.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {activeBadgesList.map(badge => (
                  <BadgeCard 
                    key={badge.id}
                    badge={badge}
                    companyName={company.name}
                    verificationCode={`VER-${company.id.toUpperCase()}-${badge.slug.substring(0, 5).toUpperCase()}`}
                    showEmbed={isPremium} // Embed is unlocked for Premium vendors
                  />
                ))}
              </div>
            ) : (
              <div className="border border-dashed border-[#E8E5DC] rounded-2xl p-8 text-center text-gray-400">
                Your company profile does not hold any active badges. Request verification check.
              </div>
            )}
          </div>
        )}

        {/* TAB 6: LEADS INBOX */}
        {activeTab === 'leads' && (
          <div className="space-y-6 text-left">
            <div>
              <h2 className="text-xl font-extrabold text-[#111111]">Corporate RFP Leads Inbox</h2>
              <p className="text-xs text-[#667085] mt-0.5">Capture client inquiries and project scopes directed to your profile.</p>
            </div>

            {!isPremium && (
              <div className="bg-[#FFF9E6] border border-[#FFEBB3] rounded-2xl p-5 flex items-start gap-3 text-xs text-[#8A6D29]">
                <Lock className="w-5 h-5 shrink-0" />
                <div className="space-y-1">
                  <div className="font-bold uppercase tracking-wider text-[10px]">Lead Protection Lock Enabled</div>
                  <p className="leading-relaxed">Free listing tiers receive blurred leads previews. Upgrade to <strong className="text-black underline font-bold cursor-pointer" onClick={() => setActiveTab('subscription')}>Premium</strong> to unlock complete work emails, cell contacts, budgets, and detailed RFP messages.</p>
                </div>
              </div>
            )}

            {companyLeads.length > 0 ? (
              <div className="space-y-4 font-sans text-xs">
                {companyLeads.map(lead => (
                  <div key={lead.id} className="border border-[#E8E5DC] rounded-xl p-5 space-y-3 shadow-sm bg-[#FCFAF5]">
                    <div className="flex justify-between items-center border-b border-[#F1EFE9] pb-2">
                      <div>
                        {isPremium ? (
                          <strong className="text-sm font-bold text-black block">{lead.name}</strong>
                        ) : (
                          <strong className="text-sm font-bold text-black block filter blur-sm select-none">A****** S****</strong>
                        )}
                        <span className="text-[10px] text-gray-400">{lead.company_name}</span>
                      </div>
                      <span className="text-[10px] text-gray-400 font-mono">
                        {new Date(lead.created_at).toLocaleDateString()}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-[11px]">
                      <div>
                        <span className="text-gray-400 block uppercase tracking-wider text-[9px]">Requirement Segment</span>
                        <strong className="text-[#111111]">{lead.requirement}</strong>
                      </div>
                      <div>
                        <span className="text-gray-400 block uppercase tracking-wider text-[9px]">Contact Email</span>
                        {isPremium ? (
                          <strong className="text-blue-600 underline">{lead.email}</strong>
                        ) : (
                          <span className="text-gray-400 filter blur-xs select-none">am****@comp***.com</span>
                        )}
                      </div>
                    </div>

                    <div className="space-y-1 pt-1 border-t border-[#F1EFE9]">
                      <span className="text-gray-400 block uppercase tracking-wider text-[9px]">Project RFP Brief Message</span>
                      {isPremium ? (
                        <p className="text-[#111111] leading-relaxed italic">"{lead.message || 'No additional details.'}"</p>
                      ) : (
                        <p className="text-gray-400 leading-relaxed filter blur-sm select-none">"We require executive support to recruit 5 offshore seniors..."</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="border border-dashed border-[#E8E5DC] rounded-2xl p-8 text-center text-gray-400">
                You have not received any direct lead inquiry yet.
              </div>
            )}
          </div>
        )}

        {/* TAB 7: SUBSCRIPTION */}
        {activeTab === 'subscription' && (
          <div className="space-y-6 text-left">
            <div>
              <h2 className="text-xl font-extrabold text-[#111111]">Billing & Subscriptions</h2>
              <p className="text-xs text-[#667085] mt-0.5">Control active plans, download invoices, and toggle upgrades.</p>
            </div>

            <div className="bg-white border border-[#E8E5DC] rounded-2xl p-6 flex items-center justify-between gap-6 shadow-sm">
              <div className="space-y-1">
                <div className="text-[10px] font-bold uppercase tracking-wider text-gray-400">Current Plan Status</div>
                <h4 className="font-extrabold text-lg text-black">
                  {subscription ? `${subscription.plan_name} Plan` : 'Free Basic'}
                </h4>
                <p className="text-xs text-gray-500">
                  {subscription ? `Valid until ${subscription.end_date}` : 'Lifetime listing with baseline features.'}
                </p>
              </div>

              <div className="flex gap-2">
                {!isPremium && (
                  <button 
                    onClick={() => {
                      upgradeSubscription(company.id, 'Premium');
                      alert('Upgraded to Premium!');
                    }}
                    className="bg-black text-white hover:bg-[#333] px-4 py-2.5 rounded-xl text-xs font-bold uppercase"
                  >
                    Upgrade to Premium
                  </button>
                )}
                {subscription && (
                  <button 
                    onClick={() => alert('Subscription cancel queued successfully.')}
                    className="bg-white border border-red-200 text-red-600 px-4 py-2.5 rounded-xl text-xs font-bold uppercase hover:bg-red-50"
                  >
                    Cancel Plan
                  </button>
                )}
              </div>
            </div>

            {/* Payments history */}
            <div className="space-y-3 pt-4">
              <h4 className="font-bold text-xs uppercase tracking-wider text-gray-500">Invoice History</h4>
              {companyPayments.length > 0 ? (
                <div className="bg-white border border-[#E8E5DC] rounded-xl overflow-hidden text-xs">
                  <table className="w-full text-left font-sans">
                    <thead>
                      <tr className="bg-[#FCFAF5] border-b border-[#E8E5DC] text-[10px] uppercase font-bold text-gray-500">
                        <th className="p-3">Invoice Code</th>
                        <th className="p-3">Date</th>
                        <th className="p-3">Amount</th>
                        <th className="p-3">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 font-mono">
                      {companyPayments.map(pay => (
                        <tr key={pay.id}>
                          <td className="p-3 font-semibold text-gray-800">{pay.id.toUpperCase()}</td>
                          <td className="p-3 text-gray-500">{new Date(pay.created_at).toLocaleDateString()}</td>
                          <td className="p-3 font-bold text-black">${pay.amount} {pay.currency}</td>
                          <td className="p-3 text-green-700 font-bold">✓ {pay.status}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="text-xs text-gray-400">No billing history logs recorded.</div>
              )}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

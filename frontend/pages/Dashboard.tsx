import React, { useState, useMemo } from 'react';
import { useApp } from '../AppContext';
import { DashboardSidebar } from '../components/DashboardSidebar';
import { RatingStars } from '../components/RatingStars';
import { BadgeCard } from '../components/BadgeCard';
import { BadgeGeneratorModal } from '../components/BadgeGeneratorModal';
import { CompanyCard } from '../components/CompanyCard';
import { 
  Building2, Layers, Award, MessageSquare, BarChart3, MailOpen, 
  Settings2, Plus, Trash2, CheckCircle, AlertCircle, Eye, 
  MousePointer, Calendar, CreditCard, Lock, Bookmark,
  User, Check, Upload, X, ShieldAlert, BadgeCheck
} from 'lucide-react';

interface DashboardProps {
  setView: (view: string) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ setView }) => {
  const { 
    currentUser, companies, categories, reviews, leads, subscriptions, payments, 
    badges, companyBadges, getCompanyAverageRating, getCompanyReviews, 
    getCompanyBadgesList, getCompanyRankingScore, upgradeSubscription,
    addBadgeToCompany, removeBadgeFromCompany,
    setCompanies, setReviews, setLeads,
    bookmarkedCompanyIds, toggleBookmarkCompany,
    vendorArticles, createVendorArticle, updateReviewVerificationStatus,
    adCampaigns, adMetrics, trafficEvents, createAdCampaign,
    claims, submitClaim, submitReview,
    fetchActiveBids, placeAdBid, overrideAdBid, renewAdSubscription
  } = useApp();

  // Find the company claimed by this user
  const company = useMemo(() => {
    return companies.find(c => c.id === currentUser.companyId || c.owner_user_id === currentUser.id);
  }, [companies, currentUser]);

  const [activeTab, setActiveTab] = useState(() => {
    if (company) return 'overview';
    if (currentUser.role === 'Reviewer') return 'reviewer-profile';
    return 'saved';
  });

  const bookmarkedCompanies = useMemo(() => {
    return companies.filter(c => bookmarkedCompanyIds.includes(c.id));
  }, [companies, bookmarkedCompanyIds]);

  const subscription = useMemo(() => {
    if (!company) return null;
    return subscriptions.find(s => s.company_id === company.id && s.status === 'Active');
  }, [subscriptions, company]);

  const isPremium = subscription?.plan_name === 'Premium' || subscription?.plan_name === 'Future Featured';
  const isPaid = !!subscription && subscription.plan_name !== 'Free';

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

  // Trust Badges Custom States
  const [selectedBadgeForGen, setSelectedBadgeForGen] = useState<any>(null);
  const [activeFreeBadgeIds, setActiveFreeBadgeIds] = useState<string[]>([]);
  const [showPremiumUpgradeModal, setShowPremiumUpgradeModal] = useState(false);
  const [upgradeModalReason, setUpgradeModalReason] = useState('');
  const [badgeClaimMessage, setBadgeClaimMessage] = useState<string | null>(null);

  // Main Services and Other Services States
  const [mainServices, setMainServices] = useState<{ name: string; percentage: number }[]>([]);
  const [otherServices, setOtherServices] = useState<{ name: string; percentage: number }[]>([]);
  const [newMainServiceName, setNewMainServiceName] = useState('');
  const [newMainServicePct, setNewMainServicePct] = useState<number | ''>('');
  const [newOtherServiceName, setNewOtherServiceName] = useState('');
  const [newOtherServicePct, setNewOtherServicePct] = useState<number | ''>('');
  const [selectedAdTrafficCampaignId, setSelectedAdTrafficCampaignId] = useState<string>('all');

  React.useEffect(() => {
    if (company) {
      setMainServices(company.main_services || []);
      setOtherServices(company.other_services || []);
    }
  }, [company]);

  const handleAddMainService = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMainServiceName.trim() || newMainServicePct === '') return;
    const pct = Number(newMainServicePct);
    if (pct <= 0 || pct > 100) {
      alert("Percentage must be between 1 and 100.");
      return;
    }
    setMainServices(prev => [...prev, { name: newMainServiceName.trim(), percentage: pct }]);
    setNewMainServiceName('');
    setNewMainServicePct('');
  };

  const handleAddOtherService = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newOtherServiceName.trim() || newOtherServicePct === '') return;
    const pct = Number(newOtherServicePct);
    if (pct <= 0 || pct > 100) {
      alert("Percentage must be between 1 and 100.");
      return;
    }
    setOtherServices(prev => [...prev, { name: newOtherServiceName.trim(), percentage: pct }]);
    setNewOtherServiceName('');
    setNewOtherServicePct('');
  };

  const handleDeleteMainService = (index: number) => {
    setMainServices(prev => prev.filter((_, i) => i !== index));
  };

  const handleDeleteOtherService = (index: number) => {
    setOtherServices(prev => prev.filter((_, i) => i !== index));
  };

  const handleSaveServices = (e: React.FormEvent) => {
    e.preventDefault();
    if (!company) return;

    const totalPct = mainServices.reduce((sum, s) => sum + s.percentage, 0) +
                     otherServices.reduce((sum, s) => sum + s.percentage, 0);

    if (totalPct !== 100) {
      alert(`Validation Error: The total percentage across all services must equal 100%. (Current: ${totalPct}%)`);
      return;
    }

    const all = companies;
    const updated = all.map(c => {
      if (c.id === company.id) {
        return { 
          ...c, 
          main_services: mainServices, 
          other_services: otherServices, 
          updated_at: new Date().toISOString() 
        };
      }
      return c;
    });
    try {
      localStorage.setItem('hr_companies', JSON.stringify(updated));
    } catch (e) {
      console.warn("Failed to write to localStorage:", e);
    }
    setCompanies(updated);
    alert('Success: Services and percentage allocations successfully saved to company registry!');
  };

  // Ad Campaign form states
  const [adTitle, setAdTitle] = useState('');
  const [adPlacement, setAdPlacement] = useState<'Banner Top' | 'Sidebar Sticky' | 'Inline Standard'>('Inline Standard');
  const [adImageUrl, setAdImageUrl] = useState('');
  const [adDestinationUrl, setAdDestinationUrl] = useState('');
  const [adBudgetLimit, setAdBudgetLimit] = useState(500);
  const [showAdForm, setShowAdForm] = useState(false);
  const [adFormSuccess, setAdFormSuccess] = useState(false);
  const [adTargetPage, setAdTargetPage] = useState<'Home Page' | 'Category Detail Page' | 'Rankings Page' | 'Company Profile Page' | 'Insights/Resources Page'>('Home Page');
  const [adTargetCategoryId, setAdTargetCategoryId] = useState('');
  const [adTargetCompanyId, setAdTargetCompanyId] = useState('');

  // Real-time server-side ad states
  const [serverCampaigns, setServerCampaigns] = useState<any[]>([]);
  const [loadingServerCampaigns, setLoadingServerCampaigns] = useState(false);
  const [showPaymentStep, setShowPaymentStep] = useState(false); // Controls credit card step
  const [paymentProcessing, setPaymentProcessing] = useState(false);
  const [cardNumber, setCardNumber] = useState('4111 2222 3333 4444');
  const [cardExpiry, setCardExpiry] = useState('12/28');
  const [cardCvc, setCardCvc] = useState('123');
  const [cardholder, setCardholder] = useState('');
  const [renewingBidId, setRenewingBidId] = useState<string | null>(null); // For renewing an ad
  const [simulatingUpload, setSimulatingUpload] = useState(false);

  const loadServerCampaigns = async () => {
    if (!company) return;
    setLoadingServerCampaigns(true);
    try {
      const res = await fetchActiveBids();
      if (res && res.bids) {
        setServerCampaigns(res.bids.filter((b: any) => b.company_id === company.id));
      }
    } catch (err) {
      console.error('Failed to load server campaigns:', err);
    } finally {
      setLoadingServerCampaigns(false);
    }
  };

  React.useEffect(() => {
    if (activeTab === 'ads' && company) {
      loadServerCampaigns();
    }
  }, [activeTab, company]);

  // Reviewer & Visitor Custom States
  const [reviewerBio, setReviewerBio] = useState('Senior HR Lead & Verified Directory Contributor.');
  const [linkedinConnected, setLinkedinConnected] = useState(false);
  const [uploadedDocName, setUploadedDocName] = useState<string | null>(null);
  const [editingReviewId, setEditingReviewId] = useState<string | null>(null);
  const [editRating, setEditRating] = useState(5);
  const [editPros, setEditPros] = useState('');
  const [editCons, setEditCons] = useState('');
  const [editComment, setEditComment] = useState('');
  const [editSuccess, setEditSuccess] = useState(false);

  // Claim Profile Form States
  const [claimCompanyId, setClaimCompanyId] = useState('');
  const [claimBusinessEmail, setClaimBusinessEmail] = useState(currentUser.email || '');
  const [claimPhone, setClaimPhone] = useState('');
  const [claimReason, setClaimReason] = useState('');
  const [claimDocName, setClaimDocName] = useState<string | null>(null);
  const [claimSubmittedState, setClaimSubmittedState] = useState(false);

  // Settle active tab and form values on role switcher/company change
  React.useEffect(() => {
    if (!company) {
      if (currentUser.role === 'Reviewer') {
        if (activeTab !== 'reviewer-profile' && activeTab !== 'reviewer-reviews' && activeTab !== 'saved') {
          setActiveTab('reviewer-profile');
        }
      } else {
        if (activeTab !== 'saved' && activeTab !== 'claim-profile') {
          setActiveTab('saved');
        }
      }
    } else {
      if (activeTab === 'saved' || activeTab === 'reviewer-profile' || activeTab === 'reviewer-reviews' || activeTab === 'claim-profile') {
        setActiveTab('overview');
      }
    }
  }, [company, currentUser.role, activeTab]);

  React.useEffect(() => {
    setName(company?.name || '');
    setWebsite(company?.website || '');
    setCity(company?.city || '');
    setCountry(company?.country || '');
    setDesc(company?.description || '');
    setAbout(company?.about || '');
  }, [company]);

  React.useEffect(() => {
    if (company && !isPremium) {
      const claimedBadges = getCompanyBadgesList(company.id);
      setActiveFreeBadgeIds(claimedBadges.slice(0, 2).map(b => b.id));
    }
  }, [company, isPremium, companyBadges]);

  // Trust Badges UI Toggles & Handlers
  const handleToggleActiveFree = (badgeId: string) => {
    if (activeFreeBadgeIds.includes(badgeId)) {
      setActiveFreeBadgeIds(prev => prev.filter(id => id !== badgeId));
    } else {
      if (activeFreeBadgeIds.length < 2) {
        setActiveFreeBadgeIds(prev => [...prev, badgeId]);
      } else {
        setUpgradeModalReason("Free listing accounts are allowed to generate and display up to 2 active trust badges. Upgrade to Premium to unlock unlimited trust badges simultaneously on your dashboard.");
        setShowPremiumUpgradeModal(true);
      }
    }
  };

  const [verifyingBadgeId, setVerifyingBadgeId] = useState<string | null>(null);
  const [verifyingProgress, setVerifyingProgress] = useState(false);
  const [verifyingSuccess, setVerifyingSuccess] = useState(false);

  const handleClaimBadge = (badgeToClaim: any) => {
    if (!company) return;
    if (!isPremium) {
      setUpgradeModalReason(`Claiming the "${badgeToClaim.name}" badge is a Premium feature. Upgrade to Premium to claim advanced status and verification trust marks.`);
      setShowPremiumUpgradeModal(true);
      return;
    }

    if (badgeToClaim.id === 'badge-verified-web') {
      setVerifyingBadgeId(badgeToClaim.id);
      setVerifyingProgress(true);
      setVerifyingSuccess(false);
      setTimeout(() => {
        setVerifyingProgress(false);
        setVerifyingSuccess(true);
        setTimeout(() => {
          addBadgeToCompany(company.id, badgeToClaim.id);
          setVerifyingBadgeId(null);
          setVerifyingSuccess(false);
          setBadgeClaimMessage(`✓ Website domain "${company.website}" successfully verified! The "Verified HR Website" trust mark is now active.`);
          setTimeout(() => setBadgeClaimMessage(null), 5000);
        }, 1500);
      }, 1500);
    } else {
      addBadgeToCompany(company.id, badgeToClaim.id);
      setBadgeClaimMessage(`✓ Congratulations! The "${badgeToClaim.name}" badge has been successfully linked to your company listing.`);
      setTimeout(() => setBadgeClaimMessage(null), 5000);
    }
  };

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

  const companyCampaigns = useMemo(() => {
    if (!company) return [];
    return adCampaigns.filter(c => c.company_id === company.id);
  }, [adCampaigns, company]);

  const companyCampaignMetrics = useMemo(() => {
    const campaignIds = companyCampaigns.map(c => c.id);
    return adMetrics.filter(m => campaignIds.includes(m.campaign_id));
  }, [adMetrics, companyCampaigns]);

  const aggregateAdStats = useMemo(() => {
    let totalImpressions = 0;
    let totalClicks = 0;
    companyCampaignMetrics.forEach(m => {
      totalImpressions += m.impressions;
      totalClicks += m.clicks;
    });
    const avgCtr = totalImpressions > 0 ? parseFloat(((totalClicks / totalImpressions) * 100).toFixed(2)) : 0;
    return {
      impressions: totalImpressions,
      clicks: totalClicks,
      ctr: avgCtr
    };
  }, [companyCampaignMetrics]);

  const companyTrafficEvents = useMemo(() => {
    if (!company) return [];
    const companyCampaignIds = companyCampaigns.map(c => c.id);
    
    // Filter to only include traffic events that are collected from ads run by this vendor
    const adOnlyEvents = trafficEvents.filter(e => e.campaign_id && companyCampaignIds.includes(e.campaign_id));

    if (selectedAdTrafficCampaignId === 'all') {
      return adOnlyEvents;
    } else {
      return adOnlyEvents.filter(e => e.campaign_id === selectedAdTrafficCampaignId);
    }
  }, [trafficEvents, company, companyCampaigns, selectedAdTrafficCampaignId]);

  const trafficAggregation = useMemo(() => {
    let profileViews = 0;
    let websiteClicks = 0;
    let leadSubmissions = 0;

    const sourcePages: { [key: string]: number } = {};
    const userCountries: { [key: string]: number } = {};
    const categories: { [key: string]: number } = {};

    companyTrafficEvents.forEach(e => {
      if (e.event_type === 'Profile View' || e.event_type === 'Ad Impression') profileViews++;
      else if (e.event_type === 'Website Click' || e.event_type === 'Ad Click') websiteClicks++;
      else if (e.event_type === 'Lead Submission') leadSubmissions++;

      if (e.source_page) {
        sourcePages[e.source_page] = (sourcePages[e.source_page] || 0) + 1;
      }
      if (e.user_country) {
        userCountries[e.user_country] = (userCountries[e.user_country] || 0) + 1;
      }
      if (e.source_category) {
        categories[e.source_category] = (categories[e.source_category] || 0) + 1;
      }
    });

    const topPages = Object.entries(sourcePages)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count);

    const topCountries = Object.entries(userCountries)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count);

    const topCategories = Object.entries(categories)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count);

    return {
      profileViews,
      websiteClicks,
      leadSubmissions,
      topPages,
      topCountries,
      topCategories
    };
  }, [companyTrafficEvents]);

  // Profile save
  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!company) return;
    // Simulate updating central state
    const all = companies;
    const updated = all.map(c => {
      if (c.id === company.id) {
        return { ...c, name, website, city, country, description: desc, about, updated_at: new Date().toISOString() };
      }
      return c;
    });
    try {
      localStorage.setItem('hr_companies', JSON.stringify(updated));
    } catch (e) {
      console.warn("Failed to write to localStorage:", e);
    }
    setCompanies(updated);
    // Trigger a state reload
    alert('Profile details updated successfully inside persistent state!');
    setUpdateSuccess(true);
    setTimeout(() => setUpdateSuccess(false), 3000);
  };

  const handleAddService = (e: React.FormEvent) => {
    e.preventDefault();
    if (!company || !newSubcategory.trim()) return;
    // Simulate appending to subcategories array
    const all = companies;
    const updated = all.map(c => {
      if (c.id === company.id) {
        const subs = c.subcategories || [];
        if (!subs.includes(newSubcategory)) {
          return { ...c, subcategories: [...subs, newSubcategory.trim()] };
        }
      }
      return c;
    });
    try {
      localStorage.setItem('hr_companies', JSON.stringify(updated));
    } catch (e) {
      console.warn("Failed to write to localStorage:", e);
    }
    setCompanies(updated);
    alert(`Service specialty "${newSubcategory}" added!`);
    setNewSubcategory('');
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

  const handleCreateAdCampaign = (e: React.FormEvent) => {
    e.preventDefault();
    if (!company) return;

    if (!adTitle || !adImageUrl || !adDestinationUrl) {
      alert('Please fill out all required fields to submit this ad campaign.');
      return;
    }

    if (!cardholder) {
      alert('Please enter the Cardholder Name for the $5.00/mo subscription payment authorization.');
      return;
    }

    // Determine descriptive placement combining selected page and position slot
    let finalPlacement: any = adPlacement;
    if (adTargetPage === 'Home Page') {
      finalPlacement = 'Home Page Featured';
    } else if (adTargetPage === 'Category Detail Page') {
      finalPlacement = adPlacement === 'Sidebar Sticky' ? 'Category Page Sidebar' : 'Footer Banner';
    } else if (adTargetPage === 'Rankings Page') {
      finalPlacement = 'Ranking Page Sidebar';
    } else if (adTargetPage === 'Company Profile Page') {
      finalPlacement = 'Company Page Banner';
    } else if (adTargetPage === 'Insights/Resources Page') {
      finalPlacement = 'Insights Middle';
    }

    setPaymentProcessing(true);
    setTimeout(async () => {
      try {
        // Submit to Server-side memory database via placeAdBid
        await placeAdBid({
          vendor_id: currentUser.id,
          company_id: company.id,
          company_name: company.name,
          campaign_name: adTitle,
          ad_title: adTitle,
          image_url: adImageUrl,
          destination_url: adDestinationUrl,
          placement: finalPlacement,
          bid_amount: 5 // $5.00 Flat monthly rate
        });

        // Sync with local context state
        createAdCampaign({
          company_id: company.id,
          title: adTitle,
          placement: finalPlacement,
          image_url: adImageUrl,
          destination_url: adDestinationUrl,
          budget_limit: 5, // Representing $5 subscription fee
          target_page: adTargetPage,
          target_category: adTargetPage === 'Category Detail Page' ? adTargetCategoryId : undefined,
          target_company_id: adTargetPage === 'Company Profile Page' ? adTargetCompanyId : undefined
        });

        // Refresh Server Campaign State
        await loadServerCampaigns();

        setAdFormSuccess(true);
        setAdTitle('');
        setAdImageUrl('');
        setAdDestinationUrl('');
        setCardholder('');
        setAdTargetPage('Home Page');
        setAdTargetCategoryId('');
        setAdTargetCompanyId('');
        
        setTimeout(() => {
          setAdFormSuccess(false);
          setShowAdForm(false);
        }, 3000);
      } catch (err: any) {
        console.error('Display ad campaign registration failed:', err);
        alert(err.message || 'Payment processor rejected transaction. Please check details and try again.');
      } finally {
        setPaymentProcessing(false);
      }
    }, 1500);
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
                    <Building2 className="w-4 h-4 text-indigo-600" />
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
                    onClick={() => setActiveTab('claim-profile')} 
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
                  <BarChart3 className="w-4 h-4 text-indigo-600" />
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
        {company && activeTab === 'profile' && (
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
        {company && activeTab === 'services' && (
          <div className="space-y-8 text-left font-sans">
            <div>
              <h2 className="text-xl font-extrabold text-[#111111] uppercase tracking-wider">Our Services Allocation</h2>
              <p className="text-xs text-[#667085] mt-0.5">Specify your Main and Other services with exact percentage allocations. The grand total must equal exactly 100%.</p>
            </div>

            {/* Total Percentage Indicator */}
            {(() => {
              const totalMain = mainServices.reduce((sum, s) => sum + s.percentage, 0);
              const totalOther = otherServices.reduce((sum, s) => sum + s.percentage, 0);
              const totalAll = totalMain + totalOther;
              const isValid = totalAll === 100;

              return (
                <div className={`p-5 rounded-2xl border transition-all ${
                  isValid 
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-900' 
                    : 'bg-amber-50 border-amber-200 text-amber-900'
                }`}>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <div className="text-xs uppercase tracking-wider font-extrabold text-slate-500">Allocation Health Check</div>
                      <div className="text-lg font-black flex items-center gap-2">
                        <span>Total Services Percentage: {totalAll}%</span>
                        {isValid ? (
                          <span className="text-emerald-600 bg-emerald-100 text-xs px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider">Perfect 100%</span>
                        ) : (
                          <span className="text-amber-600 bg-amber-100 text-xs px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider">Needs 100%</span>
                        )}
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed max-w-xl">
                        To save your service list to the directory registry, the total of your <strong>Main Services ({totalMain}%)</strong> and <strong>Other Services ({totalOther}%)</strong> must sum to exactly <strong>100%</strong>.
                      </p>
                    </div>

                    <button
                      onClick={handleSaveServices}
                      disabled={!isValid}
                      className={`px-5 py-3 rounded-xl font-bold uppercase tracking-wider text-xs transition-all shadow-sm ${
                        isValid 
                          ? 'bg-slate-900 hover:bg-black text-white cursor-pointer hover:shadow-md' 
                          : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                      }`}
                    >
                      Save Services Configuration
                    </button>
                  </div>

                  {/* Tiny progress bar visualizer */}
                  <div className="w-full bg-gray-200 h-2.5 rounded-full mt-4 overflow-hidden flex">
                    <div 
                      className="bg-indigo-650 h-full transition-all duration-300" 
                      style={{ width: `${Math.min(totalMain, 100)}%` }}
                      title={`Main Services: ${totalMain}%`}
                    />
                    <div 
                      className="bg-sky-450 h-full transition-all duration-300" 
                      style={{ width: `${Math.min(totalOther, 100 - totalMain)}%` }}
                      title={`Other Services: ${totalOther}%`}
                    />
                  </div>
                  <div className="flex justify-between text-[10px] text-gray-500 mt-1 font-mono">
                    <span>Main Services: {totalMain}%</span>
                    <span>Other Services: {totalOther}%</span>
                    <span className={isValid ? 'text-emerald-600 font-extrabold' : 'text-amber-600 font-extrabold'}>Total: {totalAll}% / 100%</span>
                  </div>
                </div>
              );
            })()}

            {/* Grid of separate additions */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 text-xs">
              
              {/* SECTION A: MAIN SERVICES */}
              <div className="bg-white border border-[#E8E5DC] rounded-2xl p-6 space-y-4 shadow-xs">
                <div className="border-b border-slate-100 pb-2">
                  <h3 className="text-sm font-extrabold text-[#111111] uppercase tracking-wider">Main Services</h3>
                  <p className="text-[11px] text-[#667085] mt-0.5">Core business operations representing major competencies.</p>
                </div>

                {/* Main Services List */}
                <div className="space-y-2 min-h-[100px]">
                  {mainServices.length > 0 ? (
                    mainServices.map((service, index) => (
                      <div key={index} className="flex items-center justify-between bg-indigo-50/50 border border-indigo-100 rounded-xl p-3">
                        <div className="space-y-0.5">
                          <span className="font-bold text-slate-900 text-xs">{service.name}</span>
                          <span className="block font-mono text-[10px] text-indigo-700 font-bold">{service.percentage}% Allocation</span>
                        </div>
                        <button
                          onClick={() => handleDeleteMainService(index)}
                          className="text-red-500 hover:text-red-700 font-semibold uppercase tracking-wider text-[10px] hover:bg-red-50 px-2.5 py-1 rounded-lg transition-all"
                        >
                          Remove
                        </button>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-6 text-slate-400 font-sans border border-dashed border-slate-100 rounded-xl">
                      No Main Services added yet.
                    </div>
                  )}
                </div>

                {/* Add Main Service Form */}
                <form onSubmit={handleAddMainService} className="space-y-3 pt-3 border-t border-slate-100">
                  <div className="font-bold text-[10px] uppercase text-slate-400">Add New Main Service</div>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <input 
                      type="text" 
                      placeholder="e.g. Executive Recruitment"
                      value={newMainServiceName}
                      onChange={(e) => setNewMainServiceName(e.target.value)}
                      className="flex-1 bg-[#F7F5EF] border border-[#E8E5DC] rounded-xl px-3 py-2 text-xs text-[#111111] focus:outline-none focus:border-black"
                    />
                    <div className="flex gap-2">
                      <input 
                        type="number" 
                        min="1"
                        max="100"
                        placeholder="%"
                        value={newMainServicePct}
                        onChange={(e) => setNewMainServicePct(e.target.value === '' ? '' : parseInt(e.target.value))}
                        className="w-16 bg-[#F7F5EF] border border-[#E8E5DC] rounded-xl px-3 py-2 text-xs text-[#111111] text-center focus:outline-none focus:border-black"
                      />
                      <button 
                        type="submit"
                        className="bg-slate-900 hover:bg-black text-white px-4 py-2 rounded-xl font-bold uppercase tracking-wider shrink-0 transition-colors"
                      >
                        Add
                      </button>
                    </div>
                  </div>
                </form>
              </div>

              {/* SECTION B: OTHER SERVICES */}
              <div className="bg-white border border-[#E8E5DC] rounded-2xl p-6 space-y-4 shadow-xs">
                <div className="border-b border-slate-100 pb-2">
                  <h3 className="text-sm font-extrabold text-[#111111] uppercase tracking-wider">Other Services</h3>
                  <p className="text-[11px] text-[#667085] mt-0.5">Value-add and auxiliary features supporting core client requirements.</p>
                </div>

                {/* Other Services List */}
                <div className="space-y-2 min-h-[100px]">
                  {otherServices.length > 0 ? (
                    otherServices.map((service, index) => (
                      <div key={index} className="flex items-center justify-between bg-sky-50/50 border border-sky-100 rounded-xl p-3">
                        <div className="space-y-0.5">
                          <span className="font-bold text-slate-900 text-xs">{service.name}</span>
                          <span className="block font-mono text-[10px] text-sky-700 font-bold">{service.percentage}% Allocation</span>
                        </div>
                        <button
                          onClick={() => handleDeleteOtherService(index)}
                          className="text-red-500 hover:text-red-700 font-semibold uppercase tracking-wider text-[10px] hover:bg-red-50 px-2.5 py-1 rounded-lg transition-all"
                        >
                          Remove
                        </button>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-6 text-slate-400 font-sans border border-dashed border-slate-100 rounded-xl">
                      No Other Services added yet.
                    </div>
                  )}
                </div>

                {/* Add Other Service Form */}
                <form onSubmit={handleAddOtherService} className="space-y-3 pt-3 border-t border-slate-100">
                  <div className="font-bold text-[10px] uppercase text-slate-400">Add New Other Service</div>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <input 
                      type="text" 
                      placeholder="e.g. Employee Relocation Support"
                      value={newOtherServiceName}
                      onChange={(e) => setNewOtherServiceName(e.target.value)}
                      className="flex-1 bg-[#F7F5EF] border border-[#E8E5DC] rounded-xl px-3 py-2 text-xs text-[#111111] focus:outline-none focus:border-black"
                    />
                    <div className="flex gap-2">
                      <input 
                        type="number" 
                        min="1"
                        max="100"
                        placeholder="%"
                        value={newOtherServicePct}
                        onChange={(e) => setNewOtherServicePct(e.target.value === '' ? '' : parseInt(e.target.value))}
                        className="w-16 bg-[#F7F5EF] border border-[#E8E5DC] rounded-xl px-3 py-2 text-xs text-[#111111] text-center focus:outline-none focus:border-black"
                      />
                      <button 
                        type="submit"
                        className="bg-slate-900 hover:bg-black text-white px-4 py-2 rounded-xl font-bold uppercase tracking-wider shrink-0 transition-colors"
                      >
                        Add
                      </button>
                    </div>
                  </div>
                </form>
              </div>

            </div>

            {/* Active Directory Tags segment kept underneath */}
            <div className="border-t border-[#F1EFE9] pt-6 space-y-4">
              <div>
                <h4 className="font-extrabold text-xs uppercase tracking-wider text-slate-500">Active Directory Specialties Mapping</h4>
                <p className="text-[11px] text-slate-400 mt-0.5">Maintain simple keywords in our directory index mapping tables.</p>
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
        {company && activeTab === 'reviews' && (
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
        {company && activeTab === 'disputes' && (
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
        {company && activeTab === 'insights' && (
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
        {company && activeTab === 'badges' && (
          <div className="space-y-6 text-left">
            <div>
              <h2 className="text-xl font-extrabold text-[#111111]">Trust Badge Embed Widgets</h2>
              <p className="text-xs text-[#667085] mt-0.5">Integrate dynamically verified trust marks onto your marketing homepages or hiring pages.</p>
            </div>

            {/* Notification Bar */}
            {badgeClaimMessage && (
              <div className="bg-[#EBF7E7] border border-[#D4EAD0] text-[#446633] px-4 py-3 rounded-xl text-xs font-semibold animate-fadeIn">
                {badgeClaimMessage}
              </div>
            )}

            {/* DNS scan overlay state for live domain verification */}
            {verifyingBadgeId && (
              <div className="bg-slate-900 text-white p-5 rounded-2xl flex flex-col items-center justify-center text-center space-y-3 font-sans animate-fadeIn">
                {verifyingProgress ? (
                  <>
                    <div className="relative w-10 h-10">
                      <div className="absolute inset-0 rounded-full border-4 border-white/20 border-t-indigo-500 animate-spin"></div>
                    </div>
                    <div className="space-y-1">
                      <p className="font-extrabold text-sm uppercase tracking-wider text-indigo-400">DNS Verification Check In Progress</p>
                      <p className="text-[11px] text-slate-400">Scanning DNS TXT and SSL registration records for verified host "{company.website}"...</p>
                    </div>
                  </>
                ) : verifyingSuccess ? (
                  <>
                    <div className="w-10 h-10 bg-emerald-500 rounded-full flex items-center justify-center text-white font-bold text-lg animate-bounce">
                      ✓
                    </div>
                    <div className="space-y-1">
                      <p className="font-extrabold text-sm uppercase tracking-wider text-emerald-400">DNS Ownership Confirmed</p>
                      <p className="text-[11px] text-slate-400">SSL SSL/TXT token confirmed. Verifying domain index integrity...</p>
                    </div>
                  </>
                ) : null}
              </div>
            )}

            {/* Subscription Warning / Welcome Banner */}
            {!isPremium ? (
              <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-amber-900 animate-fadeIn">
                <div className="flex gap-3 items-start">
                  <div className="bg-amber-100 p-2 rounded-full text-amber-700 shrink-0">
                    <AlertCircle className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <div className="font-extrabold uppercase tracking-wider text-[10px] text-amber-800">Free Vendor Limit Reached</div>
                    <p className="leading-relaxed font-sans text-slate-700">
                      Your Free account allows generating up to <strong>2 badges</strong>. Live HTML embed code widgets, claiming additional trust credentials, and requesting verified domain status require a subscription.
                    </p>
                    <div className="font-semibold font-mono text-[10px] text-indigo-700 bg-indigo-50 border border-indigo-100 rounded px-2 py-0.5 inline-block mt-1">
                      Active count: {activeFreeBadgeIds.length} / 2
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => {
                    setUpgradeModalReason("Unlock unlimited active trust badges, live HTML verification scripts, and custom premium branding on your homepages.");
                    setShowPremiumUpgradeModal(true);
                  }}
                  className="bg-slate-900 hover:bg-black text-white font-extrabold text-[10px] uppercase tracking-wider px-4 py-2.5 rounded-xl transition-all shadow-sm shrink-0 font-sans cursor-pointer"
                >
                  Upgrade to Premium
                </button>
              </div>
            ) : (
              <div className="bg-indigo-50 border border-indigo-150 rounded-2xl p-5 flex items-center justify-between gap-4 text-xs text-indigo-900 animate-fadeIn">
                <div className="flex gap-3 items-center">
                  <div className="bg-indigo-100 p-2 rounded-full text-indigo-700">
                    <BadgeCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-extrabold uppercase tracking-wider text-[10px] text-indigo-800">Premium Subscription Active</div>
                    <p className="leading-relaxed text-indigo-700 font-sans">
                      All trust badge embeds, unlimited claims, and verified website badges are fully active on your domain!
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* SECTION 1: CLAIMED/ACTIVE BADGES */}
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-[#111111] border-b border-slate-100 pb-2">
                My Claimed Trust Badges ({activeBadgesList.length})
              </h3>
              {activeBadgesList.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {activeBadgesList.map(badge => {
                    const isBadgeActive = isPremium || activeFreeBadgeIds.includes(badge.id);
                    return (
                      <BadgeCard 
                        key={badge.id}
                        badge={badge}
                        companyName={company.name}
                        verificationCode={`VER-${company.id.toUpperCase()}-${badge.slug.substring(0, 5).toUpperCase()}`}
                        isPremium={isPremium}
                        isPaid={isPaid}
                        isClaimed={true}
                        isActiveFree={isBadgeActive}
                        onToggleActiveFree={() => handleToggleActiveFree(badge.id)}
                        onGenerate={() => setSelectedBadgeForGen(badge)}
                        onUpgradePrompt={() => {
                          setUpgradeModalReason("Website HTML widgets and dynamic verification embeds require an active subscription.");
                          setShowPremiumUpgradeModal(true);
                        }}
                      />
                    );
                  })}
                </div>
              ) : (
                <div className="border border-dashed border-[#E8E5DC] rounded-2xl p-8 text-center text-gray-400 font-sans text-xs">
                  Your company profile does not hold any active badges. Request verification check.
                </div>
              )}
            </div>

            {/* SECTION 2: AVAILABLE/UNCLAIMED BADGES */}
            {badges.filter(b => !activeBadgesList.some(claimed => claimed.id === b.id)).length > 0 && (
              <div className="space-y-4 pt-6">
                <h3 className="text-sm font-bold text-[#111111] border-b border-slate-100 pb-2">
                  Available Trust Badges ({badges.filter(b => !activeBadgesList.some(claimed => claimed.id === b.id)).length})
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {badges
                    .filter(b => !activeBadgesList.some(claimed => claimed.id === b.id))
                    .map(badge => (
                      <BadgeCard 
                        key={badge.id}
                        badge={badge}
                        companyName={company.name}
                        verificationCode={`VER-${company.id.toUpperCase()}-${badge.slug.substring(0, 5).toUpperCase()}`}
                        isPremium={isPremium}
                        isPaid={isPaid}
                        isClaimed={false}
                        onClaim={() => handleClaimBadge(badge)}
                        onUpgradePrompt={() => {
                          setUpgradeModalReason(`Claiming additional trust badges requires an active subscription.`);
                          setShowPremiumUpgradeModal(true);
                        }}
                      />
                    ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 6: LEADS INBOX */}
        {company && activeTab === 'leads' && (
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

        {/* TAB: TRAFFIC & VISITOR MONITOR */}
        {company && activeTab === 'traffic' && (
          <div className="space-y-6 text-left font-sans animate-fadeIn">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#F1EFE9] pb-4">
              <div>
                <h2 className="text-xl font-extrabold text-[#111111] uppercase tracking-wider">Traffic & Visitor Monitor</h2>
                <p className="text-xs text-[#667085] mt-0.5">Audited campaign performance, geographic visitor details, and specific advertisement referrers.</p>
              </div>

              {/* Advertisement Selector */}
              <div className="flex items-center gap-2 self-start md:self-center">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Select Advertisement:</span>
                <select
                  value={selectedAdTrafficCampaignId}
                  onChange={(e) => setSelectedAdTrafficCampaignId(e.target.value)}
                  className="bg-[#FCFAF5] border border-[#E8E5DC] text-slate-800 rounded-xl px-3 py-2 text-xs font-semibold focus:outline-none focus:border-black shadow-xs cursor-pointer"
                >
                  <option value="all">All Active Ads (Aggregated)</option>
                  {companyCampaigns.map(camp => (
                    <option key={camp.id} value={camp.id}>
                      {camp.campaign_name || camp.ad_title || camp.title} ({camp.placement})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Campaign-Only Traffic Notice */}
            <div className="p-4 bg-indigo-50 border border-indigo-100 rounded-2xl flex items-start gap-3">
              <div className="w-5 h-5 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">i</div>
              <div className="space-y-0.5 text-xs text-indigo-950">
                <p className="font-extrabold uppercase tracking-wider text-[10px] text-indigo-700">Verified Ad Traffic Policy</p>
                <p className="text-[#3A4363]">
                  The Traffic & Visitor Monitor collects stats **exclusively** from display banner advertisements that your company hosts on our directories. General organic directory browser traffic is excluded here to provide accurate ROI metrics for sponsored budgets.
                </p>
              </div>
            </div>

            {/* Micro stats cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="border border-[#E8E5DC] rounded-xl p-4 bg-[#FCFAF5]">
                <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Sponsored Ad Impressions</div>
                <div className="text-2xl font-extrabold text-slate-900 font-mono mt-1">{trafficAggregation.profileViews}</div>
                <div className="text-[10px] text-emerald-600 mt-1 font-semibold">✓ Registered on directories</div>
              </div>
              <div className="border border-[#E8E5DC] rounded-xl p-4 bg-[#FCFAF5]">
                <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Ad Click-Throughs</div>
                <div className="text-2xl font-extrabold text-slate-900 font-mono mt-1">{trafficAggregation.websiteClicks}</div>
                <div className="text-[10px] text-indigo-600 mt-1 font-semibold">
                  CTR: {trafficAggregation.profileViews > 0 ? ((trafficAggregation.websiteClicks / trafficAggregation.profileViews) * 100).toFixed(1) : 0}%
                </div>
              </div>
              <div className="border border-[#E8E5DC] rounded-xl p-4 bg-[#FCFAF5]">
                <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Conversions / Leads Captured</div>
                <div className="text-2xl font-extrabold text-slate-900 font-mono mt-1">{trafficAggregation.leadSubmissions}</div>
                <div className="text-[10px] text-slate-500 mt-1 font-semibold">Conversion: {trafficAggregation.profileViews > 0 ? ((trafficAggregation.leadSubmissions / trafficAggregation.profileViews) * 100).toFixed(1) : 0}%</div>
              </div>
            </div>

            {/* Grid for split analytics */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              
              {/* Traffic Sources pages */}
              <div className="border border-[#E8E5DC] rounded-2xl p-5 space-y-4">
                <h3 className="font-bold text-sm text-[#111111]">Top Referral Source Pages</h3>
                {trafficAggregation.topPages.length > 0 ? (
                  <div className="space-y-3">
                    {trafficAggregation.topPages.map(p => {
                      const totalCount = companyTrafficEvents.length || 1;
                      const percentage = Math.max(10, Math.min(100, (p.count / totalCount) * 100));
                      return (
                        <div key={p.name} className="space-y-1">
                          <div className="flex justify-between items-center text-xs font-semibold">
                            <span className="text-slate-700 truncate max-w-xs">{p.name === '/' ? 'Home / Main Search' : p.name}</span>
                            <span className="text-slate-900 font-mono">{p.count} views</span>
                          </div>
                          <div className="w-full bg-slate-150 rounded-full h-1.5 overflow-hidden">
                            <div className="bg-indigo-600 h-full rounded-full" style={{ width: `${percentage}%` }}></div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="text-xs text-slate-400 py-6 text-center">No referral data recorded.</div>
                )}
              </div>

              {/* Traffic geographic locations */}
              <div className="border border-[#E8E5DC] rounded-2xl p-5 space-y-4">
                <h3 className="font-bold text-sm text-[#111111]">Visitor Geographic Origins</h3>
                {trafficAggregation.topCountries.length > 0 ? (
                  <div className="space-y-3">
                    {trafficAggregation.topCountries.map(c => {
                      const totalCount = companyTrafficEvents.length || 1;
                      const percentage = Math.max(10, Math.min(100, (c.count / totalCount) * 100));
                      return (
                        <div key={c.name} className="space-y-1">
                          <div className="flex justify-between items-center text-xs font-semibold">
                            <span className="text-slate-700">{c.name}</span>
                            <span className="text-slate-900 font-mono">{c.count} views</span>
                          </div>
                          <div className="w-full bg-slate-150 rounded-full h-1.5 overflow-hidden">
                            <div className="bg-emerald-600 h-full rounded-full" style={{ width: `${percentage}%` }}></div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="text-xs text-slate-400 py-6 text-center">No geographic data recorded.</div>
                )}
              </div>

            </div>

            {/* Detailed real-time event logs */}
            <div className="border border-[#E8E5DC] rounded-2xl p-5 space-y-4">
              <h3 className="font-bold text-sm text-[#111111]">Audited Visitor Event Logs</h3>
              {companyTrafficEvents.length > 0 ? (
                <div className="overflow-x-auto text-xs">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-[#FCFAF5] border-b border-[#E8E5DC] text-[10px] uppercase font-bold text-slate-500 font-mono">
                        <th className="p-2.5">Event Type</th>
                        <th className="p-2.5">Referral Path</th>
                        <th className="p-2.5">Locale</th>
                        <th className="p-2.5">Logged At</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 font-mono">
                      {companyTrafficEvents.slice(0, 10).map(e => (
                        <tr key={e.id}>
                          <td className="p-2.5">
                            <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${
                              e.event_type === 'Profile View' ? 'bg-indigo-50 text-indigo-700 border border-indigo-150' :
                              e.event_type === 'Website Click' ? 'bg-emerald-50 text-emerald-700 border border-emerald-150' :
                              'bg-amber-50 text-amber-700 border border-amber-150'
                            }`}>
                              {e.event_type}
                            </span>
                          </td>
                          <td className="p-2.5 text-slate-600 truncate max-w-xs">{e.source_page}</td>
                          <td className="p-2.5 text-slate-700">{e.user_country}</td>
                          <td className="p-2.5 text-slate-400">{new Date(e.created_at).toLocaleString()}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <div className="pt-2 text-right text-[10px] text-slate-400 font-semibold font-mono">
                    Showing latest 10 real-time security logs
                  </div>
                </div>
              ) : (
                <div className="text-xs text-slate-400 py-6 text-center">No event history logged yet.</div>
              )}
            </div>

          </div>
        )}

        {/* TAB: DISPLAY ADS SYSTEM */}
        {company && activeTab === 'ads' && (
          <div className="space-y-6 text-left font-sans animate-fadeIn">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#F1EFE9] pb-4">
              <div>
                <h2 className="text-xl font-extrabold text-[#111111]">Display Advertising System</h2>
                <p className="text-xs text-[#667085] mt-0.5">Submit company banners to rotate fairly and efficiently across our directories. Plan price is a fixed flat-rate of $5.00/month.</p>
              </div>
              {!showAdForm && (
                <button
                  type="button"
                  onClick={() => setShowAdForm(true)}
                  className="bg-[#151515] hover:bg-black text-white text-xs font-bold uppercase tracking-wider px-4 py-2.5 rounded-xl transition-all cursor-pointer shadow inline-flex items-center gap-1.5 font-sans"
                >
                  <Plus className="w-4 h-4" />
                  <span>Configure Display Ad ($5/mo)</span>
                </button>
              )}
            </div>

            {/* Flat Rate Billing Info Banner (Hides ad analytics/impressions/clicks per requirements) */}
            <div className="bg-amber-50/50 border border-amber-200/60 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <h4 className="font-extrabold text-xs text-amber-900 uppercase tracking-wider flex items-center gap-1.5">
                  <span className="inline-block w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span>
                  Fixed $5.00/Month Flat Advertising Plan
                </h4>
                <p className="text-xs text-amber-800 leading-relaxed max-w-2xl">
                  Display advertisements rotate fairly and dynamically across directory sidebars, header boards, and home blocks. 
                  In accordance with our streamlined system rules, metrics such as impressions, clicks, CTR, and visitor tracking logs are hidden from advertisers.
                </p>
              </div>
              <div className="bg-white border border-amber-200 px-4 py-3 rounded-xl flex flex-col items-center justify-center shrink-0 shadow-xs">
                <span className="text-[10px] uppercase font-bold text-amber-700 tracking-wider">Fixed Monthly Fee</span>
                <span className="text-xl font-black text-slate-900 font-mono">$5.00<span className="text-xs font-normal text-slate-500">/ad</span></span>
              </div>
            </div>

            {/* Ad application form drawer */}
            {showAdForm && (
              <form onSubmit={handleCreateAdCampaign} className="border border-[#E8E5DC] bg-[#FCFAF5] rounded-2xl p-6 space-y-4 text-xs font-sans">
                <div className="flex justify-between items-center pb-2 border-b border-[#E8E5DC]">
                  <h3 className="font-extrabold text-xs text-slate-900 uppercase tracking-wider">Configure Display Advertisement Banner</h3>
                  <button type="button" onClick={() => setShowAdForm(false)} className="text-[10px] text-slate-500 hover:text-slate-800 font-bold uppercase tracking-wider">Cancel</button>
                </div>

                {adFormSuccess && (
                  <div className="bg-[#EBF7E7] border border-[#D4EAD0] text-[#446633] p-4 rounded-xl text-xs font-semibold">
                    ✓ Ad Subscription successfully authorized! The banner has been published immediately and scheduled on our dynamic server rotation queue.
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Ad Campaign Title *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Q3 Hiring Drive Promo"
                      value={adTitle}
                      onChange={(e) => setAdTitle(e.target.value)}
                      className="w-full bg-white border border-[#E8E5DC] rounded-xl px-3 py-2.5 focus:outline-none focus:border-black"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Target Page *</label>
                    <select
                      value={adTargetPage}
                      onChange={(e) => setAdTargetPage(e.target.value as any)}
                      className="w-full bg-white border border-[#E8E5DC] rounded-xl px-3 py-2.5 cursor-pointer focus:outline-none focus:border-black"
                    >
                      <option value="Home Page">Home Page</option>
                      <option value="Category Detail Page">Category Detail Page</option>
                      <option value="Rankings Page">Rankings Page</option>
                      <option value="Company Profile Page">Company Profile Page</option>
                      <option value="Insights/Resources Page">Insights/Resources Page</option>
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Ad Placement Slot *</label>
                    <select
                      value={adPlacement}
                      onChange={(e) => setAdPlacement(e.target.value as any)}
                      className="w-full bg-white border border-[#E8E5DC] rounded-xl px-3 py-2.5 cursor-pointer focus:outline-none focus:border-black"
                    >
                      <option value="Banner Top">Banner Top (Premium Header Banner)</option>
                      <option value="Sidebar Sticky">Sidebar Sticky (Targeted Category Detail)</option>
                      <option value="Inline Standard">Inline Standard (Feed Lists Insertion)</option>
                    </select>
                  </div>
                </div>

                {adTargetPage === 'Category Detail Page' && (
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Specific Target Category *</label>
                    <select
                      required
                      value={adTargetCategoryId}
                      onChange={(e) => setAdTargetCategoryId(e.target.value)}
                      className="w-full bg-white border border-[#E8E5DC] rounded-xl px-3 py-2.5 cursor-pointer focus:outline-none focus:border-black"
                    >
                      <option value="">-- Choose Category --</option>
                      {categories.map(cat => (
                        <option key={cat.id} value={cat.id}>{cat.name}</option>
                      ))}
                    </select>
                  </div>
                )}

                {adTargetPage === 'Company Profile Page' && (
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Specific Target Company Profile *</label>
                    <select
                      required
                      value={adTargetCompanyId}
                      onChange={(e) => setAdTargetCompanyId(e.target.value)}
                      className="w-full bg-white border border-[#E8E5DC] rounded-xl px-3 py-2.5 cursor-pointer focus:outline-none focus:border-black"
                    >
                      <option value="">-- Choose Company Profile --</option>
                      {companies.map(co => (
                        <option key={co.id} value={co.id}>{co.name}</option>
                      ))}
                    </select>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Destination Landing URL *</label>
                    <input
                      type="url"
                      required
                      placeholder="e.g. https://yourcompany.com/landing-promo"
                      value={adDestinationUrl}
                      onChange={(e) => setAdDestinationUrl(e.target.value)}
                      className="w-full bg-white border border-[#E8E5DC] rounded-xl px-3 py-2.5 font-mono focus:outline-none focus:border-black"
                    />
                  </div>

                  {/* Mock Image Upload Component */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Banner Image Upload & Asset Selector *</label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <input
                        type="url"
                        required
                        placeholder="Image URL (Option A)"
                        value={adImageUrl}
                        onChange={(e) => setAdImageUrl(e.target.value)}
                        className="w-full bg-white border border-[#E8E5DC] rounded-xl px-3 py-2 font-mono focus:outline-none focus:border-black text-[10px]"
                      />
                      <div className="border border-dashed border-[#C8C5BC] rounded-xl bg-white relative hover:bg-slate-50 transition-colors cursor-pointer flex flex-col items-center justify-center h-[38px] px-2">
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => {
                            if (e.target.files && e.target.files.length > 0) {
                              const file = e.target.files[0];
                              const allowedMimeTypes = ['image/png', 'image/jpeg', 'image/jpg', 'image/webp'];
                              if (!allowedMimeTypes.includes(file.type)) {
                                alert('Error: Unsupported format. Only PNG, JPG, or WEBP are allowed.');
                                return;
                              }
                              if (file.size > 2 * 1024 * 1024) {
                                alert('Error: Creative image exceeds the 2MB safety limit.');
                                return;
                              }
                              setSimulatingUpload(true);
                              const fName = file.name;
                              setTimeout(() => {
                                const mockAssets = [
                                  'https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&q=80&w=600',
                                  'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=600',
                                  'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&q=80&w=600',
                                  'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=600',
                                  'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&q=80&w=600'
                                ];
                                const randomAsset = mockAssets[Math.floor(Math.random() * mockAssets.length)];
                                setAdImageUrl(randomAsset);
                                setSimulatingUpload(false);
                                alert(`Successfully mock-uploaded "${fName}". Beautiful vector mockup illustration assigned to ad!`);
                              }, 1000);
                            }
                          }}
                          className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                        />
                        {simulatingUpload ? (
                          <span className="text-[10px] text-slate-500 font-mono flex items-center gap-1">
                            <span className="w-2.5 h-2.5 border border-slate-400 border-t-slate-800 rounded-full animate-spin"></span>
                            Uploading...
                          </span>
                        ) : (
                          <span className="text-[10px] text-slate-600 font-bold flex items-center gap-1 justify-center">
                            <Upload className="w-3.5 h-3.5 text-slate-500" /> Upload File
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* 💳 Pre-payment card checkout block inside ad creation form */}
                <div className="border border-[#E8E5DC] bg-[#FCFAF5] rounded-xl p-4 space-y-3">
                  <div className="flex items-center justify-between border-b border-[#E8E5DC]/80 pb-2">
                    <span className="font-extrabold text-[10px] text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
                      <CreditCard className="w-4 h-4 text-emerald-600 animate-pulse" />
                      $5.00 Standard Subscription Authorization
                    </span>
                    <span className="text-[9px] bg-emerald-50 text-emerald-700 border border-emerald-100 font-bold px-1.5 py-0.5 rounded">Flat monthly cost</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div className="space-y-1 text-left">
                      <label className="text-[9px] font-bold uppercase text-slate-400 tracking-wider">Cardholder Name *</label>
                      <input
                        type="text"
                        required={showAdForm}
                        placeholder="e.g. John Doe"
                        value={cardholder}
                        onChange={(e) => setCardholder(e.target.value)}
                        className="w-full bg-white border border-[#E8E5DC] rounded-xl px-3 py-2.5 focus:outline-none focus:border-black"
                      />
                    </div>
                    
                    <div className="space-y-1 text-left">
                      <label className="text-[9px] font-bold uppercase text-slate-400 tracking-wider">Credit Card Number</label>
                      <input
                        type="text"
                        placeholder="4111 2222 3333 4444"
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value)}
                        className="w-full bg-white border border-[#E8E5DC] rounded-xl px-3 py-2.5 font-mono text-center focus:outline-none focus:border-black"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1 text-left">
                      <label className="text-[9px] font-bold uppercase text-slate-400 tracking-wider">Card Expiry</label>
                      <input
                        type="text"
                        placeholder="12/28"
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        className="w-full bg-white border border-[#E8E5DC] rounded-xl px-3 py-2.5 font-mono text-center focus:outline-none focus:border-black"
                      />
                    </div>
                    <div className="space-y-1 text-left">
                      <label className="text-[9px] font-bold uppercase text-slate-400 tracking-wider">Security Code (CVC)</label>
                      <input
                        type="text"
                        placeholder="123"
                        value={cardCvc}
                        onChange={(e) => setCardCvc(e.target.value)}
                        className="w-full bg-white border border-[#E8E5DC] rounded-xl px-3 py-2.5 font-mono text-center focus:outline-none focus:border-black"
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={paymentProcessing}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold uppercase tracking-wider text-xs py-3 px-6 rounded-xl shadow cursor-pointer transition-colors w-full sm:w-auto flex items-center justify-center gap-1.5"
                  >
                    {paymentProcessing ? (
                      <span className="flex items-center gap-1.5">
                        <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                        Processing Subscription Payment...
                      </span>
                    ) : (
                      <span>Pay $5.00 & Launch Display Banner</span>
                    )}
                  </button>
                </div>
              </form>
            )}

            {/* List current campaigns */}
            <div className="space-y-3.5 font-sans">
              <div className="flex items-center justify-between pb-1">
                <h3 className="font-extrabold text-sm text-slate-900 uppercase tracking-wider">Registered Display Ad Placements</h3>
                {loadingServerCampaigns && <span className="text-[10px] text-slate-400 font-mono animate-pulse">Checking real-time rotation database...</span>}
              </div>

              {(() => {
                const combinedCampaigns = serverCampaigns.length > 0 
                  ? serverCampaigns 
                  : companyCampaigns.map(c => ({
                      id: c.id,
                      campaign_name: c.title || c.campaign_name,
                      ad_title: c.title,
                      placement: c.placement,
                      image_url: c.image_url,
                      destination_url: c.destination_url,
                      bid_amount: 5,
                      status: c.status,
                      created_at: c.created_at || new Date().toISOString(),
                      expiration_date: new Date(Date.now() + 3600000 * 24 * 30).toISOString()
                    }));

                if (combinedCampaigns.length === 0) {
                  return (
                    <div className="border border-dashed border-[#E8E5DC] rounded-xl p-8 text-center text-slate-400 text-xs bg-white">
                      No display banner ads registered. Apply above to launch your first banner!
                    </div>
                  );
                }

                return (
                  <div className="space-y-4">
                    {combinedCampaigns.map(camp => {
                      const isExpired = camp.expiration_date ? new Date() > new Date(camp.expiration_date) : false;
                      const finalStatus = isExpired ? 'Expired' : camp.status;

                      return (
                        <div key={camp.id} className="border border-[#E8E5DC] bg-white rounded-xl p-5 space-y-4 shadow-sm">
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
                            <div>
                              <h4 className="font-bold text-slate-900 text-sm flex items-center gap-1.5 flex-wrap">
                                <span>{camp.campaign_name || camp.ad_title || 'Untitled Banner'}</span>
                                <span className="bg-slate-100 text-slate-500 font-mono text-[9px] font-extrabold tracking-wider px-2 py-0.5 rounded border border-slate-200 uppercase">{camp.placement}</span>
                              </h4>
                              <p className="text-[10px] text-slate-400 font-mono mt-0.5">Campaign ID: {camp.id}</p>
                            </div>
                            
                            <div className="flex items-center gap-2 shrink-0">
                              <span className={`px-2.5 py-1 text-[9px] font-extrabold rounded-full border uppercase ${
                                finalStatus === 'Active' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                                finalStatus === 'Under Review' ? 'bg-amber-50 text-amber-700 border-amber-200' :
                                finalStatus === 'Expired' ? 'bg-red-50 text-red-700 border-red-200' :
                                'bg-slate-50 text-slate-600 border-slate-200'
                              }`}>
                                ● {finalStatus}
                              </span>
                            </div>
                          </div>

                          {/* Banner preview block */}
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-sans">
                            
                            {/* Banner preview */}
                            <div className="md:col-span-1 space-y-1">
                              <span className="text-[9px] font-bold uppercase text-slate-400 block tracking-wider">Banner Image preview</span>
                              <div className="border border-slate-150 rounded-lg overflow-hidden h-24 relative bg-slate-50 group">
                                <img referrerPolicy="no-referrer" src={camp.image_url} alt={camp.campaign_name || 'Banner'} className="w-full h-full object-cover" />
                                <div className="absolute inset-0 bg-slate-900/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-2">
                                  <a href={camp.destination_url} target="_blank" rel="noopener noreferrer" className="bg-white text-slate-900 text-[10px] font-bold uppercase tracking-wider py-1 px-2.5 rounded hover:bg-slate-50">Landing Link &rarr;</a>
                                </div>
                              </div>
                            </div>

                            {/* Subscription billing details (Replaces performance metrics) */}
                            <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-3 bg-[#FCFAF5] border border-[#E8E5DC]/80 p-3.5 rounded-xl">
                              <div className="space-y-1 text-left">
                                <span className="text-[9px] text-slate-400 uppercase font-semibold tracking-wider">Ad billing status</span>
                                <div className="text-slate-900 font-bold text-xs">Fixed $5.00 / mo</div>
                                <div className="text-[10px] text-slate-500">Standard Placement Quota</div>
                              </div>

                              <div className="space-y-1 text-left flex flex-col justify-between">
                                <div>
                                  <span className="text-[9px] text-slate-400 uppercase font-semibold tracking-wider">Plan Expiration</span>
                                  <div className="text-slate-900 font-extrabold text-xs font-mono">
                                    {camp.expiration_date ? new Date(camp.expiration_date).toLocaleDateString() : 'N/A'}
                                  </div>
                                  <div className="text-[9px] text-slate-500 font-semibold uppercase mt-0.5">
                                    {isExpired ? 'Subscription Expired' : 'Active billing cycle'}
                                  </div>
                                </div>

                                {/* Renewal action trigger */}
                                <div className="pt-2">
                                  <button
                                    type="button"
                                    onClick={() => setRenewingBidId(camp.id)}
                                    className="w-full text-center bg-[#151515] hover:bg-black text-white text-[9px] font-bold uppercase tracking-wider py-1.5 rounded-lg cursor-pointer"
                                  >
                                    Renew Banner ($5.00)
                                  </button>
                                </div>
                              </div>
                            </div>

                          </div>

                          {camp.rejection_reason && (
                            <div className="bg-red-50 text-red-800 p-3 rounded-lg border border-red-150 text-[11px] leading-relaxed italic">
                              <strong>Rejection Note:</strong> "{camp.rejection_reason}"
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                );
              })()}
            </div>

            {/* 💳 RENEWAL CHECKOUT DIALOG */}
            {renewingBidId && (() => {
              const targetBid = serverCampaigns.find(b => b.id === renewingBidId) || companyCampaigns.find(c => c.id === renewingBidId);
              return (
                <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4 z-50 font-sans">
                  <div className="bg-white border border-[#E8E5DC] rounded-2xl p-6 max-w-sm w-full space-y-4 shadow-xl">
                    <div className="flex justify-between items-center border-b border-[#F1EFE9] pb-2.5">
                      <h4 className="font-extrabold text-xs text-slate-900 uppercase tracking-wider">Renew Banner Subscription</h4>
                      <button type="button" onClick={() => setRenewingBidId(null)} className="text-slate-400 hover:text-slate-600 font-bold uppercase tracking-wider text-[10px]">Close</button>
                    </div>

                    <div className="bg-[#FCFAF5] border border-[#E8E5DC] p-3 rounded-xl space-y-1.5 text-xs text-[#555]">
                      <div className="font-bold text-slate-900">{targetBid?.campaign_name || targetBid?.title || 'Banner Advertisement'}</div>
                      <div className="flex justify-between text-[11px]">
                        <span>Rotation Slot:</span>
                        <span className="font-semibold text-slate-800 uppercase">{targetBid?.placement || 'Home Page'}</span>
                      </div>
                      <div className="flex justify-between text-[11px] border-t border-dashed border-[#E8E5DC] pt-1.5 mt-1">
                        <span>Fee Charged:</span>
                        <span className="font-extrabold text-emerald-700 font-mono">$5.00 / mo</span>
                      </div>
                    </div>

                    {/* Simulation checkout credit card fields */}
                    <div className="space-y-3">
                      <div className="space-y-1">
                        <label className="text-[9px] font-bold uppercase text-slate-400 tracking-wider">Cardholder Name *</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. John Doe"
                          value={cardholder}
                          onChange={(e) => setCardholder(e.target.value)}
                          className="w-full bg-white border border-[#E8E5DC] rounded-lg px-2.5 py-2 focus:outline-none focus:border-black text-xs"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <div className="space-y-1">
                          <label className="text-[9px] font-bold uppercase text-slate-400 tracking-wider">Card Expiry</label>
                          <input
                            type="text"
                            placeholder="MM/YY"
                            value={cardExpiry}
                            onChange={(e) => setCardExpiry(e.target.value)}
                            className="w-full bg-white border border-[#E8E5DC] rounded-lg px-2.5 py-2 font-mono text-xs focus:outline-none text-center"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[9px] font-bold uppercase text-slate-400 tracking-wider">CVC</label>
                          <input
                            type="text"
                            placeholder="CVC"
                            value={cardCvc}
                            onChange={(e) => setCardCvc(e.target.value)}
                            className="w-full bg-white border border-[#E8E5DC] rounded-lg px-2.5 py-2 font-mono text-xs focus:outline-none text-center"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="pt-2">
                      <button
                        type="button"
                        disabled={paymentProcessing}
                        onClick={() => {
                          if (!cardholder) {
                            alert('Please specify the authorized Cardholder Name.');
                            return;
                          }
                          setPaymentProcessing(true);
                          setTimeout(async () => {
                            try {
                              await renewAdSubscription(renewingBidId);
                              await loadServerCampaigns();
                              setRenewingBidId(null);
                            } catch (err) {
                              console.error('Renewal checkout failed:', err);
                            } finally {
                              setPaymentProcessing(false);
                            }
                          }, 1500);
                        }}
                        className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold uppercase tracking-wider py-2.5 rounded-xl text-xs transition-colors flex items-center justify-center gap-1.5"
                      >
                        {paymentProcessing ? (
                          <span className="flex items-center gap-1.5">
                            <span className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                            Authorizing card...
                          </span>
                        ) : (
                          <span>Authorize & Renew ($5.00)</span>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })()}

          </div>
        )}

        {/* TAB 7: SUBSCRIPTION */}
        {company && activeTab === 'subscription' && (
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

        {/* TAB: REVIEWER PROFILE */}
        {activeTab === 'reviewer-profile' && (
          <div className="space-y-6 text-left text-xs animate-fadeIn">
            <div>
              <h2 className="text-xl font-extrabold text-[#111111]">Reviewer Account</h2>
              <p className="text-xs text-[#667085] mt-0.5">Manage your vetting status, digital reputation index, and background bio.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              {/* Vetting Standing Card */}
              <div className="md:col-span-1 bg-gradient-to-br from-indigo-900 to-slate-900 text-white rounded-[20px] p-6 flex flex-col justify-between shadow-md">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="bg-indigo-500/20 text-indigo-200 border border-indigo-400/20 text-[9px] font-extrabold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                      Trusted Critic
                    </span>
                    <BadgeCheck className="w-5 h-5 text-indigo-400" />
                  </div>
                  <div>
                    <h3 className="font-extrabold text-lg tracking-tight leading-tight">{currentUser.name}</h3>
                    <p className="text-[10px] text-indigo-200/70 font-mono mt-0.5">{currentUser.email}</p>
                  </div>
                  <div className="bg-white/10 rounded-xl p-3 border border-white/5 space-y-1">
                    <div className="text-[9px] font-bold text-indigo-200 uppercase tracking-wider">Verification Score</div>
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-2xl font-black font-mono">{linkedinConnected && uploadedDocName ? '100' : linkedinConnected || uploadedDocName ? '75' : '50'}</span>
                      <span className="text-[10px] text-indigo-200">/ 100</span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10 text-[10px] text-indigo-200/80 leading-relaxed font-sans">
                  Account Status: <strong className="text-white font-bold">{linkedinConnected && uploadedDocName ? 'Vetted Professional' : 'Self-Verified'}</strong>
                </div>
              </div>

              {/* Quick Stats Grid */}
              <div className="md:col-span-2 grid grid-cols-2 gap-4">
                <div className="border border-[#E8E5DC] bg-[#FCFAF5] p-5 rounded-[16px] space-y-2 flex flex-col justify-between">
                  <div className="flex justify-between items-center text-gray-500">
                    <span className="font-bold uppercase text-[10px] tracking-wider">Reviews Submitted</span>
                    <MessageSquare className="w-4 h-4" />
                  </div>
                  <div className="text-3xl font-extrabold text-black font-mono">
                    {reviews.filter(r => r.reviewer_email === currentUser.email).length}
                  </div>
                  <span className="text-[10px] text-gray-500 leading-tight block">All submissions require business email verification.</span>
                </div>

                <div className="border border-[#E8E5DC] bg-[#FCFAF5] p-5 rounded-[16px] space-y-2 flex flex-col justify-between">
                  <div className="flex justify-between items-center text-gray-500">
                    <span className="font-bold uppercase text-[10px] tracking-wider">Helpful Upvotes</span>
                    <Award className="w-4 h-4" />
                  </div>
                  <div className="text-3xl font-extrabold text-black font-mono">14</div>
                  <span className="text-[10px] text-[#446633] font-semibold flex items-center gap-0.5">
                    ● Top 15% Contributor
                  </span>
                </div>
              </div>

            </div>

            {/* Profile Bio Form */}
            <div className="border border-[#E8E5DC] bg-white rounded-2xl p-6 space-y-4">
              <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-1.5 border-b border-slate-100 pb-2">
                <User className="w-4 h-4 text-indigo-600" />
                <span>Professional Bio & Insights</span>
              </h3>
              
              <div className="space-y-4 font-sans">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Your Public Statement / Bio</label>
                  <textarea
                    rows={3}
                    value={reviewerBio}
                    onChange={(e) => setReviewerBio(e.target.value)}
                    className="w-full bg-white border border-[#E8E5DC] rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-black leading-relaxed"
                    placeholder="Describe your background in human resource management or organizational operations..."
                  />
                  <p className="text-[10px] text-slate-400">Your bio is shown alongside approved reviews to build compliance trust.</p>
                </div>

                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => alert('Profile Bio saved successfully inside simulated storage!')}
                    className="bg-[#151515] hover:bg-black text-white text-[11px] font-bold uppercase tracking-wider px-4 py-2 rounded-xl transition-all"
                  >
                    Save Bio
                  </button>
                </div>
              </div>
            </div>

            {/* Trust Vetting Verification Checklist */}
            <div className="border border-[#E8E5DC] bg-white rounded-2xl p-6 space-y-4">
              <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-1.5 border-b border-[#F1EFE9] pb-2">
                <CheckCircle className="w-4 h-4 text-emerald-600" />
                <span>Earn "Vetted Professional Reviewer" Badge</span>
              </h3>
              <p className="text-xs text-[#667085] leading-relaxed">
                Connect your business profiles and supply industry proof to achieve the gold rating badge. Reviews submitted by vetted professionals bypass administrative manual review hold.
              </p>

              <div className="space-y-3 font-sans pt-1">
                {/* Checkpoint 1: Business Email */}
                <div className="border border-emerald-100 bg-[#EBF7E7]/30 rounded-xl p-4 flex items-center justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center shrink-0">
                      <Check className="w-4 h-4 text-emerald-600" />
                    </div>
                    <div>
                      <strong className="text-xs font-bold text-slate-900 block">Verified Business Corporate Email</strong>
                      <span className="text-[10px] text-gray-500 leading-tight">Registered under business domain ({currentUser.email.split('@')[1] || 'corporate.com'}).</span>
                    </div>
                  </div>
                  <span className="bg-emerald-50 text-emerald-700 text-[9px] font-bold px-2 py-0.5 rounded border border-emerald-200 uppercase">Completed</span>
                </div>

                {/* Checkpoint 2: LinkedIn Profile */}
                <div className={`border rounded-xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 transition-colors ${linkedinConnected ? 'border-emerald-100 bg-[#EBF7E7]/30' : 'border-[#E8E5DC]'}`}>
                  <div className="flex items-start gap-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${linkedinConnected ? 'bg-emerald-50 border border-emerald-100' : 'bg-slate-50 border border-slate-150'}`}>
                      {linkedinConnected ? <Check className="w-4 h-4 text-emerald-600" /> : <Plus className="w-4 h-4 text-slate-400" />}
                    </div>
                    <div>
                      <strong className="text-xs font-bold text-slate-900 block">Link Professional LinkedIn Profile</strong>
                      <span className="text-[10px] text-gray-500 leading-tight">Syncs your job title and active company profile data to certify identity.</span>
                    </div>
                  </div>
                  {linkedinConnected ? (
                    <span className="bg-emerald-50 text-emerald-700 text-[9px] font-bold px-2 py-0.5 rounded border border-emerald-200 uppercase">Linked Successfully</span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setLinkedinConnected(true);
                        alert('Simulated LinkedIn OAuth successful! Connected profile.');
                      }}
                      className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-[10px] uppercase tracking-wider px-3.5 py-1.5 rounded-lg transition-colors cursor-pointer"
                    >
                      Connect LinkedIn
                    </button>
                  )}
                </div>

                {/* Checkpoint 3: Industry ID Proof */}
                <div className={`border rounded-xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 transition-colors ${uploadedDocName ? 'border-emerald-100 bg-[#EBF7E7]/30' : 'border-[#E8E5DC]'}`}>
                  <div className="flex items-start gap-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${uploadedDocName ? 'bg-emerald-50 border border-emerald-100' : 'bg-slate-50 border border-slate-150'}`}>
                      {uploadedDocName ? <Check className="w-4 h-4 text-emerald-600" /> : <Upload className="w-4 h-4 text-slate-400" />}
                    </div>
                    <div>
                      <strong className="text-xs font-bold text-slate-900 block">Submit Official Work Verification Document</strong>
                      <span className="text-[10px] text-gray-500 leading-tight">Upload an HR certificate, professional ID, or work contract proof.</span>
                      {uploadedDocName && (
                        <p className="text-[9px] text-[#446633] mt-1 font-mono">Uploaded file: 📄 {uploadedDocName}</p>
                      )}
                    </div>
                  </div>
                  {uploadedDocName ? (
                    <span className="bg-emerald-50 text-emerald-700 text-[9px] font-bold px-2 py-0.5 rounded border border-emerald-200 uppercase">Documents Approved</span>
                  ) : (
                    <div className="flex items-center gap-2">
                      <label className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-[10px] uppercase tracking-wider px-3.5 py-1.5 rounded-lg transition-colors cursor-pointer border border-slate-200 text-center">
                        Select File
                        <input
                          type="file"
                          className="hidden"
                          onChange={(e) => {
                            if (e.target.files && e.target.files[0]) {
                              const file = e.target.files[0];
                              const allowedMimeTypes = ['application/pdf', 'image/png', 'image/jpeg', 'image/jpg'];
                              if (!allowedMimeTypes.includes(file.type)) {
                                alert('Error: Unsupported format. Please upload PDF, PNG, or JPG documentation.');
                                return;
                              }
                              if (file.size > 2 * 1024 * 1024) {
                                alert('Error: Document size exceeds the 2MB safety limit.');
                                return;
                              }
                              setUploadedDocName(file.name);
                              alert(`Successfully received ${file.name}! Document submitted for platform validation.`);
                            }
                          }}
                        />
                      </label>
                    </div>
                  )}
                </div>

              </div>
            </div>

          </div>
        )}

        {/* TAB: REVIEWER REVIEWS */}
        {activeTab === 'reviewer-reviews' && (
          <div className="space-y-6 text-left text-xs animate-fadeIn">
            <div>
              <h2 className="text-xl font-extrabold text-[#111111]">My Review History</h2>
              <p className="text-xs text-[#667085] mt-0.5">Edit, update, or withdraw the reviews you have registered on HR platforms.</p>
            </div>

            {editSuccess && (
              <div className="bg-[#EBF7E7] border border-[#D4EAD0] text-[#446633] p-4 rounded-xl text-xs font-semibold">
                ✓ Review update successfully saved and pushed to platform lists.
              </div>
            )}

            {/* Editing review form */}
            {editingReviewId && (
              <div className="border border-indigo-200 bg-indigo-50/20 rounded-2xl p-6 space-y-4">
                <div className="flex justify-between items-center border-b border-indigo-100 pb-2.5">
                  <h3 className="font-extrabold text-sm text-indigo-950 flex items-center gap-1.5">
                    <Settings2 className="w-4 h-4 text-indigo-600" />
                    <span>Edit Review on {companies.find(c => c.id === reviews.find(r => r.id === editingReviewId)?.company_id)?.name}</span>
                  </h3>
                  <button 
                    onClick={() => setEditingReviewId(null)}
                    className="text-indigo-400 hover:text-indigo-600 p-1 bg-white border border-indigo-100 rounded-lg"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="space-y-4 font-sans">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Star Rating ({editRating} Stars)</label>
                    <div className="flex gap-1.5">
                      {[1, 2, 3, 4, 5].map(num => (
                        <button
                          key={num}
                          type="button"
                          onClick={() => setEditRating(num)}
                          className={`p-1 text-lg hover:scale-110 transition-transform ${num <= editRating ? 'text-amber-400' : 'text-slate-300'}`}
                        >
                          ★
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Key Strengths (Pros) *</label>
                      <input
                        type="text"
                        value={editPros}
                        onChange={(e) => setEditPros(e.target.value)}
                        className="w-full bg-white border border-[#E8E5DC] rounded-xl px-3 py-2"
                        required
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Areas for Improvement (Cons) *</label>
                      <input
                        type="text"
                        value={editCons}
                        onChange={(e) => setEditCons(e.target.value)}
                        className="w-full bg-white border border-[#E8E5DC] rounded-xl px-3 py-2"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Detailed Feedback Review Comment *</label>
                    <textarea
                      rows={3}
                      value={editComment}
                      onChange={(e) => setEditComment(e.target.value)}
                      className="w-full bg-white border border-[#E8E5DC] rounded-xl px-3 py-2"
                      required
                    />
                  </div>

                  <div className="flex gap-2 justify-end pt-2">
                    <button
                      type="button"
                      onClick={() => setEditingReviewId(null)}
                      className="bg-white border border-slate-200 text-slate-600 px-4 py-2 rounded-xl font-bold uppercase tracking-wider text-[10px] hover:bg-slate-50"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setReviews(prev => prev.map(r => {
                          if (r.id === editingReviewId) {
                            return { ...r, rating: editRating, pros: editPros, cons: editCons, comment: editComment, updated_at: new Date().toISOString() };
                          }
                          return r;
                        }));
                        setEditSuccess(true);
                        setEditingReviewId(null);
                        setTimeout(() => setEditSuccess(false), 5000);
                      }}
                      className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2 rounded-xl font-bold uppercase tracking-wider text-[10px] shadow-sm"
                    >
                      Save Changes
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* List reviewer reviews */}
            <div className="space-y-4">
              {reviews.filter(r => r.reviewer_email === currentUser.email).length > 0 ? (
                <div className="space-y-4 font-sans">
                  {reviews.filter(r => r.reviewer_email === currentUser.email).map(r => {
                    const revCo = companies.find(c => c.id === r.company_id);
                    return (
                      <div key={r.id} className="border border-[#E8E5DC] bg-white rounded-xl p-5 space-y-4">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
                          <div>
                            <h4 className="font-extrabold text-[#111111] text-sm flex items-center gap-2">
                              <span>Review on {revCo?.name || 'HR Platform'}</span>
                              <span className="text-amber-400 text-xs">{'★'.repeat(r.rating)}{'☆'.repeat(5 - r.rating)}</span>
                            </h4>
                            <p className="text-[10px] text-slate-400 mt-0.5">Submitted on {new Date(r.created_at || Date.now()).toLocaleDateString()}</p>
                          </div>

                          <div className="flex items-center gap-2">
                            <span className={`px-2.5 py-1 text-[9px] font-extrabold rounded-full border uppercase ${
                              r.status === 'Approved' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                              r.status === 'Pending' ? 'bg-amber-50 text-amber-700 border-amber-200' :
                              r.status === 'Flagged' ? 'bg-red-50 text-red-700 border-red-200' :
                              'bg-slate-50 text-slate-600 border-slate-200'
                            }`}>
                              ● {r.status}
                            </span>
                          </div>
                        </div>

                        <div className="space-y-2.5 text-xs text-slate-700">
                          <p className="italic font-medium">"{r.comment}"</p>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 bg-slate-50/60 border border-slate-100 p-3 rounded-lg text-[11px]">
                            <div>
                              <strong className="text-emerald-700 font-bold uppercase text-[9px] tracking-wider block mb-0.5">Pros / Key Strengths</strong>
                              <span>{r.pros}</span>
                            </div>
                            <div>
                              <strong className="text-amber-800 font-bold uppercase text-[9px] tracking-wider block mb-0.5">Cons / Weaknesses</strong>
                              <span>{r.cons}</span>
                            </div>
                          </div>
                        </div>

                        <div className="flex gap-2 justify-end pt-1">
                          <button
                            onClick={() => {
                              setEditingReviewId(r.id);
                              setEditRating(r.rating);
                              setEditPros(r.pros);
                              setEditCons(r.cons);
                              setEditComment(r.comment);
                            }}
                            className="bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider cursor-pointer"
                          >
                            Edit Review
                          </button>
                          <button
                            onClick={() => {
                              if (window.confirm('Are you sure you want to withdraw this review? This action is permanent.')) {
                                setReviews(prev => prev.filter(item => item.id !== r.id));
                                alert('Review successfully withdrawn.');
                              }
                            }}
                            className="bg-white border border-red-200 text-red-600 px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider hover:bg-red-50 cursor-pointer"
                          >
                            Withdraw
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="border border-dashed border-[#E8E5DC] rounded-xl p-12 text-center text-slate-400 bg-[#FCFAF5] space-y-3">
                  <MessageSquare className="w-10 h-10 mx-auto opacity-30 text-[#667085]" />
                  <p className="text-xs leading-relaxed max-w-sm mx-auto">You have not submitted any customer reviews yet. Navigate to any verified provider profile to register a detailed check review!</p>
                  <button 
                    onClick={() => setView('categories')}
                    className="bg-[#151515] hover:bg-black text-white px-4 py-2 rounded-xl text-[10px] uppercase font-bold tracking-wider cursor-pointer"
                  >
                    Browse Directory
                  </button>
                </div>
              )}
            </div>

          </div>
        )}

        {/* TAB: CLAIM PROFILE */}
        {activeTab === 'claim-profile' && (
          <div className="space-y-6 text-left text-xs animate-fadeIn">
            <div>
              <h2 className="text-xl font-extrabold text-[#111111]">Claim a Vendor Profile</h2>
              <p className="text-xs text-[#667085] mt-0.5">Submit verification credentials to claim ownership of an existing HR platform directory page.</p>
            </div>

            {claimSubmittedState && (
              <div className="bg-[#EBF7E7] border border-[#D4EAD0] text-[#446633] p-4 rounded-xl text-xs font-semibold space-y-1">
                <p className="font-bold">✓ Claim request successfully compiled and logged!</p>
                <p className="font-normal text-[11px] leading-relaxed">Our trust & safety team will verify your corporate business domain name and email address. You will receive an alert dashboard update once approved.</p>
              </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              
              {/* Claim Request form */}
              <form 
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!claimCompanyId) {
                    alert('Please select the company you wish to claim.');
                    return;
                  }
                  if (!claimReason) {
                    alert('Please describe your role or proof of affiliation.');
                    return;
                  }
                  
                  submitClaim({
                    company_id: claimCompanyId,
                    requester_name: currentUser.name,
                    requester_email: claimBusinessEmail,
                    requester_phone: claimPhone,
                    message: claimReason,
                    business_domain: claimBusinessEmail.split('@')[1] || 'domain.com'
                  });

                  setClaimSubmittedState(true);
                  // Reset form
                  setClaimCompanyId('');
                  setClaimReason('');
                  setClaimPhone('');
                  setClaimDocName(null);
                  setTimeout(() => setClaimSubmittedState(false), 8000);
                }}
                className="lg:col-span-2 border border-[#E8E5DC] bg-white rounded-2xl p-6 space-y-4 font-sans"
              >
                <h3 className="text-sm font-extrabold text-slate-900 border-b border-[#F1EFE9] pb-2">
                  Submit Claim Verification Form
                </h3>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Select Directory Listing to Claim *</label>
                  <select
                    value={claimCompanyId}
                    onChange={(e) => setClaimCompanyId(e.target.value)}
                    className="w-full bg-white border border-[#E8E5DC] rounded-xl px-3 py-2.5 text-xs focus:outline-none focus:border-black"
                    required
                  >
                    <option value="">-- Choose an unclaimed HR provider --</option>
                    {companies
                      .filter(c => !c.owner_user_id)
                      .map(c => (
                        <option key={c.id} value={c.id}>{c.name} ({c.city}, {c.country})</option>
                      ))}
                  </select>
                  <p className="text-[9px] text-slate-400">Can't find your company? Submit a completely new listing from the sidebar favorites tab.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Business Email Address *</label>
                    <input
                      type="email"
                      value={claimBusinessEmail}
                      onChange={(e) => setClaimBusinessEmail(e.target.value)}
                      className="w-full bg-white border border-[#E8E5DC] rounded-xl px-3 py-2.5"
                      placeholder="e.g. name@company.com"
                      required
                    />
                    <p className="text-[9px] text-slate-400">Domain must match the website domain of the requested company profile.</p>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Contact Telephone *</label>
                    <input
                      type="tel"
                      value={claimPhone}
                      onChange={(e) => setClaimPhone(e.target.value)}
                      className="w-full bg-white border border-[#E8E5DC] rounded-xl px-3 py-2.5"
                      placeholder="e.g. +1 555-0199"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Affiliation Proof & Message *</label>
                  <textarea
                    rows={4}
                    value={claimReason}
                    onChange={(e) => setClaimReason(e.target.value)}
                    className="w-full bg-white border border-[#E8E5DC] rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-black leading-relaxed"
                    placeholder="Provide details of your professional role, marketing department responsibility, or corporate email credentials..."
                    required
                  />
                </div>

                {/* File attachment area */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Upload Affiliation Documents (Optional)</label>
                  <div className={`border-2 border-dashed rounded-xl p-5 text-center transition-colors ${claimDocName ? 'border-emerald-300 bg-emerald-50/20' : 'border-[#E8E5DC] bg-slate-50/50 hover:bg-slate-50'}`}>
                    <Upload className="w-8 h-8 mx-auto text-slate-400 mb-2" />
                    {claimDocName ? (
                      <div>
                        <p className="text-xs font-bold text-emerald-800">📄 File attached successfully!</p>
                        <p className="text-[10px] text-emerald-600 font-mono mt-0.5">{claimDocName}</p>
                        <button type="button" onClick={() => setClaimDocName(null)} className="text-[9px] text-red-600 underline font-sans mt-1">Remove file</button>
                      </div>
                    ) : (
                      <div className="space-y-1">
                        <p className="text-xs text-slate-700">Drag & drop your corporate verification document here, or <label className="text-indigo-600 hover:underline font-bold cursor-pointer">browse files<input type="file" className="hidden" onChange={(e) => {
                          if (e.target.files && e.target.files[0]) {
                            const file = e.target.files[0];
                            const allowedMimeTypes = ['application/pdf', 'image/png', 'image/jpeg', 'image/jpg'];
                            if (!allowedMimeTypes.includes(file.type)) {
                              alert('Error: Unsupported format. Only PDF, PNG, or JPG are allowed.');
                              return;
                            }
                            if (file.size > 2 * 1024 * 1024) {
                              alert('Error: File size exceeds the 2MB safety limit.');
                              return;
                            }
                            setClaimDocName(file.name);
                          }
                        }} /></label></p>
                        <p className="text-[9px] text-slate-400">Supports PDF, PNG, JPG representing utility bill, corporate register, or domain ownership proof (Max 2MB).</p>
                      </div>
                    )}
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold uppercase tracking-wider text-xs py-3 rounded-xl shadow cursor-pointer transition-colors"
                >
                  Submit Official Claim request
                </button>
              </form>

              {/* Status information panel */}
              <div className="space-y-6">
                
                <div className="border border-[#E8E5DC] bg-[#FCFAF5] p-5 rounded-[20px] space-y-3">
                  <h4 className="font-extrabold text-sm text-[#111111] flex items-center gap-1.5">
                    <ShieldAlert className="w-4 h-4 text-indigo-600" />
                    <span>Platform Trust Mandates</span>
                  </h4>
                  <ul className="space-y-2 text-[11px] text-slate-600 leading-relaxed list-disc list-inside font-sans">
                    <li>Email matching target website domains are prioritized instantly.</li>
                    <li>Claim audits take 24-48 business hours to verify.</li>
                    <li>Upon approval, you obtain the "Company User" role for this vendor listing.</li>
                    <li>Unclaimed pages remain publicly available with free index listings.</li>
                  </ul>
                </div>

                {/* Submitted Claims List */}
                <div className="border border-[#E8E5DC] bg-white p-5 rounded-[20px] space-y-3">
                  <h4 className="font-extrabold text-sm text-slate-900">
                    My Active Claim Logs
                  </h4>
                  {claims.filter(cl => cl.requester_email === currentUser.email).length > 0 ? (
                    <div className="space-y-3">
                      {claims.filter(cl => cl.requester_email === currentUser.email).map(cl => {
                        const targetCo = companies.find(c => c.id === cl.company_id);
                        return (
                          <div key={cl.id} className="border border-[#F1EFE9] rounded-xl p-3 bg-slate-50/50 space-y-1 font-sans text-[11px]">
                            <div className="flex justify-between items-center">
                              <strong className="text-slate-900 block font-bold">{targetCo?.name || 'HR Vendor'}</strong>
                              <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded uppercase ${
                                cl.status === 'Approved' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' :
                                cl.status === 'Rejected' ? 'bg-red-50 text-red-700 border border-red-200' :
                                'bg-amber-50 text-amber-700 border border-amber-200'
                              }`}>{cl.status}</span>
                            </div>
                            <div className="text-slate-500 font-mono text-[9px]">Requested: {new Date(cl.created_at).toLocaleDateString()}</div>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <p className="text-[10px] text-slate-400 font-medium">No active claim request logs found under email {currentUser.email}. Select a company above to log your validation claim.</p>
                  )}
                </div>

              </div>

            </div>

          </div>
        )}

      </div>

      {/* Dynamic Badge Generator Modal Overlay */}
      {selectedBadgeForGen && (
        <BadgeGeneratorModal 
          badge={selectedBadgeForGen}
          companyName={company?.name || "Your Company"}
          verificationCode={`VER-${company?.id?.toUpperCase()}-${selectedBadgeForGen.slug.substring(0, 5).toUpperCase()}`}
          onClose={() => setSelectedBadgeForGen(null)}
          isPaid={isPaid}
          onUpgradePrompt={() => {
            setUpgradeModalReason("Trust badge downloads and dynamic website HTML widget integration require an active subscription upgrade.");
            setShowPremiumUpgradeModal(true);
          }}
        />
      )}

      {/* Premium Upgrade Modal Overlay */}
      {showPremiumUpgradeModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl max-w-md w-full border border-slate-200 shadow-2xl p-6 text-left animate-fadeIn">
            <div className="flex justify-between items-start mb-4">
              <div className="bg-indigo-50 p-2.5 rounded-2xl text-indigo-700">
                <Award className="w-6 h-6" />
              </div>
              <button 
                onClick={() => setShowPremiumUpgradeModal(false)}
                className="text-slate-400 hover:text-slate-600 p-1 hover:bg-slate-100 rounded-full cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <h3 className="text-xl font-extrabold text-slate-900 leading-tight">
              Upgrade to Premium Vendor
            </h3>
            <p className="text-xs text-slate-500 mt-2 font-sans leading-relaxed">
              {upgradeModalReason || "Unlock advanced directory features, client RFPs, verified domain badges, and live trust widgets."}
            </p>

            {/* Value Proposition */}
            <div className="mt-5 space-y-3 font-sans text-xs font-medium">
              <div className="flex items-start gap-2.5">
                <div className="text-emerald-600 font-bold text-sm">✓</div>
                <div>
                  <strong className="text-slate-800 block font-bold">Unlimited Trust Badges</strong>
                  <span className="text-slate-500 text-[11px]">Generate and display unlimited active trust credentials simultaneously.</span>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="text-emerald-600 font-bold text-sm">✓</div>
                <div>
                  <strong className="text-slate-800 block font-bold">Live HTML Verification Widgets</strong>
                  <span className="text-slate-500 text-[11px]">Embed live-updating trust marks with DNS-verified landing backlinks.</span>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="text-emerald-600 font-bold text-sm">✓</div>
                <div>
                  <strong className="text-slate-800 block font-bold">Website Domain Verification</strong>
                  <span className="text-slate-500 text-[11px]">Obtain the prestigious "Verified HR Website" shield check.</span>
                </div>
              </div>
            </div>

            {/* Action buttons */}
            <div className="mt-6 space-y-2">
              <button
                onClick={() => {
                  if (company) {
                    upgradeSubscription(company.id, 'Premium');
                    setShowPremiumUpgradeModal(false);
                    alert("Listing upgraded successfully! Your premium features are now fully unlocked.");
                  }
                }}
                className="w-full bg-[#151515] hover:bg-black text-white text-xs font-bold uppercase tracking-wider py-3.5 rounded-xl transition-all shadow-sm font-sans cursor-pointer flex items-center justify-center gap-1"
              >
                <span>Upgrade Listing ($200 / Month)</span>
              </button>
              <button
                onClick={() => setShowPremiumUpgradeModal(false)}
                className="w-full bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-bold uppercase tracking-wider py-3 rounded-xl transition-all font-sans cursor-pointer"
              >
                Maybe Later
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

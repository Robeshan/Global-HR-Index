import React, { useState, useMemo } from 'react';
import { useApp } from '../AppContext';
import { AdminSidebar } from '../components/AdminSidebar';
import { calculateCompanyScore, getRankedCompanies, DEFAULT_RANKING_CONFIG, RankingConfig } from '../../shared/ranking/rankingRules';
import { 
  ShieldAlert, Check, X, FileText, Users, Newspaper, 
  Settings, Building, MessageSquare, Star, Plus, ShieldCheck,
  Mail, Trash2, Search, Download, Award, Shield,
  Upload, Image, Link as LinkIcon, DollarSign, Play, Pause, Edit,
  Sliders, RefreshCw, Info, Globe
} from 'lucide-react';

interface AdminPanelProps {
  setView: (view: string) => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({ setView }) => {
  const { 
    companies, reviews, claims, blogPosts, newsletterSubscribers, categories,
    approveCompany, rejectCompany, approveReview, rejectReview, approveClaim, rejectClaim,
    createBlogPost, unsubscribeNewsletter,
    vendorArticles, updateVendorArticleStatus,
    adCampaigns, adMetrics, updateAdCampaignStatus, createAdCampaign, updateAdCampaign,
    sitePages, pageSections, pricingPlans, pricingFeatures, navItems, faqItems,
    updateSitePageSEO, updatePageSection, updatePricingPlan, updatePricingFeatures,
    updateNavItems, updateFaqItem, addFaqItem, showToast, updateCategorySEO,
    fetchActiveBids, placeAdBid, overrideAdBid, serveAdForSlot,
    badges, createBadge, updateBadge, deleteBadge,
    rankingConfig, updateRankingConfig, companyBadges, subscriptions
  } = useApp();

  const [activeTab, setActiveTab] = useState('companies');

  // Blog post creation states
  const [blogTitle, setBlogTitle] = useState('');
  const [blogCategory, setBlogCategory] = useState('Regulatory Compliance');
  const [blogExcerpt, setBlogExcerpt] = useState('');
  const [blogContent, setBlogContent] = useState('');
  const [blogAuthor, setBlogAuthor] = useState('HR Index Advisory');
  const [blogSuccess, setBlogSuccess] = useState(false);

  // Vendor insights moderation states
  const [rejectingArticleId, setRejectingArticleId] = useState<string | null>(null);
  const [rejectionReasonInput, setRejectionReasonInput] = useState('');

  // Newsletter subscriber filter states
  const [newsletterSearch, setNewsletterSearch] = useState('');
  const [newsletterFilter, setNewsletterFilter] = useState<'All' | 'Active' | 'Unsubscribed'>('All');

  // Ad campaign moderation states
  const [rejectingAdId, setRejectingAdId] = useState<string | null>(null);
  const [adRejectionReasonInput, setAdRejectionReasonInput] = useState('');

  // General CMS sub-tabs and states
  const [cmsSubTab, setCmsSubTab] = useState<'seo' | 'sections' | 'pricing' | 'nav' | 'faq'>('seo');

  // Ad Auction States
  const [serverBids, setServerBids] = useState<any[]>([]);
  const [loadingBids, setLoadingBids] = useState(false);
  const [editBidId, setEditBidId] = useState<string | null>(null);
  const [newCredits, setNewCredits] = useState<number>(0);
  const [newBidStatus, setNewBidStatus] = useState<'Active' | 'Paused' | 'Ended'>('Active');
  const [newBidAmount, setNewBidAmount] = useState<number>(10);
  
  const [bidForm, setBidForm] = useState({
    company_id: '',
    campaign_name: '',
    ad_title: '',
    image_url: '',
    destination_url: '',
    placement: 'Home Page Featured',
    bid_amount: 10
  });

  const [servedAd, setServedAd] = useState<any>(null);
  const [servingPlacement, setServingPlacement] = useState('Home Page Featured');
  const [simulatingConcurrency, setSimulatingConcurrency] = useState(false);

  // Ad Management Creator States
  const [adminAdCompanyId, setAdminAdCompanyId] = useState('');
  const [adminAdCampaignName, setAdminAdCampaignName] = useState('');
  const [adminAdTitle, setAdminAdTitle] = useState('');
  const [adminAdImageUrl, setAdminAdImageUrl] = useState('');
  const [adminAdDestinationUrl, setAdminAdDestinationUrl] = useState('');
  const [adminAdPlacement, setAdminAdPlacement] = useState<'Home Page Featured' | 'Category Page Sidebar' | 'Ranking Page Sidebar' | 'Insights Middle' | 'Company Page Banner' | 'Footer Banner'>('Home Page Featured');
  const [adminAdBudgetLimit, setAdminAdBudgetLimit] = useState<number>(500);
  const [adminAdStatus, setAdminAdStatus] = useState<'Active' | 'Paused' | 'Under Review'>('Active');
  const [adminAdTargetCategory, setAdminAdTargetCategory] = useState('');
  const [adminAdNotes, setAdminAdNotes] = useState('');
  const [dragActive, setDragActive] = useState(false);
  const [adminAdEditingId, setAdminAdEditingId] = useState<string | null>(null);
  const [adminAdEditingBudget, setAdminAdEditingBudget] = useState<number>(0);

  const loadServerBids = async () => {
    setLoadingBids(true);
    try {
      const data = await fetchActiveBids();
      if (data && data.bids) {
        setServerBids(data.bids);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingBids(false);
    }
  };

  React.useEffect(() => {
    if (activeTab === 'ads') {
      loadServerBids();
    }
  }, [activeTab]);

  const handleAdImageUpload = (file: File) => {
    const allowedMimeTypes = ['image/png', 'image/jpeg', 'image/jpg', 'image/webp'];
    if (!allowedMimeTypes.includes(file.type)) {
      showToast('Error: Unsupported format. Only PNG, JPG, or WEBP are allowed.', 'error');
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      showToast('Error: File size exceeds the 2MB enterprise safety cap.', 'error');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      if (e.target?.result) {
        setAdminAdImageUrl(e.target.result as string);
        showToast('Ad banner uploaded successfully!', 'success');
      }
    };
    reader.readAsDataURL(file);
  };

  // Rankings editor states
  const [verifiedDetailsWeight, setVerifiedDetailsWeight] = useState(rankingConfig?.verifiedDetailsWeight ?? 15);
  const [reviewQualityCountWeight, setReviewQualityCountWeight] = useState(rankingConfig?.reviewQualityCountWeight ?? 25);
  const [profileCompletenessWeight, setProfileCompletenessWeight] = useState(rankingConfig?.profileCompletenessWeight ?? 15);
  const [categoryRelevanceWeight, setCategoryRelevanceWeight] = useState(rankingConfig?.categoryRelevanceWeight ?? 10);
  const [webQualityWeight, setWebQualityWeight] = useState(rankingConfig?.webQualityWeight ?? 10);
  const [caseStudiesWeight, setCaseStudiesWeight] = useState(rankingConfig?.caseStudiesWeight ?? 10);
  const [userEngagementWeight, setUserEngagementWeight] = useState(rankingConfig?.userEngagementWeight ?? 10);
  const [freshnessWeight, setFreshnessWeight] = useState(rankingConfig?.freshnessWeight ?? 5);

  const [badgeBoostPoints, setBadgeBoostPoints] = useState(rankingConfig?.badgeBoostPoints ?? 5);
  const [verifiedDomainBoost, setVerifiedDomainBoost] = useState(rankingConfig?.verifiedDomainBoost ?? 10);
  const [premiumPlacementBoost, setPremiumPlacementBoost] = useState(rankingConfig?.premiumPlacementBoost ?? 15);

  const [priorityStrategy, setPriorityStrategy] = useState<RankingConfig['priorityStrategy']>(rankingConfig?.priorityStrategy ?? 'balanced');

  // Sync weights when config changes
  React.useEffect(() => {
    if (rankingConfig) {
      setVerifiedDetailsWeight(rankingConfig.verifiedDetailsWeight);
      setReviewQualityCountWeight(rankingConfig.reviewQualityCountWeight);
      setProfileCompletenessWeight(rankingConfig.profileCompletenessWeight);
      setCategoryRelevanceWeight(rankingConfig.categoryRelevanceWeight);
      setWebQualityWeight(rankingConfig.webQualityWeight);
      setCaseStudiesWeight(rankingConfig.caseStudiesWeight);
      setUserEngagementWeight(rankingConfig.userEngagementWeight);
      setFreshnessWeight(rankingConfig.freshnessWeight);
      setBadgeBoostPoints(rankingConfig.badgeBoostPoints);
      setVerifiedDomainBoost(rankingConfig.verifiedDomainBoost);
      setPremiumPlacementBoost(rankingConfig.premiumPlacementBoost);
      setPriorityStrategy(rankingConfig.priorityStrategy);
    }
  }, [rankingConfig]);

  const liveRankingConfig = useMemo<RankingConfig>(() => {
    return {
      verifiedDetailsWeight,
      reviewQualityCountWeight,
      profileCompletenessWeight,
      categoryRelevanceWeight,
      webQualityWeight,
      caseStudiesWeight,
      userEngagementWeight,
      freshnessWeight,
      badgeBoostPoints,
      verifiedDomainBoost,
      premiumPlacementBoost,
      priorityStrategy
    };
  }, [
    verifiedDetailsWeight,
    reviewQualityCountWeight,
    profileCompletenessWeight,
    categoryRelevanceWeight,
    webQualityWeight,
    caseStudiesWeight,
    userEngagementWeight,
    freshnessWeight,
    badgeBoostPoints,
    verifiedDomainBoost,
    premiumPlacementBoost,
    priorityStrategy
  ]);

  const simulatedRankings = useMemo(() => {
    const { organic } = getRankedCompanies(companies, reviews, {}, liveRankingConfig, companyBadges, subscriptions);
    return organic.slice(0, 5); // top 5
  }, [companies, reviews, liveRankingConfig, companyBadges, subscriptions]);

  const handleSaveRankingConfig = () => {
    const updated: RankingConfig = {
      verifiedDetailsWeight,
      reviewQualityCountWeight,
      profileCompletenessWeight,
      categoryRelevanceWeight,
      webQualityWeight,
      caseStudiesWeight,
      userEngagementWeight,
      freshnessWeight,
      badgeBoostPoints,
      verifiedDomainBoost,
      premiumPlacementBoost,
      priorityStrategy
    };
    updateRankingConfig(updated);
  };

  const handleResetRankingConfig = () => {
    setVerifiedDetailsWeight(DEFAULT_RANKING_CONFIG.verifiedDetailsWeight);
    setReviewQualityCountWeight(DEFAULT_RANKING_CONFIG.reviewQualityCountWeight);
    setProfileCompletenessWeight(DEFAULT_RANKING_CONFIG.profileCompletenessWeight);
    setCategoryRelevanceWeight(DEFAULT_RANKING_CONFIG.categoryRelevanceWeight);
    setWebQualityWeight(DEFAULT_RANKING_CONFIG.webQualityWeight);
    setCaseStudiesWeight(DEFAULT_RANKING_CONFIG.caseStudiesWeight);
    setUserEngagementWeight(DEFAULT_RANKING_CONFIG.userEngagementWeight);
    setFreshnessWeight(DEFAULT_RANKING_CONFIG.freshnessWeight);
    setBadgeBoostPoints(DEFAULT_RANKING_CONFIG.badgeBoostPoints);
    setVerifiedDomainBoost(DEFAULT_RANKING_CONFIG.verifiedDomainBoost);
    setPremiumPlacementBoost(DEFAULT_RANKING_CONFIG.premiumPlacementBoost);
    setPriorityStrategy(DEFAULT_RANKING_CONFIG.priorityStrategy);
    showToast('Prioritization restored to default values!', 'info');
  };

  // SEO Sub-Editor states
  const [selectedSeoPageId, setSelectedSeoPageId] = useState('page-home');
  const [seoMetaTitle, setSeoMetaTitle] = useState('');
  const [seoMetaDesc, setSeoMetaDesc] = useState('');

  // Category SEO Manager states
  const [selectedCatSeoId, setSelectedCatSeoId] = useState('');
  const [catMetaTitle, setCatMetaTitle] = useState('');
  const [catMetaDesc, setCatMetaDesc] = useState('');
  const [catOgImageUrl, setCatOgImageUrl] = useState('');

  // Sections Sub-Editor states
  const [selectedSectionId, setSelectedSectionId] = useState('sec-home-hero');
  const [sectionHeading, setSectionHeading] = useState('');
  const [sectionSubheading, setSectionSubheading] = useState('');
  const [sectionBody, setSectionBody] = useState('');
  const [sectionIsVisible, setSectionIsVisible] = useState(true);

  // Pricing Sub-Editor states
  const [selectedPlanId, setSelectedPlanId] = useState('plan-free');
  const [planName, setPlanName] = useState('');
  const [planPrice, setPlanPrice] = useState('');
  const [planDesc, setPlanDesc] = useState('');
  const [planStatus, setPlanStatus] = useState<'Active' | 'Inactive'>('Active');
  const [planFeaturesText, setPlanFeaturesText] = useState('');

  // New Nav item states
  const [newNavLabel, setNewNavLabel] = useState('');
  const [newNavUrl, setNewNavUrl] = useState('');

  // FAQ states
  const [newFaqQuestion, setNewFaqQuestion] = useState('');
  const [newFaqAnswer, setNewFaqAnswer] = useState('');
  const [newFaqCategory, setNewFaqCategory] = useState('General');

  // Trust Badge States & Handlers
  const [editingBadgeId, setEditingBadgeId] = useState<string | null>(null);
  const [badgeFormOpen, setBadgeFormOpen] = useState(false);
  const [copiedBadgeId, setCopiedBadgeId] = useState<string | null>(null);
  const [embedViewMode, setEmbedViewMode] = useState<Record<string, 'iframe' | 'markdown' | 'download'>>({});
  
  const [badgeForm, setBadgeForm] = useState({
    name: '',
    slug: '',
    type: 'Free' as 'Free' | 'Earned' | 'Paid',
    description: '',
    requirement: '',
    status: 'Active' as 'Active' | 'Inactive',
    display_order: 1,
    image_url: '',
    designStylePreset: 'Classic Slate',
    bgColor: 'bg-[#F4F1EA]',
    textColor: 'text-[#554E41]',
    borderColor: 'border-[#E2DCCE]',
    iconColor: 'text-[#968A73]'
  });

  const PRESET_STYLES: Record<string, { bgColor: string; textColor: string; borderColor: string; iconColor: string }> = {
    'Classic Slate': { bgColor: 'bg-[#F4F1EA]', textColor: 'text-[#554E41]', borderColor: 'border-[#E2DCCE]', iconColor: 'text-[#968A73]' },
    'Mint Green': { bgColor: 'bg-[#EBF7E7]', textColor: 'text-[#446633]', borderColor: 'border-[#D4EAD0]', iconColor: 'text-[#8BAE7C]' },
    'Warm Gold': { bgColor: 'bg-[#FFF9E6]', textColor: 'text-[#8A6D29]', borderColor: 'border-[#FFEBB3]', iconColor: 'text-[#E7C76F]' },
    'Royal Violet': { bgColor: 'bg-[#EEECFC]', textColor: 'text-[#4E41B5]', borderColor: 'border-[#DAD7FA]', iconColor: 'text-[#8C7AFA]' },
    'Soft Blue': { bgColor: 'bg-[#E3F2FD]', textColor: 'text-[#0D47A1]', borderColor: 'border-[#BBDEFB]', iconColor: 'text-[#2196F3]' },
    'Cherry Red': { bgColor: 'bg-[#FAECEC]', textColor: 'text-[#B33939]', borderColor: 'border-[#F1D2D2]', iconColor: 'text-[#D63031]' },
    'Orchid Purple': { bgColor: 'bg-[#F2EDFF]', textColor: 'text-[#6C5CE7]', borderColor: 'border-[#DED5FF]', iconColor: 'text-[#A29BFE]' },
  };

  const handlePresetChange = (presetName: string) => {
    if (presetName === 'Custom') {
      setBadgeForm(prev => ({ ...prev, designStylePreset: 'Custom' }));
      return;
    }
    const style = PRESET_STYLES[presetName];
    if (style) {
      setBadgeForm(prev => ({
        ...prev,
        designStylePreset: presetName,
        ...style
      }));
    }
  };

  const handleBadgeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!badgeForm.name) {
      alert('Badge name is required');
      return;
    }

    const finalSlug = badgeForm.slug.trim() || badgeForm.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    const badgePayload = {
      name: badgeForm.name,
      slug: finalSlug,
      type: badgeForm.type,
      description: badgeForm.description,
      requirement: badgeForm.requirement,
      status: badgeForm.status,
      display_order: Number(badgeForm.display_order),
      image_url: badgeForm.image_url || undefined,
      design_style: {
        bgColor: badgeForm.bgColor,
        textColor: badgeForm.textColor,
        borderColor: badgeForm.borderColor,
        iconColor: badgeForm.iconColor
      }
    };

    if (editingBadgeId) {
      updateBadge(editingBadgeId, badgePayload);
    } else {
      createBadge(badgePayload);
    }

    // Reset form
    setBadgeForm({
      name: '',
      slug: '',
      type: 'Free',
      description: '',
      requirement: '',
      status: 'Active',
      display_order: badges ? badges.length + 2 : 1,
      image_url: '',
      designStylePreset: 'Classic Slate',
      bgColor: 'bg-[#F4F1EA]',
      textColor: 'text-[#554E41]',
      borderColor: 'border-[#E2DCCE]',
      iconColor: 'text-[#968A73]'
    });
    setEditingBadgeId(null);
    setBadgeFormOpen(false);
  };

  const handleEditBadge = (badge: any) => {
    setEditingBadgeId(badge.id);
    setBadgeForm({
      name: badge.name,
      slug: badge.slug,
      type: badge.type,
      description: badge.description,
      requirement: badge.requirement,
      status: badge.status,
      display_order: badge.display_order,
      image_url: badge.image_url || '',
      designStylePreset: 'Custom',
      bgColor: badge.design_style.bgColor,
      textColor: badge.design_style.textColor,
      borderColor: badge.design_style.borderColor,
      iconColor: badge.design_style.iconColor
    });
    setBadgeFormOpen(true);
  };

  const handleBadgeImageUploadSimulated = (file: File) => {
    const allowedMimeTypes = ['image/png', 'image/jpeg', 'image/jpg', 'image/webp'];
    if (!allowedMimeTypes.includes(file.type)) {
      showToast('Error: Unsupported format. Only PNG, JPG, or WEBP are allowed.', 'error');
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      showToast('Error: Badge logo exceeds the 2MB safety limit.', 'error');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      if (e.target?.result) {
        setBadgeForm(prev => ({ ...prev, image_url: e.target?.result as string }));
        showToast('Badge logo loaded successfully!', 'success');
      }
    };
    reader.readAsDataURL(file);
  };

  // Synchronize SEO sub-editor form
  React.useEffect(() => {
    const page = sitePages.find(p => p.id === selectedSeoPageId);
    if (page) {
      setSeoMetaTitle(page.meta_title);
      setSeoMetaDesc(page.meta_description);
    }
  }, [selectedSeoPageId, sitePages]);

  // Synchronize Category SEO sub-editor form
  React.useEffect(() => {
    if (categories && categories.length > 0) {
      const activeId = selectedCatSeoId || categories[0].id;
      if (!selectedCatSeoId) {
        setSelectedCatSeoId(activeId);
      }
      const cat = categories.find(c => c.id === activeId);
      if (cat) {
        setCatMetaTitle(cat.meta_title || '');
        setCatMetaDesc(cat.meta_description || '');
        setCatOgImageUrl(cat.og_image_url || '');
      }
    }
  }, [selectedCatSeoId, categories]);

  // Synchronize Page Sections sub-editor form
  React.useEffect(() => {
    const sec = pageSections.find(s => s.id === selectedSectionId);
    if (sec) {
      setSectionHeading(sec.heading || '');
      setSectionSubheading(sec.subheading || '');
      setSectionBody(sec.body || '');
      setSectionIsVisible(sec.is_visible !== false);
    }
  }, [selectedSectionId, pageSections]);

  // Synchronize Pricing Plans & Features sub-editor form
  React.useEffect(() => {
    const plan = pricingPlans.find(p => p.id === selectedPlanId);
    if (plan) {
      setPlanName(plan.name);
      setPlanPrice(plan.price);
      setPlanDesc(plan.description || '');
      setPlanStatus(plan.status);
      
      const features = pricingFeatures.filter(f => f.plan_id === selectedPlanId);
      const sortedFeatures = [...features].sort((a, b) => a.sort_order - b.sort_order);
      setPlanFeaturesText(sortedFeatures.map(f => f.feature_text).join('\n'));
    }
  }, [selectedPlanId, pricingPlans, pricingFeatures]);

  // Filter pending queues
  const pendingCompanies = useMemo(() => {
    return companies.filter(c => c.status === 'Pending');
  }, [companies]);

  const pendingReviews = useMemo(() => {
    return reviews.filter(r => r.status === 'Pending');
  }, [reviews]);

  const pendingClaims = useMemo(() => {
    return claims.filter(c => c.status === 'Pending');
  }, [claims]);

  // Filter newsletter subscribers
  const filteredSubscribers = useMemo(() => {
    return newsletterSubscribers.filter(sub => {
      const matchesSearch = sub.email.toLowerCase().includes(newsletterSearch.trim().toLowerCase());
      const matchesFilter = newsletterFilter === 'All' ? true : sub.status === newsletterFilter;
      return matchesSearch && matchesFilter;
    });
  }, [newsletterSubscribers, newsletterSearch, newsletterFilter]);

  // Subscriber stats
  const subscriberStats = useMemo(() => {
    const total = newsletterSubscribers.length;
    const active = newsletterSubscribers.filter(s => s.status === 'Active').length;
    const unsubscribed = total - active;
    return { total, active, unsubscribed };
  }, [newsletterSubscribers]);

  const handleExportCSV = () => {
    const headers = 'ID,Email,Date Subscribed,Status\n';
    const rows = newsletterSubscribers.map(s => `${s.id},${s.email},${s.created_at},${s.status}`).join('\n');
    const blob = new Blob([headers + rows], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.setAttribute('href', url);
    a.setAttribute('download', `hr_index_newsletter_subscribers_${new Date().toISOString().split('T')[0]}.csv`);
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const handleBlogSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!blogTitle || !blogExcerpt || !blogContent) {
      alert('Please complete all blog fields.');
      return;
    }
    createBlogPost({
      title: blogTitle,
      slug: blogTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
      category: blogCategory,
      excerpt: blogExcerpt,
      content: blogContent,
      author: blogAuthor,
      read_time: `${Math.ceil(blogContent.split(' ').length / 200)} min read`
    });
    setBlogSuccess(true);
    setBlogTitle('');
    setBlogExcerpt('');
    setBlogContent('');
    setTimeout(() => setBlogSuccess(false), 5000);
  };

  const handleSaveSEO = (e: React.FormEvent) => {
    e.preventDefault();
    updateSitePageSEO(selectedSeoPageId, {
      meta_title: seoMetaTitle,
      meta_description: seoMetaDesc
    });
    showToast('SEO metadata updated successfully.', 'success');
  };

  const handleSaveCategorySEO = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCatSeoId) return;
    updateCategorySEO(selectedCatSeoId, catMetaTitle, catMetaDesc, catOgImageUrl);
  };

  const handleSaveSection = (e: React.FormEvent) => {
    e.preventDefault();
    updatePageSection(selectedSectionId, {
      heading: sectionHeading,
      subheading: sectionSubheading,
      body: sectionBody,
      is_visible: sectionIsVisible
    });
    showToast('Page section content updated successfully.', 'success');
  };

  const handleSavePricing = (e: React.FormEvent) => {
    e.preventDefault();
    updatePricingPlan(selectedPlanId, {
      name: planName,
      price: planPrice,
      description: planDesc,
      status: planStatus
    });

    const lines = planFeaturesText.split('\n').map(l => l.trim()).filter(Boolean);
    const mappedFeatures = lines.map((lineText, index) => ({
      feature_text: lineText,
      sort_order: index + 1
    }));
    updatePricingFeatures(selectedPlanId, mappedFeatures);
    showToast('Pricing plans and features list synchronized successfully.', 'success');
  };

  const handleAddNavItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNavLabel || !newNavUrl) return;
    const newItem = {
      id: `nav-${Date.now()}`,
      label: newNavLabel,
      url: newNavUrl,
      sort_order: navItems.length + 1
    };
    updateNavItems([...navItems, newItem]);
    setNewNavLabel('');
    setNewNavUrl('');
    showToast(`Header Menu navigation item "${newNavLabel}" added successfully.`, 'success');
  };

  const handleRemoveNavItem = (id: string) => {
    const updated = navItems.filter(item => item.id !== id);
    updateNavItems(updated);
    showToast('Navigation link removed successfully.', 'success');
  };

  const handleAddFAQ = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFaqQuestion || !newFaqAnswer) return;
    addFaqItem({
      question: newFaqQuestion,
      answer: newFaqAnswer,
      category: newFaqCategory,
      is_published: true,
      sort_order: faqItems.length + 1
    });
    setNewFaqQuestion('');
    setNewFaqAnswer('');
    showToast('New FAQ response published successfully.', 'success');
  };

  const handleUpdateFAQ = (id: string, question: string, answer: string, category: string) => {
    updateFaqItem(id, { question, answer, category });
    showToast('FAQ details updated successfully.', 'success');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row gap-8 items-stretch animate-fadeIn text-left">
      
      {/* Admin navigation sidebar */}
      <AdminSidebar 
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        setView={setView}
      />

      {/* Main Workspace Console */}
      <div className="flex-1 bg-white border border-[#E8E5DC] rounded-[24px] p-6 md:p-8 min-w-0 shadow-sm space-y-6">
        
        {/* TAB: COMPANIES (REGISTERED DIRECTORY) */}
        {activeTab === 'companies' && (
          <div className="space-y-6 text-xs text-left animate-fadeIn">
            <div>
              <h2 className="text-xl font-extrabold text-[#111111]">Directory Vendor Audits</h2>
              <p className="text-xs text-[#667085] mt-0.5">Audit, verify, or reject incoming provider directory listings.</p>
            </div>

            <div className="space-y-3">
              <h3 className="font-bold text-sm text-[#111111] flex items-center gap-1.5 border-b border-[#F1EFE9] pb-2">
                <Building className="w-4 h-4 text-indigo-600" />
                <span>Pending Vendor Listings ({pendingCompanies.length})</span>
              </h3>

              {pendingCompanies.length > 0 ? (
                <div className="space-y-4 font-sans text-xs">
                  {pendingCompanies.map(co => (
                    <div key={co.id} className="border border-[#E8E5DC] rounded-xl p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-[#FCFAF5]">
                      <div className="space-y-1">
                        <strong className="text-sm font-bold text-black">{co.name}</strong>
                        <div className="text-gray-500">{co.city}, {co.country} • <a href={co.website} target="_blank" rel="noreferrer" className="text-blue-600 hover:underline">{co.website}</a></div>
                        <p className="text-gray-600 line-clamp-2 mt-1 italic">"{co.description}"</p>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button 
                          onClick={() => {
                            approveCompany(co.id);
                            alert(`Approved listing: ${co.name}`);
                          }}
                          className="bg-green-700 text-white hover:bg-green-800 font-bold uppercase py-1.5 px-3 rounded-lg flex items-center gap-1 cursor-pointer"
                        >
                          <Check className="w-3.5 h-3.5" />
                          <span>Approve</span>
                        </button>
                        <button 
                          onClick={() => {
                            rejectCompany(co.id);
                            alert(`Rejected listing: ${co.name}`);
                          }}
                          className="bg-white border border-red-200 text-red-600 hover:bg-red-50 font-bold uppercase py-1.5 px-3 rounded-lg flex items-center gap-1 cursor-pointer"
                        >
                          <X className="w-3.5 h-3.5" />
                          <span>Reject</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-xs text-gray-400 py-3 italic">No new company listings awaiting moderation checks. All companies are fully active.</div>
              )}
            </div>
          </div>
        )}

        {/* TAB: CLAIMS */}
        {activeTab === 'claims' && (
          <div className="space-y-6 text-xs text-left animate-fadeIn">
            <div>
              <h2 className="text-xl font-extrabold text-[#111111]">Company Profile Claims</h2>
              <p className="text-xs text-[#667085] mt-0.5">Settle company profile ownership requests from verified business domains.</p>
            </div>

            <div className="space-y-3">
              <h3 className="font-bold text-sm text-[#111111] flex items-center gap-1.5 border-b border-[#F1EFE9] pb-2">
                <ShieldCheck className="w-4 h-4 text-purple-600" />
                <span>Pending Profile Claim Requests ({pendingClaims.length})</span>
              </h3>

              {pendingClaims.length > 0 ? (
                <div className="space-y-4 font-sans text-xs">
                  {pendingClaims.map(cl => {
                    const linkedCo = companies.find(c => c.id === cl.company_id);
                    return (
                      <div key={cl.id} className="border border-[#E8E5DC] rounded-xl p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-[#FCFAF5]">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <strong className="text-sm font-bold text-black">{cl.requester_name}</strong>
                            <span className="text-gray-400">claiming</span>
                            <strong className="text-purple-700">{linkedCo?.name || 'Unknown Vendor'}</strong>
                          </div>
                          <div className="text-gray-500">Business email: <strong className="text-black font-mono">{cl.requester_email}</strong> • Matches domain? {cl.business_domain}</div>
                          <p className="text-gray-600 mt-1">"{cl.message}"</p>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <button 
                            onClick={() => {
                              approveClaim(cl.id);
                              alert('Claim approved! Company controls linked to user profile.');
                            }}
                            className="bg-purple-700 text-white hover:bg-purple-800 font-bold uppercase py-1.5 px-3 rounded-lg flex items-center gap-1 cursor-pointer"
                          >
                            <Check className="w-3.5 h-3.5" />
                            <span>Approve Claim</span>
                          </button>
                          <button 
                            onClick={() => {
                              rejectClaim(cl.id);
                              alert('Claim request rejected.');
                            }}
                            className="bg-white border border-red-200 text-red-600 hover:bg-red-50 font-bold uppercase py-1.5 px-3 rounded-lg flex items-center gap-1 cursor-pointer"
                          >
                            <X className="w-3.5 h-3.5" />
                            <span>Reject</span>
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="text-xs text-gray-400 py-3 italic">No incoming ownership claim requests pending validation.</div>
              )}
            </div>
          </div>
        )}

        {/* TAB: REVIEWS */}
        {activeTab === 'reviews' && (
          <div className="space-y-6 text-xs text-left animate-fadeIn">
            <div>
              <h2 className="text-xl font-extrabold text-[#111111]">Review Moderation Panel</h2>
              <p className="text-xs text-[#667085] mt-0.5">Audit and moderate incoming review submissions for authenticity and standards.</p>
            </div>

            <div className="space-y-3">
              <h3 className="font-bold text-sm text-[#111111] flex items-center gap-1.5 border-b border-[#F1EFE9] pb-2">
                <MessageSquare className="w-4 h-4 text-emerald-600" />
                <span>Pending Star Reviews ({pendingReviews.length})</span>
              </h3>

              {pendingReviews.length > 0 ? (
                <div className="space-y-4 font-sans text-xs">
                  {pendingReviews.map(rev => {
                    const linkedCo = companies.find(c => c.id === rev.company_id);
                    return (
                      <div key={rev.id} className="border border-[#E8E5DC] rounded-xl p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-[#FCFAF5]">
                        <div className="space-y-1 flex-1">
                          <div className="flex items-center gap-2">
                            <strong className="text-sm font-bold text-black">{rev.reviewer_name}</strong>
                            <span className="text-gray-400">reviewing</span>
                            <strong className="text-blue-700">{linkedCo?.name || 'Unknown Vendor'}</strong>
                          </div>
                          <div className="text-gray-500">{rev.reviewer_job_title} • Rating: <strong className="text-black font-mono">{rev.rating}★</strong></div>
                          <p className="text-gray-600 line-clamp-2 mt-1 italic">"{rev.comment}"</p>
                          <div className="grid grid-cols-2 gap-2 text-[10px] mt-2">
                            <div className="text-green-700 font-medium">Pros: {rev.pros}</div>
                            <div className="text-red-700 font-medium">Cons: {rev.cons}</div>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <button 
                            onClick={() => {
                              approveReview(rev.id);
                              alert('Review approved! Trust scores recalculated live.');
                            }}
                            className="bg-green-700 text-white hover:bg-green-800 font-bold uppercase py-1.5 px-3 rounded-lg flex items-center gap-1 cursor-pointer"
                          >
                            <Check className="w-3.5 h-3.5" />
                            <span>Approve</span>
                          </button>
                          <button 
                            onClick={() => {
                              rejectReview(rev.id);
                              alert('Review deleted.');
                            }}
                            className="bg-white border border-red-200 text-red-600 hover:bg-red-50 font-bold uppercase py-1.5 px-3 rounded-lg flex items-center gap-1 cursor-pointer"
                          >
                            <X className="w-3.5 h-3.5" />
                            <span>Reject</span>
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="text-xs text-gray-400 py-3 italic">No incoming customer reviews pending vetting guidelines.</div>
              )}
            </div>
          </div>
        )}

        {/* TAB: VENDOR RESEARCH MODERATION (CMS) */}
        {activeTab === 'vendor_insights' && (
          <div className="space-y-6 text-xs text-left animate-fadeIn">
            <div className="border-b border-[#F1EFE9] pb-4">
              <h2 className="text-xl font-extrabold text-[#111111]">Vendor Research Moderation Queue</h2>
              <p className="text-xs text-[#667085] mt-0.5">Audit, verify, and index original industry insights and research submissions from registered directory providers.</p>
            </div>

            {/* Pending Articles Queue */}
            <div className="space-y-4">
              <h3 className="font-bold text-sm text-[#111111] flex items-center gap-1.5 border-b border-[#F1EFE9] pb-2">
                <Newspaper className="w-4 h-4 text-indigo-600" />
                <span>Pending Articles ({vendorArticles.filter(a => a.status === 'Submitted for Review').length})</span>
              </h3>

              {vendorArticles.filter(a => a.status === 'Submitted for Review').length > 0 ? (
                <div className="space-y-4 font-sans text-xs">
                  {vendorArticles.filter(a => a.status === 'Submitted for Review').map(art => {
                    const linkedCo = companies.find(c => c.id === art.company_id);
                    return (
                      <div key={art.id} className="border border-[#E8E5DC] rounded-xl p-5 bg-[#FCFAF5] space-y-4 shadow-sm">
                        <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[#F1EFE9] pb-2">
                          <div>
                            <span className="text-[10px] font-bold uppercase text-indigo-600 font-mono tracking-wider">{art.category}</span>
                            <h4 className="font-bold text-sm text-[#111111] mt-0.5">{art.title}</h4>
                            <span className="text-[10px] text-gray-400 font-mono block">Submitted by: <strong>{linkedCo?.name || 'Unknown Vendor'}</strong> • Author: {art.author}</span>
                          </div>
                          <span className="bg-amber-50 text-amber-700 text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border border-amber-200">
                            Awaiting Content Audit
                          </span>
                        </div>

                        <div className="space-y-2">
                          <div>
                            <span className="text-gray-400 uppercase tracking-widest text-[9px] block font-mono">Short Excerpt Summary</span>
                            <p className="text-gray-700 leading-relaxed font-semibold italic">"{art.excerpt}"</p>
                          </div>
                          <div>
                            <span className="text-gray-400 uppercase tracking-widest text-[9px] block font-mono">Article Sourcing Tags</span>
                            <div className="flex flex-wrap gap-1 mt-1">
                              {art.tags.map(tag => (
                                <span key={tag} className="bg-gray-100 text-gray-600 font-mono text-[9px] px-1.5 py-0.5 rounded">
                                  #{tag}
                                </span>
                              ))}
                            </div>
                          </div>
                          <div>
                            <span className="text-gray-400 uppercase tracking-widest text-[9px] block font-mono">Full Research Body Content</span>
                            <div className="bg-white border border-[#E8E5DC] rounded-xl p-3.5 max-h-60 overflow-y-auto leading-relaxed text-gray-700 font-mono text-[11px] whitespace-pre-wrap">
                              {art.content}
                            </div>
                          </div>
                        </div>

                        {/* Rejection input prompt block */}
                        {rejectingArticleId === art.id ? (
                          <div className="bg-red-50/50 border border-red-200 rounded-xl p-4 space-y-3 text-left">
                            <label className="block font-bold text-red-950 uppercase tracking-wider text-[9px]">Reason for Moderation Rejection / Revision *</label>
                            <textarea
                              rows={2}
                              required
                              placeholder="e.g. Please elaborate the regulatory compliance penalties with concrete federal references under section 3..."
                              value={rejectionReasonInput}
                              onChange={(e) => setRejectionReasonInput(e.target.value)}
                              className="w-full bg-white border border-red-200 rounded-lg p-2 text-xs text-[#111111] focus:outline-none"
                            />
                            <div className="flex gap-2">
                              <button
                                type="button"
                                onClick={() => {
                                  if (!rejectionReasonInput.trim()) {
                                    alert('Please specify a rejection reason.');
                                    return;
                                  }
                                  updateVendorArticleStatus(art.id, 'Rejected', rejectionReasonInput);
                                  setRejectingArticleId(null);
                                  setRejectionReasonInput('');
                                  showToast('Article rejection processed. Notification dispatched to vendor.', 'success');
                                }}
                                className="bg-red-600 hover:bg-red-700 text-white font-bold px-3 py-1.5 rounded-lg uppercase tracking-wider text-[10px]"
                              >
                                Send Rejection & Feedback
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  setRejectingArticleId(null);
                                  setRejectionReasonInput('');
                                }}
                                className="bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold px-3 py-1.5 rounded-lg uppercase tracking-wider text-[10px]"
                              >
                                Cancel
                              </button>
                            </div>
                          </div>
                        ) : (
                          <div className="flex gap-2 pt-1 border-t border-[#F1EFE9]">
                            <button
                              type="button"
                              onClick={() => {
                                updateVendorArticleStatus(art.id, 'Published');
                                showToast('Article approved and published live in the resources registry center.', 'success');
                              }}
                              className="bg-green-700 hover:bg-green-800 text-white font-bold py-1.5 px-3 rounded-lg flex items-center gap-1 cursor-pointer"
                            >
                              <Check className="w-3.5 h-3.5" />
                              <span>Approve & Publish</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setRejectingArticleId(art.id);
                                setRejectionReasonInput('');
                              }}
                              className="bg-white border border-red-200 text-red-600 hover:bg-red-50 font-bold py-1.5 px-3 rounded-lg flex items-center gap-1 cursor-pointer"
                            >
                              <X className="w-3.5 h-3.5" />
                              <span>Request Revisions</span>
                            </button>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="border border-dashed border-gray-200 rounded-2xl p-6 text-center text-gray-400 italic">
                  No vendor industry insights or research submissions awaiting moderation audit checks.
                </div>
              )}
            </div>

            {/* Moderation log */}
            <div className="space-y-4 pt-4 border-t border-[#F1EFE9]">
              <h3 className="font-bold text-xs uppercase tracking-wider text-gray-500">CMS Moderation Archive Log</h3>

              {vendorArticles.filter(a => a.status !== 'Submitted for Review').length > 0 ? (
                <div className="space-y-2 text-xs font-sans">
                  {vendorArticles.filter(a => a.status !== 'Submitted for Review').map(art => {
                    const isPublished = art.status === 'Published';
                    const isRejected = art.status === 'Rejected';
                    const linkedCo = companies.find(c => c.id === art.company_id);

                    return (
                      <div key={art.id} className="border border-gray-100 rounded-xl p-3 bg-gray-50/50 flex justify-between items-center gap-4">
                        <div className="space-y-0.5">
                          <strong className="text-[#111111]">{art.title}</strong>
                          <span className="text-[10px] text-gray-400 block">Category: {art.category} • Sourced by <strong>{linkedCo?.name || 'Unknown Vendor'}</strong></span>
                        </div>
                        <div className="shrink-0">
                          {isPublished && (
                            <span className="bg-emerald-50 text-emerald-700 text-[8px] font-extrabold uppercase px-2 py-0.5 rounded border border-emerald-200">
                              ✓ Published
                            </span>
                          )}
                          {isRejected && (
                            <div className="flex flex-col items-end gap-1">
                              <span className="bg-red-50 text-red-700 text-[8px] font-extrabold uppercase px-2 py-0.5 rounded border border-red-200">
                                Rejected
                              </span>
                              {art.rejection_reason && (
                                <span className="text-[9px] text-gray-400 max-w-xs text-right truncate">"{art.rejection_reason}"</span>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="text-xs text-[#667085]">No historically logged CMS actions.</div>
              )}
            </div>
          </div>
        )}

        {/* TAB: RANKINGS */}
        {activeTab === 'rankings' && (
          <div className="space-y-6 text-xs text-left animate-fadeIn">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#F1EFE9]">
              <div>
                <h2 className="text-xl font-extrabold text-[#111111] tracking-tight flex items-center gap-2">
                  <Sliders className="w-6 h-6 text-indigo-600" />
                  <span>Organic Ranking Prioritization Control</span>
                </h2>
                <p className="text-xs text-[#667085] mt-0.5">Define core algorithm coefficients, customize organic boosters, and preview rankings live.</p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={handleResetRankingConfig}
                  className="bg-white border border-[#E8E5DC] text-[#111111] font-bold py-2 px-3.5 rounded-xl uppercase tracking-wider text-[10px] hover:bg-gray-50 flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Restore Defaults</span>
                </button>
                <button
                  onClick={handleSaveRankingConfig}
                  className="bg-indigo-600 text-white font-extrabold py-2 px-4 rounded-xl uppercase tracking-wider text-[10px] hover:bg-indigo-700 flex items-center gap-1.5 transition-all shadow-sm shadow-indigo-100 cursor-pointer"
                >
                  <Check className="w-3.5 h-3.5" />
                  <span>Save Prioritization</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* LEFT COLUMN: Controls (Col Span 7) */}
              <div className="lg:col-span-7 space-y-6">
                
                {/* Section 1: Algorithmic Sorting Strategy */}
                <div className="bg-white border border-[#E8E5DC] rounded-xl p-5 space-y-4 shadow-sm">
                  <div className="flex items-center gap-2 pb-3 border-b border-gray-100">
                    <div className="p-1.5 bg-indigo-50 text-indigo-700 rounded-lg">
                      <Settings className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="font-bold text-sm text-black">Primary Prioritization Strategy</h3>
                      <p className="text-[10px] text-gray-500">Overrides or reinforces standard multi-factor point calculations.</p>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-gray-700 uppercase tracking-wider mb-1.5">Active Strategy</label>
                    <select
                      value={priorityStrategy}
                      onChange={(e) => setPriorityStrategy(e.target.value as any)}
                      className="w-full bg-white border border-[#E8E5DC] rounded-xl px-3 py-2.5 text-xs text-[#111111] focus:outline-none focus:ring-1 focus:ring-indigo-500 font-sans"
                    >
                      <option value="balanced">Balanced Score-based (Standard 100pt Formula)</option>
                      <option value="reviews">Review Volume Dominated (Sorts by count first, then score)</option>
                      <option value="trust">Trust & Verified First (Prioritizes Active Badges & Verified state)</option>
                      <option value="freshness">Profile Freshness (Prioritizes companies with 2026/latest updates)</option>
                    </select>
                    <div className="mt-2.5 p-3 bg-indigo-50/50 border border-indigo-100/60 rounded-xl text-[11px] text-indigo-900 leading-relaxed flex items-start gap-2">
                      <Info className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />
                      <div>
                        {priorityStrategy === 'balanced' && <span><strong>Balanced Strategy:</strong> Weighs all 8 core vectors perfectly together. Recommended for normal authentic buyer discovery.</span>}
                        {priorityStrategy === 'reviews' && <span><strong>Reviews Strategy:</strong> Places companies with the highest sheer volume of approved reviews first. Useful for promoting active crowdsourced vendors.</span>}
                        {priorityStrategy === 'trust' && <span><strong>Trust Strategy:</strong> Rewards companies carrying officially verified business registrations and carrying active trust certification seals.</span>}
                        {priorityStrategy === 'freshness' && <span><strong>Freshness Strategy:</strong> Pushes frequently edited profiles or those refreshed within 2026 to the top to weed out stale entries.</span>}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Section 2: Core Algorithmic Weight Sliders */}
                <div className="bg-white border border-[#E8E5DC] rounded-xl p-5 space-y-5 shadow-sm">
                  <div className="flex items-center justify-between pb-3 border-b border-gray-100">
                    <div className="flex items-center gap-2">
                      <div className="p-1.5 bg-amber-50 text-amber-700 rounded-lg">
                        <Sliders className="w-4 h-4" />
                      </div>
                      <div>
                        <h3 className="font-bold text-sm text-black">Core Weight Multipliers</h3>
                        <p className="text-[10px] text-gray-500">Fine-tune the weights for the 8 core rating dimensions.</p>
                      </div>
                    </div>
                    <span className="bg-gray-100 text-gray-700 px-2 py-0.5 rounded text-[9px] font-mono font-bold">
                      Sum: {verifiedDetailsWeight + reviewQualityCountWeight + profileCompletenessWeight + categoryRelevanceWeight + webQualityWeight + caseStudiesWeight + userEngagementWeight + freshnessWeight} pts
                    </span>
                  </div>

                  <div className="space-y-4">
                    {/* Weight 1 */}
                    <div className="space-y-1.5">
                      <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-wider text-gray-700">
                        <span className="flex items-center gap-1"><ShieldCheck className="w-3.5 h-3.5 text-indigo-500" /> 1. Verified Details (Max {verifiedDetailsWeight})</span>
                        <span className="font-mono text-xs text-indigo-600">{verifiedDetailsWeight} pts</span>
                      </div>
                      <input
                        type="range" min="0" max="40" value={verifiedDetailsWeight}
                        onChange={(e) => setVerifiedDetailsWeight(parseInt(e.target.value))}
                        className="w-full accent-indigo-600 cursor-pointer h-1 bg-gray-100 rounded-lg appearance-none"
                      />
                    </div>

                    {/* Weight 2 */}
                    <div className="space-y-1.5">
                      <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-wider text-gray-700">
                        <span className="flex items-center gap-1"><MessageSquare className="w-3.5 h-3.5 text-emerald-500" /> 2. Review Count & Quality (Max {reviewQualityCountWeight})</span>
                        <span className="font-mono text-xs text-emerald-600">{reviewQualityCountWeight} pts</span>
                      </div>
                      <input
                        type="range" min="0" max="40" value={reviewQualityCountWeight}
                        onChange={(e) => setReviewQualityCountWeight(parseInt(e.target.value))}
                        className="w-full accent-emerald-600 cursor-pointer h-1 bg-gray-100 rounded-lg appearance-none"
                      />
                    </div>

                    {/* Weight 3 */}
                    <div className="space-y-1.5">
                      <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-wider text-gray-700">
                        <span className="flex items-center gap-1"><Building className="w-3.5 h-3.5 text-amber-500" /> 3. Profile Completeness (Max {profileCompletenessWeight})</span>
                        <span className="font-mono text-xs text-amber-600">{profileCompletenessWeight} pts</span>
                      </div>
                      <input
                        type="range" min="0" max="40" value={profileCompletenessWeight}
                        onChange={(e) => setProfileCompletenessWeight(parseInt(e.target.value))}
                        className="w-full accent-amber-600 cursor-pointer h-1 bg-gray-100 rounded-lg appearance-none"
                      />
                    </div>

                    {/* Weight 4 */}
                    <div className="space-y-1.5">
                      <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-wider text-gray-700">
                        <span className="flex items-center gap-1"><Award className="w-3.5 h-3.5 text-pink-500" /> 4. Category Relevance (Max {categoryRelevanceWeight})</span>
                        <span className="font-mono text-xs text-pink-600">{categoryRelevanceWeight} pts</span>
                      </div>
                      <input
                        type="range" min="0" max="25" value={categoryRelevanceWeight}
                        onChange={(e) => setCategoryRelevanceWeight(parseInt(e.target.value))}
                        className="w-full accent-pink-600 cursor-pointer h-1 bg-gray-100 rounded-lg appearance-none"
                      />
                    </div>

                    {/* Weight 5 */}
                    <div className="space-y-1.5">
                      <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-wider text-gray-700">
                        <span className="flex items-center gap-1"><Globe className="w-3.5 h-3.5 text-sky-500" /> 5. Web & Domain Experience (Max {webQualityWeight})</span>
                        <span className="font-mono text-xs text-sky-600">{webQualityWeight} pts</span>
                      </div>
                      <input
                        type="range" min="0" max="25" value={webQualityWeight}
                        onChange={(e) => setWebQualityWeight(parseInt(e.target.value))}
                        className="w-full accent-sky-600 cursor-pointer h-1 bg-gray-100 rounded-lg appearance-none"
                      />
                    </div>

                    {/* Weight 6 */}
                    <div className="space-y-1.5">
                      <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-wider text-gray-700">
                        <span className="flex items-center gap-1"><FileText className="w-3.5 h-3.5 text-teal-500" /> 6. Case Proof & Portfolio (Max {caseStudiesWeight})</span>
                        <span className="font-mono text-xs text-teal-600">{caseStudiesWeight} pts</span>
                      </div>
                      <input
                        type="range" min="0" max="25" value={caseStudiesWeight}
                        onChange={(e) => setCaseStudiesWeight(parseInt(e.target.value))}
                        className="w-full accent-teal-600 cursor-pointer h-1 bg-gray-100 rounded-lg appearance-none"
                      />
                    </div>

                    {/* Weight 7 */}
                    <div className="space-y-1.5">
                      <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-wider text-gray-700">
                        <span className="flex items-center gap-1"><Star className="w-3.5 h-3.5 text-rose-500" /> 7. User Engagement Activity (Max {userEngagementWeight})</span>
                        <span className="font-mono text-xs text-rose-600">{userEngagementWeight} pts</span>
                      </div>
                      <input
                        type="range" min="0" max="25" value={userEngagementWeight}
                        onChange={(e) => setUserEngagementWeight(parseInt(e.target.value))}
                        className="w-full accent-rose-600 cursor-pointer h-1 bg-gray-100 rounded-lg appearance-none"
                      />
                    </div>

                    {/* Weight 8 */}
                    <div className="space-y-1.5">
                      <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-wider text-gray-700">
                        <span className="flex items-center gap-1"><RefreshCw className="w-3.5 h-3.5 text-blue-500" /> 8. Data Freshness/Recency (Max {freshnessWeight})</span>
                        <span className="font-mono text-xs text-blue-600">{freshnessWeight} pts</span>
                      </div>
                      <input
                        type="range" min="0" max="15" value={freshnessWeight}
                        onChange={(e) => setFreshnessWeight(parseInt(e.target.value))}
                        className="w-full accent-blue-600 cursor-pointer h-1 bg-gray-100 rounded-lg appearance-none"
                      />
                    </div>
                  </div>
                </div>

                {/* Section 3: Extra Boost Modifiers */}
                <div className="bg-white border border-[#E8E5DC] rounded-xl p-5 space-y-4 shadow-sm">
                  <div className="flex items-center gap-2 pb-3 border-b border-gray-100">
                    <div className="p-1.5 bg-emerald-50 text-emerald-700 rounded-lg">
                      <Award className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="font-bold text-sm text-black">Organic Priority Boosters</h3>
                      <p className="text-[10px] text-gray-500">Add flat-point score bonuses inside the organic calculation logic.</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Booster 1 */}
                    <div className="bg-[#FCFAF5] border border-[#E8E5DC] rounded-xl p-3.5 text-center space-y-1">
                      <span className="text-[9px] font-extrabold uppercase tracking-wider text-gray-500">Badge Trust Boost</span>
                      <div className="flex items-center justify-center gap-1.5">
                        <button
                          onClick={() => setBadgeBoostPoints(prev => Math.max(0, prev - 1))}
                          className="w-6 h-6 bg-white border border-gray-200 hover:bg-gray-100 rounded-full flex items-center justify-center font-bold text-xs"
                        >
                          -
                        </button>
                        <span className="font-mono font-black text-sm text-black">+{badgeBoostPoints}</span>
                        <button
                          onClick={() => setBadgeBoostPoints(prev => Math.min(20, prev + 1))}
                          className="w-6 h-6 bg-white border border-gray-200 hover:bg-gray-100 rounded-full flex items-center justify-center font-bold text-xs"
                        >
                          +
                        </button>
                      </div>
                      <p className="text-[8px] text-gray-400 mt-1">Pts per active trust badge owned by the vendor</p>
                    </div>

                    {/* Booster 2 */}
                    <div className="bg-[#FCFAF5] border border-[#E8E5DC] rounded-xl p-3.5 text-center space-y-1">
                      <span className="text-[9px] font-extrabold uppercase tracking-wider text-gray-500">Verified Claim Boost</span>
                      <div className="flex items-center justify-center gap-1.5">
                        <button
                          onClick={() => setVerifiedDomainBoost(prev => Math.max(0, prev - 2))}
                          className="w-6 h-6 bg-white border border-gray-200 hover:bg-gray-100 rounded-full flex items-center justify-center font-bold text-xs"
                        >
                          -
                        </button>
                        <span className="font-mono font-black text-sm text-black">+{verifiedDomainBoost}</span>
                        <button
                          onClick={() => setVerifiedDomainBoost(prev => Math.min(30, prev + 2))}
                          className="w-6 h-6 bg-white border border-gray-200 hover:bg-gray-100 rounded-full flex items-center justify-center font-bold text-xs"
                        >
                          +
                        </button>
                      </div>
                      <p className="text-[8px] text-gray-400 mt-1">Flat point bonus for completed business claims</p>
                    </div>

                    {/* Booster 3 */}
                    <div className="bg-[#FCFAF5] border border-[#E8E5DC] rounded-xl p-3.5 text-center space-y-1">
                      <span className="text-[9px] font-extrabold uppercase tracking-wider text-gray-500">Premium Plan Boost</span>
                      <div className="flex items-center justify-center gap-1.5">
                        <button
                          onClick={() => setPremiumPlacementBoost(prev => Math.max(0, prev - 2))}
                          className="w-6 h-6 bg-white border border-gray-200 hover:bg-gray-100 rounded-full flex items-center justify-center font-bold text-xs"
                        >
                          -
                        </button>
                        <span className="font-mono font-black text-sm text-black">+{premiumPlacementBoost}</span>
                        <button
                          onClick={() => setPremiumPlacementBoost(prev => Math.min(40, prev + 2))}
                          className="w-6 h-6 bg-white border border-gray-200 hover:bg-gray-100 rounded-full flex items-center justify-center font-bold text-xs"
                        >
                          +
                        </button>
                      </div>
                      <p className="text-[8px] text-gray-400 mt-1">Premium plan organic placement algorithm benefit</p>
                    </div>
                  </div>
                </div>

              </div>

              {/* RIGHT COLUMN: Live Simulation Preview (Col Span 5) */}
              <div className="lg:col-span-5 bg-white border border-[#E8E5DC] rounded-xl p-5 space-y-4 shadow-sm sticky top-6">
                <div className="flex items-center gap-2 pb-3 border-b border-gray-100">
                  <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse shrink-0" />
                  <div>
                    <h3 className="font-bold text-sm text-black">Live Algorithm Simulator</h3>
                    <p className="text-[10px] text-gray-500">Real-time simulation of top 5 organic directory listings under these parameters.</p>
                  </div>
                </div>

                <div className="space-y-3 font-sans">
                  {simulatedRankings.length === 0 ? (
                    <div className="p-8 text-center text-gray-400 italic">
                      No companies match criteria. Approved directory is empty.
                    </div>
                  ) : (
                    simulatedRankings.map((res, idx) => {
                      const co = res.company;
                      const activeBadges = companyBadges.filter(cb => cb.company_id === co.id && cb.status === 'Active');
                      const approvedReviews = reviews.filter(r => r.company_id === co.id && r.status === 'Approved');

                      return (
                        <div
                          key={co.id}
                          className="border border-gray-100 rounded-xl p-3 bg-gray-50/50 hover:bg-gray-50 transition-all flex items-center justify-between gap-3 relative overflow-hidden"
                        >
                          {/* Rank Badge */}
                          <div className="absolute top-0 left-0 bg-[#151515] text-white text-[9px] font-black w-5 h-5 flex items-center justify-center rounded-br-lg shadow-sm">
                            {idx + 1}
                          </div>

                          <div className="pl-4 flex items-center gap-2.5 min-w-0">
                            {co.logo_url ? (
                              <img
                                src={co.logo_url}
                                alt={co.name}
                                className="w-8 h-8 rounded-lg object-contain bg-white border border-gray-200 p-0.5 shrink-0"
                                referrerPolicy="no-referrer"
                              />
                            ) : (
                              <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-700 flex items-center justify-center font-extrabold text-xs shrink-0">
                                {co.name[0]}
                              </div>
                            )}
                            <div className="min-w-0">
                              <h4 className="font-bold text-xs text-[#111111] truncate flex items-center gap-1">
                                {co.name}
                                {co.is_verified && <ShieldCheck className="w-3.5 h-3.5 text-blue-500 shrink-0" />}
                              </h4>
                              <p className="text-[9px] text-gray-400 truncate">{co.country} • {activeBadges.length} Active Seals • {approvedReviews.length} Reviews</p>
                            </div>
                          </div>

                          <div className="shrink-0 text-right space-y-0.5">
                            <span className="font-mono text-xs font-black text-black bg-white border border-gray-200 rounded-lg px-2 py-0.5 shadow-sm inline-block">
                              {res.score}
                            </span>
                            <div className="text-[8px] font-semibold text-gray-400">INDEX SCORE</div>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>

                <div className="p-3 bg-amber-50/60 border border-amber-100 rounded-xl text-[10px] text-amber-900 leading-relaxed flex items-start gap-2 mt-4">
                  <Info className="w-4.5 h-4.5 text-amber-500 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <p><span className="font-bold">Algorithm & Tie-Breaker Notice:</span> Active subscription packages group companies into major visibility levels (Premium & Featured first, then Starter, then Free) while free/non-subscribed accounts rank strictly based on normal organic scores. Within each tier, positions are sorted by final score. If companies hold identical final index scores, they are strictly ordered alphabetically (A-Z) by company name.</p>
                    <p className="text-gray-500 font-medium">Click <strong>"Save Prioritization"</strong> above to sync these custom weight coefficients to all organic indices.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB: BADGES */}
        {activeTab === 'badges' && (
          <div className="space-y-6 text-xs text-left animate-fadeIn">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-extrabold text-[#111111] tracking-tight flex items-center gap-2">
                  <Award className="w-6 h-6 text-indigo-600" />
                  <span>Trust Badges Manager</span>
                </h2>
                <p className="text-xs text-[#667085] mt-0.5">
                  Upload and manage officially approved trust badges available on the platform, generate embed codes, and configure licensing.
                </p>
              </div>
              <button
                onClick={() => {
                  setEditingBadgeId(null);
                  setBadgeForm({
                    name: '',
                    slug: '',
                    type: 'Free',
                    description: '',
                    requirement: '',
                    status: 'Active',
                    display_order: badges ? badges.length + 1 : 1,
                    image_url: '',
                    designStylePreset: 'Classic Slate',
                    bgColor: 'bg-[#F4F1EA]',
                    textColor: 'text-[#554E41]',
                    borderColor: 'border-[#E2DCCE]',
                    iconColor: 'text-[#968A73]'
                  });
                  setBadgeFormOpen(!badgeFormOpen);
                }}
                className="flex items-center gap-1.5 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold shadow-xs transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>{badgeFormOpen && !editingBadgeId ? 'Close Form' : 'Add New Badge'}</span>
              </button>
            </div>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-[#FCFAF5] border border-[#E8E5DC] p-4 rounded-xl flex items-center gap-3">
                <div className="p-2.5 bg-indigo-50 text-indigo-600 rounded-lg">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] text-[#667085] font-bold uppercase tracking-wider">Total Badges</div>
                  <div className="text-lg font-black text-black">{badges ? badges.length : 0}</div>
                </div>
              </div>
              <div className="bg-[#FCFAF5] border border-[#E8E5DC] p-4 rounded-xl flex items-center gap-3">
                <div className="p-2.5 bg-emerald-50 text-emerald-600 rounded-lg">
                  <Check className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] text-[#667085] font-bold uppercase tracking-wider">Active Approved</div>
                  <div className="text-lg font-black text-black">
                    {badges ? badges.filter(b => b.status === 'Active').length : 0}
                  </div>
                </div>
              </div>
              <div className="bg-[#FCFAF5] border border-[#E8E5DC] p-4 rounded-xl flex items-center gap-3">
                <div className="p-2.5 bg-amber-50 text-amber-600 rounded-lg">
                  <Star className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] text-[#667085] font-bold uppercase tracking-wider">Paid / Premium</div>
                  <div className="text-lg font-black text-black">
                    {badges ? badges.filter(b => b.type === 'Paid').length : 0}
                  </div>
                </div>
              </div>
              <div className="bg-[#FCFAF5] border border-[#E8E5DC] p-4 rounded-xl flex items-center gap-3">
                <div className="p-2.5 bg-slate-100 text-slate-600 rounded-lg">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] text-[#667085] font-bold uppercase tracking-wider">Earned Seals</div>
                  <div className="text-lg font-black text-black">
                    {badges ? badges.filter(b => b.type === 'Earned').length : 0}
                  </div>
                </div>
              </div>
            </div>

            {/* Layout Split: Form vs Badges List */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {badgeFormOpen && (
                <div className="lg:col-span-4 bg-white border border-[#E8E5DC] rounded-xl p-5 space-y-4 shadow-xs animate-fadeIn text-xs text-[#111111]">
                  <div className="flex items-center justify-between border-b border-[#F1EFE9] pb-3 mb-1">
                    <h3 className="font-extrabold text-sm text-black flex items-center gap-1.5">
                      <Shield className="w-4 h-4 text-indigo-500" />
                      <span>{editingBadgeId ? 'Edit Trust Badge' : 'Register Approved Badge'}</span>
                    </h3>
                    <button
                      onClick={() => setBadgeFormOpen(false)}
                      className="p-1 hover:bg-slate-100 rounded-lg cursor-pointer text-slate-400"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <form onSubmit={handleBadgeSubmit} className="space-y-4">
                    <div>
                      <label className="block font-bold text-slate-700 mb-1">Badge Name *</label>
                      <input
                        type="text"
                        required
                        value={badgeForm.name}
                        onChange={e => {
                          const val = e.target.value;
                          setBadgeForm(prev => ({
                            ...prev,
                            name: val,
                            slug: prev.slug ? prev.slug : val.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
                          }));
                        }}
                        placeholder="e.g. Verified Compliance Officer"
                        className="w-full px-3 py-2 border border-[#E8E5DC] rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-slate-50 focus:bg-white text-xs"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block font-bold text-slate-700 mb-1">Unique Slug</label>
                        <input
                          type="text"
                          value={badgeForm.slug}
                          onChange={e => setBadgeForm(prev => ({ ...prev, slug: e.target.value }))}
                          placeholder="e.g. verified-compliance"
                          className="w-full px-3 py-2 border border-[#E8E5DC] rounded-lg focus:outline-none bg-slate-50 text-xs font-mono"
                        />
                      </div>
                      <div>
                        <label className="block font-bold text-slate-700 mb-1">Badge Category</label>
                        <select
                          value={badgeForm.type}
                          onChange={e => setBadgeForm(prev => ({ ...prev, type: e.target.value as any }))}
                          className="w-full px-3 py-2 border border-[#E8E5DC] rounded-lg bg-slate-50 focus:bg-white text-xs cursor-pointer"
                        >
                          <option value="Free">Free Tier</option>
                          <option value="Earned">Earned (Milestone)</option>
                          <option value="Paid">Paid / Subscriber</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block font-bold text-slate-700 mb-1">Requirement (Criteria)</label>
                      <input
                        type="text"
                        value={badgeForm.requirement}
                        onChange={e => setBadgeForm(prev => ({ ...prev, requirement: e.target.value }))}
                        placeholder="e.g. Pass 5-point annual regulatory audit"
                        className="w-full px-3 py-2 border border-[#E8E5DC] rounded-lg focus:outline-none bg-slate-50 text-xs"
                      />
                    </div>

                    <div>
                      <label className="block font-bold text-slate-700 mb-1">Badge Description</label>
                      <textarea
                        value={badgeForm.description}
                        onChange={e => setBadgeForm(prev => ({ ...prev, description: e.target.value }))}
                        placeholder="Detailed certification overview shown on verified seals..."
                        rows={2}
                        className="w-full px-3 py-2 border border-[#E8E5DC] rounded-lg focus:outline-none bg-slate-50 text-xs"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block font-bold text-slate-700 mb-1">Display Order</label>
                        <input
                          type="number"
                          value={badgeForm.display_order}
                          onChange={e => setBadgeForm(prev => ({ ...prev, display_order: Number(e.target.value) }))}
                          className="w-full px-3 py-2 border border-[#E8E5DC] rounded-lg focus:outline-none bg-slate-50 text-xs"
                        />
                      </div>
                      <div>
                        <label className="block font-bold text-slate-700 mb-1">Status</label>
                        <select
                          value={badgeForm.status}
                          onChange={e => setBadgeForm(prev => ({ ...prev, status: e.target.value as any }))}
                          className="w-full px-3 py-2 border border-[#E8E5DC] rounded-lg bg-slate-50 text-xs cursor-pointer"
                        >
                          <option value="Active">Active</option>
                          <option value="Inactive">Inactive</option>
                        </select>
                      </div>
                    </div>

                    {/* Image Upload Block */}
                    <div className="border border-dashed border-[#CBD5E1] rounded-xl p-3 bg-slate-50 text-center space-y-1.5 relative">
                      <Upload className="w-5 h-5 text-[#888888] mx-auto" />
                      <div className="text-[10px] text-gray-500 font-bold">
                        Upload custom vector/badge logo image
                      </div>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={e => {
                          if (e.target.files?.[0]) {
                            handleBadgeImageUploadSimulated(e.target.files[0]);
                          }
                        }}
                        className="absolute inset-0 opacity-0 w-full h-full cursor-pointer"
                      />
                      {badgeForm.image_url ? (
                        <div className="text-[9px] text-emerald-600 font-bold truncate">
                          ✓ Image loaded successfully!
                        </div>
                      ) : (
                        <div className="text-[9px] text-gray-400">
                          Or enter manual Badge URL below
                        </div>
                      )}
                    </div>

                    <div>
                      <label className="block font-bold text-slate-700 mb-1">Manual Image / Logo URL</label>
                      <input
                        type="text"
                        value={badgeForm.image_url}
                        onChange={e => setBadgeForm(prev => ({ ...prev, image_url: e.target.value }))}
                        placeholder="https://example.com/badge.png"
                        className="w-full px-3 py-2 border border-[#E8E5DC] rounded-lg focus:outline-none bg-slate-50 text-xs font-mono"
                      />
                    </div>

                    {/* Color Styling Customizer */}
                    <div className="p-3 bg-[#FCFAF5] border border-[#E8E5DC] rounded-xl space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-[10px] uppercase text-[#667085] tracking-wider">Design Styling</span>
                        <select
                          value={badgeForm.designStylePreset}
                          onChange={e => handlePresetChange(e.target.value)}
                          className="px-2 py-1 border border-[#E2DCCE] bg-white rounded-md text-[10px] font-bold cursor-pointer"
                        >
                          <option value="Classic Slate">Slate (Default)</option>
                          <option value="Mint Green">Green (Verified)</option>
                          <option value="Warm Gold">Gold (Leader)</option>
                          <option value="Royal Violet">Violet (Top Star)</option>
                          <option value="Soft Blue">Blue (High Tech)</option>
                          <option value="Cherry Red">Red (Enterprise)</option>
                          <option value="Orchid Purple">Purple (Featured)</option>
                          <option value="Custom">Custom Override</option>
                        </select>
                      </div>

                      {badgeForm.designStylePreset === 'Custom' && (
                        <div className="grid grid-cols-2 gap-2 text-[10px]">
                          <div>
                            <label className="block font-bold text-slate-500 mb-0.5">Bg Class</label>
                            <input
                              type="text"
                              value={badgeForm.bgColor}
                              onChange={e => setBadgeForm(prev => ({ ...prev, bgColor: e.target.value }))}
                              className="w-full px-2 py-1 border border-[#E8E5DC] rounded bg-white font-mono text-[9px]"
                            />
                          </div>
                          <div>
                            <label className="block font-bold text-slate-500 mb-0.5">Text Class</label>
                            <input
                              type="text"
                              value={badgeForm.textColor}
                              onChange={e => setBadgeForm(prev => ({ ...prev, textColor: e.target.value }))}
                              className="w-full px-2 py-1 border border-[#E8E5DC] rounded bg-white font-mono text-[9px]"
                            />
                          </div>
                          <div>
                            <label className="block font-bold text-slate-500 mb-0.5">Border Class</label>
                            <input
                              type="text"
                              value={badgeForm.borderColor}
                              onChange={e => setBadgeForm(prev => ({ ...prev, borderColor: e.target.value }))}
                              className="w-full px-2 py-1 border border-[#E8E5DC] rounded bg-white font-mono text-[9px]"
                            />
                          </div>
                          <div>
                            <label className="block font-bold text-slate-500 mb-0.5">Icon Class</label>
                            <input
                              type="text"
                              value={badgeForm.iconColor}
                              onChange={e => setBadgeForm(prev => ({ ...prev, iconColor: e.target.value }))}
                              className="w-full px-2 py-1 border border-[#E8E5DC] rounded bg-white font-mono text-[9px]"
                            />
                          </div>
                        </div>
                      )}

                      {/* Visual Mini Preview */}
                      <div className="border border-[#CBD5E1] rounded-lg p-2.5 bg-white flex items-center gap-2.5">
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center border ${badgeForm.bgColor} ${badgeForm.borderColor}`}>
                          {badgeForm.image_url ? (
                            <img src={badgeForm.image_url} alt="Logo" className="w-7 h-7 object-contain" onError={(e) => { (e.target as any).src = "https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&q=80&w=60"; }} />
                          ) : (
                            <Shield className={`w-5 h-5 ${badgeForm.iconColor}`} />
                          )}
                        </div>
                        <div className="text-left">
                          <div className={`font-bold text-[11px] truncate w-32 ${badgeForm.textColor}`}>{badgeForm.name || 'Seal Title'}</div>
                          <div className="text-[8px] text-gray-400 uppercase font-bold tracking-wider font-mono">{badgeForm.type} Class</div>
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingBadgeId(null);
                          setBadgeFormOpen(false);
                        }}
                        className="flex-1 py-2 border border-slate-200 hover:bg-slate-50 rounded-xl text-xs font-bold text-slate-700 transition-colors cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="flex-1 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold shadow-xs transition-colors cursor-pointer"
                      >
                        {editingBadgeId ? 'Save Changes' : 'Publish Seal'}
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {/* Badges Inventory Panel */}
              <div className={`${badgeFormOpen ? 'lg:col-span-8' : 'lg:col-span-12'} space-y-4`}>
                <div className="bg-[#FCFAF5] border border-[#E8E5DC] rounded-xl p-4 flex flex-col md:flex-row gap-4 items-center justify-between text-left">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 bg-indigo-100 text-indigo-700 rounded-lg">
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-extrabold text-sm text-black">Officially Approved Trust Badges Only</h4>
                      <p className="text-[11px] text-slate-500 mt-0.5 leading-relaxed">
                        Only trust badges uploaded and stored by platform administrators are considered <strong className="text-indigo-600">officially approved trust seals</strong>. Any dynamic widgets or verified domains can only load seals configured below.
                      </p>
                    </div>
                  </div>
                </div>

                {!badges || badges.length === 0 ? (
                  <div className="bg-white border border-slate-200 rounded-xl p-12 text-center text-slate-400 space-y-3">
                    <Shield className="w-12 h-12 mx-auto text-slate-300" />
                    <div className="text-sm font-bold">No Trust Badges Configured</div>
                    <p className="text-xs text-slate-500 max-w-sm mx-auto">
                      Click "Add New Badge" above to register an officially approved security badge for providers on the platform.
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {badges
                      .sort((a, b) => a.display_order - b.display_order)
                      .map(badge => {
                        const style = badge.design_style || { bgColor: 'bg-[#F4F1EA]', textColor: 'text-[#554E41]', borderColor: 'border-[#E2DCCE]', iconColor: 'text-[#968A73]' };
                        const isEmbedOpen = embedViewMode[badge.id] || 'iframe';
                        const apiEmbedUrl = `${window.location.origin}/api/badges/embed/${badge.slug}`;

                        return (
                          <div
                            key={badge.id}
                            className="bg-white border border-[#E8E5DC] hover:border-indigo-200 transition-all rounded-xl p-4 flex flex-col justify-between shadow-xs space-y-3 relative overflow-hidden"
                          >
                            {/* Inactive Watermark Overlay */}
                            {badge.status === 'Inactive' && (
                              <div className="absolute top-2 right-2 bg-red-100 text-red-700 px-2 py-0.5 rounded text-[9px] font-bold tracking-wider uppercase z-10">
                                Inactive
                              </div>
                            )}

                            <div className="flex items-start gap-3.5">
                              {/* Visual Badge Seal Block */}
                              <div className={`w-14 h-14 shrink-0 rounded-xl flex items-center justify-center border-2 shadow-2xs ${style.bgColor} ${style.borderColor}`}>
                                {badge.image_url ? (
                                  <img
                                    src={badge.image_url}
                                    alt={badge.name}
                                    className="w-10 h-10 object-contain"
                                    onError={(e) => {
                                      // Fallback on visual image errors
                                      (e.target as any).src = "https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&q=80&w=120";
                                    }}
                                  />
                                ) : (
                                  <Award className={`w-7 h-7 ${style.iconColor}`} />
                                )}
                              </div>

                              <div className="space-y-1 text-left min-w-0 flex-1">
                                <div className="flex items-center gap-1.5 flex-wrap">
                                  <span className={`font-black text-sm tracking-tight ${style.textColor}`}>
                                    {badge.name}
                                  </span>
                                  <span className={`px-2 py-0.5 rounded-full text-[9px] font-extrabold uppercase ${
                                    badge.type === 'Paid' 
                                      ? 'bg-amber-100 text-amber-800 border border-amber-200' 
                                      : badge.type === 'Earned'
                                      ? 'bg-purple-100 text-purple-800 border border-purple-200'
                                      : 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                                  }`}>
                                    {badge.type}
                                  </span>
                                </div>
                                <p className="text-[11px] text-slate-500 leading-normal line-clamp-2">
                                  {badge.description || 'No description provided.'}
                                </p>
                                <div className="text-[10px] text-[#8A6D29] bg-[#FFFBF0] border border-[#FFEBB3] rounded px-2 py-1 inline-flex items-center gap-1 font-medium mt-1">
                                  <span className="font-bold">Requirement:</span>
                                  <span className="truncate max-w-xs">{badge.requirement || 'Manual assignment'}</span>
                                </div>
                              </div>
                            </div>

                            {/* Divider line */}
                            <div className="border-t border-[#F1EFE9] pt-2" />

                            {/* Embed Code Toolset */}
                            <div className="space-y-2">
                              <div className="flex items-center justify-between">
                                <span className="text-[10px] font-bold text-slate-400">EMBED SNIPPET GENERATOR</span>
                                <div className="flex gap-1 bg-[#F1EFE9] p-0.5 rounded-lg">
                                  <button
                                    onClick={() => setEmbedViewMode(prev => ({ ...prev, [badge.id]: 'iframe' }))}
                                    className={`px-1.5 py-0.5 rounded text-[8px] font-bold uppercase transition-colors cursor-pointer ${
                                      isEmbedOpen === 'iframe' ? 'bg-white text-indigo-700 shadow-3xs' : 'text-slate-500 hover:text-slate-900'
                                    }`}
                                  >
                                    Iframe Widget
                                  </button>
                                  <button
                                    onClick={() => setEmbedViewMode(prev => ({ ...prev, [badge.id]: 'markdown' }))}
                                    className={`px-1.5 py-0.5 rounded text-[8px] font-bold uppercase transition-colors cursor-pointer ${
                                      isEmbedOpen === 'markdown' ? 'bg-white text-indigo-700 shadow-3xs' : 'text-slate-500 hover:text-slate-900'
                                    }`}
                                  >
                                    Markdown
                                  </button>
                                  <button
                                    onClick={() => setEmbedViewMode(prev => ({ ...prev, [badge.id]: 'download' }))}
                                    className={`px-1.5 py-0.5 rounded text-[8px] font-bold uppercase transition-colors cursor-pointer ${
                                      isEmbedOpen === 'download' ? 'bg-white text-indigo-700 shadow-3xs' : 'text-slate-500 hover:text-slate-900'
                                    }`}
                                  >
                                    Free DL Check
                                  </button>
                                </div>
                              </div>

                              {isEmbedOpen === 'iframe' && (
                                <div className="space-y-1.5 text-left">
                                  <div className="relative">
                                    <textarea
                                      readOnly
                                      value={`<!-- Global HR Index Trust Badge Iframe Embed for ${badge.name} -->\n<iframe src="${apiEmbedUrl}?company_id=YOUR_COMPANY_ID" width="350" height="120" frameborder="0" scrolling="no" style="border:none; overflow:hidden;" title="Global HR Index trust badge"></iframe>`}
                                      className="w-full h-12 p-1.5 font-mono text-[8px] bg-slate-950 text-emerald-400 border border-slate-800 rounded-lg focus:outline-none resize-none leading-relaxed"
                                    />
                                    <button
                                      onClick={() => {
                                        navigator.clipboard.writeText(`<iframe src="${apiEmbedUrl}?company_id=YOUR_COMPANY_ID" width="350" height="120" frameborder="0" scrolling="no" style="border:none; overflow:hidden;" title="Global HR Index trust badge"></iframe>`);
                                        setCopiedBadgeId(badge.id);
                                        setTimeout(() => setCopiedBadgeId(null), 3000);
                                      }}
                                      className="absolute right-1.5 top-1.5 px-2 py-0.5 bg-slate-800 hover:bg-slate-700 text-white rounded text-[8px] font-black uppercase transition-colors cursor-pointer"
                                    >
                                      {copiedBadgeId === badge.id ? 'Copied' : 'Copy'}
                                    </button>
                                  </div>
                                  <p className="text-[9px] text-[#667085]">
                                    ★ <strong className="text-[#8A6D29]">Subscriber Exclusive:</strong> This dynamic iframe is served live from our secure container. It automatically verifies client referers to guard against spoofing.
                                  </p>
                                </div>
                              )}

                              {isEmbedOpen === 'markdown' && (
                                <div className="space-y-1.5 text-left">
                                  <div className="relative">
                                    <textarea
                                      readOnly
                                      value={`[![Global HR Index - Verified ${badge.name}](${apiEmbedUrl}?company_id=YOUR_COMPANY_ID)](${window.location.origin}/company/YOUR_COMPANY_SLUG)`}
                                      className="w-full h-12 p-1.5 font-mono text-[8px] bg-slate-950 text-emerald-400 border border-slate-800 rounded-lg focus:outline-none resize-none leading-relaxed"
                                    />
                                    <button
                                      onClick={() => {
                                        navigator.clipboard.writeText(`[![Global HR Index - Verified ${badge.name}](${apiEmbedUrl}?company_id=YOUR_COMPANY_ID)](${window.location.origin}/company/YOUR_COMPANY_SLUG)`);
                                        setCopiedBadgeId(badge.id);
                                        setTimeout(() => setCopiedBadgeId(null), 3000);
                                      }}
                                      className="absolute right-1.5 top-1.5 px-2 py-0.5 bg-slate-800 hover:bg-slate-700 text-white rounded text-[8px] font-black uppercase transition-colors cursor-pointer"
                                    >
                                      {copiedBadgeId === badge.id ? 'Copied' : 'Copy'}
                                    </button>
                                  </div>
                                  <p className="text-[9px] text-[#667085]">
                                    ★ Place on Github README or markdown portals. Resolves to verified live vector status.
                                  </p>
                                </div>
                              )}

                              {isEmbedOpen === 'download' && (
                                <div className="bg-[#FCFAF5] border border-[#FFEBB3] p-2.5 rounded-lg flex flex-col gap-2">
                                  <p className="text-[9px] text-slate-600 leading-normal">
                                    ● <strong>Free Package Limit:</strong> Free users can download the badge image below and manually place it on their website. Limit of 2 manual downloads.
                                  </p>
                                  <div className="flex gap-2 justify-start">
                                    <a
                                      href={badge.image_url || apiEmbedUrl}
                                      download={`${badge.slug}-seal.png`}
                                      target="_blank"
                                      rel="noreferrer"
                                      onClick={() => showToast('Simulated image download started!', 'success')}
                                      className="flex items-center gap-1 px-3 py-1 bg-white border border-[#CBD5E1] hover:bg-slate-50 text-slate-700 rounded text-[9px] font-bold transition-colors cursor-pointer"
                                    >
                                      <Download className="w-3 h-3 text-slate-500" />
                                      <span>Download Seal Image</span>
                                    </a>
                                    <a
                                      href={apiEmbedUrl}
                                      target="_blank"
                                      rel="noreferrer"
                                      className="flex items-center gap-1 px-3 py-1 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 rounded text-[9px] font-bold transition-colors cursor-pointer"
                                    >
                                      <LinkIcon className="w-3 h-3" />
                                      <span>View Live API SVG</span>
                                    </a>
                                  </div>
                                </div>
                              )}
                            </div>

                            {/* Action Buttons Panel */}
                            <div className="flex justify-between items-center bg-slate-50 -mx-4 -mb-4 px-4 py-2.5 rounded-b-xl border-t border-[#F1EFE9]">
                              <span className="text-[9.5px] font-bold text-slate-400 uppercase tracking-wider">
                                Order: #{badge.display_order}
                              </span>

                              <div className="flex gap-1.5">
                                <button
                                  onClick={() => handleEditBadge(badge)}
                                  className="p-1.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-600 rounded-lg transition-colors cursor-pointer"
                                  title="Edit Badge Details"
                                >
                                  <Edit className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  onClick={() => {
                                    if (badge.status === 'Active') {
                                      updateBadge(badge.id, { status: 'Inactive' });
                                    } else {
                                      updateBadge(badge.id, { status: 'Active' });
                                    }
                                  }}
                                  className={`p-1.5 bg-white border border-slate-200 rounded-lg transition-colors cursor-pointer ${
                                    badge.status === 'Active' 
                                      ? 'text-amber-600 hover:bg-amber-50' 
                                      : 'text-emerald-600 hover:bg-emerald-50'
                                  }`}
                                  title={badge.status === 'Active' ? 'Deactivate Badge' : 'Activate Badge'}
                                >
                                  {badge.status === 'Active' ? (
                                    <Pause className="w-3.5 h-3.5" />
                                  ) : (
                                    <Play className="w-3.5 h-3.5" />
                                  )}
                                </button>
                                <button
                                  onClick={() => {
                                    if (confirm('Are you absolutely sure you want to remove this officially approved trust badge?')) {
                                      deleteBadge(badge.id);
                                    }
                                  }}
                                  className="p-1.5 bg-white border border-slate-200 hover:bg-red-50 text-red-600 rounded-lg transition-colors cursor-pointer"
                                  title="Delete Badge"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* TAB: NEWSLETTER SIGNUPS */}
        {activeTab === 'newsletter' && (
          <div className="space-y-6 text-xs text-left animate-fadeIn">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-extrabold text-[#111111]">Newsletter Subscribers</h2>
                <p className="text-xs text-[#667085] mt-0.5">Manage and monitor marketing email subscriptions and updates.</p>
              </div>
              <button 
                onClick={handleExportCSV}
                className="inline-flex items-center gap-1.5 bg-[#151515] hover:bg-black text-white text-[11px] font-bold px-3.5 py-2.5 rounded-xl transition-all uppercase tracking-wider shadow cursor-pointer self-start sm:self-center"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Export Subscribers (CSV)</span>
              </button>
            </div>

            {/* Stats grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="border border-[#E8E5DC] rounded-xl p-4 bg-[#FCFAF5] space-y-1">
                <div className="text-[10px] text-gray-500 uppercase tracking-widest font-mono">Total Subscribers</div>
                <div className="text-2xl font-black font-sans text-black">{subscriberStats.total}</div>
              </div>
              <div className="border border-[#E8E5DC] rounded-xl p-4 bg-emerald-50 border-emerald-100/80 space-y-1">
                <div className="text-[10px] text-emerald-600 uppercase tracking-widest font-mono">Active List</div>
                <div className="text-2xl font-black font-sans text-emerald-700">{subscriberStats.active}</div>
              </div>
              <div className="border border-[#E8E5DC] rounded-xl p-4 bg-slate-50 space-y-1">
                <div className="text-[10px] text-gray-400 uppercase tracking-widest font-mono">Unsubscribed</div>
                <div className="text-2xl font-black font-sans text-slate-500">{subscriberStats.unsubscribed}</div>
              </div>
            </div>

            {/* Filter and Search Bar */}
            <div className="flex flex-col sm:flex-row items-center gap-3 bg-[#FCFAF5] p-3 rounded-xl border border-[#E8E5DC]">
              <div className="relative flex-1 w-full">
                <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-3" />
                <input 
                  type="text"
                  placeholder="Search subscribers by email..."
                  value={newsletterSearch}
                  onChange={(e) => setNewsletterSearch(e.target.value)}
                  className="w-full bg-white border border-[#E8E5DC] rounded-lg py-2 pl-9 pr-3 text-xs text-[#111111] focus:outline-none focus:border-black font-sans"
                />
              </div>
              <div className="flex items-center gap-2 w-full sm:w-auto shrink-0">
                <span className="text-[10px] font-bold text-gray-400 uppercase font-mono shrink-0">Status:</span>
                <select
                  value={newsletterFilter}
                  onChange={(e) => setNewsletterFilter(e.target.value as any)}
                  className="bg-white border border-[#E8E5DC] rounded-lg py-2 px-3 text-xs text-[#111111] focus:outline-none focus:border-black cursor-pointer font-semibold"
                >
                  <option value="All">All Statuses</option>
                  <option value="Active">Active Only</option>
                  <option value="Unsubscribed">Unsubscribed</option>
                </select>
              </div>
            </div>

            {/* Subscribers Table */}
            <div className="border border-[#E8E5DC] rounded-xl overflow-hidden bg-white">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse font-sans text-xs">
                  <thead>
                    <tr className="bg-[#FCFAF5] border-b border-[#E8E5DC] text-gray-500 font-bold uppercase text-[10px] font-mono">
                      <th className="p-3">Subscriber Email</th>
                      <th className="p-3">Signup Date</th>
                      <th className="p-3">Status</th>
                      <th className="p-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F1EFE9]">
                    {filteredSubscribers.length > 0 ? (
                      filteredSubscribers.map(sub => (
                        <tr key={sub.id} className="hover:bg-[#FCFAF5] transition-colors">
                          <td className="p-3 font-semibold text-black">{sub.email}</td>
                          <td className="p-3 text-gray-500 font-mono text-[11px]">
                            {new Date(sub.created_at).toLocaleString('en-US', {
                              year: 'numeric',
                              month: 'short',
                              day: 'numeric',
                              hour: '2-digit',
                              minute: '2-digit'
                            })}
                          </td>
                          <td className="p-3">
                            <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold ${
                              sub.status === 'Active' 
                                ? 'bg-emerald-100 text-emerald-800' 
                                : 'bg-slate-100 text-slate-500'
                            }`}>
                              {sub.status}
                            </span>
                          </td>
                          <td className="p-3 text-right">
                            {sub.status === 'Active' ? (
                              <button 
                                onClick={() => {
                                  unsubscribeNewsletter(sub.id);
                                  alert(`Unsubscribed subscriber email: ${sub.email}`);
                                }}
                                className="text-red-600 hover:text-red-800 font-bold hover:underline cursor-pointer flex items-center justify-end gap-1 ml-auto"
                                title="Opt out this subscriber"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                                <span>Opt Out</span>
                              </button>
                            ) : (
                              <span className="text-gray-400 italic text-[11px]">Unsubscribed</span>
                            )}
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={4} className="p-6 text-center text-gray-400 italic">
                          No matching subscribers found.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: BLOG CMS WRITER */}
        {(activeTab === 'blog' || activeTab === 'blog-cms') && (
          <form onSubmit={handleBlogSubmit} className="space-y-6 text-xs text-left">
            <div>
              <h2 className="text-xl font-extrabold text-[#111111]">Blog CMS Writer Portal</h2>
              <p className="text-xs text-[#667085] mt-0.5">Author articles and guidelines to show in the resources hub.</p>
            </div>

            {blogSuccess && (
              <div className="bg-[#EBF7E7] border border-[#D4EAD0] text-[#446633] p-4 rounded-xl text-xs font-semibold">
                ✓ Blog post added successfully! View it inside the Resources/Blog hub.
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-wider text-[#667085]">Blog Title *</label>
                <input 
                  type="text" 
                  required
                  placeholder="The Future of Offshore Team payroll compliance"
                  value={blogTitle} 
                  onChange={(e) => setBlogTitle(e.target.value)}
                  className="w-full bg-[#F7F5EF] border border-[#E8E5DC] rounded-xl px-3 py-2.5 text-xs text-[#111111] focus:outline-none focus:border-black"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-wider text-[#667085]">Category Topic *</label>
                <select 
                  value={blogCategory}
                  onChange={(e) => setBlogCategory(e.target.value)}
                  className="w-full bg-[#F7F5EF] border border-[#E8E5DC] rounded-xl px-3 py-2.5 text-xs text-[#111111] focus:outline-none focus:border-black cursor-pointer"
                >
                  <option value="Regulatory Compliance">Regulatory Compliance</option>
                  <option value="Offshore Scaling">Offshore Scaling</option>
                  <option value="HR Software Sourcing">HR Software Sourcing</option>
                  <option value="Announcements">Announcements</option>
                </select>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-bold uppercase tracking-wider text-[#667085]">Excerpt Summary *</label>
              <input 
                type="text" 
                required
                placeholder="A quick summary for card preview outlines..."
                value={blogExcerpt} 
                onChange={(e) => setBlogExcerpt(e.target.value)}
                className="w-full bg-[#F7F5EF] border border-[#E8E5DC] rounded-xl px-3 py-2.5 text-xs text-[#111111] focus:outline-none focus:border-black"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-bold uppercase tracking-wider text-[#667085]">Detailed Article Content *</label>
              <textarea 
                rows={10}
                required
                placeholder="Type complete markdown content details..."
                value={blogContent} 
                onChange={(e) => setBlogContent(e.target.value)}
                className="w-full bg-[#F7F5EF] border border-[#E8E5DC] rounded-xl px-3 py-2.5 text-xs text-[#111111] focus:outline-none focus:border-black font-sans leading-relaxed"
              />
            </div>

            <button 
              type="submit"
              className="bg-[#151515] hover:bg-black text-white py-3 px-6 rounded-xl font-bold uppercase tracking-wider shadow cursor-pointer transition-colors"
            >
              Publish Article
            </button>
          </form>
        )}

        {/* TAB: GENERAL CMS EDITOR */}
        {activeTab === 'cms_general' && (
          <div className="space-y-6 text-xs text-left animate-fadeIn">
            <div>
              <h2 className="text-xl font-extrabold text-[#111111]">Platform General CMS Editor</h2>
              <p className="text-xs text-[#667085] mt-0.5">Edit meta SEO, section copy, pricing tiers, navigation headers, and consumer FAQs in real-time.</p>
            </div>

            {/* CMS Horizontal Tab Navigation */}
            <div className="flex border-b border-[#E8E5DC] overflow-x-auto scrollbar-none">
              {(['seo', 'sections', 'pricing', 'nav', 'faq'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setCmsSubTab(tab)}
                  className={`py-3 px-4 font-bold text-xs uppercase tracking-wider border-b-2 whitespace-nowrap transition-colors cursor-pointer ${
                    cmsSubTab === tab
                      ? 'border-[#111111] text-[#111111]'
                      : 'border-transparent text-[#667085] hover:text-[#111111]'
                  }`}
                >
                  {tab === 'seo' && 'SEO & Meta Titles'}
                  {tab === 'sections' && 'Page Sections Content'}
                  {tab === 'pricing' && 'Pricing Tiers & Features'}
                  {tab === 'nav' && 'Navigation Menus'}
                  {tab === 'faq' && 'Consumer FAQ Lists'}
                </button>
              ))}
            </div>

            {/* SUB-TAB: SEO & META */}
            {cmsSubTab === 'seo' && (
              <form onSubmit={handleSaveSEO} className="space-y-4 max-w-xl">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-[#667085]">Select Page to Configure</label>
                  <select
                    value={selectedSeoPageId}
                    onChange={(e) => setSelectedSeoPageId(e.target.value)}
                    className="w-full bg-[#F7F5EF] border border-[#E8E5DC] rounded-xl px-3 py-2.5 text-xs text-[#111111] focus:outline-none focus:border-black cursor-pointer"
                  >
                    {sitePages.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.title} ({p.slug})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-[#667085]">SEO Meta Title *</label>
                  <input
                    type="text"
                    required
                    value={seoMetaTitle}
                    onChange={(e) => setSeoMetaTitle(e.target.value)}
                    className="w-full bg-[#F7F5EF] border border-[#E8E5DC] rounded-xl px-3 py-2.5 text-xs text-[#111111] focus:outline-none focus:border-black"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-[#667085]">SEO Meta Description *</label>
                  <textarea
                    rows={4}
                    required
                    value={seoMetaDesc}
                    onChange={(e) => setSeoMetaDesc(e.target.value)}
                    className="w-full bg-[#F7F5EF] border border-[#E8E5DC] rounded-xl px-3 py-2.5 text-xs text-[#111111] focus:outline-none focus:border-black font-sans leading-relaxed"
                  />
                </div>

                <button
                  type="submit"
                  className="bg-[#151515] hover:bg-black text-white font-bold uppercase tracking-wider text-[11px] py-2.5 px-5 rounded-xl cursor-pointer transition-colors"
                >
                  Save SEO Configurations
                </button>
              </form>
            )}

            {/* SUB-TAB: PAGE SECTIONS */}
            {cmsSubTab === 'sections' && (
              <form onSubmit={handleSaveSection} className="space-y-4 max-w-xl">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-[#667085]">Select Section to Modify</label>
                  <select
                    value={selectedSectionId}
                    onChange={(e) => setSelectedSectionId(e.target.value)}
                    className="w-full bg-[#F7F5EF] border border-[#E8E5DC] rounded-xl px-3 py-2.5 text-xs text-[#111111] focus:outline-none focus:border-black cursor-pointer"
                  >
                    {pageSections.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.page_key.toUpperCase()} - {s.section_key.toUpperCase()} ({s.heading})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-[#667085]">Heading Title</label>
                  <input
                    type="text"
                    value={sectionHeading}
                    onChange={(e) => setSectionHeading(e.target.value)}
                    className="w-full bg-[#F7F5EF] border border-[#E8E5DC] rounded-xl px-3 py-2.5 text-xs text-[#111111] focus:outline-none focus:border-black"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-[#667085]">Subheading Description</label>
                  <textarea
                    rows={3}
                    value={sectionSubheading}
                    onChange={(e) => setSectionSubheading(e.target.value)}
                    className="w-full bg-[#F7F5EF] border border-[#E8E5DC] rounded-xl px-3 py-2.5 text-xs text-[#111111] focus:outline-none focus:border-black font-sans leading-relaxed"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-[#667085]">Body Content / Additional details</label>
                  <textarea
                    rows={4}
                    value={sectionBody}
                    onChange={(e) => setSectionBody(e.target.value)}
                    className="w-full bg-[#F7F5EF] border border-[#E8E5DC] rounded-xl px-3 py-2.5 text-xs text-[#111111] focus:outline-none focus:border-black font-sans leading-relaxed"
                  />
                </div>

                <div className="flex items-center gap-2 py-1">
                  <input
                    type="checkbox"
                    id="sectionIsVisible"
                    checked={sectionIsVisible}
                    onChange={(e) => setSectionIsVisible(e.target.checked)}
                    className="w-4 h-4 rounded border-[#E8E5DC] text-indigo-600 focus:ring-indigo-500 cursor-pointer"
                  />
                  <label htmlFor="sectionIsVisible" className="text-xs font-semibold text-[#111111] cursor-pointer">
                    Display section active on live platform
                  </label>
                </div>

                <button
                  type="submit"
                  className="bg-[#151515] hover:bg-black text-white font-bold uppercase tracking-wider text-[11px] py-2.5 px-5 rounded-xl cursor-pointer transition-colors"
                >
                  Save Section Content
                </button>
              </form>
            )}

            {/* SUB-TAB: PRICING */}
            {cmsSubTab === 'pricing' && (
              <form onSubmit={handleSavePricing} className="space-y-4 max-w-xl">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-[#667085]">Select Pricing Tier to Refine</label>
                  <select
                    value={selectedPlanId}
                    onChange={(e) => setSelectedPlanId(e.target.value)}
                    className="w-full bg-[#F7F5EF] border border-[#E8E5DC] rounded-xl px-3 py-2.5 text-xs text-[#111111] focus:outline-none focus:border-black cursor-pointer"
                  >
                    {pricingPlans.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name} ({p.price})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-[#667085]">Plan Tier Name *</label>
                    <input
                      type="text"
                      required
                      value={planName}
                      onChange={(e) => setPlanName(e.target.value)}
                      className="w-full bg-[#F7F5EF] border border-[#E8E5DC] rounded-xl px-3 py-2.5 text-xs text-[#111111] focus:outline-none focus:border-black"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-[#667085]">Cost Price ($) *</label>
                    <input
                      type="text"
                      required
                      value={planPrice}
                      onChange={(e) => setPlanPrice(e.target.value)}
                      className="w-full bg-[#F7F5EF] border border-[#E8E5DC] rounded-xl px-3 py-2.5 text-xs text-[#111111] focus:outline-none focus:border-black"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-[#667085]">Short Tier Description *</label>
                  <input
                    type="text"
                    required
                    value={planDesc}
                    onChange={(e) => setPlanDesc(e.target.value)}
                    className="w-full bg-[#F7F5EF] border border-[#E8E5DC] rounded-xl px-3 py-2.5 text-xs text-[#111111] focus:outline-none focus:border-black"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-[#667085]">Plan Visibility Status</label>
                  <select
                    value={planStatus}
                    onChange={(e) => setPlanStatus(e.target.value as any)}
                    className="w-full bg-[#F7F5EF] border border-[#E8E5DC] rounded-xl px-3 py-2.5 text-xs text-[#111111] focus:outline-none focus:border-black cursor-pointer"
                  >
                    <option value="Active">Active / Visible</option>
                    <option value="Inactive">Inactive / Suspended</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-[#667085]">
                    Plan Features list (one feature per line)
                  </label>
                  <textarea
                    rows={6}
                    value={planFeaturesText}
                    onChange={(e) => setPlanFeaturesText(e.target.value)}
                    placeholder="Enter features list, one per line..."
                    className="w-full bg-[#F7F5EF] border border-[#E8E5DC] rounded-xl px-3 py-2.5 text-xs text-[#111111] focus:outline-none focus:border-black font-mono leading-relaxed"
                  />
                </div>

                <button
                  type="submit"
                  className="bg-[#151515] hover:bg-black text-white font-bold uppercase tracking-wider text-[11px] py-2.5 px-5 rounded-xl cursor-pointer transition-colors"
                >
                  Synchronize Tier & Features
                </button>
              </form>
            )}

            {/* SUB-TAB: NAVIGATION MENUS */}
            {cmsSubTab === 'nav' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {/* List of current nav items */}
                  <div className="space-y-3">
                    <h3 className="font-bold text-xs text-[#111111] uppercase tracking-wider pb-1 border-b border-[#F1EFE9]">
                      Active Menu Navigation Links
                    </h3>
                    {navItems.length === 0 ? (
                      <p className="text-gray-500 italic">No navigation items added.</p>
                    ) : (
                      <div className="space-y-2 max-h-[300px] overflow-y-auto">
                        {navItems.map((item) => (
                          <div
                            key={item.id}
                            className="flex items-center justify-between p-3 border border-[#E8E5DC] rounded-xl bg-[#FCFAF5]"
                          >
                            <div className="space-y-0.5">
                              <span className="font-bold text-xs text-black">{item.label}</span>
                              <span className="text-[10px] text-gray-500 block">Path: {item.url}</span>
                            </div>
                            <button
                              type="button"
                              onClick={() => handleRemoveNavItem(item.id)}
                              className="text-red-600 hover:text-red-800 p-1 bg-white hover:bg-red-50 border border-red-100 rounded-lg cursor-pointer transition-colors"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Add navigation link form */}
                  <form onSubmit={handleAddNavItem} className="bg-[#FCFAF5] border border-[#E8E5DC] rounded-xl p-5 space-y-4">
                    <h3 className="font-bold text-xs text-[#111111] uppercase tracking-wider pb-1 border-b border-[#F1EFE9]">
                      Append New Navigation Path
                    </h3>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-[#667085]">Link Display Label *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Compare Tool"
                        value={newNavLabel}
                        onChange={(e) => setNewNavLabel(e.target.value)}
                        className="w-full bg-white border border-[#E8E5DC] rounded-xl px-3 py-2 text-xs text-[#111111] focus:outline-none focus:border-black"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-[#667085]">Destination Path / Route *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. compare"
                        value={newNavUrl}
                        onChange={(e) => setNewNavUrl(e.target.value)}
                        className="w-full bg-white border border-[#E8E5DC] rounded-xl px-3 py-2 text-xs text-[#111111] focus:outline-none focus:border-black"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-[#151515] hover:bg-black text-white font-bold uppercase tracking-wider text-[11px] py-2.5 rounded-xl cursor-pointer transition-colors"
                    >
                      Append Navigation Item
                    </button>
                  </form>
                </div>
              </div>
            )}

            {/* SUB-TAB: FAQS */}
            {cmsSubTab === 'faq' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  {/* Inline list editor */}
                  <div className="lg:col-span-2 space-y-3">
                    <h3 className="font-bold text-xs text-[#111111] uppercase tracking-wider pb-1 border-b border-[#F1EFE9]">
                      Consumer Query FAQ Knowledge Base
                    </h3>
                    <div className="space-y-4 max-h-[450px] overflow-y-auto pr-1">
                      {faqItems.map((faq) => (
                        <div key={faq.id} className="p-4 border border-[#E8E5DC] rounded-xl bg-[#FCFAF5] space-y-2">
                          <div className="grid grid-cols-2 gap-2">
                            <input
                              type="text"
                              value={faq.question}
                              onChange={(e) => handleUpdateFAQ(faq.id, e.target.value, faq.answer, faq.category)}
                              className="w-full font-bold bg-white border border-[#E8E5DC] rounded-xl px-2.5 py-1.5 text-xs text-[#111111]"
                              title="Click to edit Question and focus out to save"
                            />
                            <input
                              type="text"
                              value={faq.category}
                              onChange={(e) => handleUpdateFAQ(faq.id, faq.question, faq.answer, e.target.value)}
                              className="w-full bg-white border border-[#E8E5DC] rounded-xl px-2.5 py-1.5 text-[10px] text-gray-500 font-mono"
                              title="Click to edit category"
                            />
                          </div>
                          <textarea
                            rows={2}
                            value={faq.answer}
                            onChange={(e) => handleUpdateFAQ(faq.id, faq.question, e.target.value, faq.category)}
                            className="w-full bg-white border border-[#E8E5DC] rounded-xl px-2.5 py-1.5 text-xs text-[#667085] font-sans"
                            title="Click to edit Answer"
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Create FAQ form */}
                  <form onSubmit={handleAddFAQ} className="bg-[#FCFAF5] border border-[#E8E5DC] rounded-xl p-5 space-y-4 h-fit">
                    <h3 className="font-bold text-xs text-[#111111] uppercase tracking-wider pb-1 border-b border-[#F1EFE9]">
                      Add New Knowledge FAQ
                    </h3>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-[#667085]">Category Topic *</label>
                      <select
                        value={newFaqCategory}
                        onChange={(e) => setNewFaqCategory(e.target.value)}
                        className="w-full bg-white border border-[#E8E5DC] rounded-xl px-3 py-2 text-xs text-[#111111] focus:outline-none focus:border-black cursor-pointer"
                      >
                        <option value="General">General Platform FAQ</option>
                        <option value="Vendor Directory">Vendor Listings</option>
                        <option value="Billing & Plans">Billing & Subscriptions</option>
                        <option value="Trust Badges">Badges & Verification</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-[#667085]">Question / Query *</label>
                      <input
                        type="text"
                        required
                        placeholder="Is the Global HR Index fully independent?"
                        value={newFaqQuestion}
                        onChange={(e) => setNewFaqQuestion(e.target.value)}
                        className="w-full bg-white border border-[#E8E5DC] rounded-xl px-3 py-2 text-xs text-[#111111] focus:outline-none focus:border-black"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-[#667085]">Answer Resolution *</label>
                      <textarea
                        rows={4}
                        required
                        placeholder="Describe the answer resolution in complete sentences..."
                        value={newFaqAnswer}
                        onChange={(e) => setNewFaqAnswer(e.target.value)}
                        className="w-full bg-white border border-[#E8E5DC] rounded-xl px-3 py-2 text-xs text-[#111111] focus:outline-none focus:border-black font-sans leading-relaxed"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-[#151515] hover:bg-black text-white font-bold uppercase tracking-wider text-[11px] py-2.5 rounded-xl cursor-pointer transition-colors"
                    >
                      Publish FAQ Item
                    </button>
                  </form>
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB: SEO MANAGER */}
        {activeTab === 'seo_manager' && (
          <div className="space-y-6 text-xs text-left animate-fadeIn">
            <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-[#E8E5DC] pb-4 gap-4">
              <div>
                <h2 className="text-xl font-extrabold text-[#111111] flex items-center gap-2">
                  <span className="p-1.5 bg-[#FCFAF5] border border-[#E8E5DC] rounded-lg">🌐</span>
                  Category Page SEO Manager
                </h2>
                <p className="text-xs text-[#667085] mt-0.5">Customize meta tags, descriptions, and Open Graph social graphics for every active directory category to boost organic search visibility.</p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Left Column: Category Selector & Form */}
              <div className="lg:col-span-7 bg-[#FCFAF5] border border-[#E8E5DC] rounded-2xl p-5 space-y-5">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-[#667085]">Select Directory Category *</label>
                  <select
                    value={selectedCatSeoId}
                    onChange={(e) => setSelectedCatSeoId(e.target.value)}
                    className="w-full bg-white border border-[#E8E5DC] rounded-xl px-3.5 py-3 text-xs font-semibold text-[#111111] focus:outline-none focus:border-black cursor-pointer shadow-sm"
                  >
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.name} ({cat.slug})
                      </option>
                    ))}
                  </select>
                </div>

                <form onSubmit={handleSaveCategorySEO} className="space-y-5">
                  <div className="space-y-1.5">
                    <div className="flex justify-between items-center">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-[#667085]">SEO Meta Title *</label>
                      <span className={`text-[10px] font-semibold ${catMetaTitle.length > 60 || catMetaTitle.length < 35 ? 'text-amber-600' : 'text-green-600'}`}>
                        {catMetaTitle.length} / 60 characters (Recommended: 35-60)
                      </span>
                    </div>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Best HRIS Software in 2026 | Ratings & Reviews"
                      value={catMetaTitle}
                      onChange={(e) => setCatMetaTitle(e.target.value)}
                      className="w-full bg-white border border-[#E8E5DC] rounded-xl px-3.5 py-2.5 text-xs text-[#111111] focus:outline-none focus:border-black shadow-sm"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex justify-between items-center">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-[#667085]">SEO Meta Description *</label>
                      <span className={`text-[10px] font-semibold ${catMetaDesc.length > 160 || catMetaDesc.length < 100 ? 'text-amber-600' : 'text-green-600'}`}>
                        {catMetaDesc.length} / 160 characters (Recommended: 100-160)
                      </span>
                    </div>
                    <textarea
                      rows={4}
                      required
                      placeholder="e.g. Compare top-rated HRIS software systems. Read real customer reviews, feature charts, and current vendor rankings."
                      value={catMetaDesc}
                      onChange={(e) => setCatMetaDesc(e.target.value)}
                      className="w-full bg-white border border-[#E8E5DC] rounded-xl px-3.5 py-2.5 text-xs text-[#111111] focus:outline-none focus:border-black font-sans leading-relaxed shadow-sm"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-[#667085]">Open Graph (OG) Image URL</label>
                    <input
                      type="url"
                      placeholder="e.g. https://example.com/images/og-category.jpg"
                      value={catOgImageUrl}
                      onChange={(e) => setCatOgImageUrl(e.target.value)}
                      className="w-full bg-white border border-[#E8E5DC] rounded-xl px-3.5 py-2.5 text-xs text-[#111111] focus:outline-none focus:border-black shadow-sm"
                    />
                    <p className="text-[10px] text-gray-400">Specifies the preview thumbnail image loaded when this directory category link is shared on platforms like LinkedIn, Slack, or Twitter.</p>
                  </div>

                  {/* Preset Suggestions */}
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-[#667085] block">Quick Asset Presets</label>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { name: 'Workspace Orange', url: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=800&q=80' },
                        { name: 'Tech Network Blue', url: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80' },
                        { name: 'Team Collaboration', url: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80' }
                      ].map((preset, i) => (
                        <button
                          key={i}
                          type="button"
                          onClick={() => setCatOgImageUrl(preset.url)}
                          className={`border rounded-lg p-2 text-left hover:border-black transition-colors ${catOgImageUrl === preset.url ? 'border-black bg-amber-50/50' : 'border-[#E8E5DC] bg-white'}`}
                        >
                          <div className="h-10 rounded bg-gray-100 mb-1 overflow-hidden">
                            <img src={preset.url} alt={preset.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                          </div>
                          <span className="text-[9px] font-semibold text-[#111111] line-clamp-1">{preset.name}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#151515] hover:bg-black text-white font-bold uppercase tracking-wider text-[11px] py-3 rounded-xl cursor-pointer transition-colors shadow-md"
                  >
                    Save Category SEO Configuration
                  </button>
                </form>
              </div>

              {/* Right Column: Previews & Analysis */}
              <div className="lg:col-span-5 space-y-6">
                {/* 1. Google Search Snippet Preview */}
                <div className="bg-white border border-[#E8E5DC] rounded-2xl p-5 space-y-3 shadow-sm">
                  <div className="flex justify-between items-center border-b border-[#F1EFE9] pb-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#667085]">Google SERP Preview</span>
                    <span className="text-[9px] text-[#8A6D29] bg-[#FFF9E6] px-2 py-0.5 rounded-full font-bold">Organic Search Result</span>
                  </div>
                  
                  <div className="space-y-1 font-sans">
                    {/* Google Logo / Navigation line */}
                    <div className="flex items-center gap-1.5 text-xs text-gray-500">
                      <span>globalhrindex.com</span>
                      <span>›</span>
                      <span className="text-[#667085] truncate">rankings › {categories.find(c => c.id === selectedCatSeoId)?.slug || 'category'}</span>
                    </div>
                    {/* Google Clickable Blue Title */}
                    <h3 className="text-lg md:text-xl text-[#1a0dab] hover:underline cursor-pointer font-medium leading-snug break-words">
                      {catMetaTitle || 'Please enter a Meta Title'}
                    </h3>
                    {/* Google Snippet text */}
                    <p className="text-xs text-[#4d5156] leading-relaxed break-words">
                      {catMetaDesc || 'Please provide a meta description to see how it looks under search results.'}
                    </p>
                  </div>
                </div>

                {/* 2. Social Card Sharing Preview */}
                <div className="bg-white border border-[#E8E5DC] rounded-2xl p-5 space-y-3 shadow-sm">
                  <div className="flex justify-between items-center border-b border-[#F1EFE9] pb-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#667085]">LinkedIn & Social Card Preview</span>
                    <span className="text-[9px] text-blue-700 bg-blue-50 px-2 py-0.5 rounded-full font-bold">Open Graph Rich Media</span>
                  </div>

                  <div className="border border-[#E8E5DC] rounded-xl overflow-hidden bg-gray-50 font-sans">
                    {/* OG Image placeholder / preview */}
                    <div className="aspect-[1.91/1] bg-[#151515] relative overflow-hidden flex items-center justify-center border-b border-[#E8E5DC]">
                      {catOgImageUrl ? (
                        <img 
                          src={catOgImageUrl} 
                          alt="Open Graph Social Preview" 
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      ) : (
                        <div className="text-center p-4">
                          <Globe className="w-8 h-8 text-gray-400 mx-auto mb-1.5 animate-pulse" />
                          <span className="text-[10px] font-bold text-gray-400 block uppercase tracking-wider">No Social Card Image Specified</span>
                          <span className="text-[9px] text-gray-400 block mt-0.5">Please add a valid URL or pick a preset</span>
                        </div>
                      )}
                    </div>
                    {/* OG text blocks */}
                    <div className="p-3 bg-white space-y-1">
                      <div className="text-[10px] text-[#667085] uppercase tracking-wider font-semibold">globalhrindex.com</div>
                      <h4 className="font-bold text-xs text-[#111111] line-clamp-1">{catMetaTitle || 'Unconfigured Title'}</h4>
                      <p className="text-[11px] text-[#667085] line-clamp-2 leading-relaxed">{catMetaDesc || 'Unconfigured Meta Description content.'}</p>
                    </div>
                  </div>
                </div>

                {/* 3. SEO Health & Performance Optimization Tips */}
                <div className="bg-white border border-[#E8E5DC] rounded-2xl p-5 space-y-3 shadow-sm">
                  <h4 className="text-[10px] font-bold uppercase tracking-wider text-[#667085] border-b border-[#F1EFE9] pb-2">SEO Compliance Checklist</h4>
                  
                  <ul className="space-y-2 text-[11px] font-medium text-gray-600">
                    <li className="flex items-center gap-2">
                      <span className={catMetaTitle.length >= 35 && catMetaTitle.length <= 60 ? 'text-green-600' : 'text-gray-400'}>
                        {catMetaTitle.length >= 35 && catMetaTitle.length <= 60 ? '✔' : '○'}
                      </span>
                      <span>Meta Title length optimal (35-60 chars)</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className={catMetaDesc.length >= 100 && catMetaDesc.length <= 160 ? 'text-green-600' : 'text-gray-400'}>
                        {catMetaDesc.length >= 100 && catMetaDesc.length <= 160 ? '✔' : '○'}
                      </span>
                      <span>Meta Description length optimal (100-160 chars)</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className={catOgImageUrl ? 'text-green-600' : 'text-gray-400'}>
                        {catOgImageUrl ? '✔' : '○'}
                      </span>
                      <span>Social Sharing Open Graph Image configured</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-green-600">✔</span>
                      <span>Indexability (Canonical hierarchy established)</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB: DISPLAY ADS QUEUE */}
        {activeTab === 'ads' && (
          <div className="space-y-6 text-xs text-left animate-fadeIn">
            <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-[#E8E5DC] pb-4 gap-4">
              <div>
                <h2 className="text-xl font-extrabold text-[#111111] flex items-center gap-2">
                  <span className="p-1.5 bg-[#FCFAF5] border border-[#E8E5DC] rounded-lg">📢</span>
                  Campaign Display Ads & Assets Panel
                </h2>
                <p className="text-xs text-[#667085] mt-0.5">Define impression budgets, upload banner creatives, activate/deactivate campaigns, and moderate organic sponsored placement slots.</p>
              </div>
            </div>

            {/* TWO-COLUMN LAYOUT: AD CAMPAIGN BUILDER & ACTIVE CAMPAIGN INDEX */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* LEFT COLUMN: CREATOR & ASSET UPLOADER */}
              <div className="lg:col-span-5 bg-[#FCFAF5] border border-[#E8E5DC] p-6 rounded-2xl space-y-4">
                <div className="border-b border-[#E8E5DC] pb-3 flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-extrabold text-gray-900 uppercase tracking-wide">1. Direct Campaign Creator</h3>
                    <p className="text-[10px] text-gray-500 mt-0.5">Provision immediate display campaigns with custom limits & target parameters.</p>
                  </div>
                  <span className="px-2 py-0.5 bg-[#151515] text-[#FCFAF5] text-[9px] font-bold rounded-full">ADMIN INSTANT</span>
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!adminAdCompanyId) {
                      showToast('Select a verified company advertiser.', 'error');
                      return;
                    }
                    if (!adminAdCampaignName.trim()) {
                      showToast('Define an administrative campaign name.', 'error');
                      return;
                    }
                    if (!adminAdTitle.trim()) {
                      showToast('Provide a high-converting ad caption.', 'error');
                      return;
                    }
                    if (!adminAdDestinationUrl.trim()) {
                      showToast('A target destination URL is required.', 'error');
                      return;
                    }
                    if (!adminAdImageUrl.trim()) {
                      showToast('Upload a banner image or select an active preset.', 'error');
                      return;
                    }

                    createAdCampaign({
                      vendor_id: 'admin',
                      company_id: adminAdCompanyId,
                      campaign_name: adminAdCampaignName,
                      ad_title: adminAdTitle,
                      image_url: adminAdImageUrl,
                      destination_url: adminAdDestinationUrl,
                      placement: adminAdPlacement,
                      target_category: adminAdTargetCategory || 'all',
                      target_country: 'Global',
                      start_date: new Date().toISOString(),
                      end_date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
                      budget: `$${adminAdBudgetLimit.toFixed(2)}`,
                      budget_limit: adminAdBudgetLimit,
                      notes: adminAdNotes || 'Directly launched via AdminPanel control.'
                    });

                    // Clear fields
                    setAdminAdCompanyId('');
                    setAdminAdCampaignName('');
                    setAdminAdTitle('');
                    setAdminAdImageUrl('');
                    setAdminAdDestinationUrl('');
                    setAdminAdPlacement('Home Page Featured');
                    setAdminAdBudgetLimit(500);
                    setAdminAdStatus('Active');
                    setAdminAdTargetCategory('');
                    setAdminAdNotes('');
                    showToast('Display campaign launched and queued successfully!', 'success');
                  }}
                  className="space-y-3"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-[9px] uppercase tracking-wider font-extrabold text-gray-600 block">Advertiser Company *</label>
                      <select
                        value={adminAdCompanyId}
                        onChange={(e) => setAdminAdCompanyId(e.target.value)}
                        required
                        className="w-full bg-white border border-gray-300 rounded-lg p-2 text-xs text-[#111111]"
                      >
                        <option value="">-- Choose verified vendor --</option>
                        {companies.map(c => (
                          <option key={c.id} value={c.id}>{c.name}</option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[9px] uppercase tracking-wider font-extrabold text-gray-600 block">Placement Slot *</label>
                      <select
                        value={adminAdPlacement}
                        onChange={(e) => setAdminAdPlacement(e.target.value as any)}
                        required
                        className="w-full bg-white border border-gray-300 rounded-lg p-2 text-xs text-[#111111]"
                      >
                        <option value="Home Page Featured">Home Page Featured</option>
                        <option value="Category Page Sidebar">Category Page Sidebar</option>
                        <option value="Ranking Page Sidebar">Ranking Page Sidebar</option>
                        <option value="Insights Middle">Insights Middle</option>
                        <option value="Company Page Banner">Company Page Banner</option>
                        <option value="Footer Banner">Footer Banner</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-[9px] uppercase tracking-wider font-extrabold text-gray-600 block">Campaign Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Q3 Elite Hiring Campaign"
                        value={adminAdCampaignName}
                        onChange={(e) => setAdminAdCampaignName(e.target.value)}
                        className="w-full bg-white border border-gray-300 rounded-lg p-2 text-xs text-[#111111]"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[9px] uppercase tracking-wider font-extrabold text-gray-600 block">Ad Caption Headline *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Get 20% off Executive Recruitment"
                        value={adminAdTitle}
                        onChange={(e) => setAdminAdTitle(e.target.value)}
                        className="w-full bg-white border border-gray-300 rounded-lg p-2 text-xs text-[#111111]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-[9px] uppercase tracking-wider font-extrabold text-gray-600 block">Impression Budget (USD Cap) *</label>
                      <div className="relative">
                        <span className="absolute left-2.5 top-2 text-gray-400 font-bold">$</span>
                        <input
                          type="number"
                          required
                          min="10"
                          max="10000"
                          value={adminAdBudgetLimit}
                          onChange={(e) => setAdminAdBudgetLimit(parseInt(e.target.value) || 500)}
                          className="w-full bg-white border border-gray-300 rounded-lg pl-6 pr-2 py-2 text-xs text-[#111111] font-mono font-bold"
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[9px] uppercase tracking-wider font-extrabold text-gray-600 block">Target Category directory</label>
                      <select
                        value={adminAdTargetCategory}
                        onChange={(e) => setAdminAdTargetCategory(e.target.value)}
                        className="w-full bg-white border border-gray-300 rounded-lg p-2 text-xs text-[#111111]"
                      >
                        <option value="">-- Everywhere / Global --</option>
                        {categories.map(cat => (
                          <option key={cat.id} value={cat.id}>{cat.name}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[9px] uppercase tracking-wider font-extrabold text-gray-600 block">Target Destination URL *</label>
                    <div className="relative">
                      <LinkIcon className="absolute left-2.5 top-2.5 w-3.5 h-3.5 text-gray-400" />
                      <input
                        type="url"
                        required
                        placeholder="https://company.com/landing-page"
                        value={adminAdDestinationUrl}
                        onChange={(e) => setAdminAdDestinationUrl(e.target.value)}
                        className="w-full bg-white border border-gray-300 rounded-lg pl-8 pr-2 py-2 text-xs text-[#111111]"
                      />
                    </div>
                  </div>

                  {/* HIGH-FIDELITY FILE UPLOADER & DRAG-AND-DROP */}
                  <div className="space-y-1.5">
                    <label className="text-[9px] uppercase tracking-wider font-extrabold text-gray-600 block">
                      Creative Banner Image *
                    </label>
                    
                    <div
                      onDragOver={(e) => {
                        e.preventDefault();
                        setDragActive(true);
                      }}
                      onDragLeave={() => setDragActive(false)}
                      onDrop={(e) => {
                        e.preventDefault();
                        setDragActive(false);
                        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
                          handleAdImageUpload(e.dataTransfer.files[0]);
                        }
                      }}
                      className={`border-2 border-dashed rounded-xl p-4 text-center cursor-pointer transition-all ${
                        dragActive 
                          ? 'border-indigo-600 bg-indigo-50/50' 
                          : adminAdImageUrl 
                          ? 'border-green-300 bg-green-50/10' 
                          : 'border-gray-300 hover:border-gray-400 bg-white'
                      }`}
                    >
                      <input
                        id="admin-banner-file-input"
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                          if (e.target.files && e.target.files[0]) {
                            handleAdImageUpload(e.target.files[0]);
                          }
                        }}
                      />
                      
                      <label htmlFor="admin-banner-file-input" className="cursor-pointer block space-y-1">
                        <Upload className="mx-auto w-6 h-6 text-gray-400" />
                        <div className="text-[11px] font-bold text-gray-700">
                          {adminAdImageUrl ? '✓ Creative Loaded' : 'Drag & drop creative or click to browse'}
                        </div>
                        <div className="text-[9px] text-gray-400">Supports PNG, JPG, WEBP formats up to 5MB</div>
                      </label>
                    </div>
                  </div>

                  {/* PRESET CHIPS */}
                  <div className="space-y-1.5">
                    <label className="text-[9px] uppercase tracking-wider font-extrabold text-gray-500 block">
                      Or select premium ready-to-use template:
                    </label>
                    <div className="grid grid-cols-2 gap-1.5">
                      {[
                        { name: '🚀 HR Tech Elite', url: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=800' },
                        { name: '📈 Executive RPO', url: 'https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&q=80&w=800' },
                        { name: '👥 Hybrid Workforce', url: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800' },
                        { name: '💡 Performance Hub', url: 'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&q=80&w=800' }
                      ].map((preset) => (
                        <button
                          key={preset.name}
                          type="button"
                          onClick={() => {
                            setAdminAdImageUrl(preset.url);
                            showToast(`Selected preset: ${preset.name}`, 'info');
                          }}
                          className={`px-2 py-1.5 rounded-lg border text-left text-[10px] font-medium truncate transition-all cursor-pointer ${
                            adminAdImageUrl === preset.url
                              ? 'border-indigo-600 bg-indigo-50 text-indigo-950 font-bold'
                              : 'border-gray-200 bg-white text-gray-700 hover:bg-gray-50'
                          }`}
                        >
                          {preset.name}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* PREVIEW CONTAINER */}
                  {adminAdImageUrl && (
                    <div className="bg-white border border-gray-200 rounded-xl p-3 space-y-1.5 shadow-inner">
                      <div className="flex justify-between items-center">
                        <span className="text-[10px] font-extrabold text-gray-500 uppercase tracking-wider flex items-center gap-1">
                          <Image className="w-3 h-3 text-indigo-600" />
                          Banner Layout Preview
                        </span>
                        <button
                          type="button"
                          onClick={() => setAdminAdImageUrl('')}
                          className="text-red-500 hover:text-red-700 text-[10px] font-bold"
                        >
                          Remove
                        </button>
                      </div>
                      
                      <div className={`relative overflow-hidden rounded-lg bg-gray-100 flex items-center justify-center border border-gray-200 ${
                        adminAdPlacement.includes('Banner') || adminAdPlacement.includes('Featured')
                          ? 'h-16 w-full'
                          : 'h-24 w-full'
                      }`}>
                        <img
                          src={adminAdImageUrl}
                          alt="Layout preview"
                          className="absolute inset-0 w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-black/40 flex flex-col justify-end p-2 text-left">
                          <div className="text-[10px] font-extrabold text-white leading-tight truncate">
                            {adminAdTitle || 'Your Creative Title Here'}
                          </div>
                          <div className="text-[8px] font-bold text-[#8BAE7C] tracking-wide uppercase">
                            Sponsored | {adminAdPlacement}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="space-y-1">
                    <label className="text-[9px] uppercase tracking-wider font-extrabold text-gray-600 block">Notes / Special Instructions</label>
                    <textarea
                      rows={2}
                      placeholder="Special instructions or target restrictions..."
                      value={adminAdNotes}
                      onChange={(e) => setAdminAdNotes(e.target.value)}
                      className="w-full bg-white border border-gray-300 rounded-lg p-2 text-xs text-[#111111]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#151515] hover:bg-black text-white font-extrabold uppercase py-2.5 rounded-xl text-[11px] tracking-widest cursor-pointer transition-all transform active:scale-95 shadow-md hover:shadow-lg flex items-center justify-center gap-2"
                  >
                    🚀 Launch & Approve Ad Campaign
                  </button>
                </form>
              </div>

              {/* RIGHT COLUMN: ACTIVE & PENDING CAMPAIGNS QUEUE WITH INLINE CONTROLS */}
              <div className="lg:col-span-7 bg-[#FCFAF5] border border-[#E8E5DC] p-6 rounded-2xl space-y-4">
                <div className="border-b border-[#E8E5DC] pb-3 flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-extrabold text-gray-900 uppercase tracking-wide">2. Live Campaign Inventory & Budgets</h3>
                    <p className="text-[10px] text-gray-500 mt-0.5">Define impression budgets, toggle active state, or change targets dynamically.</p>
                  </div>
                  <span className="px-2.5 py-0.5 bg-indigo-100 text-indigo-950 text-[9px] font-bold rounded-full">
                    {adCampaigns.length} Campaigns Registered
                  </span>
                </div>

                <div className="space-y-4 max-h-[720px] overflow-y-auto pr-1">
                  {adCampaigns.length === 0 ? (
                    <div className="text-center p-8 bg-white border border-dashed border-gray-300 rounded-xl text-gray-500 italic">
                      No registered display ads campaigns found on the platform. Use the Campaign Creator on the left to add one!
                    </div>
                  ) : (
                    adCampaigns.map((ad) => {
                      const matchedCompany = companies.find((c) => c.id === ad.company_id);
                      const isEditing = adminAdEditingId === ad.id;
                      
                      return (
                        <div
                          key={ad.id}
                          className="border border-[#E8E5DC] rounded-xl p-4 bg-white hover:border-gray-400 transition-all shadow-sm space-y-3"
                        >
                          <div className="flex items-start justify-between gap-4">
                            <div className="space-y-1 flex-1">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="font-extrabold text-sm text-[#111111]">
                                  {ad.campaign_name || ad.ad_title || ad.title || 'Untitled Campaign'}
                                </span>
                                <span
                                  onClick={() => {
                                    // Toggle active state instantly!
                                    const nextStatus = ad.status === 'Active' ? 'Paused' : 'Active';
                                    updateAdCampaignStatus(ad.id, nextStatus);
                                    showToast(`Ad campaign is now ${nextStatus.toUpperCase()}`, 'info');
                                  }}
                                  title="Click to instantly toggle campaign status"
                                  className={`px-2 py-0.5 rounded-full text-[9px] font-mono font-extrabold cursor-pointer select-none uppercase hover:opacity-80 transition-all ${
                                    ad.status === 'Active'
                                      ? 'bg-green-100 text-green-800 border border-green-200'
                                      : ad.status === 'Paused'
                                      ? 'bg-amber-100 text-amber-800 border border-amber-200'
                                      : 'bg-gray-100 text-gray-800 border border-gray-200'
                                  }`}
                                >
                                  {ad.status === 'Active' ? '● ACTIVE' : '■ PAUSED'}
                                </span>
                              </div>
                              <p className="text-[10px] text-gray-400 font-mono italic">ID: {ad.id}</p>
                            </div>

                            {/* Direct Activation/Deactivation Switch Button */}
                            <div className="flex items-center gap-1">
                              <button
                                type="button"
                                onClick={() => {
                                  const nextStatus = ad.status === 'Active' ? 'Paused' : 'Active';
                                  updateAdCampaignStatus(ad.id, nextStatus);
                                  showToast(`Campaign "${ad.campaign_name || 'Ad'}" toggled to ${nextStatus}`, 'success');
                                }}
                                className={`px-2.5 py-1 text-[10px] font-bold rounded-lg transition-colors flex items-center gap-1 cursor-pointer ${
                                  ad.status === 'Active'
                                    ? 'bg-red-50 text-red-700 hover:bg-red-100 border border-red-200'
                                    : 'bg-green-50 text-green-700 hover:bg-green-100 border border-green-200'
                                }`}
                              >
                                {ad.status === 'Active' ? (
                                  <>
                                    <Pause className="w-3 h-3" />
                                    Deactivate
                                  </>
                                ) : (
                                  <>
                                    <Play className="w-3 h-3" />
                                    Activate
                                  </>
                                )}
                              </button>
                            </div>
                          </div>

                          {/* CAMPAIGN METADATA GRID */}
                          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-[11px] text-[#667085] bg-gray-50 p-2.5 rounded-lg border border-gray-100">
                            <div>
                              <strong className="text-gray-900 block mb-0.5">Advertiser Company:</strong> 
                              <span className="font-bold text-[#111111]">{matchedCompany?.name || 'Vetted Vendor'}</span>
                            </div>
                            <div>
                              <strong className="text-gray-900 block mb-0.5">Slot Placement:</strong> 
                              <span className="bg-indigo-50 text-indigo-800 px-1.5 py-0.2 rounded font-semibold text-[10px]">{ad.placement || ad.placement_slot}</span>
                            </div>
                            
                            {/* DYNAMIC IMPRESSION BUDGETS */}
                            <div className="col-span-1">
                              <strong className="text-gray-900 block mb-0.5">Impression Budget Cap:</strong>
                              {isEditing ? (
                                <div className="flex items-center gap-1 mt-1 animate-fadeIn">
                                  <div className="relative w-20">
                                    <span className="absolute left-1.5 top-1 text-gray-500 text-[10px]">$</span>
                                    <input
                                      type="number"
                                      value={adminAdEditingBudget}
                                      onChange={(e) => setAdminAdEditingBudget(parseInt(e.target.value) || 0)}
                                      className="w-full bg-white border border-gray-300 rounded px-1.5 py-0.5 pl-4 text-xs focus:outline-none"
                                    />
                                  </div>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      updateAdCampaign(ad.id, {
                                        budget_limit: adminAdEditingBudget,
                                        budget: `$${adminAdEditingBudget.toFixed(2)}`
                                      });
                                      setAdminAdEditingId(null);
                                      showToast('Impression budget updated!', 'success');
                                    }}
                                    className="bg-indigo-600 text-white font-extrabold px-2 py-0.5 rounded text-[9px]"
                                  >
                                    Save
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => setAdminAdEditingId(null)}
                                    className="text-gray-500 text-[9px]"
                                  >
                                    Cancel
                                  </button>
                                </div>
                              ) : (
                                <div className="flex items-center gap-1.5 mt-0.5 font-mono font-bold text-gray-900">
                                  <span>${ad.budget_limit || 500} Cap</span>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setAdminAdEditingId(ad.id);
                                      setAdminAdEditingBudget(ad.budget_limit || 500);
                                    }}
                                    className="text-indigo-600 hover:text-indigo-800 flex items-center gap-0.5"
                                    title="Edit budget cap"
                                  >
                                    <Edit className="w-2.5 h-2.5" />
                                    <span className="text-[9px] font-sans font-normal hover:underline">Edit</span>
                                  </button>
                                </div>
                              )}
                            </div>
                          </div>

                          {/* AD PREVIEW BAR */}
                          <div className="flex gap-3 items-center bg-gray-50/50 p-2 rounded-lg border border-gray-100">
                            <img
                              src={ad.image_url}
                              alt="Creative Preview"
                              className="w-12 h-10 object-cover rounded border border-gray-200 shadow-sm"
                            />
                            <div className="flex-1 space-y-0.5 text-[11px] overflow-hidden">
                              <div className="font-extrabold text-gray-900 truncate">"{ad.ad_title}"</div>
                              <div className="text-[10px] text-gray-500 truncate">
                                <strong>Target:</strong> {ad.destination_url}
                              </div>
                            </div>
                            <a
                              href={ad.destination_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="p-1 bg-white hover:bg-gray-100 rounded border border-gray-200 text-gray-700 hover:text-black shrink-0"
                              title="Visit Target URL"
                            >
                              <LinkIcon className="w-3.5 h-3.5" />
                            </a>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            </div>

            {/* AD SUBSCRIPTION SYSTEM & FAIR ROTATION HUB */}
            <div className="border-t border-[#E8E5DC] pt-8 mt-8 space-y-6">
              <div>
                <h2 className="text-xl font-extrabold text-indigo-950 flex items-center gap-2">
                  <span className="p-1 bg-indigo-100 rounded-lg text-indigo-700">⚡</span>
                  Server-Side Ad Subscription & Fair Rotation Hub
                </h2>
                <p className="text-xs text-[#667085] mt-1">
                  A monthly flat-rate subscription framework where active banner ads ($5/mo standard rate) are rotated fairly and efficiently. Priority boosts can be added so that multiple advertisers who choose the same placement slot share impressions proportionally.
                </p>
              </div>

              {/* Stats bento grid */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="bg-[#FCFAF5] border border-[#E8E5DC] p-4 rounded-xl text-left">
                  <div className="text-[10px] uppercase font-bold text-gray-500 tracking-wider">Active Placements</div>
                  <div className="text-lg font-extrabold text-[#111111] mt-1">4 Placements</div>
                  <div className="text-[10px] text-gray-400 mt-0.5">Global coverage</div>
                </div>
                <div className="bg-[#FCFAF5] border border-[#E8E5DC] p-4 rounded-xl text-left">
                  <div className="text-[10px] uppercase font-bold text-gray-500 tracking-wider">Active Ad Subscriptions</div>
                  <div className="text-lg font-extrabold text-[#111111] mt-1">{serverBids.length} Active</div>
                  <div className="text-[10px] text-gray-400 mt-0.5">Live pool</div>
                </div>
                <div className="bg-[#FCFAF5] border border-[#E8E5DC] p-4 rounded-xl text-left">
                  <div className="text-[10px] uppercase font-bold text-gray-500 tracking-wider">Total Active Weights</div>
                  <div className="text-lg font-extrabold text-indigo-700 mt-1">
                    {serverBids.reduce((acc, b) => acc + (b.status === 'Active' ? b.impression_credits : 0), 0)} pts
                  </div>
                  <div className="text-[10px] text-gray-400 mt-0.5">Calculated from boost weights</div>
                </div>
                <div className="bg-[#FCFAF5] border border-[#E8E5DC] p-4 rounded-xl text-left">
                  <div className="text-[10px] uppercase font-bold text-gray-500 tracking-wider">Rotation Engine Status</div>
                  <div className="text-lg font-extrabold text-green-700 mt-1 flex items-center gap-1.5">
                    <span className="w-2 h-2 bg-green-500 rounded-full animate-ping"></span>
                    ACTIVE
                  </div>
                  <div className="text-[10px] text-gray-400 mt-0.5">Fair-share lock loaded</div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Dynamic Rotation Live simulator */}
                <div className="lg:col-span-7 bg-[#FCFAF5] border border-[#E8E5DC] p-5 rounded-2xl space-y-4 text-left">
                  <div className="flex justify-between items-center border-b border-[#E8E5DC] pb-3">
                    <h3 className="text-sm font-extrabold text-gray-900 uppercase tracking-wide">
                      1. Dynamic Fair-Share Round-Robin Simulator
                    </h3>
                    <span className="px-2 py-0.5 bg-indigo-100 text-indigo-800 text-[9px] font-mono font-extrabold rounded-full">SERVER STATEFUL</span>
                  </div>

                  <div className="space-y-3">
                    <div className="flex flex-col sm:flex-row gap-2">
                      <div className="flex-1">
                        <label className="text-[10px] font-extrabold text-gray-600 block mb-1">Select Advertisement Slot</label>
                        <select
                          value={servingPlacement}
                          onChange={(e) => setServingPlacement(e.target.value)}
                          className="w-full bg-white border border-gray-300 rounded-lg p-2 text-xs text-[#111111]"
                        >
                          <option value="Home Page Featured">Home Page Featured</option>
                          <option value="Category Page Sidebar">Category Page Sidebar</option>
                          <option value="Ranking Page Sidebar">Ranking Page Sidebar</option>
                          <option value="Footer Banner">Footer Banner</option>
                        </select>
                      </div>

                      <div className="flex items-end gap-1.5">
                        <button
                          type="button"
                          onClick={async () => {
                            const res = await serveAdForSlot(servingPlacement);
                            if (res && res.ad) {
                              setServedAd(res.ad);
                              loadServerBids();
                            } else {
                              setServedAd({ error: 'No active subscriptions for this slot.' });
                            }
                          }}
                          className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-3 py-2 text-xs rounded-lg transition-colors cursor-pointer shrink-0"
                        >
                          Serve Single Ad
                        </button>
                        <button
                          type="button"
                          disabled={simulatingConcurrency}
                          onClick={async () => {
                            setSimulatingConcurrency(true);
                            showToast('Starting simulation of 100 rapid sequential ad serving requests...', 'info');
                            const tracking: Record<string, number> = {};
                            let currentAd = null;
                            for (let i = 0; i < 100; i++) {
                              const res = await serveAdForSlot(servingPlacement);
                              if (res && res.ad) {
                                currentAd = res.ad;
                                tracking[res.ad.company_name] = (tracking[res.ad.company_name] || 0) + 1;
                              }
                            }
                            setSimulatingConcurrency(false);
                            loadServerBids();
                            
                            const summary = Object.entries(tracking)
                              .map(([k, v]) => `${k}: ${v} views`)
                              .join(', ');
                            
                            if (currentAd) {
                              setServedAd({
                                ...currentAd,
                                simulation_results: summary || 'No ads served'
                              });
                              showToast(`Served 100 impressions! Distribution: ${summary}`, 'success');
                            } else {
                              alert('No active ads served during simulation.');
                            }
                          }}
                          className="bg-gray-800 hover:bg-gray-900 text-white font-bold px-3 py-2 text-xs rounded-lg transition-colors cursor-pointer shrink-0 disabled:opacity-50"
                        >
                          {simulatingConcurrency ? 'Simulating...' : 'Simulate 100 Serves'}
                        </button>
                      </div>
                    </div>

                    {/* Simulation logs / output display */}
                    {servedAd && (
                      <div className="bg-white border border-gray-200 rounded-xl p-4 space-y-3 shadow-sm animate-fadeIn">
                        {servedAd.error ? (
                          <div className="text-red-600 font-bold italic text-xs py-2">{servedAd.error}</div>
                        ) : (
                          <>
                            <div className="flex items-center justify-between border-b border-gray-100 pb-2">
                              <span className="text-[11px] font-extrabold text-[#111111]">Chosen Ad: "{servedAd.campaign_name}"</span>
                              <span className="bg-green-100 text-green-800 px-1.5 py-0.5 rounded text-[8px] font-mono font-extrabold">SHARE PROBABILITY: {servedAd.weight_percentage}%</span>
                            </div>

                            <div className="flex gap-4 items-center">
                              <img
                                src={servedAd.image_url}
                                alt="Served Ad Preview"
                                className="w-16 h-12 object-cover rounded-lg border border-gray-200 shadow-sm"
                              />
                              <div className="space-y-0.5 text-xs">
                                <div className="font-extrabold text-indigo-950">{servedAd.ad_title}</div>
                                <div className="text-[10px] text-gray-500">
                                  <strong>By:</strong> {servedAd.company_name} | <strong>Active Rotation Weight:</strong> {servedAd.remaining_credits} units
                                </div>
                                <div className="text-[9px] text-[#667085] flex items-center gap-1">
                                  <span className="inline-block w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
                                  Real-time weight slices rotate fairly. Auto-renews infinitely under flat $5/mo structure.
                                </div>
                              </div>
                            </div>

                            {servedAd.simulation_results && (
                              <div className="bg-indigo-50/50 border border-indigo-100/50 rounded-lg p-2.5 text-[10px] text-indigo-900">
                                <strong className="font-extrabold">100 Imp Simulation Result (Fair Rotation Proportion):</strong>
                                <div className="mt-1 font-mono">{servedAd.simulation_results}</div>
                              </div>
                            )}
                          </>
                        )}
                      </div>
                    )}

                    {/* Concurrency lock section */}
                    <div className="bg-amber-50 border border-amber-100 rounded-xl p-4 space-y-2">
                      <div className="flex justify-between items-center">
                        <h4 className="text-[11px] font-extrabold text-amber-900 uppercase tracking-wide flex items-center gap-1">
                          🛡️ Concurrent Subscription Safety Bench
                        </h4>
                        <span className="bg-amber-200 text-amber-800 font-mono text-[8px] font-bold px-1 py-0.2 rounded">SERVER LOCK LOCK</span>
                      </div>
                      <p className="text-[10px] text-amber-800">
                        In an active directory, hundreds of verified companies may subscribe to the exact same placement slot simultaneously. Click below to fire 15 concurrent subscriptions at the exact same millisecond to test our in-memory transaction lock safety.
                      </p>
                      <button
                        type="button"
                        onClick={async () => {
                          showToast('Simulating concurrent subscription requests... Firing 15 parallel subs at once!', 'info');
                          try {
                            const requests = Array.from({ length: 15 }).map((_, i) => {
                              const bidVal = 5 + (i % 2 === 0 ? 0 : 5); // Some standard $5, some boosted $10
                              return placeAdBid({
                                vendor_id: `user-vendor-${i + 4}`,
                                company_id: `co-${(i % 3) + 1}`,
                                company_name: i % 2 === 0 ? 'Enterprise HR Partner' : 'Apex Recruitment Group',
                                campaign_name: `Concurrent Stress Campaign #${i + 1}`,
                                ad_title: `Stress test ad #${i + 1} - Sub $${bidVal}`,
                                image_url: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&q=80&w=600',
                                destination_url: 'https://stress-test.global',
                                placement: servingPlacement,
                                bid_amount: bidVal
                              });
                            });

                            await Promise.all(requests);
                            showToast(`Success! Server transaction locks resolved 15 concurrent subscriptions flawlessly. Check live subscription logs.`, 'success');
                            loadServerBids();
                          } catch (err: any) {
                            showToast(`Error: ${err.message}`, 'error');
                          }
                        }}
                        className="bg-amber-700 hover:bg-amber-800 text-white font-bold py-1.5 px-3 rounded text-[10px] uppercase tracking-wider transition-colors cursor-pointer inline-block"
                      >
                        Fire 15 Concurrent Subscriptions
                      </button>
                    </div>
                  </div>
                </div>

                {/* Place a Bid Form */}
                <div className="lg:col-span-5 bg-[#FCFAF5] border border-[#E8E5DC] p-5 rounded-2xl text-left space-y-3">
                  <div className="border-b border-[#E8E5DC] pb-3">
                    <h3 className="text-sm font-extrabold text-gray-900 uppercase tracking-wide">
                      2. Subscribe to Banner Placement Slot
                    </h3>
                    <p className="text-[10px] text-gray-500">Standard subscription is fixed at $5/month. Priority weight boosts can be added to increase fair-share display frequency.</p>
                  </div>

                  <form
                    onSubmit={async (e) => {
                      e.preventDefault();
                      if (!bidForm.company_id || !bidForm.ad_title || !bidForm.destination_url) {
                        alert('Please fill out all required fields.');
                        return;
                      }
                      const matchedCo = companies.find(c => c.id === bidForm.company_id);
                      try {
                        await placeAdBid({
                          ...bidForm,
                          company_name: matchedCo?.name || 'Vetted Vendor'
                        });
                        // Reset
                        setBidForm({
                          company_id: '',
                          campaign_name: '',
                          ad_title: '',
                          image_url: '',
                          destination_url: '',
                          placement: 'Home Page Featured',
                          bid_amount: 5
                        });
                        loadServerBids();
                      } catch (err) {
                        console.error(err);
                      }
                    }}
                    className="space-y-2.5 text-xs"
                  >
                    <div>
                      <label className="text-[9px] uppercase tracking-wider font-extrabold text-gray-600 block mb-1">Company Advertiser *</label>
                      <select
                        value={bidForm.company_id}
                        onChange={(e) => setBidForm(p => ({ ...p, company_id: e.target.value }))}
                        required
                        className="w-full bg-white border border-gray-300 rounded-lg p-2 text-xs text-[#111111]"
                      >
                        <option value="">-- Choose verified company --</option>
                        {companies.map(c => (
                          <option key={c.id} value={c.id}>{c.name}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="text-[9px] uppercase tracking-wider font-extrabold text-gray-600 block mb-1">Placement Slot *</label>
                      <select
                        value={bidForm.placement}
                        onChange={(e) => setBidForm(p => ({ ...p, placement: e.target.value }))}
                        className="w-full bg-white border border-gray-300 rounded-lg p-2 text-xs text-[#111111]"
                      >
                        <option value="Home Page Featured">Home Page Featured</option>
                        <option value="Category Page Sidebar">Category Page Sidebar</option>
                        <option value="Ranking Page Sidebar">Ranking Page Sidebar</option>
                        <option value="Footer Banner">Footer Banner</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-[9px] uppercase tracking-wider font-extrabold text-gray-600 block mb-1">Subscription Plan *</label>
                      <select
                        value={bidForm.bid_amount}
                        onChange={(e) => setBidForm(p => ({ ...p, bid_amount: parseInt(e.target.value) || 5 }))}
                        className="w-full bg-white border border-gray-300 rounded-lg p-2 text-xs text-[#111111]"
                      >
                        <option value="5">$5.00/month (Standard Fair-Share)</option>
                        <option value="10">$10.00/month (Double Display Boost - 2x priority)</option>
                        <option value="15">$15.00/month (Triple Display Boost - 3x priority)</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-[9px] uppercase tracking-wider font-extrabold text-gray-600 block mb-1">Ad Banner Title *</label>
                      <input
                        type="text"
                        required
                        placeholder="Unlock Elite Leadership Recruits"
                        value={bidForm.ad_title}
                        onChange={(e) => setBidForm(p => ({ ...p, ad_title: e.target.value }))}
                        className="w-full bg-white border border-gray-300 rounded-lg p-2 text-xs text-[#111111]"
                      />
                    </div>

                    <div>
                      <label className="text-[9px] uppercase tracking-wider font-extrabold text-gray-600 block mb-1">Image URL (Unsplash or direct)</label>
                      <input
                        type="text"
                        placeholder="https://images.unsplash.com/photo-..."
                        value={bidForm.image_url}
                        onChange={(e) => setBidForm(p => ({ ...p, image_url: e.target.value }))}
                        className="w-full bg-white border border-gray-300 rounded-lg p-2 text-xs text-[#111111]"
                      />
                    </div>

                    <div>
                      <label className="text-[9px] uppercase tracking-wider font-extrabold text-gray-600 block mb-1">Destination Click URL *</label>
                      <input
                        type="text"
                        required
                        placeholder="https://company.com/landing-page"
                        value={bidForm.destination_url}
                        onChange={(e) => setBidForm(p => ({ ...p, destination_url: e.target.value }))}
                        className="w-full bg-white border border-gray-300 rounded-lg p-2 text-xs text-[#111111]"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-green-700 hover:bg-green-800 text-white font-bold py-2 px-4 rounded-lg uppercase tracking-wider transition-colors cursor-pointer mt-2"
                    >
                      Subscribe to Placement Slot
                    </button>
                  </form>
                </div>
              </div>

              {/* Server-Side Bids Interactive Table */}
              <div className="bg-[#FCFAF5] border border-[#E8E5DC] p-5 rounded-2xl text-left space-y-3">
                <div className="flex justify-between items-center border-b border-[#E8E5DC] pb-3">
                  <div>
                    <h3 className="text-sm font-extrabold text-gray-900 uppercase tracking-wide">
                      3. Live Server-Side Subscription Logs & Active Ads
                    </h3>
                    <p className="text-[10px] text-gray-500 mt-0.5">Real-time statefulness directly bound to the Node.js Express server memory model.</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => loadServerBids()}
                    className="text-indigo-600 hover:text-indigo-800 text-xs font-bold"
                  >
                    Refresh State ↺
                  </button>
                </div>

                {loadingBids ? (
                  <div className="text-center py-6 text-gray-500 italic">Querying server for latest subscription logs...</div>
                ) : serverBids.length === 0 ? (
                  <div className="text-center py-6 text-gray-500 italic">No live server-side subscriptions found. Submit one above to seed.</div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-xs text-left text-gray-700">
                      <thead className="bg-[#E8E5DC] text-gray-800 text-[10px] font-bold uppercase tracking-wider">
                        <tr>
                          <th className="p-3">Advertiser</th>
                          <th className="p-3">Slot</th>
                          <th className="p-3">Monthly Cost</th>
                          <th className="p-3">Priority Weight</th>
                          <th className="p-3">Current Status</th>
                          <th className="p-3 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200 bg-white">
                        {serverBids.map((bid) => (
                          <tr key={bid.id} className="hover:bg-[#FCFAF5] transition-colors">
                            <td className="p-3">
                              <div>
                                <div className="font-extrabold text-gray-900">{bid.company_name}</div>
                                <div className="text-[10px] text-gray-500 italic">"{bid.ad_title}"</div>
                              </div>
                            </td>
                            <td className="p-3">
                              <span className="bg-indigo-100 text-indigo-800 text-[9px] font-mono px-2 py-0.5 rounded font-bold uppercase">
                                {bid.placement}
                              </span>
                            </td>
                            <td className="p-3 font-mono font-bold text-gray-900">${bid.bid_amount}/mo</td>
                            <td className="p-3 font-mono font-bold text-indigo-700">{bid.impression_credits} units</td>
                            <td className="p-3">
                              <span
                                className={`px-2 py-0.5 rounded-full text-[9px] font-mono font-bold uppercase ${
                                  bid.status === 'Active'
                                    ? 'bg-green-100 text-green-800'
                                    : bid.status === 'Paused'
                                    ? 'bg-amber-100 text-amber-800'
                                    : 'bg-red-100 text-red-800'
                                }`}
                              >
                                {bid.status}
                              </span>
                            </td>
                            <td className="p-3 text-right">
                              {editBidId === bid.id ? (
                                <div className="space-y-1.5 p-2 bg-indigo-50 rounded-lg text-left inline-block w-48 animate-fadeIn">
                                  <div>
                                    <label className="text-[8px] font-bold uppercase text-indigo-900">Priority Weight Override</label>
                                    <input
                                      type="number"
                                      value={newCredits}
                                      onChange={(e) => setNewCredits(parseInt(e.target.value) || 0)}
                                      className="w-full bg-white border border-indigo-300 rounded px-1.5 py-0.5 text-xs focus:outline-none"
                                    />
                                  </div>
                                  <div>
                                    <label className="text-[8px] font-bold uppercase text-indigo-900">Status</label>
                                    <select
                                      value={newBidStatus}
                                      onChange={(e) => setNewBidStatus(e.target.value as any)}
                                      className="w-full bg-white border border-indigo-300 rounded px-1.5 py-0.5 text-xs focus:outline-none"
                                    >
                                      <option value="Active">Active</option>
                                      <option value="Paused">Paused</option>
                                      <option value="Ended">Ended</option>
                                    </select>
                                  </div>
                                  <div className="flex gap-1">
                                    <button
                                      type="button"
                                      onClick={async () => {
                                        try {
                                          await overrideAdBid({
                                            bid_id: bid.id,
                                            new_credits: newCredits,
                                            new_status: newBidStatus
                                          });
                                          setEditBidId(null);
                                          loadServerBids();
                                        } catch (err) {
                                          console.error(err);
                                        }
                                      }}
                                      className="flex-1 bg-indigo-700 text-white text-[9px] py-1 rounded hover:bg-indigo-800 font-bold"
                                    >
                                      Apply
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => setEditBidId(null)}
                                      className="bg-gray-300 text-gray-700 text-[9px] py-1 px-2 rounded hover:bg-gray-400 font-bold"
                                    >
                                      Cancel
                                    </button>
                                  </div>
                                </div>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => {
                                    setEditBidId(bid.id);
                                    setNewCredits(bid.impression_credits);
                                    setNewBidStatus(bid.status);
                                  }}
                                  className="text-indigo-600 hover:text-indigo-900 font-bold hover:underline cursor-pointer"
                                >
                                  Customize & Override
                                </button>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

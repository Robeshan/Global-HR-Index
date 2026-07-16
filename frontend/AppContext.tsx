import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  Company, Category, Review, Badge, CompanyBadge, Ranking, RankingEntry, 
  Lead, BlogPost, Subscription, Payment, CompanyClaim, User, UserRole, AnalyticsEvent, NewsletterSubscriber, VendorArticle,
  AdCampaign, AdMetric, TrafficEvent, SitePage, PageSection, PricingPlan, PricingFeature, NavItem, FaqItem
} from '../shared/types';
import { 
  INITIAL_CATEGORIES, INITIAL_COUNTRIES, INITIAL_BADGES, INITIAL_COMPANIES, 
  INITIAL_REVIEWS, INITIAL_COMPANY_BADGES, INITIAL_RANKINGS, INITIAL_RANKING_ENTRIES, 
  INITIAL_LEADS, INITIAL_BLOG_POSTS, INITIAL_SUBSCRIBERS, INITIAL_PAYMENTS, INITIAL_CLAIMS,
  INITIAL_NEWSLETTER_SUBSCRIBERS,
  INITIAL_AD_CAMPAIGNS, INITIAL_AD_METRICS, INITIAL_TRAFFIC_EVENTS,
  INITIAL_SITE_PAGES, INITIAL_PAGE_SECTIONS, INITIAL_PRICING_PLANS, INITIAL_PRICING_FEATURES,
  INITIAL_NAV_ITEMS, INITIAL_FAQ_ITEMS
} from './mockData';
import { 
  RankingConfig, 
  DEFAULT_RANKING_CONFIG, 
  calculateCompanyScore 
} from '../shared/ranking/rankingRules';

interface AppContextType {
  rankingConfig: RankingConfig;
  updateRankingConfig: (config: RankingConfig) => void;
  // Current logged in user context for demo purposes
  currentUser: User;
  setCurrentUser: (user: User) => void;
  availableRoles: { label: string; role: UserRole; email: string }[];
  switchUserRole: (role: UserRole) => void;

  // Database-like arrays
  companies: Company[];
  setCompanies: React.Dispatch<React.SetStateAction<Company[]>>;
  categories: Category[];
  countries: string[];
  reviews: Review[];
  setReviews: React.Dispatch<React.SetStateAction<Review[]>>;
  badges: Badge[];
  setBadges: React.Dispatch<React.SetStateAction<Badge[]>>;
  companyBadges: CompanyBadge[];
  rankings: Ranking[];
  rankingEntries: RankingEntry[];
  leads: Lead[];
  setLeads: React.Dispatch<React.SetStateAction<Lead[]>>;
  subscriptions: Subscription[];
  payments: Payment[];
  blogPosts: BlogPost[];
  claims: CompanyClaim[];
  analyticsEvents: AnalyticsEvent[];
  newsletterSubscribers: NewsletterSubscriber[];
  vendorArticles: VendorArticle[];

  // Mutator actions
  addCompany: (company: Omit<Company, 'id' | 'status' | 'is_verified' | 'is_featured' | 'created_at' | 'updated_at'>) => void;
  approveCompany: (companyId: string) => void;
  rejectCompany: (companyId: string) => void;
  verifyCompany: (companyId: string, verified: boolean) => void;
  setFeaturedCompany: (companyId: string, featured: boolean) => void;
  deleteCompany: (companyId: string) => void;

  submitReview: (review: Omit<Review, 'id' | 'status' | 'created_at'>) => void;
  approveReview: (reviewId: string) => void;
  rejectReview: (reviewId: string) => void;
  flagReview: (reviewId: string) => void;
  deleteReview: (reviewId: string) => void;
  updateReviewVerificationStatus: (reviewId: string, verification_status: Review['verification_status'], disputeReason?: string) => void;

  submitLead: (lead: Omit<Lead, 'id' | 'status' | 'created_at'>) => void;
  updateLeadStatus: (leadId: string, status: Lead['status']) => void;

  submitClaim: (claim: Omit<CompanyClaim, 'id' | 'status' | 'created_at'>) => void;
  approveClaim: (claimId: string) => void;
  rejectClaim: (claimId: string) => void;

  saveBlogPost: (post: BlogPost) => void;
  createBlogPost: (post: Omit<BlogPost, 'id' | 'created_at'>) => void;
  deleteBlogPost: (id: string) => void;

  addRanking: (ranking: Ranking, entries: Omit<RankingEntry, 'id'>[]) => void;
  updateRankingEntries: (rankingId: string, entries: Omit<RankingEntry, 'id'>[]) => void;

  addBadgeToCompany: (companyId: string, badgeId: string) => void;
  removeBadgeFromCompany: (id: string) => void;
  createBadge: (badge: Omit<Badge, 'id'>) => void;
  updateBadge: (id: string, updates: Partial<Badge>) => void;
  deleteBadge: (id: string) => void;

  upgradeSubscription: (companyId: string, plan: Subscription['plan_name']) => void;
  updateCategorySEO: (categoryId: string, metaTitle: string, metaDescription: string, ogImageUrl?: string) => void;

  subscribeToNewsletter: (email: string) => { success: boolean; message: string };
  unsubscribeNewsletter: (id: string) => void;

  // Vendor Articles CMS Actions
  createVendorArticle: (article: Omit<VendorArticle, 'id' | 'status' | 'created_at'>) => void;
  updateVendorArticleStatus: (id: string, status: VendorArticle['status'], rejectionReason?: string) => void;

  // Bookmarking / Saving favorites
  bookmarkedCompanyIds: string[];
  toggleBookmarkCompany: (companyId: string) => void;

  // Helper getters
  getCompanyReviews: (companyId: string) => Review[];
  getCompanyAverageRating: (companyId: string) => number;
  getCompanyBadgesList: (companyId: string) => Badge[];
  getCompanyRankingScore: (companyId: string) => number;

  // Display Ads & Traffic Events
  adCampaigns: AdCampaign[];
  adMetrics: AdMetric[];
  trafficEvents: TrafficEvent[];

  createAdCampaign: (campaign: Omit<AdCampaign, 'id' | 'status' | 'created_at' | 'updated_at'>) => void;
  updateAdCampaignStatus: (id: string, status: AdCampaign['status'], rejectionReason?: string) => void;
  updateAdCampaign: (id: string, updates: Partial<AdCampaign>) => void;
  recordAdMetric: (campaignId: string, eventType: 'impressions' | 'clicks', sourcePage?: string) => void;
  recordTrafficEvent: (companyId: string, eventType: TrafficEvent['event_type'], sourcePage?: string, campaignId?: string) => void;

  // Ad Auction API integrations
  fetchActiveBids: () => Promise<any>;
  placeAdBid: (bid: {
    vendor_id: string;
    company_id: string;
    company_name: string;
    campaign_name: string;
    ad_title: string;
    image_url: string;
    destination_url: string;
    placement: string;
    bid_amount: number;
  }) => Promise<any>;
  overrideAdBid: (params: {
    bid_id: string;
    new_credits?: number;
    new_status?: 'Active' | 'Paused' | 'Ended';
    new_bid_amount?: number;
  }) => Promise<any>;
  serveAdForSlot: (placement: string) => Promise<any>;
  getWeightedAdForSlot: (placementName?: string, size?: string) => AdCampaign | null;
  renewAdSubscription: (bidId: string) => Promise<any>;

  // Full Website CMS
  sitePages: SitePage[];
  pageSections: PageSection[];
  pricingPlans: PricingPlan[];
  pricingFeatures: PricingFeature[];
  navItems: NavItem[];
  faqItems: FaqItem[];

  toasts: Toast[];
  showToast: (message: string, type?: 'success' | 'error' | 'info') => void;
  removeToast: (id: string) => void;

  updateSitePageSEO: (id: string, seo: { meta_title: string; meta_description: string; og_title?: string; og_description?: string }) => void;
  updatePageSection: (id: string, section: Partial<PageSection>) => void;
  updatePricingPlan: (id: string, plan: Partial<PricingPlan>) => void;
  updatePricingFeatures: (planId: string, features: { id?: string; feature_text: string; sort_order: number }[]) => void;
  updateNavItems: (items: NavItem[]) => void;
  updateFaqItem: (id: string, faq: Partial<FaqItem>) => void;
  addFaqItem: (faq: Omit<FaqItem, 'id'>) => void;
}

export interface Toast {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info';
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const safeParseJson = <T,>(key: string, defaultValue: T): T => {
  try {
    const saved = localStorage.getItem(key);
    if (!saved || saved === 'undefined' || saved === 'null') return defaultValue;
    const parsed = JSON.parse(saved);
    if (parsed === null || parsed === undefined) return defaultValue;

    // Check array type mismatch
    if (Array.isArray(defaultValue)) {
      if (!Array.isArray(parsed)) return defaultValue;

      // If defaultValue has items, check if the parsed items match the type of default items
      if (defaultValue.length > 0 && parsed.length > 0) {
        const defaultItem = defaultValue[0];
        const parsedItem = parsed[0];
        if (typeof defaultItem !== typeof parsedItem) {
          console.warn(`Type mismatch for localStorage key "${key}": expected array of ${typeof defaultItem}, got array of ${typeof parsedItem}. Resetting to default.`);
          return defaultValue;
        }
        if (typeof defaultItem === 'object' && defaultItem !== null) {
          if (typeof parsedItem !== 'object' || parsedItem === null) {
            console.warn(`Type mismatch for localStorage key "${key}": expected array of objects, got array of non-objects. Resetting to default.`);
            return defaultValue;
          }
          // Verify key fields match
          const defaultKeys = Object.keys(defaultItem);
          if (defaultKeys.includes('id') && !('id' in parsedItem)) {
            console.warn(`Object structure mismatch for localStorage key "${key}": expected 'id' property in items. Resetting to default.`);
            return defaultValue;
          }
        }
      }
      return parsed.filter((item: any) => item !== null && item !== undefined) as unknown as T;
    }

    // Check object type mismatch
    if (typeof defaultValue === 'object' && defaultValue !== null) {
      if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) return defaultValue;
      return { ...defaultValue, ...parsed } as T;
    }

    // Check primitive type mismatch
    if (typeof defaultValue !== typeof parsed) {
      console.warn(`Type mismatch for localStorage key "${key}": expected ${typeof defaultValue}, got ${typeof parsed}. Resetting to default.`);
      return defaultValue;
    }

    return parsed as T;
  } catch (e) {
    console.error(`Error parsing localStorage key "${key}":`, e);
    return defaultValue;
  }
};

const safeSetItem = (key: string, value: string) => {
  try {
    localStorage.setItem(key, value);
  } catch (e) {
    console.warn(`Error setting localStorage key "${key}":`, e);
  }
};

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Current user configuration
  const [currentUser, setCurrentUser] = useState<User>(() => {
    return safeParseJson<User>('hr_user', {
      id: 'user-admin',
      name: 'Super Admin',
      email: 'growthmarketing@intalent.asia',
      role: 'Super Admin',
      created_at: new Date().toISOString()
    });
  });

  // Load from localStorage or seed files
  const [companies, setCompanies] = useState<Company[]>(() => {
    const loaded = safeParseJson<Company[]>('hr_companies', INITIAL_COMPANIES) || [];
    return loaded
      .filter(c => c !== null && c !== undefined)
      .map(c => {
        let main_services = c.main_services;
        let other_services = c.other_services;
        if (!main_services || main_services.length === 0) {
          main_services = [
            { name: 'Core Consulting & Solution Delivery', percentage: 70 }
          ];
        }
        if (!other_services || other_services.length === 0) {
          other_services = [
            { name: 'Customer Support & Integration Services', percentage: 30 }
          ];
        }
        return { ...c, main_services, other_services };
      });
  });

  const [reviews, setReviews] = useState<Review[]>(() => {
    return safeParseJson<Review[]>('hr_reviews', INITIAL_REVIEWS);
  });

  const [leads, setLeads] = useState<Lead[]>(() => {
    return safeParseJson<Lead[]>('hr_leads', INITIAL_LEADS);
  });

  const [claims, setClaims] = useState<CompanyClaim[]>(() => {
    return safeParseJson<CompanyClaim[]>('hr_claims', INITIAL_CLAIMS);
  });

  const [blogPosts, setBlogPosts] = useState<BlogPost[]>(() => {
    return safeParseJson<BlogPost[]>('hr_blog_posts', INITIAL_BLOG_POSTS);
  });

  const [companyBadges, setCompanyBadges] = useState<CompanyBadge[]>(() => {
    return safeParseJson<CompanyBadge[]>('hr_company_badges', INITIAL_COMPANY_BADGES);
  });

  const [rankingEntries, setRankingEntries] = useState<RankingEntry[]>(() => {
    return safeParseJson<RankingEntry[]>('hr_ranking_entries', INITIAL_RANKING_ENTRIES);
  });

  const [rankings, setRankings] = useState<Ranking[]>(() => {
    return safeParseJson<Ranking[]>('hr_rankings', INITIAL_RANKINGS);
  });

  const [subscriptions, setSubscriptions] = useState<Subscription[]>(() => {
    const loaded = safeParseJson<Subscription[]>('hr_subscriptions', INITIAL_SUBSCRIBERS) || [];
    return loaded
      .filter(sub => sub !== null && sub !== undefined)
      .map(sub => {
        if (sub.company_id === 'co-1' && sub.plan_name === 'Premium') {
          return { ...sub, company_id: 'co-2' };
        }
        return sub;
      });
  });

  const [newsletterSubscribers, setNewsletterSubscribers] = useState<NewsletterSubscriber[]>(() => {
    return safeParseJson<NewsletterSubscriber[]>('hr_newsletter_subscribers', INITIAL_NEWSLETTER_SUBSCRIBERS);
  });

  const [payments, setPayments] = useState<Payment[]>(() => {
    return safeParseJson<Payment[]>('hr_payments', INITIAL_PAYMENTS);
  });

  const [analyticsEvents, setAnalyticsEvents] = useState<AnalyticsEvent[]>(() => {
    const saved = safeParseJson<AnalyticsEvent[] | null>('hr_analytics', null);
    if (saved && Array.isArray(saved)) return saved.filter(e => e !== null && e !== undefined);
    // Seed some profile view analytics
    const seed: AnalyticsEvent[] = [];
    INITIAL_COMPANIES.forEach(c => {
      for (let i = 0; i < 35; i++) {
        seed.push({
          id: `ae-${c.id}-${i}`,
          company_id: c.id,
          event_type: Math.random() > 0.3 ? 'Profile View' : Math.random() > 0.5 ? 'Website Click' : 'Lead Submission',
          source: ['Category Page', 'Direct Search', 'Rankings Page', 'Newsletter'][Math.floor(Math.random() * 4)],
          created_at: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString()
        });
      }
    });
    return seed;
  });

  const [bookmarkedCompanyIds, setBookmarkedCompanyIds] = useState<string[]>(() => {
    return safeParseJson<string[]>('hr_bookmarked_companies', []);
  });

  const [vendorArticles, setVendorArticles] = useState<VendorArticle[]>(() => {
    const saved = safeParseJson<VendorArticle[] | null>('hr_vendor_articles', null);
    if (saved && Array.isArray(saved)) return saved.filter(e => e !== null && e !== undefined);
    return [
      {
        id: 'va-1',
        title: 'Navigating US Regulatory Compliance for Offshore HR Teams',
        slug: 'navigating-us-regulatory-compliance-offshore',
        category: 'Regulatory Compliance',
        excerpt: 'An in-depth guide on handling statutory tax withholding, employment standards, and IP protection when managing offshore remote workers in the United States.',
        content: `### Executive Summary
When scaling HR departments with offshore remote contractors, complying with US federal and state legislation is critical. 

### Key Topics Covered:
1. **1099 Contractor vs. W2 Employee**: The legal boundaries defined by the IRS.
2. **IP Protection Protocols**: How to enforce solid intellectual property agreements across international borders.
3. **Statutory Withholding**: Compliance forms like W-8BEN to ensure lawful taxation flows.

### Conclusion
Always seek local regulatory counsel or partner with a certified Employer of Record (EOR) to guarantee zero-risk deployment.`,
        featured_image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80',
        tags: ['Offshore', 'Compliance', 'EOR', 'IRS'],
        author: 'Sarah Jenkins, Chief Counsel',
        company_id: 'co-payrollio',
        status: 'Published',
        created_at: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
        published_at: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString()
      },
      {
        id: 'va-2',
        title: 'EOR Selection Checklist: Avoid Hidden Admin Fees',
        slug: 'eor-selection-checklist-hidden-fees',
        category: 'HR Software Sourcing',
        excerpt: 'Identify hidden costs in Employer of Record proposals, from variable foreign exchange markups to standard setup fees.',
        content: `Many HR procurement departments select an EOR based entirely on the flat per-employee fee. This checklist uncovers the secondary expense channels you must audit before signing any Master Services Agreement (MSA).

### Crucial Auditing Metrics:
- **Foreign Exchange Spreads**: Some providers hide a 3-5% markup inside currency conversions.
- **Off-Cycle Payroll Charges**: Fees for running emergency payroll runs.
- **Local Offboarding Costs**: Termination penalty clauses that can exceed $1,000 per seat.`,
        featured_image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=800&q=80',
        tags: ['EOR', 'Procurement', 'Fintech', 'Sourcing'],
        author: 'Michael Chang, Director of Solutions',
        company_id: 'co-intalent',
        status: 'Published',
        created_at: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
        published_at: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString()
      }
    ];
  });

  // Categories & Countries are loaded into state (with category persistence to allow SEO updates):
  const [categories, setCategories] = useState<Category[]>(() => {
    return safeParseJson<Category[]>('hr_categories', INITIAL_CATEGORIES);
  });
  const [countries] = useState<string[]>(INITIAL_COUNTRIES);
  const [badges, setBadges] = useState<Badge[]>(() => {
    return safeParseJson<Badge[]>('hr_badges', INITIAL_BADGES);
  });

  const [rankingConfig, setRankingConfig] = useState<RankingConfig>(() => {
    return safeParseJson<RankingConfig>('hr_ranking_config', DEFAULT_RANKING_CONFIG);
  });

  useEffect(() => {
    safeSetItem('hr_categories', JSON.stringify(categories));
  }, [categories]);

  useEffect(() => {
    safeSetItem('hr_badges', JSON.stringify(badges));
  }, [badges]);

  useEffect(() => {
    safeSetItem('hr_ranking_config', JSON.stringify(rankingConfig));
  }, [rankingConfig]);

  // Ads & Traffic States
  const [adCampaigns, setAdCampaigns] = useState<AdCampaign[]>(() => {
    return safeParseJson<AdCampaign[]>('hr_ad_campaigns', INITIAL_AD_CAMPAIGNS);
  });

  const [adMetrics, setAdMetrics] = useState<AdMetric[]>(() => {
    return safeParseJson<AdMetric[]>('hr_ad_metrics', INITIAL_AD_METRICS);
  });

  const [trafficEvents, setTrafficEvents] = useState<TrafficEvent[]>(() => {
    return safeParseJson<TrafficEvent[]>('hr_traffic_events', INITIAL_TRAFFIC_EVENTS);
  });

  // CMS States
  const [sitePages, setSitePages] = useState<SitePage[]>(() => {
    return safeParseJson<SitePage[]>('hr_site_pages', INITIAL_SITE_PAGES);
  });

  const [pageSections, setPageSections] = useState<PageSection[]>(() => {
    return safeParseJson<PageSection[]>('hr_page_sections', INITIAL_PAGE_SECTIONS);
  });

  const [pricingPlans, setPricingPlans] = useState<PricingPlan[]>(() => {
    if (typeof window !== 'undefined') {
      const tag = localStorage.getItem('hr_pricing_v4_tag');
      if (tag !== 'v4') {
        localStorage.removeItem('hr_pricing_plans');
        localStorage.removeItem('hr_pricing_features');
        localStorage.setItem('hr_pricing_v4_tag', 'v4');
        return INITIAL_PRICING_PLANS;
      }
    }
    const loaded = safeParseJson<PricingPlan[]>('hr_pricing_plans', INITIAL_PRICING_PLANS);
    const allowedIds = INITIAL_PRICING_PLANS.map(p => p.id);
    return loaded.filter(p => allowedIds.includes(p.id));
  });

  const [pricingFeatures, setPricingFeatures] = useState<PricingFeature[]>(() => {
    if (typeof window !== 'undefined') {
      const tag = localStorage.getItem('hr_pricing_v4_tag');
      if (tag !== 'v4') {
        return INITIAL_PRICING_FEATURES;
      }
    }
    const loaded = safeParseJson<PricingFeature[]>('hr_pricing_features', INITIAL_PRICING_FEATURES);
    const allowedPlanIds = INITIAL_PRICING_PLANS.map(p => p.id);
    return loaded.filter(f => allowedPlanIds.includes(f.plan_id));
  });

  const [navItems, setNavItems] = useState<NavItem[]>(() => {
    return safeParseJson<NavItem[]>('hr_nav_items', INITIAL_NAV_ITEMS);
  });

  const [faqItems, setFaqItems] = useState<FaqItem[]>(() => {
    return safeParseJson<FaqItem[]>('hr_faq_items', INITIAL_FAQ_ITEMS);
  });

  const [toasts, setToasts] = useState<Toast[]>([]);

  // Synchronizers
  useEffect(() => {
    safeSetItem('hr_user', JSON.stringify(currentUser));
  }, [currentUser]);

  useEffect(() => {
    safeSetItem('hr_companies', JSON.stringify(companies));
  }, [companies]);

  useEffect(() => {
    safeSetItem('hr_reviews', JSON.stringify(reviews));
  }, [reviews]);

  useEffect(() => {
    safeSetItem('hr_leads', JSON.stringify(leads));
  }, [leads]);

  useEffect(() => {
    safeSetItem('hr_claims', JSON.stringify(claims));
  }, [claims]);

  useEffect(() => {
    safeSetItem('hr_blog_posts', JSON.stringify(blogPosts));
  }, [blogPosts]);

  useEffect(() => {
    safeSetItem('hr_company_badges', JSON.stringify(companyBadges));
  }, [companyBadges]);

  useEffect(() => {
    safeSetItem('hr_ranking_entries', JSON.stringify(rankingEntries));
  }, [rankingEntries]);

  useEffect(() => {
    safeSetItem('hr_rankings', JSON.stringify(rankings));
  }, [rankings]);

  useEffect(() => {
    safeSetItem('hr_subscriptions', JSON.stringify(subscriptions));
  }, [subscriptions]);

  useEffect(() => {
    safeSetItem('hr_newsletter_subscribers', JSON.stringify(newsletterSubscribers));
  }, [newsletterSubscribers]);

  useEffect(() => {
    safeSetItem('hr_payments', JSON.stringify(payments));
  }, [payments]);

  useEffect(() => {
    safeSetItem('hr_analytics', JSON.stringify(analyticsEvents));
  }, [analyticsEvents]);

  useEffect(() => {
    safeSetItem('hr_bookmarked_companies', JSON.stringify(bookmarkedCompanyIds));
  }, [bookmarkedCompanyIds]);

  useEffect(() => {
    safeSetItem('hr_vendor_articles', JSON.stringify(vendorArticles));
  }, [vendorArticles]);

  useEffect(() => {
    safeSetItem('hr_ad_campaigns', JSON.stringify(adCampaigns));
  }, [adCampaigns]);

  useEffect(() => {
    safeSetItem('hr_ad_metrics', JSON.stringify(adMetrics));
  }, [adMetrics]);

  useEffect(() => {
    safeSetItem('hr_traffic_events', JSON.stringify(trafficEvents));
  }, [trafficEvents]);

  useEffect(() => {
    safeSetItem('hr_site_pages', JSON.stringify(sitePages));
  }, [sitePages]);

  useEffect(() => {
    safeSetItem('hr_page_sections', JSON.stringify(pageSections));
  }, [pageSections]);

  useEffect(() => {
    safeSetItem('hr_pricing_plans', JSON.stringify(pricingPlans));
  }, [pricingPlans]);

  useEffect(() => {
    safeSetItem('hr_pricing_features', JSON.stringify(pricingFeatures));
  }, [pricingFeatures]);

  useEffect(() => {
    safeSetItem('hr_nav_items', JSON.stringify(navItems));
  }, [navItems]);

  useEffect(() => {
    safeSetItem('hr_faq_items', JSON.stringify(faqItems));
  }, [faqItems]);

  // Available roles for switcher
  const availableRoles: { label: string; role: UserRole; email: string }[] = [
    { label: 'Public Visitor', role: 'Visitor', email: 'visitor@company.com' },
    { label: 'Reviewer Account', role: 'Reviewer', email: 'dinesh@techpartners.example.com' },
    { label: 'Company Vendor (Free)', role: 'Company User', email: 'growthmarketing@intalent.asia' },
    { label: 'Company Vendor (Premium)', role: 'Company User', email: 'anjali@payrollio.example.com' },
    { label: 'Super Administrator', role: 'Super Admin', email: 'admin@hrindex.global' }
  ];

  const switchUserRole = (role: UserRole) => {
    if (role === 'Super Admin') {
      setCurrentUser({
        id: 'user-admin',
        name: 'Platform Super Admin',
        email: 'admin@hrindex.global',
        role: 'Super Admin',
        created_at: new Date().toISOString()
      });
    } else if (role === 'Visitor') {
      setCurrentUser({
        id: 'user-visitor',
        name: 'Guest Guest',
        email: 'guest@visitor.com',
        role: 'Visitor',
        created_at: new Date().toISOString()
      });
    } else if (role === 'Reviewer') {
      setCurrentUser({
        id: 'user-reviewer',
        name: 'Dinesh Wijesinghe',
        email: 'dinesh@techpartners.example.com',
        role: 'Reviewer',
        created_at: new Date().toISOString()
      });
    } else if (role === 'Company User') {
      // Free vendor: TalentLanka owner (growthmarketing@intalent.asia)
      // Premium vendor: PayRollio owner (anjali@payrollio.example.com)
      const isPremium = currentUser.email === 'anjali@payrollio.example.com';
      setCurrentUser({
        id: isPremium ? 'user-vendor-2' : 'user-vendor-1',
        name: isPremium ? 'PayRollio Co.' : 'TalentLanka Solutions Co.',
        email: isPremium ? 'anjali@payrollio.example.com' : 'growthmarketing@intalent.asia',
        role: 'Company User',
        companyId: isPremium ? 'co-2' : 'co-1',
        created_at: new Date().toISOString()
      });
    }
  };

  // Helper lookups
  const getCompanyReviews = (companyId: string) => {
    return reviews.filter(r => r.company_id === companyId);
  };

  const getCompanyAverageRating = (companyId: string) => {
    const approvedReviews = reviews.filter(r => r.company_id === companyId && r.status === 'Approved');
    if (approvedReviews.length === 0) return 0;
    const sum = approvedReviews.reduce((acc, r) => acc + r.rating, 0);
    return parseFloat((sum / approvedReviews.length).toFixed(1));
  };

  const getCompanyBadgesList = (companyId: string) => {
    const activeBadgeLinks = companyBadges.filter(cb => cb.company_id === companyId && cb.status === 'Active');
    return activeBadgeLinks
      .map(link => badges.find(b => b.id === link.badge_id))
      .filter((b): b is Badge => !!b);
  };

  // Dynamic Score Algorithm (1-100) using the customizable rankingConfig
  const getCompanyRankingScore = (companyId: string) => {
    const company = companies.find(c => c.id === companyId);
    if (!company) return 0;

    const badgesCount = companyBadges.filter(cb => cb.company_id === companyId && cb.status === 'Active').length;
    const { score } = calculateCompanyScore(company, reviews, rankingConfig, badgesCount);
    return score;
  };

  // Actions
  const addCompany = (newCo: Omit<Company, 'id' | 'status' | 'is_verified' | 'is_featured' | 'created_at' | 'updated_at'>) => {
    const fullCo: Company = {
      ...newCo,
      id: `co-${Date.now()}`,
      status: 'Pending', // Pending admin approval
      is_verified: false,
      is_featured: false,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    setCompanies(prev => [...prev, fullCo]);
  };

  const approveCompany = (companyId: string) => {
    setCompanies(prev => prev.map(c => {
      if (c.id === companyId) {
        return { ...c, status: 'Approved', updated_at: new Date().toISOString() };
      }
      return c;
    }));

    // Auto assign "Listed" badge
    const badgeId = 'badge-listed';
    const linkExists = companyBadges.some(cb => cb.company_id === companyId && cb.badge_id === badgeId);
    if (!linkExists) {
      const newLink: CompanyBadge = {
        id: `cb-${Date.now()}`,
        company_id: companyId,
        badge_id: badgeId,
        issue_date: new Date().toISOString().split('T')[0],
        expiry_date: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        verification_code: `VER-${companyId.toUpperCase()}-LISTED`,
        status: 'Active'
      };
      setCompanyBadges(prev => [...prev, newLink]);
    }
  };

  const rejectCompany = (companyId: string) => {
    setCompanies(prev => prev.map(c => {
      if (c.id === companyId) {
        return { ...c, status: 'Rejected', updated_at: new Date().toISOString() };
      }
      return c;
    }));
  };

  const verifyCompany = (companyId: string, verified: boolean) => {
    setCompanies(prev => prev.map(c => {
      if (c.id === companyId) {
        return { ...c, is_verified: verified, updated_at: new Date().toISOString() };
      }
      return c;
    }));

    if (verified) {
      // Add "Verified Website" badge
      const badgeId = 'badge-verified-web';
      const linkExists = companyBadges.some(cb => cb.company_id === companyId && cb.badge_id === badgeId);
      if (!linkExists) {
        const newLink: CompanyBadge = {
          id: `cb-${Date.now()}-web`,
          company_id: companyId,
          badge_id: badgeId,
          issue_date: new Date().toISOString().split('T')[0],
          expiry_date: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          verification_code: `VER-${companyId.toUpperCase()}-WEB`,
          status: 'Active'
        };
        setCompanyBadges(prev => [...prev, newLink]);
      }
    }
  };

  const setFeaturedCompany = (companyId: string, featured: boolean) => {
    setCompanies(prev => prev.map(c => {
      if (c.id === companyId) {
        return { ...c, is_featured: featured, updated_at: new Date().toISOString() };
      }
      return c;
    }));

    if (featured) {
      // Add "Featured" badge
      const badgeId = 'badge-featured-co';
      const linkExists = companyBadges.some(cb => cb.company_id === companyId && cb.badge_id === badgeId);
      if (!linkExists) {
        const newLink: CompanyBadge = {
          id: `cb-${Date.now()}-feat`,
          company_id: companyId,
          badge_id: badgeId,
          issue_date: new Date().toISOString().split('T')[0],
          expiry_date: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          verification_code: `VER-${companyId.toUpperCase()}-FEAT`,
          status: 'Active'
        };
        setCompanyBadges(prev => [...prev, newLink]);
      }
    }
  };

  const deleteCompany = (companyId: string) => {
    setCompanies(prev => prev.filter(c => c.id !== companyId));
    setCompanyBadges(prev => prev.filter(cb => cb.company_id !== companyId));
    setReviews(prev => prev.filter(r => r.company_id !== companyId));
    setLeads(prev => prev.filter(l => l.company_id !== companyId));
    setRankingEntries(prev => prev.filter(re => re.company_id !== companyId));
  };

  const submitReview = (newRev: Omit<Review, 'id' | 'status' | 'created_at'>) => {
    const fullRev: Review = {
      ...newRev,
      id: `rev-${Date.now()}`,
      status: 'Pending', // Awaiting admin approval
      verification_status: 'Pending Email',
      labels: [],
      created_at: new Date().toISOString()
    };
    setReviews(prev => [...prev, fullRev]);
  };

  const updateReviewVerificationStatus = (
    reviewId: string, 
    verification_status: Review['verification_status'], 
    disputeReason?: string
  ) => {
    setReviews(prev => prev.map(r => {
      if (r.id !== reviewId) return r;

      let status = r.status;
      let labels = r.labels || [];

      if (verification_status === 'Waiting for Vendor') {
        labels = ['Verified Business Email'];
        status = 'Pending';
      } else if (verification_status === 'Verified Customer') {
        labels = ['Verified Business Email', 'Vendor Verified Customer', 'Published'];
        status = 'Approved';
      } else if (verification_status === 'Not Our Customer' || verification_status === 'Disputed') {
        labels = ['Verified Business Email', 'Disputed', 'Under Review'];
        status = 'Flagged';
      } else if (verification_status === 'Published') {
        labels = ['Verified Business Email', 'Published'];
        status = 'Approved';
      } else if (verification_status === 'Rejected') {
        labels = [];
        status = 'Rejected';
      }

      return {
        ...r,
        verification_status,
        status,
        labels,
        dispute_reason: disputeReason || r.dispute_reason
      };
    }));

    // Recalculate badge checks after approval
    if (verification_status === 'Verified Customer' || verification_status === 'Published') {
      setTimeout(() => {
        setReviews(currentReviews => {
          const review = currentReviews.find(r => r.id === reviewId);
          if (!review) return currentReviews;
          
          const companyId = review.company_id;
          const approved = currentReviews.filter(r => r.company_id === companyId && (r.status === 'Approved' || r.verification_status === 'Verified Customer' || r.verification_status === 'Published'));
          const sum = approved.reduce((acc, val) => acc + val.rating, 0);
          const avg = approved.length > 0 ? sum / approved.length : 0;

          if (avg >= 4.5 && approved.length >= 5) {
            setCompanyBadges(currentLinks => {
              const badgeId = 'badge-best-reviewed';
              const linkExists = currentLinks.some(cb => cb.company_id === companyId && cb.badge_id === badgeId);
              if (!linkExists) {
                return [...currentLinks, {
                  id: `cb-${Date.now()}-bestrev`,
                  company_id: companyId,
                  badge_id: badgeId,
                  issue_date: new Date().toISOString().split('T')[0],
                  expiry_date: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
                  verification_code: `VER-${companyId.toUpperCase()}-BESTREV`,
                  status: 'Active'
                }];
              }
              return currentLinks;
            });
          }
          return currentReviews;
        });
      }, 100);
    }
  };

  const approveReview = (reviewId: string) => {
    setReviews(prev => prev.map(r => {
      if (r.id === reviewId) {
        return { 
          ...r, 
          status: 'Approved', 
          verification_status: 'Published',
          labels: ['Verified Business Email', 'Published']
        };
      }
      return r;
    }));

    // Trigger score checking after approval to see if they earned a "Best Reviewed" badge (avg rating >= 4.5, count >= 5)
    // We can do this in a state hook or here:
    setTimeout(() => {
      setReviews(currentReviews => {
        const review = currentReviews.find(r => r.id === reviewId);
        if (!review) return currentReviews;
        
        const companyId = review.company_id;
        const approved = currentReviews.filter(r => r.company_id === companyId && r.status === 'Approved');
        const sum = approved.reduce((acc, val) => acc + val.rating, 0);
        const avg = approved.length > 0 ? sum / approved.length : 0;

        if (avg >= 4.5 && approved.length >= 5) {
          // Grant "Best Reviewed" badge
          setCompanyBadges(currentLinks => {
            const badgeId = 'badge-best-reviewed';
            const linkExists = currentLinks.some(cb => cb.company_id === companyId && cb.badge_id === badgeId);
            if (!linkExists) {
              return [...currentLinks, {
                id: `cb-${Date.now()}-bestrev`,
                company_id: companyId,
                badge_id: badgeId,
                issue_date: new Date().toISOString().split('T')[0],
                expiry_date: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
                verification_code: `VER-${companyId.toUpperCase()}-BESTREV`,
                status: 'Active'
              }];
            }
            return currentLinks;
          });
        }
        return currentReviews;
      });
    }, 100);
  };

  const rejectReview = (reviewId: string) => {
    setReviews(prev => prev.map(r => r.id === reviewId ? { ...r, status: 'Rejected', verification_status: 'Rejected' } : r));
  };

  const flagReview = (reviewId: string) => {
    setReviews(prev => prev.map(r => r.id === reviewId ? { ...r, status: 'Flagged' } : r));
  };

  const deleteReview = (reviewId: string) => {
    setReviews(prev => prev.filter(r => r.id !== reviewId));
  };

  const submitLead = (newLead: Omit<Lead, 'id' | 'status' | 'created_at'>) => {
    const fullLead: Lead = {
      ...newLead,
      id: `lead-${Date.now()}`,
      status: 'New',
      created_at: new Date().toISOString()
    };
    setLeads(prev => [...prev, fullLead]);

    // Track as an analytics event
    setAnalyticsEvents(prev => [...prev, {
      id: `ae-lead-${Date.now()}`,
      company_id: newLead.company_id,
      event_type: 'Lead Submission',
      source: 'Company Profile Lead Form',
      created_at: new Date().toISOString()
    }]);
  };

  const updateLeadStatus = (leadId: string, status: Lead['status']) => {
    setLeads(prev => prev.map(l => l.id === leadId ? { ...l, status } : l));
  };

  const submitClaim = (claimData: Omit<CompanyClaim, 'id' | 'status' | 'created_at'>) => {
    const newClaim: CompanyClaim = {
      ...claimData,
      id: `claim-${Date.now()}`,
      status: 'Pending',
      created_at: new Date().toISOString()
    };
    setClaims(prev => [...prev, newClaim]);
  };

  const approveClaim = (claimId: string) => {
    const claim = claims.find(cl => cl.id === claimId);
    if (!claim) return;

    setClaims(prev => prev.map(cl => cl.id === claimId ? { ...cl, status: 'Approved' } : cl));

    // Link owner user to company
    setCompanies(prev => prev.map(c => {
      if (c.id === claim.company_id) {
        return { 
          ...c, 
          owner_user_id: `user-claimed-${claimId}`, // Simulate owner registration
          is_verified: true, // Claims auto verify the company
          updated_at: new Date().toISOString() 
        };
      }
      return c;
    }));
  };

  const rejectClaim = (claimId: string) => {
    setClaims(prev => prev.map(cl => cl.id === claimId ? { ...cl, status: 'Rejected' } : cl));
  };

  const saveBlogPost = (post: BlogPost) => {
    setBlogPosts(prev => {
      const exists = prev.some(p => p.id === post.id);
      if (exists) {
        return prev.map(p => p.id === post.id ? post : p);
      } else {
        return [...prev, post];
      }
    });
  };

  const createBlogPost = (post: Omit<BlogPost, 'id' | 'published_at'>) => {
    const newPost: BlogPost = {
      ...post,
      id: `post-${Date.now()}`,
      published_at: new Date().toISOString()
    };
    setBlogPosts(prev => [...prev, newPost]);
  };

  const deleteBlogPost = (id: string) => {
    setBlogPosts(prev => prev.filter(p => p.id !== id));
  };

  const addRanking = (ranking: Ranking, entries: Omit<RankingEntry, 'id'>[]) => {
    const rId = `rank-${Date.now()}`;
    const newRanking: Ranking = { ...ranking, id: rId };
    
    const formattedEntries: RankingEntry[] = entries.map((entry, index) => ({
      ...entry,
      id: `re-${Date.now()}-${index}`,
      ranking_id: rId
    }));

    setRankings(prev => [...prev, newRanking]);
    setRankingEntries(prev => [...prev, ...formattedEntries]);
  };

  const updateRankingEntries = (rankingId: string, entries: Omit<RankingEntry, 'id'>[]) => {
    // Clear old entries for this ranking
    setRankingEntries(prev => {
      const filtered = prev.filter(re => re.ranking_id !== rankingId);
      const newEntries: RankingEntry[] = entries.map((e, index) => ({
        ...e,
        id: `re-u-${rankingId}-${index}`,
        ranking_id: rankingId
      }));
      return [...filtered, ...newEntries];
    });
  };

  const addBadgeToCompany = (companyId: string, badgeId: string) => {
    const badgeLink: CompanyBadge = {
      id: `cb-${Date.now()}`,
      company_id: companyId,
      badge_id: badgeId,
      issue_date: new Date().toISOString().split('T')[0],
      expiry_date: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      verification_code: `VER-${companyId.toUpperCase()}-${badgeId.replace('badge-', '').toUpperCase()}`,
      status: 'Active'
    };
    setCompanyBadges(prev => [...prev, badgeLink]);
  };

  const removeBadgeFromCompany = (id: string) => {
    setCompanyBadges(prev => prev.filter(cb => cb.id !== id));
  };

  const createBadge = (badge: Omit<Badge, 'id'>) => {
    const newBadge: Badge = {
      ...badge,
      id: `badge-${badge.slug || Date.now()}`
    };
    setBadges(prev => [...prev, newBadge]);
    showToast('Trust badge created successfully!', 'success');
  };

  const updateBadge = (id: string, updates: Partial<Badge>) => {
    setBadges(prev => prev.map(b => {
      if (b.id === id) {
        return {
          ...b,
          ...updates,
          design_style: {
            ...b.design_style,
            ...updates.design_style
          } as any
        };
      }
      return b;
    }));
    showToast('Trust badge updated successfully!', 'success');
  };

  const deleteBadge = (id: string) => {
    setBadges(prev => prev.filter(b => b.id !== id));
    setCompanyBadges(prev => prev.filter(cb => cb.badge_id !== id));
    showToast('Trust badge removed successfully!', 'success');
  };

  const upgradeSubscription = (companyId: string, plan: Subscription['plan_name']) => {
    const subPrice = plan === 'Starter' ? 5 : plan === 'Premium' ? 15 : plan === 'Future Featured' ? 49 : 0;
    
    // Deactivate previous subscriptions for this company
    setSubscriptions(prev => {
      const inactive = prev.map(s => s.company_id === companyId ? { ...s, status: 'Canceled' as const } : s);
      const newSub: Subscription = {
        id: `sub-${Date.now()}`,
        company_id: companyId,
        plan_name: plan,
        price: subPrice,
        status: 'Active',
        start_date: new Date().toISOString().split('T')[0],
        end_date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
      };
      return [...inactive, newSub];
    });

    // Add payment log
    if (subPrice > 0) {
      setPayments(prev => [...prev, {
        id: `pay-${Date.now()}`,
        company_id: companyId,
        amount: subPrice,
        currency: 'USD',
        status: 'Successful',
        provider: 'Stripe',
        created_at: new Date().toISOString()
      }]);
    }

    // Auto add premium badges if Premium
    if (plan === 'Premium') {
      addBadgeToCompany(companyId, 'badge-premium-partner');
    }
  };

  const updateRankingConfig = (config: RankingConfig) => {
    setRankingConfig(config);
    showToast('Organic ranking prioritization weights saved successfully!', 'success');
  };

  const updateCategorySEO = (categoryId: string, metaTitle: string, metaDescription: string, ogImageUrl?: string) => {
    setCategories(prev => prev.map(cat => {
      if (cat.id === categoryId) {
        return {
          ...cat,
          meta_title: metaTitle,
          meta_description: metaDescription,
          og_image_url: ogImageUrl
        };
      }
      return cat;
    }));
    showToast('Category SEO metadata updated successfully!', 'success');
  };

  const subscribeToNewsletter = (email: string) => {
    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail) {
      return { success: false, message: 'Please enter a valid email address.' };
    }
    
    // Check if already exists
    const exists = newsletterSubscribers.some(s => s.email === cleanEmail);
    if (exists) {
      // Find the existing one and check if it is active or unsubscribed
      const sub = newsletterSubscribers.find(s => s.email === cleanEmail);
      if (sub?.status === 'Active') {
        return { success: false, message: 'This email is already subscribed to our newsletter.' };
      } else {
        // Reactivate
        setNewsletterSubscribers(prev => prev.map(s => s.email === cleanEmail ? { ...s, status: 'Active' as const } : s));
        return { success: true, message: 'Welcome back! Your subscription has been reactivated successfully.' };
      }
    }

    const newSubscriber: NewsletterSubscriber = {
      id: `sub-${Date.now()}`,
      email: cleanEmail,
      created_at: new Date().toISOString(),
      status: 'Active'
    };

    setNewsletterSubscribers(prev => [...prev, newSubscriber]);
    return { success: true, message: 'Thank you for subscribing! You are now on our list.' };
  };

  const unsubscribeNewsletter = (id: string) => {
    setNewsletterSubscribers(prev => prev.map(s => s.id === id ? { ...s, status: 'Unsubscribed' as const } : s));
  };

  const toggleBookmarkCompany = (companyId: string) => {
    setBookmarkedCompanyIds(prev => {
      if (prev.includes(companyId)) {
        return prev.filter(id => id !== companyId);
      } else {
        return [...prev, companyId];
      }
    });
  };

  const createVendorArticle = (art: Omit<VendorArticle, 'id' | 'status' | 'created_at'>) => {
    const newArt: VendorArticle = {
      ...art,
      id: `va-${Date.now()}`,
      status: 'Submitted for Review',
      created_at: new Date().toISOString()
    };
    setVendorArticles(prev => [...prev, newArt]);
  };

  const updateVendorArticleStatus = (id: string, status: VendorArticle['status'], rejectionReason?: string) => {
    setVendorArticles(prev => prev.map(a => {
      if (a.id === id) {
        return {
          ...a,
          status,
          rejection_reason: rejectionReason || a.rejection_reason,
          published_at: status === 'Published' ? new Date().toISOString() : a.published_at
        };
      }
      return a;
    }));
  };

  // Ads & Traffic Actions
  const createAdCampaign = (camp: Omit<AdCampaign, 'id' | 'status' | 'created_at' | 'updated_at'>) => {
    const newCamp: AdCampaign = {
      ...camp,
      id: `campaign-${Date.now()}`,
      status: 'Under Review',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
    setAdCampaigns(prev => [...prev, newCamp]);
  };

  const updateAdCampaignStatus = (id: string, status: AdCampaign['status'], rejectionReason?: string) => {
    setAdCampaigns(prev => prev.map(c => {
      if (c.id === id) {
        return {
          ...c,
          status,
          rejection_reason: rejectionReason || c.rejection_reason,
          updated_at: new Date().toISOString()
        };
      }
      return c;
    }));
  };

  const updateAdCampaign = (id: string, updates: Partial<AdCampaign>) => {
    setAdCampaigns(prev => prev.map(c => {
      if (c.id === id) {
        return {
          ...c,
          ...updates,
          updated_at: new Date().toISOString()
        };
      }
      return c;
    }));
  };

  const recordAdMetric = (campaignId: string, eventType: 'impressions' | 'clicks', sourcePage = '/') => {
    const today = new Date().toISOString().split('T')[0];
    setAdMetrics(prev => {
      const index = prev.findIndex(m => m.campaign_id === campaignId && m.date === today && m.source_page === sourcePage);
      if (index !== -1) {
        return prev.map((m, idx) => {
          if (idx === index) {
            const updatedImpressions = eventType === 'impressions' ? m.impressions + 1 : m.impressions;
            const updatedClicks = eventType === 'clicks' ? m.clicks + 1 : m.clicks;
            const updatedCtr = updatedImpressions > 0 ? parseFloat(((updatedClicks / updatedImpressions) * 100).toFixed(2)) : 0;
            return {
              ...m,
              impressions: updatedImpressions,
              clicks: updatedClicks,
              ctr: updatedCtr
            };
          }
          return m;
        });
      } else {
        const newMetric: AdMetric = {
          id: `metric-${Date.now()}`,
          campaign_id: campaignId,
          impressions: eventType === 'impressions' ? 1 : 0,
          clicks: eventType === 'clicks' ? 1 : 0,
          ctr: eventType === 'clicks' ? 100 : 0,
          source_page: sourcePage,
          date: today,
          created_at: new Date().toISOString()
        };
        return [...prev, newMetric];
      }
    });
  };

  const recordTrafficEvent = (companyId: string, eventType: TrafficEvent['event_type'], sourcePage = '/', campaignId?: string) => {
    const company = companies.find(c => c.id === companyId);
    const newEvent: TrafficEvent = {
      id: `te-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      company_id: companyId,
      event_type: eventType,
      source_page: sourcePage,
      source_category: company?.main_category_id,
      source_country: company?.country,
      user_country: 'United States',
      campaign_id: campaignId,
      created_at: new Date().toISOString()
    };
    setTrafficEvents(prev => [...prev, newEvent]);

    // Also keep legacy analytics in sync
    setAnalyticsEvents(prev => [...prev, {
      id: `ae-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      company_id: companyId,
      event_type: eventType === 'Profile View' ? 'Profile View' : eventType === 'Website Click' ? 'Website Click' : 'Lead Submission',
      source: sourcePage,
      created_at: new Date().toISOString()
    }]);
  };

  // CMS Actions
  const updateSitePageSEO = (id: string, seo: { meta_title: string; meta_description: string; og_title?: string; og_description?: string }) => {
    setSitePages(prev => prev.map(p => p.id === id ? { ...p, ...seo } : p));
  };

  const updatePageSection = (id: string, section: Partial<PageSection>) => {
    setPageSections(prev => prev.map(s => s.id === id ? { ...s, ...section } : s));
  };

  const updatePricingPlan = (id: string, plan: Partial<PricingPlan>) => {
    setPricingPlans(prev => prev.map(p => p.id === id ? { ...p, ...plan } : p));
  };

  const updatePricingFeatures = (planId: string, features: { id?: string; feature_text: string; sort_order: number }[]) => {
    setPricingFeatures(prev => {
      const filtered = prev.filter(f => f.plan_id !== planId);
      const newFeatures = features.map((f, i) => ({
        id: f.id || `pf-${planId}-${Date.now()}-${i}`,
        plan_id: planId,
        feature_text: f.feature_text,
        sort_order: f.sort_order
      }));
      return [...filtered, ...newFeatures];
    });
  };

  const updateNavItems = (items: NavItem[]) => {
    setNavItems(items);
  };

  const updateFaqItem = (id: string, faq: Partial<FaqItem>) => {
    setFaqItems(prev => prev.map(f => f.id === id ? { ...f, ...faq } : f));
  };

  const addFaqItem = (faq: Omit<FaqItem, 'id'>) => {
    const newItem: FaqItem = {
      ...faq,
      id: `faq-${Date.now()}`
    };
    setFaqItems(prev => [...prev, newItem]);
  };

  const showToast = (message: string, type: 'success' | 'error' | 'info' = 'success') => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    const newToast: Toast = { id, message, type };
    setToasts(prev => [...prev, newToast]);
    // Auto-remove after 4 seconds
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  const fetchActiveBids = async () => {
    try {
      const res = await fetch('/api/ads/admin');
      if (!res.ok) throw new Error('Failed to fetch active bids');
      return await res.json();
    } catch (err: any) {
      console.error(err);
      return { bids: [] };
    }
  };

  const placeAdBid = async (bid: any) => {
    try {
      const res = await fetch('/api/ads/bid', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bid),
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || 'Failed to place ad bid');
      }
      const data = await res.json();
      
      const newBid = data.bid;
      if (newBid) {
        const newCamp: AdCampaign = {
          id: newBid.id,
          vendor_id: newBid.vendor_id || 'anonymous',
          company_id: newBid.company_id || 'co-custom',
          campaign_name: newBid.campaign_name || 'General Display Campaign',
          ad_title: newBid.ad_title,
          image_url: newBid.image_url,
          destination_url: newBid.destination_url,
          placement: newBid.placement,
          target_category: 'all',
          target_country: 'Global',
          start_date: new Date().toISOString().split('T')[0],
          end_date: new Date(Date.now() + 30 * 24 * 3600 * 1000).toISOString().split('T')[0],
          budget: `$${newBid.bid_amount}`,
          budget_limit: newBid.bid_amount,
          status: 'Active',
          created_at: newBid.created_at || new Date().toISOString(),
          updated_at: newBid.updated_at || new Date().toISOString()
        };
        setAdCampaigns(prev => [...prev, newCamp]);
      }

      showToast('Banner ad successfully initialized and activated!', 'success');
      return data;
    } catch (err: any) {
      showToast(err.message || 'Failed to place bid', 'error');
      throw err;
    }
  };

  const overrideAdBid = async (params: any) => {
    try {
      const res = await fetch('/api/ads/admin/override', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(params),
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || 'Failed to override ad bid');
      }
      showToast('Ad credits and status overridden by admin!', 'success');
      return await res.json();
    } catch (err: any) {
      showToast(err.message || 'Failed to override', 'error');
      throw err;
    }
  };

  const getWeightedAdForSlot = (placementName: string = '', size?: string): AdCampaign | null => {
    const activeCamps = adCampaigns.filter(c => c.status === 'Active');
    if (activeCamps.length === 0) return null;

    // Resolve matching candidates based on exact placement name, targetPlacement mapping, or size fallback
    let targetPlacements: string[] = [];

    if (placementName) {
      if (placementName.includes('Sidebar')) {
        targetPlacements = ['Category Page Sidebar', 'Ranking Page Sidebar'];
      } else if (placementName.includes('Featured')) {
        targetPlacements = ['Home Page Featured'];
      } else if (placementName.includes('Banner') || placementName.includes('Leaderboard') || placementName.includes('Middle')) {
        targetPlacements = ['Company Page Banner', 'Insights Middle', 'Footer Banner'];
      } else {
        targetPlacements = [placementName];
      }
    }

    // Filter campaigns matching any of the resolved placements
    let matching = activeCamps.filter(c => targetPlacements.includes(c.placement));

    // Fallback if matching is empty, filter by size
    if (matching.length === 0 && size) {
      if (size === 'sidebar') {
        matching = activeCamps.filter(c => 
          c.placement === 'Category Page Sidebar' || 
          c.placement === 'Ranking Page Sidebar'
        );
      } else if (size === 'leaderboard') {
        matching = activeCamps.filter(c => 
          c.placement === 'Company Page Banner' || 
          c.placement === 'Insights Middle' || 
          c.placement === 'Footer Banner'
        );
      } else {
        matching = activeCamps.filter(c => c.placement === 'Home Page Featured');
      }
    }

    // If still empty, use all active ones as candidates
    if (matching.length === 0) {
      matching = activeCamps;
    }

    if (matching.length === 0) return null;

    // Implement Roulette Wheel Selection (fair weighted rotation)
    // For active $5/month banner ads, each has an equal slice of views unless specified otherwise
    // We use budget_limit or priority_weight or a flat weight of 5 as the weight.
    const totalWeight = matching.reduce((sum, c) => {
      const weight = c.budget_limit && c.budget_limit > 0 ? c.budget_limit : 5;
      return sum + weight;
    }, 0);

    if (totalWeight <= 0) return matching[0];

    const randomVal = Math.random() * totalWeight;
    let runningSum = 0;
    for (const camp of matching) {
      const weight = camp.budget_limit && camp.budget_limit > 0 ? camp.budget_limit : 5;
      runningSum += weight;
      if (randomVal <= runningSum) {
        return camp;
      }
    }

    return matching[0];
  };

  const serveAdForSlot = async (placement: string) => {
    try {
      const res = await fetch(`/api/ads/serve?placement=${encodeURIComponent(placement)}`);
      if (!res.ok) throw new Error('Failed to serve ad');
      return await res.json();
    } catch (err: any) {
      console.error('Server ad fetch failed, falling back to local weighted selection:', err);
      const fallbackAd = getWeightedAdForSlot(placement);
      return { ad: fallbackAd };
    }
  };

  const renewAdSubscription = async (bidId: string) => {
    try {
      const res = await fetch('/api/ads/renew', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ bid_id: bidId }),
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || 'Failed to renew ad');
      }
      showToast('Banner ad subscription renewed for 30 days!', 'success');
      return await res.json();
    } catch (err: any) {
      showToast(err.message || 'Failed to renew subscription', 'error');
      throw err;
    }
  };

  return (
    <AppContext.Provider value={{
      rankingConfig,
      updateRankingConfig,
      currentUser,
      setCurrentUser,
      availableRoles,
      switchUserRole,
      companies,
      setCompanies,
      categories,
      countries,
      reviews,
      setReviews,
      badges,
      companyBadges,
      rankings,
      rankingEntries,
      leads,
      setLeads,
      subscriptions,
      payments,
      blogPosts,
      claims,
      analyticsEvents,
      newsletterSubscribers,
      vendorArticles,
      toasts,
      showToast,
      removeToast,
      addCompany,
      approveCompany,
      rejectCompany,
      verifyCompany,
      setFeaturedCompany,
      deleteCompany,
      submitReview,
      approveReview,
      rejectReview,
      flagReview,
      deleteReview,
      updateReviewVerificationStatus,
      submitLead,
      updateLeadStatus,
      submitClaim,
      approveClaim,
      rejectClaim,
      saveBlogPost,
      createBlogPost,
      deleteBlogPost,
      addRanking,
      updateRankingEntries,
      addBadgeToCompany,
      removeBadgeFromCompany,
      setBadges,
      createBadge,
      updateBadge,
      deleteBadge,
      upgradeSubscription,
      updateCategorySEO,
      subscribeToNewsletter,
      unsubscribeNewsletter,
      createVendorArticle,
      updateVendorArticleStatus,
      bookmarkedCompanyIds,
      toggleBookmarkCompany,
      getCompanyReviews,
      getCompanyAverageRating,
      getCompanyBadgesList,
      getCompanyRankingScore,
      adCampaigns,
      adMetrics,
      trafficEvents,
      createAdCampaign,
      updateAdCampaignStatus,
      updateAdCampaign,
      recordAdMetric,
      recordTrafficEvent,
      sitePages,
      pageSections,
      pricingPlans,
      pricingFeatures,
      navItems,
      faqItems,
      updateSitePageSEO,
      updatePageSection,
      updatePricingPlan,
      updatePricingFeatures,
      updateNavItems,
      updateFaqItem,
      addFaqItem,
      fetchActiveBids,
      placeAdBid,
      overrideAdBid,
      serveAdForSlot,
      getWeightedAdForSlot,
      renewAdSubscription
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

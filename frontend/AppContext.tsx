import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  Company, Category, Review, Badge, CompanyBadge, Ranking, RankingEntry, 
  Lead, BlogPost, Subscription, Payment, CompanyClaim, User, UserRole, AnalyticsEvent, NewsletterSubscriber, VendorArticle
} from '../shared/types';
import { 
  INITIAL_CATEGORIES, INITIAL_COUNTRIES, INITIAL_BADGES, INITIAL_COMPANIES, 
  INITIAL_REVIEWS, INITIAL_COMPANY_BADGES, INITIAL_RANKINGS, INITIAL_RANKING_ENTRIES, 
  INITIAL_LEADS, INITIAL_BLOG_POSTS, INITIAL_SUBSCRIBERS, INITIAL_PAYMENTS, INITIAL_CLAIMS,
  INITIAL_NEWSLETTER_SUBSCRIBERS
} from './mockData';

interface AppContextType {
  // Current logged in user context for demo purposes
  currentUser: User;
  setCurrentUser: (user: User) => void;
  availableRoles: { label: string; role: UserRole; email: string }[];
  switchUserRole: (role: UserRole) => void;

  // Database-like arrays
  companies: Company[];
  categories: Category[];
  countries: string[];
  reviews: Review[];
  badges: Badge[];
  companyBadges: CompanyBadge[];
  rankings: Ranking[];
  rankingEntries: RankingEntry[];
  leads: Lead[];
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
  deleteBlogPost: (id: string) => void;

  addRanking: (ranking: Ranking, entries: Omit<RankingEntry, 'id'>[]) => void;
  updateRankingEntries: (rankingId: string, entries: Omit<RankingEntry, 'id'>[]) => void;

  addBadgeToCompany: (companyId: string, badgeId: string) => void;
  removeBadgeFromCompany: (id: string) => void;

  upgradeSubscription: (companyId: string, plan: Subscription['plan_name']) => void;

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
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Current user configuration
  const [currentUser, setCurrentUser] = useState<User>(() => {
    const saved = localStorage.getItem('hr_user');
    return saved ? JSON.parse(saved) : {
      id: 'user-admin',
      name: 'Super Admin',
      email: 'growthmarketing@intalent.asia',
      role: 'Super Admin',
      created_at: new Date().toISOString()
    };
  });

  // Load from localStorage or seed files
  const [companies, setCompanies] = useState<Company[]>(() => {
    const saved = localStorage.getItem('hr_companies');
    return saved ? JSON.parse(saved) : INITIAL_COMPANIES;
  });

  const [reviews, setReviews] = useState<Review[]>(() => {
    const saved = localStorage.getItem('hr_reviews');
    return saved ? JSON.parse(saved) : INITIAL_REVIEWS;
  });

  const [leads, setLeads] = useState<Lead[]>(() => {
    const saved = localStorage.getItem('hr_leads');
    return saved ? JSON.parse(saved) : INITIAL_LEADS;
  });

  const [claims, setClaims] = useState<CompanyClaim[]>(() => {
    const saved = localStorage.getItem('hr_claims');
    return saved ? JSON.parse(saved) : INITIAL_CLAIMS;
  });

  const [blogPosts, setBlogPosts] = useState<BlogPost[]>(() => {
    const saved = localStorage.getItem('hr_blog_posts');
    return saved ? JSON.parse(saved) : INITIAL_BLOG_POSTS;
  });

  const [companyBadges, setCompanyBadges] = useState<CompanyBadge[]>(() => {
    const saved = localStorage.getItem('hr_company_badges');
    return saved ? JSON.parse(saved) : INITIAL_COMPANY_BADGES;
  });

  const [rankingEntries, setRankingEntries] = useState<RankingEntry[]>(() => {
    const saved = localStorage.getItem('hr_ranking_entries');
    return saved ? JSON.parse(saved) : INITIAL_RANKING_ENTRIES;
  });

  const [rankings, setRankings] = useState<Ranking[]>(() => {
    const saved = localStorage.getItem('hr_rankings');
    return saved ? JSON.parse(saved) : INITIAL_RANKINGS;
  });

  const [subscriptions, setSubscriptions] = useState<Subscription[]>(() => {
    const saved = localStorage.getItem('hr_subscriptions');
    return saved ? JSON.parse(saved) : INITIAL_SUBSCRIBERS;
  });

  const [newsletterSubscribers, setNewsletterSubscribers] = useState<NewsletterSubscriber[]>(() => {
    const saved = localStorage.getItem('hr_newsletter_subscribers');
    return saved ? JSON.parse(saved) : INITIAL_NEWSLETTER_SUBSCRIBERS;
  });

  const [payments, setPayments] = useState<Payment[]>(() => {
    const saved = localStorage.getItem('hr_payments');
    return saved ? JSON.parse(saved) : INITIAL_PAYMENTS;
  });

  const [analyticsEvents, setAnalyticsEvents] = useState<AnalyticsEvent[]>(() => {
    const saved = localStorage.getItem('hr_analytics');
    if (saved) return JSON.parse(saved);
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
    const saved = localStorage.getItem('hr_bookmarked_companies');
    return saved ? JSON.parse(saved) : [];
  });

  const [vendorArticles, setVendorArticles] = useState<VendorArticle[]>(() => {
    const saved = localStorage.getItem('hr_vendor_articles');
    if (saved) return JSON.parse(saved);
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

  // Categories & Countries are static or slow-changing but loaded into state:
  const [categories] = useState<Category[]>(INITIAL_CATEGORIES);
  const [countries] = useState<string[]>(INITIAL_COUNTRIES);
  const [badges] = useState<Badge[]>(INITIAL_BADGES);

  // Synchronizers
  useEffect(() => {
    localStorage.setItem('hr_user', JSON.stringify(currentUser));
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('hr_companies', JSON.stringify(companies));
  }, [companies]);

  useEffect(() => {
    localStorage.setItem('hr_reviews', JSON.stringify(reviews));
  }, [reviews]);

  useEffect(() => {
    localStorage.setItem('hr_leads', JSON.stringify(leads));
  }, [leads]);

  useEffect(() => {
    localStorage.setItem('hr_claims', JSON.stringify(claims));
  }, [claims]);

  useEffect(() => {
    localStorage.setItem('hr_blog_posts', JSON.stringify(blogPosts));
  }, [blogPosts]);

  useEffect(() => {
    localStorage.setItem('hr_company_badges', JSON.stringify(companyBadges));
  }, [companyBadges]);

  useEffect(() => {
    localStorage.setItem('hr_ranking_entries', JSON.stringify(rankingEntries));
  }, [rankingEntries]);

  useEffect(() => {
    localStorage.setItem('hr_rankings', JSON.stringify(rankings));
  }, [rankings]);

  useEffect(() => {
    localStorage.setItem('hr_subscriptions', JSON.stringify(subscriptions));
  }, [subscriptions]);

  useEffect(() => {
    localStorage.setItem('hr_newsletter_subscribers', JSON.stringify(newsletterSubscribers));
  }, [newsletterSubscribers]);

  useEffect(() => {
    localStorage.setItem('hr_payments', JSON.stringify(payments));
  }, [payments]);

  useEffect(() => {
    localStorage.setItem('hr_analytics', JSON.stringify(analyticsEvents));
  }, [analyticsEvents]);

  useEffect(() => {
    localStorage.setItem('hr_bookmarked_companies', JSON.stringify(bookmarkedCompanyIds));
  }, [bookmarkedCompanyIds]);

  useEffect(() => {
    localStorage.setItem('hr_vendor_articles', JSON.stringify(vendorArticles));
  }, [vendorArticles]);

  // Available roles for switcher
  const availableRoles: { label: string; role: UserRole; email: string }[] = [
    { label: 'Public Visitor', role: 'Visitor', email: 'visitor@company.com' },
    { label: 'Reviewer Account', role: 'Reviewer', email: 'dinesh@techpartners.example.com' },
    { label: 'Company Vendor (Free)', role: 'Company User', email: 'anjali@payrollio.example.com' },
    { label: 'Company Vendor (Premium)', role: 'Company User', email: 'growthmarketing@intalent.asia' },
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
      // Free vendor: PayRollio owner
      // Premium vendor: TalentLanka owner
      const isPremium = currentUser.email === 'growthmarketing@intalent.asia' || currentUser.email === 'admin@hrindex.global';
      setCurrentUser({
        id: isPremium ? 'user-vendor-1' : 'user-vendor-2',
        name: isPremium ? 'TalentLanka Solutions Co.' : 'PayRollio Co.',
        email: isPremium ? 'growthmarketing@intalent.asia' : 'anjali@payrollio.example.com',
        role: 'Company User',
        companyId: isPremium ? 'co-1' : 'co-2',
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

  // Dynamic Score Algorithm (1-100)
  const getCompanyRankingScore = (companyId: string) => {
    const company = companies.find(c => c.id === companyId);
    if (!company) return 0;

    let score = 0;

    // 1. Verified business details: 15 points
    if (company.is_verified) score += 15;

    // 2. Review quality and count: 25 points
    const approvedReviews = reviews.filter(r => r.company_id === companyId && r.status === 'Approved');
    const avgRating = getCompanyAverageRating(companyId);
    if (approvedReviews.length > 0) {
      // Core rating: rating out of 5 mapped to 15 points
      score += Math.round((avgRating / 5) * 15);
      // Volume: 2 points per approved review up to a max of 10 points
      score += Math.min(approvedReviews.length * 2, 10);
    }

    // 3. Profile completeness: 15 points
    if (company.description && company.description.length > 20) score += 4;
    if (company.about && company.about.length > 100) score += 4;
    if (company.website) score += 3;
    if (company.city && company.country) score += 2;
    if (company.founded_year && company.company_size) score += 2;

    // 4. Category relevance: 10 points
    if (company.main_category_id) score += 10;

    // 5. Website quality / domain claims: 10 points
    // Claimed or HTTPS website
    if (company.website && company.website.startsWith('https://')) {
      score += 10;
    } else if (company.website) {
      score += 5;
    }

    // 6. Case studies / portfolio proof: 10 points
    // Let's assume if they have a long description and a claimed profile, or are featured
    if (company.is_featured || company.owner_user_id) {
      score += 10;
    } else if (company.about && company.about.length > 200) {
      score += 6;
    }

    // 7. User engagement / subscription plan tier: 10 points
    const sub = subscriptions.find(s => s.company_id === companyId && s.status === 'Active');
    if (sub) {
      if (sub.plan_name === 'Premium') score += 10;
      else if (sub.plan_name === 'Starter') score += 7;
      else score += 3;
    } else {
      score += 3;
    }

    // 8. Freshness / recent activity: 5 points
    // If updated in 2026, award 5 points.
    if (company.updated_at && company.updated_at.includes('2026')) {
      score += 5;
    } else {
      score += 2;
    }

    return Math.min(score, 100);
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

  const upgradeSubscription = (companyId: string, plan: Subscription['plan_name']) => {
    const subPrice = plan === 'Starter' ? 10 : plan === 'Premium' ? 20 : plan === 'Future Featured' ? 49 : 0;
    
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

  return (
    <AppContext.Provider value={{
      currentUser,
      setCurrentUser,
      availableRoles,
      switchUserRole,
      companies,
      categories,
      countries,
      reviews,
      badges,
      companyBadges,
      rankings,
      rankingEntries,
      leads,
      subscriptions,
      payments,
      blogPosts,
      claims,
      analyticsEvents,
      newsletterSubscribers,
      vendorArticles,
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
      deleteBlogPost,
      addRanking,
      updateRankingEntries,
      addBadgeToCompany,
      removeBadgeFromCompany,
      upgradeSubscription,
      subscribeToNewsletter,
      unsubscribeNewsletter,
      createVendorArticle,
      updateVendorArticleStatus,
      bookmarkedCompanyIds,
      toggleBookmarkCompany,
      getCompanyReviews,
      getCompanyAverageRating,
      getCompanyBadgesList,
      getCompanyRankingScore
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

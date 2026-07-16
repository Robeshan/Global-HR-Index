import { Company, Category, Review, Badge, CompanyBadge, Ranking, RankingEntry, Lead, BlogPost, Subscription, Payment, CompanyClaim, NewsletterSubscriber, AdCampaign, AdMetric, TrafficEvent, SitePage, PageSection, PricingPlan, PricingFeature, NavItem, FaqItem } from '../shared/types';
import { CENTRAL_CATEGORIES } from '../shared/constants/categories';

export const INITIAL_CATEGORIES: Category[] = CENTRAL_CATEGORIES;

export const INITIAL_COUNTRIES: string[] = [
  'United States',
  'Canada',
  'United Kingdom',
  'Australia',
  'Singapore',
  'Germany'
];

export const INITIAL_BADGES: Badge[] = [];

export const INITIAL_COMPANIES: Company[] = [];

export const INITIAL_REVIEWS: Review[] = [];

export const INITIAL_COMPANY_BADGES: CompanyBadge[] = [];

export const INITIAL_RANKINGS: Ranking[] = [];

export const INITIAL_RANKING_ENTRIES: RankingEntry[] = [];

export const INITIAL_LEADS: Lead[] = [];

export const INITIAL_BLOG_POSTS: BlogPost[] = [];

export const INITIAL_SUBSCRIBERS: Subscription[] = [];

export const INITIAL_PAYMENTS: Payment[] = [];

export const INITIAL_CLAIMS: CompanyClaim[] = [];

export const INITIAL_NEWSLETTER_SUBSCRIBERS: NewsletterSubscriber[] = [];

export const INITIAL_AD_CAMPAIGNS: AdCampaign[] = [];

export const INITIAL_AD_METRICS: AdMetric[] = [];

export const INITIAL_TRAFFIC_EVENTS: TrafficEvent[] = [];

export const INITIAL_SITE_PAGES: SitePage[] = [
  {
    id: 'page-home',
    page_key: 'home',
    title: 'Home Page Content Editor',
    slug: '/',
    status: 'Published',
    meta_title: 'Global HR Index | Top Rated HR software & Services',
    meta_description: 'Compare and rank leading global HR tools, payroll systems, and recruitment providers using vetted consumer reviews.'
  },
  {
    id: 'page-about',
    page_key: 'about',
    title: 'About Us Content Editor',
    slug: '/about',
    status: 'Published',
    meta_title: 'About Global HR Index | Independent Vendor Reviews',
    meta_description: 'Learn about our transparent evaluation methodology, our team, and how we keep review listings organic and authentic.'
  }
];

export const INITIAL_PAGE_SECTIONS: PageSection[] = [];

export const INITIAL_PRICING_PLANS: PricingPlan[] = [];

export const INITIAL_PRICING_FEATURES: PricingFeature[] = [];

export const INITIAL_NAV_ITEMS: NavItem[] = [];

export const INITIAL_FAQ_ITEMS: FaqItem[] = [];


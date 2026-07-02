export type UserRole = 'Visitor' | 'Reviewer' | 'Company User' | 'Admin' | 'Super Admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  companyId?: string; // If role is Company User, links to their claimed company
  created_at: string;
}

export interface Company {
  id: string;
  name: string;
  slug: string;
  website: string;
  logo_url: string; // Tailwind-styled color or abstract SVG pattern
  description: string;
  about: string; // Long description
  country: string;
  city: string;
  founded_year: number;
  company_size: string; // '1-10', '11-50', '51-200', '201-500', '500+'
  main_category_id: string;
  subcategories: string[]; // List of category IDs
  pricing_model: string; // 'Free', 'Subscription', 'Free Trial', 'Pay per Hire', 'Quote Based'
  target_customers: string[]; // ['SMEs', 'Enterprise', 'Startups', 'Agencies']
  languages: string[];
  regions_served: string[];
  status: 'Pending Approved' | 'Pending' | 'Approved' | 'Rejected'; // 'Approved' is visible in directory
  is_verified: boolean;
  is_featured: boolean;
  owner_user_id?: string; // Links to the claimed User
  created_at: string;
  updated_at: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  parent_id?: string; // e.g. "hr-software" or "hr-services"
  description: string;
  meta_title: string;
  meta_description: string;
}

export interface Review {
  id: string;
  company_id: string;
  reviewer_name: string;
  reviewer_email: string;
  reviewer_job_title: string;
  reviewer_company: string;
  review_type: 'Client' | 'User' | 'Candidate' | 'Partner';
  rating: number; // 1 to 5
  pros: string;
  cons: string;
  comment: string;
  would_recommend: boolean;
  status: 'Pending' | 'Approved' | 'Rejected' | 'Flagged';
  created_at: string;
}

export type BadgeType = 'Free' | 'Earned' | 'Paid';

export interface Badge {
  id: string;
  name: string;
  slug: string;
  type: BadgeType;
  description: string;
  requirement: string;
  design_style: {
    bgColor: string;
    textColor: string;
    borderColor: string;
    iconColor: string;
  };
}

export interface CompanyBadge {
  id: string;
  company_id: string;
  badge_id: string;
  issue_date: string;
  expiry_date: string;
  verification_code: string;
  status: 'Active' | 'Expired' | 'Revoked';
}

export interface Ranking {
  id: string;
  title: string;
  slug: string;
  category_id: string;
  country?: string; // Optional: specific to a country
  year: number;
  description: string;
  methodology: string;
  status: 'Draft' | 'Published';
}

export interface RankingEntry {
  id: string;
  ranking_id: string;
  company_id: string;
  rank_position: number;
  score: number; // calculated score out of 100
  is_sponsored: boolean;
}

export interface Lead {
  id: string;
  company_id: string;
  name: string;
  email: string;
  phone?: string;
  company_name: string;
  requirement: string;
  budget?: string;
  message: string;
  source_page: string;
  status: 'New' | 'Viewed' | 'Contacted' | 'Closed' | 'Spam';
  created_at: string;
}

export interface Subscription {
  id: string;
  company_id: string;
  plan_name: 'Free' | 'Starter' | 'Premium' | 'Future Featured';
  price: number;
  status: 'Active' | 'Past Due' | 'Canceled';
  start_date: string;
  end_date: string;
}

export interface Payment {
  id: string;
  company_id: string;
  amount: number;
  currency: string;
  status: 'Successful' | 'Pending' | 'Failed';
  provider: string; // 'Stripe' | 'PayPal'
  created_at: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string; // markdown or plain text
  featured_image: string; // random high-quality placeholder image
  category: string; // e.g. "HR Software Guides", "Recruitment Agency Guides", etc.
  author: string;
  meta_title: string;
  meta_description: string;
  status: 'Draft' | 'Published';
  published_at: string;
}

export interface CompanyClaim {
  id: string;
  company_id: string;
  requester_name: string;
  requester_email: string;
  requester_phone?: string;
  message: string;
  business_domain: string;
  status: 'Pending' | 'Approved' | 'Rejected';
  created_at: string;
}

export interface AnalyticsEvent {
  id: string;
  company_id: string;
  event_type: 'Profile View' | 'Website Click' | 'Lead Submission';
  source: string; // e.g. "Category Page", "Direct", "Search"
  created_at: string;
}

export interface NewsletterSubscriber {
  id: string;
  email: string;
  created_at: string;
  status: 'Active' | 'Unsubscribed';
}

export type UserRole = 'Visitor' | 'Reviewer' | 'Company User' | 'Admin' | 'Super Admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  companyId?: string; // If role is Company User, links to their claimed company
  created_at: string;
}

export interface CompanyService {
  name: string;
  percentage: number;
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
  main_services?: CompanyService[];
  other_services?: CompanyService[];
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
  og_image_url?: string;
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

export interface AnalyticsEvent {
  id: string;
  company_id: string;
  event_type: 'Profile View' | 'Website Click' | 'Lead Submission';
  source: string; // e.g. "Category Page", "Direct", "Search"
  created_at: string;
}

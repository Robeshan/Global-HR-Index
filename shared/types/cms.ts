export interface SitePage {
  id: string;
  page_key: string;
  title: string;
  slug: string;
  status: 'Draft' | 'Published';
  meta_title: string;
  meta_description: string;
  og_title?: string;
  og_description?: string;
}

export interface PageSection {
  id: string;
  page_key: string;
  section_key: string;
  heading: string;
  subheading: string;
  body: string;
  cta_label?: string;
  cta_url?: string;
  image_url?: string;
  sort_order: number;
  is_visible: boolean;
}

export interface PricingPlan {
  id: string;
  name: string;
  price: string; // e.g. "$199" or "Free"
  billing_cycle: string; // "monthly" | "yearly"
  description: string;
  is_featured: boolean;
  status: 'Active' | 'Inactive';
}

export interface PricingFeature {
  id: string;
  plan_id: string;
  feature_text: string;
  sort_order: number;
}

export interface NavItem {
  id: string;
  label: string;
  url: string;
  parent_id?: string;
  sort_order: number;
  is_visible: boolean;
}

export interface FaqItem {
  id: string;
  page_key: string;
  question: string;
  answer: string;
  sort_order: number;
  is_visible: boolean;
}

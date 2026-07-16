export type AdCampaignStatus = 'Draft' | 'Submitted' | 'Under Review' | 'Approved' | 'Rejected' | 'Active' | 'Paused' | 'Completed';

export interface AdCampaign {
  id: string;
  vendor_id: string; // User ID of vendor
  company_id: string; // Associated Company ID
  campaign_name: string;
  ad_title: string;
  image_url: string;
  destination_url: string;
  placement: 'Home Page Featured' | 'Category Page Sidebar' | 'Ranking Page Sidebar' | 'Insights Middle' | 'Company Page Banner' | 'Footer Banner';
  target_category: string; // Category slug/ID
  target_country: string;  // Country name/slug
  start_date: string;
  end_date: string;
  budget: string;
  notes?: string;
  status: AdCampaignStatus;
  rejection_reason?: string;
  created_at: string;
  updated_at: string;
  title?: string;
  budget_limit?: number;
  target_page?: string;
  target_company_id?: string;
}

export interface AdMetric {
  id: string;
  campaign_id: string;
  impressions: number;
  clicks: number;
  ctr: number;
  source_page: string;
  date: string;
  created_at: string;
}

export interface TrafficEvent {
  id: string;
  company_id: string;
  event_type: 'Profile View' | 'Website Click' | 'Lead Submission' | 'Review Page View' | 'Badge Click' | 'Ad Impression' | 'Ad Click';
  source_page: string;
  source_category?: string;
  source_country?: string;
  user_country?: string;
  campaign_id?: string; // If ad traffic
  created_at: string;
}

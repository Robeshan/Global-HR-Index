export interface Lead {
  id: string;
  company_id: string;
  buyer_name?: string; // New field
  work_email?: string; // New field
  
  // Backwards compatibility fields
  name?: string;
  email?: string;
  phone?: string;
  budget?: string;

  company_name: string;
  job_title?: string;
  requirement: string;
  budget_range?: string;
  timeline?: string;
  message: string;
  source_page: string;
  status: 'New' | 'Viewed' | 'Contacted' | 'Closed' | 'Spam';
  created_at: string;
}

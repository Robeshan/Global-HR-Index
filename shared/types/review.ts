export interface Review {
  id: string;
  company_id: string;
  reviewer_name: string;
  reviewer_email: string;
  reviewer_company: string;
  reviewer_job_title: string;
  review_type: 'Client' | 'User' | 'Candidate' | 'Partner';
  product_service_used?: string;
  rating: number; // 1 to 5
  pros: string;
  cons: string;
  comment: string; // overall experience
  would_recommend: boolean;
  
  // Legacy support
  status?: 'Pending' | 'Approved' | 'Rejected' | 'Flagged';
  
  // Verification workflow statuses
  verification_status?: 'Pending Email' | 'Waiting for Vendor' | 'Verified Customer' | 'Not Our Customer' | 'Disputed' | 'Under Review' | 'Published' | 'Rejected';
  
  // Additional trust tags or labels
  labels?: ('Verified Business Email' | 'Vendor Verified Customer' | 'Disputed' | 'Under Review' | 'Published')[];
  
  vendor_response?: string;
  dispute_reason?: string;
  created_at: string;
}

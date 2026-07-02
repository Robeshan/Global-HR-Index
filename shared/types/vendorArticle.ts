export interface VendorArticle {
  id: string;
  title: string;
  slug: string;
  category: string;
  excerpt: string;
  content: string; // markdown or HTML
  featured_image: string;
  tags: string[];
  author: string;
  company_id?: string; // Company profile connection
  status: 'Draft' | 'Submitted for Review' | 'Approved' | 'Rejected' | 'Published' | 'Unpublished';
  rejection_reason?: string;
  seo_meta_title?: string;
  seo_meta_description?: string;
  created_at: string;
  published_at?: string;
}

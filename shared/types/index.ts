export * from './company';
export * from './ranking';
export * from './review';
export * from './badge';
export * from './vendorArticle';
export * from './lead';
export * from './ads';
export * from './cms';

// Re-export any legacy or shared names if needed
export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  featured_image: string;
  category: string;
  author: string;
  meta_title: string;
  meta_description: string;
  status: 'Draft' | 'Published';
  published_at: string;
}

export interface NewsletterSubscriber {
  id: string;
  email: string;
  created_at: string;
  status: 'Active' | 'Unsubscribed';
}

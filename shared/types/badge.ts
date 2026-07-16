export type BadgeType = 'Free' | 'Earned' | 'Paid';

export interface Badge {
  id: string;
  name: string;
  slug: string;
  type: BadgeType;
  description: string;
  requirement: string;
  status: 'Active' | 'Inactive';
  display_order: number;
  image_url?: string;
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

export interface Ranking {
  id: string;
  title: string;
  slug: string;
  category_id: string;
  country?: string; // Optional: specific to a country
  region?: string; // Optional: specific to a region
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

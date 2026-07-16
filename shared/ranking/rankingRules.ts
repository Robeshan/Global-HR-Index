import { Company } from '../types/company';
import { Review } from '../types/review';

export interface RankingConfig {
  verifiedDetailsWeight: number;      // default: 15
  reviewQualityCountWeight: number;   // default: 25
  profileCompletenessWeight: number;  // default: 15
  categoryRelevanceWeight: number;    // default: 10
  webQualityWeight: number;           // default: 10
  caseStudiesWeight: number;          // default: 10
  userEngagementWeight: number;       // default: 10
  freshnessWeight: number;            // default: 5
  
  // Organic Rank Boosters
  badgeBoostPoints: number;           // default: 5
  verifiedDomainBoost: number;        // default: 10
  premiumPlacementBoost: number;      // default: 15
  
  // Prioritization Strategy
  priorityStrategy: 'balanced' | 'reviews' | 'trust' | 'freshness'; // default: 'balanced'
}

export const DEFAULT_RANKING_CONFIG: RankingConfig = {
  verifiedDetailsWeight: 15,
  reviewQualityCountWeight: 25,
  profileCompletenessWeight: 15,
  categoryRelevanceWeight: 10,
  webQualityWeight: 10,
  caseStudiesWeight: 10,
  userEngagementWeight: 10,
  freshnessWeight: 5,
  badgeBoostPoints: 5,
  verifiedDomainBoost: 10,
  premiumPlacementBoost: 15,
  priorityStrategy: 'balanced',
};

export interface ScoreBreakdown {
  verifiedDetails: number;      
  reviewQualityCount: number;   
  profileCompleteness: number;  
  categoryRelevance: number;    
  webQuality: number;           
  caseStudies: number;          
  userEngagement: number;       
  freshness: number;            
  boosterScore?: number;        // Added for transparency breakdown
}

export interface RankingResult {
  company: Company;
  score: number;
  breakdown: ScoreBreakdown;
  rankPosition: number;
  isSponsored: boolean;
}

/**
 * Calculates a standard, transparent, fully customizable Clutch-style ranking score for an HR vendor.
 */
export function calculateCompanyScore(
  company: Company, 
  reviews: Review[],
  config?: RankingConfig,
  activeBadgesCount: number = 0
): { score: number; breakdown: ScoreBreakdown } {
  const cfg = config || DEFAULT_RANKING_CONFIG;

  // 1. Verified business details: Weight points
  const verifiedDetails = company.is_verified ? cfg.verifiedDetailsWeight : Math.round((cfg.verifiedDetailsWeight / 3) * 10) / 10;

  // 2. Review quality and count
  const companyReviews = reviews.filter(r => r.company_id === company.id && (r.verification_status === 'Published' || r.status === 'Approved'));
  const reviewCount = companyReviews.length;
  const avgRating = reviewCount > 0 
    ? companyReviews.reduce((sum, r) => sum + r.rating, 0) / reviewCount 
    : 0;
  
  // Count score: up to 60% of review weight (5 reviews to max it out)
  const countRatio = Math.min(1, reviewCount / 5);
  const countScore = countRatio * (cfg.reviewQualityCountWeight * 0.6);
  // Quality score: up to 40% of review weight (avgRating out of 5)
  const qualityScore = (avgRating / 5) * (cfg.reviewQualityCountWeight * 0.4);
  const reviewQualityCount = Math.round((countScore + qualityScore) * 10) / 10;

  // 3. Profile completeness
  let profileCompleteness = 0;
  const compStep = cfg.profileCompletenessWeight / 5;
  if (company.about && company.about.length > 50) profileCompleteness += compStep;
  if (company.website) profileCompleteness += compStep;
  if (company.logo_url) profileCompleteness += compStep;
  if (company.founded_year) profileCompleteness += compStep;
  if (company.company_size) profileCompleteness += compStep;
  profileCompleteness = Math.round(profileCompleteness * 10) / 10;

  // 4. Category relevance
  const categoryRelevance = company.subcategories && company.subcategories.length > 0 
    ? cfg.categoryRelevanceWeight 
    : Math.round((cfg.categoryRelevanceWeight / 2) * 10) / 10;

  // 5. Website/product/service quality
  const isPremiumDomain = company.website && !company.website.includes('example.com');
  const webQuality = isPremiumDomain ? cfg.webQualityWeight : Math.round((cfg.webQualityWeight * 0.8) * 10) / 10;

  // 6. Case studies/proof
  const caseStudies = company.about && company.about.includes('proven') 
    ? cfg.caseStudiesWeight 
    : Math.round((cfg.caseStudiesWeight * 0.8) * 10) / 10;

  // 7. User engagement
  const userEngagement = company.is_featured ? cfg.userEngagementWeight : Math.round((cfg.userEngagementWeight * 0.7) * 10) / 10;

  // 8. Freshness/recent activity
  const freshness = company.is_verified ? cfg.freshnessWeight : Math.round((cfg.freshnessWeight * 0.8) * 10) / 10;

  // Calculate Base Sum
  let baseScore = verifiedDetails + reviewQualityCount + profileCompleteness + categoryRelevance + webQuality + caseStudies + userEngagement + freshness;

  // Apply Organic Boosters
  let boosterScore = 0;
  if (activeBadgesCount > 0) {
    boosterScore += activeBadgesCount * cfg.badgeBoostPoints;
  }
  if (company.is_verified) {
    boosterScore += cfg.verifiedDomainBoost;
  }
  if (company.is_featured) {
    boosterScore += cfg.premiumPlacementBoost;
  }

  const finalScore = Math.min(100, Math.round((baseScore + boosterScore) * 10) / 10);

  return {
    score: finalScore,
    breakdown: {
      verifiedDetails,
      reviewQualityCount,
      profileCompleteness,
      categoryRelevance,
      webQuality,
      caseStudies,
      userEngagement,
      freshness,
      boosterScore
    }
  };
}

function getSubscriptionRank(companyId: string, subscriptions?: any[]): number {
  if (!subscriptions) return 1; // Default to free (1)
  const activeSub = subscriptions.find(s => s.company_id === companyId && s.status === 'Active');
  if (!activeSub) return 1;
  const plan = activeSub.plan_name;
  if (plan === 'Premium' || plan === 'Future Featured') return 3;
  if (plan === 'Starter') return 2;
  return 1; // Free
}

/**
 * Filter and sort companies for Global Category, Country, or Region Rankings.
 * Separate into Sponsored (labeled "Sponsored" or "Featured") and Organic results.
 * Supports organic ranking prioritization configuration.
 */
export function getRankedCompanies(
  allCompanies: Company[],
  allReviews: Review[],
  filters: {
    categorySlug?: string;
    countrySlug?: string;
    region?: string;
  },
  config?: RankingConfig,
  companyBadges?: any[],
  subscriptions?: any[]
): { sponsored: RankingResult[]; organic: RankingResult[] } {
  const cfg = config || DEFAULT_RANKING_CONFIG;

  // 1. Strictly filter companies by Category and status
  let filtered = allCompanies.filter(co => co.status === 'Approved');

  if (filters.categorySlug) {
    filtered = filtered.filter(co => 
      co.main_category_id === filters.categorySlug || 
      (co.subcategories && co.subcategories.includes(filters.categorySlug))
    );
  }

  // 2. Strictly filter by Country
  if (filters.countrySlug) {
    const formattedCountry = filters.countrySlug.replace(/-/g, ' ').toLowerCase();
    filtered = filtered.filter(co => 
      co.country.toLowerCase() === formattedCountry
    );
  }

  // 3. Strictly filter by Region
  if (filters.region) {
    const targetRegion = filters.region.toLowerCase().replace(/-/g, ' ');
    filtered = filtered.filter(co => 
      (co.regions_served && co.regions_served.some(r => r.toLowerCase() === targetRegion)) ||
      (co.country.toLowerCase() === 'united states' && targetRegion === 'north america') ||
      (co.country.toLowerCase() === 'canada' && targetRegion === 'north america') ||
      (co.country.toLowerCase() === 'united kingdom' && targetRegion === 'europe') ||
      (co.country.toLowerCase() === 'australia' && targetRegion === 'apac')
    );
  }

  // Calculate scores with config and badge information
  const scoredResults = filtered.map(co => {
    // Count active badges for this company
    const badgesCount = companyBadges
      ? companyBadges.filter(cb => cb.company_id === co.id && cb.status === 'Active').length
      : 0;

    const { score, breakdown } = calculateCompanyScore(co, allReviews, cfg, badgesCount);
    return {
      company: co,
      score,
      breakdown,
      isSponsored: co.is_featured, // premium featured slots
      rankPosition: 0
    };
  });

  // Separate Sponsored and Organic
  const sponsoredSorted = scoredResults
    .filter(r => r.isSponsored)
    .sort((a, b) => {
      if (b.score !== a.score) {
        return b.score - a.score;
      }
      return a.company.name.localeCompare(b.company.name); // Tie-breaker: alphabetical order A-Z
    })
    .map((r, index) => ({
      ...r,
      rankPosition: index + 1
    }));

  // Organic prioritization logic based on strategy config
  const organicSorted = scoredResults
    .filter(r => !r.isSponsored)
    .sort((a, b) => {
      // 1. Prioritize paid subscriptions (Premium/Future Featured=3 > Starter=2 > Free/None=1)
      const subRankA = getSubscriptionRank(a.company.id, subscriptions);
      const subRankB = getSubscriptionRank(b.company.id, subscriptions);
      if (subRankB !== subRankA) {
        return subRankB - subRankA;
      }

      // 2. Tie-breaker with custom priorities/scores
      if (cfg.priorityStrategy === 'reviews') {
        const aReviews = allReviews.filter(r => r.company_id === a.company.id && (r.status === 'Approved')).length;
        const bReviews = allReviews.filter(r => r.company_id === b.company.id && (r.status === 'Approved')).length;
        if (bReviews !== aReviews) {
          return bReviews - aReviews; // prioritize review volume first
        }
      } else if (cfg.priorityStrategy === 'trust') {
        const aBadges = companyBadges ? companyBadges.filter(cb => cb.company_id === a.company.id && cb.status === 'Active').length : 0;
        const bBadges = companyBadges ? companyBadges.filter(cb => cb.company_id === b.company.id && cb.status === 'Active').length : 0;
        const aTrustMetric = (a.company.is_verified ? 3 : 0) + aBadges;
        const bTrustMetric = (b.company.is_verified ? 3 : 0) + bBadges;
        if (bTrustMetric !== aTrustMetric) {
          return bTrustMetric - aTrustMetric; // prioritize verified claims and badges count first
        }
      } else if (cfg.priorityStrategy === 'freshness') {
        const aFresh = a.company.updated_at || '';
        const bFresh = b.company.updated_at || '';
        if (bFresh !== aFresh) {
          return bFresh.localeCompare(aFresh); // prioritize latest updated
        }
      }

      // 3. Score descending (if same subscription level and strategy tied)
      if (b.score !== a.score) {
        return b.score - a.score;
      }

      // 4. Alphabetical tie-breaker (A-Z) if everything else is equal
      return a.company.name.localeCompare(b.company.name);
    })
    .map((r, index) => ({
      ...r,
      rankPosition: index + 1
    }));

  return {
    sponsored: sponsoredSorted,
    organic: organicSorted
  };
}

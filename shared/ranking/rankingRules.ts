import { Company } from '../types/company';
import { Review } from '../types/review';

export interface ScoreBreakdown {
  verifiedDetails: number;      // Max 15
  reviewQualityCount: number;   // Max 25
  profileCompleteness: number;  // Max 15
  categoryRelevance: number;    // Max 10
  webQuality: number;           // Max 10
  caseStudies: number;          // Max 10
  userEngagement: number;       // Max 10
  freshness: number;            // Max 5
}

export interface RankingResult {
  company: Company;
  score: number;
  breakdown: ScoreBreakdown;
  rankPosition: number;
  isSponsored: boolean;
}

/**
 * Calculates a standard, transparent 100-point Clutch-style ranking score for an HR vendor.
 */
export function calculateCompanyScore(company: Company, reviews: Review[]): { score: number; breakdown: ScoreBreakdown } {
  // 1. Verified business details: 15 points
  const verifiedDetails = company.is_verified ? 15 : 5;

  // 2. Review quality and count: 25 points
  const companyReviews = reviews.filter(r => r.company_id === company.id && (r.verification_status === 'Published' || r.status === 'Approved'));
  const reviewCount = companyReviews.length;
  const avgRating = reviewCount > 0 
    ? companyReviews.reduce((sum, r) => sum + r.rating, 0) / reviewCount 
    : 0;
  
  // Count score: up to 15 points (3 points per review, max 5 reviews)
  const countScore = Math.min(15, reviewCount * 3);
  // Quality score: up to 10 points (avgRating * 2)
  const qualityScore = Math.min(10, avgRating * 2);
  const reviewQualityCount = Math.round((countScore + qualityScore) * 10) / 10;

  // 3. Profile completeness: 15 points
  let profileCompleteness = 0;
  if (company.about && company.about.length > 50) profileCompleteness += 3;
  if (company.website) profileCompleteness += 3;
  if (company.logo_url) profileCompleteness += 3;
  if (company.founded_year) profileCompleteness += 3;
  if (company.company_size) profileCompleteness += 3;

  // 4. Category relevance: 10 points
  const categoryRelevance = company.subcategories && company.subcategories.length > 0 ? 10 : 5;

  // 5. Website/product/service quality: 10 points
  // High quality domain gets higher points
  const isPremiumDomain = company.website && !company.website.includes('example.com');
  const webQuality = isPremiumDomain ? 10 : 8;

  // 6. Case studies/proof: 10 points
  // If about section includes details or long description, give high score
  const caseStudies = company.about && company.about.includes('proven') ? 10 : 8;

  // 7. User engagement: 10 points
  const userEngagement = company.is_featured ? 10 : 7;

  // 8. Freshness/recent activity: 5 points
  const freshness = company.is_verified ? 5 : 4;

  const total = verifiedDetails + reviewQualityCount + profileCompleteness + categoryRelevance + webQuality + caseStudies + userEngagement + freshness;
  const finalScore = Math.min(100, Math.round(total * 10) / 10);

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
      freshness
    }
  };
}

/**
 * Filter and sort companies for Global Category, Country, or Region Rankings.
 * Separate into Sponsored (labeled "Sponsored" or "Featured") and Organic results.
 */
export function getRankedCompanies(
  allCompanies: Company[],
  allReviews: Review[],
  filters: {
    categorySlug?: string;
    countrySlug?: string;
    region?: string;
  }
): { sponsored: RankingResult[]; organic: RankingResult[] } {
  // 1. Strictly filter companies by Category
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
    // Simple mapping check or check served region
    filtered = filtered.filter(co => 
      (co.regions_served && co.regions_served.some(r => r.toLowerCase() === targetRegion)) ||
      (co.country.toLowerCase() === 'united states' && targetRegion === 'north america') ||
      (co.country.toLowerCase() === 'canada' && targetRegion === 'north america') ||
      (co.country.toLowerCase() === 'united kingdom' && targetRegion === 'europe') ||
      (co.country.toLowerCase() === 'australia' && targetRegion === 'apac')
    );
  }

  // Calculate scores
  const scoredResults = filtered.map(co => {
    const { score, breakdown } = calculateCompanyScore(co, allReviews);
    return {
      company: co,
      score,
      breakdown,
      isSponsored: co.is_featured, // paid users are featured
      rankPosition: 0 // to be set after sorting
    };
  });

  // Separate Sponsored and Organic
  // Sort organic by score descending
  const organicSorted = scoredResults
    .filter(r => !r.isSponsored)
    .sort((a, b) => b.score - a.score)
    .map((r, index) => ({
      ...r,
      rankPosition: index + 1
    }));

  // Sort sponsored by score descending (they are labeled Featured/Sponsored)
  const sponsoredSorted = scoredResults
    .filter(r => r.isSponsored)
    .sort((a, b) => b.score - a.score)
    .map((r, index) => ({
      ...r,
      rankPosition: index + 1 // sponsored rank position can be relative or separate
    }));

  return {
    sponsored: sponsoredSorted,
    organic: organicSorted
  };
}

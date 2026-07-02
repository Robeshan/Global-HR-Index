export const CENTRAL_COUNTRIES = [
  { name: 'United States', slug: 'united-states', region: 'North America' },
  { name: 'Canada', slug: 'canada', region: 'North America' },
  { name: 'United Kingdom', slug: 'united-kingdom', region: 'Europe' },
  { name: 'Australia', slug: 'australia', region: 'APAC' },
  { name: 'Singapore', slug: 'singapore', region: 'APAC' },
  { name: 'Germany', slug: 'germany', region: 'Europe' },
  { name: 'France', slug: 'france', region: 'Europe' },
  { name: 'Japan', slug: 'japan', region: 'APAC' }
];

export const CENTRAL_REGIONS = [
  { name: 'North America', slug: 'north-america' },
  { name: 'Europe', slug: 'europe' },
  { name: 'APAC', slug: 'apac' }
];

export const getCountryNameBySlug = (slug: string): string => {
  const match = CENTRAL_COUNTRIES.find(c => c.slug === slug);
  return match ? match.name : slug;
};

export const getRegionByCountrySlug = (countrySlug: string): string | undefined => {
  const match = CENTRAL_COUNTRIES.find(c => c.slug === countrySlug);
  return match ? match.region : undefined;
};

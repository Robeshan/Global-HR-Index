import { Company, Category, Review, Badge, CompanyBadge, Ranking, RankingEntry, Lead, BlogPost, Subscription, Payment, CompanyClaim, NewsletterSubscriber } from '../shared/types';
import { CENTRAL_CATEGORIES } from '../shared/constants/categories';

export const INITIAL_CATEGORIES: Category[] = CENTRAL_CATEGORIES;

export const INITIAL_COUNTRIES: string[] = [
  'United States',
  'Canada',
  'United Kingdom',
  'Australia',
  'Singapore',
  'Germany'
];

export const INITIAL_BADGES: Badge[] = [
  {
    id: 'badge-listed',
    name: 'Listed on Global HR Index',
    slug: 'listed-on-platform',
    type: 'Free',
    description: 'Assigned to all approved, verified vendor listings in the index.',
    requirement: 'Approved business profile',
    design_style: {
      bgColor: 'bg-[#F4F1EA]',
      textColor: 'text-[#554E41]',
      borderColor: 'border-[#E2DCCE]',
      iconColor: 'text-[#968A73]'
    }
  },
  {
    id: 'badge-verified-web',
    name: 'Verified HR Website',
    slug: 'verified-hr-website',
    type: 'Free',
    description: 'Verified ownership of the digital business domain and corporate email account.',
    requirement: 'Domain & administrative email check completed by the platform',
    design_style: {
      bgColor: 'bg-[#EBF7E7]',
      textColor: 'text-[#446633]',
      borderColor: 'border-[#D4EAD0]',
      iconColor: 'text-[#8BAE7C]'
    }
  },
  {
    id: 'badge-top10-cat',
    name: 'Top 10 Category Leader',
    slug: 'top-10-category',
    type: 'Earned',
    description: 'Earned by placing in the top ten organic ranking positions within a primary category vertical.',
    requirement: 'Ranked #1 to #10 in any category list',
    design_style: {
      bgColor: 'bg-[#FFF9E6]',
      textColor: 'text-[#8A6D29]',
      borderColor: 'border-[#FFEBB3]',
      iconColor: 'text-[#E7C76F]'
    }
  },
  {
    id: 'badge-best-reviewed',
    name: 'Best Reviewed HR Platform',
    slug: 'best-reviewed',
    type: 'Earned',
    description: 'Recognizes companies holding a net aggregate rating above 4.5 from 5+ approved user reviews.',
    requirement: 'Rating score >= 4.5 stars and at least 5 approved reviews',
    design_style: {
      bgColor: 'bg-[#EEECFC]',
      textColor: 'text-[#4E41B5]',
      borderColor: 'border-[#DAD7FA]',
      iconColor: 'text-[#8C7AFA]'
    }
  },
  {
    id: 'badge-rising-star',
    name: 'Rising Star HR Tech',
    slug: 'rising-star',
    type: 'Earned',
    description: 'Granted to high-growth newly registered platforms displaying outstanding user engagement and clean check scores.',
    requirement: 'Demonstrated rapid client growth and verified technical standards',
    design_style: {
      bgColor: 'bg-[#E3F2FD]',
      textColor: 'text-[#0D47A1]',
      borderColor: 'border-[#BBDEFB]',
      iconColor: 'text-[#2196F3]'
    }
  },
  {
    id: 'badge-premium-partner',
    name: 'Premium Partner',
    slug: 'premium-partner',
    type: 'Paid',
    description: 'Issued to premium enterprise listings backing full-profile transparency and customized reviews verification workflows.',
    requirement: 'Active premium tier subscriber',
    design_style: {
      bgColor: 'bg-[#FAECEC]',
      textColor: 'text-[#B33939]',
      borderColor: 'border-[#F1D2D2]',
      iconColor: 'text-[#D63031]'
    }
  },
  {
    id: 'badge-featured-co',
    name: 'Featured Vendor 2026',
    slug: 'featured-vendor',
    type: 'Paid',
    description: 'Assigned to active sponsored placements across directory lists and premium banner displays.',
    requirement: 'Currently operating a sponsored or featured placement bundle',
    design_style: {
      bgColor: 'bg-[#F2EDFF]',
      textColor: 'text-[#6C5CE7]',
      borderColor: 'border-[#DED5FF]',
      iconColor: 'text-[#A29BFE]'
    }
  }
];

export const INITIAL_COMPANIES: Company[] = [
  {
    id: 'co-1',
    name: 'NorthBridge HR Solutions',
    slug: 'northbridge-hr-solutions',
    website: 'https://northbridgehr.com',
    logo_url: 'NB',
    description: 'The premier recruitment and strategic HR consulting agency based in San Francisco, servicing fast-growing tech companies.',
    about: 'NorthBridge HR Solutions is an award-winning recruitment consultancy specializing in locating top technical, executive, and operations professionals. We help businesses in Silicon Valley, Austin, and New York build high-performing teams with absolute peace of mind and strict compliance with local labor standards.',
    country: 'United States',
    city: 'San Francisco, CA',
    founded_year: 2018,
    company_size: '51-200',
    main_category_id: 'recruitment-agencies',
    subcategories: ['recruitment-agencies', 'hr-consulting'],
    pricing_model: 'Pay per Hire',
    target_customers: ['SMEs', 'Enterprise', 'Startups'],
    languages: ['English', 'Spanish'],
    regions_served: ['North America', 'Europe'],
    status: 'Approved',
    is_verified: true,
    is_featured: true,
    owner_user_id: 'user-vendor-1',
    created_at: '2025-01-10T09:00:00Z',
    updated_at: '2026-06-20T14:30:00Z'
  },
  {
    id: 'co-2',
    name: 'PeopleCore Technologies',
    slug: 'peoplecore-technologies',
    website: 'https://peoplecoretech.com',
    logo_url: 'PC',
    description: 'Automated compliance HRIS and payroll software system custom-engineered for modern US enterprises.',
    about: 'PeopleCore is a complete cloud HRIS and payroll suite designed specifically to meet complex state-by-state tax regulations and compliance standards. It seamlessly calculates federal, state, and local taxes, and integrates beautifully with biometric time clocks and core benefits providers.',
    country: 'United States',
    city: 'Austin, TX',
    founded_year: 2020,
    company_size: '11-50',
    main_category_id: 'hris-software',
    subcategories: ['hris-software', 'payroll-software'],
    pricing_model: 'Subscription',
    target_customers: ['SMEs', 'Startups'],
    languages: ['English', 'Spanish'],
    regions_served: ['North America'],
    status: 'Approved',
    is_verified: true,
    is_featured: false,
    owner_user_id: 'user-vendor-2',
    created_at: '2025-03-15T11:00:00Z',
    updated_at: '2026-05-10T10:00:00Z'
  },
  {
    id: 'co-3',
    name: 'Summit Payroll Systems',
    slug: 'summit-payroll-systems',
    website: 'https://summitpayroll.com',
    logo_url: 'SP',
    description: 'Specialist payroll and compliance platform built to streamline high-volume operations with extreme accuracy.',
    about: 'Summit Payroll Systems provides premium, automated payroll and tax filing software for medium to large enterprises across the United States. Designed to eliminate manual entry errors, Summit ensures compliance with changing federal regulations and simplifies direct deposits and contractor payments.',
    country: 'United States',
    city: 'Chicago, IL',
    founded_year: 2015,
    company_size: '201-500',
    main_category_id: 'payroll-software',
    subcategories: ['payroll-software'],
    pricing_model: 'Quote Based',
    target_customers: ['Enterprise', 'Agencies'],
    languages: ['English', 'Spanish', 'French'],
    regions_served: ['North America', 'Europe'],
    status: 'Approved',
    is_verified: true,
    is_featured: true,
    created_at: '2024-11-20T08:00:00Z',
    updated_at: '2026-06-18T12:00:00Z'
  },
  {
    id: 'co-4',
    name: 'TalentAxis Partners',
    slug: 'talentaxis-partners',
    website: 'https://talentaxis.com',
    logo_url: 'TA',
    description: 'Elite technical search and executive placement firm delivering tier-one engineering talent globally.',
    about: 'TalentAxis Partners matches global enterprises and top-tier startups with elite executive, engineering, and administrative talent. Headquartered in Boston, we manage executive-level candidate pipelines across major tech hubs worldwide.',
    country: 'United States',
    city: 'Boston, MA',
    founded_year: 2021,
    company_size: '500+',
    main_category_id: 'recruitment-agencies',
    subcategories: ['recruitment-agencies'],
    pricing_model: 'Subscription',
    target_customers: ['Enterprise', 'Startups'],
    languages: ['English', 'German', 'Japanese'],
    regions_served: ['Global'],
    status: 'Approved',
    is_verified: true,
    is_featured: true,
    created_at: '2025-02-05T10:00:00Z',
    updated_at: '2026-06-25T17:00:00Z'
  },
  {
    id: 'co-5',
    name: 'WorkSphere Analytics',
    slug: 'worksphere-analytics',
    website: 'https://worksphere.com',
    logo_url: 'WA',
    description: 'Modern performance management, goal tracking, and strategic employee engagement platform.',
    about: 'WorkSphere Analytics simplifies continuous feedback loops, performance reviews, OKRs, and employee engagement metrics for forward-thinking HR teams. Reduce appraisal workload by 50% and cultivate high-morale work culture.',
    country: 'United States',
    city: 'Seattle, WA',
    founded_year: 2022,
    company_size: '11-50',
    main_category_id: 'performance-software',
    subcategories: ['performance-software'],
    pricing_model: 'Subscription',
    target_customers: ['SMEs', 'Startups'],
    languages: ['English'],
    regions_served: ['Global'],
    status: 'Approved',
    is_verified: true,
    is_featured: false,
    created_at: '2025-05-12T09:00:00Z',
    updated_at: '2026-06-22T13:45:00Z'
  },
  {
    id: 'co-6',
    name: 'HireBridge Consulting',
    slug: 'hirebridge-consulting',
    website: 'https://hirebridge.com',
    logo_url: 'HB',
    description: 'Comprehensive organizational development, advisory compliance, and HR training programs.',
    about: 'HireBridge Consulting is Atlanta’s premier strategic HR advisory firm. From temporary workforce placement to executive RPO partnerships, we ensure smooth and legally compliant human resource delivery for corporate clients.',
    country: 'United States',
    city: 'Atlanta, GA',
    founded_year: 2012,
    company_size: '201-500',
    main_category_id: 'hr-consulting',
    subcategories: ['hr-consulting', 'recruitment-agencies'],
    pricing_model: 'Quote Based',
    target_customers: ['Enterprise'],
    languages: ['English'],
    regions_served: ['North America'],
    status: 'Approved',
    is_verified: true,
    is_featured: false,
    created_at: '2024-08-01T08:00:00Z',
    updated_at: '2026-04-12T09:00:00Z'
  },
  {
    id: 'co-7',
    name: 'AspenHR Cloud',
    slug: 'aspenhr-cloud',
    website: 'https://aspenhr.com',
    logo_url: 'AH',
    description: 'Integrated cloud HRIS platform combining benefits, employee records, and payroll in a single dashboard.',
    about: 'AspenHR Cloud brings enterprise-grade HRIS capabilities to growing companies. Designed with modern interfaces, AspenHR manages compliance, benefits, and employee records with supreme ease.',
    country: 'United States',
    city: 'Denver, CO',
    founded_year: 2019,
    company_size: '11-50',
    main_category_id: 'hris-software',
    subcategories: ['hris-software'],
    pricing_model: 'Quote Based',
    target_customers: ['Enterprise', 'Startups'],
    languages: ['English'],
    regions_served: ['North America', 'Europe'],
    status: 'Approved',
    is_verified: true,
    is_featured: true,
    created_at: '2025-01-20T10:00:00Z',
    updated_at: '2026-06-24T15:20:00Z'
  },
  {
    id: 'co-8',
    name: 'ClearPath Recruiting',
    slug: 'clearpath-recruiting',
    website: 'https://clearpath.com',
    logo_url: 'CP',
    description: 'Strategic ATS platforms and talent pipelines designed to accelerate executive hiring.',
    about: 'ClearPath recruiting provides cloud-native Applicant Tracking Systems (ATS) and candidate matching solutions built specifically for B2B enterprises and executive search firms.',
    country: 'United States',
    city: 'New York, NY',
    founded_year: 2017,
    company_size: '11-50',
    main_category_id: 'ats-software',
    subcategories: ['ats-software'],
    pricing_model: 'Quote Based',
    target_customers: ['Enterprise', 'SMEs'],
    languages: ['English'],
    regions_served: ['North America', 'Europe'],
    status: 'Approved',
    is_verified: true,
    is_featured: true,
    created_at: '2025-04-01T09:00:00Z',
    updated_at: '2026-05-15T11:00:00Z'
  },
  {
    id: 'co-9',
    name: 'Redwood People Systems',
    slug: 'redwood-people-systems',
    website: 'https://redwoodpeople.com',
    logo_url: 'RP',
    description: 'Corporate EOR and PEO solutions streamlining global expansions and multi-currency payroll compliance.',
    about: 'Redwood People Systems helps US corporations manage co-employment benefits, worker payroll compliance, and overseas hiring seamlessly. We act as your reliable Employer of Record.',
    country: 'United States',
    city: 'Miami, FL',
    founded_year: 2016,
    company_size: '51-200',
    main_category_id: 'peo-providers',
    subcategories: ['peo-providers', 'eor-providers'],
    pricing_model: 'Pay per Hire',
    target_customers: ['SMEs', 'Enterprise'],
    languages: ['English', 'Spanish'],
    regions_served: ['Global'],
    status: 'Approved',
    is_verified: true,
    is_featured: false,
    created_at: '2025-02-18T08:00:00Z',
    updated_at: '2026-03-20T10:00:00Z'
  },
  {
    id: 'co-10',
    name: 'BluePeak Employer Branding',
    slug: 'bluepeak-employer-branding',
    website: 'https://bluepeakbranding.com',
    logo_url: 'BP',
    description: 'Elite talent marketing and employer brand positioning services.',
    about: 'BluePeak Employer Branding partners with leading technology and corporate brands to capture and communicate their unique culture. We design recruitment marketing assets that attract world-class experts.',
    country: 'United States',
    city: 'Dallas, TX',
    founded_year: 2020,
    company_size: '51-200',
    main_category_id: 'employer-branding',
    subcategories: ['employer-branding'],
    pricing_model: 'Pay per Hire',
    target_customers: ['Enterprise', 'Startups'],
    languages: ['English'],
    regions_served: ['North America', 'APAC'],
    status: 'Approved',
    is_verified: true,
    is_featured: true,
    created_at: '2020-05-01T09:00:00Z',
    updated_at: '2026-01-10T12:00:00Z'
  }
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: 'rev-1',
    company_id: 'co-1',
    reviewer_name: 'Michael Carter',
    reviewer_email: 'm.carter@techfrontiers.com',
    reviewer_company: 'Tech Frontiers Inc',
    reviewer_job_title: 'VP of Engineering',
    review_type: 'Client',
    product_service_used: 'Executive Placement Service',
    rating: 5,
    pros: 'Excellent speed of talent matching. Kept our hiring bar extremely high while securing top talent.',
    cons: 'Strategic search is high touch, so initial setup took a week of close cooperation.',
    comment: 'Working with NorthBridge has transformed our engineering pipeline. Highly recommend their staffing services.',
    would_recommend: true,
    status: 'Approved',
    verification_status: 'Published',
    labels: ['Verified Business Email', 'Vendor Verified Customer', 'Published'],
    created_at: '2026-05-15T10:00:00Z'
  },
  {
    id: 'rev-2',
    company_id: 'co-2',
    reviewer_name: 'Emily Johnson',
    reviewer_email: 'emily@cloudsystems.io',
    reviewer_company: 'Cloud Systems Corp',
    reviewer_job_title: 'Director of HR',
    review_type: 'User',
    product_service_used: 'PeopleCore HRIS Cloud',
    rating: 5,
    pros: 'Brilliant dashboard UI, state compliance tools are flawless, and automated tax filings have saved us dozens of hours.',
    cons: 'Standard customer service response can sometimes take a few hours for minor issues.',
    comment: 'PeopleCore is by far the most modern HRIS platform we have ever integrated. Our employees love the self-service hub.',
    would_recommend: true,
    status: 'Approved',
    verification_status: 'Published',
    labels: ['Verified Business Email', 'Vendor Verified Customer', 'Published'],
    created_at: '2026-04-20T14:30:00Z'
  },
  {
    id: 'rev-3',
    company_id: 'co-3',
    reviewer_name: 'Sarah Mitchell',
    reviewer_email: 'sarah.m@retailhorizon.com',
    reviewer_company: 'Retail Horizon',
    reviewer_job_title: 'Head of Payroll',
    review_type: 'Client',
    product_service_used: 'Summit Payroll Enterprise',
    rating: 4,
    pros: 'Highly reliable direct deposits. Integrates perfectly with our current ERP system.',
    cons: 'Pricing is on the premium side, making it a serious commitment for small businesses.',
    comment: 'Summit Payroll provides outstanding accuracy and robust multi-state direct deposits for our 400+ employees.',
    would_recommend: true,
    status: 'Approved',
    verification_status: 'Published',
    labels: ['Verified Business Email', 'Vendor Verified Customer', 'Published'],
    created_at: '2026-06-02T11:15:00Z'
  },
  {
    id: 'rev-4',
    company_id: 'co-4',
    reviewer_name: 'Daniel Brooks',
    reviewer_email: 'dbrooks@alphaleap.com',
    reviewer_company: 'AlphaLeap Solutions',
    reviewer_job_title: 'CTO',
    review_type: 'Client',
    product_service_used: 'Technical Staffing Partnership',
    rating: 5,
    pros: 'Secured two elite engineering leads within two weeks. Exceptional vetting standards.',
    cons: 'Placement fees are higher than generic agencies, but completely justified by quality.',
    comment: 'Our experience with TalentAxis has been phenomenal. Their ability to deliver world-class technical hires is unmatched.',
    would_recommend: true,
    status: 'Approved',
    verification_status: 'Published',
    labels: ['Verified Business Email', 'Vendor Verified Customer', 'Published'],
    created_at: '2026-05-28T16:00:00Z'
  },
  {
    id: 'rev-5',
    company_id: 'co-5',
    reviewer_name: 'Jessica Miller',
    reviewer_email: 'jmiller@quantumscale.co',
    reviewer_company: 'Quantum Scale',
    reviewer_job_title: 'VP of People Operations',
    review_type: 'User',
    product_service_used: 'Performance Manager',
    rating: 5,
    pros: 'Elegant visual OKR boards. Kept our team engaged and aligned during rapid scaling phases.',
    cons: 'Exporting raw review history was initially hard, but their support team helped instantly.',
    comment: 'WorkSphere has brought supreme clarity to our quarterly appraisal workflows. Continuous feedback has never been easier.',
    would_recommend: true,
    status: 'Approved',
    verification_status: 'Published',
    labels: ['Verified Business Email', 'Vendor Verified Customer', 'Published'],
    created_at: '2026-06-10T09:45:00Z'
  }
];

export const INITIAL_COMPANY_BADGES: CompanyBadge[] = [
  {
    id: 'cb-1',
    company_id: 'co-1',
    badge_id: 'badge-listed',
    issue_date: '2026-01-01',
    expiry_date: '2027-01-01',
    verification_code: 'VERIFY-NB-LISTED-2026',
    status: 'Active'
  },
  {
    id: 'cb-2',
    company_id: 'co-1',
    badge_id: 'badge-verified-web',
    issue_date: '2026-01-05',
    expiry_date: '2027-01-05',
    verification_code: 'VERIFY-NB-WEB-2026',
    status: 'Active'
  },
  {
    id: 'cb-3',
    company_id: 'co-1',
    badge_id: 'badge-top10-cat',
    issue_date: '2026-01-10',
    expiry_date: '2027-01-10',
    verification_code: 'VERIFY-NB-TOP10-2026',
    status: 'Active'
  },
  {
    id: 'cb-4',
    company_id: 'co-2',
    badge_id: 'badge-listed',
    issue_date: '2026-01-15',
    expiry_date: '2027-01-15',
    verification_code: 'VERIFY-PC-LISTED-2026',
    status: 'Active'
  },
  {
    id: 'cb-5',
    company_id: 'co-2',
    badge_id: 'badge-best-reviewed',
    issue_date: '2026-02-01',
    expiry_date: '2027-02-01',
    verification_code: 'VERIFY-PC-REVIEWS-2026',
    status: 'Active'
  }
];

export const INITIAL_RANKINGS: Ranking[] = [
  {
    id: 'rank-1',
    title: 'Top HR Software Companies Globally',
    slug: 'global-hr-software',
    category_id: 'hris-software',
    year: 2026,
    description: 'A comprehensive, data-driven ranking of the world’s leading Human Resources Information Systems and HRIS platforms based on verified peer reviews, product quality, completeness of corporate profiles, and real user satisfaction scores.',
    methodology: 'Our proprietary ranking score (out of 100) measures absolute customer satisfaction, business verification standards, security, feature completeness, and direct feedback from enterprise HR managers.',
    status: 'Published'
  },
  {
    id: 'rank-2',
    title: 'Top Recruitment Agencies in the United States',
    slug: 'us-recruitment-agencies',
    category_id: 'recruitment-agencies',
    country: 'United States',
    year: 2026,
    description: 'Curated directory and transparent rankings profiling the top technical staffing and executive search firms based in the United States.',
    methodology: 'Evaluated across professional service metrics, case study verifications, and direct business references.',
    status: 'Published'
  },
  {
    id: 'rank-3',
    title: 'Top Payroll Software Globally',
    slug: 'global-payroll-software',
    category_id: 'payroll-software',
    year: 2026,
    description: 'Transparent guide to the worlds leading automated employee payroll, direct deposit, and statutory compliance software platforms.',
    methodology: 'Scored out of 100 based on core features, tax filing compliance, direct banking integrations, and verified user ratings.',
    status: 'Published'
  }
];

export const INITIAL_RANKING_ENTRIES: RankingEntry[] = [
  {
    id: 're-1',
    ranking_id: 'rank-1',
    company_id: 'co-2', // PeopleCore
    rank_position: 1,
    score: 91.5,
    is_sponsored: false
  },
  {
    id: 're-2',
    ranking_id: 'rank-1',
    company_id: 'co-7', // AspenHR
    rank_position: 2,
    score: 88.0,
    is_sponsored: true
  },
  {
    id: 're-3',
    ranking_id: 'rank-2',
    company_id: 'co-1', // NorthBridge
    rank_position: 1,
    score: 93.4,
    is_sponsored: true
  },
  {
    id: 're-4',
    ranking_id: 'rank-2',
    company_id: 'co-4', // TalentAxis
    rank_position: 2,
    score: 90.1,
    is_sponsored: true
  }
];

export const INITIAL_LEADS: Lead[] = [
  {
    id: 'lead-1',
    company_id: 'co-1',
    buyer_name: 'Robert Hayes',
    work_email: 'robert.hayes@apexretail.com',
    company_name: 'Apex Retail Group',
    job_title: 'VP of HR',
    requirement: 'Executive Staffing',
    budget_range: '$20k - $50k',
    timeline: 'Immediate (1-3 months)',
    message: 'We are expanding our senior operations team in California and need an elite executive search partner to headhunt leadership talent.',
    source_page: '/company/northbridge-hr-solutions',
    status: 'New',
    created_at: '2026-06-28T09:30:00Z'
  },
  {
    id: 'lead-2',
    company_id: 'co-3',
    buyer_name: 'Amanda Collins',
    work_email: 'amanda@integrahire.org',
    company_name: 'IntegraHire Org',
    job_title: 'Director of Operations',
    requirement: 'Enterprise Payroll Integration',
    budget_range: '$10k - $20k',
    timeline: 'Flexible (3-6 months)',
    message: 'Looking for an automated payroll platform to calculate multi-state direct deposits for 150+ personnel.',
    source_page: '/company/summit-payroll-systems',
    status: 'Viewed',
    created_at: '2026-06-25T11:00:00Z'
  }
];

export const INITIAL_BLOG_POSTS: BlogPost[] = [
  {
    id: 'blog-1',
    title: 'How to Choose the Right HRIS Software for Your Remote Workforce',
    slug: 'choose-right-hris-software',
    excerpt: 'A comprehensive evaluation guide detailing the core features, security parameters, and compliance filters to assess when choosing an HRIS platform.',
    content: 'An HRIS (Human Resources Information System) forms the central database for all your digital people operations. When managing a distributed or fully remote workforce, choosing the correct platform is critical. Focus heavily on security protocols, self-service employee dashboards, and state-by-state compliance automation...',
    featured_image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=600',
    category: 'HR Software Guides',
    author: 'Olivia Turner',
    meta_title: 'Evaluating Remote HRIS Systems | HR Index',
    meta_description: 'Read our expert guidelines to choose a secure, compliant Human Resources Information System.',
    status: 'Published',
    published_at: '2026-06-15T09:00:00Z'
  },
  {
    id: 'blog-2',
    title: '5 Crucial Recruitment Trends Shaping Tech Hiring in 2026',
    slug: 'recruitment-trends-tech-hiring-2026',
    excerpt: 'Unpacking current developer sourcing benchmarks, OKR interview scoring, and candidate experience optimization frameworks.',
    content: 'Tech recruitment has entered a mature, compliance-focused era. Sourcing developers, verifying specialized experience via case-study interviews, and optimizing candidate onboarding times are the primary battlegrounds for VP of Talent roles in 2026...',
    featured_image: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&q=80&w=600',
    category: 'Talent Acquisition',
    author: 'James Anderson',
    meta_title: '2026 Developer Sourcing Trends | Directory Insight',
    meta_description: 'Expert breakdown of core technical recruiting and candidate pipeline metrics.',
    status: 'Published',
    published_at: '2026-06-22T14:00:00Z'
  }
];

export const INITIAL_SUBSCRIBERS: Subscription[] = [
  {
    id: 'sub-1',
    company_id: 'co-1',
    plan_name: 'Premium',
    price: 200,
    status: 'Active',
    start_date: '2026-01-01',
    end_date: '2027-01-01'
  },
  {
    id: 'sub-2',
    company_id: 'co-3',
    plan_name: 'Premium',
    price: 200,
    status: 'Active',
    start_date: '2026-01-10',
    end_date: '2027-01-10'
  },
  {
    id: 'sub-3',
    company_id: 'co-4',
    plan_name: 'Premium',
    price: 200,
    status: 'Active',
    start_date: '2026-02-05',
    end_date: '2027-02-05'
  }
];

export const INITIAL_PAYMENTS: Payment[] = [
  {
    id: 'pay-1',
    company_id: 'co-1',
    amount: 200,
    currency: 'USD',
    status: 'Successful',
    provider: 'Stripe',
    created_at: '2026-06-01T09:00:00Z'
  },
  {
    id: 'pay-2',
    company_id: 'co-3',
    amount: 200,
    currency: 'USD',
    status: 'Successful',
    provider: 'PayPal',
    created_at: '2026-06-10T10:30:00Z'
  }
];

export const INITIAL_CLAIMS: CompanyClaim[] = [
  {
    id: 'claim-1',
    company_id: 'co-2',
    requester_name: 'Michael Carter',
    requester_email: 'm.carter@techfrontiers.com',
    requester_phone: '+1 512 555 0199',
    message: 'Hello, I am the co-founder of PeopleCore Technologies. I would like to claim our verified profile to manage reviews and receive direct leads.',
    business_domain: 'peoplecoretech.com',
    status: 'Pending',
    created_at: '2026-06-29T11:00:00Z'
  }
];

export const INITIAL_NEWSLETTER_SUBSCRIBERS: NewsletterSubscriber[] = [
  {
    id: 'sub-1',
    email: 'contact@hrtechweekly.com',
    created_at: '2026-06-15T09:00:00Z',
    status: 'Active'
  },
  {
    id: 'sub-2',
    email: 'sarah.miller@globaltalent.co',
    created_at: '2026-06-20T14:30:00Z',
    status: 'Active'
  }
];

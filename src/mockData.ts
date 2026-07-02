import { Company, Category, Review, Badge, CompanyBadge, Ranking, RankingEntry, Lead, BlogPost, Subscription, Payment, CompanyClaim, NewsletterSubscriber } from './types';

export const INITIAL_CATEGORIES: Category[] = [
  // Parent categories (implicit) or subcategories:
  // HR Software
  {
    id: 'hris-software',
    name: 'HRIS Software',
    slug: 'hris-software',
    parent_id: 'hr-software',
    description: 'Human Resources Information Systems for managing personnel data, digital directories, and employee documents.',
    meta_title: 'Best HRIS Software in 2026 | Ratings & Reviews',
    meta_description: 'Compare top HRIS systems. Find the best HR software platforms with real user reviews, comparisons, pricing, and features.'
  },
  {
    id: 'payroll-software',
    name: 'Payroll Software',
    slug: 'payroll-software',
    parent_id: 'hr-software',
    description: 'Software solutions to automate salary payouts, calculate statutory compliance, and file tax documents seamlessly.',
    meta_title: 'Best Payroll Software Platforms | HR Index',
    meta_description: 'Discover the top payroll tools for local and global employee payroll computation.'
  },
  {
    id: 'ats-software',
    name: 'ATS Software',
    slug: 'ats-software',
    parent_id: 'hr-software',
    description: 'Applicant Tracking Systems to streamline candidate sourcing, resumes management, interviewing, and pipeline hiring.',
    meta_title: 'Top Applicant Tracking Systems (ATS) | HR Review Platform',
    meta_description: 'Find top-rated ATS tools to hire talent faster. Read reviews on popular hiring systems.'
  },
  {
    id: 'performance-software',
    name: 'Performance Management Software',
    slug: 'performance-management-software',
    parent_id: 'hr-software',
    description: 'Performance feedback, appraisal management, OKRs, and goals-tracking systems.',
    meta_title: 'Best Employee Performance Review Tools | HR Index',
    meta_description: 'Manage employee appraisals with modern review tools. Read verified customer rankings.'
  },

  // HR Services
  {
    id: 'recruitment-agencies',
    name: 'Recruitment Agencies',
    slug: 'recruitment-agencies',
    parent_id: 'hr-services',
    description: 'Top third-party talent acquisition and staffing agencies to find, vet, and hire professionals for permanent roles.',
    meta_title: 'Top Recruitment Agencies | Global Rankings',
    meta_description: 'Find verified recruitment firms and staffing consultants in your region.'
  },
  {
    id: 'rpo-companies',
    name: 'RPO Companies',
    slug: 'rpo-companies',
    parent_id: 'hr-services',
    description: 'Recruitment Process Outsourcing firms that manage your end-to-end recruitment lifecycle as an extension of your team.',
    meta_title: 'Best Recruitment Process Outsourcing (RPO) Providers',
    meta_description: 'Discover the top RPO providers for fast, high-volume, and enterprise scaling.'
  },
  {
    id: 'employer-branding',
    name: 'Employer Branding Agencies',
    slug: 'employer-branding-agencies',
    parent_id: 'hr-services',
    description: 'Agencies focusing on positioning your company as an attractive employer, designing candidate journeys, and careers page concepts.',
    meta_title: 'Top Employer Branding & Talent Attraction Agencies',
    meta_description: 'Compare the best agencies to improve your recruitment marketing and employer brand.'
  },
  {
    id: 'hr-consulting',
    name: 'HR Consulting Firms',
    slug: 'hr-consulting-firms',
    parent_id: 'hr-services',
    description: 'Strategic advisory services for organization design, restructuring, training, compensation, and policy formulation.',
    meta_title: 'Best HR Consulting & Advisory Firms | Reviews',
    meta_description: 'Consult top HR experts for policy, compliance audits, and employee engagement planning.'
  },

  // Global Employment
  {
    id: 'eor-providers',
    name: 'EOR Providers',
    slug: 'eor-providers',
    parent_id: 'global-employment',
    description: 'Employer of Record services allowing you to hire full-time employees in foreign countries without setting up a local entity.',
    meta_title: 'Best EOR Providers | Employer of Record Directory',
    meta_description: 'Hire internationally with ease. Review the top EOR and international payroll companies.'
  },
  {
    id: 'peo-providers',
    name: 'PEO Providers',
    slug: 'peo-providers',
    parent_id: 'global-employment',
    description: 'Professional Employer Organizations providing co-employment benefits, compliance payroll, and risk mitigation.',
    meta_title: 'Best PEO Providers & Professional Employer Orgs',
    meta_description: 'Find co-employment specialists to handle HR benefits administration, taxes, and worker compliance.'
  }
];

export const INITIAL_COUNTRIES: string[] = [
  'Sri Lanka',
  'India',
  'United Arab Emirates',
  'Saudi Arabia',
  'Singapore',
  'Malaysia',
  'Philippines',
  'United Kingdom',
  'United States',
  'Australia'
];

export const INITIAL_BADGES: Badge[] = [
  {
    id: 'badge-listed',
    name: 'Listed on HR Index',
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
    name: 'TalentLanka Solutions',
    slug: 'talentlanka-solutions',
    website: 'https://talentlanka.example.com',
    logo_url: 'TL',
    description: 'The premier executive search and technical recruitment agency based in Colombo, servicing global startups hiring offshore in Sri Lanka.',
    about: 'TalentLanka Solutions is an award-winning recruitment consultancy specializing in locating top technical, executive, and operation professionals in Sri Lanka. Operating with a network of over 10,000 active local candidates, we help companies in Singapore, Australia, and the United Kingdom set up dedicated development centers and professional remote teams with absolute regulatory peace of mind.',
    country: 'Sri Lanka',
    city: 'Colombo',
    founded_year: 2018,
    company_size: '51-200',
    main_category_id: 'recruitment-agencies',
    subcategories: ['recruitment-agencies', 'hr-consulting'],
    pricing_model: 'Pay per Hire',
    target_customers: ['SMEs', 'Enterprise', 'Startups'],
    languages: ['English', 'Sinhala', 'Tamil'],
    regions_served: ['Asia', 'Europe', 'Australia'],
    status: 'Approved',
    is_verified: true,
    is_featured: true,
    owner_user_id: 'user-vendor-1',
    created_at: '2025-01-10T09:00:00Z',
    updated_at: '2026-06-20T14:30:00Z'
  },
  {
    id: 'co-2',
    name: 'PayRollio India',
    slug: 'payrollio-india',
    website: 'https://payrollio.example.com',
    logo_url: 'PI',
    description: 'Automated compliance payroll and HRIS system custom-engineered to manage statutory filings, EPF, and tax declarations in India.',
    about: 'PayRollio is a complete cloud payroll suite designed specifically to meet complex Indian labor laws and tax frameworks. It seamlessly calculates provident funds, professional taxes, and produces Form 16 documents on demand. Our self-service employee portal reduces HR ticket volumes by 40% and integrates cleanly with biometrics attendance equipment.',
    country: 'India',
    city: 'Bengaluru',
    founded_year: 2020,
    company_size: '11-50',
    main_category_id: 'payroll-software',
    subcategories: ['payroll-software', 'hris-software'],
    pricing_model: 'Subscription',
    target_customers: ['SMEs', 'Startups'],
    languages: ['English', 'Hindi', 'Kannada'],
    regions_served: ['Asia'],
    status: 'Approved',
    is_verified: true,
    is_featured: false,
    owner_user_id: 'user-vendor-2',
    created_at: '2025-03-15T11:00:00Z',
    updated_at: '2026-05-10T10:00:00Z'
  },
  {
    id: 'co-3',
    name: 'GulfHire Executive',
    slug: 'gulfhire-executive',
    website: 'https://gulfhire.example.ae',
    logo_url: 'GH',
    description: 'Specialist talent acquisition, localized recruitment, and onboarding services spanning the UAE and Saudi Arabia.',
    about: 'GulfHire Executive provides premium staffing solutions to government entities and multinational tech teams across the GCC region. Based out of Dubai, we have deep capabilities in resolving nationalization quotas (Emiratisation & Saudization) while bringing the world’s top tier management specialists into the GCC real-estate, aviation, and Web3 sectors.',
    country: 'United Arab Emirates',
    city: 'Dubai',
    founded_year: 2015,
    company_size: '201-500',
    main_category_id: 'recruitment-agencies',
    subcategories: ['recruitment-agencies'],
    pricing_model: 'Quote Based',
    target_customers: ['Enterprise', 'Agencies'],
    languages: ['English', 'Arabic', 'French'],
    regions_served: ['Middle East', 'Europe'],
    status: 'Approved',
    is_verified: true,
    is_featured: true,
    created_at: '2024-11-20T08:00:00Z',
    updated_at: '2026-06-18T12:00:00Z'
  },
  {
    id: 'co-4',
    name: 'Nexus EOR Global',
    slug: 'nexus-eor-global',
    website: 'https://nexuseor.example.sg',
    logo_url: 'NX',
    description: 'Global Employer of Record and PEO services simplifying global talent expansion, compliance, benefits administration, and multi-currency payroll.',
    about: 'Nexus EOR makes international hiring completely straightforward. As your legal employer of record, we manage localized benefits, localized contracts, international taxation, and custom insurance layouts for remote workers in 80+ countries. Hire across APAC and Europe instantly with 100% compliant local labor standard compliance.',
    country: 'Singapore',
    city: 'Singapore',
    founded_year: 2021,
    company_size: '500+',
    main_category_id: 'eor-providers',
    subcategories: ['eor-providers', 'peo-providers'],
    pricing_model: 'Subscription',
    target_customers: ['Enterprise', 'Startups'],
    languages: ['English', 'Mandarin', 'Japanese'],
    regions_served: ['Global'],
    status: 'Approved',
    is_verified: true,
    is_featured: true,
    created_at: '2025-02-05T10:00:00Z',
    updated_at: '2026-06-25T17:00:00Z'
  },
  {
    id: 'co-5',
    name: 'Hirely ATS',
    slug: 'hirely-ats',
    website: 'https://hirely.example.com',
    logo_url: 'HY',
    description: 'Next-generation Applicant Tracking System powered by AI screening and visual candidate pipelines for modern hiring teams.',
    about: 'Hirely ATS is built specifically for internal recruitment squads who are tired of legacy corporate tools. Combining interactive Kanban pipelines, collaborative candidate scoring, automatic interview scheduling, and beautiful careers page templates, Hirely helps modern businesses attract top candidates and slash time-to-hire by 50%.',
    country: 'United States',
    city: 'San Francisco',
    founded_year: 2022,
    company_size: '11-50',
    main_category_id: 'ats-software',
    subcategories: ['ats-software'],
    pricing_model: 'Subscription',
    target_customers: ['SMEs', 'Startups'],
    languages: ['English', 'Spanish'],
    regions_served: ['Global'],
    status: 'Approved',
    is_verified: true,
    is_featured: false,
    created_at: '2025-05-12T09:00:00Z',
    updated_at: '2026-06-22T13:45:00Z'
  },
  {
    id: 'co-6',
    name: 'OzStaff HR Group',
    slug: 'ozstaff-hr-group',
    website: 'https://ozstaff.example.com.au',
    logo_url: 'OZ',
    description: 'Comprehensive workforce management, recruitment process outsourcing (RPO), and payroll administration in Australia.',
    about: 'OzStaff HR Group is one of Australia’s longest-standing independent RPO and managed payroll providers. From temporary industrial staffing to premium strategic HR consulting, we help local corporate and government teams streamline human resource delivery with full Fair Work Act regulatory compliance.',
    country: 'Australia',
    city: 'Melbourne',
    founded_year: 2012,
    company_size: '201-500',
    main_category_id: 'rpo-companies',
    subcategories: ['rpo-companies', 'hr-consulting'],
    pricing_model: 'Quote Based',
    target_customers: ['Enterprise'],
    languages: ['English'],
    regions_served: ['Australia'],
    status: 'Approved',
    is_verified: true,
    is_featured: false,
    created_at: '2024-08-01T08:00:00Z',
    updated_at: '2026-04-12T09:00:00Z'
  },
  {
    id: 'co-7',
    name: 'Aura Employer Branding',
    slug: 'aura-employer-branding',
    website: 'https://aurabranding.example.co.uk',
    logo_url: 'AU',
    description: 'Award-winning talent marketing and employer branding agency creating memorable careers experiences for top global brands.',
    about: 'Aura helps companies define their Employer Value Proposition (EVP) and design recruiting campaigns that speak directly to the world’s elite creative and engineering workforce. From building career portals to producing high-impact video stories and employee testimonials, we make sure top talent knows exactly why your organization is a stellar home.',
    country: 'United Kingdom',
    city: 'London',
    founded_year: 2019,
    company_size: '11-50',
    main_category_id: 'employer-branding',
    subcategories: ['employer-branding'],
    pricing_model: 'Quote Based',
    target_customers: ['Enterprise', 'Startups'],
    languages: ['English'],
    regions_served: ['Europe', 'North America'],
    status: 'Approved',
    is_verified: true,
    is_featured: false,
    created_at: '2025-01-20T10:00:00Z',
    updated_at: '2026-06-24T15:20:00Z'
  },
  {
    id: 'co-8',
    name: 'Riyadh HR Consultants',
    slug: 'riyadh-hr-consultants',
    website: 'https://riyadhhr.example.sa',
    logo_url: 'RH',
    description: 'The leading strategic HR advisory and workforce localization consultancy in Saudi Arabia.',
    about: 'Riyadh HR Consultants offers fully localized advisory on labor law compliance, organization restructuring, compensation surveys, and corporate Saudization. We partner with national firms and overseas businesses looking to operate compliant local practices in KSA.',
    country: 'Saudi Arabia',
    city: 'Riyadh',
    founded_year: 2017,
    company_size: '11-50',
    main_category_id: 'hr-consulting',
    subcategories: ['hr-consulting'],
    pricing_model: 'Quote Based',
    target_customers: ['Enterprise', 'SMEs'],
    languages: ['Arabic', 'English'],
    regions_served: ['Middle East'],
    status: 'Approved',
    is_verified: true,
    is_featured: false,
    created_at: '2025-04-01T09:00:00Z',
    updated_at: '2026-05-15T11:00:00Z'
  },
  {
    id: 'co-9',
    name: 'KL Recruiting Hub',
    slug: 'kl-recruiting-hub',
    website: 'https://klrecruit.example.my',
    logo_url: 'KL',
    description: 'Corporate talent sourcing and executive recruitment specialized in Malaysian manufacturing, tech, and retail verticals.',
    about: 'KL Recruiting Hub offers high-impact staffing, talent headhunting, and volume hiring programs across Kuala Lumpur and Selangor. We optimize recruitment pipelines to deliver screened, high-performing candidates inside 14 business days.',
    country: 'Malaysia',
    city: 'Kuala Lumpur',
    founded_year: 2016,
    company_size: '51-200',
    main_category_id: 'recruitment-agencies',
    subcategories: ['recruitment-agencies'],
    pricing_model: 'Pay per Hire',
    target_customers: ['SMEs', 'Enterprise'],
    languages: ['Malay', 'English', 'Mandarin'],
    regions_served: ['Asia'],
    status: 'Approved',
    is_verified: false,
    is_featured: false,
    created_at: '2025-02-18T08:00:00Z',
    updated_at: '2026-03-20T10:00:00Z'
  },
  {
    id: 'co-10',
    name: 'Manila Talent Flow',
    slug: 'manila-talent-flow',
    website: 'https://manilatalent.example.ph',
    logo_url: 'MT',
    description: 'Dedicated outsourcing, BPO recruitment, and customer experience hiring agency based in Manila.',
    about: 'Manila Talent Flow provides premium staffing and RPO solutions tailored to international shared services, global support teams, and digital media agencies. We manage bulk testing, screening, and administrative onboarding for high-growth remote companies.',
    country: 'Philippines',
    city: 'Manila',
    founded_year: 2020,
    company_size: '51-200',
    main_category_id: 'recruitment-agencies',
    subcategories: ['recruitment-agencies', 'rpo-companies'],
    pricing_model: 'Pay per Hire',
    target_customers: ['Enterprise', 'Startups'],
    languages: ['English', 'Tagalog'],
    regions_served: ['Asia', 'North America', 'Australia'],
    status: 'Approved',
    is_verified: true,
    is_featured: false,
    created_at: '2025-06-01T09:30:00Z',
    updated_at: '2026-06-21T11:00:00Z'
  },
  {
    id: 'co-11',
    name: 'Zenith HRIS Systems',
    slug: 'zenith-hris-systems',
    website: 'https://zenithhris.example.com',
    logo_url: 'ZH',
    description: 'All-in-one corporate HR portal covering employee engagement surveys, leave management, and organizational charts.',
    about: 'Zenith HRIS is an interactive SaaS directory and cloud management portal designed for digital companies. It offers modern features like Slack-integrated time trackers, real-time pulse surveys, peer recognition nodes, and comprehensive visual org structure graphs.',
    country: 'United States',
    city: 'New York',
    founded_year: 2021,
    company_size: '51-200',
    main_category_id: 'hris-software',
    subcategories: ['hris-software', 'performance-software'],
    pricing_model: 'Free Trial',
    target_customers: ['SMEs', 'Startups', 'Agencies'],
    languages: ['English', 'French', 'German'],
    regions_served: ['Global'],
    status: 'Approved',
    is_verified: true,
    is_featured: false,
    created_at: '2025-03-20T10:00:00Z',
    updated_at: '2026-06-26T08:00:00Z'
  },
  {
    id: 'co-12',
    name: 'Colabs Freelance Connect',
    slug: 'colabs-freelance-connect',
    website: 'https://colabsfreelance.example.sg',
    logo_url: 'CF',
    description: 'Curated platforms for hiring vetted freelance HR consultants, compliance legal advisors, and contract recruiters.',
    about: 'Colabs Freelance Connect operates a highly specialized marketplace allowing corporate teams to book certified local and international freelance HR talent for temporary audits, interim HR management, or rapid contract recruiting projects.',
    country: 'Singapore',
    city: 'Singapore',
    founded_year: 2022,
    company_size: '1-10',
    main_category_id: 'recruitment-agencies', // Fits under Job/Talent Platform or Recruitment
    subcategories: ['recruitment-agencies', 'hr-consulting'],
    pricing_model: 'Free',
    target_customers: ['SMEs', 'Startups'],
    languages: ['English'],
    regions_served: ['Global'],
    status: 'Pending', // Show pending initially so the Admin dashboard can show a real pending queue item!
    is_verified: false,
    is_featured: false,
    created_at: '2026-06-05T09:00:00Z',
    updated_at: '2026-06-05T09:00:00Z'
  }
];

export const INITIAL_REVIEWS: Review[] = [
  // 3 reviews for TalentLanka Solutions
  {
    id: 'rev-1',
    company_id: 'co-1',
    reviewer_name: 'Dinesh Wijesinghe',
    reviewer_email: 'dinesh@techpartners.example.com',
    reviewer_job_title: 'VP of Engineering',
    reviewer_company: 'TechPartners SG',
    review_type: 'Client',
    rating: 5,
    pros: 'Excellent speed of sourcing. They successfully hired 4 premium seniors inside a month. High quality screening.',
    cons: 'Premium cost structure compared to typical local placement fees, but worth every penny for senior engineers.',
    comment: 'TalentLanka was crucial in getting our remote engineering hub built in Colombo. The communication was pristine.',
    would_recommend: true,
    status: 'Approved',
    created_at: '2026-05-12T10:00:00Z'
  },
  {
    id: 'rev-2',
    company_id: 'co-1',
    reviewer_name: 'Sarah Jenkins',
    reviewer_email: 'sarah.j@innovate.example.co.uk',
    reviewer_job_title: 'Talent Acquisition Director',
    reviewer_company: 'Innovate UK',
    review_type: 'Client',
    rating: 5,
    pros: 'Absolute masters of the Colombo tech talent pool. Highly active and professional recruiter communication.',
    cons: 'None to report. They handled all local compliance questions.',
    comment: 'I highly recommend their offshore build-out team. Very responsive, flexible, and extremely deep market knowledge.',
    would_recommend: true,
    status: 'Approved',
    created_at: '2026-06-01T14:20:00Z'
  },
  {
    id: 'rev-3',
    company_id: 'co-1',
    reviewer_name: 'Rajith Perera',
    reviewer_email: 'rajith.p@localtech.example.com',
    reviewer_job_title: 'Senior Full Stack Developer',
    reviewer_company: 'GlobalDev offshore',
    review_type: 'Candidate',
    rating: 4,
    pros: 'They provided top-tier coaching during the recruitment and technical interview rounds.',
    cons: 'Feedback from the final round took nearly two weeks, but was informative.',
    comment: 'Fantastic candidate experience. They represent true high-quality corporate branding in Sri Lanka.',
    would_recommend: true,
    status: 'Approved',
    created_at: '2026-06-15T09:30:00Z'
  },

  // PayRollio India reviews
  {
    id: 'rev-4',
    company_id: 'co-2',
    reviewer_name: 'Aditya Sharma',
    reviewer_email: 'aditya@sharmacapital.example.in',
    reviewer_job_title: 'Operations Manager',
    reviewer_company: 'Sharma Capital',
    review_type: 'User',
    rating: 4,
    pros: 'The EPF auto-computations and digital form filings are highly reliable. Clean interface.',
    cons: 'Customer support response is delayed on municipal compliance updates.',
    comment: 'Extremely good payroll platform that makes navigating Indian corporate taxes highly automated.',
    would_recommend: true,
    status: 'Approved',
    created_at: '2026-04-10T11:00:00Z'
  },
  {
    id: 'rev-5',
    company_id: 'co-2',
    reviewer_name: 'Priya Patel',
    reviewer_email: 'priya@gotech.example.in',
    reviewer_job_title: 'HR Lead',
    reviewer_company: 'GoTech India',
    review_type: 'User',
    rating: 5,
    pros: 'Excellent mobile experience for employees checking pay slips. Complete self-service workflow.',
    cons: 'Slightly complex customization layout for non-standard working hour structures.',
    comment: 'Reduced our internal payroll administrative questions by almost half. A must-have for local Indian tech setups.',
    would_recommend: true,
    status: 'Approved',
    created_at: '2026-05-20T15:00:00Z'
  },

  // GulfHire Executive reviews
  {
    id: 'rev-6',
    company_id: 'co-3',
    reviewer_name: 'Faisal Al-Otaibi',
    reviewer_email: 'faisal@gulfinvest.example.ae',
    reviewer_job_title: 'Head of Human Capital',
    reviewer_company: 'GulfInvest Emirates',
    review_type: 'Client',
    rating: 5,
    pros: 'Exceptional reach within premium Middle-Eastern banking executive candidates. Very robust vetting.',
    cons: 'Pricing is strictly for enterprise entities with premium budgets.',
    comment: 'They understand Dubai’s competitive executive landscape thoroughly and handled strict NDA contracts.',
    would_recommend: true,
    status: 'Approved',
    created_at: '2026-03-18T10:00:00Z'
  },
  {
    id: 'rev-7',
    company_id: 'co-3',
    reviewer_name: 'Mohamed Bin Rashid',
    reviewer_email: 'mbr@riyadhcap.example.sa',
    reviewer_job_title: 'Director of HR',
    reviewer_company: 'Riyadh Capital Group',
    review_type: 'Client',
    rating: 5,
    pros: 'Invaluable help navigating Saudi localization requirements and Saudization guidelines.',
    cons: 'None. Absolutely premium tier.',
    comment: 'An incredibly supportive recruiting partner for the GCC market. True executive headhunters.',
    would_recommend: true,
    status: 'Approved',
    created_at: '2026-05-02T13:10:00Z'
  },

  // Nexus EOR Global
  {
    id: 'rev-8',
    company_id: 'co-4',
    reviewer_name: 'Lucas Dupont',
    reviewer_email: 'lucas@paristech.example.com',
    reviewer_job_title: 'VP of HR',
    reviewer_company: 'ParisTech Labs',
    review_type: 'Client',
    rating: 5,
    pros: 'Hiring in Singapore, Japan, and Australia was done inside days. No local setup needed.',
    cons: 'The interface for requesting custom expense reimbursements is slightly rigid.',
    comment: 'Nexus EOR took away all local legal worries for us. Compliance checks and payments are seamless.',
    would_recommend: true,
    status: 'Approved',
    created_at: '2026-05-22T08:00:00Z'
  },
  {
    id: 'rev-9',
    company_id: 'co-4',
    reviewer_name: 'Emily Watson',
    reviewer_email: 'emily@watsonhr.example.sg',
    reviewer_job_title: 'Global HR Lead',
    reviewer_company: 'FastScale Inc',
    review_type: 'Client',
    rating: 5,
    pros: 'Unified billing across 15 remote contractors. Very clean reporting screens.',
    cons: 'Slight time zone delays when speaking with European contract coordinators.',
    comment: 'We scaled our remote workforce across APAC beautifully. Highly secure EOR provider.',
    would_recommend: true,
    status: 'Approved',
    created_at: '2026-06-12T14:00:00Z'
  },

  // Hirely ATS
  {
    id: 'rev-10',
    company_id: 'co-5',
    reviewer_name: 'Mark Zuckerberg-ish',
    reviewer_email: 'mark@socialbox.example.com',
    reviewer_job_title: 'Founder & CEO',
    reviewer_company: 'SocialBox SF',
    review_type: 'User',
    rating: 4,
    pros: 'Modern, fast UI that works like linear or slack. The drag-drop pipeline works brilliantly.',
    cons: 'Could use more granular custom report builder widgets.',
    comment: 'A breath of fresh air compared to traditional corporate recruitment systems. Slashing candidate screen times.',
    would_recommend: true,
    status: 'Approved',
    created_at: '2026-05-30T10:00:00Z'
  },
  {
    id: 'rev-11',
    company_id: 'co-5',
    reviewer_name: 'Jane Doe',
    reviewer_email: 'jane@hustle.example.co',
    reviewer_job_title: 'Talent Acquisition Partner',
    reviewer_company: 'Hustle Media',
    review_type: 'User',
    rating: 4,
    pros: 'Beautiful career page editor. Clean candidate communication feeds.',
    cons: 'The email templates editor can be buggy occasionally.',
    comment: 'Super solid tool, highly recommend for growing startups who want clean hiring experiences.',
    would_recommend: true,
    status: 'Approved',
    created_at: '2026-06-20T11:00:00Z'
  },

  // OzStaff
  {
    id: 'rev-12',
    company_id: 'co-6',
    reviewer_name: 'Bruce Wayne',
    reviewer_email: 'bruce@waynecorp.example.com.au',
    reviewer_job_title: 'Operations Director',
    reviewer_company: 'WayneCorp Australia',
    review_type: 'Client',
    rating: 5,
    pros: 'Highly reliable payroll audits. Deep compliance safeguards against Fair Work changes.',
    cons: 'None. Strategic reporting is exceptionally descriptive.',
    comment: 'OzStaff has managed our enterprise staff deployment flawlessly. Their legal advice is invaluable.',
    would_recommend: true,
    status: 'Approved',
    created_at: '2026-02-14T09:00:00Z'
  },

  // Aura Branding
  {
    id: 'rev-13',
    company_id: 'co-7',
    reviewer_name: 'Arthur Pendragon',
    reviewer_email: 'arthur@camelot.example.co.uk',
    reviewer_job_title: 'Head of Employer Brand',
    reviewer_company: 'Camelot Fintech',
    review_type: 'Client',
    rating: 5,
    pros: 'Outstanding design vision. Our new careers portal conversion jumped by 35%.',
    cons: 'Timeline ran slightly over by two weeks during video post-production.',
    comment: 'Aura helped us articulate a clean, honest, and attractive EVP. They are true brand craftsmen.',
    would_recommend: true,
    status: 'Approved',
    created_at: '2026-06-05T12:00:00Z'
  },

  // Riyadh HR Consultants
  {
    id: 'rev-14',
    company_id: 'co-8',
    reviewer_name: 'Yousef Mansour',
    reviewer_email: 'yousef@riyadhconsult.example.sa',
    reviewer_job_title: 'Managing Director',
    reviewer_company: 'Riyadh Energy Systems',
    review_type: 'Client',
    rating: 4,
    pros: 'Clear, direct advice on Saudization metrics and labor audits.',
    cons: 'Strategic consult templates are slightly standard corporate documents.',
    comment: 'Highly reliable team that provided outstanding regulatory peace of mind.',
    would_recommend: true,
    status: 'Approved',
    created_at: '2026-05-18T10:00:00Z'
  },

  // KL Recruiting
  {
    id: 'rev-15',
    company_id: 'co-9',
    reviewer_name: 'Lee Chong',
    reviewer_email: 'lee@kllabs.example.my',
    reviewer_job_title: 'Tech Founder',
    reviewer_company: 'KLLabs Malaysia',
    review_type: 'Client',
    rating: 4,
    pros: 'Fast shortlist turnaround. They understood our technical engineering spec.',
    cons: 'Candidate salary negotiations ran slightly high, but reasonable.',
    comment: 'Highly active and professional agency in Kuala Lumpur. Helpful local recruitment advice.',
    would_recommend: true,
    status: 'Approved',
    created_at: '2026-04-12T09:00:00Z'
  },

  // Manila Talent Flow
  {
    id: 'rev-16',
    company_id: 'co-10',
    reviewer_name: 'Angelica Santos',
    reviewer_email: 'angelica@bposolutions.example.ph',
    reviewer_job_title: 'Recruiting Lead',
    reviewer_company: 'BPO Solutions Asia',
    review_type: 'Partner',
    rating: 4,
    pros: 'Massive reach in customer service agent recruitment. Vetting test system works well.',
    cons: 'Communication during weekends is minimal.',
    comment: 'Very solid and reliable recruitment support in Metro Manila.',
    would_recommend: true,
    status: 'Approved',
    created_at: '2026-06-18T14:30:00Z'
  },

  // Zenith HRIS
  {
    id: 'rev-17',
    company_id: 'co-11',
    reviewer_name: 'Christian Bale',
    reviewer_email: 'christian@mediarun.example.com',
    reviewer_job_title: 'COO',
    reviewer_company: 'MediaRun Inc',
    review_type: 'User',
    rating: 5,
    pros: 'Peer appreciation boards are an absolute favorite. Beautiful org structure visualizer.',
    cons: 'Mobile app has some loading delays on slow cellular connections.',
    comment: 'Zenith transformed how our remote company operates peer reviews. Incredible UI.',
    would_recommend: true,
    status: 'Approved',
    created_at: '2026-06-25T11:00:00Z'
  },

  // Pending and Flagged reviews to test the Admin Moderation:
  {
    id: 'rev-18',
    company_id: 'co-1',
    reviewer_name: 'John Malicious',
    reviewer_email: 'john@maliciouscompetitor.example.com',
    reviewer_job_title: 'Disgruntled Agent',
    reviewer_company: 'Competing Agency',
    review_type: 'Partner',
    rating: 1,
    pros: 'None',
    cons: 'Highly suspect and fake information.',
    comment: 'This company is allegedly running poor operations! (Test review for flag moderation).',
    would_recommend: false,
    status: 'Flagged',
    created_at: '2026-06-28T16:00:00Z'
  },
  {
    id: 'rev-19',
    company_id: 'co-2',
    reviewer_name: 'Aravind Kumar',
    reviewer_email: 'aravind@techstar.example.in',
    reviewer_job_title: 'Junior HR Exec',
    reviewer_company: 'TechStar India',
    review_type: 'User',
    rating: 5,
    pros: 'Love the automated tax declarations module.',
    cons: 'Takes a bit to learn the statutory settings.',
    comment: 'Really helpful and modern tool for Indian offices. (Awaiting moderation).',
    would_recommend: true,
    status: 'Pending',
    created_at: '2026-06-29T10:00:00Z'
  },
  {
    id: 'rev-20',
    company_id: 'co-3',
    reviewer_name: 'Hassan Shah',
    reviewer_email: 'hassan@dubaimedia.example.ae',
    reviewer_job_title: 'Creative Manager',
    reviewer_company: 'DubaiMedia Hub',
    review_type: 'Client',
    rating: 5,
    pros: 'Highly focused search capabilities. Sourced a brilliant VP of Marketing.',
    cons: 'Nothing major, highly professional team.',
    comment: 'Great recruitment support in UAE. (Awaiting moderation).',
    would_recommend: true,
    status: 'Pending',
    created_at: '2026-06-30T12:00:00Z'
  }
];

export const INITIAL_COMPANY_BADGES: CompanyBadge[] = [
  {
    id: 'cb-1',
    company_id: 'co-1',
    badge_id: 'badge-listed',
    issue_date: '2025-01-10',
    expiry_date: '2027-01-10',
    verification_code: 'VER-CO-1-LISTED',
    status: 'Active'
  },
  {
    id: 'cb-2',
    company_id: 'co-1',
    badge_id: 'badge-verified-web',
    issue_date: '2025-01-15',
    expiry_date: '2027-01-15',
    verification_code: 'VER-CO-1-WEB',
    status: 'Active'
  },
  {
    id: 'cb-3',
    company_id: 'co-1',
    badge_id: 'badge-best-reviewed',
    issue_date: '2026-06-20',
    expiry_date: '2027-06-20',
    verification_code: 'VER-CO-1-BESTREV',
    status: 'Active'
  },
  {
    id: 'cb-4',
    company_id: 'co-2',
    badge_id: 'badge-listed',
    issue_date: '2025-03-15',
    expiry_date: '2027-03-15',
    verification_code: 'VER-CO-2-LISTED',
    status: 'Active'
  },
  {
    id: 'cb-5',
    company_id: 'co-2',
    badge_id: 'badge-verified-web',
    issue_date: '2025-03-20',
    expiry_date: '2027-03-20',
    verification_code: 'VER-CO-2-WEB',
    status: 'Active'
  },
  {
    id: 'cb-6',
    company_id: 'co-3',
    badge_id: 'badge-listed',
    issue_date: '2024-11-20',
    expiry_date: '2026-11-20',
    verification_code: 'VER-CO-3-LISTED',
    status: 'Active'
  },
  {
    id: 'cb-7',
    company_id: 'co-3',
    badge_id: 'badge-featured-co',
    issue_date: '2026-01-01',
    expiry_date: '2026-12-31',
    verification_code: 'VER-CO-3-FEATURED',
    status: 'Active'
  },
  {
    id: 'cb-8',
    company_id: 'co-4',
    badge_id: 'badge-premium-partner',
    issue_date: '2025-02-05',
    expiry_date: '2027-02-05',
    verification_code: 'VER-CO-4-PREM',
    status: 'Active'
  }
];

export const INITIAL_RANKINGS: Ranking[] = [
  {
    id: 'rank-recruit-global',
    title: 'Top Recruitment Agencies 2026',
    slug: 'top-recruitment-agencies-2026',
    category_id: 'recruitment-agencies',
    year: 2026,
    description: 'Our annual, algorithm-driven list of the world’s leading recruitment agencies, executive search partners, and staffing consultants based on verified placement speed, customer retention, and compliance audits.',
    methodology: 'Rankings are computed dynamically using a weighted matrix (Review aggregate 30%, verified proof/case studies 25%, global client presence 20%, client response rate 15%, platform activity 10%). Paid profiles receive featured flags but cannot purchase organic rank position.',
    status: 'Published'
  },
  {
    id: 'rank-payroll-asia',
    title: 'Top Payroll & Compliance Platforms in Asia',
    slug: 'top-payroll-compliance-asia-2026',
    category_id: 'payroll-software',
    year: 2026,
    description: 'A comprehensive guide highlighting cloud payroll suites handling complex statutory computations across key Asian business hubs.',
    methodology: 'Focused on statutory filing modules accuracy, biometric/LMS integrations, employee self-service ratings, and audit histories.',
    status: 'Published'
  },
  {
    id: 'rank-eor-global',
    title: 'Top Employer of Record (EOR) Providers',
    slug: 'top-eor-providers-2026',
    category_id: 'eor-providers',
    year: 2026,
    description: 'Discover the industry’s most secure, global legal employers of record to onboard and pay cross-border workers without local subsidiaries.',
    methodology: 'Based heavily on proprietary entity ownership, support response SLA, unified multi-currency billing, and local compliance score.',
    status: 'Published'
  }
];

export const INITIAL_RANKING_ENTRIES: RankingEntry[] = [
  // Top Recruitment Agencies
  { id: 're-1', ranking_id: 'rank-recruit-global', company_id: 'co-1', rank_position: 1, score: 94, is_sponsored: false },
  { id: 're-2', ranking_id: 'rank-recruit-global', company_id: 'co-3', rank_position: 2, score: 92, is_sponsored: true }, // GulfHire sponsored
  { id: 're-3', ranking_id: 'rank-recruit-global', company_id: 'co-9', rank_position: 3, score: 85, is_sponsored: false },
  { id: 're-4', ranking_id: 'rank-recruit-global', company_id: 'co-10', rank_position: 4, score: 81, is_sponsored: false },

  // Top Payroll Software Asia
  { id: 're-5', ranking_id: 'rank-payroll-asia', company_id: 'co-2', rank_position: 1, score: 90, is_sponsored: false },

  // Top EOR Providers
  { id: 're-6', ranking_id: 'rank-eor-global', company_id: 'co-4', rank_position: 1, score: 96, is_sponsored: true }
];

export const INITIAL_LEADS: Lead[] = [
  {
    id: 'lead-1',
    company_id: 'co-1',
    name: 'Amanda Core',
    email: 'amanda@globalhustle.example.com',
    phone: '+65 9123 4567',
    company_name: 'GlobalHustle Singapore',
    requirement: 'Need to recruit 5 offshore senior react engineers and a product owner based in Colombo, Sri Lanka.',
    budget: '$5,000 - $10,000 / month',
    message: 'Hello, we saw your high rating on HR Index. We would like to initiate an offshore recruitment contract. Please share your fee terms.',
    source_page: '/company/talentlanka-solutions',
    status: 'New',
    created_at: '2026-06-25T11:20:00Z'
  },
  {
    id: 'lead-2',
    company_id: 'co-1',
    name: 'James Corden',
    email: 'j.corden@talentlondon.example.co.uk',
    phone: '+44 20 7946 0192',
    company_name: 'Talent London',
    requirement: 'Urgent search for a remote QA manager and technical writer.',
    budget: 'Commission based',
    message: 'We require high quality local screening. Reach out as soon as possible.',
    source_page: '/company/talentlanka-solutions',
    status: 'Viewed',
    created_at: '2026-06-28T09:00:00Z'
  },
  {
    id: 'lead-3',
    company_id: 'co-2',
    name: 'Suresh Raina',
    email: 'suresh@rainasolutions.example.in',
    company_name: 'Raina Solutions Ltd',
    requirement: 'Migration from manual excels to automated statutory payroll for 150 employees in Bangalore.',
    budget: 'Under $2,000 / year',
    message: 'Need a demo for Form 16 generator and EPF auto filing. Please set up a sales consultation call.',
    source_page: '/company/payrollio-india',
    status: 'New',
    created_at: '2026-06-29T14:15:00Z'
  },
  {
    id: 'lead-4',
    company_id: 'co-3',
    name: 'Nasser Al-Khelaifi',
    email: 'nasser@gulfcorp.example.qa',
    company_name: 'GulfCorp Qatar',
    requirement: 'Executive headhunting for Regional VP of Logistics in GCC.',
    budget: 'Premium commission',
    message: 'We require strict NDA and top executive vetting. Contact me on my personal email.',
    source_page: '/company/gulfhire-executive',
    status: 'Contacted',
    created_at: '2026-06-15T08:00:00Z'
  },
  // Some generic leads to populate tables
  {
    id: 'lead-5',
    company_id: 'co-4',
    name: 'John Smith',
    email: 'smith@cloudtech.example.com',
    company_name: 'CloudTech US',
    requirement: 'EOR services for hiring 12 remote workers across Australia, Singapore, and Philippines.',
    budget: '$5,000+ per month',
    message: 'Looking to compare custom onboarding SLAs and localized contract provisions.',
    source_page: '/company/nexus-eor-global',
    status: 'New',
    created_at: '2026-06-30T16:00:00Z'
  }
];

export const INITIAL_BLOG_POSTS: BlogPost[] = [
  {
    id: 'blog-1',
    title: 'The Ultimate Guide to Selecting HR Software for SMEs in 2026',
    slug: 'best-hr-software-for-smes',
    excerpt: 'Explore key elements small and medium enterprises must prioritize when comparing HRIS, payroll, and performance modules to maximize budgets.',
    content: `Choosing the right HR software can make or break a growing business's operations. For small and medium-sized enterprises (SMEs), budgets are thin, and resources are focused on direct growth. 

Here is our ultimate framework for comparing top HR platforms:

### 1. Unified Employee Records (HRIS)
Ensure your payroll engine directly queries your employee database. Double entries are the leading cause of statutory filing errors.

### 2. Mobile Accessibility
Most frontline and hybrid workers expect mobile self-service to review pay slips and apply for leaves.

### 3. Localization and Compliance
Never purchase an global HR tool that does not support your municipal tax laws. Ensure automatic legal updates are bundled into the license fee.`,
    featured_image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80',
    category: 'HR Software Guides',
    author: 'Elena Rostova',
    meta_title: 'SME HR Software Buying Guide 2026 | HR Index',
    meta_description: 'An expert roadmap on choosing budget-friendly, compliant HRIS systems and payroll engines for small business networks.',
    status: 'Published',
    published_at: '2026-05-15T12:00:00Z'
  },
  {
    id: 'blog-2',
    title: 'How to Choose the Right Applicant Tracking System (ATS) for High-Growth Tech Teams',
    slug: 'how-to-choose-an-ats',
    excerpt: 'Avoid legacy corporate bloat. Here is what modern engineering teams look for in modern candidates pipeline systems.',
    content: `Modern recruiting moves quickly. If your hiring software feels like an ancient database form, your recruiters will struggle, and top candidates will drop out due to friction.

### Feature Checklist for Fast Tech Teams:
- **Developer-Friendly Pipeline**: Kanban dashboard that lets hiring managers drag-and-drop candidates.
- **Collaborative Scoring**: Slack integrations allowing team members to quickly input ratings and notes.
- **Direct Calendaring**: Auto-scheduling slots with Google Workspace and MS Office.
- **Dynamic Careers Pages**: Drag-and-drop landing templates requiring zero CSS editing.`,
    featured_image: 'https://images.unsplash.com/photo-1542744094-3a31f103e35f?auto=format&fit=crop&w=800&q=80',
    category: 'Payroll & HRIS Guides',
    author: 'Marcus Aurelius Tech',
    meta_title: 'Selecting a Modern ATS for High-Growth Recruiting | HR Index',
    meta_description: 'Slash time-to-hire in half. A comprehensive review of pipeline-driven applicant tracking software tools.',
    status: 'Published',
    published_at: '2026-05-20T09:00:00Z'
  },
  {
    id: 'blog-3',
    title: 'The Elite HR Strategy: Best Recruitment Agencies in Sri Lanka',
    slug: 'best-recruitment-agencies-sri-lanka',
    excerpt: 'A deep-dive look into how Colombo tech headhunters are building dedicated remote dev centers for foreign tech firms.',
    content: `Sri Lanka has emerged as a powerhouse of premium tech and creative talent. Combining top university systems with perfect English fluency, professionals in Colombo are powering high-growth startups globally.

In this deep report, we evaluate the best Colombo staffing consultants, highlighting executive placement metrics, screening standards, and localized labor advisory.

### Why Colombo Tech Outsourcing is Surging:
1. **Exceptional English Fluency**: Seamless client communications.
2. **Technical Mastery**: Highly skilled in modern tech stacks like React, Node, and Python.
3. **Favorable Time Zone Coverage**: High overlap with Singapore, UAE, and European hours.`,
    featured_image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80',
    category: 'Recruitment Agency Guides',
    author: 'Sam Wickramasinghe',
    meta_title: 'Top Recruitment Agencies in Sri Lanka 2026',
    meta_description: 'An essential review of Colombo headhunters, staffing consultants, and offshore engineering build-out partners.',
    status: 'Published',
    published_at: '2026-06-10T11:30:00Z'
  },
  {
    id: 'blog-4',
    title: 'EOR vs PEO vs Local Entity: The Global Expansion Battleground',
    slug: 'hris-vs-payroll-software',
    excerpt: 'De-mystifying the legal jargon. Understand the cost differences, legal liabilities, and operations when hiring globally.',
    content: `When scaling your team internationally, three primary options emerge:
1. Setup a custom foreign legal branch.
2. Register with a Professional Employer Organization (PEO).
3. Partner with an Employer of Record (EOR).

Our analysis breaks down the financial and compliance boundaries of each choice, enabling strategic decision making.`,
    featured_image: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=800&q=80',
    category: 'Global Payroll & HRIS Guides',
    author: 'Helena Troy',
    meta_title: 'EOR vs PEO vs Local Subsidiary | Expansion Guide',
    meta_description: 'Clear structural comparison of international employment structures to hire globally without tax compliance risks.',
    status: 'Published',
    published_at: '2026-06-18T10:00:00Z'
  },
  {
    id: 'blog-5',
    title: 'How to Compare Employer Branding Agencies objectively',
    slug: 'how-to-compare-employer-branding-agencies',
    excerpt: 'Look beyond fancy video portfolios. Measure actual metrics like applicant-to-hire ratios, career portal conversions, and cost-per-hire.',
    content: `Employer branding agencies are frequently booked based on creative aesthetics. While beautiful content is essential, long-term success must be evaluated against clear human capital metrics.

### Key Performance Indicators to Demand:
- **Organic Applicant Increase**: The rise in direct career page applicants.
- **Candidate Quality Index**: The percentage of submitted applications that progress past technical screens.
- **Careers Portal Bounce Rate**: Visitor retention on careers and team culture content assets.`,
    featured_image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
    category: 'Employer Branding',
    author: 'David Ogilvy Jr.',
    meta_title: 'Evaluating Talent Marketing & EVP Agencies | HR Index',
    meta_description: 'How to book an employer branding agency that delivers measurable recruiting improvements and candidate talent conversions.',
    status: 'Published',
    published_at: '2026-06-22T14:00:00Z'
  }
];

export const INITIAL_SUBSCRIBERS: Subscription[] = [
  {
    id: 'sub-1',
    company_id: 'co-1',
    plan_name: 'Premium',
    price: 20,
    status: 'Active',
    start_date: '2026-01-01',
    end_date: '2027-01-01'
  },
  {
    id: 'sub-2',
    company_id: 'co-3',
    plan_name: 'Premium',
    price: 20,
    status: 'Active',
    start_date: '2026-01-10',
    end_date: '2027-01-10'
  },
  {
    id: 'sub-3',
    company_id: 'co-4',
    plan_name: 'Starter',
    price: 10,
    status: 'Active',
    start_date: '2026-02-05',
    end_date: '2027-02-05'
  }
];

export const INITIAL_PAYMENTS: Payment[] = [
  {
    id: 'pay-1',
    company_id: 'co-1',
    amount: 20,
    currency: 'USD',
    status: 'Successful',
    provider: 'Stripe',
    created_at: '2026-06-01T09:00:00Z'
  },
  {
    id: 'pay-2',
    company_id: 'co-3',
    amount: 20,
    currency: 'USD',
    status: 'Successful',
    provider: 'PayPal',
    created_at: '2026-06-10T10:30:00Z'
  },
  {
    id: 'pay-3',
    company_id: 'co-4',
    amount: 10,
    currency: 'USD',
    status: 'Successful',
    provider: 'Stripe',
    created_at: '2026-06-05T12:00:00Z'
  }
];

export const INITIAL_CLAIMS: CompanyClaim[] = [
  {
    id: 'claim-1',
    company_id: 'co-2',
    requester_name: 'Anjali Gupta',
    requester_email: 'anjali@payrollio.example.com',
    requester_phone: '+91 98765 43210',
    message: 'Hello, I am the co-founder of PayRollio. I would like to claim our verified profile and manage our reviews, badges, and upgrade options.',
    business_domain: 'payrollio.example.com',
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
  },
  {
    id: 'sub-3',
    email: 'hiring-trends@intalent.asia',
    created_at: '2026-06-25T11:15:00Z',
    status: 'Active'
  }
];

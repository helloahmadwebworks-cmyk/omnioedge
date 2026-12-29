export type PageType = 
  | 'home' 
  | 'service' 
  | 'service-division'
  | 'service-directory'
  | 'industry' 
  | 'location' 
  | 'case-study' 
  | 'article' 
  | 'landing';

export interface SEOData {
  title: string;
  description: string;
  canonical?: string;
  ogType?: 'website' | 'article';
  ogImage?: string;
  noindex?: boolean;
}

export interface SectionBlock {
  component: string;
  id?: string;
  [key: string]: any;
}

export interface ServiceSummary {
  name: string;
  slug: string;
  shortDesc: string;
  isPopular?: boolean;
}

export interface ServiceDivisionData {
  number: string;
  slug: string;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  marketContext: string;
  services: ServiceSummary[];
  keyDeliverables: string[];
  technologies: string[];
  relatedIndustries: string[];
  faqs: Array<{ question: string; answer: string }>;
  ctaText?: string;
  seo: SEOData;
}

export interface ServiceData {
  slug: string;
  parentCategory: string; // e.g. 'web-design-development'
  title: string;
  category: string;
  eyebrow: string;
  summary: string;
  heroVariant?: 'split' | 'editorial' | 'minimal';
  valueProposition?: string;
  targetAudience?: string[];
  problemsSolved?: Array<{ problem: string; solution: string }>;
  deliverables?: string[];
  technologies?: string[];
  process?: Array<{ phase: string; title: string; desc: string; output: string }>;
  faqs?: Array<{ question: string; answer: string }>;
  relatedServices?: string[];
  relatedIndustries?: string[];
  ctaTitle?: string;
  ctaButtonText?: string;
  seo: SEOData;
}

export interface IndustryData {
  slug: string;
  name: string;
  eyebrow: string;
  heroTitle: string;
  summary: string;
  marketReality: string;
  challenges: Array<{ title: string; desc: string }>;
  strategicSolutions: Array<{ title: string; desc: string }>;
  applicableServices: string[];
  faqs?: Array<{ question: string; answer: string }>;
  seo: SEOData;
}

export interface LocationData {
  slug: string;
  city: string;
  country: string;
  region: string;
  eyebrow: string;
  heroTitle: string;
  summary: string;
  marketContext: string;
  keyPractices: string[];
  contactEmail: string;
  seo: SEOData;
}

export interface CaseStudyData {
  slug: string;
  client: string;
  industry: string;
  timeline: string;
  heroTitle: string;
  challenge: string;
  architecture: string;
  businessImpact: string;
  metrics?: Array<{ label: string; value: string }>;
  servicesUsed: string[];
  featuredImage: string;
  seo: SEOData;
}

export interface ArticleData {
  slug: string;
  title: string;
  essayNo: string;
  author: string;
  publishedAt: string;
  readingTime: string;
  category: string;
  excerpt: string;
  content: string;
  featuredImage?: string;
  relatedDivisionSlug?: string;
  relatedDivisionTitle?: string;
  sources?: Array<{ label: string; url?: string }>;
  seo: SEOData;
}

export interface GenericPageData {
  slug: string;
  title: string;
  eyebrow?: string;
  headline?: string;
  content?: string;
  sections?: SectionBlock[];
  seo: SEOData;
}

export type PageType = 
  | 'home' 
  | 'service' 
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

export interface ServiceData {
  slug: string;
  title: string;
  category: string;
  eyebrow: string;
  summary: string;
  heroVariant?: 'split' | 'editorial' | 'minimal';
  deliverables?: string[];
  vectors?: Array<{ title: string; desc: string; vector: string }>;
  features?: Array<{ title: string; desc: string; icon?: string }>;
  process?: Array<{ phase: string; title: string; desc: string; output: string }>;
  faqs?: Array<{ question: string; answer: string }>;
  relatedServices?: string[];
  relatedIndustries?: string[];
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
  seo: SEOData;
}

export interface GenericPageData {
  slug: string;
  title: string;
  type: PageType;
  hero: {
    eyebrow: string;
    headline: string;
    supportingText: string;
    image?: string;
  };
  sections: SectionBlock[];
  seo: SEOData;
}

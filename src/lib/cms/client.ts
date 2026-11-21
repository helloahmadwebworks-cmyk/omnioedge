import { servicesData, industriesData, locationsData, caseStudiesData, articlesData, genericPagesData } from './mock-data';
import type { ServiceData, IndustryData, LocationData, CaseStudyData, ArticleData, GenericPageData } from '../../types/content';

export interface CMSStory<T = any> {
  id: string;
  name: string;
  slug: string;
  full_slug: string;
  content: T;
  published_at?: string;
  created_at?: string;
}

export class CMSClient {
  private token: string | null;
  private isPreview: boolean;

  constructor() {
    this.token = typeof process !== 'undefined' ? process.env.STORYBLOK_TOKEN || null : null;
    this.isPreview = typeof process !== 'undefined' ? process.env.STORYBLOK_PREVIEW === 'true' : false;
  }

  // Retrieve all service records
  async getServices(): Promise<ServiceData[]> {
    return Object.values(servicesData);
  }

  async getServiceBySlug(slug: string): Promise<ServiceData | null> {
    return servicesData[slug] || null;
  }

  // Retrieve all industry records
  async getIndustries(): Promise<IndustryData[]> {
    return Object.values(industriesData);
  }

  async getIndustryBySlug(slug: string): Promise<IndustryData | null> {
    return industriesData[slug] || null;
  }

  // Retrieve all location records
  async getLocations(): Promise<LocationData[]> {
    return Object.values(locationsData);
  }

  async getLocationBySlug(slug: string): Promise<LocationData | null> {
    return locationsData[slug] || null;
  }

  // Retrieve all case study records
  async getCaseStudies(): Promise<CaseStudyData[]> {
    return Object.values(caseStudiesData);
  }

  async getCaseStudyBySlug(slug: string): Promise<CaseStudyData | null> {
    return caseStudiesData[slug] || null;
  }

  // Retrieve all article records
  async getArticles(): Promise<ArticleData[]> {
    return Object.values(articlesData);
  }

  async getArticleBySlug(slug: string): Promise<ArticleData | null> {
    return articlesData[slug] || null;
  }

  // Retrieve generic landing pages
  async getGenericPageBySlug(slug: string): Promise<GenericPageData | null> {
    return genericPagesData[slug] || null;
  }

  // Retrieve all routes for dynamic SSG generation
  async getAllDynamicRoutes(): Promise<Array<{ slug: string; type: string; data: any }>> {
    const routes: Array<{ slug: string; type: string; data: any }> = [];

    // Services -> /services/[slug]
    for (const service of Object.values(servicesData)) {
      routes.push({ slug: `services/${service.slug}`, type: 'service', data: service });
    }

    // Industries -> /industries/[slug]
    for (const industry of Object.values(industriesData)) {
      routes.push({ slug: `industries/${industry.slug}`, type: 'industry', data: industry });
    }

    // Locations -> /locations/[slug]
    for (const location of Object.values(locationsData)) {
      routes.push({ slug: `locations/${location.slug}`, type: 'location', data: location });
    }

    // Case Studies -> /case-studies/[slug]
    for (const cs of Object.values(caseStudiesData)) {
      routes.push({ slug: `case-studies/${cs.slug}`, type: 'case-study', data: cs });
    }

    // Perspectives/Articles -> /insights/[slug] (handled by dynamic route, /perspectives/[slug] handled by dedicated route)
    for (const article of Object.values(articlesData)) {
      routes.push({ slug: `insights/${article.slug}`, type: 'article', data: article });
    }

    // Generic Landing Pages -> /[slug]
    for (const page of Object.values(genericPagesData)) {
      routes.push({ slug: page.slug, type: page.type, data: page });
    }

    return routes;
  }
}

export const cmsClient = new CMSClient();

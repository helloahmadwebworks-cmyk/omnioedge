import { servicesData as legacyServicesData, industriesData, locationsData, caseStudiesData, articlesData, genericPagesData } from './mock-data';
import { serviceDivisionsData, detailedServicesData } from './services-registry';
import { flagshipProgrammes } from './programmes';
import type { ServiceData, ServiceDivisionData, IndustryData, LocationData, CaseStudyData, ArticleData, GenericPageData } from '../../types/content';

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

  // -------------------------------------------------------------------------
  // Service Divisions & Individual Services (Part 1, 2, 7)
  // -------------------------------------------------------------------------
  async getServiceDivisions(): Promise<ServiceDivisionData[]> {
    return Object.values(serviceDivisionsData);
  }

  async getDivisionBySlug(slug: string): Promise<ServiceDivisionData | null> {
    return serviceDivisionsData[slug] || null;
  }

  async getServices(): Promise<ServiceData[]> {
    return Object.values(detailedServicesData);
  }

  async getServicesByDivision(divisionSlug: string): Promise<ServiceData[]> {
    return Object.values(detailedServicesData).filter(s => s.parentCategory === divisionSlug);
  }

  async getServiceBySlug(slug: string, divisionSlug?: string): Promise<ServiceData | null> {
    if (detailedServicesData[slug]) {
      return detailedServicesData[slug];
    }
    // Check fallback
    if (legacyServicesData[slug]) {
      return legacyServicesData[slug];
    }
    return null;
  }

  // -------------------------------------------------------------------------
  // Industries, Locations, Case Studies, Perspectives
  // -------------------------------------------------------------------------
  async getIndustries(): Promise<IndustryData[]> {
    return Object.values(industriesData);
  }

  async getIndustryBySlug(slug: string): Promise<IndustryData | null> {
    return industriesData[slug] || null;
  }

  async getLocations(): Promise<LocationData[]> {
    return Object.values(locationsData);
  }

  async getLocationBySlug(slug: string): Promise<LocationData | null> {
    return locationsData[slug] || null;
  }

  async getCaseStudies(): Promise<CaseStudyData[]> {
    return Object.values(caseStudiesData);
  }

  async getCaseStudyBySlug(slug: string): Promise<CaseStudyData | null> {
    return caseStudiesData[slug] || null;
  }

  async getArticles(): Promise<ArticleData[]> {
    return Object.values(articlesData);
  }

  async getArticleBySlug(slug: string): Promise<ArticleData | null> {
    return articlesData[slug] || null;
  }

  async getGenericPageBySlug(slug: string): Promise<GenericPageData | null> {
    return genericPagesData[slug] || null;
  }

  // -------------------------------------------------------------------------
  // Dynamic Route Resolver for Astro getStaticPaths()
  // -------------------------------------------------------------------------
  async getAllDynamicRoutes(): Promise<Array<{ slug: string; type: string; data: any }>> {
    const routes: Array<{ slug: string; type: string; data: any }> = [];

    // 1. Service Directory Index -> /services
    routes.push({
      slug: 'services',
      type: 'service-directory',
      data: {
        title: 'Services & Practice Architecture | OMNIOEDGE',
        description: 'Explore the six core digital divisions of OMNIOEDGE — from UI/UX design and corporate web development to Shopify Plus, custom software, and technical SEO.',
        divisions: Object.values(serviceDivisionsData)
      }
    });

    // 2. Six Service Divisions Overviews -> /services/:division
    for (const division of Object.values(serviceDivisionsData)) {
      routes.push({
        slug: `services/${division.slug}`,
        type: 'service-division',
        data: division
      });
    }

    // 3. Child Service Pages -> /services/:division/:slug
    for (const service of Object.values(detailedServicesData)) {
      routes.push({
        slug: `services/${service.parentCategory}/${service.slug}`,
        type: 'service',
        data: service
      });

      // Backward compatible alias: /services/:slug
      routes.push({
        slug: `services/${service.slug}`,
        type: 'service',
        data: service
      });
    }

    // 3b. Four Flagship Cross-Discipline Programmes -> /programmes/:slug
    for (const prog of flagshipProgrammes) {
      routes.push({
        slug: `programmes/${prog.slug}`,
        type: 'programme',
        data: prog.serviceData
      });
    }

    // Also support any remaining legacy services from mock-data
    for (const legService of Object.values(legacyServicesData)) {
      const alreadyMapped = routes.some(r => r.slug === `services/${legService.slug}`);
      if (!alreadyMapped) {
        routes.push({
          slug: `services/${legService.slug}`,
          type: 'service',
          data: legService
        });
      }
    }

    // 4. Industries -> /industries/:slug (real-estate rendered via dedicated static src/pages/industries/real-estate.astro)
    for (const industry of Object.values(industriesData)) {
      if (industry.slug === 'real-estate') continue;
      routes.push({ slug: `industries/${industry.slug}`, type: 'industry', data: industry });
    }

    // 5. Locations -> /locations/:slug
    for (const location of Object.values(locationsData)) {
      routes.push({ slug: `locations/${location.slug}`, type: 'location', data: location });
    }

    // 6. Case Studies -> /case-studies/:slug
    for (const cs of Object.values(caseStudiesData)) {
      routes.push({ slug: `case-studies/${cs.slug}`, type: 'case-study', data: cs });
    }

    // 7. Perspectives -> /insights/:slug
    for (const article of Object.values(articlesData)) {
      routes.push({ slug: `insights/${article.slug}`, type: 'article', data: article });
    }

    // 8. Generic Landing Pages -> /:slug
    for (const page of Object.values(genericPagesData)) {
      routes.push({ slug: page.slug, type: page.type, data: page });
    }

    return routes;
  }
}

export const cmsClient = new CMSClient();

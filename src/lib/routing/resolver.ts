import { cmsClient } from '../cms/client';

export interface RouteResolution {
  type: 'service' | 'industry' | 'location' | 'case-study' | 'article' | 'landing' | 'not-found';
  data: any;
  canonicalUrl: string;
}

export async function resolveRoute(slug: string | undefined): Promise<RouteResolution> {
  const normalizedSlug = (slug || '').replace(/^\/|\/$/g, '');

  if (!normalizedSlug) {
    return {
      type: 'landing',
      data: null,
      canonicalUrl: 'https://omnioedge.com/'
    };
  }

  // 1. Check services (/services/[slug])
  if (normalizedSlug.startsWith('services/')) {
    const subSlug = normalizedSlug.replace('services/', '');
    const service = await cmsClient.getServiceBySlug(subSlug);
    if (service) {
      return {
        type: 'service',
        data: service,
        canonicalUrl: `https://omnioedge.com/services/${subSlug}/`
      };
    }
  }

  // 2. Check industries (/industries/[slug])
  if (normalizedSlug.startsWith('industries/')) {
    const subSlug = normalizedSlug.replace('industries/', '');
    const industry = await cmsClient.getIndustryBySlug(subSlug);
    if (industry) {
      return {
        type: 'industry',
        data: industry,
        canonicalUrl: `https://omnioedge.com/industries/${subSlug}/`
      };
    }
  }

  // 3. Check locations (/locations/[slug])
  if (normalizedSlug.startsWith('locations/')) {
    const subSlug = normalizedSlug.replace('locations/', '');
    const location = await cmsClient.getLocationBySlug(subSlug);
    if (location) {
      return {
        type: 'location',
        data: location,
        canonicalUrl: `https://omnioedge.com/locations/${subSlug}/`
      };
    }
  }

  // 4. Check case studies (/case-studies/[slug])
  if (normalizedSlug.startsWith('case-studies/')) {
    const subSlug = normalizedSlug.replace('case-studies/', '');
    const caseStudy = await cmsClient.getCaseStudyBySlug(subSlug);
    if (caseStudy) {
      return {
        type: 'case-study',
        data: caseStudy,
        canonicalUrl: `https://omnioedge.com/case-studies/${subSlug}/`
      };
    }
  }

  // 5. Check perspectives or insights (/perspectives/[slug] or /insights/[slug])
  if (normalizedSlug.startsWith('perspectives/') || normalizedSlug.startsWith('insights/')) {
    const subSlug = normalizedSlug.replace(/^(perspectives|insights)\//, '');
    const article = await cmsClient.getArticleBySlug(subSlug);
    if (article) {
      return {
        type: 'article',
        data: article,
        canonicalUrl: `https://omnioedge.com/perspectives/${subSlug}/`
      };
    }
  }

  // 6. Check generic landing pages
  const genericPage = await cmsClient.getGenericPageBySlug(normalizedSlug);
  if (genericPage) {
    return {
      type: 'landing',
      data: genericPage,
      canonicalUrl: `https://omnioedge.com/${normalizedSlug}/`
    };
  }

  return {
    type: 'not-found',
    data: null,
    canonicalUrl: `https://omnioedge.com/${normalizedSlug}/`
  };
}

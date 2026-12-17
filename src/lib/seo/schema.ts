import { siteConfig } from '../site-config';

function getIds() {
  const base = siteConfig.siteUrl.replace(/\/$/, '');
  return {
    base,
    organization: `${base}/#organization`,
    localBusiness: `${base}/#localbusiness`,
    website: `${base}/#website`,
    founder: `${base}/#founder`,
    howToMethod: `${base}/#howto-method`,
  };
}

export function buildOrganizationSchema() {
  const ids = getIds();
  return {
    '@type': 'Organization',
    '@id': ids.organization,
    name: siteConfig.legalName,
    alternateName: siteConfig.brandName,
    url: `${ids.base}/`,
    logo: {
      '@type': 'ImageObject',
      url: `${ids.base}/images/editorial-fallback.jpg`,
    },
    description:
      'Whole-business growth partner in Dubai and the UAE uniting custom websites, e-commerce, Managed Cloud & WordPress hosting, SEO/GEO/AEO/SXO/AIO, creative content, graphic design, and software automation with AI chatbots.',
    foundingDate: '2018',
    founder: { '@id': ids.founder },
    knowsAbout: [
      'Website Design & Development',
      'E-Commerce & Marketplace Growth',
      'Managed Cloud Hosting',
      'Managed WordPress Hosting',
      'Search Engine Optimization (SEO)',
      'Generative Engine Optimization (GEO)',
      'Answer Engine Optimization (AEO)',
      'Search Experience Optimization (SXO)',
      'AI Optimization (AIO)',
      'Creative Content Creation',
      'Social Media Strategy',
      'Graphic Designing',
      'Software Development & Automation',
      'AI Chatbots & Voice Qualification Agents',
      'CRM & ERP Workflow Automation',
    ],
    address: [
      {
        '@type': 'PostalAddress',
        streetAddress: 'B.C. 1309709',
        addressLocality: 'Ajman',
        addressRegion: 'Ajman',
        addressCountry: 'AE',
      },
      {
        '@type': 'PostalAddress',
        streetAddress: 'D-76, Sector 63',
        addressLocality: 'Noida',
        addressRegion: 'UP',
        postalCode: '201301',
        addressCountry: 'IN',
      },
    ],
    areaServed: [...siteConfig.areaServed],
    contactPoint: {
      '@type': 'ContactPoint',
      email: siteConfig.email,
      telephone: `+${siteConfig.whatsappNumber}`,
      contactType: 'Executive Advisory',
      areaServed: 'AE',
      availableLanguage: ['English', 'Arabic'],
    },
  };
}

export function buildFounderSchema() {
  const ids = getIds();
  return {
    '@type': 'Person',
    '@id': ids.founder,
    name: siteConfig.founder,
    jobTitle: 'Founder & Lead Commercial Operator',
    description:
      'Commercial operator with 16+ years leading retail, ecommerce, distribution, and digital technology growth across Dubai and the UAE.',
    worksFor: { '@id': ids.organization },
    url: `${ids.base}/about/`,
  };
}

export function buildProfessionalServiceSchema() {
  const ids = getIds();
  return {
    '@type': 'ProfessionalService',
    '@id': ids.localBusiness,
    name: siteConfig.legalName,
    url: `${ids.base}/`,
    image: `${ids.base}/images/editorial-fallback.jpg`,
    description:
      'Whole-business growth partner in Dubai and the UAE uniting custom web engineering, e-commerce & marketplaces, cloud-only & Managed WordPress hosting, SEO/GEO/AEO/SXO/AIO, creative content, graphic design, and software automation.',
    founder: { '@id': ids.founder },
    parentOrganization: { '@id': ids.organization },
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'B.C. 1309709',
      addressLocality: 'Ajman',
      addressRegion: 'Ajman',
      addressCountry: 'AE',
    },
    areaServed: [...siteConfig.areaServed],
    email: siteConfig.email,
    telephone: `+${siteConfig.whatsappNumber}`,
  };
}

export function buildWebSiteSchema() {
  const ids = getIds();
  return {
    '@type': 'WebSite',
    '@id': ids.website,
    name: siteConfig.brandName,
    url: `${ids.base}/`,
    publisher: { '@id': ids.organization },
    inLanguage: 'en-AE',
  };
}

export function buildServiceSchema(service: {
  title: string;
  summary?: string;
  description?: string;
  slug: string;
  url?: string;
  priceRange?: string;
}) {
  const ids = getIds();
  const resolvedUrl = service.url || `${ids.base}/services/${service.slug}/`;
  return {
    '@type': 'Service',
    '@id': `${resolvedUrl}#service`,
    name: service.title,
    description: service.summary || service.description || '',
    provider: { '@id': ids.localBusiness },
    areaServed: [...siteConfig.areaServed],
    url: resolvedUrl,
    offers: {
      '@type': 'Offer',
      availability: 'https://schema.org/InStock',
      url: `${resolvedUrl}#contact`,
      description: 'Fixed-scope Omni Plan agreed in writing after an initial Edge Audit.',
    },
  };
}

export function buildBreadcrumbsSchema(items: Array<{ name: string; url: string }>) {
  const ids = getIds();
  return {
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: `${ids.base}/`,
      },
      ...items.map((item, index) => ({
        '@type': 'ListItem',
        position: index + 2,
        name: item.name,
        item: item.url.startsWith('http') ? item.url : `${ids.base}${item.url}`,
      })),
    ],
  };
}

export function buildArticleSchema(article: {
  title: string;
  excerpt: string;
  author: string;
  publishedAt: string;
  modifiedAt?: string;
  slug: string;
}) {
  const ids = getIds();
  const articleUrl = `${ids.base}/perspectives/${article.slug}/`;
  return {
    '@type': ['Article', 'TechArticle'],
    '@id': `${articleUrl}#article`,
    headline: article.title,
    description: article.excerpt,
    author: { '@id': ids.founder },
    publisher: { '@id': ids.organization },
    datePublished: article.publishedAt,
    dateModified: article.modifiedAt || article.publishedAt,
    mainEntityOfPage: articleUrl,
    url: articleUrl,
    inLanguage: 'en-AE',
  };
}

export function buildFAQSchema(faqs: Array<{ question: string; answer: string }>) {
  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function buildHowToMethodSchema() {
  const ids = getIds();
  return {
    '@type': 'HowTo',
    '@id': ids.howToMethod,
    name: 'OmnioEdge 4-Step UAE Growth Architecture Method',
    description:
      'From whole-business Edge Audit to fixed-scope Omni Plan, integrated build, and plain-English revenue Trace Reporting.',
    totalTime: 'P14D',
    step: [
      {
        '@type': 'HowToStep',
        position: 1,
        name: '01 Edge Audit',
        text: 'Founder Seemant reviews unit margins, website UX, search visibility, and sales funnel before recommending build spend—delivered in 14 days.',
        url: `${ids.base}/#method`,
      },
      {
        '@type': 'HowToStep',
        position: 2,
        name: '02 Omni Plan',
        text: 'Every deliverable and milestone timeline is agreed upfront in writing with complete client ownership of domains, repos, and accounts.',
        url: `${ids.base}/#method`,
      },
      {
        '@type': 'HowToStep',
        position: 3,
        name: '03 Build & Launch',
        text: 'Senior execution uniting web engineering, bilingual SEO/GEO, and in-house AI automations alongside disclosed partners Algoscale and Insighto.ai.',
        url: `${ids.base}/#method`,
      },
      {
        '@type': 'HowToStep',
        position: 4,
        name: '04 Trace Report',
        text: 'Monthly reporting tracing every dirham from first Google click or AI inquiry through CRM stages directly to closed company revenue.',
        url: `${ids.base}/#method`,
      },
    ],
  };
}

export function buildKnowledgeGraphSchema(extraSchemas: Array<Record<string, any>> = []) {
  const sanitizedExtras = extraSchemas.map((node) => {
    if (!node || typeof node !== 'object') return node;
    const { ['@context']: _ctx, ...rest } = node;
    return rest;
  });

  return {
    '@context': 'https://schema.org',
    '@graph': [
      buildOrganizationSchema(),
      buildFounderSchema(),
      buildProfessionalServiceSchema(),
      buildWebSiteSchema(),
      ...sanitizedExtras,
    ],
  };
}

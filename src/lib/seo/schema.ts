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
      url: `${ids.base}/images/omnioedge-og.png`,
    },
    description:
      'Whole-business growth partner in Dubai and the UAE uniting custom websites, e-commerce, Managed Cloud & WordPress hosting, Google and AI search, creative content, graphic design, and software automation with AI chatbots.',
    foundingDate: '2018',
    founder: { '@id': ids.founder },
    sameAs: [
      siteConfig.founderLinkedIn,
      ...(siteConfig.companyLinkedIn ? [siteConfig.companyLinkedIn] : []),
      ...(siteConfig.googleBusinessProfile ? [siteConfig.googleBusinessProfile] : []),
    ],
    knowsAbout: [
      'Website Design & Development',
      'E-Commerce & Marketplace Growth',
      'Managed Cloud Hosting',
      'Managed WordPress Hosting',
      'Google and AI Search Optimisation (SEO, AEO, GEO)',
      'Creative Content Creation',
      'Social Media Strategy',
      'Graphic Designing',
      'Software Development & Automation',
      'WhatsApp & Web AI Chatbots',
      'CRM & ERP Workflow Automation',
    ],
    address: [
      {
        '@type': 'PostalAddress',
        streetAddress: 'M18, Wasl Topaz, Karama',
        addressLocality: 'Dubai',
        addressRegion: 'Dubai',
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
    name: siteConfig.founderFullName,
    jobTitle: 'Founder & Principal',
    description:
      'Commercial operator leading retail, ecommerce, distribution, and digital technology growth across Dubai and the UAE.',
    sameAs: [siteConfig.founderLinkedIn],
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
    image: `${ids.base}/images/omnioedge-og.png`,
    description:
      'Whole-business growth partner in Dubai and the UAE uniting custom web engineering, e-commerce & marketplaces, cloud-only & Managed WordPress hosting, Google and AI search, creative content, graphic design, and software automation.',
    founder: { '@id': ids.founder },
    parentOrganization: { '@id': ids.organization },
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'M18, Wasl Topaz, Karama',
      addressLocality: 'Dubai',
      addressRegion: 'Dubai',
      addressCountry: 'AE',
    },
    areaServed: [...siteConfig.areaServed],
    email: siteConfig.email,
    telephone: `+${siteConfig.whatsappNumber}`,
    ...(siteConfig.googleBusinessProfile ? { hasMap: siteConfig.googleBusinessProfile } : {}),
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
      description: 'Fixed-scope written plan agreed after an initial Edge Audit.',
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
  sources?: Array<{ label: string; url?: string }>;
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
    ...(article.sources && article.sources.length > 0
      ? { citation: article.sources.map((s) => (s.url ? `${s.label} (${s.url})` : s.label)) }
      : {}),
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
      'From whole-business Edge Audit to fixed written scope, integrated build, and plain-English monthly performance reporting.',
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
        name: '02 Written Scope Plan',
        text: 'Every deliverable and milestone timeline is agreed upfront in writing with complete client ownership of domains, repos, and accounts.',
        url: `${ids.base}/#method`,
      },
      {
        '@type': 'HowToStep',
        position: 3,
        name: '03 Build & Launch',
        text: 'Senior execution uniting web engineering, bilingual SEO/GEO, WhatsApp automation, and custom workflows under single-point accountability.',
        url: `${ids.base}/#method`,
      },
      {
        '@type': 'HowToStep',
        position: 4,
        name: '04 Monthly Performance Report',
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

import { siteConfig } from '../site-config';

export function buildOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: siteConfig.legalName,
    url: siteConfig.siteUrl,
    logo: `${siteConfig.siteUrl}/favicon/icon-512.png`,
    description: 'Whole-business growth partner in Dubai and the UAE unifying brand strategy, modern web engineering, search, and applied AI under one accountable partner.',
    foundingDate: '2018',
    founder: {
      '@type': 'Person',
      name: siteConfig.founder,
      jobTitle: 'Founder & Lead Commercial Operator'
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Dubai',
      addressRegion: 'Dubai',
      addressCountry: 'AE'
    },
    areaServed: [...siteConfig.areaServed],
    contactPoint: {
      '@type': 'ContactPoint',
      email: siteConfig.email,
      telephone: `+${siteConfig.whatsappNumber}`,
      contactType: 'Executive Advisory'
    }
  };
}

export function buildProfessionalServiceSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: siteConfig.legalName,
    url: siteConfig.siteUrl,
    logo: `${siteConfig.siteUrl}/favicon/icon-512.png`,
    description: 'Whole-business growth partner in Dubai and the UAE uniting commercial strategy, corporate web design, ecommerce, technical SEO, and applied AI.',
    founder: {
      '@type': 'Person',
      name: siteConfig.founder,
      jobTitle: 'Founder & Lead Commercial Operator'
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Dubai',
      addressRegion: 'Dubai',
      addressCountry: 'AE'
    },
    areaServed: [...siteConfig.areaServed],
    email: siteConfig.email,
    telephone: `+${siteConfig.whatsappNumber}`,
    priceRange: '$$$$'
  };
}

export function buildWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: siteConfig.brandName,
    url: siteConfig.siteUrl,
    potentialAction: {
      '@type': 'SearchAction',
      target: `${siteConfig.siteUrl}/search?q={search_term_string}`,
      'query-input': 'required name=search_term_string'
    }
  };
}

export function buildServiceSchema(service: { title: string; summary?: string; description?: string; slug: string; url?: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    description: service.summary || service.description || '',
    provider: {
      '@type': 'ProfessionalService',
      name: siteConfig.legalName,
      url: siteConfig.siteUrl
    },
    areaServed: [...siteConfig.areaServed],
    url: service.url || `${siteConfig.siteUrl}/services/${service.slug}/`
  };
}

export function buildBreadcrumbsSchema(items: Array<{ name: string; url: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: `${siteConfig.siteUrl}/`
      },
      ...items.map((item, index) => ({
        '@type': 'ListItem',
        position: index + 2,
        name: item.name,
        item: item.url.startsWith('http') ? item.url : `${siteConfig.siteUrl}${item.url}`
      }))
    ]
  };
}

export function buildArticleSchema(article: { title: string; excerpt: string; author: string; publishedAt: string; slug: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.excerpt,
    author: {
      '@type': 'Person',
      name: article.author || siteConfig.founder
    },
    publisher: {
      '@type': 'Organization',
      name: siteConfig.legalName,
      url: siteConfig.siteUrl
    },
    datePublished: article.publishedAt,
    url: `${siteConfig.siteUrl}/perspectives/${article.slug}/`
  };
}

export function buildFAQSchema(faqs: Array<{ question: string; answer: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(faq => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer
      }
    }))
  };
}

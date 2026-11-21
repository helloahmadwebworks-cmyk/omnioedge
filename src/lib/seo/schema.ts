export function buildOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'OMNIOEDGE',
    url: 'https://omnioedge.com',
    logo: 'https://omnioedge.com/favicon/icon-512.png',
    description: 'International creative technology, digital architecture, and strategic growth studio.',
    foundingDate: '2018',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Zurich',
      addressCountry: 'CH'
    },
    contactPoint: {
      '@type': 'ContactPoint',
      email: 'partner@omnioedge.com',
      contactType: 'Executive Advisory'
    }
  };
}

export function buildWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'OMNIOEDGE',
    url: 'https://omnioedge.com',
    potentialAction: {
      '@type': 'SearchAction',
      target: 'https://omnioedge.com/search?q={search_term_string}',
      'query-input': 'required name=search_term_string'
    }
  };
}

export function buildServiceSchema(service: { title: string; summary: string; slug: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    description: service.summary,
    provider: {
      '@type': 'Organization',
      name: 'OMNIOEDGE',
      url: 'https://omnioedge.com'
    },
    url: `https://omnioedge.com/services/${service.slug}/`
  };
}

export function buildBreadcrumbsSchema(items: Array<{ name: string; url: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url
    }))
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
      name: article.author
    },
    publisher: {
      '@type': 'Organization',
      name: 'OMNIOEDGE',
      url: 'https://omnioedge.com'
    },
    datePublished: article.publishedAt,
    url: `https://omnioedge.com/perspectives/${article.slug}/`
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

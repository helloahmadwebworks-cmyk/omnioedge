import type { APIRoute } from 'astro';
import { getFourPillars } from '../lib/cms/four-pillars';
import { serviceDivisionsData, detailedServicesData } from '../lib/cms/services-registry';
import {
  industriesData,
  locationsData,
  articlesData,
  genericPagesData,
} from '../lib/cms/mock-data';
import { CORE_SERVICE_CANONICAL_PATHS } from '../lib/seo/service-canonicals';
import { portfolioProjects } from '../data/portfolio';
import { contentCreationReels } from '../data/clientVideos';
import caseStudiesRaw from '../data/caseStudies.json';

export const prerender = true;

export type SearchCategory = 'Pages' | 'Services' | 'Case Studies' | 'Portfolio' | 'Insights';

export interface SearchEntry {
  t: string; // Title
  c: SearchCategory; // Category group
  u: string; // Relative URL
  s: string; // Short subtitle / context
  k?: string; // Extra search keywords
}

function scrubPhaseOne(text: string): string {
  return text
    .replace(/\bPower\s*BI\b/gi, 'analytics')
    .replace(/\bLooker\s*Studio\b/gi, 'reporting')
    .replace(/\bAlgoscale\b/gi, '')
    .replace(/\bETL\s*pipelines?\b/gi, 'data workflows')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

export const GET: APIRoute = async () => {
  const entries: SearchEntry[] = [];
  const seenUrls = new Set<string>();

  const push = (entry: SearchEntry) => {
    const key = `${entry.c}::${entry.u}::${entry.t.toLowerCase()}`;
    if (seenUrls.has(key)) return;
    seenUrls.add(key);
    entries.push({
      t: scrubPhaseOne(entry.t),
      c: entry.c,
      u: entry.u,
      s: scrubPhaseOne(entry.s),
      ...(entry.k ? { k: scrubPhaseOne(entry.k) } : {}),
    });
  };

  // 1. Core & Sector Pages
  const staticPages: SearchEntry[] = [
    { t: 'Home', c: 'Pages', u: '/', s: 'Websites, SEO & digital marketing for UAE businesses', k: 'omnioedge dubai uae home audit' },
    { t: 'Leadership & Team', c: 'Pages', u: '/team/', s: 'Seemant Prakash, Zeeshan Anjum & core specialists', k: 'team leadership founder seemant zeeshan mohd upendra satwik tasneem farhan' },
    { t: 'About OmnioEdge', c: 'Pages', u: '/about/', s: 'Whole-business growth partner in Dubai & Ajman', k: 'about company licence uae ajman dubai' },
    { t: 'How We Work', c: 'Pages', u: '/how-we-work/', s: '4-step method, written scope & weekly reporting', k: 'process method timeline how we work audit' },
    { t: 'Our Ideology', c: 'Pages', u: '/ideology/', s: 'Why OmnioEdge exists & how we diagnose before spending', k: 'ideology philosophy values' },
    { t: 'Technology & Platform Stack', c: 'Pages', u: '/ecosystem/', s: 'Cloud, commerce, ERP, AI & search platforms we build on', k: 'ecosystem stack tools shopify odoo cloudflare' },
    { t: 'Partnerships & Referrals', c: 'Pages', u: '/partnerships/', s: 'Collaborate across UAE, GCC & international markets', k: 'partnerships referrals agency' },
    { t: 'Contact & Free Website Audit', c: 'Pages', u: '/#contact', s: 'Request a free written review within 48 hours', k: 'contact audit quote whatsapp book call email' },
    { t: 'Subscribe to Insights', c: 'Pages', u: '/subscribe/', s: 'Commercial teardowns & UAE market notes by email', k: 'subscribe newsletter email' },
    { t: 'Privacy Policy', c: 'Pages', u: '/privacy-policy/', s: 'Data handling & privacy practices', k: 'privacy policy legal gdpr pdpl' },
    { t: 'Real Estate Marketing Practice', c: 'Pages', u: '/industries/real-estate/', s: 'Brokerage brand, portals, search, AI chatbots & CRM', k: 'real estate property dubai brokerage off-plan' },
    { t: 'Consultants & Advisory Firms', c: 'Pages', u: '/industries/consultants-advisory/', s: 'Partner authority, brochures, websites & B2B pipeline', k: 'consultants advisory b2b firms linkedin mandate' },
    { t: 'E-Commerce & Marketplaces Hub', c: 'Pages', u: '/ecommerce/', s: 'D2C storefronts, Amazon, Noon, Q-commerce & cross-border', k: 'ecommerce marketplaces retail dubai shopify' },
    { t: 'Store Development', c: 'Pages', u: '/ecommerce/store-development/', s: 'Shopify Plus, WooCommerce & headless UAE checkout', k: 'store development tabby tamara checkout' },
    { t: 'Marketplaces & Q-Commerce', c: 'Pages', u: '/ecommerce/marketplace-qcommerce/', s: 'Amazon.ae, Noon, Talabat, Carrefour & quick commerce', k: 'amazon noon talabat careem marketplace qcommerce' },
    { t: 'E-Commerce Account Operations', c: 'Pages', u: '/ecommerce/account-management/', s: 'Daily catalogue, inventory & marketplace account care', k: 'account management operations daily ops' },
    { t: 'Catalogue & Product Content', c: 'Pages', u: '/ecommerce/catalogue-content/', s: 'A+ content, studio visuals, 3D & SEO product copy', k: 'catalogue content visuals photography a+' },
    { t: 'E-Commerce Growth & Analytics', c: 'Pages', u: '/ecommerce/growth-analytics/', s: 'Search, paid ads, CRO & margin tracking', k: 'ecommerce growth analytics cro ads' },
    { t: 'Cross-Border Expansion', c: 'Pages', u: '/ecommerce/cross-border/', s: 'Launch retail brands across GCC & international markets', k: 'cross border international expansion gcc' },
  ];
  staticPages.forEach(push);

  for (const page of Object.values(genericPagesData)) {
    if (page.slug === 'about' || page.slug === 'how-we-work') continue;
    push({
      t: page.title.split('|')[0].trim(),
      c: 'Pages',
      u: `/${page.slug}/`,
      s: page.seo?.description?.slice(0, 88) || 'OmnioEdge page',
      k: page.slug.replace(/-/g, ' '),
    });
  }

  for (const ind of Object.values(industriesData)) {
    if (ind.slug === 'real-estate') continue;
    push({
      t: `${ind.name} Sector`,
      c: 'Pages',
      u: `/industries/${ind.slug}/`,
      s: ind.summary.slice(0, 88),
      k: `${ind.name} industry sector ${ind.slug.replace(/-/g, ' ')}`,
    });
  }

  for (const loc of Object.values(locationsData)) {
    push({
      t: `${loc.city}, ${loc.country}`,
      c: 'Pages',
      u: `/locations/${loc.slug}/`,
      s: `Growth, web & search partner serving ${loc.city}`,
      k: `${loc.city} ${loc.country} location region`,
    });
  }

  // 2. Services (Directory + Core Divisions + Canonical Detailed Services)
  push({
    t: 'All Services & Capabilities',
    c: 'Services',
    u: '/services/',
    s: 'Web, e-commerce, cloud hosting, SEO, content & automation',
    k: 'services directory capabilities all',
  });

  for (const pillar of getFourPillars()) {
    push({
      t: pillar.title,
      c: 'Services',
      u: pillar.overviewHref,
      s: pillar.shortTitle,
      k: `${pillar.lead} ${pillar.slug.replace(/-/g, ' ')}`,
    });
    for (const srv of pillar.services) {
      push({
        t: srv.name,
        c: 'Services',
        u: srv.href,
        s: srv.shortDesc.slice(0, 88),
        k: `${pillar.title} ${srv.slug.replace(/-/g, ' ')}`,
      });
    }
  }

  for (const div of Object.values(serviceDivisionsData)) {
    push({
      t: div.title,
      c: 'Services',
      u: `/services/${div.slug}/`,
      s: div.tagline,
      k: `${div.shortTitle} ${div.slug.replace(/-/g, ' ')}`,
    });
  }

  for (const srv of Object.values(detailedServicesData)) {
    const pathKey = `services/${srv.parentCategory}/${srv.slug}`;
    if (!CORE_SERVICE_CANONICAL_PATHS.has(pathKey) && srv.slug !== 'seo-services-dubai') continue;
    const url = srv.slug === 'seo-services-dubai' ? '/services/seo-services-dubai/' : `/${pathKey}/`;
    push({
      t: srv.title,
      c: 'Services',
      u: url,
      s: srv.summary.slice(0, 88),
      k: `${srv.category || ''} ${srv.slug.replace(/-/g, ' ')}`,
    });
  }

  // 3. Case Studies (Archive + All 21 Entries)
  push({
    t: 'All Case Studies (21)',
    c: 'Case Studies',
    u: '/case-studies/',
    s: 'Verified GA4, Search Console & commercial growth outcomes',
    k: 'case studies proof results seo growth',
  });

  for (const cs of caseStudiesRaw as Array<{
    id: string;
    client: string;
    industry: string;
    location: string;
    headlineMetric: string;
    summary: string;
    tags?: string[];
  }>) {
    push({
      t: cs.client,
      c: 'Case Studies',
      u: `/case-studies/?study=${encodeURIComponent(cs.id)}`,
      s: `${cs.headlineMetric} · ${cs.industry}`,
      k: `${cs.location} ${cs.summary} ${(cs.tags || []).join(' ')}`,
    });
  }

  // 4. Portfolio (Archive + 39 Live Websites + 5 Content Creation Videos)
  push({
    t: 'Client Portfolio (39 Live Sites)',
    c: 'Portfolio',
    u: '/portfolio/',
    s: 'Web builds, SEO case studies & video content creation',
    k: 'portfolio websites work archive live builds',
  });

  for (const proj of portfolioProjects) {
    push({
      t: proj.name,
      c: 'Portfolio',
      u: `/portfolio/?q=${encodeURIComponent(proj.name)}#web-portfolio`,
      s: `${proj.category} · ${proj.deliverable}`,
      k: `${proj.domain} ${proj.category} web portfolio`,
    });
  }

  for (const reel of contentCreationReels) {
    push({
      t: reel.title,
      c: 'Portfolio',
      u: '/portfolio/#content-creation',
      s: `Content Creation Video · ${reel.client}`,
      k: `video short reel youtube ${reel.client}`,
    });
  }

  // 5. Insights & Perspectives
  const insightHubs: SearchEntry[] = [
    { t: 'Insights & Guides', c: 'Insights', u: '/insights/', s: 'All commercial teardowns, articles, blogs & guides', k: 'insights blog articles guides news' },
    { t: 'Announcements', c: 'Insights', u: '/insights/?category=announcements', s: 'OmnioEdge updates & practice announcements', k: 'announcements news' },
    { t: 'Articles', c: 'Insights', u: '/insights/?category=articles', s: 'Long-form UAE growth & engineering essays', k: 'articles essays' },
    { t: 'Blogs', c: 'Insights', u: '/insights/?category=blogs', s: 'Practical search, web & marketing notes', k: 'blogs notes' },
    { t: 'Daily News', c: 'Insights', u: '/insights/?category=daily-news', s: 'Daily regional digital & search updates', k: 'daily news updates' },
    { t: 'Guides', c: 'Insights', u: '/insights/?category=guides', s: 'Step-by-step playbooks for UAE founders', k: 'guides playbook' },
  ];
  insightHubs.forEach(push);

  for (const art of Object.values(articlesData)) {
    push({
      t: art.title,
      c: 'Insights',
      u: `/perspectives/${art.slug}/`,
      s: art.excerpt.slice(0, 88),
      k: `${art.category || ''} ${art.slug.replace(/-/g, ' ')}`,
    });
  }

  return new Response(JSON.stringify(entries), {
    status: 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};

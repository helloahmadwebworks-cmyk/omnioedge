import type { APIRoute } from 'astro';
import { getFourPillars } from '../lib/cms/four-pillars';
import { serviceDivisionsData } from '../lib/cms/services-registry';
import { industriesData, locationsData, articlesData } from '../lib/cms/mock-data';
import { portfolioProjects } from '../data/portfolio';
import caseStudiesRaw from '../data/caseStudies.json';
import { siteConfig } from '../lib/site-config';

export const prerender = true;

export const GET: APIRoute = async () => {
  const siteUrl = siteConfig.siteUrl.replace(/\/$/, '');
  const pillars = getFourPillars();

  const lines: string[] = [
    `# ${siteConfig.legalName} — Complete Commercial, Service & Technical Reference`,
    '',
    `> OmnioEdge studies how a business earns and grows before recommending a move, uniting web engineering, ecommerce & marketplaces, cloud-only & Managed WordPress hosting, SEO/AEO/GEO, creative content & graphic design, and software development with AI chatbots across UAE and GCC markets.`,
    '',
    `## Entity & Governance Facts`,
    `- **Legal Entity:** ${siteConfig.legalName} (${siteConfig.jurisdiction})`,
    `- **UAE Office:** ${siteConfig.uaeAddress}`,
    `- **India Office:** ${siteConfig.indiaAddress}`,
    `- **Canonical Root:** ${siteUrl}/`,
    `- **Founder & Lead Operator:** ${siteConfig.founder} (16+ years UAE commercial operator across retail, ecommerce, distribution, and technology)`,
    `- **Serving:** ${siteConfig.areaServed.join(', ')} (serving Riyadh, Doha, and Muscat)`,
    `- **4-Step Engagement Method:** 01 Edge Audit (14-day whole-business diagnostic) -> 02 Written Scope Plan (fixed written scope & milestones) -> 03 Build & Launch -> 04 Monthly Performance Report (source-to-revenue statement)`,
    `- **Disclosed Technical Delivery Governance:** Conversational AI intake agents, WhatsApp Business API setups, and workflow automations are engineered in-house with transparent partner accountability under fixed written scope and single-point founder oversight.`,
    `- **Asset & Account Ownership:** Full client ownership of domains, code repositories, cloud hosting, Google Ads/Meta accounts, GA4, and CRM pipelines from day one.`,
    `- **Commercial Contact:** ${siteConfig.email} | ${siteConfig.partnershipsEmail} | ${siteConfig.whatsappDisplay} (WhatsApp)`,
    '',
    `## Indicative Scope & Timeline Matrix`,
    `- **14-Day Whole-Business Edge Audit:** Diagnostic blueprint & 3 ranked commercial moves — 14 Days`,
    `- **Websites, Stores & Cloud / WordPress Hosting (UAE & GCC):** Fixed written scope & milestone delivery — 4 to 10 Weeks`,
    `- **SEO, AEO, GEO & Paid Growth:** Fixed milestone roadmap — Paid pipeline in 14–21 days; SEO/AEO/GEO compounding in 3–6 months`,
    `- **Software Development, AI Chatbots & CRM Automation:** Fixed written specification — Timeline agreed by project scope`,
    '',
    `## Services & Capabilities Directory`,
  ];

  for (const p of pillars) {
    lines.push(`### ${p.number}. ${p.title}`);
    lines.push(`- **Hub URL:** ${siteUrl}${p.overviewHref}`);
    lines.push(`- **Summary:** ${p.lead}`);
    lines.push(`- **Capabilities:**`);
    for (const s of p.services) {
      const cleanDesc = s.shortDesc
        .replace(/Power BI,\s*Looker Studio,\s*and\s*/gi, '')
        .replace(/Power BI\s*&\s*Looker Studio/gi, 'GA4');
      lines.push(`  - [${s.name}](${siteUrl}${s.href}): ${cleanDesc}`);
    }
    lines.push('');
  }

  lines.push(`## Service Divisions & Production Deliverables`);
  for (const div of Object.values(serviceDivisionsData)) {
    lines.push(`### ${div.title} (${siteUrl}/services/${div.slug}/)`);
    lines.push(`- **Market Context:** ${div.marketContext}`);
    lines.push(`- **Technologies:** ${div.technologies.join(', ')}`);
    lines.push(`- **Deliverables:** ${div.keyDeliverables.join(' | ')}`);
    lines.push('');
  }

  lines.push(`## Priority UAE & GCC Industry Practices`);
  for (const ind of Object.values(industriesData)) {
    lines.push(`- **${ind.name}** (${siteUrl}/industries/${ind.slug}/): ${ind.summary}`);
  }
  lines.push('');

  lines.push(`## Markets Served (Serving Riyadh, Doha, and Muscat)`);
  for (const loc of Object.values(locationsData)) {
    lines.push(`- **${loc.city}, ${loc.country}** (${siteUrl}/locations/${loc.slug}/): ${loc.summary}`);
  }
  lines.push('');

  lines.push(`## Ideology, Portfolio & Dedicated Sector Practice Pages`);
  lines.push(`- **Leadership & Team** (${siteUrl}/team/): Principal leadership pairing 16+ years of UAE commercial strategy (Seemant Prakash) and Head of Marketing for UAE real estate, brand, launches & growth (Zeeshan Anjum) with web, UI/UX, SEO/GEO, digital marketing, and creative execution (Mohd Ahmad, Upendra Kumar, Satwik Bhattacharji, Tasneem Saboowala, Farhan Ansari).`);
  lines.push(`- **Technology & Platform Stack** (${siteUrl}/ecosystem/): Connected cloud, AI, commerce, ERP, payments, search, and engagement platforms built on.`);
  lines.push(`- **Client Portfolio Index (39 Live Builds)** (${siteUrl}/portfolio/): Full catalog of ${portfolioProjects.length} delivered client websites across Real Estate, Ecommerce, Education, Travel, Architecture, Legal, and Corporate Tech.`);
  lines.push(`- **Consultants & Advisory Firms Practice** (${siteUrl}/industries/consultants-advisory/): Partner-led LinkedIn positioning, corporate brochures and collaterals, practice websites, Google and AI search visibility, and B2B mandate generation.`);
  lines.push(`- **Real Estate Marketing Practice** (${siteUrl}/industries/real-estate/): Full-funnel brokerage marketing covering brand positioning, 3D visualisation, videography, SEO/AEO/GEO, paid acquisition, AI chatbots, CRM routing, and property intelligence platforms.`);
  lines.push(`- **E-Commerce & Marketplaces Hub** (${siteUrl}/ecommerce/): [Store Builds](${siteUrl}/ecommerce/store-development/), [Marketplaces & Q-Commerce](${siteUrl}/ecommerce/marketplace-qcommerce/), [Account Operations](${siteUrl}/ecommerce/account-management/), [Catalogue Content](${siteUrl}/ecommerce/catalogue-content/), [Search/Ads/CRO](${siteUrl}/ecommerce/growth-analytics/), and [Cross-Border Expansion](${siteUrl}/ecommerce/cross-border/).`);
  lines.push(`- **Our Ideology & Why OmnioEdge Exists** (${siteUrl}/ideology/): Built on 16 years of UAE commercial experience and supported by a 70+ specialist execution bench in India.`);
  lines.push(`- **Partnerships & Referrals** (${siteUrl}/partnerships/): Structured partner and referral collaboration across UAE, GCC, and international markets.`);
  lines.push('');

  const totalStudies = (caseStudiesRaw as Array<unknown>).length;
  lines.push(`## Verified Client Case Studies (Top ${totalStudies} Deduplicated Audits)`);
  lines.push(`- **Case Studies Archive** (${siteUrl}/case-studies/): Audited archive of ${totalStudies} deduplicated client engagements with verified GA4, Search Console, and paid acquisition outcomes.`);
  for (const cs of caseStudiesRaw as Array<{ client: string; industry: string; location: string; headlineMetric: string; summary: string; featured?: boolean }>) {
    lines.push(`- **${cs.client}** (${cs.industry} · ${cs.location}${cs.featured ? ' · Featured' : ''}) — ${cs.headlineMetric}: ${cs.summary}`);
  }
  lines.push('');

  lines.push(`## Selected Client Portfolio (${portfolioProjects.length} Live Websites)`);
  for (const proj of portfolioProjects) {
    lines.push(`- **${proj.index}. ${proj.name}** (${proj.url}) — ${proj.category}: ${proj.deliverable}`);
  }
  lines.push('');

  lines.push(`## UAE Growth Insights & Commercial Research Essays`);
  for (const art of Object.values(articlesData)) {
    lines.push(`- **${art.title}** (${siteUrl}/perspectives/${art.slug}/): ${art.excerpt}`);
  }

  return new Response(lines.join('\n'), {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};

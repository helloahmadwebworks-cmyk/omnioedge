import type { APIRoute } from 'astro';
import { getFourPillars } from '../lib/cms/four-pillars';
import { flagshipProgrammes } from '../lib/cms/programmes';
import { serviceDivisionsData } from '../lib/cms/services-registry';
import { industriesData, locationsData, articlesData } from '../lib/cms/mock-data';
import { portfolioProjects } from '../data/portfolio';
import { siteConfig } from '../lib/site-config';

export const prerender = true;

export const GET: APIRoute = async () => {
  const siteUrl = siteConfig.siteUrl.replace(/\/$/, '');
  const pillars = getFourPillars();

  const lines: string[] = [
    `# ${siteConfig.legalName} — Complete Commercial, Service & Technical Reference`,
    '',
    `> OmnioEdge studies how a business earns and grows before recommending a move, uniting web engineering, ecommerce, SEO/GEO, brand, custom software, and applied AI under one accountable UAE growth partner.`,
    '',
    `## Entity & Governance Facts`,
    `- **Legal Entity:** ${siteConfig.legalName} (${siteConfig.jurisdiction})`,
    `- **UAE Office:** ${siteConfig.uaeAddress}`,
    `- **India Office:** ${siteConfig.indiaAddress}`,
    `- **Canonical Root:** ${siteUrl}/`,
    `- **Founder & Lead Operator:** ${siteConfig.founder} (16+ years UAE commercial operator across retail, ecommerce, distribution, and technology)`,
    `- **Operating Regions:** ${siteConfig.areaServed.join(', ')}`,
    `- **4-Step Engagement Method:** 01 Edge Audit (14-day whole-business diagnostic) -> 02 Omni Plan (fixed written scope & milestones) -> 03 Build & Launch -> 04 Trace Report (monthly source-to-revenue statement)`,
    `- **Disclosed Technical Delivery Governance:** Conversational AI intake agents and workflow automations are engineered in-house; specialised data engineering, custom enterprise software, and AI voice agents are delivered openly alongside named partners Algoscale and Insighto.ai under single-point founder accountability.`,
    `- **Asset & Account Ownership:** Full client ownership of domains, code repositories, cloud hosting, Google Ads/Meta accounts, GA4, and CRM pipelines from day one.`,
    `- **Commercial Contact:** ${siteConfig.email} | ${siteConfig.partnershipsEmail} | ${siteConfig.whatsappDisplay} (WhatsApp)`,
    '',
    `## Indicative Scope & Timeline Matrix`,
    `- **14-Day Whole-Business Edge Audit:** Diagnostic blueprint & 3 ranked commercial moves — 14 Days`,
    `- **Custom Websites & Ecommerce Platforms (UAE & GCC):** Fixed written scope & milestone delivery — 4 to 10 Weeks`,
    `- **Technical SEO, GEO (AI Search) & Paid Acquisition:** Fixed milestone roadmap — Paid pipeline in 14–21 days; SEO/GEO compounding in 60–120 days`,
    `- **B2B Portals, ERP Sync (Odoo/Zoho/SAP) & AI Agents:** Fixed written specification — 4 to 12 Weeks`,
    '',
    `## 4 Core Studio Pillars`,
  ];

  for (const p of pillars) {
    lines.push(`### ${p.number}. ${p.title}`);
    lines.push(`- **Hub URL:** ${siteUrl}${p.overviewHref}`);
    lines.push(`- **Summary:** ${p.lead}`);
    lines.push(`- **Capabilities:**`);
    for (const s of p.services) {
      lines.push(`  - [${s.name}](${siteUrl}/services/${s.divisionSlug}/${s.slug}/): ${s.shortDesc}`);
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

  lines.push(`## 4 Flagship Cross-Discipline Programmes`);
  for (const prog of flagshipProgrammes) {
    lines.push(`### ${prog.number}. ${prog.title} (${siteUrl}/programmes/${prog.slug}/)`);
    lines.push(`- **Stack Summary:** ${prog.stackSummary}`);
    lines.push(`- **Target Outcome:** ${prog.outcome}`);
    lines.push(`- **Deliverables:** ${(prog.serviceData.deliverables || []).join(' | ')}`);
    lines.push('');
  }

  lines.push(`## Priority UAE & GCC Industry Practices`);
  for (const ind of Object.values(industriesData)) {
    lines.push(`- **${ind.name}** (${siteUrl}/industries/${ind.slug}/): ${ind.summary}`);
  }
  lines.push('');

  lines.push(`## Regional Hubs Served`);
  for (const loc of Object.values(locationsData)) {
    lines.push(`- **${loc.city}, ${loc.country}** (${siteUrl}/locations/${loc.slug}/): ${loc.summary}`);
  }
  lines.push('');

  lines.push(`## Ideology, Portfolio & Dedicated Sector Practice Pages`);
  lines.push(`- **Leadership & Team** (${siteUrl}/team/): Principal leadership pairing 16+ years of UAE commercial strategy (Seemant) with web, SEO, and product execution (Mohd Ahmad).`);
  lines.push(`- **Technology & Platform Stack** (${siteUrl}/ecosystem/): Connected cloud, AI, commerce, ERP, payments, search, and engagement platforms built on.`);
  lines.push(`- **Client Portfolio Index (39 Live Builds)** (${siteUrl}/portfolio/): Full catalog of ${portfolioProjects.length} delivered client websites across Real Estate, Ecommerce, Education, Travel, Architecture, Legal, and Corporate Tech.`);
  lines.push(`- **Consultants & Advisory Firms Extended Arm** (${siteUrl}/industries/consultants-advisory/): Partner-led LinkedIn positioning, corporate brochures and collaterals, practice websites, search/AI visibility, and B2B mandate generation.`);
  lines.push(`- **Real Estate Extended Marketing Arm** (${siteUrl}/industries/real-estate/): Full-funnel brokerage marketing covering brand positioning, 3D visualisation, videography, SEO/AEO/GEO, paid acquisition, AI chatbots, CRM routing, and property intelligence platforms.`);
  lines.push(`- **E-Commerce & Marketplaces Hub** (${siteUrl}/ecommerce/): [Store Builds](${siteUrl}/ecommerce/store-development/), [Marketplaces & Q-Commerce](${siteUrl}/ecommerce/marketplace-qcommerce/), [Account Operations](${siteUrl}/ecommerce/account-management/), [Catalogue Content](${siteUrl}/ecommerce/catalogue-content/), [Search/Ads/CRO](${siteUrl}/ecommerce/growth-analytics/), and [Cross-Border Expansion](${siteUrl}/ecommerce/cross-border/).`);
  lines.push(`- **Our Ideology & Why OmnioEdge Exists** (${siteUrl}/ideology/): Built on 16 years of UAE commercial experience and supported by a 70+ specialist execution bench in India.`);
  lines.push(`- **Partnerships & Referrals** (${siteUrl}/partnerships/): Structured partner and referral collaboration across UAE, GCC, and international markets.`);
  lines.push('');

  lines.push(`## Selected Client Portfolio (${portfolioProjects.length} Live Websites)`);
  for (const proj of portfolioProjects) {
    lines.push(`- **${proj.index}. ${proj.name}** (${proj.url}) — ${proj.category}: ${proj.deliverable}`);
  }
  lines.push('');

  lines.push(`## Edge Notes & Commercial Research Essays`);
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

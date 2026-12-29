import type { ServiceData } from '../../types/content';

export interface FlagshipProgramme {
  slug: string;
  number: string;
  title: string;
  tagline: string;
  stackSummary: string;
  outcome: string;
  serviceData: ServiceData;
}

export const flagshipProgrammes: FlagshipProgramme[] = [
  {
    slug: 'ecommerce-growth-programme',
    number: '01',
    title: 'Ecommerce Growth Programme',
    tagline: 'Storefront + BNPL + Noon/Amazon + Paid Acquisition + Retention + Margin Dashboard',
    stackSummary: 'Shopify Plus or headless storefront, Tabby/Tamara BNPL, Amazon.ae & Noon profitability sync, Meta/Google acquisition, WhatsApp/Klaviyo retention, and net-margin Power BI reporting.',
    outcome: 'Profitable direct and marketplace sales traced to contribution margin.',
    serviceData: {
      slug: 'ecommerce-growth-programme',
      parentCategory: 'ecommerce-development',
      title: 'Ecommerce Growth Programme',
      category: 'Flagship Cross-Discipline Programme',
      eyebrow: 'PROGRAMME 01 / ECOMMERCE SCALE',
      summary: 'One connected commercial engagement unifying storefront engineering, Tabby/Tamara BNPL checkout, Amazon.ae and Noon marketplace unit economics, performance acquisition, retention, and net-margin dashboards.',
      valueProposition: 'Ecommerce brands rarely fail from lack of traffic—they leak profit between mobile checkout drop-off, COD returns, marketplace commissions, and unattributed ad spend.',
      targetAudience: ['UAE & GCC Retail Brands', 'DTC Founders Scaling Beyond Marketplaces', 'Omnichannel Consumer Groups'],
      problemsSolved: [
        { problem: 'Gross Revenue Masking Negative Net Margin', solution: 'We build a unified contribution-margin dashboard blending ad spend, courier returns, and Noon/Amazon fees daily.' },
        { problem: 'Slow Mobile Checkout & High COD Abandonment', solution: 'Sub-second storefront upgrades paired with Tabby, Tamara BNPL, Apple Pay, and WhatsApp order verification.' },
        { problem: 'One-Time Buyers Never Returning', solution: 'Automated Klaviyo email and WhatsApp Business API lifecycle flows increasing repeat order velocity.' }
      ],
      deliverables: [
        'Shopify Plus / Headless Storefront & BNPL Checkout',
        'Amazon.ae & Noon Contribution-Margin Architecture',
        'Meta, Google & SEO Acquisition Engine',
        'Klaviyo & WhatsApp Lifecycle Retention System',
        'Monthly Source-to-Profit Performance Report'
      ],
      technologies: ['Shopify Plus', 'Tabby / Tamara', 'Meta CAPI', 'Klaviyo', 'Power BI', 'WhatsApp API'],
      faqs: [
        { question: 'Do we need to replace our entire website to join the Ecommerce Growth Programme?', answer: 'No. Following the Edge Audit, we only refactor the exact storefront speed, checkout, or retention bottlenecks holding back net margin.' }
      ],
      seo: {
        title: 'Ecommerce Growth Programme UAE | Storefront, Ads & Margin | OmnioEdge',
        description: 'Connected ecommerce growth programme in Dubai uniting Shopify Plus, Tabby/Tamara checkout, Noon/Amazon profitability, and retention.'
      }
    }
  },
  {
    slug: 'b2b-pipeline-outbound-engine',
    number: '02',
    title: 'B2B Pipeline & Outbound Engine',
    tagline: 'Positioning + LinkedIn + Outbound + CRM + AI Qualification + Monthly Report',
    stackSummary: 'Corporate commercial positioning, executive LinkedIn thought leadership, ABM outbound sequences, HubSpot/Odoo CRM architecture, 90-second AI lead qualification, and monthly performance reporting.',
    outcome: 'Predictable enterprise enquiries beyond word-of-mouth referrals.',
    serviceData: {
      slug: 'b2b-pipeline-outbound-engine',
      parentCategory: 'digital-marketing-seo',
      title: 'B2B Pipeline & Outbound Engine',
      category: 'Flagship Cross-Discipline Programme',
      eyebrow: 'PROGRAMME 02 / B2B PIPELINE',
      summary: 'A complete B2B demand system for UAE professional services, SaaS, and industrial suppliers—combining sharp positioning, LinkedIn authority, targeted ABM outreach, CRM discipline, and instant AI intake qualification.',
      valueProposition: 'Relying solely on founder referrals caps growth and leaves revenue exposed. Connecting executive credibility with automated qualification builds repeatable enterprise deal flow.',
      targetAudience: ['B2B Service Firms in DIFC & Dubai', 'Industrial & Enterprise Software Suppliers', 'Consulting & Advisory Partners'],
      problemsSolved: [
        { problem: 'Over-Reliance on Ad-Hoc Referrals', solution: 'Creates a steady second acquisition channel targeting named UAE and GCC decision-makers.' },
        { problem: 'Slow Follow-Up Losing Warm Inbound Prospects', solution: 'In-house AI conversational qualification engages and schedules prospects onto partner calendars in under 90 seconds.' },
        { problem: 'Disconnected Marketing & Sales Tracking', solution: 'Clean CRM attribution tying LinkedIn, search, and outbound campaigns directly to signed accounts.' }
      ],
      deliverables: [
        'B2B Positioning & Commercial Proof Overhaul',
        'Founder LinkedIn Ghostwriting & ABM Outreach',
        'CRM Pipeline Architecture (HubSpot / Odoo / Zoho)',
        'In-House AI Intake & Qualification Agent',
        'Monthly Pipeline Performance Report'
      ],
      technologies: ['LinkedIn Sales Navigator', 'HubSpot / Odoo CRM', 'In-House AI Agent', 'Technical SEO / GEO'],
      faqs: [
        { question: 'How quickly can a B2B Pipeline Engine generate qualified conversations?', answer: 'CRM hygiene, landing page conversion, and outbound outreach launch within weeks; compounding organic and LinkedIn authority builds consistently across 3 to 6 months.' }
      ],
      seo: {
        title: 'B2B Pipeline & Outbound Engine Dubai | ABM & CRM | OmnioEdge',
        description: 'Connected B2B growth programme in the UAE combining executive LinkedIn, ABM outbound, CRM implementation, and AI lead qualification.'
      }
    }
  },
  {
    slug: 'uae-gcc-market-entry-stack',
    number: '03',
    title: 'UAE & GCC Market Entry Stack',
    tagline: 'Brand Identity + Bilingual Website + Company Profile + Local SEO + Lead Capture',
    stackSummary: 'Dual-script English/Arabic brand adaptation, fast bilingual website, executive company profile PDF/deck, local Google Business & regional SEO, and compliant WhatsApp/CRM capture.',
    outcome: 'Immediate regional commercial credibility across Dubai, Abu Dhabi & Riyadh.',
    serviceData: {
      slug: 'uae-gcc-market-entry-stack',
      parentCategory: 'ui-ux-branding',
      title: 'UAE & GCC Market Entry Stack',
      category: 'Flagship Cross-Discipline Programme',
      eyebrow: 'PROGRAMME 03 / REGIONAL LAUNCH',
      summary: 'Everything an expanding company needs to establish immediate institutional authority across Dubai, Abu Dhabi, and Saudi Arabia—uniting bilingual identity, corporate website engineering, tender-ready company profiles, and regional search discovery.',
      valueProposition: 'Entering the GCC market with unlocalised templates or fragmented suppliers delays procurement credibility by months. We deploy your complete regional flagship under one fixed plan.',
      targetAudience: ['International Firms Expanding into Dubai & KSA', 'Newly Licensed UAE Ventures', 'Regional Groups Re-Launching Flagship Brands'],
      problemsSolved: [
        { problem: 'Lack of Local Commercial Trust & Procurement Proof', solution: 'Executive company profiles, bilingual brand credentials, and GCC case architecture tailored to regional buyers.' },
        { problem: 'Invisibility in Local UAE & Saudi Search', solution: 'Bilingual Arabic/English local SEO services, Google Business Profile verification, and regional entity schema.' },
        { problem: 'Fragmented Vendor Management During Launch', solution: 'Single senior point of accountability delivering brand, web, search, and lead capture simultaneously.' }
      ],
      deliverables: [
        'Bilingual English & Arabic Brand Adaptation',
        'Sub-Second Bilingual Corporate Website',
        'Boardroom Company Profile & Capability Deck',
        'Local SEO & AI Search Foundation (UAE & KSA)',
        'WhatsApp Business & CRM Lead Capture Setup'
      ],
      technologies: ['Astro RTL/LTR', 'Figma', 'Local SEO & Hreflang', 'WhatsApp API', 'Cloudflare Edge'],
      faqs: [
        { question: 'How long does it take to launch the complete Market Entry Stack?', answer: 'Under fixed written scope, core brand positioning, executive profile, bilingual site, and lead capture typically go live in 6 to 8 weeks.' }
      ],
      seo: {
        title: 'UAE & GCC Market Entry Stack | Brand, Bilingual Web & SEO | OmnioEdge',
        description: 'Complete digital launch programme for Dubai and Saudi Arabia: bilingual brand identity, corporate website, company profile, and local SEO.'
      }
    }
  },
  {
    slug: 'legacy-business-digital-transformation',
    number: '04',
    title: 'Legacy Business Digital Transformation',
    tagline: 'Odoo/Zoho ERP Sync + B2B Distributor Portal + Power BI Dashboards + Process Automation',
    stackSummary: 'Odoo/Zoho Books ERP integration, self-service B2B wholesale ordering portal, Power BI executive dashboards, and workflow/AI automation eliminating manual spreadsheets.',
    outcome: 'Hours recovered daily and complete commercial visibility across operations.',
    serviceData: {
      slug: 'legacy-business-digital-transformation',
      parentCategory: 'mobile-apps-software',
      title: 'Legacy Business Digital Transformation',
      category: 'Flagship Cross-Discipline Programme',
      eyebrow: 'PROGRAMME 04 / OPERATIONS & DATA',
      summary: 'Built for established UAE trading, distribution, manufacturing, and multi-branch firms replacing fragmented Excel sheets and manual WhatsApp workflows with ERP integration, B2B distributor portals, Power BI analytics, and process automation.',
      valueProposition: 'Operational drag quietly caps profitability when staff re-key invoices and quotes across disconnected tools. Unified data and self-service portals restore capacity immediately.',
      targetAudience: ['Established UAE Trading & Distribution Houses', 'Manufacturing & Industrial Groups', 'Multi-Branch Family Enterprises'],
      problemsSolved: [
        { problem: 'Disparate Spreadsheets & Manual Data Entry', solution: 'Automated API middleware connecting Odoo, Zoho Books, or SAP with CRM and warehouse stock.' },
        { problem: 'Sales Teams Bogged Down in Routine Reorders', solution: 'Self-service B2B distributor portals allowing trade clients to place bulk orders 24/7.' },
        { problem: 'Delayed Visibility on SKU & Account Profitability', solution: 'Executive Power BI dashboards delivered alongside named data engineering partner Algoscale.' }
      ],
      deliverables: [
        'Odoo / Zoho / SAP ERP Synchronisation Layer',
        'Self-Service B2B Distributor Ordering Portal',
        'Power BI Executive Margin & Stock Dashboards',
        'Automated RFQ & Support Workflow Agents',
        'Full Documentation & Internal Team Handover'
      ],
      technologies: ['Odoo / Zoho APIs', 'Power BI', 'PostgreSQL', 'Node.js / Python', 'Algoscale Partner Delivery'],
      faqs: [
        { question: 'Can you modernise operations without disrupting active daily trading?', answer: 'Yes. We run phased staging mirrors alongside your existing ERP workflows and cut over modules systematically with zero disruption to live customer invoicing.' }
      ],
      seo: {
        title: 'Legacy Business Digital Transformation UAE | ERP, B2B & Power BI | OmnioEdge',
        description: 'Digital transformation for established UAE trading and distribution companies: Odoo/Zoho ERP sync, B2B portals, Power BI, and automation.'
      }
    }
  }
];

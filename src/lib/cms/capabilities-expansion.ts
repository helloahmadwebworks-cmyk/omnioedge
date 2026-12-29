import type { ServiceData, ServiceSummary } from '../../types/content';

interface ExpandedSpec {
  slug: string;
  parentCategory: string;
  title: string;
  shortDesc: string;
  category: string;
  eyebrow: string;
  summary: string;
  valueProposition: string;
  problemTitle: string;
  problemSolution: string;
  deliverables: string[];
  technologies: string[];
  relatedIndustries: string[];
  seoTitle: string;
  seoDescription: string;
  isPopular?: boolean;
  faqQuestion: string;
  faqAnswer: string;
}

function buildCapability(spec: ExpandedSpec): ServiceData {
  return {
    slug: spec.slug,
    parentCategory: spec.parentCategory,
    title: spec.title,
    category: spec.category,
    eyebrow: spec.eyebrow,
    summary: spec.summary,
    valueProposition: spec.valueProposition,
    targetAudience: ['UAE & GCC Company Founders', 'Commercial & Operations Directors', 'Digital & Growth Leads'],
    problemsSolved: [
      { problem: spec.problemTitle, solution: spec.problemSolution },
      {
        problem: 'Disconnected Agency Handoffs & Hidden Retainers',
        solution: 'Delivered under fixed written scope with plain-language monthly reporting connecting technical activity directly to commercial yield.'
      },
      {
        problem: 'Loss of Asset Ownership & Vendor Lock-In',
        solution: 'All codebases, data pipelines, cloud accounts, and creative assets remain registered strictly in your company name.'
      }
    ],
    deliverables: spec.deliverables,
    technologies: spec.technologies,
    process: [
      { phase: 'STAGE 01', title: 'Edge Audit', desc: 'Studying unit economics, buyer friction, and technical constraints across your business.', output: 'Written Diagnostic' },
      { phase: 'STAGE 02', title: 'Written Scope Plan', desc: 'Fixing exact scope, written deliverables, named contributors, and total price upfront.', output: 'Fixed Scope Agreement' },
      { phase: 'STAGE 03', title: 'Build', desc: 'Hands-on implementation governed directly by Seemant with in-house and named technical specialists.', output: 'Production System' },
      { phase: 'STAGE 04', title: 'Monthly Report', desc: 'Monthly source-to-revenue reporting tying investment cleanly to verified commercial accounts.', output: 'Monthly Performance Report' }
    ],
    faqs: [
      { question: spec.faqQuestion, answer: spec.faqAnswer }
    ],
    relatedIndustries: spec.relatedIndustries,
    ctaTitle: `Discuss ${spec.title} for your business.`,
    ctaButtonText: 'Start with an Edge Audit',
    seo: {
      title: spec.seoTitle,
      description: spec.seoDescription
    }
  };
}

const expandedSpecs: ExpandedSpec[] = [
  // =========================================================================
  // 01. WEB & COMMERCE ADDITIONS
  // =========================================================================
  {
    slug: 'b2b-wholesale-distributor-portals',
    parentCategory: 'ecommerce-development',
    title: 'B2B Wholesale & Distributor Portals',
    shortDesc: 'Account-tiered pricing, bulk SKU ordering, and real-time ERP inventory sync for UAE traders.',
    category: 'E-Commerce Development',
    eyebrow: 'PRACTICE 01 / B2B COMMERCE',
    summary: 'Self-service B2B wholesale and distributor portals engineered for UAE trading companies—featuring contract-tiered pricing, bulk order matrices, credit limit controls, and real-time ERP synchronisation.',
    valueProposition: 'Replacing manual WhatsApp and spreadsheet order-taking frees sales desks to pursue high-margin corporate accounts while accelerating cash collection.',
    problemTitle: 'Manual WhatsApp Orders & Pricing Mismatches',
    problemSolution: 'Authenticated B2B buyer portals present each account’s agreed credit terms, SKU tiers, and live warehouse availability instantly.',
    deliverables: ['Account-Tiered Pricing Matrix', 'Bulk CSV & Quick-Reorder Interface', 'Credit Limit & Proforma Invoice Engine', 'Live ERP Stock Synchronisation'],
    technologies: ['Astro', 'React', 'Shopify B2B', 'Odoo / Zoho ERP API', 'PostgreSQL'],
    relatedIndustries: ['Distribution & Trading', 'Manufacturing', 'Retail & Ecommerce'],
    seoTitle: 'B2B Wholesale & Distributor Portals Dubai | OmnioEdge',
    seoDescription: 'Custom B2B wholesale and distributor portals in Dubai with contract pricing, bulk ordering, and Odoo or Zoho ERP sync.',
    isPopular: true,
    faqQuestion: 'Can our B2B portal reflect different pricing tiers and credit limits per client?',
    faqAnswer: 'Yes. Each wholesale buyer logs into an authenticated portal displaying their specific contract pricing, payment terms, credit balance, and live warehouse allocation synced with your ERP.'
  },
  {
    slug: 'cro-uae-checkout-engineering',
    parentCategory: 'ecommerce-development',
    title: 'CRO & UAE Checkout Engineering',
    shortDesc: 'Tabby, Tamara BNPL, Apple Pay, Core Web Vitals speed, and mobile conversion optimisation.',
    category: 'E-Commerce Development',
    eyebrow: 'PRACTICE 01 / CHECKOUT ENGINEERING',
    summary: 'Dedicated conversion rate optimisation and regional checkout engineering for UAE ecommerce—integrating Tabby, Tamara BNPL, native Apple Pay, Mamo, and sub-second mobile checkout flows.',
    valueProposition: 'Fixing checkout latency and adding trusted GCC Buy-Now-Pay-Later options lifts paid conversion rates without increasing customer acquisition spend.',
    problemTitle: 'Mobile Cart Abandonment & Payment Drop-Off',
    problemSolution: 'We remove unnecessary form fields, compress Core Web Vitals latency, and wire Tabby, Tamara, and Apple Pay cleanly at first tap.',
    deliverables: ['Tabby & Tamara BNPL Integration', 'One-Tap Apple Pay & Google Pay Flow', 'Cash-on-Delivery (COD) Verification Rules', 'Core Web Vitals & Mobile Speed Remediation'],
    technologies: ['Shopify Checkout Extensibility', 'Tabby API', 'Tamara API', 'Stripe', 'Microsoft Clarity'],
    relatedIndustries: ['Retail & Ecommerce', 'Luxury & Jewellery', 'Fashion'],
    seoTitle: 'UAE Checkout Engineering, Tabby/Tamara & CRO | OmnioEdge',
    seoDescription: 'Optimise UAE ecommerce conversion with Tabby and Tamara BNPL, native Apple Pay, COD verification, and Core Web Vitals engineering.',
    isPopular: true,
    faqQuestion: 'How do you handle high Cash-on-Delivery (COD) return rates in the UAE?',
    faqAnswer: 'We implement smart checkout incentives for prepaid Apple Pay and Tabby/Tamara BNPL alongside automated WhatsApp order confirmation checks before courier dispatch.'
  },
  {
    slug: 'website-migration-performance-engineering',
    parentCategory: 'web-design-development',
    title: 'Website Migration & Performance Engineering',
    shortDesc: 'Zero-downtime platform migrations, 1:1 SEO redirect integrity, and Core Web Vitals speed.',
    category: 'Web Design & Development',
    eyebrow: 'PRACTICE 01 / PERFORMANCE ENGINEERING',
    summary: 'Safe, zero-downtime website migrations from slow WordPress, Wix, or Magento legacy sites onto sub-second edge infrastructure—protecting 100% of your historical search equity.',
    valueProposition: 'A poorly executed migration destroys years of organic rankings overnight. We pair edge performance engineering with strict 1:1 redirect governance.',
    problemTitle: 'Ranking Drops & Broken URLs During Rebuilds',
    problemSolution: 'Every indexed URL, metadata tag, and canonical path is audited, mapped 1:1 in edge routing rules, and validated in Search Console upon cutover.',
    deliverables: ['Complete URL Crawl & Redirect Manifest', 'Core Web Vitals (98+ Score) Refactoring', 'Structured Data Preservation', 'Zero-Downtime DNS Cutover'],
    technologies: ['Astro', 'Cloudflare Workers', 'Screaming Frog', 'Google Search Console'],
    relatedIndustries: ['Corporate Services', 'Real Estate', 'Retail & Ecommerce'],
    seoTitle: 'Website Migration & Performance Engineering Dubai | OmnioEdge',
    seoDescription: 'Zero-downtime website migration in Dubai protecting search rankings with 1:1 301 redirects and sub-second Core Web Vitals speed.',
    faqQuestion: 'Will migrating away from legacy WordPress affect our Google rankings?',
    faqAnswer: 'No. We preserve all indexed URL structures, implement strict 301 redirect rules at the Cloudflare edge, and significantly boost Core Web Vitals scores.'
  },
  {
    slug: 'custom-marketplaces-booking-platforms',
    parentCategory: 'web-design-development',
    title: 'Custom Marketplaces, Booking & Real Estate Platforms',
    shortDesc: 'Multi-vendor marketplaces, property portals, and real-time reservation engines.',
    category: 'Web Design & Development',
    eyebrow: 'PRACTICE 01 / CUSTOM PLATFORMS',
    summary: 'Architecture and engineering of multi-vendor marketplaces, high-performance UAE real estate property search portals, and real-time service booking platforms.',
    valueProposition: 'Standard CMS plugins break under complex map filtering, vendor split payouts, and concurrent availability locking. We engineer clean, bespoke platform foundations.',
    problemTitle: 'Slow Search Filters & Fragile Multi-Vendor Payouts',
    problemSolution: 'We pair instant edge-indexed search (Algolia/Meilisearch) with automated vendor onboarding and compliant split-settlement gateways.',
    deliverables: ['Multi-Vendor / Agent Onboarding Portals', 'Instant Faceted & Geo-Map Property Search', 'Real-Time Availability & Booking Engine', 'Escrow & Split Commission Payment Sync'],
    technologies: ['Astro', 'Next.js', 'PostgreSQL', 'Algolia', 'Stripe Connect'],
    relatedIndustries: ['Real Estate', 'Hospitality', 'On-Demand Services'],
    seoTitle: 'Custom Marketplaces & Real Estate Platforms UAE | OmnioEdge',
    seoDescription: 'Bespoke multi-vendor marketplaces, UAE real estate portals, and real-time booking engines engineered for speed and scale.',
    faqQuestion: 'Can you build a custom property or multi-vendor booking portal with Arabic support?',
    faqAnswer: 'Yes. We engineer full bilingual RTL/LTR support, instant map-based search filtering, and automated booking or agent routing.'
  },
  {
    slug: 'managed-hosting-uae-pdpl-compliance',
    parentCategory: 'hosting-cloud-care',
    title: 'Managed Hosting, Security & UAE PDPL Compliance',
    shortDesc: 'Cloudflare edge resilience, data residency controls, and UAE privacy compliance.',
    category: 'Hosting, Cloud & Digital Care',
    eyebrow: 'PRACTICE 01 / INFRASTRUCTURE & PDPL',
    summary: 'Enterprise managed edge hosting and security governance engineered around UAE Federal Decree-Law No. 45 (PDPL) data protection standards, consent tracking, and zero-trust firewalls.',
    valueProposition: 'Unsecured forms and non-compliant third-party tracking expose UAE companies to regulatory and reputational risk. We harden your stack from edge DNS to database.',
    problemTitle: 'Data Privacy Gaps & Unmonitored Server Vulnerabilities',
    problemSolution: 'We configure strict CSP headers, compliant consent governance, regional cloud storage, and continuous WAF intrusion prevention.',
    deliverables: ['UAE PDPL Consent & Data Governance Audit', 'Regional Cloud / Edge Hosting Architecture', 'WAF Firewall & Automated Vulnerability Scans', 'Encrypted Off-Site Disaster Recovery'],
    technologies: ['Cloudflare Enterprise', 'AWS Middle East (UAE)', 'CSP / HSTS', 'Zero-Trust Access'],
    relatedIndustries: ['Financial Services', 'Healthcare', 'Legal & Advisory'],
    seoTitle: 'Managed Hosting, Security & UAE PDPL Compliance | OmnioEdge',
    seoDescription: 'Managed cloud hosting in the UAE with security hardening, regional data residency, and UAE PDPL privacy compliance.',
    faqQuestion: 'Do you support hosting data locally within UAE cloud regions?',
    faqAnswer: 'Yes. We deploy databases and application backends on AWS Middle East (me-central-1, UAE) and Google Cloud Doha/Dammam alongside Cloudflare’s regional edge nodes.'
  },

  // =========================================================================
  // 02. SEARCH & MARKETING ADDITIONS
  // =========================================================================
  {
    slug: 'meta-tiktok-youtube-advertising',
    parentCategory: 'digital-marketing-seo',
    title: 'Meta, TikTok & YouTube Performance Advertising',
    shortDesc: 'Full-funnel paid social acquisition anchored to contribution margin across the GCC.',
    category: 'Digital Marketing & SEO',
    eyebrow: 'PRACTICE 02 / PAID SOCIAL',
    summary: 'Disciplined paid social and video acquisition across Meta (Instagram & Facebook), TikTok, and YouTube—measured strictly against net contribution margin and verified sales rather than platform ROAS.',
    valueProposition: 'Creative fatigue and broad targeting waste thousands in UAE ad spend. We pair crisp commercial video angles with strict server-side CAPI tracking and landed margin reporting.',
    problemTitle: 'Rising CPMs & Inflated Platform ROAS Claims',
    problemSolution: 'We implement server-side Conversion APIs (CAPI) reconciled against your real CRM orders and return rates in the Monthly Performance Report.',
    deliverables: ['Server-Side Meta & TikTok CAPI Tracking', 'Commercial Creative & Hook Testing Matrix', 'Audience Cohort & Margin Attribution', 'Landing Page Funnel Alignment'],
    technologies: ['Meta Business Suite', 'TikTok Ads Manager', 'Google Tag Manager Server-Side', 'GA4'],
    relatedIndustries: ['Retail & Ecommerce', 'Luxury & Jewellery', 'Hospitality'],
    seoTitle: 'Meta, TikTok & YouTube Performance Ads Dubai | OmnioEdge',
    seoDescription: 'Performance advertising across Meta, TikTok, and YouTube in Dubai anchored to server-side attribution and verified net margin.',
    faqQuestion: 'How do you stop ad platforms from over-reporting conversions?',
    faqAnswer: 'We deploy server-side conversion deduplication and cross-check every reported conversion against cleared invoices and net courier deliveries inside your Monthly Performance Report.'
  },
  {
    slug: 'bilingual-arabic-english-seo-campaigns',
    parentCategory: 'digital-marketing-seo',
    title: 'Bilingual Arabic & English SEO & Paid Campaigns',
    shortDesc: 'Culturally native Arabic and English search architecture across UAE & Saudi Arabia.',
    category: 'Digital Marketing & SEO',
    eyebrow: 'PRACTICE 02 / BILINGUAL SEARCH',
    summary: 'Native Arabic and English search optimisation and paid search campaigns built for how real buyers search across Dubai, Abu Dhabi, Sharjah, and Riyadh—never awkward machine translations.',
    valueProposition: 'Translating English keywords literally misses the vast majority of native GCC buyer intent. We structure distinct, culturally fluent Arabic and English search architectures.',
    problemTitle: 'Machine-Translated Arabic Pages That Fail to Rank or Convert',
    problemSolution: 'Native Arabic search intent research paired with clean RTL/LTR hreflang technical tags ensures equal authority in both languages.',
    deliverables: ['Bilingual Arabic & English Keyword Taxonomy', 'Technical Hreflang & RTL UI Architecture', 'Native Copywriting & Ad Extensions', 'GCC Search Demand Benchmarking'],
    technologies: ['Google Search Console', 'Google Ads', 'Hreflang Standards', 'Ahrefs'],
    relatedIndustries: ['Real Estate', 'Government & Semi-Gov', 'Healthcare', 'Retail & Ecommerce'],
    seoTitle: 'Bilingual Arabic & English SEO Agency UAE & KSA | OmnioEdge',
    seoDescription: 'Culturally native bilingual Arabic and English SEO and paid search campaigns across Dubai, Abu Dhabi, and Saudi Arabia.',
    isPopular: true,
    faqQuestion: 'Do you write native Arabic SEO content rather than using automated translation?',
    faqAnswer: 'Yes. Search demand in Arabic follows distinct regional phrasing across the UAE and Saudi Arabia. Our specialists write and optimise natively for Gulf Arabic commercial intent.'
  },
  {
    slug: 'whatsapp-email-lifecycle-marketing',
    parentCategory: 'digital-marketing-seo',
    title: 'WhatsApp, Email & Lifecycle Retention Marketing',
    shortDesc: 'Automated Klaviyo email flows and verified WhatsApp Business lifecycle retention.',
    category: 'Digital Marketing & SEO',
    eyebrow: 'PRACTICE 02 / RETENTION',
    summary: 'Turn one-time buyers into high-margin repeat customers through Klaviyo email architecture and verified WhatsApp Business API lifecycle flows tailored for GCC shopping habits.',
    valueProposition: 'Acquiring new traffic costs more every quarter. Increasing repeat purchase frequency delivers pure contribution margin without paying ad platforms again.',
    problemTitle: 'High First-Order Churn & Unused Customer Lists',
    problemSolution: 'We segment purchase frequency, average basket size, and category affinity to trigger timely WhatsApp and email replenishment prompts.',
    deliverables: ['Klaviyo / HubSpot Automated Lifecycle Flows', 'Verified WhatsApp Business API Campaigns', 'Abandoned Cart & Win-Back Sequences', 'Cohort Retention & Repeat Margin Reporting'],
    technologies: ['Klaviyo', 'WhatsApp Business API', 'Shopify Customer Events', 'HubSpot'],
    relatedIndustries: ['Retail & Ecommerce', 'Healthcare', 'Hospitality'],
    seoTitle: 'WhatsApp & Email Lifecycle Marketing UAE | OmnioEdge',
    seoDescription: 'Increase repeat ecommerce revenue in the UAE with Klaviyo email flows and compliant WhatsApp Business API retention.',
    faqQuestion: 'Is WhatsApp marketing compliant with UAE telecommunications and Meta rules?',
    faqAnswer: 'Yes. We deploy strictly on the official WhatsApp Business API using opt-in consent flows and Meta-approved message templates.'
  },
  {
    slug: 'abm-b2b-outbound-systems',
    parentCategory: 'digital-marketing-seo',
    title: 'Account-Based Marketing (ABM) & B2B Outbound Systems',
    shortDesc: 'Targeted enterprise account outreach uniting LinkedIn, executive content, and CRM.',
    category: 'Digital Marketing & SEO',
    eyebrow: 'PRACTICE 02 / ABM & OUTBOUND',
    summary: 'Structured Account-Based Marketing (ABM) and B2B outbound systems targeting named enterprise decision-makers across the UAE and GCC—connecting LinkedIn authority, personalised landing rooms, and CRM tracking.',
    valueProposition: 'Cold spray-and-pray blasts burn domain reputation and executive goodwill. Focused ABM engages specific high-value accounts with tailored commercial proof.',
    problemTitle: 'Unresponsive Cold Outreach & Long Enterprise Sales Cycles',
    problemSolution: 'We align targeted executive LinkedIn touchpoints with bespoke sector teardowns and dedicated prospect landing experiences.',
    deliverables: ['Target Account List & Decision-Maker Mapping', 'Multi-Channel LinkedIn & Email Sequencing', 'Account-Specific Landing Microsites', 'CRM Pipeline Attribution Integration'],
    technologies: ['LinkedIn Sales Navigator', 'HubSpot / Odoo CRM', 'Apollo / Clay Data', 'Dedicated Outbound Infra'],
    relatedIndustries: ['Distribution & Trading', 'Professional Services', 'Logistics'],
    seoTitle: 'B2B Account-Based Marketing (ABM) Dubai | OmnioEdge',
    seoDescription: 'Account-Based Marketing and B2B outbound acquisition systems for UAE enterprises targeting high-value regional decision-makers.',
    faqQuestion: 'How do you protect our primary corporate domain reputation during outbound campaigns?',
    faqAnswer: 'We isolate outbound infrastructure on dedicated secondary warming domains with strict SPF, DKIM, and DMARC authentication protocols.'
  },
  {
    slug: 'app-store-optimisation-aso',
    parentCategory: 'digital-marketing-seo',
    title: 'App Store Optimisation (ASO)',
    shortDesc: 'Organic Apple App Store and Google Play discovery, keyword rank, and conversion.',
    category: 'Digital Marketing & SEO',
    eyebrow: 'PRACTICE 02 / MOBILE DISCOVERY',
    summary: 'Systematic App Store Optimisation (ASO) for iOS and Android—improving organic category rank, bilingual Arabic/English app store metadata, screenshot conversion, and Apple Search Ads efficiency.',
    valueProposition: 'High mobile app acquisition costs make paid-only installs unsustainable. Clean ASO drives continuous organic downloads from high-intent app store searches.',
    problemTitle: 'Low Organic App Installs & High Paid CPI',
    problemSolution: 'We structure high-intent store titles, subtitle keyword fields, localised creative screenshots, and review velocity workflows.',
    deliverables: ['iOS App Store & Google Play Keyword Audit', 'Bilingual Metadata & Visual Screenshot System', 'In-App Review Prompt Architecture', 'Organic vs. Paid Install Attribution'],
    technologies: ['App Store Connect', 'Google Play Console', 'Sensor Tower / AppTweak', 'Apple Search Ads'],
    relatedIndustries: ['Retail & Ecommerce', 'FinTech', 'On-Demand Services'],
    seoTitle: 'App Store Optimisation (ASO) Agency Dubai & UAE | OmnioEdge',
    seoDescription: 'Increase organic iOS and Android installs in the UAE through bilingual App Store Optimisation (ASO) and conversion design.',
    faqQuestion: 'Does App Store Optimisation cover both English and Arabic listings in the UAE?',
    faqAnswer: 'Yes. We optimise both primary English and localised Arabic metadata fields across the UAE and Saudi App Storefronts.'
  },

  // =========================================================================
  // 03. BRAND & CONTENT ADDITIONS
  // =========================================================================
  {
    slug: 'corporate-profiles-pitch-decks',
    parentCategory: 'ui-ux-branding',
    title: 'Corporate Profiles, Pitch Decks & Sales Enablement Collateral',
    shortDesc: 'Boardroom-grade company profiles, tender submissions, and investor pitch decks.',
    category: 'UI/UX Design & Branding',
    eyebrow: 'PRACTICE 03 / SALES ENABLEMENT',
    summary: 'Authoritative corporate profiles, commercial capability decks, tender documentation, and investor presentations crafted with clear commercial logic and editorial typography.',
    valueProposition: 'In UAE procurement and enterprise deals, a cluttered PDF undermines credibility before the first meeting. Clear commercial storytelling closes rooms faster.',
    problemTitle: 'Outdated Decks That Fail to Justify Enterprise Pricing',
    problemSolution: 'We structure your commercial proof, case governance, and value hierarchy into concise, bespoke digital and print-ready profiles.',
    deliverables: ['Executive Company Profile (PDF & Interactive Web)', 'Enterprise Sales & Pitch Deck Master Template', 'Commercial Tender Capability Dossiers', 'Editable Figma & PowerPoint/Keynote Masters'],
    technologies: ['Figma', 'Adobe InDesign', 'Keynote / PowerPoint', 'Typography Systems'],
    relatedIndustries: ['Distribution & Trading', 'Construction', 'Professional Services'],
    seoTitle: 'Corporate Profile & Pitch Deck Design Dubai | OmnioEdge',
    seoDescription: 'Executive corporate profiles, procurement capability decks, and investor presentations designed for UAE commercial leaders.',
    isPopular: true,
    faqQuestion: 'Do we receive editable formats our internal team can update?',
    faqAnswer: 'Yes. Alongside master print and interactive PDFs, we hand over cleanly structured Figma, PowerPoint, or Keynote templates.'
  },
  {
    slug: 'bilingual-arabic-english-brand-adaptation',
    parentCategory: 'ui-ux-branding',
    title: 'Bilingual Brand Adaptation (English & Arabic Identity)',
    shortDesc: 'Harmonious Arabic calligraphy, typography pairing, and dual-script brand systems.',
    category: 'UI/UX Design & Branding',
    eyebrow: 'PRACTICE 03 / BILINGUAL BRANDING',
    summary: 'Cohesive dual-script brand adaptation—pairing custom English wordmarks and editorial serif/sans systems with balanced, dignified Arabic typography and RTL design architecture.',
    valueProposition: 'Treating Arabic brand identity as an afterthought weakens trust across GCC institutions. True dual-script harmony commands respect in both languages.',
    problemTitle: 'Mismatched Arabic Fonts & Broken RTL Layouts',
    problemSolution: 'We pair optical Arabic type scales, bilingual logotype lockups, and balanced RTL/LTR web layout grids.',
    deliverables: ['Bilingual Wordmark & Logotype Lockups', 'Arabic/English Font Pairing Guidelines', 'Dual-Script Stationery & Digital Standards', 'RTL Web Design System Specs'],
    technologies: ['Glyphs', 'Figma', 'Adobe Illustrator', 'RTL CSS Grid Standards'],
    relatedIndustries: ['Real Estate', 'Government & Semi-Gov', 'Luxury & Jewellery'],
    seoTitle: 'Bilingual Arabic & English Branding Agency Dubai | OmnioEdge',
    seoDescription: 'Dual-script Arabic and English brand identity adaptation, balanced typography pairing, and RTL brand guidelines in Dubai.',
    faqQuestion: 'Can you adapt our existing global brand guidelines for the UAE and Saudi market?',
    faqAnswer: 'Yes. We preserve your international brand equity while crafting respectful, optically matched Arabic logotypes and RTL digital tokens.'
  },
  {
    slug: 'exhibition-event-retail-branding',
    parentCategory: 'ui-ux-branding',
    title: 'Exhibition, Event & Retail Branding (GITEX, Gulfood, Trade Shows)',
    shortDesc: 'Trade show stand graphics, large-format signage, and retail environmental branding.',
    category: 'UI/UX Design & Branding',
    eyebrow: 'PRACTICE 03 / TRADE SHOWS & RETAIL',
    summary: 'High-impact exhibition stand design, environmental retail signage, and trade show lead-capture collateral tailored for major UAE industry shows including GITEX, Gulfood, Arab Health, and Cityscape.',
    valueProposition: 'A trade show booth is wasted capital if passers-by cannot grasp what you do in three seconds or if booth leads fall into untracked business card piles.',
    problemTitle: 'Busy Exhibition Stands Without Lead Attribution',
    problemSolution: 'We combine clear architectural booth signage with QR/NFC digital capture routed straight into your CRM and WhatsApp AI agent.',
    deliverables: ['Exhibition Stand Visual Graphics & Print Specs', 'QR/NFC Instant Lead Capture Microsites', 'Retail Environmental Signage & Packaging Specs', 'Trade Show Pre- and Post-Event Outreach Kits'],
    technologies: ['Adobe Illustrator / InDesign', 'Large-Format Print Preflight', 'NFC/QR CRM Webhooks'],
    relatedIndustries: ['Distribution & Trading', 'Retail & Ecommerce', 'Healthcare'],
    seoTitle: 'GITEX, Gulfood & Exhibition Branding Dubai | OmnioEdge',
    seoDescription: 'Exhibition stand branding, trade show collateral, and digital lead capture systems for GITEX, Gulfood, and Dubai trade events.',
    faqQuestion: 'Do you connect exhibition stand graphics to digital lead tracking?',
    faqAnswer: 'Yes. Every booth display integrates clean QR or NFC touchpoints that capture prospect enquiries directly into your CRM and Monthly Performance Report.'
  },
  {
    slug: 'founder-thought-leadership-linkedin',
    parentCategory: 'ui-ux-branding',
    title: 'Founder Thought-Leadership & LinkedIn Ghostwriting',
    shortDesc: 'Authoritative executive narratives built from real commercial insights—zero AI fluff.',
    category: 'UI/UX Design & Branding',
    eyebrow: 'PRACTICE 03 / EXECUTIVE AUTHORITY',
    summary: 'Senior editorial ghostwriting and LinkedIn positioning for UAE founders and C-suite leaders—turning real commercial experience into calm, authoritative commentary that pre-sells enterprise buyers.',
    valueProposition: 'Generic agency posts erode executive stature. Buyers want to read the authentic commercial perspective of the founder they will sit across from.',
    problemTitle: 'Silent Executive Profiles or Cringeworthy Automated Posts',
    problemSolution: 'Through brief structured interviews, we write sharp, British English industry teardowns that sound unmistakably like you.',
    deliverables: ['Executive LinkedIn Profile Overhaul', 'Monthly Interview-Led Editorial Pillars', 'Long-Form Sector Articles & Teardowns', 'Inbound DM-to-Audit Conversion Routing'],
    technologies: ['LinkedIn', 'Editorial Workflows', 'Trace Attribution Links'],
    relatedIndustries: ['Professional Services', 'Financial Services', 'Technology'],
    seoTitle: 'Founder Thought Leadership & LinkedIn Ghostwriting UAE | OmnioEdge',
    seoDescription: 'Authentic founder LinkedIn ghostwriting and executive positioning in Dubai—written from real interviews with zero generic AI fluff.',
    faqQuestion: 'How much time does the founder need to commit each month?',
    faqAnswer: 'Just one structured 45-minute conversation per month. We extract your real operator insights and handle drafting, editing, and publishing schedules.'
  },
  {
    slug: 'commercial-video-product-reels',
    parentCategory: 'ui-ux-branding',
    title: 'Short-Form Commercial Video & Product Reels',
    shortDesc: 'Crisp product showcases, founder explainers, and paid creative assets filmed in Dubai.',
    category: 'UI/UX Design & Branding',
    eyebrow: 'PRACTICE 03 / VIDEO PRODUCTION',
    summary: 'Commercial product reels, founder manifesto films, and conversion-focused video ads produced in Dubai—engineered specifically for landing pages, Meta/TikTok performance campaigns, and investor briefings.',
    valueProposition: 'Visual proof lowers buyer hesitation immediately. Sharp, purposeful product and leadership video converts far better than static stock imagery.',
    problemTitle: 'Expensive Brand Videos With Zero Commercial Conversion',
    problemSolution: 'We script every frame around buyer objections, product mechanics, and clear calls to action ready for multi-format deployment.',
    deliverables: ['Commercial Storyboard & Objection Scripting', 'On-Site Dubai Studio or Facility Shoot', '4K Flagship Site Cuts + 9:16 Vertical Ad Reels', 'Subtitled English & Arabic Versions'],
    technologies: ['Cinema 4K Production', 'DaVinci Resolve Colour Grading', 'Multi-Aspect Ad Cutdowns'],
    relatedIndustries: ['Retail & Ecommerce', 'Luxury & Jewellery', 'Manufacturing'],
    seoTitle: 'Commercial Video & Product Reels Production Dubai | OmnioEdge',
    seoDescription: 'Commercial product video, founder films, and high-converting social ad reels produced in Dubai for brands and B2B leaders.',
    faqQuestion: 'Can you deliver both landscape website videos and vertical Meta/TikTok ad cuts from one shoot?',
    faqAnswer: 'Yes. Every production day is planned to yield master 16:9 web/presentation assets alongside multiple 9:16 conversion ad variations.'
  },

  // =========================================================================
  // 04. DATA, AI & TECHNOLOGY ADDITIONS
  // =========================================================================
  {
    slug: 'power-bi-looker-executive-dashboards',
    parentCategory: 'mobile-apps-software',
    title: 'Power BI, Looker Studio & Executive Analytics Dashboards',
    shortDesc: 'Power BI consultant Dubai unifying live sales, inventory, and ad spend reporting.',
    category: 'Software Development & Automation',
    eyebrow: 'PRACTICE 04 / BUSINESS INTELLIGENCE',
    summary: 'Led by senior Power BI consultant capacity in Dubai, we architect executive analytics dashboards across Power BI and Looker Studio—reconciling marketing spend, CRM pipeline, ERP inventory, and true net margin.',
    valueProposition: 'Making commercial decisions on delayed spreadsheets or biased ad platform dashboards leaks capital. One trusted daily command view aligns leadership.',
    problemTitle: 'Conflicting Numbers Across Marketing, CRM & Finance',
    problemSolution: 'We automate clean ETL pipelines joining GA4, ad accounts, CRM, and Odoo/Zoho Books into reconciled Power BI models.',
    deliverables: ['Custom Power BI / Looker Studio Workspace', 'Automated Marketing-to-Margin Data Model', 'Executive Mobile & Desktop Scorecards', 'Automated Monthly Performance Report Scheduling'],
    technologies: ['Microsoft Power BI', 'Google Looker Studio', 'BigQuery', 'SQL / Python ETL'],
    relatedIndustries: ['Retail & Ecommerce', 'Distribution & Trading', 'Financial Services'],
    seoTitle: 'Power BI Consultant Dubai & Analytics Dashboards | OmnioEdge',
    seoDescription: 'Senior Power BI consultant in Dubai and Looker Studio dashboard engineering connecting ERP, CRM, and marketing ROI.',
    isPopular: true,
    faqQuestion: 'Can Power BI combine our Odoo or Zoho ERP data directly with Meta and Google Ads spend?',
    faqAnswer: 'Yes. We build automated connectors that blend accounting/ERP order records with ad spend and website analytics so you see verified net margin daily.'
  },
  {
    slug: 'whatsapp-ai-sales-support-agents',
    parentCategory: 'mobile-apps-software',
    title: 'WhatsApp Chatbot UAE',
    shortDesc: 'Source-grounded WhatsApp and web AI chatbots with fast human handover and CRM booking.',
    category: 'Software Development & Automation',
    eyebrow: 'PRACTICE 04 / WHATSAPP & WEB AI CHATBOTS',
    summary: 'WhatsApp Chatbot UAE built on official WhatsApp Business API and grounded strictly in your approved price lists, FAQs, and policies — answering buyer questions in English and Arabic, qualifying intent, and handing off cleanly to your team.',
    valueProposition: 'UAE buyers expect quick, accurate replies on WhatsApp even outside office hours. A source-grounded chatbot answers common questions cleanly, stays inside your brand voice, and hands complex or high-value enquiries straight to a human with full context.',
    problemTitle: 'Unanswered Enquiries During Evening & Weekend Peak Hours',
    problemSolution: 'Our WhatsApp and web chatbots respond within seconds from your approved documents only, capture key details, and route warm enquiries directly into Odoo, Zoho, HubSpot, or your sales team WhatsApp.',
    deliverables: ['Official WhatsApp Business API & Web Chat Setup', 'Interactive Flow Preview & Brand-Voice Calibration', 'Source-Grounded RAG Guardrails (Approved Docs Only)', 'Human Handover Rules & CRM Booking Sync'],
    technologies: ['WhatsApp Business API', 'OpenAI / Claude APIs', 'Voice AI Pipelines', 'Vector RAG', 'CRM Webhooks'],
    relatedIndustries: ['Retail & Ecommerce', 'Real Estate', 'Consultants & Advisory', 'Distribution & Trading'],
    seoTitle: 'WhatsApp Chatbot UAE | AI Sales & Support Agents — OmnioEdge',
    seoDescription: 'WhatsApp Chatbot UAE built on official Meta Business API. Source-grounded answers from approved docs, brand-voice tuning, and clean human handover.',
    isPopular: true,
    faqQuestion: 'Will the AI chatbot or voice agent invent pricing or policy answers?',
    faqAnswer: 'No. We enforce strict Retrieval-Augmented Generation (RAG) guardrails so your AI chatbot only references approved documents and pricing matrices, escalating edge cases smoothly to human staff.'
  },
  {
    slug: 'ai-voice-agents-call-qualification',
    parentCategory: 'mobile-apps-software',
    title: 'AI Voice Agents & Inbound Call Qualification',
    shortDesc: 'Natural Arabic & English conversational voice AI for inbound qualification and booking.',
    category: 'Software Development & Automation',
    eyebrow: 'PRACTICE 04 / VOICE AI',
    summary: 'Low-latency AI voice agents capable of handling simultaneous inbound customer calls, qualifying enquiries naturally in English or Arabic, scheduling appointments, and logging structured transcripts straight to your CRM.',
    valueProposition: 'Missed phone calls represent lost revenue. Conversational voice AI ensures every caller receives immediate, courteous attention without staffing round-the-clock call centres.',
    problemTitle: 'Unanswered Inbound Calls & High Reception Overhead',
    problemSolution: 'Engineered alongside our partner Insighto.ai, we deploy sub-second conversational voice agents integrated directly into your telephony and booking systems.',
    deliverables: ['Inbound AI Voice Reception & Routing Agent', 'Bilingual Pronunciation & Dialect Tuning', 'Automated Calendar & CRM Ticket Sync', 'Full Call Recording & Summary Transcripts'],
    technologies: ['Insighto.ai Architecture', 'SIP Telephony Integration', 'Low-Latency Voice LLMs', 'CRM APIs'],
    relatedIndustries: ['Healthcare', 'Real Estate', 'Automotive', 'Hospitality'],
    seoTitle: 'AI Voice Agents & Call Qualification Dubai UAE | OmnioEdge',
    seoDescription: 'Bilingual AI voice agents in Dubai handling inbound call qualification, appointment booking, and instant CRM transcription.',
    faqQuestion: 'Who builds and maintains your voice AI infrastructure?',
    faqAnswer: 'OmnioEdge scopes, governs, and integrates the conversational workflow under one agreement, partnering openly with Insighto.ai for specialist low-latency voice models.'
  },
  {
    slug: 'crm-implementation-odoo-zoho-hubspot',
    parentCategory: 'mobile-apps-software',
    title: 'CRM Implementation & Architecture (Odoo, Zoho, HubSpot, Salesforce)',
    shortDesc: 'End-to-end CRM setup, pipeline design, lead attribution, and sales automation.',
    category: 'Software Development & Automation',
    eyebrow: 'PRACTICE 04 / CRM ARCHITECTURE',
    summary: 'Practical CRM architecture and deployment across Odoo, Zoho CRM, HubSpot, and Salesforce—built around real sales workflows so teams actually use the system and management trusts pipeline forecasts.',
    valueProposition: 'Most CRM failures stem from over-engineered fields that sales teams ignore. We build clean, automated pipelines tied directly to ad and search attribution.',
    problemTitle: 'Unused CRMs & Unattributed Sales Pipelines',
    problemSolution: 'We automate website form capture, WhatsApp conversation logging, deal stage hygiene, and closed-won revenue attribution.',
    deliverables: ['Custom Pipeline & Deal Stage Architecture', 'Website, WhatsApp & Email Sync', 'Automated Lead Scoring & Routing Rules', 'Sales Team Onboarding & Trace Dashboard'],
    technologies: ['Odoo CRM', 'Zoho CRM', 'HubSpot', 'Salesforce', 'API Webhooks'],
    relatedIndustries: ['Distribution & Trading', 'Real Estate', 'Professional Services'],
    seoTitle: 'Odoo, Zoho & HubSpot CRM Implementation Dubai | OmnioEdge',
    seoDescription: 'Commercial CRM implementation in Dubai across Odoo, Zoho, HubSpot, and Salesforce with automated WhatsApp and attribution tracking.',
    isPopular: true,
    faqQuestion: 'Which CRM do you recommend for UAE SMEs?',
    faqAnswer: 'We remain vendor-neutral. Odoo and Zoho CRM suit trading and inventory-heavy UAE businesses closely tied to accounting, while HubSpot excels for structured B2B marketing pipelines.'
  },
  {
    slug: 'erp-accounting-marketplace-integrations',
    parentCategory: 'mobile-apps-software',
    title: 'ERP, Accounting & Marketplace Integrations (Zoho Books, Odoo, SAP, Noon, Amazon)',
    shortDesc: 'Bi-directional order, VAT invoice, and inventory sync across ERPs and GCC marketplaces.',
    category: 'Software Development & Automation',
    eyebrow: 'PRACTICE 04 / ERP & MARKETPLACE SYNC',
    summary: 'Reliable API middleware integrating Zoho Books, Odoo, SAP, or Microsoft Dynamics directly with your Shopify store, Amazon.ae, Noon, and UAE logistics couriers.',
    valueProposition: 'Manual invoice re-keying and overselling out-of-stock SKUs across Noon and Amazon cripple operational margins. Automated sync eliminates clerical friction.',
    problemTitle: 'Inventory Overselling & Manual VAT Accounting Entry',
    problemSolution: 'Real-time event queues keep warehouse stock counts, UAE VAT-compliant tax invoices, and marketplace order statuses reconciled automatically.',
    deliverables: ['Bi-Directional Stock & Order Middleware', 'UAE VAT Invoice Generation Hooks', 'Amazon SP-API & Noon Seller Sync', 'Courier Waybill & Tracking Automation'],
    technologies: ['Odoo API', 'Zoho Books API', 'SAP Business One', 'Amazon SP-API', 'Shopify Plus'],
    relatedIndustries: ['Retail & Ecommerce', 'Distribution & Trading', 'Manufacturing'],
    seoTitle: 'Odoo, Zoho Books, Noon & Amazon Integration Dubai | OmnioEdge',
    seoDescription: 'Automated ERP, Zoho Books, Odoo, and SAP integrations connecting Shopify, Amazon.ae, Noon, and UAE couriers in real time.',
    faqQuestion: 'Can you prevent overselling when we sell on Shopify, Amazon.ae, and Noon simultaneously?',
    faqAnswer: 'Yes. Our middleware updates central inventory counts across every sales channel within seconds whenever an order or return is recorded.'
  },
  {
    slug: 'data-engineering-etl-internal-portals',
    parentCategory: 'mobile-apps-software',
    title: 'Data Engineering, ETL Pipelines & Custom Internal Portals',
    shortDesc: 'Centralised data warehouses, automated ETL pipelines, and proprietary operational software.',
    category: 'Software Development & Automation',
    eyebrow: 'PRACTICE 04 / DATA ENGINEERING',
    summary: 'Enterprise data engineering, cloud data warehouses, automated ETL pipelines, and custom internal operations portals—delivered with named specialist data partner Algoscale under single-point governance.',
    valueProposition: 'Fragmented Excel exports break down as transaction volumes scale. Structured cloud data foundations allow clean reporting, demand forecasting, and AI readiness.',
    problemTitle: 'Trapped Legacy Data & Brittle Manual Spreadsheets',
    problemSolution: 'We extract, cleanse, and unify disparate operational databases into a single reliable cloud warehouse powering internal tools and BI.',
    deliverables: ['Automated Cloud ETL Pipelines', 'Centralised Data Warehouse Architecture', 'Custom Internal Operations & Approval Portals', 'Complete Documentation & Data Governance'],
    technologies: ['Python', 'PostgreSQL / BigQuery', 'Apache Airflow', 'React / TypeScript', 'Algoscale Partner Delivery'],
    relatedIndustries: ['Logistics', 'Financial Services', 'Manufacturing', 'Healthcare'],
    seoTitle: 'Data Engineering, ETL & Custom Portals Dubai UAE | OmnioEdge',
    seoDescription: 'Enterprise data engineering, cloud ETL pipelines, and custom internal portals in the UAE delivered under fixed written scope.',
    faqQuestion: 'Who executes specialist data engineering and complex ETL builds?',
    faqAnswer: 'All architecture is governed directly by Seemant and OmnioEdge, with specialist data engineering delivered transparently alongside our named technical partner Algoscale under one fixed agreement.'
  },
  // =========================================================================
  // ADDITIONAL STANDALONE MARKETING, STUDIO & BRANDING CAPABILITIES
  // =========================================================================
  {
    slug: 'social-media-marketing',
    parentCategory: 'digital-marketing-seo',
    title: 'Social Media Marketing & Executive Account Management',
    shortDesc: 'Consistent editorial content systems, bilingual UAE social publishing, and community conversion.',
    category: 'Digital Marketing & SEO',
    eyebrow: 'PRACTICE 02 / SOCIAL MEDIA MARKETING',
    summary: 'Structured social media marketing and executive channel governance across LinkedIn, Instagram, TikTok, and X for UAE brands—pairing clear commercial positioning with bilingual English/Arabic publishing and measurable funnel attribution.',
    valueProposition: 'Random posting chases vanity impressions without building authority. We run disciplined editorial calendars anchored to buyer education and direct inquiry capture.',
    problemTitle: 'Generic Templates & Unmeasured Social Retainers',
    problemSolution: 'Every content pillar maps to product margin, buyer objections, and direct CRM attribution inside your Monthly Performance Report.',
    deliverables: ['Monthly Bilingual Editorial Calendar', 'Platform-Native Reels, Carousels & LinkedIn Posts', 'Community Management & DM Qualification SOPs', 'Channel-Level Inquiry & Pipeline Attribution'],
    technologies: ['Instagram & Meta Business Suite', 'LinkedIn Company & Founder Workflows', 'TikTok Creative Studio', 'Trace CRM Tagging'],
    relatedIndustries: ['Retail & Ecommerce', 'Luxury & Jewellery', 'Real Estate', 'Professional Services'],
    seoTitle: 'Social Media Marketing Agency Dubai UAE | OmnioEdge',
    seoDescription: 'Commercial social media marketing in Dubai and the UAE connecting executive storytelling and bilingual content directly to qualified leads.',
    isPopular: true,
    faqQuestion: 'How do you connect social media activity to actual business inquiries?',
    faqAnswer: 'Every campaign pairs platform-native storytelling with tracked landing pathways and conversational DM/WhatsApp handoffs logged inside your Monthly Performance Report.'
  },
  {
    slug: 'product-photography-studio',
    parentCategory: 'ui-ux-branding',
    title: 'Commercial Product Photography & Studio Shoots',
    shortDesc: 'High-resolution e-commerce packshots, jewellery macro shoots, and campaign art direction in Dubai.',
    category: 'UI/UX Design & Branding',
    eyebrow: 'PRACTICE 03 / STUDIO PHOTOGRAPHY',
    summary: 'Bespoke commercial product photography and visual art direction in Dubai for luxury retail, jewellery, beauty, FMCG, and D2C brands—engineered to lift storefront trust, reduce product returns, and feed digital storefronts.',
    valueProposition: 'Stock mockups destroy luxury pricing power before a shopper reads a word. Tactile, colour-accurate studio photography raises conversion across PDPs and marketplaces.',
    problemTitle: 'Inconsistent Lighting & Low-Trust Product Presentation',
    problemSolution: 'We direct studio shoots with strict shadow, colour, and crop specifications ready for Shopify Plus, Amazon.ae, Noon, and print catalogues.',
    deliverables: ['Full E-Commerce Packshot & Hero Gallery Suite', 'Macro Luxury, Jewellery & Packaging Imagery', 'Editorial Lifestyle Scene Direction (Dubai Studio)', 'WebP/AVIF & Print CMYK Master Deliverables'],
    technologies: ['Medium-Format Studio Lighting', 'Colour-Calibrated Capture', 'Shopify PDP Optimization', 'Adobe Lightroom & Photoshop'],
    relatedIndustries: ['Luxury & Jewellery', 'Retail & Ecommerce', 'Fashion & Beauty', 'Food & Beverage'],
    seoTitle: 'Commercial Product Photography Dubai UAE | OmnioEdge',
    seoDescription: 'Bespoke e-commerce product photography, jewellery shoots, and editorial art direction in Dubai tailored for conversion.',
    faqQuestion: 'Do we receive full commercial licensing and uncompressed master files?',
    faqAnswer: 'Yes. You own full commercial rights to all edited web-ready assets, social crops, and print masters with zero ongoing royalty restrictions.'
  },
  {
    slug: 'outdoor-promotional-branding',
    parentCategory: 'ui-ux-branding',
    title: 'Outdoor, Signage & Promotional Branding',
    shortDesc: 'Out-of-home billboards, luxury packaging systems, showroom wayfinding, and corporate promotional kits.',
    category: 'UI/UX Design & Branding',
    eyebrow: 'PRACTICE 03 / OUTDOOR & PROMOTIONAL BRANDING',
    summary: 'Cohesive physical brand expression across Dubai and the GCC—covering outdoor OOH billboard creative, showroom signage and wayfinding, custom luxury packaging, and executive corporate gifting programmes.',
    valueProposition: 'When physical signage, packaging, and digital storefront speak different visual languages, buyer confidence fractures. Unified branding turns every physical touchpoint into authority.',
    problemTitle: 'Fragmented Print Vendors & Off-Brand Physical Materials',
    problemSolution: 'We supply print-ready artwork specifications, structural dielines, and vendor supervision aligned strictly to your digital design system.',
    deliverables: ['OOH Billboard & Fleet Livery Visual Systems', 'Showroom Wayfinding & Fascia Signage Specs', 'Structural Luxury Packaging & Unboxing Dielines', 'Corporate Gifting & Trade Promotional Kits'],
    technologies: ['Print Production Preflight', 'Structural CAD Dielines', 'Bilingual Arabic/English Typography', 'DM / RTA Layout Compliance'],
    relatedIndustries: ['Real Estate', 'Retail & Ecommerce', 'Luxury & Jewellery', 'Distribution & Trading'],
    seoTitle: 'Outdoor, Signage & Promotional Branding Dubai UAE | OmnioEdge',
    seoDescription: 'Outdoor OOH creative, showroom signage, luxury packaging, and promotional branding in Dubai aligned to corporate identity standards.',
    faqQuestion: 'Do you coordinate final print proofs with UAE signage and packaging suppliers?',
    faqAnswer: 'Yes. We prepare press-ready bilingual artwork, verify Pantone/CMYK proofing tolerances, and inspect physical samples prior to production run sign-off.'
  }
];

export const expandedDetailedServices: Record<string, ServiceData> = Object.fromEntries(
  expandedSpecs.map((spec) => [spec.slug, buildCapability(spec)])
);

export const additionalDivisionServices: Record<string, ServiceSummary[]> = {
  'web-design-development': expandedSpecs
    .filter((s) => s.parentCategory === 'web-design-development')
    .map((s) => ({ slug: s.slug, name: s.title, shortDesc: s.shortDesc, isPopular: s.isPopular })),
  'ecommerce-development': expandedSpecs
    .filter((s) => s.parentCategory === 'ecommerce-development')
    .map((s) => ({ slug: s.slug, name: s.title, shortDesc: s.shortDesc, isPopular: s.isPopular })),
  'hosting-cloud-care': expandedSpecs
    .filter((s) => s.parentCategory === 'hosting-cloud-care')
    .map((s) => ({ slug: s.slug, name: s.title, shortDesc: s.shortDesc, isPopular: s.isPopular })),
  'digital-marketing-seo': expandedSpecs
    .filter((s) => s.parentCategory === 'digital-marketing-seo')
    .map((s) => ({ slug: s.slug, name: s.title, shortDesc: s.shortDesc, isPopular: s.isPopular })),
  'ui-ux-branding': expandedSpecs
    .filter((s) => s.parentCategory === 'ui-ux-branding')
    .map((s) => ({ slug: s.slug, name: s.title, shortDesc: s.shortDesc, isPopular: s.isPopular })),
  'mobile-apps-software': expandedSpecs
    .filter((s) => s.parentCategory === 'mobile-apps-software')
    .map((s) => ({ slug: s.slug, name: s.title, shortDesc: s.shortDesc, isPopular: s.isPopular })),
};

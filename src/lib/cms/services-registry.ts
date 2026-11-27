import type { ServiceDivisionData, ServiceData } from '../../types/content';
import { expandedDetailedServices, additionalDivisionServices } from './capabilities-expansion';

export const serviceDivisionsData: Record<string, ServiceDivisionData> = {
  'ui-ux-branding': {
    number: '01',
    slug: 'ui-ux-branding',
    title: 'UI/UX Design & Branding',
    shortTitle: 'Design & Branding',
    tagline: 'Distinctive Visual Identity & Conversion-Focused Interfaces',
    description: 'As a brand strategy agency in Dubai focused on corporate brand positioning in the UAE, we help ambitious brands articulate who they are and design digital product experiences that convert visitors into loyal clients.',
    marketContext: 'In crowded regional markets across Dubai and Abu Dhabi, generic templates erode trust. We establish clear corporate brand positioning in the UAE, bespoke guidelines, and tactile user journeys.',
    keyDeliverables: [
      'Comprehensive Brand Identity & Guidelines',
      'Figma Design Systems & Shared Component Libraries',
      'High-Fidelity Wireframes & Interactive Prototypes',
      'Responsive Mobile & Web UI/UX Interfaces',
      'Accessibility Audits & Typography Hierarchies',
    ],
    technologies: ['Figma', 'Tokens Studio', 'Adobe Creative Cloud', 'Protopie', 'WCAG 2.1 AAA'],
    relatedIndustries: ['Real Estate', 'Luxury & Lifestyle', 'Healthcare', 'FinTech'],
    faqs: [
      {
        question: 'Do you design custom brand identities or use pre-made kits?',
        answer: 'Every identity is designed from first principles. We study your competitive landscape, target buyers, and strategic goals to create an original visual identity system that stands out.'
      },
      {
        question: 'How do you ensure the UI designs translate smoothly into code?',
        answer: 'We design using production-ready design tokens that map 1:1 with frontend CSS variables, Tailwind tokens, and component props, preventing visual discrepancies during development.'
      },
      {
        question: 'What deliverables do we receive at the end of a branding project?',
        answer: 'You receive vector logo suites, color palettes with contrast ratios, responsive typography scales, design system documentation, and all master Figma source files.'
      }
    ],
    ctaText: 'Start a Design & Branding Project',
    services: [
      { slug: 'ui-ux-design', name: 'UI/UX Design & Product Interfaces', shortDesc: 'Intuitive user research, wireframing, and responsive UI design tuned for conversion.', isPopular: true },
      { slug: 'brand-identity-design', name: 'Brand Strategy & Identity Design', shortDesc: 'Bespoke logos, color systems, and comprehensive brand guidelines that establish prestige.', isPopular: true },
      { slug: 'product-design', name: 'Digital Product Design & Systems', shortDesc: 'End-to-end web app interfaces, interaction patterns, and scalable design token libraries.' },
      { slug: 'wireframing-prototyping', name: 'Wireframing & Interactive Prototyping', shortDesc: 'Clickable high-fidelity Figma prototypes for user validation and executive alignment.' },
    ],
    seo: {
      title: 'Brand Strategy Agency Dubai & Positioning UAE | OmnioEdge',
      description: 'Senior brand strategy agency in Dubai shaping corporate brand positioning in the UAE, bespoke visual identities, and conversion-focused UI/UX.'
    }
  },

  'web-design-development': {
    number: '02',
    slug: 'web-design-development',
    title: 'Web Design & Development',
    shortTitle: 'Web Development',
    tagline: 'High-Performance Corporate Flagships & Web Platforms',
    description: 'Operating as a senior web design agency in Dubai and custom website development company in Dubai, we engineer corporate websites on modern decoupled frameworks with sub-second load times and clean governance.',
    marketContext: 'Sluggish, template-heavy websites lose qualified enterprise leads before the page loads. As a specialist web design agency in Dubai, we build digital flagships that convert consistently.',
    keyDeliverables: [
      'Custom Corporate Website Architecture',
      'Headless CMS Integration (Storyblok / WordPress / Webflow)',
      'Sub-Second Global Edge Delivery (Cloudflare CDN)',
      'Core Web Vitals Optimization (100/100 PageSpeed)',
      'Semantic SEO Markup & Clean Schema Integration',
    ],
    technologies: ['Astro', 'TypeScript', 'Tailwind CSS', 'Storyblok CMS', 'WordPress Headless', 'Cloudflare Workers'],
    relatedIndustries: ['Corporate Services', 'Industrial & Logistics', 'Legal & Advisory', 'Education'],
    faqs: [
      {
        question: 'Why does OmnioEdge emphasize headless and modern decoupled web stacks?',
        answer: 'Decoupled frameworks like Astro and headless CMS eliminate bloated plugins, deliver sub-second global page loads, ensure top Core Web Vitals scores, and make the website vastly more secure against attacks.'
      },
      {
        question: 'Can our internal marketing team easily edit pages without developer support?',
        answer: 'Yes. We configure visual headless CMS editors (like Storyblok) with reusable content blocks so your team can publish pages, adjust copy, and add case studies with zero technical friction.'
      },
      {
        question: 'How do you handle website migrations from legacy platforms?',
        answer: 'We run comprehensive pre-migration audits, preserve 100% of existing search rankings through 1:1 301 redirect mappings, and conduct rigorous QA before domain cutover.'
      }
    ],
    ctaText: 'Discuss Your Corporate Web Project',
    services: [
      { slug: 'custom-website-development', name: 'Custom Corporate Website Development', shortDesc: 'Bespoke corporate digital flagships engineered for speed, authority, and lead capture.', isPopular: true },
      { slug: 'enterprise-web-portals', name: 'Enterprise Web Portals & Platforms', shortDesc: 'Scalable corporate portals with custom authentication, role permissions, and ERP sync.', isPopular: true },
      { slug: 'headless-cms-development', name: 'Headless CMS Architecture', shortDesc: 'Decoupled content architecture on Storyblok, WordPress, or Webflow with visual editing.' },
      { slug: 'website-redesign', name: 'Website Redesign & Modernisation', shortDesc: 'Transforming legacy, low-converting websites into cutting-edge digital flagships.' },
      { slug: 'landing-page-systems', name: 'High-Conversion Landing Page Systems', shortDesc: 'Modular, fast-loading landing pages designed to maximize paid campaign ROI.' },
    ],
    seo: {
      title: 'Web Design Agency & Website Development Dubai | OmnioEdge',
      description: 'Senior web design agency in Dubai and custom website development company building fast corporate digital flagships aligned to revenue growth.'
    }
  },

  'ecommerce-development': {
    number: '03',
    slug: 'ecommerce-development',
    title: 'E-Commerce Development',
    shortTitle: 'E-Commerce',
    tagline: 'High-Velocity Digital Storefronts Built for Revenue Scale',
    description: 'An ecommerce development company in Dubai delivering bespoke ecommerce website development on Shopify Plus, WooCommerce, and headless stacks engineered for mobile checkout speed and multi-currency UAE/GCC sales.',
    marketContext: 'Every millisecond of checkout delay erodes customer conversion. As a specialised ecommerce development company in Dubai, we eliminate checkout friction and unite storefront performance with contribution margin.',
    keyDeliverables: [
      'Shopify Plus & Custom Theme Architecture',
      'Headless Storefronts with Sub-Second Checkout',
      'Payment Gateway Integration (Stripe, Apple Pay, Tabby, Tamara)',
      'ERP, WMS & Inventory Synchronisation',
      'Conversion Rate Optimisation & Upsell Engines',
    ],
    technologies: ['Shopify Plus', 'WooCommerce', 'Hydrogen', 'Stripe API', 'Klaviyo', 'Algolia Search'],
    relatedIndustries: ['Retail & Consumer Goods', 'E-Commerce Brands', 'Luxury & Jewellery', 'Food & Beverage'],
    faqs: [
      {
        question: 'Do you build on Shopify Plus or custom headless stacks?',
        answer: 'We build both. For most high-growth brands, custom Shopify Plus themes provide the optimal mix of speed and simplicity. For enterprise global brands, headless Shopify or custom MACH stacks deliver unmatched flexibility.'
      },
      {
        question: 'How do you handle multi-currency and regional shipping in the GCC & internationally?',
        answer: 'We configure native multi-currency checkout, localized tax compliance, and automated shipping carrier integration (Aramex, DHL, Emirates Post) with real-time tracking.'
      },
      {
        question: 'Can you migrate our existing store from WooCommerce or Magento without losing order history?',
        answer: 'Yes. We run safe data migration pipelines transferring customers, past orders, product catalogs, variant matrixes, and SEO URLs with zero customer downtime.'
      }
    ],
    ctaText: 'Plan Your E-Commerce Store',
    services: [
      { slug: 'shopify-plus-development', name: 'Shopify & Shopify Plus Engineering', shortDesc: 'Custom theme builds, checkout extensions, and scalable Shopify architecture.', isPopular: true },
      { slug: 'headless-ecommerce', name: 'Headless E-Commerce Stacks', shortDesc: 'Decoupled storefronts with sub-second page transitions and custom checkout flows.', isPopular: true },
      { slug: 'woocommerce-development', name: 'Custom WooCommerce Development', shortDesc: 'Tailored WordPress e-commerce solutions with custom extensions and B2B pricing.' },
      { slug: 'ecommerce-conversion-cro', name: 'E-Commerce Conversion Optimisation (CRO)', shortDesc: 'Data-driven funnel audits, checkout friction reduction, and A/B test engineering.' },
    ],
    seo: {
      title: 'Ecommerce Development Company Dubai & Stores | OmnioEdge',
      description: 'Ecommerce development company in Dubai engineering custom ecommerce website development, headless checkouts, and profitable marketplace scale.'
    }
  },

  'mobile-apps-software': {
    number: '04',
    slug: 'mobile-apps-software',
    title: 'Mobile Applications & Software',
    shortTitle: 'Apps & Software',
    tagline: 'Custom Software, Mobile Apps & Enterprise Automation',
    description: 'Combining custom web application development in the UAE, ecommerce app development in Dubai, in-house AI chatbots, Power BI dashboards, and business process automation into reliable enterprise systems.',
    marketContext: 'Off-the-shelf software rarely matches proprietary trading and distribution workflows. Whether acting as a Power BI consultant in Dubai or an AI chatbot development company in the UAE, we build systems that eliminate manual drag.',
    keyDeliverables: [
      'iOS & Android Applications (React Native / Flutter)',
      'Custom SaaS & Web Application Development',
      'Client & B2B Partner Portals',
      'REST & GraphQL API Architecture',
      'Automated Workflow Middleware & System Integrations',
    ],
    technologies: ['React Native', 'Flutter', 'Node.js', 'PostgreSQL', 'Docker', 'AWS / Cloudflare Edge'],
    relatedIndustries: ['Financial Services & FinTech', 'Logistics & Supply Chain', 'Automotive', 'Healthcare'],
    faqs: [
      {
        question: 'Do you develop native iOS/Android or cross-platform applications?',
        answer: 'We specialize in React Native and Flutter, which allow high-performance native compilation across iOS and Android from a single codebase, drastically reducing development cost and maintenance overhead.'
      },
      {
        question: 'How do you handle ongoing maintenance and app store releases?',
        answer: 'We manage the entire app store review and submission process (Apple App Store & Google Play), and provide continuous SLA monitoring for OS updates and API health.'
      },
      {
        question: 'Can you connect the application to our existing ERP or CRM backend?',
        answer: 'Yes. We architect secure REST and GraphQL API gateways that integrate with Salesforce, HubSpot, SAP, Microsoft Dynamics, or proprietary internal databases.'
      }
    ],
    ctaText: 'Discuss Your Software Project',
    services: [
      { slug: 'ios-android-development', name: 'iOS & Android App Development', shortDesc: 'High-performance mobile applications with fluid native animations and offline sync.', isPopular: true },
      { slug: 'custom-saas-software', name: 'Custom SaaS & Web Software', shortDesc: 'Cloud-native software architectures with subscription billing and multi-tenant security.', isPopular: true },
      { slug: 'customer-business-portals', name: 'Client & B2B Partner Portals', shortDesc: 'Secure authenticated dashboards for customer self-service and automated B2B orders.' },
      { slug: 'workflow-api-automation', name: 'API Architecture & Workflow Automation', shortDesc: 'Custom middleware connecting disparate enterprise software into automated pipelines.' },
    ],
    seo: {
      title: 'AI Chatbots, Power BI & App Development Dubai | OmnioEdge',
      description: 'In-house AI chatbot development company in the UAE, Power BI consultant in Dubai, and bespoke business process automation for UAE companies.'
    }
  },

  'digital-marketing-seo': {
    number: '05',
    slug: 'digital-marketing-seo',
    title: 'Digital Marketing & SEO',
    shortTitle: 'Marketing & SEO',
    tagline: 'High-Intent Search Acquisition & Performance Growth',
    description: 'Acting as a commercial SEO agency in Dubai and search engine marketing Dubai partner, we unite technical SEO consulting, local SEO services, B2B LinkedIn acquisition, and AI search optimisation (GEO).',
    marketContext: 'Most agencies in Dubai sell monthly SEO packages built on vanity keyword counts. As an accountable SEO agency in Dubai, we connect search visibility directly to verified sales revenue in our Trace Report.',
    keyDeliverables: [
      'Comprehensive Technical SEO Audits & Remediation',
      'High-Intent Keyword Architecture & Content Strategy',
      'Generative Engine Optimization (ChatGPT, Perplexity, Gemini)',
      'Google Ads & Search PPC Campaign Management',
      'Multi-Touch Attribution & Google Analytics 4 Setup',
    ],
    technologies: ['Google Search Console', 'Ahrefs', 'Semrush', 'Google Tag Manager', 'GA4', 'GEO Schemas'],
    relatedIndustries: ['Real Estate', 'Legal & Professional Services', 'Healthcare', 'B2B SaaS'],
    faqs: [
      {
        question: 'How does your SEO approach differ from traditional marketing agencies?',
        answer: 'We treat SEO as an engineering discipline. We fix Core Web Vitals, restructure information architecture, build deep semantic schema markup, and target commercial-intent search terms rather than useless vanity keywords.'
      },
      {
        question: 'What is Generative Engine Optimization (GEO) and why is it essential?',
        answer: 'Modern buyers use AI search engines (ChatGPT, Google AI Overviews, Perplexity) to discover and evaluate suppliers. We optimize your technical citations, factual entity graphs, and brand authority so AI models recommend your business.'
      },
      {
        question: 'How soon can we expect to see organic search improvements?',
        answer: 'Technical fixes and indexing improvements typically yield initial ranking gains within 4 to 8 weeks, with compounding organic lead growth accelerating between months 3 and 6.'
      }
    ],
    ctaText: 'Request an SEO & Growth Strategy',
    services: [
      { slug: 'technical-seo-audit', name: 'Enterprise Technical SEO & Audits', shortDesc: 'Deep code-level crawls, crawl budget optimization, and Core Web Vitals remediation.', isPopular: true },
      { slug: 'local-international-seo', name: 'Local & Regional Search Authority', shortDesc: 'Dominating high-value regional search queries across UAE, GCC, and international markets.', isPopular: true },
      { slug: 'google-ads-ppc', name: 'Google Ads & Paid Search Management', shortDesc: 'High-intent PPC campaigns designed to capture immediate in-market buyer demand.' },
      { slug: 'geo-ai-search-optimization', name: 'Generative Engine Optimization (GEO)', shortDesc: 'Positioning your brand as the cited authority across ChatGPT, Perplexity, and AI search.' },
    ],
    seo: {
      title: 'SEO Agency in Dubai & Search Marketing UAE | OmnioEdge',
      description: 'Commercial SEO agency in Dubai and search engine marketing partner unifying technical SEO, paid acquisition, and plain-language Trace Reports.'
    }
  },

  'hosting-cloud-care': {
    number: '06',
    slug: 'hosting-cloud-care',
    title: 'Hosting, Cloud & Digital Care',
    shortTitle: 'Cloud & Digital Care',
    tagline: 'Enterprise Edge Hosting, Security & 24/7 Monitoring',
    description: 'We provide managed cloud infrastructure, proactive security hardening, automated backups, and 24/7 technical care. Ensuring your digital platforms remain blazing-fast, secure, and always accessible.',
    marketContext: 'Unmonitored digital assets suffer from silent downtime, plugin vulnerabilities, and slow server response times. We provide continuous technical governance backed by enterprise SLA guarantees.',
    keyDeliverables: [
      'Managed Cloud & Edge CDN Hosting (Cloudflare & AWS)',
      'Automated Daily Off-Site Backups & Disaster Recovery',
      'Proactive Security Hardening, Firewalls & SSL Monitoring',
      '24/7 Real-Time Uptime & Core Web Vitals Tracking',
      'Dedicated Technical SLA & Priority Response Support',
    ],
    technologies: ['Cloudflare Enterprise', 'AWS', 'Fastly', 'Uptime Kuma', 'Datadog', 'Automated CI/CD'],
    relatedIndustries: ['FinTech', 'E-Commerce Brands', 'Government & Semi-Gov', 'Logistics'],
    faqs: [
      {
        question: 'What is included in your Digital Care retainers?',
        answer: 'Every plan includes continuous 24/7 uptime monitoring, automated off-site backups, security patches, regular CMS updates, performance benchmarking, and dedicated monthly developer hours for feature updates.'
      },
      {
        question: 'How do you handle emergency website outages or security incidents?',
        answer: 'Our infrastructure is backed by automated failover systems and real-time alerts. Critical incidents trigger instant partner notification with guaranteed response within our enterprise SLA window.'
      },
      {
        question: 'Can you migrate our hosting to Cloudflare or AWS without downtime?',
        answer: 'Yes. We mirror the production environment, verify SSL certificates and DNS propagation, and perform seamless cutover with zero downtime for your active users.'
      }
    ],
    ctaText: 'Secure Your Digital Platforms',
    services: [
      { slug: 'managed-cloud-edge-hosting', name: 'Managed Cloud & Edge CDN Hosting', shortDesc: 'Ultra-low latency global hosting on Cloudflare Edge and AWS with 99.99% uptime.', isPopular: true },
      { slug: 'website-security-hardening', name: 'Security Audits & Vulnerability Hardening', shortDesc: 'WAF firewall configuration, SSL hardening, DDoS protection, and continuous malware scans.', isPopular: true },
      { slug: 'continuous-digital-care', name: '24/7 Monitoring & SLA Digital Care', shortDesc: 'Proactive maintenance, CMS updates, daily backups, and dedicated priority support.' },
    ],
    seo: {
      title: 'Managed Cloud Hosting & 24/7 Digital Care | OMNIOEDGE',
      description: 'Enterprise Cloudflare edge hosting, web security hardening, disaster recovery backups, and 24/7 technical care.'
    }
  }
};

// =========================================================================
// 24 PRIORITY COMMERCIAL SERVICE DETAIL RECORDS
// =========================================================================

export const detailedServicesData: Record<string, ServiceData> = {
  // -----------------------------------------------------------------------
  // Division 01: UI/UX & Branding
  // -----------------------------------------------------------------------
  'ui-ux-design': {
    slug: 'ui-ux-design',
    parentCategory: 'ui-ux-branding',
    title: 'UI/UX Design & Product Interfaces',
    category: 'UI/UX Design & Branding',
    eyebrow: 'PRACTICE 01 / INTERFACE DESIGN',
    summary: 'We architect intuitive, visually unforgettable digital product interfaces and web experiences. Built from comprehensive user research to eliminate friction, elevate brand stature, and maximize conversion.',
    valueProposition: 'Great UI/UX is not decoration — it is a direct driver of commercial velocity. We design interfaces where users effortlessly find what they need and convert without second-guessing.',
    targetAudience: ['Enterprise Leadership', 'Digital Product Managers', 'Scaling E-Commerce & Tech Companies'],
    problemsSolved: [
      { problem: 'High User Drop-Off & Cart Abandonment', solution: 'We streamline information hierarchy and user flows, removing unnecessary steps that cause prospective buyers to leave.' },
      { problem: 'Dated, Uninspiring Brand Perception', solution: 'We design bespoke editorial interfaces that immediately convey market authority and command premium pricing.' },
      { problem: 'Developer Translation Errors', solution: 'We build production-ready design token systems in Figma that translate 1:1 into CSS variables and component libraries.' }
    ],
    deliverables: [
      'User Personas & Customer Journey Maps',
      'Low & High-Fidelity Wireframes',
      'Interactive Figma Prototypes',
      'Component Design Systems & Design Tokens',
      'WCAG 2.1 AAA Accessibility Guidelines'
    ],
    technologies: ['Figma', 'Tokens Studio', 'Protopie', 'Hotjar', 'Google Analytics 4'],
    process: [
      { phase: 'STAGE 01', title: 'Discover', desc: 'Auditing existing user flows, heatmaps, drop-off points, and competitor interfaces.', output: 'UX Opportunity Audit' },
      { phase: 'STAGE 02', title: 'Define', desc: 'Establishing user personas, core interaction models, and conversion pathways.', output: 'Information Architecture' },
      { phase: 'STAGE 03', title: 'Design', desc: 'Crafting responsive wireframes and high-fidelity screens with bespoke typography.', output: 'Figma Design System' },
      { phase: 'STAGE 04', title: 'Develop', desc: 'Collaborating directly with engineering to ensure pixel-perfect CSS implementation.', output: 'Design Token Spec' },
      { phase: 'STAGE 05', title: 'Launch', desc: 'Conducting usability testing across devices to verify tactile feel and accessibility.', output: 'Pre-Flight QA Verification' },
      { phase: 'STAGE 06', title: 'Optimise', desc: 'Reviewing post-launch behavioral data and iterating for higher conversion yield.', output: 'Quarterly UX Roadmap' },
    ],
    faqs: [
      { question: 'What is the typical timeline for a complete UI/UX design project?', answer: 'Most corporate and product UI/UX engagements range between 4 to 8 weeks depending on the number of unique page templates and workflow complexity.' },
      { question: 'Do you deliver interactive prototypes we can test before development?', answer: 'Yes. Every project includes fully clickable, high-fidelity Figma prototypes so your executive team can experience the product before code is written.' },
      { question: 'How do you ensure accessibility standards?', answer: 'We audit all color pairings for WCAG AAA contrast, ensure comfortable touch target sizing (minimum 44x44px), and structure typography for clean screen-reader parsing.' }
    ],
    relatedServices: ['brand-identity-design', 'custom-website-development', 'product-design'],
    relatedIndustries: ['Real Estate', 'FinTech', 'Healthcare', 'Luxury & Lifestyle'],
    ctaTitle: 'Ready to elevate your digital user experience?',
    ctaButtonText: 'Discuss Your UI/UX Project',
    seo: {
      title: 'UI/UX Design Agency | Product & Web Interfaces | OMNIOEDGE',
      description: 'Bespoke UI/UX design, interactive prototyping, and design systems for enterprise websites and digital products.'
    }
  },

  'brand-identity-design': {
    slug: 'brand-identity-design',
    parentCategory: 'ui-ux-branding',
    title: 'Brand Strategy & Identity Design',
    category: 'UI/UX Design & Branding',
    eyebrow: 'PRACTICE 01 / BRANDING',
    summary: 'We build sovereign brand identities that command instant respect in competitive markets. From strategic brand positioning and bespoke logo craft to comprehensive brand guidelines and tone of voice.',
    valueProposition: 'In crowded industries, commoditization is the greatest threat to margin. We build distinctive brand assets that justify premium pricing and turn customers into advocates.',
    targetAudience: ['Company Founders', 'Marketing Directors', 'Firms Undergoing Rebranding or Market Expansion'],
    problemsSolved: [
      { problem: 'Looking Like Every Other Competitor', solution: 'We reject generic corporate clichés, crafting distinctive logotypes, bespoke typography palettes, and memorable visual signatures.' },
      { problem: 'Inconsistent Marketing Collateral', solution: 'We create exhaustive Brand Books covering print, digital, packaging, and advertising standards.' },
      { problem: 'Weak Emotional Connection with Buyers', solution: 'We develop clear value propositions and editorial messaging frameworks that resonate directly with high-value decision-makers.' }
    ],
    deliverables: ['Primary & Secondary Logo Suites', 'Color Systems & Semantic Contrast Ratios', 'Typography Hierarchy & Font Licensing Guidance', 'Digital & Print Brand Guidelines (PDF & Figma)', 'Social & Marketing Asset Templates'],
    technologies: ['Adobe Illustrator', 'Figma', 'InDesign', 'Glyphs'],
    process: [
      { phase: 'STAGE 01', title: 'Discover', desc: 'Evaluating market positioning, competitor visual cues, and leadership vision.', output: 'Brand Discovery Blueprint' },
      { phase: 'STAGE 02', title: 'Define', desc: 'Articulating brand pillars, tone of voice, and visual creative direction.', output: 'Strategic Positioning Deck' },
      { phase: 'STAGE 03', title: 'Design', desc: 'Designing logotypes, mark options, color palettes, and typographic specimens.', output: 'Brand Concept Presentations' },
      { phase: 'STAGE 04', title: 'Develop', desc: 'Finalizing vector artwork, production assets, and comprehensive brand books.', output: 'Master Asset Library' },
      { phase: 'STAGE 05', title: 'Launch', desc: 'Rolling out the new brand across website flagships, stationery, and digital channels.', output: 'Brand Rollout Kit' },
      { phase: 'STAGE 06', title: 'Optimise', desc: 'Auditing collateral usage and expanding asset libraries as the business grows.', output: 'Ongoing Governance' },
    ],
    faqs: [
      { question: 'What formats will we receive for our new logo?', answer: 'You receive vector files (SVG, EPS, AI) for infinite scaling, plus optimized PNG, WebP, and favicon packages in dark, light, and monochrome variants.' },
      { question: 'Do you provide brand copywriting and tone of voice guidelines?', answer: 'Yes. Our brand books include clear narrative guidelines, elevator pitches, headline formulas, and sample messaging dos and don’ts.' }
    ],
    relatedServices: ['ui-ux-design', 'custom-website-development', 'product-design'],
    relatedIndustries: ['Luxury & Lifestyle', 'Corporate Services', 'Legal & Advisory', 'Hospitality'],
    ctaTitle: 'Ready to build a defensible, authoritative brand?',
    ctaButtonText: 'Start Brand Discovery',
    seo: {
      title: 'Brand Identity & Strategy Design Agency | OMNIOEDGE',
      description: 'Strategic branding, bespoke logo design, and complete visual identity systems for international commercial leaders.'
    }
  },

  'product-design': {
    slug: 'product-design',
    parentCategory: 'ui-ux-branding',
    title: 'Digital Product Design & Systems',
    category: 'UI/UX Design & Branding',
    eyebrow: 'PRACTICE 01 / PRODUCT DESIGN',
    summary: 'We design complex SaaS applications, enterprise dashboards, and mobile software experiences that make high-volume operational tasks intuitive and enjoyable.',
    valueProposition: 'Product adoption fails when interfaces are cluttered and workflows are confusing. We turn complex data structures into streamlined, actionable user interfaces.',
    targetAudience: ['SaaS Founders', 'Chief Technology Officers', 'Enterprise Product Teams'],
    problemsSolved: [
      { problem: 'High User Churn During Product Onboarding', solution: 'We design frictionless onboarding pathways and in-app empty states that guide users to immediate value.' },
      { problem: 'Fragmented UI Inconsistencies', solution: 'We build rigorous component libraries that ensure consistency across hundreds of views and edge states.' }
    ],
    deliverables: ['Multi-State Component Libraries', 'User Onboarding Flow Architecture', 'Complex Table & Data Visualization UI', 'Micro-Interaction Choreography'],
    technologies: ['Figma', 'Tokens Studio', 'ChartJS UI Specs', 'Storybook UI'],
    process: [
      { phase: 'STAGE 01', title: 'Discover', desc: 'Mapping user mental models, technical constraints, and data flows.', output: 'Product Requirement Map' },
      { phase: 'STAGE 02', title: 'Define', desc: 'Structuring data hierarchies, navigation schemas, and permission models.', output: 'Product Architecture' },
      { phase: 'STAGE 03', title: 'Design', desc: 'Building high-fidelity product screens with responsive container queries.', output: 'Design System Library' },
      { phase: 'STAGE 04', title: 'Develop', desc: 'Handing off inspectable component specs directly to frontend engineers.', output: 'Interactive Component Specs' },
      { phase: 'STAGE 05', title: 'Launch', desc: 'Conducting beta user testing and measuring task completion times.', output: 'Usability Audit Report' },
      { phase: 'STAGE 06', title: 'Optimise', desc: 'Refining interface telemetry and optimizing high-frequency workflows.', output: 'Feature Iteration Sprints' },
    ],
    faqs: [
      { question: 'How do you handle complex data visualization and dashboard design?', answer: 'We prioritize information hierarchy, using clear typographic metrics, high-contrast chart palettes, and customizable filtering systems.' }
    ],
    relatedServices: ['ui-ux-design', 'custom-saas-software', 'wireframing-prototyping'],
    relatedIndustries: ['FinTech', 'Logistics & Supply Chain', 'Healthcare'],
    ctaTitle: 'Build a digital product users love to use every day.',
    ctaButtonText: 'Plan Your Product Design',
    seo: {
      title: 'Digital Product Design & SaaS Interface Agency | OMNIOEDGE',
      description: 'End-to-end digital product design, enterprise dashboard UI, and scalable design systems for SaaS platforms.'
    }
  },

  'wireframing-prototyping': {
    slug: 'wireframing-prototyping',
    parentCategory: 'ui-ux-branding',
    title: 'Wireframing & Interactive Prototyping',
    category: 'UI/UX Design & Branding',
    eyebrow: 'PRACTICE 01 / PROTOTYPING',
    summary: 'Validate your digital concepts before investing in code. We build interactive, clickable prototypes that simulate realistic user journeys for stakeholder alignment and buyer testing.',
    valueProposition: 'Changing code mid-development costs 10x more than refining a prototype. We de-risk your investment by testing workflows and gathering feedback early.',
    targetAudience: ['Product Managers', 'Startup Founders', 'Innovation & R&D Teams'],
    problemsSolved: [
      { problem: 'Uncertainty on Product Feasibility', solution: 'We build interactive click-through prototypes that test real workflows before writing a single line of code.' },
      { problem: 'Internal Stakeholder Misalignment', solution: 'We provide an executive visual artifact that unites sales, marketing, and engineering leadership.' }
    ],
    deliverables: ['Low-Fidelity Architecture Sketches', 'High-Fidelity Clickable Prototypes', 'User Testing Video Recordings', 'Usability Findings & Recommendation Report'],
    technologies: ['Figma', 'Protopie', 'Maze Testing'],
    process: [
      { phase: 'STAGE 01', title: 'Discover', desc: 'Defining the core hypothesis and critical user flows to test.', output: 'Testing Brief' },
      { phase: 'STAGE 02', title: 'Define', desc: 'Creating structural wireframes to map user pathways.', output: 'Wireframe Blueprints' },
      { phase: 'STAGE 03', title: 'Design', desc: 'Adding realistic interaction micro-states, inputs, and transitions.', output: 'Interactive Prototype' },
      { phase: 'STAGE 04', title: 'Develop', desc: 'Setting up testing tasks and recruiting target demographic participants.', output: 'User Testing Environment' },
      { phase: 'STAGE 05', title: 'Launch', desc: 'Conducting live moderated or unmoderated testing sessions.', output: 'Testing Session Data' },
      { phase: 'STAGE 06', title: 'Optimise', desc: 'Synthesizing findings into actionable UX refinements.', output: 'Validated UX Specification' },
    ],
    faqs: [
      { question: 'Can these prototypes be used to pitch investors or board members?', answer: 'Yes. Our high-fidelity prototypes look and feel like live applications, making them ideal for investor presentations and customer pre-sales.' }
    ],
    relatedServices: ['ui-ux-design', 'product-design', 'custom-website-development'],
    relatedIndustries: ['FinTech', 'Real Estate', 'B2B SaaS'],
    ctaTitle: 'Validate your concept before building.',
    ctaButtonText: 'Request a Prototype Sprint',
    seo: {
      title: 'Interactive Wireframing & Prototyping Studio | OMNIOEDGE',
      description: 'Rapid interactive prototyping, low-fidelity wireframing, and user testing services for digital products and websites.'
    }
  },

  // -----------------------------------------------------------------------
  // Division 02: Web Design & Development
  // -----------------------------------------------------------------------
  'custom-website-development': {
    slug: 'custom-website-development',
    parentCategory: 'web-design-development',
    title: 'Custom Corporate Website Development',
    category: 'Web Design & Development',
    eyebrow: 'PRACTICE 02 / CORPORATE FLAGSHIP',
    summary: 'We build world-class corporate digital flagships on modern decoupled infrastructure. Sub-second load times, clean semantic markup, bespoke animations, and intuitive CMS governance.',
    valueProposition: 'Your website is the single most scrutinised asset in any commercial evaluation. We build digital flagships that establish authority, outrank competitors, and convert qualified inbound demand.',
    targetAudience: ['CEOs', 'Chief Marketing Officers', 'Commercial Directors of Enterprise Organisations'],
    problemsSolved: [
      { problem: 'Sluggish Page Speeds & High Bounce Rates', solution: 'We engineer on Astro and Cloudflare Edge, achieving sub-100ms TTFB and perfect 100/100 Core Web Vitals scores.' },
      { problem: 'Rigid CMS Templates That Limit Marketing', solution: 'We provide visual block-based headless CMS architectures where marketing teams can build custom landing pages in minutes.' },
      { problem: 'Vulnerable WordPress Plugins & Outages', solution: 'We separate the frontend from the database, eliminating 99% of common web attack vectors.' }
    ],
    deliverables: ['Custom Astro / TypeScript Architecture', 'Headless CMS Setup with Visual Previews', 'Responsive Across Mobile, Tablet & Desktop', 'Automated CI/CD Deployment on Edge CDN', 'Full On-Page Technical SEO & Schema'],
    technologies: ['Astro 7', 'TypeScript', 'Tailwind CSS', 'Storyblok CMS', 'Cloudflare Workers', 'GSAP'],
    process: [
      { phase: 'STAGE 01', title: 'Discover', desc: 'Technical audits of existing systems, competitor benchmarks, and SEO ranking footprint.', output: 'Technical Blueprint' },
      { phase: 'STAGE 02', title: 'Define', desc: 'Specifying component schemas, URL taxonomy, redirect tables, and Core Web Vitals targets.', output: 'Architecture Specification' },
      { phase: 'STAGE 03', title: 'Design', desc: 'Bespoke responsive layouts, typographic hierarchy, and micro-interaction states.', output: 'Figma System' },
      { phase: 'STAGE 04', title: 'Develop', desc: 'Type-safe frontend code, headless CMS bridges, and serverless API functions.', output: 'Production Staging Environment' },
      { phase: 'STAGE 05', title: 'Launch', desc: 'Pre-flight SEO crawl, 301 redirect checks, SSL verification, and zero-downtime cutover.', output: 'Production Go-Live' },
      { phase: 'STAGE 06', title: 'Optimise', desc: 'Real-time Core Web Vitals monitoring, search indexing confirmation, and SLA digital care.', output: 'Monthly Care Report' },
    ],
    faqs: [
      { question: 'Why does OmnioEdge build with Astro instead of standard WordPress?', answer: 'Astro sends zero unnecessary JavaScript to the browser by default. This results in instant page rendering, superior mobile experience, and unmatched Google search ranking advantages.' },
      { question: 'How do you handle SEO redirects from our previous website?', answer: 'We map every indexed URL from your legacy site to its new equivalent in a strict 1:1 redirect manifest, ensuring no search authority or traffic is lost.' },
      { question: 'Do you offer ongoing technical maintenance after launch?', answer: 'Yes. Our continuous digital care plans include 24/7 uptime monitoring, security updates, daily offsite backups, and allocated monthly development hours.' }
    ],
    relatedServices: ['ui-ux-design', 'headless-cms-development', 'technical-seo-audit'],
    relatedIndustries: ['Corporate Services', 'Legal & Advisory', 'Real Estate', 'Logistics'],
    ctaTitle: 'Build a corporate digital flagship that commands respect.',
    ctaButtonText: 'Request a Website Consultation',
    seo: {
      title: 'Custom Corporate Website Development Agency | OMNIOEDGE',
      description: 'Enterprise corporate web development, sub-second headless architectures, and custom digital flagships built to convert.'
    }
  },

  'enterprise-web-portals': {
    slug: 'enterprise-web-portals',
    parentCategory: 'web-design-development',
    title: 'Enterprise Web Portals & Platforms',
    category: 'Web Design & Development',
    eyebrow: 'PRACTICE 02 / WEB PORTALS',
    summary: 'We build secure, authenticated web portals for enterprise clients, partners, and internal teams. Role-based access control, real-time data sync, and seamless integration with legacy ERPs.',
    valueProposition: 'Manual phone calls and spreadsheets waste thousands of operational hours. Our enterprise portals automate transactions, document sharing, and client account management.',
    targetAudience: ['COOs & Operations Directors', 'Enterprise IT Managers', 'Distribution & Trading Firms'],
    problemsSolved: [
      { problem: 'Disorganized Client Communications & Manual Orders', solution: 'We build self-service client portals where buyers view live inventory, place orders, and track shipments.' },
      { problem: 'Data Inconsistencies Across Systems', solution: 'We connect portals directly to SAP, Oracle, or custom databases via secure API middleware.' }
    ],
    deliverables: ['Role-Based Authentication (SSO / OAuth2)', 'Interactive Data Tables & Reporting Views', 'Encrypted Document Vaults & PDF Generation', 'REST/GraphQL API Middleware', 'Audit Logging & SOC2 Compliance Support'],
    technologies: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Redis', 'Cloudflare Zero-Trust'],
    process: [
      { phase: 'STAGE 01', title: 'Discover', desc: 'Mapping user roles, permission matrices, and existing ERP database schemas.', output: 'Portal Architecture Blueprint' },
      { phase: 'STAGE 02', title: 'Define', desc: 'Establishing data security protocols, API contracts, and user access levels.', output: 'Security & API Spec' },
      { phase: 'STAGE 03', title: 'Design', desc: 'Designing responsive dashboard interfaces with clean tabular data hierarchy.', output: 'Dashboard Design System' },
      { phase: 'STAGE 04', title: 'Develop', desc: 'Building frontend state machines, backend API endpoints, and authentication guards.', output: 'Staging Portal Environment' },
      { phase: 'STAGE 05', title: 'Launch', desc: 'Conducting penetration tests, user acceptance testing (UAT), and phased rollout.', output: 'Hardened Production Launch' },
      { phase: 'STAGE 06', title: 'Optimise', desc: 'Monitoring database query performance and adding self-service features.', output: 'SLA Maintenance' },
    ],
    faqs: [
      { question: 'Can the portal integrate with our internal Active Directory or Okta?', answer: 'Yes. We support SAML 2.0, Okta, Azure AD, and Google Workspace SSO for unified corporate identity management.' }
    ],
    relatedServices: ['custom-website-development', 'custom-saas-software', 'workflow-api-automation'],
    relatedIndustries: ['Logistics & Supply Chain', 'Financial Services', 'Healthcare'],
    ctaTitle: 'Automate client and partner workflows with a custom portal.',
    ctaButtonText: 'Discuss Portal Requirements',
    seo: {
      title: 'Enterprise Web Portal Development Company | OMNIOEDGE',
      description: 'Secure enterprise web portals, B2B partner dashboards, and custom client management platforms with ERP integrations.'
    }
  },

  'headless-cms-development': {
    slug: 'headless-cms-development',
    parentCategory: 'web-design-development',
    title: 'Headless CMS Architecture & Development',
    category: 'Web Design & Development',
    eyebrow: 'PRACTICE 02 / HEADLESS CMS',
    summary: 'Decouple your content from presentation. We architect flexible headless CMS systems on Storyblok, Strapi, or headless WordPress, giving editors visual freedom while engineers maintain code rigor.',
    valueProposition: 'Monolithic CMS platforms slow down page speed and risk security breaches. Headless CMS gives your marketing team total visual control with zero risk to platform performance.',
    targetAudience: ['Marketing Teams', 'Global Content Publishers', 'Enterprise Web Managers'],
    problemsSolved: [
      { problem: 'Marketers Reliant on Developers for Simple Changes', solution: 'We configure visual visual-editor components so marketing teams can build custom layouts independently.' },
      { problem: 'CMS Bloat Causing Sluggish Page Loads', solution: 'Frontend builds consume structured JSON via edge CDN, delivering instantaneous page rendering.' }
    ],
    deliverables: ['Custom Storyblok / Strapi Schema Modeling', 'Visual Component Library Mapping', 'Real-Time Draft Previews Environment', 'Webhook Triggers for Automated Deployment', 'Editor Onboarding & Training Manual'],
    technologies: ['Storyblok', 'Astro', 'TypeScript', 'GraphQL', 'Cloudflare Edge'],
    process: [
      { phase: 'STAGE 01', title: 'Discover', desc: 'Auditing existing content models and content editor pain points.', output: 'Content Schema Model' },
      { phase: 'STAGE 02', title: 'Define', desc: 'Establishing component block definitions and publishing workflows.', output: 'CMS Architecture Spec' },
      { phase: 'STAGE 03', title: 'Design', desc: 'Designing reusable modular content blocks for visual assembly.', output: 'Block Design System' },
      { phase: 'STAGE 04', title: 'Develop', desc: 'Connecting CMS APIs to decoupled Astro components with type-safe Zod schemas.', output: 'Live Editing Staging' },
      { phase: 'STAGE 05', title: 'Launch', desc: 'Migrating legacy content and training marketing teams on live previews.', output: 'Editorial Handover' },
      { phase: 'STAGE 06', title: 'Optimise', desc: 'Expanding block libraries as marketing launches new campaigns.', output: 'Ongoing CMS Care' },
    ],
    faqs: [
      { question: 'Can our editors preview changes before publishing to the live website?', answer: 'Yes. We configure real-time visual previews inside the Storyblok editor so you can see exactly how the page will look on mobile and desktop before going live.' }
    ],
    relatedServices: ['custom-website-development', 'website-redesign', 'managed-cloud-edge-hosting'],
    relatedIndustries: ['Corporate Services', 'Education', 'Media & Entertainment'],
    ctaTitle: 'Give your marketing team total content agility.',
    ctaButtonText: 'Explore Headless CMS Architecture',
    seo: {
      title: 'Headless CMS Development Agency (Storyblok & Astro) | OMNIOEDGE',
      description: 'Decoupled headless CMS architecture, Storyblok visual editor integration, and ultra-fast web development.'
    }
  },

  'website-redesign': {
    slug: 'website-redesign',
    parentCategory: 'web-design-development',
    title: 'Website Redesign & Digital Modernisation',
    category: 'Web Design & Development',
    eyebrow: 'PRACTICE 02 / REDESIGN',
    summary: 'Transform your outdated, slow-loading corporate website into a modern digital flagship. We preserve 100% of your existing search rankings while completely overhauling UX, speed, and conversion yield.',
    valueProposition: 'A dated website actively harms your brand reputation and leaks qualified deals to competitors. We re-engineer your digital presence into your strongest commercial asset.',
    targetAudience: ['Companies with 3+ Year Old Websites', 'Firms Undergoing Rebranding', 'Businesses Seeing Declining Lead Inflow'],
    problemsSolved: [
      { problem: 'Loss of SEO Traffic During Redesigns', solution: 'We conduct forensic 1:1 URL redirect mapping to protect your hard-earned domain authority and keyword rankings.' },
      { problem: 'Low Conversion Rates from Existing Traffic', solution: 'We reconstruct navigation, callout hierarchy, and mobile checkout journeys to convert existing visitors.' }
    ],
    deliverables: ['Legacy Website UX & SEO Audit', 'Modern Responsive Visual Direction', 'Full Front-to-Back Engineering', 'Comprehensive 301 Redirect Mapping', 'Pre- and Post-Launch SEO Ranking Monitoring'],
    technologies: ['Astro', 'Tailwind CSS', 'TypeScript', 'Google Search Console', 'Ahrefs'],
    process: [
      { phase: 'STAGE 01', title: 'Discover', desc: 'Benchmarking existing traffic, keyword rankings, and high-performing pages.', output: 'Redesign Strategy Audit' },
      { phase: 'STAGE 02', title: 'Define', desc: 'Creating the improved site architecture and strict redirect matrices.', output: 'Information Architecture' },
      { phase: 'STAGE 03', title: 'Design', desc: 'Crafting fresh editorial visuals that reflect your current commercial maturity.', output: 'Figma Visual System' },
      { phase: 'STAGE 04', title: 'Develop', desc: 'Engineering on ultra-fast decoupled infrastructure with zero legacy bloat.', output: 'Staging Environment' },
      { phase: 'STAGE 05', title: 'Launch', desc: 'Executing zero-downtime DNS cutover and immediate search index verification.', output: 'Go-Live Release' },
      { phase: 'STAGE 06', title: 'Optimise', desc: 'Tracking conversion uplift and fine-tuning page elements.', output: 'Post-Launch CRO Report' },
    ],
    faqs: [
      { question: 'Will our Google rankings drop when we redesign our website?', answer: 'Not with OmnioEdge. We audit your existing ranking URLs and configure strict 301 redirects, updated XML sitemaps, and preserved metadata so your search authority is protected and grows.' }
    ],
    relatedServices: ['custom-website-development', 'ui-ux-design', 'technical-seo-audit'],
    relatedIndustries: ['Real Estate', 'Healthcare', 'Corporate Services', 'FinTech'],
    ctaTitle: 'Ready to modernize your corporate digital presence?',
    ctaButtonText: 'Request Redesign Assessment',
    seo: {
      title: 'Corporate Website Redesign Agency | OMNIOEDGE',
      description: 'Strategic website redesign services that protect existing SEO rankings and dramatically increase conversion rates.'
    }
  },

  'landing-page-systems': {
    slug: 'landing-page-systems',
    parentCategory: 'web-design-development',
    title: 'High-Conversion Landing Page Systems',
    category: 'Web Design & Development',
    eyebrow: 'PRACTICE 02 / CONVERSION SYSTEMS',
    summary: 'Modular, ultra-fast landing page architectures designed for paid media campaigns (Google Ads, Meta, LinkedIn). Built to load in under a second and maximize return on ad spend (ROAS).',
    valueProposition: 'Sending expensive paid ad traffic to generic homepages wastes media budget. We build focused, message-matched landing page funnels that convert visitors into qualified appointments.',
    targetAudience: ['Performance Marketers', 'Demand Generation Leaders', 'B2B Growth Teams'],
    problemsSolved: [
      { problem: 'Low Conversion on Paid Campaign Traffic', solution: 'We design dedicated landing pages with zero distracting navigation and clear, frictionless enquiry paths.' },
      { problem: 'Slow Campaign Velocity', solution: 'We build modular landing page systems where your team can duplicate and launch new variants in minutes.' }
    ],
    deliverables: ['Modular Section Component Library', 'Dynamic Headline & Message-Matching Logic', 'Integrated Form Verification & Webhook Routing', 'Heatmap & Event Tracking Integration', 'A/B Testing Architecture'],
    technologies: ['Astro', 'Tailwind CSS', 'Google Tag Manager', 'Hotjar', 'HubSpot / Zapier APIs'],
    process: [
      { phase: 'STAGE 01', title: 'Discover', desc: 'Analyzing campaign targets, ad copy, and audience search intent.', output: 'Campaign Conversion Blueprint' },
      { phase: 'STAGE 02', title: 'Define', desc: 'Drafting high-intent headlines, objection-handling copy, and form schemas.', output: 'Copy & Wireframe Deck' },
      { phase: 'STAGE 03', title: 'Design', desc: 'Designing high-contrast visual layouts optimized for mobile scannability.', output: 'Figma Landing Page Specs' },
      { phase: 'STAGE 04', title: 'Develop', desc: 'Coding sub-second landing pages with instant validation and CRM webhook sync.', output: 'Production Landing Templates' },
      { phase: 'STAGE 05', title: 'Launch', desc: 'Connecting tracking pixels and verifying conversion event fires in GA4.', output: 'Campaign Deployment' },
      { phase: 'STAGE 06', title: 'Optimise', desc: 'Running iterative A/B headline and form tests to drive down cost per lead.', output: 'Weekly CRO Tuning' },
    ],
    faqs: [
      { question: 'Can these landing pages integrate directly with our HubSpot or CRM?', answer: 'Yes. All form submissions can route directly to HubSpot, Salesforce, ActiveCampaign, or Slack via secure webhook APIs with zero delay.' }
    ],
    relatedServices: ['google-ads-ppc', 'custom-website-development', 'ui-ux-design'],
    relatedIndustries: ['Real Estate', 'Education', 'Financial Services', 'Healthcare'],
    ctaTitle: 'Maximize your paid ad conversion rates.',
    ctaButtonText: 'Build High-Yield Landing Pages',
    seo: {
      title: 'High-Conversion Landing Page Design & Systems | OMNIOEDGE',
      description: 'Ultra-fast landing page systems designed for Google Ads, LinkedIn, and Meta campaigns to maximize conversion.'
    }
  },

  // -----------------------------------------------------------------------
  // Division 03: E-Commerce Development
  // -----------------------------------------------------------------------
  'shopify-plus-development': {
    slug: 'shopify-plus-development',
    parentCategory: 'ecommerce-development',
    title: 'Shopify & Shopify Plus Engineering',
    category: 'E-Commerce Development',
    eyebrow: 'PRACTICE 03 / SHOPIFY PLUS',
    summary: 'As Shopify experts in Dubai and experienced Shopify developers in the UAE, we build enterprise Shopify Plus storefronts engineered for conversion velocity, checkout extensions, ERP sync, and headless Hydrogen.',
    valueProposition: 'Clunky off-the-shelf themes bloated with apps cause slow checkout and low mobile conversions. Our Shopify developers in the UAE engineer streamlined, custom Shopify Plus stores that scale margin.',
    targetAudience: ['Established E-Commerce Brands', 'Retailers Expanding Direct-to-Consumer (DTC)', 'Wholesale B2B Sellers'],
    problemsSolved: [
      { problem: 'Sluggish Store Speeds Due to Excessive Apps', solution: 'We hard-code custom functionality directly into theme architecture, eliminating 80% of third-party apps.' },
      { problem: 'Cart Abandonment on Mobile Devices', solution: 'We build one-click checkout flows with native Apple Pay, Google Pay, Tabby, and Tamara integrations.' },
      { problem: 'Inventory Synchronization Disconnects', solution: 'We engineer real-time webhooks connecting Shopify to your ERP and regional warehouse facilities.' }
    ],
    deliverables: ['Custom Shopify Plus Theme Build', 'Checkout Extensibility & Upsell Customizations', 'Payment & Regional Shipping Integration', 'ERP / Inventory Sync Webhook System', 'Full Speed & Core Web Vitals Optimization'],
    technologies: ['Shopify Plus', 'Liquid', 'Hydrogen', 'Tailwind CSS', 'Stripe', 'Klaviyo'],
    process: [
      { phase: 'STAGE 01', title: 'Discover', desc: 'Auditing catalog hierarchies, variant limits, ERP requirements, and checkout bottlenecks.', output: 'Commerce Discovery Plan' },
      { phase: 'STAGE 02', title: 'Define', desc: 'Architecting collection taxonomy, product page schemas, and regional currency logic.', output: 'Store Architecture Spec' },
      { phase: 'STAGE 03', title: 'Design', desc: 'Crafting premium storefront UI tailored for high-conversion product storytelling.', output: 'Figma E-Commerce System' },
      { phase: 'STAGE 04', title: 'Develop', desc: 'Writing clean Liquid/Hydrogen code, custom checkout extensions, and inventory webhooks.', output: 'Staging Storefront' },
      { phase: 'STAGE 05', title: 'Launch', desc: 'Executing catalog data migration, 301 SEO redirects, and payment verification.', output: 'Store Go-Live' },
      { phase: 'STAGE 06', title: 'Optimise', desc: 'Continuous checkout A/B testing, speed monitoring, and seasonal campaign support.', output: 'Monthly E-Commerce Care' },
    ],
    faqs: [
      { question: 'Why should an enterprise store choose Shopify Plus over standard Shopify?', answer: 'Shopify Plus unlocks dedicated checkout customization (Checkout Extensibility), up to 10 expansion stores for international regions, wholesale B2B portals, and higher API rate limits.' },
      { question: 'Can you migrate our products and customer history from Magento or WooCommerce?', answer: 'Yes. We run complete historical migrations transferring orders, customers, product variants, and metadata without data loss.' }
    ],
    relatedServices: ['headless-ecommerce', 'ecommerce-conversion-cro', 'ui-ux-design'],
    relatedIndustries: ['Retail & Consumer Goods', 'E-Commerce Brands', 'Luxury & Jewellery', 'Fashion & Fitness'],
    ctaTitle: 'Scale your online revenue with Shopify Plus.',
    ctaButtonText: 'Discuss Your Shopify Project',
    seo: {
      title: 'Shopify Experts Dubai & Shopify Developers UAE | OmnioEdge',
      description: 'Experienced Shopify experts in Dubai and Shopify developers in the UAE building custom Shopify Plus themes, headless stores, and ERP webhooks.'
    }
  },

  'headless-ecommerce': {
    slug: 'headless-ecommerce',
    parentCategory: 'ecommerce-development',
    title: 'Headless E-Commerce Stacks',
    category: 'E-Commerce Development',
    eyebrow: 'PRACTICE 03 / HEADLESS COMMERCE',
    summary: 'Decoupled storefronts designed for sub-second page transitions, infinite design flexibility, and multi-region speed. Connecting modern frontend frameworks with robust commerce backends.',
    valueProposition: 'Traditional monolithic storefronts are bound by rigid template constraints. Headless e-commerce lets you deliver app-like speed on the web, boosting conversion rates and customer retention.',
    targetAudience: ['High-Growth Global Brands', 'Omnichannel Retailers', 'Enterprise E-Commerce Leaders'],
    problemsSolved: [
      { problem: 'Slow Page Loads on Content-Heavy Stores', solution: 'We prerender static product catalog pages at edge CDNs worldwide, serving product pages in under 200ms.' },
      { problem: 'Design Constraints of Standard Themes', solution: 'We build completely custom frontend experiences with fluid animations and bespoke filtering systems.' }
    ],
    deliverables: ['Decoupled Frontend Storefront (Astro / Next.js)', 'Shopify Storefront API Integration', 'Instant Algolia / Meilisearch Product Filtering', 'Dynamic Cart State & Global Checkout Sync', 'Edge CDN Global Caching Architecture'],
    technologies: ['Astro', 'React', 'Shopify Storefront API', 'Algolia', 'Cloudflare Workers'],
    process: [
      { phase: 'STAGE 01', title: 'Discover', desc: 'Evaluating catalog complexity, international pricing needs, and search requirements.', output: 'Headless Feasibility Spec' },
      { phase: 'STAGE 02', title: 'Define', desc: 'Structuring API gateways, edge caching policies, and cart synchronization flows.', output: 'Commerce Architecture Map' },
      { phase: 'STAGE 03', title: 'Design', desc: 'Designing fluid, editorial product canvas layouts and instant drawer carts.', output: 'Figma Headless System' },
      { phase: 'STAGE 04', title: 'Develop', desc: 'Engineering decoupled frontend with type-safe Storefront API queries.', output: 'Staging Headless Store' },
      { phase: 'STAGE 05', title: 'Launch', desc: 'Stress testing concurrent checkouts and deploying to distributed edge networks.', output: 'Production Release' },
      { phase: 'STAGE 06', title: 'Optimise', desc: 'Monitoring Core Web Vitals and tuning checkout funnel drop-offs.', output: 'Continuous Optimization' },
    ],
    faqs: [
      { question: 'Is headless commerce more expensive to maintain?', answer: 'While initial architecture requires specialized engineering, it drastically reduces long-term plugin bloat, eliminates theme licensing locks, and provides superior conversion rates.' }
    ],
    relatedServices: ['shopify-plus-development', 'custom-website-development', 'ecommerce-conversion-cro'],
    relatedIndustries: ['Luxury & Jewellery', 'E-Commerce Brands', 'Retail & Consumer Goods'],
    ctaTitle: 'Build a next-generation headless digital storefront.',
    ctaButtonText: 'Explore Headless Commerce',
    seo: {
      title: 'Headless E-Commerce Development Agency | OMNIOEDGE',
      description: 'Bespoke headless e-commerce engineering, Shopify Storefront API integrations, and sub-second digital flagships.'
    }
  },

  'woocommerce-development': {
    slug: 'woocommerce-development',
    parentCategory: 'ecommerce-development',
    title: 'Custom WooCommerce Solutions',
    category: 'E-Commerce Development',
    eyebrow: 'PRACTICE 03 / WOOCOMMERCE',
    summary: 'Custom WordPress and WooCommerce stores engineered for speed, stability, and zero transaction fees. Bespoke extensions, custom B2B wholesale pricing, and multi-currency checkouts.',
    valueProposition: 'Standard WooCommerce installations with dozens of plugins slow down and crash during flash sales. We build custom-coded, streamlined WooCommerce architectures that handle high transaction volumes.',
    targetAudience: ['Brands on WordPress', 'B2B Wholesale Distributors', 'Regional Businesses'],
    problemsSolved: [
      { problem: 'Database Bloat and Slow Checkout', solution: 'We optimize database queries, disable unnecessary scripts, and configure server-level Redis caching.' },
      { problem: 'Complex B2B Wholesale Pricing Rules', solution: 'We develop custom tier-based pricing and credit-line checkouts for verified business accounts.' }
    ],
    deliverables: ['Custom Lightweight WooCommerce Theme', 'B2B Wholesale Portal & Tier Pricing Extension', 'Payment Gateway Integration (Stripe, Network International)', 'High-Speed Object Caching Configuration', 'Zero-Downtime Data Migration'],
    technologies: ['WordPress', 'WooCommerce', 'PHP 8.3', 'MySQL / MariaDB', 'Redis Object Cache', 'Tailwind CSS'],
    process: [
      { phase: 'STAGE 01', title: 'Discover', desc: 'Auditing existing database tables, plugin dependencies, and checkout bottlenecks.', output: 'WooCommerce Health Audit' },
      { phase: 'STAGE 02', title: 'Define', desc: 'Establishing custom post types, wholesale logic, and server caching architecture.', output: 'Technical Specification' },
      { phase: 'STAGE 03', title: 'Design', desc: 'Crafting clean, conversion-optimized storefront and checkout UI.', output: 'Store Design Mockups' },
      { phase: 'STAGE 04', title: 'Develop', desc: 'Coding custom theme templates, API hooks, and optimizing database indexes.', output: 'Staging Environment' },
      { phase: 'STAGE 05', title: 'Launch', desc: 'Migrating live orders and executing zero-downtime database synchronization.', output: 'Production Cutover' },
      { phase: 'STAGE 06', title: 'Optimise', desc: 'Monitoring server response times under load and maintaining security patches.', output: 'Monthly Maintenance' },
    ],
    faqs: [
      { question: 'Can WooCommerce handle high-volume stores?', answer: 'Yes, when properly architected. We strip away heavy page-builder plugins, implement Redis object caching, and use isolated database tables for transactions.' }
    ],
    relatedServices: ['shopify-plus-development', 'custom-website-development', 'managed-cloud-edge-hosting'],
    relatedIndustries: ['Retail & Consumer Goods', 'Industrial & Logistics', 'Food & Beverage'],
    ctaTitle: 'Build a lightning-fast, custom WooCommerce platform.',
    ctaButtonText: 'Discuss WooCommerce Project',
    seo: {
      title: 'Custom WooCommerce Development Company | OMNIOEDGE',
      description: 'High-performance WooCommerce development, custom B2B wholesale portals, and tailored WordPress e-commerce solutions.'
    }
  },

  'ecommerce-conversion-cro': {
    slug: 'ecommerce-conversion-cro',
    parentCategory: 'ecommerce-development',
    title: 'E-Commerce Conversion Rate Optimisation (CRO)',
    category: 'E-Commerce Development',
    eyebrow: 'PRACTICE 03 / CONVERSION CRO',
    summary: 'Data-driven funnel audits, user session analysis, and scientific A/B test engineering designed to squeeze maximum revenue out of your existing store traffic without increasing ad spend.',
    valueProposition: 'Acquiring new traffic is expensive. Increasing your checkout conversion rate from 1.5% to 2.5% can nearly double your net revenue from the exact same media investment.',
    targetAudience: ['E-Commerce Founders', 'Heads of Growth', 'Online Marketing Directors'],
    problemsSolved: [
      { problem: 'High Drop-Off Between Product View and Checkout', solution: 'We identify friction points on product pages, sticky carts, and checkout forms through session recording audits.' },
      { problem: 'Low Average Order Value (AOV)', solution: 'We engineer dynamic threshold upsells, post-purchase one-click cross-sells, and bundle recommendations.' }
    ],
    deliverables: ['Comprehensive E-Commerce Funnel Audit', 'Heatmap & User Session Friction Analysis', 'Prioritized CRO Hypothesis Roadmap', 'A/B Test Design & Code Implementation', 'Statistical Significance Measurement Reports'],
    technologies: ['Google Analytics 4', 'Hotjar', 'Microsoft Clarity', 'Optimizely', 'Klaviyo'],
    process: [
      { phase: 'STAGE 01', title: 'Discover', desc: 'Analyzing Google Analytics 4 checkout funnels and identifying primary drop-off stages.', output: 'Funnel Friction Audit' },
      { phase: 'STAGE 02', title: 'Define', desc: 'Formulating scientific hypotheses ranked by commercial revenue impact.', output: 'Prioritized Test Roadmap' },
      { phase: 'STAGE 03', title: 'Design', desc: 'Designing challenger variants with enhanced value propositions and reduced friction.', output: 'Challenger UI Variants' },
      { phase: 'STAGE 04', title: 'Develop', desc: 'Implementing experiments via server-side or client-side testing scripts.', output: 'Live A/B Testing' },
      { phase: 'STAGE 05', title: 'Launch', desc: 'Gathering statistically significant transaction data across user cohorts.', output: 'Test Experiment Data' },
      { phase: 'STAGE 06', title: 'Optimise', desc: 'Hardcoding winning variants directly into master production themes.', output: 'Monthly Revenue Uplift' },
    ],
    faqs: [
      { question: 'How much traffic do we need to run meaningful CRO tests?', answer: 'We recommend at least 15,000 monthly store visitors or 300+ monthly orders to achieve statistical significance within a 2 to 4-week testing window.' }
    ],
    relatedServices: ['shopify-plus-development', 'ui-ux-design', 'technical-seo-audit'],
    relatedIndustries: ['Retail & Consumer Goods', 'E-Commerce Brands', 'Luxury & Jewellery'],
    ctaTitle: 'Unlock hidden revenue in your existing storefront traffic.',
    ctaButtonText: 'Request a CRO Diagnostic Audit',
    seo: {
      title: 'E-Commerce CRO & Conversion Rate Optimisation Agency | OMNIOEDGE',
      description: 'Data-driven e-commerce CRO audits, A/B testing, and checkout friction engineering to increase store revenue.'
    }
  },

  // -----------------------------------------------------------------------
  // Division 04: Mobile Applications & Software
  // -----------------------------------------------------------------------
  'ios-android-development': {
    slug: 'ios-android-development',
    parentCategory: 'mobile-apps-software',
    title: 'iOS & Android App Development',
    category: 'Mobile Applications & Software',
    eyebrow: 'PRACTICE 04 / MOBILE APPS',
    summary: 'Native iOS, Android, and ecommerce app development in Dubai built on React Native and Flutter. Fluid micro-animations, offline data sync, and biometric checkout.',
    valueProposition: 'Mobile apps establish direct presence on your buyers’ devices. We deliver custom ecommerce app development in Dubai and operational field apps with native 60fps performance.',
    targetAudience: ['Mobile-First Startups', 'Enterprises Launching Customer Apps', 'Service Providers Automating Field Operations'],
    problemsSolved: [
      { problem: 'High Cost of Building Two Separate Codebases', solution: 'We use React Native or Flutter to deliver native 60fps performance on both iOS and Android from one unified codebase.' },
      { problem: 'App Store Rejections and Review Delays', solution: 'We engineer strictly to Apple Human Interface and Google Material design guidelines, ensuring fast store approval.' },
      { problem: 'Poor Offline Experience', solution: 'We implement local SQLite/WatermelonDB storage so users can browse and interact even without active internet.' }
    ],
    deliverables: ['iOS & Android Native Binaries', 'Complete Source Code & Git Repository', 'Push Notification Infrastructure Setup (Firebase)', 'App Store & Google Play Store Submission', 'Crashlytics Monitoring & Analytics Setup'],
    technologies: ['React Native', 'Flutter', 'TypeScript', 'Firebase', 'GraphQL', 'Fastlane'],
    process: [
      { phase: 'STAGE 01', title: 'Discover', desc: 'Mapping user personas, native device features needed (camera, GPS, biometrics), and API endpoints.', output: 'Mobile App Architecture Spec' },
      { phase: 'STAGE 02', title: 'Define', desc: 'Designing screen navigation states, offline storage schemas, and push notification triggers.', output: 'App Flow Diagram' },
      { phase: 'STAGE 03', title: 'Design', desc: 'Designing native iOS and Android screens in Figma following platform conventions.', output: 'Figma Mobile App System' },
      { phase: 'STAGE 04', title: 'Develop', desc: 'Engineering modular components, native bridge modules, and API integrations.', output: 'TestFlight / Internal Beta' },
      { phase: 'STAGE 05', title: 'Launch', desc: 'Managing app store submission, metadata screenshots, and production approval.', output: 'App Store Release' },
      { phase: 'STAGE 06', title: 'Optimise', desc: 'Monitoring crash reports, user retention cohorts, and releasing periodic updates.', output: 'Ongoing App Care' },
    ],
    faqs: [
      { question: 'Will a React Native or Flutter app feel as smooth as a native Swift/Kotlin app?', answer: 'Yes. React Native and Flutter compile to native platform UI widgets and run at 60–120fps. Top global apps like Bloomberg, Instagram, and Shopify run on React Native.' },
      { question: 'Do you handle the Apple App Store and Google Play submission process?', answer: 'Yes. We manage certificates, provisioning profiles, store listings, privacy declarations, and review communications until your app is live.' }
    ],
    relatedServices: ['ui-ux-design', 'custom-saas-software', 'workflow-api-automation'],
    relatedIndustries: ['Healthcare', 'FinTech', 'Real Estate', 'Logistics'],
    ctaTitle: 'Bring your mobile application concept to life.',
    ctaButtonText: 'Discuss Your Mobile App Project',
    seo: {
      title: 'Ecommerce App Development Dubai & Mobile Apps | OmnioEdge',
      description: 'Custom iOS, Android, and ecommerce app development in Dubai built on React Native and Flutter with ERP sync and seamless biometric checkout.'
    }
  },

  'custom-saas-software': {
    slug: 'custom-saas-software',
    parentCategory: 'mobile-apps-software',
    title: 'Custom SaaS & Enterprise Software Development',
    category: 'Mobile Applications & Software',
    eyebrow: 'PRACTICE 04 / SAAS ENGINEERING',
    summary: 'We deliver custom web application development in the UAE and cloud-native SaaS engineering from first principles: multi-tenant database security, billing automation, and resilient APIs.',
    valueProposition: 'Building proprietary software creates immense enterprise equity. We build scalable, modern software architectures that you own 100% with zero licensing dependencies.',
    targetAudience: ['SaaS Founders', 'Enterprises Replacing Legacy Systems', 'Businesses Commercializing Internal IP'],
    problemsSolved: [
      { problem: 'Scaling Bottlenecks Under High User Concurrency', solution: 'We engineer horizontally scalable cloud architectures on Docker, Kubernetes, and distributed database clusters.' },
      { problem: 'Complex Subscription Billing & Invoicing', solution: 'We integrate Stripe Billing with tier quotas, prorated upgrades, self-service portals, and automated tax calculation.' }
    ],
    deliverables: ['Scalable Web Application Architecture', 'Multi-Tenant Database Structure (PostgreSQL)', 'Stripe Billing & Subscription Engine', 'Automated CI/CD Deployment Pipeline', 'API Documentation & Swagger/OpenAPI Specs'],
    technologies: ['TypeScript', 'Node.js', 'React / Next.js', 'PostgreSQL', 'Docker', 'Stripe Billing API'],
    process: [
      { phase: 'STAGE 01', title: 'Discover', desc: 'Technical scoping of business rules, user roles, data entities, and external integrations.', output: 'Software Architecture Blueprint' },
      { phase: 'STAGE 02', title: 'Define', desc: 'Defining database schemas, indexing strategies, API contracts, and security boundaries.', output: 'Database & API Specification' },
      { phase: 'STAGE 03', title: 'Design', desc: 'Designing responsive web application UI with clean typographic hierarchy and state handling.', output: 'Product UI Design System' },
      { phase: 'STAGE 04', title: 'Develop', desc: 'Sprinting across backend APIs, frontend state management, and automated test coverage.', output: 'Staging Application Platform' },
      { phase: 'STAGE 05', title: 'Launch', desc: 'Conducting load stress testing, security audits, and production container deployment.', output: 'Production Release' },
      { phase: 'STAGE 06', title: 'Optimise', desc: 'Proactive database index tuning, server cost optimization, and feature iteration.', output: 'Monthly DevOps SLA' },
    ],
    faqs: [
      { question: 'Who owns the intellectual property (IP) and source code?', answer: 'You own 100% of the code, intellectual property, databases, and digital assets. We transfer all Git repositories upon milestone completion.' }
    ],
    relatedServices: ['enterprise-web-portals', 'ios-android-development', 'workflow-api-automation'],
    relatedIndustries: ['FinTech', 'Logistics', 'Healthcare', 'Corporate Services'],
    ctaTitle: 'Build scalable, proprietary enterprise software.',
    ctaButtonText: 'Request a Software Consultation',
    seo: {
      title: 'Custom Web Application Development UAE & SaaS | OmnioEdge',
      description: 'Bespoke custom web application development in the UAE and multi-tenant SaaS engineering designed for security, speed, and full IP ownership.'
    }
  },

  'customer-business-portals': {
    slug: 'customer-business-portals',
    parentCategory: 'mobile-apps-software',
    title: 'Customer & Business B2B Portals',
    category: 'Mobile Applications & Software',
    eyebrow: 'PRACTICE 04 / B2B PORTALS',
    summary: 'Custom B2B customer portals combined with senior Power BI consultant governance in Dubai—unifying real-time inventory, invoice settlement, and commercial telemetry.',
    valueProposition: 'Client satisfaction drops when customers have to wait for manual emails. Self-service portals empower customers to manage accounts 24/7 while freeing up internal staff.',
    targetAudience: ['B2B Wholesale Companies', 'Professional Service Firms', 'Financial & Wealth Institutions'],
    problemsSolved: [
      { problem: 'Overwhelming Customer Support Email Volume', solution: 'We build self-service dashboards where clients view project status, download statements, and submit tickets.' }
    ],
    deliverables: ['Custom Client Dashboard UI', 'Encrypted Document Vault', 'Automated Notification System', 'Payment & Invoice Settlement Gate'],
    technologies: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Stripe Customer Portal'],
    process: [
      { phase: 'STAGE 01', title: 'Discover', desc: 'Auditing high-frequency customer support requests and manual touchpoints.', output: 'Workflow Audit' },
      { phase: 'STAGE 02', title: 'Define', desc: 'Specifying self-service portal features, authentication, and database linkages.', output: 'Portal Architecture' },
      { phase: 'STAGE 03', title: 'Design', desc: 'Designing clean, intuitive dashboard UI with clear action triggers.', output: 'Figma Dashboard Specs' },
      { phase: 'STAGE 04', title: 'Develop', desc: 'Engineering frontend views and connecting securely to client database records.', output: 'Staging Environment' },
      { phase: 'STAGE 05', title: 'Launch', desc: 'Conducting user acceptance testing and launching phased customer onboarding.', output: 'Live Portal Launch' },
      { phase: 'STAGE 06', title: 'Optimise', desc: 'Monitoring portal adoption metrics and refining self-service features.', output: 'Quarterly Review' },
    ],
    faqs: [
      { question: 'Can clients pay outstanding invoices directly through the portal?', answer: 'Yes. We integrate Stripe, checkout gateways, and automated receipt generation for seamless account settlement.' }
    ],
    relatedServices: ['enterprise-web-portals', 'custom-saas-software', 'custom-website-development'],
    relatedIndustries: ['Financial Services', 'Legal & Advisory', 'Distribution & Logistics'],
    ctaTitle: 'Streamline client management with a modern portal.',
    ctaButtonText: 'Plan Your B2B Portal',
    seo: {
      title: 'B2B Customer Portals & Power BI Consultant Dubai | OmnioEdge',
      description: 'Senior Power BI consultant in Dubai and custom B2B portal engineering unifying real-time executive telemetry, ERP inventory, and self-service.'
    }
  },

  'workflow-api-automation': {
    slug: 'workflow-api-automation',
    parentCategory: 'mobile-apps-software',
    title: 'API Architecture & Workflow Automation',
    category: 'Mobile Applications & Software',
    eyebrow: 'PRACTICE 04 / AUTOMATION',
    summary: 'Eliminate manual clerical work through bespoke business process automation in Dubai and in-house AI chatbot development across the UAE—connecting CRM, ERP, and WhatsApp in real time.',
    valueProposition: 'Data trapped in isolated silos creates clerical errors and operational drag. We build secure API middleware that keeps your CRM, ERP, and web applications in perfect real-time sync.',
    targetAudience: ['Chief Operating Officers', 'IT Directors', 'High-Growth Operations Teams'],
    problemsSolved: [
      { problem: 'Manual Data Re-Entry Across Software Systems', solution: 'We build automated event-driven webhooks that sync data instantly across your CRM, inventory, and accounting software.' },
      { problem: 'Brittle Third-Party Integrations That Break', solution: 'We engineer custom API middleware with automated retry logic, error alerting, and transactional logging.' }
    ],
    deliverables: ['Custom API Gateway Architecture', 'Automated Webhook Sync Services', 'Data Transformation & Cleansing Middleware', 'Error Logging & Uptime Monitoring Dashboard', 'Comprehensive API Documentation'],
    technologies: ['Node.js', 'Python', 'Redis', 'Docker', 'REST / GraphQL', 'Cloudflare Workers'],
    process: [
      { phase: 'STAGE 01', title: 'Discover', desc: 'Mapping manual operational bottlenecks, data schemas, and API documentation of third-party tools.', output: 'Integration Map' },
      { phase: 'STAGE 02', title: 'Define', desc: 'Designing data mapping specifications, authentication security, and rate-limiting rules.', output: 'API Contract Spec' },
      { phase: 'STAGE 03', title: 'Design', desc: 'Architecting asynchronous message queues and automated fallback mechanisms.', output: 'System Topology' },
      { phase: 'STAGE 04', title: 'Develop', desc: 'Writing robust middleware code, data parsers, and automated unit test suites.', output: 'Staging Middleware' },
      { phase: 'STAGE 05', title: 'Launch', desc: 'Deploying to high-availability serverless runtimes with end-to-end data integrity checks.', output: 'Production Deployment' },
      { phase: 'STAGE 06', title: 'Optimise', desc: 'Monitoring throughput latency, rate limits, and expanding data pipelines.', output: 'Ongoing Maintenance' },
    ],
    faqs: [
      { question: 'Can you integrate legacy systems that do not have modern REST APIs?', answer: 'Yes. We build custom data scrapers, database connectors, and SFTP ingestion pipelines to bridge legacy systems with modern cloud applications.' }
    ],
    relatedServices: ['custom-saas-software', 'enterprise-web-portals', 'managed-cloud-edge-hosting'],
    relatedIndustries: ['Logistics & Supply Chain', 'Retail & Consumer Goods', 'Manufacturing'],
    ctaTitle: 'Eliminate manual operational drag with custom API automation.',
    ctaButtonText: 'Discuss Your Automation Requirements',
    seo: {
      title: 'Business Process Automation & AI Agents Dubai | OmnioEdge',
      description: 'Bespoke business process automation in Dubai and in-house AI chatbot development across the UAE connecting CRM, ERP, and WhatsApp in real time.'
    }
  },

  // -----------------------------------------------------------------------
  // Division 05: Digital Marketing & SEO
  // -----------------------------------------------------------------------
  'technical-seo-audit': {
    slug: 'technical-seo-audit',
    parentCategory: 'digital-marketing-seo',
    title: 'Enterprise Technical SEO & Audits',
    category: 'Digital Marketing & SEO',
    eyebrow: 'PRACTICE 05 / TECHNICAL SEO',
    summary: 'Providing hands-on SEO consulting in Dubai led by an experienced SEO expert in Dubai. We execute deep code-level audits, crawl budget remediation, Core Web Vitals fixes, and semantic schema.',
    valueProposition: 'Search engines cannot rank what their crawlers cannot parse. We eliminate technical roadblocks, ensuring Google, Bing, and AI search engines index and prioritize your highest-value pages.',
    targetAudience: ['Enterprise Web Managers', 'Marketing Directors', 'Companies Seeing Organic Traffic Plateaus'],
    problemsSolved: [
      { problem: 'Failing Google Core Web Vitals Benchmarks', solution: 'We optimize critical rendering paths, eliminate layout shift (CLS), and achieve sub-second LCP scores.' },
      { problem: 'Orphaned & Index-Blocked High-Value Pages', solution: 'We fix robots.txt directives, canonical tag conflicts, and internal link architecture to ensure complete indexing.' },
      { problem: 'Weak Search Engine Rich Snippet Presence', solution: 'We inject comprehensive JSON-LD semantic schema markup (Organization, Service, FAQ, Breadcrumbs) into every page.' }
    ],
    deliverables: ['Deep Code-Level Technical SEO Audit Report', 'Prioritized Engineering Fix Backlog', 'Core Web Vitals Remediation Implementation', 'XML Sitemap & Canonical Hierarchy Cleanup', 'Comprehensive JSON-LD Schema Architecture'],
    technologies: ['Google Search Console', 'Ahrefs', 'Screaming Frog', 'Lighthouse', 'Schema.org'],
    process: [
      { phase: 'STAGE 01', title: 'Discover', desc: 'Conducting full crawls of all indexed and orphaned URLs to map errors, redirects, and bloat.', output: 'Technical Audit Crawl Report' },
      { phase: 'STAGE 02', title: 'Define', desc: 'Ranking issues by search impact and grouping fixes into high-priority sprint tickets.', output: 'Prioritized SEO Backlog' },
      { phase: 'STAGE 03', title: 'Design', desc: 'Designing optimized internal linking structures and semantic entity hierarchies.', output: 'Information Architecture Plan' },
      { phase: 'STAGE 04', title: 'Develop', desc: 'Directly implementing code fixes, Core Web Vitals optimizations, and JSON-LD schemas.', output: 'Codebase Remediation' },
      { phase: 'STAGE 05', title: 'Launch', desc: 'Validating fixes in Search Console, resubmitting sitemaps, and requesting re-indexing.', output: 'Google Crawl Verification' },
      { phase: 'STAGE 06', title: 'Optimise', desc: 'Continuous weekly crawl monitoring to catch indexing regressions and track ranking jumps.', output: 'Monthly Technical SEO Report' },
    ],
    faqs: [
      { question: 'How is your Technical SEO service different from standard SEO agencies?', answer: 'Traditional agencies hand you a 60-page PDF report that your developers never have time to implement. We are full-stack software engineers — we diagnose the issues and directly write the production code to fix them.' },
      { question: 'Will fixing technical SEO issues help our rankings immediately?', answer: 'Once Google recrawls the clean architecture (typically 2 to 4 weeks), search engines recognize the improved speed, indexation, and content hierarchy, resulting in compounding ranking gains.' }
    ],
    relatedServices: ['local-international-seo', 'geo-ai-search-optimization', 'custom-website-development'],
    relatedIndustries: ['Real Estate', 'Healthcare', 'Corporate Services', 'FinTech'],
    ctaTitle: 'Eliminate technical roadblocks holding back your organic traffic.',
    ctaButtonText: 'Request an Enterprise SEO Audit',
    seo: {
      title: 'SEO Consulting Dubai & Technical SEO Expert | OmnioEdge',
      description: 'Code-level SEO consulting in Dubai led by an experienced SEO expert resolving crawl blocks, Core Web Vitals, and semantic schema bottlenecks.'
    }
  },

  'local-international-seo': {
    slug: 'local-international-seo',
    parentCategory: 'digital-marketing-seo',
    title: 'Local, GCC & International Search Authority',
    category: 'Digital Marketing & SEO',
    eyebrow: 'PRACTICE 05 / SEARCH AUTHORITY',
    summary: 'A specialist local SEO agency in Dubai delivering bilingual English and Arabic local SEO services across Dubai, Abu Dhabi, Sharjah, Riyadh, and the wider GCC.',
    valueProposition: 'High-intent buyers search locally when ready to hire or purchase. We ensure your business ranks in the top 3 positions for high-commercial-value regional searches.',
    targetAudience: ['Companies Expanding Across GCC', 'Professional Service Firms', 'Multi-Location Businesses'],
    problemsSolved: [
      { problem: 'Ranking Poorly in Regional Search for Key Services', solution: 'We build authoritative, geo-targeted service landing pages that satisfy regional user search intent.' },
      { problem: 'Duplicate Content Issues with Multi-Region Sites', solution: 'We configure strict hreflang tags and localized content variations to ensure proper regional targeting.' }
    ],
    deliverables: ['Regional Search Intent Keyword Architecture', 'Multi-Region & Hreflang Configuration', 'Google Business Profile Optimization (Map Pack)', 'Local Citation Building & Authority Cleanup', 'Competitor Local SERP Gap Analysis'],
    technologies: ['Google Search Console', 'Ahrefs', 'Google Business Profile API', 'Semrush'],
    process: [
      { phase: 'STAGE 01', title: 'Discover', desc: 'Auditing regional search volumes and competitor rankings across UAE, Saudi Arabia, and international markets.', output: 'Regional Keyword Map' },
      { phase: 'STAGE 02', title: 'Define', desc: 'Structuring localized URL taxonomy and hreflang language annotations.', output: 'International SEO Plan' },
      { phase: 'STAGE 03', title: 'Design', desc: 'Crafting localized landing page copy tailored to specific regional buyer expectations.', output: 'Regional Landing Copy' },
      { phase: 'STAGE 04', title: 'Develop', desc: 'Deploying localized landing pages with clean schema markup and location entities.', output: 'Production Pages' },
      { phase: 'STAGE 05', title: 'Launch', desc: 'Optimizing Google Maps listings, submitting local citations, and building authoritative links.', output: 'Local Authority Signals' },
      { phase: 'STAGE 06', title: 'Optimise', desc: 'Tracking regional ranking movements and expanding keyword coverage.', output: 'Monthly Regional SEO Report' },
    ],
    faqs: [
      { question: 'Do you support bilingual English and Arabic SEO?', answer: 'Yes. We optimize both English and native Arabic search queries, including culturally resonant keywords and full RTL web formatting.' }
    ],
    relatedServices: ['technical-seo-audit', 'geo-ai-search-optimization', 'google-ads-ppc'],
    relatedIndustries: ['Real Estate', 'Legal & Advisory', 'Healthcare', 'Hospitality'],
    ctaTitle: 'Dominate local and regional search in your industry.',
    ctaButtonText: 'Plan Regional Search Strategy',
    seo: {
      title: 'Local SEO Services & Local SEO Agency Dubai | OmnioEdge',
      description: 'Dedicated local SEO agency in Dubai delivering bilingual English and Arabic local SEO services across Dubai, Abu Dhabi, Sharjah, and the GCC.'
    }
  },

  'google-ads-ppc': {
    slug: 'google-ads-ppc',
    parentCategory: 'digital-marketing-seo',
    title: 'Google Ads & Paid Search Management',
    category: 'Digital Marketing & SEO',
    eyebrow: 'PRACTICE 05 / PAID SEARCH',
    summary: 'High-intent Google Ads PPC campaigns engineered to capture ready-to-buy commercial prospects. Negative keyword pruning, high-converting ad copy, message-matched landing pages, and strict ROAS tracking.',
    valueProposition: 'Untuned Google Ads campaigns burn thousands in budget on broad, irrelevant clicks. We focus strictly on bottom-of-funnel commercial keywords that generate qualified sales opportunities.',
    targetAudience: ['B2B Sales Teams', 'E-Commerce Brands', 'High-Ticket Service Businesses'],
    problemsSolved: [
      { problem: 'Wasted Ad Spend on Irrelevant Search Terms', solution: 'We implement rigorous exact-match strategies and negative keyword matrices to eliminate unqualified clicks.' },
      { problem: 'High Cost Per Acquisition (CPA)', solution: 'We pair ad groups with dedicated, high-speed landing pages that dramatically improve Quality Scores and lower bid costs.' }
    ],
    deliverables: ['Custom Google Ads Account Architecture', 'Commercial-Intent Keyword Selection', 'High-Converting Ad Copy & Asset Extensions', 'Dedicated Landing Page Recommendations', 'End-to-End Offline Conversion Tracking Setup'],
    technologies: ['Google Ads', 'Google Tag Manager', 'GA4', 'HubSpot API'],
    process: [
      { phase: 'STAGE 01', title: 'Discover', desc: 'Auditing past ad spend, competitor bid strategies, and target unit economics.', output: 'PPC Commercial Audit' },
      { phase: 'STAGE 02', title: 'Define', desc: 'Structuring single-theme ad groups, negative keyword lists, and target CPA goals.', output: 'Campaign Strategy Deck' },
      { phase: 'STAGE 03', title: 'Design', desc: 'Writing compelling ad headlines, descriptions, callouts, and landing page wireframes.', output: 'Creative Ad Assets' },
      { phase: 'STAGE 04', title: 'Develop', desc: 'Configuring conversion tracking pixels, value-based bidding, and CRM sync.', output: 'Tracking Verification' },
      { phase: 'STAGE 05', title: 'Launch', desc: 'Launching campaigns with controlled initial budgets to validate conversion rate.', output: 'Live Campaign Launch' },
      { phase: 'STAGE 06', title: 'Optimise', desc: 'Weekly bid adjustments, search query analysis, and budget reallocation to top-performing ads.', output: 'Weekly ROAS Reporting' },
    ],
    faqs: [
      { question: 'What monthly ad spend do you recommend to start?', answer: 'We typically recommend a minimum ad spend of $3,000–$5,000/month to collect sufficient search volume and conversion data to optimize bid strategies effectively.' }
    ],
    relatedServices: ['landing-page-systems', 'technical-seo-audit', 'ecommerce-conversion-cro'],
    relatedIndustries: ['Real Estate', 'Legal & Advisory', 'Education', 'B2B SaaS'],
    ctaTitle: 'Stop wasting budget and capture qualified search demand.',
    ctaButtonText: 'Request a Paid Search Audit',
    seo: {
      title: 'Google Ads & Paid Search Management Agency | OMNIOEDGE',
      description: 'High-intent Google Ads management, PPC optimization, and conversion-focused paid search campaigns.'
    }
  },

  'geo-ai-search-optimization': {
    slug: 'geo-ai-search-optimization',
    parentCategory: 'digital-marketing-seo',
    title: 'Generative Engine Optimization (GEO)',
    category: 'Digital Marketing & SEO',
    eyebrow: 'PRACTICE 05 / AI SEARCH',
    summary: 'Delivering Generative Engine Optimisation in the UAE and AI search optimisation in Dubai so your brand earns trusted citations across ChatGPT Search, Perplexity AI, and Google AI Overviews.',
    valueProposition: 'Modern decision-makers no longer click through ten blue Google links — they ask AI search engines for recommendations. We engineer your brand footprint so AI models cite and recommend your services.',
    targetAudience: ['Innovative Enterprise Brands', 'Tech Leaders', 'High-Value Professional Services'],
    problemsSolved: [
      { problem: 'Invisible When Buyers Ask AI for Recommendations', solution: 'We optimize factual entity schema, brand co-citations, and authoritative industry references so AI LLMs cite you.' },
      { problem: 'Loss of Traffic from Google AI Overviews', solution: 'We format your content with clear, direct answer structures that Google selects for summary snippets.' }
    ],
    deliverables: ['AI Search Engine Visibility Audit (ChatGPT / Perplexity)', 'Factual Entity Graph & Wikidata Structuring', 'Direct-Answer Editorial Content Optimization', 'Authoritative Citation & Digital PR Footprint', 'Quarterly AI Engine Recommendation Benchmark'],
    technologies: ['ChatGPT Search', 'Perplexity Pro', 'Google Search Console', 'Wikidata', 'JSON-LD Entity Graph'],
    process: [
      { phase: 'STAGE 01', title: 'Discover', desc: 'Benchmarking whether AI engines currently mention your brand for commercial queries.', output: 'AI Engine Citation Audit' },
      { phase: 'STAGE 02', title: 'Define', desc: 'Identifying authoritative sources and reference databases that LLMs weight highest in your sector.', output: 'Entity Authority Blueprint' },
      { phase: 'STAGE 03', title: 'Design', desc: 'Structuring website content into concise, fact-dense formats easily synthesized by AI parsers.', output: 'Direct-Answer Editorial Specs' },
      { phase: 'STAGE 04', title: 'Develop', desc: 'Implementing complex semantic schema graphs linking company entities to trusted third-party registers.', output: 'Entity Schema Deployment' },
      { phase: 'STAGE 05', title: 'Launch', desc: 'Publishing authoritative thought leadership and distributing citations across trusted platforms.', output: 'Authority Citation Network' },
      { phase: 'STAGE 06', title: 'Optimise', desc: 'Continuously prompting AI engines with target commercial questions to monitor recommendation share.', output: 'Quarterly GEO Benchmark' },
    ],
    faqs: [
      { question: 'How does Generative Engine Optimization (GEO) differ from traditional SEO?', answer: 'Traditional SEO targets search keywords and backlinks to rank in search results. GEO targets semantic entity authority, statistical co-citations, and structured factual answers so AI models synthesize and recommend your business directly.' }
    ],
    relatedServices: ['technical-seo-audit', 'local-international-seo', 'custom-website-development'],
    relatedIndustries: ['FinTech', 'Legal & Advisory', 'Healthcare', 'Technology & B2B SaaS'],
    ctaTitle: 'Future-proof your search acquisition for the AI era.',
    ctaButtonText: 'Request a GEO Visibility Assessment',
    seo: {
      title: 'AI Search Optimisation Dubai & GEO Agency UAE | OmnioEdge',
      description: 'Generative Engine Optimisation (GEO) in the UAE and AI search optimisation in Dubai to earn trusted citations across ChatGPT and AI Overviews.'
    }
  },

  // -----------------------------------------------------------------------
  // Division 06: Hosting, Cloud & Digital Care
  // -----------------------------------------------------------------------
  'managed-cloud-edge-hosting': {
    slug: 'managed-cloud-edge-hosting',
    parentCategory: 'hosting-cloud-care',
    title: 'Managed Cloud & Edge CDN Hosting',
    category: 'Hosting, Cloud & Digital Care',
    eyebrow: 'PRACTICE 06 / CLOUD HOSTING',
    summary: 'Enterprise-grade edge hosting and content delivery on Cloudflare and AWS. Sub-100ms global latency, automatic SSL, enterprise DDoS protection, and 99.99% guaranteed uptime.',
    valueProposition: 'Slow shared hosting servers cause slow page loads, database bottlenecks, and frequent outages. We deploy your site across hundreds of edge locations worldwide for instant global delivery.',
    targetAudience: ['High-Traffic Websites', 'Global Enterprise Brands', 'E-Commerce Stores with Flash Sales'],
    problemsSolved: [
      { problem: 'Website Slowdowns During Traffic Spikes', solution: 'We cache static assets and HTML at the network edge, handling millions of concurrent hits with zero lag.' },
      { problem: 'Frequent Server Downtime and Outages', solution: 'We configure distributed multi-region failover that keeps your platform operational even during server failures.' }
    ],
    deliverables: ['Cloudflare Enterprise / AWS Cloud Setup', 'Custom Edge Caching Rules & Header Optimization', 'Automated Global SSL & TLS 1.3 Encryption', 'Enterprise DDoS Mitigation & Bot Protection', '24/7 Global Uptime Monitoring Dashboard'],
    technologies: ['Cloudflare Edge', 'AWS CloudFront', 'Route53', 'Terraform', 'Datadog'],
    process: [
      { phase: 'STAGE 01', title: 'Discover', desc: 'Auditing current hosting infrastructure, traffic spikes, server response times, and vulnerabilities.', output: 'Infrastructure Health Audit' },
      { phase: 'STAGE 02', title: 'Define', desc: 'Designing distributed edge caching policies, DNS routing, and security layers.', output: 'Cloud Architecture Spec' },
      { phase: 'STAGE 03', title: 'Design', desc: 'Configuring custom caching rules, image optimization pipelines, and security firewalls.', output: 'Edge Configuration Blueprint' },
      { phase: 'STAGE 04', title: 'Develop', desc: 'Deploying staging environments, testing SSL handshakes, and verifying cache hit ratios.', output: 'Staging Cloud Environment' },
      { phase: 'STAGE 05', title: 'Launch', desc: 'Performing seamless DNS migration with zero server downtime for live visitors.', output: 'Production Cloud Cutover' },
      { phase: 'STAGE 06', title: 'Optimise', desc: 'Continuous monitoring of edge response times, cache efficiency, and security logs.', output: 'Monthly Cloud Performance SLA' },
    ],
    faqs: [
      { question: 'What is edge hosting and how does it improve website speed?', answer: 'Edge hosting stores and serves your website from hundreds of data centers around the world closest to the user. A visitor in London, Dubai, or New York loads the site from their local city node in milliseconds.' }
    ],
    relatedServices: ['website-security-hardening', 'continuous-digital-care', 'custom-website-development'],
    relatedIndustries: ['FinTech', 'E-Commerce Brands', 'Real Estate', 'Logistics'],
    ctaTitle: 'Upgrade your digital platforms to enterprise edge infrastructure.',
    ctaButtonText: 'Discuss Managed Cloud Hosting',
    seo: {
      title: 'Managed Cloud & Edge CDN Hosting (Cloudflare & AWS) | OMNIOEDGE',
      description: 'Ultra-low latency managed edge hosting on Cloudflare and AWS with enterprise DDoS protection and 99.99% uptime.'
    }
  },

  'website-security-hardening': {
    slug: 'website-security-hardening',
    parentCategory: 'hosting-cloud-care',
    title: 'Security Audits & Vulnerability Hardening',
    category: 'Hosting, Cloud & Digital Care',
    eyebrow: 'PRACTICE 06 / CYBERSECURITY',
    summary: 'Protect your brand reputation and customer data. Comprehensive vulnerability scanning, Web Application Firewall (WAF) configuration, brute-force mitigation, and strict Content Security Policies (CSP).',
    valueProposition: 'A single website compromise or data leak can devastate client trust and incur severe regulatory fines. We harden your digital perimeter against automated bots, malware, and injection attacks.',
    targetAudience: ['Financial & Wealth Firms', 'E-Commerce Brands Handling Payments', 'Corporate Portals Storing Customer Data'],
    problemsSolved: [
      { problem: 'Vulnerability to Automated Bot & Brute-Force Attacks', solution: 'We implement managed Web Application Firewalls (WAF) that block malicious IP ranges and credential stuffing.' },
      { problem: 'Cross-Site Scripting (XSS) and Clickjacking Risks', solution: 'We enforce strict Content Security Policies (CSP) and secure HTTP response headers.' }
    ],
    deliverables: ['Comprehensive Web Vulnerability Audit Report', 'WAF Firewall & Rate Limiting Rules', 'Content Security Policy (CSP) Implementation', 'SSL/TLS 1.3 Modernization & HSTS Preload', 'Automated Daily Malware & Integrity Scanning'],
    technologies: ['Cloudflare WAF', 'OWASP ZAP', 'Let\'s Encrypt / Cloudflare SSL', 'SecurityHeaders.com'],
    process: [
      { phase: 'STAGE 01', title: 'Discover', desc: 'Running vulnerability scans against OWASP Top 10 web vulnerabilities.', output: 'Vulnerability Audit Report' },
      { phase: 'STAGE 02', title: 'Define', desc: 'Specifying firewall rule sets, rate-limiting thresholds, and CSP directives.', output: 'Hardening Roadmap' },
      { phase: 'STAGE 03', title: 'Design', desc: 'Configuring custom challenge pages (Turnstile) that block bots without annoying users.', output: 'WAF Security Rules' },
      { phase: 'STAGE 04', title: 'Develop', desc: 'Implementing security headers, sanitizing form inputs, and disabling insecure protocols.', output: 'Hardened Staging Environment' },
      { phase: 'STAGE 05', title: 'Launch', desc: 'Deploying security policies to live traffic and verifying A+ ratings on security scanners.', output: 'Security Certification' },
      { phase: 'STAGE 06', title: 'Optimise', desc: 'Reviewing blocked attack logs weekly and updating threat rules continuously.', output: 'Monthly Security Review' },
    ],
    faqs: [
      { question: 'Will security hardening slow down our website?', answer: 'No. Our security measures run on distributed edge networks that inspect traffic in microseconds, often speeding up the website by filtering out resource-draining malicious scrapers.' }
    ],
    relatedServices: ['managed-cloud-edge-hosting', 'continuous-digital-care', 'custom-website-development'],
    relatedIndustries: ['Financial Services', 'Healthcare', 'Legal & Advisory'],
    ctaTitle: 'Protect your digital presence and customer data.',
    ctaButtonText: 'Request a Security Hardening Audit',
    seo: {
      title: 'Website Security Hardening & Vulnerability Audits | OMNIOEDGE',
      description: 'Web Application Firewall (WAF) configuration, vulnerability audits, and proactive security hardening for web platforms.'
    }
  },

  'continuous-digital-care': {
    slug: 'continuous-digital-care',
    parentCategory: 'hosting-cloud-care',
    title: '24/7 Monitoring & SLA Digital Care',
    category: 'Hosting, Cloud & Digital Care',
    eyebrow: 'PRACTICE 06 / DIGITAL CARE',
    summary: 'Our partnership does not end when your website launches. Proactive 24/7 uptime monitoring, daily off-site backups, security patching, and dedicated monthly engineering support with guaranteed SLA response.',
    valueProposition: 'Web platforms require continuous maintenance to prevent silent errors, broken forms, and performance degradation. We manage your technology so your team can focus on business growth.',
    targetAudience: ['Enterprises Without Dedicated Internal Dev Teams', 'High-Growth E-Commerce Stores', 'Mission-Critical Digital Platforms'],
    problemsSolved: [
      { problem: 'Silent Website Outages or Broken Lead Forms', solution: 'We run real-time synthetic monitoring every 60 seconds that alerts our engineers instantly if a form or page fails.' },
      { problem: 'Unexpected Plugin Breaking Changes', solution: 'We test all CMS and framework updates in isolated staging environments before promoting them to production.' },
      { problem: 'No Developer Available for Urgent Updates', solution: 'You have direct access to senior engineers with guaranteed emergency response times within our SLA.' }
    ],
    deliverables: ['24/7 Real-Time Synthetic Uptime & Form Monitoring', 'Daily Automated Off-Site Backups (30-Day Retention)', 'Tested CMS, Framework & Security Patching', 'Allocated Monthly Developer Support Hours', 'Monthly Performance, Security & SEO Health Reports'],
    technologies: ['Uptime Kuma', 'Datadog', 'S3 Glacier Backups', 'GitHub Actions', 'Lighthouse CI'],
    process: [
      { phase: 'STAGE 01', title: 'Discover', desc: 'Auditing platform dependencies, third-party integrations, and critical user funnels to monitor.', output: 'Digital Care Setup Map' },
      { phase: 'STAGE 02', title: 'Define', desc: 'Establishing SLA response windows, backup retention schedules, and emergency contacts.', output: 'SLA Agreement' },
      { phase: 'STAGE 03', title: 'Design', desc: 'Configuring synthetic monitoring robots across global locations and alert channels.', output: 'Monitoring Infrastructure' },
      { phase: 'STAGE 04', title: 'Develop', desc: 'Setting up automated offsite backup scripts and staging deployment pipelines.', output: 'Automated Care Pipeline' },
      { phase: 'STAGE 05', title: 'Launch', desc: 'Activating 24/7 care coverage and establishing your priority support portal.', output: 'Active SLA Coverage' },
      { phase: 'STAGE 06', title: 'Optimise', desc: 'Delivering monthly executive health reports and completing requested feature updates.', output: 'Monthly Care Report' },
    ],
    faqs: [
      { question: 'What is your response time for critical emergencies?', answer: 'Under our Priority SLA, critical downtime or security incidents receive engineer response within 1 hour, 24/7/365.' },
      { question: 'Can unused monthly developer hours roll over?', answer: 'Yes. Up to 50% of unused monthly development hours can roll over into the following billing month.' }
    ],
    relatedServices: ['managed-cloud-edge-hosting', 'website-security-hardening', 'custom-website-development'],
    relatedIndustries: ['Real Estate', 'Healthcare', 'FinTech', 'E-Commerce Brands'],
    ctaTitle: 'Ensure your digital assets remain fast, secure, and always online.',
    ctaButtonText: 'Choose a Digital Care Plan',
    seo: {
      title: '24/7 Website Maintenance & SLA Digital Care | OMNIOEDGE',
      description: 'Proactive 24/7 uptime monitoring, automated backups, security patching, and dedicated developer SLA support.'
    }
  }
};

// Merge all expanded UAE/GCC capabilities into both the detailed registry and division summaries
Object.assign(detailedServicesData, expandedDetailedServices);
for (const divSlug of Object.keys(additionalDivisionServices)) {
  if (serviceDivisionsData[divSlug]) {
    serviceDivisionsData[divSlug].services.push(...additionalDivisionServices[divSlug]);
  }
}

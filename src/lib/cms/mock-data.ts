import type { ServiceData, IndustryData, LocationData, CaseStudyData, ArticleData, GenericPageData } from '../../types/content';

export const servicesData: Record<string, ServiceData> = {
  'web-design': {
    slug: 'web-design',
    title: 'Editorial Web Design & Spatial Interfaces',
    category: 'Design Systems',
    eyebrow: '01 / BRAND INTERFACES',
    summary: 'Crafting sovereign digital identities that merge Swiss modernist graphic discipline with fluid interactive architecture. Designed for brands that refuse algorithmic sameness.',
    deliverables: ['Custom Typography & Token Hierarchies', 'Responsive Spatial Wireframes', 'Design System Documentation', 'Interactive Micro-Prototypes'],
    vectors: [
      { vector: 'Vector A', title: 'Typographic Tension', desc: 'Curated editorial contrasts that convey institutional permanence.' },
      { vector: 'Vector B', title: 'Zero Monolith Tokens', desc: 'Framework-agnostic design tokens synchronized directly into code.' },
      { vector: 'Vector C', title: 'Tactile Motion', desc: 'Performant GSAP scroll triggers that feel organic rather than decorative.' }
    ],
    features: [
      { title: 'Sub-Second Visual Balance', desc: 'Eliminating layout shift through rigorous aspect-ratio reservation and typographic metrics.' },
      { title: 'Sovereign Visual Distinction', desc: 'Bespoke design systems that cannot be replicated with off-the-shelf component libraries.' },
      { title: 'Editorial Storytelling', desc: 'Pacing visual rhythm to guide enterprise buyers through complex strategic narratives.' }
    ],
    process: [
      { phase: 'PHASE 01', title: 'Brand Deconstruction', desc: 'Forensic evaluation of current brand perception, competitor homogenization, and typography.', output: 'Visual Positioning Audit' },
      { phase: 'PHASE 02', title: 'Spatial Prototyping', desc: 'Rapid low-fidelity exploration of asymmetric grids, reading rhythm, and container ratios.', output: 'Spatial Wireframes' },
      { phase: 'PHASE 03', title: 'Design System Engineering', desc: 'Production of token hierarchies, color contrasts, interactive states, and component specs.', output: 'Figma Token Library' },
      { phase: 'PHASE 04', title: 'Motion Choreography', desc: 'Fine-tuning scroll triggers, page transitions, and tactile hover interactions.', output: 'Interactive Specs' }
    ],
    faqs: [
      { question: 'How does your web design approach differ from traditional agencies?', answer: 'We do not use pre-made WordPress or Webflow templates. Every interface is architected from first principles using custom typography, programmatic design tokens, and rigorous Swiss modernist grids.' },
      { question: 'Do you deliver Figma files or production code?', answer: 'We deliver both. Our design system is integrated with code-ready design tokens so that developers can implement interfaces without translation errors.' }
    ],
    relatedServices: ['website-development', 'ui-ux-design', 'ecommerce-development'],
    relatedIndustries: ['healthcare', 'finance', 'jewellery-luxury'],
    seo: {
      title: 'Editorial Web Design & Spatial Interfaces | OMNIOEDGE',
      description: 'Bespoke editorial web design, Swiss typographic systems, and high-performance brand interfaces for ambitious institutions worldwide.'
    }
  },

  'website-development': {
    slug: 'website-development',
    title: 'Full-Stack Headless Web & Platform Development',
    category: 'Engineering',
    eyebrow: '02 / COMPUTATION',
    summary: 'Engineered from first principles on modern decoupled infrastructure. We construct ultra-low latency global web platforms balancing semantic rigor with sub-second execution.',
    deliverables: ['Headless Content Architecture', 'Edge SSR & Static Prerendering', 'Strict TypeScript Codebase', 'Automated CI/CD Pipeline'],
    vectors: [
      { vector: 'Vector A', title: 'Zero Monolith Stack', desc: 'Decoupling frontend interfaces from backend CMS and transactional logic.' },
      { vector: 'Vector B', title: 'Sub-100ms TTFB', desc: 'Distributed edge caching via Cloudflare Workers to serve pages instantly worldwide.' },
      { vector: 'Vector C', title: 'Type-Safe Integrity', desc: 'End-to-end Zod schemas ensuring CMS updates never break frontend rendering.' }
    ],
    features: [
      { title: 'Edge Cloud Execution', desc: 'Delivering static prerendered HTML with dynamic edge API endpoints where needed.' },
      { title: 'Core Web Vitals Mastery', desc: 'Consistent 99+ Google PageSpeed benchmarks with zero cumulative layout shift.' },
      { title: 'Enterprise Security', desc: 'Hardened HTTP headers, CSP policies, and zero client-side database credentials.' }
    ],
    process: [
      { phase: 'PHASE 01', title: 'Architecture Topology', desc: 'Selecting optimal CMS bridges, edge runtime providers, and API schemas.', output: 'System Blueprint' },
      { phase: 'PHASE 02', title: 'Component Scaffolding', desc: 'Developing semantic, accessible Astro and React components.', output: 'UI Component Tree' },
      { phase: 'PHASE 03', title: 'CMS Integration', desc: 'Configuring dynamic route resolvers, draft previews, and webhook triggers.', output: 'Live Content Pipeline' },
      { phase: 'PHASE 04', title: 'Edge Deployment', desc: 'Benchmarking worldwide latency, CDN cache headers, and Lighthouse audits.', output: 'Production Release' }
    ],
    faqs: [
      { question: 'Why do you prioritize Astro for web development?', answer: 'Astro provides zero JavaScript by default, generating pure HTML and CSS that loads in milliseconds while supporting selective React islands only when needed.' },
      { question: 'Can our marketing team edit content without developers?', answer: 'Yes. We connect the platform to headless CMS platforms like Storyblok, enabling visual editing and real-time draft previews.' }
    ],
    relatedServices: ['web-design', 'ecommerce-development', 'technical-seo-services'],
    relatedIndustries: ['finance', 'logistics', 'it-telecom'],
    seo: {
      title: 'Full-Stack Headless Web & Platform Development | OMNIOEDGE',
      description: 'High-performance headless web development, decoupled architectures, and edge-native platforms built for enterprise speed.'
    }
  },

  'ecommerce-development': {
    slug: 'ecommerce-development',
    title: 'Next-Gen Flagship Commerce & Transactional Systems',
    category: 'Commerce',
    eyebrow: '03 / TRANSACTION',
    summary: 'High-concurrency global commerce engines. We replace clunky legacy monoliths with lightning-fast headless checkout pipelines that maximize conversion velocity.',
    deliverables: ['Headless Shopify / Commerce Engine', 'Multi-Currency & Regional Routing', 'Sub-Second Checkout Flow', 'ERP & Inventory Sync'],
    vectors: [
      { vector: 'Vector A', title: 'Conversion Velocity', desc: 'Instant page transitions that reduce shopping cart abandonment.' },
      { vector: 'Vector B', title: 'Global Localization', desc: 'Automated tax, currency, and language adaptation at the network edge.' },
      { vector: 'Vector C', title: 'Scalable Ingestion', desc: 'Handling massive flash-sale traffic spikes without downtime.' }
    ],
    features: [
      { title: 'Zero Cart Friction', desc: 'One-click checkout integrations optimized for mobile devices and digital wallets.' },
      { title: 'Decoupled Storefronts', desc: 'Front-end design agility that operates independently from inventory and logistics backends.' }
    ],
    process: [
      { phase: 'PHASE 01', title: 'Catalog Modeling', desc: 'Structuring product schemas, variant matrices, and regional pricing.', output: 'Commerce Schema' },
      { phase: 'PHASE 02', title: 'Storefront Build', desc: 'Engineering ultra-fast product listing pages and immersive detail canvases.', output: 'Storefront UI' },
      { phase: 'PHASE 03', title: 'Cart & Payment Sync', desc: 'Integrating Stripe, Shopify Checkout, and fraud mitigation layers.', output: 'Secure Transaction Flow' },
      { phase: 'PHASE 04', title: 'Stress & Load Testing', desc: 'Simulating concurrent buyer traffic and validating order webhooks.', output: 'Audited Commerce Platform' }
    ],
    faqs: [
      { question: 'Do you build on Shopify Plus or custom engines?', answer: 'We specialize in headless Shopify Plus architectures and custom MACH-compliant commerce backends depending on enterprise scale.' }
    ],
    relatedServices: ['website-development', 'web-design', 'search-engine-optimization'],
    relatedIndustries: ['retail', 'jewellery-luxury', 'fashion-fitness'],
    seo: {
      title: 'Next-Gen Flagship Commerce & Transactional Systems | OMNIOEDGE',
      description: 'Headless e-commerce development, high-velocity checkout platforms, and global retail architecture.'
    }
  },

  'custom-software-development': {
    slug: 'custom-software-development',
    title: 'Sovereign Software & Distributed Architecture',
    category: 'Engineering',
    eyebrow: '04 / SOVEREIGN CODE',
    summary: 'Architecting proprietary digital platforms, executive intelligence portals, and distributed microservices that establish unassailable technological moats.',
    deliverables: ['Custom Web Application', 'Role-Based Access Control', 'Distributed Microservices', 'Automated Unit & E2E Testing'],
    vectors: [
      { vector: 'Vector A', title: 'Domain Modeling', desc: 'Tailored business logic that replaces fragmented SaaS subscriptions.' },
      { vector: 'Vector B', title: 'Data Sovereignty', desc: 'Zero third-party vendor lock-in with self-hosted cloud data boundaries.' },
      { vector: 'Vector C', title: 'Security Hardening', desc: 'End-to-end cryptographic encryption and strict SOC2/GDPR compliance.' }
    ],
    process: [
      { phase: 'PHASE 01', title: 'Domain Analysis', desc: 'Deconstructing core business logic and operational constraints.', output: 'Domain Blueprint' },
      { phase: 'PHASE 02', title: 'API & Schema Design', desc: 'Designing OpenAPI contracts, GraphQL schemas, and PostgreSQL models.', output: 'Data Specification' },
      { phase: 'PHASE 03', title: 'Iterative Sprints', desc: 'Building modular services with automated test coverage.', output: 'Verified Codebase' },
      { phase: 'PHASE 04', title: 'Deployment & Telemetry', desc: 'Provisioning multi-region failovers and real-time logging.', output: 'Production Cluster' }
    ],
    relatedServices: ['website-development', 'custom-api-integration', 'applied-ai-architecture'],
    relatedIndustries: ['finance', 'healthcare', 'logistics'],
    seo: {
      title: 'Sovereign Software & Distributed Architecture | OMNIOEDGE',
      description: 'Custom enterprise software development, distributed microservices, and bespoke software platforms.'
    }
  },

  'mobile-application-development': {
    slug: 'mobile-application-development',
    title: 'Cross-Platform Native & Mobile Applications',
    category: 'Engineering',
    eyebrow: '05 / MOBILE SYSTEMS',
    summary: 'High-fidelity iOS and Android applications engineered for fluid 120Hz gesture interaction, offline data synchronization, and biometric security.',
    deliverables: ['iOS & Android Applications', 'Offline Sync Engine', 'Push Notification Pipelines', 'App Store Compliance'],
    vectors: [
      { vector: 'Vector A', title: 'Native Fluidity', desc: 'Hardware-accelerated animations and natural swipe gestures.' },
      { vector: 'Vector B', title: 'Offline-First DB', desc: 'Local SQLite/WatermelonDB storage synced transparently upon reconnection.' }
    ],
    relatedServices: ['custom-software-development', 'ui-ux-design', 'custom-api-integration'],
    relatedIndustries: ['healthcare', 'finance', 'on-demand'],
    seo: {
      title: 'Cross-Platform Native & Mobile Applications | OMNIOEDGE',
      description: 'High-performance iOS and Android mobile app engineering with offline synchronization and native fluidity.'
    }
  },

  'search-engine-optimization': {
    slug: 'search-engine-optimization',
    title: 'Enterprise Search Architecture & Algorithmic Growth',
    category: 'Search & Intelligence',
    eyebrow: '06 / SEARCH TOPOLOGY',
    summary: 'Moving beyond superficial keyword stuffing to structural content modeling, semantic entity mapping, and technical search authority that drives commercial compounding.',
    deliverables: ['Technical SEO Audit', 'Semantic Entity Architecture', 'Internal Link Graph Optimization', 'Continuous Ranking Telemetry'],
    vectors: [
      { vector: 'Vector A', title: 'Entity Authority', desc: 'Establishing verifiable Schema.org knowledge graphs that search engines trust.' },
      { vector: 'Vector B', title: 'Indexation Efficiency', desc: 'Optimizing crawl budgets and eliminating duplicate canonical conflicts.' },
      { vector: 'Vector C', title: 'Commercial Intent', desc: 'Targeting high-ticket enterprise decision-maker queries rather than vanity volume.' }
    ],
    process: [
      { phase: 'PHASE 01', title: 'Forensic Audit', desc: 'Crawling site architecture to pinpoint indexation leaks, redirect chains, and schema errors.', output: 'Technical SEO Monograph' },
      { phase: 'PHASE 02', title: 'Ontology Modeling', desc: 'Structuring content pillars, cluster relationships, and JSON-LD entities.', output: 'Content Taxonomy' },
      { phase: 'PHASE 03', title: 'Algorithmic Optimization', desc: 'Refactoring page speed, Core Web Vitals, and semantic HTML markup.', output: 'Optimized Codebase' },
      { phase: 'PHASE 04', title: 'Compounding Moats', desc: 'Monitoring ranking vectors, Google Search Console telemetry, and AI citation visibility.', output: 'Quarterly Growth Report' }
    ],
    faqs: [
      { question: 'How is this different from traditional agency SEO?', answer: 'We engineer SEO into the code architecture itself—semantic HTML, fast TTFB, structured JSON-LD entities, and programmatic internal linking—rather than relying on shallow blog posts and cheap backlinks.' }
    ],
    relatedServices: ['technical-seo-services', 'website-development', 'lead-generation'],
    relatedIndustries: ['finance', 'legal', 'healthcare'],
    seo: {
      title: 'Enterprise Search Architecture & Algorithmic Growth | OMNIOEDGE',
      description: 'Technical enterprise SEO, semantic entity architecture, and programmatic search growth for category leaders.'
    }
  },

  'technical-seo-services': {
    slug: 'technical-seo-services',
    title: 'Core Web Vitals, Crawl Topologies & Edge Indexing',
    category: 'Search & Intelligence',
    eyebrow: '07 / TECHNICAL SEO',
    summary: 'Forensic code-level SEO optimization. We resolve indexation bottlenecks, execute zero-downtime domain migrations, and configure sub-second Core Web Vitals.',
    deliverables: ['Lighthouse 100/100 Audits', 'XML Sitemap Governance', 'Robots.txt & Canonical Directives', 'Hreflang Multi-Region Maps'],
    vectors: [
      { vector: 'Vector A', title: 'Crawl Topologies', desc: 'Ensuring search spiders discover and render deep pages without wasting crawl budget.' },
      { vector: 'Vector B', title: 'Server-Side Speed', desc: 'Sub-millisecond Edge SSR eliminating client-side rendering delays.' }
    ],
    relatedServices: ['search-engine-optimization', 'website-development'],
    relatedIndustries: ['logistics', 'retail', 'education'],
    seo: {
      title: 'Technical SEO Services & Edge Indexing | OMNIOEDGE',
      description: 'Forensic technical SEO, Core Web Vitals engineering, and crawl budget optimization for complex websites.'
    }
  },

  'local-seo-marketing-services': {
    slug: 'local-seo-marketing-services',
    title: 'Multi-Regional & Sovereign Market Positioning',
    category: 'Search & Intelligence',
    eyebrow: '08 / REGIONAL SEARCH',
    summary: 'Dominating high-value regional searches across global financial centers and commercial territories with localized schema graphs and geo-targeted authority.',
    deliverables: ['Regional Entity Graph', 'Geo-Targeted Landing Architectures', 'Local Citation Alignment', 'Google Business Profile Governance'],
    relatedServices: ['search-engine-optimization', 'lead-generation'],
    relatedIndustries: ['real-estate', 'legal', 'healthcare'],
    seo: {
      title: 'Multi-Regional & Local SEO Services | OMNIOEDGE',
      description: 'Sovereign multi-location SEO and regional market positioning for international enterprises.'
    }
  },

  'ppc-advertising': {
    slug: 'ppc-advertising',
    title: 'High-Precision Capital Allocation & Algorithmic Media',
    category: 'Growth',
    eyebrow: '09 / PAID ACQUISITION',
    summary: 'Eliminating wasted advertising spend. We deploy quantitative media buying strategies across Google Search, LinkedIn B2B, and programmatic display channels.',
    deliverables: ['Paid Search Architecture', 'Account Restructuring', 'Dynamic Landing Page Pairs', 'Attribution Modeling'],
    vectors: [
      { vector: 'Vector A', title: 'Negative Waste Filtration', desc: 'Ruthlessly cutting low-intent queries and invalid click traffic.' },
      { vector: 'Vector B', title: 'Margin Optimization', desc: 'Focusing bids on services and contracts with highest customer lifetime value.' }
    ],
    relatedServices: ['lead-generation', 'search-engine-optimization'],
    relatedIndustries: ['finance', 'legal', 'it-telecom'],
    seo: {
      title: 'PPC Advertising & Capital Allocation | OMNIOEDGE',
      description: 'Algorithmic PPC management, Google Ads enterprise strategy, and B2B paid media governance.'
    }
  },

  'lead-generation': {
    slug: 'lead-generation',
    title: 'B2B Conversion Systems & Pipeline Architecture',
    category: 'Growth',
    eyebrow: '10 / CONVERSION ARCHITECTURE',
    summary: 'Transforming passive website traffic into qualified enterprise pipeline. We design frictionless intake funnels, instant CRM routing, and multi-touch nurture tracks.',
    deliverables: ['Conversion Rate Optimization', 'Interactive Inquiry Calculators', 'CRM & HubSpot Webhook Pipeline', 'Automated Lead Scoring'],
    relatedServices: ['ppc-advertising', 'web-design', 'search-engine-optimization'],
    relatedIndustries: ['finance', 'construction', 'manufacturing'],
    seo: {
      title: 'B2B Lead Generation & Conversion Architecture | OMNIOEDGE',
      description: 'Systematic enterprise lead generation, frictionless intake forms, and CRM pipeline automation.'
    }
  },

  'ui-ux-design': {
    slug: 'ui-ux-design',
    title: 'Design Token Engineering & Programmatic Systems',
    category: 'Design Systems',
    eyebrow: '11 / INTERACTION DESIGN',
    summary: 'Creating scalable Figma design systems with automated GitHub token synchronization. We eliminate the friction between product design and engineering delivery.',
    deliverables: ['Atomic Design System', 'Component Variant Library', 'Accessibility Standards', 'Design-to-Code Pipeline'],
    relatedServices: ['web-design', 'website-development'],
    relatedIndustries: ['finance', 'healthcare', 'education'],
    seo: {
      title: 'UI/UX Design & Token Engineering | OMNIOEDGE',
      description: 'Systematic UI/UX design, programmatic design token engineering, and accessible design systems.'
    }
  },

  'custom-api-integration': {
    slug: 'custom-api-integration',
    title: 'Event-Driven Edge Middleware & Microservices',
    category: 'Engineering',
    eyebrow: '12 / INTEGRATION',
    summary: 'Connecting disparate enterprise silos through high-performance REST, GraphQL, and webhook middleware. We guarantee sub-second data synchronization.',
    deliverables: ['Edge Webhook Handlers', 'GraphQL Federated Gateways', 'Legacy ERP Connectors', 'Real-time Queue Consumers'],
    relatedServices: ['custom-software-development', 'website-development'],
    relatedIndustries: ['logistics', 'finance', 'manufacturing'],
    seo: {
      title: 'Custom API Integration & Edge Middleware | OMNIOEDGE',
      description: 'Enterprise API development, event-driven middleware, and microservice orchestration.'
    }
  },

  'shopify-development': {
    slug: 'shopify-development',
    title: 'Enterprise Headless Shopify & Hydrogen Platforms',
    category: 'Commerce',
    eyebrow: '13 / HEADLESS COMMERCE',
    summary: 'Unlocking infinite front-end flexibility for high-volume retail brands using Shopify Plus APIs, Hydrogen, and edge-cached product catalogs.',
    deliverables: ['Hydrogen / Astro Storefront', 'Custom App & Extension Build', 'Checkout Extensibility', 'ERP Integration'],
    relatedServices: ['ecommerce-development', 'web-design'],
    relatedIndustries: ['retail', 'jewellery-luxury', 'fashion-fitness'],
    seo: {
      title: 'Enterprise Headless Shopify Development | OMNIOEDGE',
      description: 'Headless Shopify Plus development, Hydrogen storefronts, and enterprise e-commerce engineering.'
    }
  },

  'woocommerce-development': {
    slug: 'woocommerce-development',
    title: 'High-Volume Decoupled Commerce Architecture',
    category: 'Commerce',
    eyebrow: '14 / DECOUPLED COMMERCE',
    summary: 'Re-engineering WooCommerce into a headless transactional backend with an independent static front end, eliminating traditional WordPress database bloat.',
    deliverables: ['Decoupled WooCommerce API', 'Edge Product Caching', 'Stripe Elements Integration', 'High-Speed Cart Worker'],
    relatedServices: ['ecommerce-development', 'website-development'],
    relatedIndustries: ['retail', 'sports'],
    seo: {
      title: 'Decoupled WooCommerce Development | OMNIOEDGE',
      description: 'High-speed decoupled WooCommerce platforms and headless store development.'
    }
  },

  'inbound-marketing': {
    slug: 'inbound-marketing',
    title: 'Strategic Thought Leadership & Content Distribution',
    category: 'Growth',
    eyebrow: '15 / EDITORIAL INBOUND',
    summary: 'Publishing definitive industry monographs and technical whitepapers that establish intellectual dominance and attract institutional buyers organically.',
    deliverables: ['Quarterly Monograph Strategy', 'Content Distribution Playbook', 'Executive Ghostwriting', 'Newsletter Architecture'],
    relatedServices: ['search-engine-optimization', 'lead-generation'],
    relatedIndustries: ['finance', 'legal', 'healthcare'],
    seo: {
      title: 'Strategic Inbound Marketing & Thought Leadership | OMNIOEDGE',
      description: 'Intellectual inbound marketing, technical content strategy, and thought leadership for executive buyers.'
    }
  },

  'applied-ai-architecture': {
    slug: 'applied-ai-architecture',
    title: 'Semantic Vector Ontologies & Agentic Reasoning',
    category: 'Intelligence',
    eyebrow: '16 / ARTIFICIAL INTELLIGENCE',
    summary: 'Translating proprietary corporate knowledge into actionable intelligence through vector databases, retrieval-augmented generation (RAG), and autonomous reasoning agents.',
    deliverables: ['Semantic Knowledge Graph', 'Vector Database Cluster', 'RAG Query Pipeline', 'Autonomous Agentic Bots'],
    vectors: [
      { vector: 'Vector A', title: 'Zero Hallucination', desc: 'Strict deterministic retrieval from verified corporate documents only.' },
      { vector: 'Vector B', title: 'Data Isolation', desc: 'Ensuring enterprise intellectual property is never exposed to public LLM training sets.' }
    ],
    relatedServices: ['custom-software-development', 'custom-api-integration'],
    relatedIndustries: ['healthcare', 'finance', 'legal'],
    seo: {
      title: 'Applied AI Architecture & Semantic Intelligence | OMNIOEDGE',
      description: 'Enterprise AI architecture, semantic knowledge graphs, vector retrieval, and autonomous agents.'
    }
  }
};

export const industriesData: Record<string, IndustryData> = {
  'healthcare': {
    slug: 'healthcare',
    name: 'Healthcare & Life Sciences',
    eyebrow: 'SECTOR 01 / HEALTHCARE',
    heroTitle: 'Sovereign Digital Ecosystems for Genomic & Clinical Pioneers',
    summary: 'Transforming clinical workflows, diagnostic interfaces, and patient data pipelines into HIPAA-compliant, zero-latency digital systems.',
    marketReality: 'Healthcare organizations face strict data privacy laws and fragmented legacy systems that delay patient care and compromise institutional security.',
    challenges: [
      { title: 'Siloed Patient Records', desc: 'Critical biometric datasets trapped across legacy hospital mainframe databases.' },
      { title: 'Regulatory Friction', desc: 'Stringent compliance demands requiring immutable audit logs and zero-trust data boundaries.' },
      { title: 'Diagnostic Turnaround Delays', desc: 'Slow analysis pipelines causing physician and patient diagnostic bottlenecks.' }
    ],
    strategicSolutions: [
      { title: 'Unified Sovereign Data Vault', desc: 'Consolidating regional repositories into a single encrypted, queryable interface.' },
      { title: 'Sub-Second Diagnostic Interfaces', desc: 'Edge-rendered diagnostic canvases for instantaneous clinical decision-making.' }
    ],
    applicableServices: ['custom-software-development', 'applied-ai-architecture', 'web-design'],
    seo: {
      title: 'Digital Solutions for Healthcare & Life Sciences | OMNIOEDGE',
      description: 'HIPAA-compliant healthcare platforms, genomic data architecture, and clinical digital solutions.'
    }
  },

  'finance': {
    slug: 'finance',
    name: 'Banking, Wealth & Private Equity',
    eyebrow: 'SECTOR 02 / FINANCIAL CAPITAL',
    heroTitle: 'High-Clarity Command Canvases for Global Financial Institutions',
    summary: 'Re-engineering wealth management portals, liquidity management systems, and investor reporting into calm, executive digital experiences.',
    marketReality: 'High-net-worth investors and institutional allocators demand instantaneous portfolio clarity without cognitive noise.',
    challenges: [
      { title: 'Cross-Border Complexity', desc: 'Navigating multi-currency liquidity and disparate regulatory reporting requirements.' },
      { title: 'Cluttered Interfaces', desc: 'Legacy terminal software overwhelming executive decision-makers with excessive noise.' }
    ],
    strategicSolutions: [
      { title: 'Executive Command Canvases', desc: 'Calm, high-contrast dashboards designed for instantaneous risk and liquidity assessment.' },
      { title: 'Sub-Second Telemetry Feeds', desc: 'Websocket-powered real-time asset pricing with institutional security.' }
    ],
    applicableServices: ['web-design', 'custom-software-development', 'search-engine-optimization'],
    seo: {
      title: 'Fintech & Wealth Management Platform Engineering | OMNIOEDGE',
      description: 'Institutional financial portals, wealth management UI, and capital allocation platforms.'
    }
  },

  'logistics': {
    slug: 'logistics',
    name: 'Logistics, Freight & Supply Chain',
    eyebrow: 'SECTOR 03 / GLOBAL LOGISTICS',
    heroTitle: 'Planetary Infrastructure Telemetry & Real-Time Fleet Routing',
    summary: 'Sub-second tracking interfaces, automated route optimization, and edge sensor ingestion across international maritime and land transport corridors.',
    marketReality: 'Supply chain vulnerabilities require real-time visibility from factory floor to final destination.',
    challenges: [
      { title: 'Telemetry Latency', desc: 'Delays in ingesting multi-modal sensor data from maritime and terrestrial fleets.' },
      { title: 'Customs Bottlenecks', desc: 'Manual documentation errors stalling cross-border freight movements.' }
    ],
    strategicSolutions: [
      { title: 'Edge Sensor Ingestion', desc: 'Processing thousands of GPS and temperature events per second on distributed edge nodes.' },
      { title: 'Automated Customs Workflows', desc: 'Type-safe digital bill-of-lading generation and compliance handshakes.' }
    ],
    applicableServices: ['custom-software-development', 'custom-api-integration', 'website-development'],
    seo: {
      title: 'Logistics & Supply Chain Digital Architecture | OMNIOEDGE',
      description: 'Real-time fleet telemetry, supply chain digital platforms, and logistics software engineering.'
    }
  },

  'real-estate': {
    slug: 'real-estate',
    name: 'Real Estate & Institutional Property',
    eyebrow: 'SECTOR 04 / REAL ESTATE',
    heroTitle: 'Spatial Portfolios & Capital Platforms for Premier Asset Developers',
    summary: 'Immersive digital monographs, interactive architectural floorplates, and investor deal rooms for luxury property developers and REITs.',
    marketReality: 'Premier properties require high-touch digital representations that match the physical architectural caliber of the spaces.',
    challenges: [
      { title: 'Commodity Portals', desc: 'Generic listing templates that undermine multi-million dollar architectural investments.' },
      { title: 'Slow Asset Exploration', desc: 'Heavy unoptimized media rendering that causes high bounce rates among global buyers.' }
    ],
    strategicSolutions: [
      { title: 'Museum-Grade Property Showcases', desc: 'Sub-second progressive image loading with spatial architectural floorplans.' },
      { title: 'Private Investor Rooms', desc: 'Encrypted deal rooms for institutional capital review under NDA.' }
    ],
    applicableServices: ['web-design', 'website-development', 'ppc-advertising'],
    seo: {
      title: 'Real Estate & Property Platform Development | OMNIOEDGE',
      description: 'Luxury real estate websites, institutional property portals, and architectural digital monographs.'
    }
  },

  'education': {
    slug: 'education',
    name: 'Higher Education & Research Institutes',
    eyebrow: 'SECTOR 05 / EDUCATION',
    heroTitle: 'Sovereign Knowledge Vaults & Adaptive Learning Environments',
    summary: 'Modernizing university portals, academic research publication libraries, and global student enrollment platforms.',
    marketReality: 'Academic institutions must engage next-generation digital students while maintaining scholarly credibility.',
    challenges: [
      { title: 'Massive Content Debt', desc: 'Tens of thousands of unorganized PDF monographs and outdated course syllabi.' }
    ],
    strategicSolutions: [
      { title: 'Semantic Knowledge Search', desc: 'Vector-indexed academic libraries enabling instant natural-language retrieval.' }
    ],
    applicableServices: ['website-development', 'search-engine-optimization', 'ui-ux-design'],
    seo: {
      title: 'Higher Education & Learning Platform Development | OMNIOEDGE',
      description: 'Academic institution websites, research library portals, and higher education digital strategy.'
    }
  },

  'retail': {
    slug: 'retail',
    name: 'Retail & Omnichannel Commerce',
    eyebrow: 'SECTOR 06 / RETAIL',
    heroTitle: 'High-Concurrency Flagship Retail & Global Checkout Engines',
    summary: 'Eliminating checkout friction and creating seamless omnichannel shopping experiences across digital storefronts and physical flagships.',
    marketReality: 'Every 100ms of latency costs retail brands up to 7% in lost transactions.',
    challenges: [
      { title: 'Checkout Abandonment', desc: 'Complex multi-step checkout forms causing drop-offs at the payment threshold.' }
    ],
    strategicSolutions: [
      { title: 'Sub-Second Headless Stores', desc: 'Edge-cached product catalogs and single-click wallet checkout flows.' }
    ],
    applicableServices: ['ecommerce-development', 'shopify-development', 'ppc-advertising'],
    seo: {
      title: 'Retail & Omnichannel E-commerce Engineering | OMNIOEDGE',
      description: 'Enterprise retail web design, headless e-commerce engineering, and high-conversion store platforms.'
    }
  },

  'jewellery-luxury': {
    slug: 'jewellery-luxury',
    name: 'Haute Horlogerie & Luxury Goods',
    eyebrow: 'SECTOR 07 / LUXURY',
    heroTitle: 'Digital Provenance & Haute Horlogerie Flagship Canvases',
    summary: 'Exquisite digital craftsmanship reflecting the rarity, provenance, and tactile perfection of high jewelry and mechanical watchmaking.',
    marketReality: 'Luxury buyers demand emotional resonance and white-glove digital concierge service.',
    challenges: [
      { title: 'Preserving Exclusivity', desc: 'Translating boutique intimacy to an online environment without feeling mass-market.' }
    ],
    strategicSolutions: [
      { title: 'Interactive Mechanical Details', desc: 'Micro-interactions highlighting timepiece balance wheels, guilloché dials, and gemstones.' }
    ],
    applicableServices: ['web-design', 'ecommerce-development'],
    seo: {
      title: 'Luxury & Haute Horlogerie Web Design | OMNIOEDGE',
      description: 'High-end luxury e-commerce, Swiss horology websites, and exclusive jewelry digital design.'
    }
  },

  'legal': {
    slug: 'legal',
    name: 'Corporate Law & Strategic Advisory',
    eyebrow: 'SECTOR 08 / LEGAL PRACTICE',
    heroTitle: 'Sovereign Authority & Secure Intelligence for Global Law Firms',
    summary: 'Commanding digital presences for premier international law firms, private arbitration panels, and cross-border regulatory counsel.',
    marketReality: 'Corporate clients select law firms based on institutional stature and demonstrable specialist authority.',
    challenges: [
      { title: 'Undifferentiated Stature', desc: 'Law firm websites that blend into identical templates without distinct expertise markers.' }
    ],
    strategicSolutions: [
      { title: 'Authoritative Practice Monographs', desc: 'Publishing deep legal analyses and partner profiles structured for executive discovery.' }
    ],
    applicableServices: ['web-design', 'search-engine-optimization', 'inbound-marketing'],
    seo: {
      title: 'Law Firm Web Design & Legal SEO Services | OMNIOEDGE',
      description: 'Strategic law firm websites, practice area search architecture, and legal thought leadership.'
    }
  },

  'oil-gas': {
    slug: 'oil-gas',
    name: 'Energy, Oil & Gas Infrastructure',
    eyebrow: 'SECTOR 09 / INDUSTRIAL ENERGY',
    heroTitle: 'Sub-Second Telemetry & Operational Safety for Energy Networks',
    summary: 'Industrial telemetry platforms managing sovereign refinery nodes, offshore drilling safety, and renewable transition grids.',
    marketReality: 'Energy networks operate under zero-tolerance safety environments requiring continuous uptime.',
    challenges: [{ title: 'Harsh Environment Telemetry', desc: 'Ingesting sensor data from remote pipeline terminals.' }],
    strategicSolutions: [{ title: 'Resilient Edge Node Architecture', desc: 'Decoupled edge monitoring that functions even during satellite link degradation.' }],
    applicableServices: ['custom-software-development', 'custom-api-integration'],
    seo: {
      title: 'Energy & Oil Gas Digital Infrastructure | OMNIOEDGE',
      description: 'Industrial energy software engineering, pipeline telemetry, and operational safety portals.'
    }
  },

  'manufacturing': {
    slug: 'manufacturing',
    name: 'Industrial Manufacturing & Robotics',
    eyebrow: 'SECTOR 10 / ADVANCED INDUSTRY',
    heroTitle: 'Smart Factory Synchronization & Industrial IoT Architectures',
    summary: 'Connecting shop-floor robotics, supply chains, and executive ERP systems into a unified operational canvas.',
    marketReality: 'Traditional manufacturers struggle to monetize hardware data without modern software platforms.',
    challenges: [{ title: 'Legacy Protocol Fragmentation', desc: 'Bridging Modbus, OPC-UA, and cloud REST APIs.' }],
    strategicSolutions: [{ title: 'Unified Manufacturing Gateway', desc: 'Edge converters standardizing industrial telemetry into clean JSON streams.' }],
    applicableServices: ['custom-software-development', 'custom-api-integration'],
    seo: {
      title: 'Manufacturing & Industrial IoT Solutions | OMNIOEDGE',
      description: 'Smart manufacturing software, industrial IoT integration, and factory telemetry platforms.'
    }
  },

  'construction': {
    slug: 'construction',
    name: 'Capital Projects & Infrastructure',
    eyebrow: 'SECTOR 11 / INFRASTRUCTURE',
    heroTitle: 'BIM Synchronization & Field Telemetry for Mega-Projects',
    summary: 'Streamlining communication between architectural blueprints, site contractors, and municipal compliance authorities.',
    marketReality: 'Multi-billion dollar infrastructure projects fail due to fragmented communications between field and office.',
    challenges: [{ title: 'Delayed As-Built Reports', desc: 'Days lost waiting for field discrepancy documentation.' }],
    strategicSolutions: [{ title: 'Offline-First Mobile Inspection', desc: 'Engineers record field audits and sync automatically with central BIM models.' }],
    applicableServices: ['custom-software-development', 'mobile-application-development'],
    seo: {
      title: 'Construction & Capital Projects Software | OMNIOEDGE',
      description: 'Construction management platforms, BIM software integration, and infrastructure engineering.'
    }
  },

  'travel-hospitality': {
    slug: 'travel-hospitality',
    name: 'Luxury Travel & Private Aviation',
    eyebrow: 'SECTOR 12 / HOSPITALITY',
    heroTitle: 'Bespoke Reservation Engines & Spatial Guest Journeys',
    summary: 'Private jet booking interfaces, five-star resort spatial storytelling, and customized concierge experiences.',
    marketReality: 'Discerning travelers expect instant, bespoke booking without clunky third-party reservation widgets.',
    challenges: [{ title: 'Third-Party Commission Drain', desc: 'Over-reliance on OTAs eroding operating margins.' }],
    strategicSolutions: [{ title: 'Direct Booking Sovereignty', desc: 'High-speed, beautiful direct booking platforms that increase direct revenues.' }],
    applicableServices: ['web-design', 'ecommerce-development', 'ppc-advertising'],
    seo: {
      title: 'Luxury Hospitality & Private Aviation Web Design | OMNIOEDGE',
      description: 'Five-star hospitality web design, direct booking engine development, and travel digital strategy.'
    }
  },

  'automotive': {
    slug: 'automotive',
    name: 'Automotive & EV Mobility',
    eyebrow: 'SECTOR 13 / MOBILITY',
    heroTitle: 'Next-Gen EV Telemetry & Connected Vehicle Platforms',
    summary: 'In-vehicle touch interfaces, fleet charging telemetry, and digital test-drive reservation engines.',
    marketReality: 'Automakers are transitioning into software companies where in-car software defines brand equity.',
    challenges: [{ title: 'Charging Network Integration', desc: 'Syncing multi-operator DC fast chargers into one coherent driver app.' }],
    strategicSolutions: [{ title: 'Real-time Battery & Station Routing', desc: 'Predictive route calculations based on temperature and charger availability.' }],
    applicableServices: ['mobile-application-development', 'custom-software-development'],
    seo: {
      title: 'Automotive & EV Mobility Software Engineering | OMNIOEDGE',
      description: 'EV charging platforms, in-car touch interfaces, and connected automotive software.'
    }
  },

  'it-telecom': {
    slug: 'it-telecom',
    name: 'Telecommunications & Cloud Infrastructure',
    eyebrow: 'SECTOR 14 / TELECOM',
    heroTitle: 'Edge Infrastructure & Telco Cloud Modernization',
    summary: 'Enterprise client portals, bandwidth allocation engines, and self-service cloud provisioning for international carriers.',
    marketReality: 'Carriers must simplify complex billing and network options for corporate enterprises.',
    challenges: [{ title: 'Billing Complexity', desc: 'Opaque invoices driving support ticket volume and customer dissatisfaction.' }],
    strategicSolutions: [{ title: 'Transparent Telemetry Portal', desc: 'Real-time bandwidth utilization and automated tier scaling.' }],
    applicableServices: ['custom-software-development', 'website-development'],
    seo: {
      title: 'Telecom & Cloud Infrastructure Web Development | OMNIOEDGE',
      description: 'Telecommunications web portals, bandwidth management software, and cloud infrastructure UI.'
    }
  },

  'insurance': {
    slug: 'insurance',
    name: 'Insurance & Risk Underwriting',
    eyebrow: 'SECTOR 15 / INSURANCE',
    heroTitle: 'Algorithmic Risk Underwriting & Frictionless Claims',
    summary: 'Automating policy quotation, actuarial risk assessment, and photographic claims processing on modern cloud architectures.',
    marketReality: 'Insurtech challengers are winning market share through sub-60 second quote experiences.',
    challenges: [{ title: 'Legacy Underwriting Delays', desc: 'Underwriters bogged down in paper questionnaires and slow approval gates.' }],
    strategicSolutions: [{ title: 'Instant Quote Engines', desc: 'Dynamic risk scoring models providing instant bindable quotes.' }],
    applicableServices: ['custom-software-development', 'lead-generation', 'web-design'],
    seo: {
      title: 'Insurtech & Insurance Platform Engineering | OMNIOEDGE',
      description: 'Modern insurance quote engines, policy portals, and claims management platforms.'
    }
  },

  'fashion-fitness': {
    slug: 'fashion-fitness',
    name: 'Apparel, Footwear & Modern Fitness',
    eyebrow: 'SECTOR 16 / LIFESTYLE',
    heroTitle: 'DTC Flagship Drops & Community Ecosystems',
    summary: 'Flash-sale resilient storefronts, member fitness tracking, and immersive lookbooks for iconic apparel innovators.',
    marketReality: 'Hype drops demand systems that withstand hundreds of thousands of concurrent users in second-zero.',
    challenges: [{ title: 'Flash Crash Downtime', desc: 'Servers crashing during celebrity product launches.' }],
    strategicSolutions: [{ title: 'Edge Queue Ingestion', desc: 'Cloudflare Worker waiting rooms protecting transactional database integrity.' }],
    applicableServices: ['ecommerce-development', 'shopify-development', 'web-design'],
    seo: {
      title: 'Fashion & Fitness E-commerce Development | OMNIOEDGE',
      description: 'High-traffic apparel storefronts, drop-ready e-commerce platforms, and fitness community apps.'
    }
  },

  'media-entertainment': {
    slug: 'media-entertainment',
    name: 'Media, Publishing & Streaming',
    eyebrow: 'SECTOR 17 / ENTERTAINMENT',
    heroTitle: 'High-Concurrence Streaming & Cultural Editorial Platforms',
    summary: 'Low-latency video delivery, programmatic subscription paywalls, and editorial publishing architectures.',
    marketReality: 'Publishers must balance advertising monetization with premium reader subscriber experiences.',
    challenges: [{ title: 'Paywall Circumvention', desc: 'Leaky client-side paywalls costing millions in lost digital subscriptions.' }],
    strategicSolutions: [{ title: 'Server-Side Edge Metering', desc: 'Cryptographically verified subscriber access at edge proxy layer.' }],
    applicableServices: ['website-development', 'web-design'],
    seo: {
      title: 'Media & Streaming Digital Architecture | OMNIOEDGE',
      description: 'Publishing web architectures, digital subscription paywalls, and streaming media interfaces.'
    }
  },

  'business-setup': {
    slug: 'business-setup',
    name: 'Corporate Structuring & Sovereign Formation',
    eyebrow: 'SECTOR 18 / JURISDICTION',
    heroTitle: 'Sovereign Incorporation & Global Expansion Portals',
    summary: 'Guiding multinational corporations and founders through cross-border trade licenses, banking setup, and regulatory compliance.',
    marketReality: 'Business founders demand transparency in license fees, statutory timeframes, and banking approvals.',
    challenges: [{ title: 'Confusing Statutory Steps', desc: 'Opaque bureau procedures leading to founder drop-off.' }],
    strategicSolutions: [{ title: 'Transparent Milestone Trackers', desc: 'Real-time dashboard monitoring government approvals and document attestations.' }],
    applicableServices: ['lead-generation', 'web-design', 'search-engine-optimization'],
    seo: {
      title: 'Corporate Formation & Business Setup Web Platforms | OMNIOEDGE',
      description: 'Corporate structuring platforms, trade licensing portals, and business setup digital systems.'
    }
  },

  'on-demand': {
    slug: 'on-demand',
    name: 'On-Demand Services & Rapid Dispatch',
    eyebrow: 'SECTOR 19 / ON-DEMAND',
    heroTitle: 'Sub-Second Algorithmic Matching & Geo-Dispatch Platforms',
    summary: 'Real-time driver and service provider matching, dynamic surge pricing, and live GPS map tracking.',
    marketReality: 'Every second of dispatch latency increases cancellation rates by up to 12%.',
    challenges: [{ title: 'Geospatial Query Bottlenecks', desc: 'Slow spatial indexing during peak evening demand hours.' }],
    strategicSolutions: [{ title: 'Redis Geospatial Clusters', desc: 'Sub-10ms driver-to-customer proximity calculations.' }],
    applicableServices: ['mobile-application-development', 'custom-software-development'],
    seo: {
      title: 'On-Demand & Rapid Dispatch Software Development | OMNIOEDGE',
      description: 'Hyper-local on-demand platforms, driver dispatch software, and real-time mobile apps.'
    }
  },

  'social-community': {
    slug: 'social-community',
    name: 'Private Networks & Executive Communities',
    eyebrow: 'SECTOR 20 / COMMUNITIES',
    heroTitle: 'Sovereign Social Graphs & Gated Executive Networks',
    summary: 'Private members-only clubs, confidential founder forums, and high-trust peer networks with biometric authentication.',
    marketReality: 'Executives and high-net-worth individuals refuse public social media due to noise and privacy erosion.',
    challenges: [{ title: 'Trust Verification', desc: 'Ensuring network exclusivity and preventing spam solicitation.' }],
    strategicSolutions: [{ title: 'Vetted Member Identity', desc: 'Strict multi-stage KYC and encrypted private peer messaging.' }],
    applicableServices: ['custom-software-development', 'web-design'],
    seo: {
      title: 'Private Community & Social Network Platform Engineering | OMNIOEDGE',
      description: 'Private executive networks, member portal design, and high-trust community platforms.'
    }
  }
};

export const locationsData: Record<string, LocationData> = {
  'zurich': {
    slug: 'zurich',
    city: 'Zurich',
    country: 'Switzerland',
    region: 'Central Europe',
    eyebrow: 'HQ & GOVERNANCE',
    heroTitle: 'Institutional Digital Architecture from the Heart of Swiss Precision',
    summary: 'Our primary design studio and technical laboratory. Delivering deterministic engineering, sovereign data architectures, and private banking portals.',
    marketContext: 'Serving Swiss wealth institutions, pharmaceutical leaders, and international industrial conglomerates.',
    keyPractices: ['Enterprise Strategy', 'Sovereign Data Vaults', 'Bespoke Software Architecture'],
    contactEmail: 'zurich@omnioedge.com',
    seo: {
      title: 'Zurich Practice & Digital Architecture Studio | OMNIOEDGE',
      description: 'OMNIOEDGE Zurich: Swiss precision engineering, bespoke software craft, and strategic digital transformation.'
    }
  },

  'london': {
    slug: 'london',
    city: 'London',
    country: 'United Kingdom',
    region: 'Northern Europe',
    eyebrow: 'STRATEGIC CAPITAL',
    heroTitle: 'Commercial Velocity & Brand Distinction in the Global Financial Hub',
    summary: 'Directing creative technology transformation for FTSE-listed corporations, high-growth fintechs, and cultural institutions across the UK and Europe.',
    marketContext: 'Bridging financial rigor with cutting-edge front-end design systems in Mayfair and the City.',
    keyPractices: ['Fintech Platform Engineering', 'Editorial Brand Design', 'B2B Pipeline Architecture'],
    contactEmail: 'london@omnioedge.com',
    seo: {
      title: 'London Creative Technology & Digital Agency | OMNIOEDGE',
      description: 'OMNIOEDGE London: Enterprise digital strategy, fintech platform engineering, and high-end web design.'
    }
  },

  'new-york': {
    slug: 'new-york',
    city: 'New York',
    country: 'United States',
    region: 'North America',
    eyebrow: 'GLOBAL SCALE',
    heroTitle: 'High-Impact Digital Platforms for Category-Defining Enterprises',
    summary: 'Partnering with Wall Street asset managers, venture-backed scaleups, and luxury retail brands across Manhattan and global markets.',
    marketContext: 'Executing large-scale platform migrations and high-performance digital commerce engines.',
    keyPractices: ['Headless Commerce', 'Applied AI Architecture', 'Enterprise SEO & Authority'],
    contactEmail: 'nyc@omnioedge.com',
    seo: {
      title: 'New York Digital Growth & Technology Partner | OMNIOEDGE',
      description: 'OMNIOEDGE New York: Enterprise software architecture, headless commerce, and strategic growth.'
    }
  },

  'dubai': {
    slug: 'dubai',
    city: 'Dubai',
    country: 'United Arab Emirates',
    region: 'Middle East',
    eyebrow: 'REGIONAL HUB',
    heroTitle: 'Sovereign Digital Infrastructure for Middle Eastern Ambition',
    summary: 'Powering government-grade portals, multi-billion dollar real estate developers, and sovereign wealth initiatives across the GCC.',
    marketContext: 'Operating at the forefront of the UAE digital transformation revolution and Vision 2031.',
    keyPractices: ['Bespoke Web Platforms', 'Real Estate Portals', 'Enterprise Search Architecture'],
    contactEmail: 'dubai@omnioedge.com',
    seo: {
      title: 'Dubai Web Design & Enterprise Digital Partner | OMNIOEDGE',
      description: 'OMNIOEDGE Dubai: Premier web design, enterprise software, and digital growth agency in the UAE.'
    }
  },

  'abu-dhabi': {
    slug: 'abu-dhabi',
    city: 'Abu Dhabi',
    country: 'United Arab Emirates',
    region: 'Middle East',
    eyebrow: 'DEEP TECH',
    heroTitle: 'High-Security Platforms for Sovereign Capital & Energy Infrastructure',
    summary: 'Engineering mission-critical telemetry, enterprise AI models, and sovereign public-sector digital interfaces.',
    marketContext: 'Direct advisory for governmental authorities and institutional energy operators.',
    keyPractices: ['Sovereign AI Systems', 'Industrial Energy Telemetry', 'Government Portals'],
    contactEmail: 'abudhabi@omnioedge.com',
    seo: {
      title: 'Abu Dhabi Digital Technology Laboratory | OMNIOEDGE',
      description: 'OMNIOEDGE Abu Dhabi: Sovereign digital platforms, government-grade engineering, and energy systems.'
    }
  },

  'singapore': {
    slug: 'singapore',
    city: 'Singapore',
    country: 'Singapore',
    region: 'Asia Pacific',
    eyebrow: 'APAC HUB',
    heroTitle: 'Low-Latency Financial & Logistics Gateways Across the Pacific',
    summary: 'Architecting cross-border trade platforms, private wealth canvases, and regional e-commerce hubs for Southeast Asia.',
    marketContext: 'Connecting global institutional capital with fast-scaling Asian enterprise markets.',
    keyPractices: ['Cross-Border Payment Systems', 'Logistics Optimization', 'Decoupled Frontends'],
    contactEmail: 'singapore@omnioedge.com',
    seo: {
      title: 'Singapore Creative Technology & Growth Studio | OMNIOEDGE',
      description: 'OMNIOEDGE Singapore: Asia-Pacific digital engineering, fintech platforms, and web architecture.'
    }
  },

  'toronto': {
    slug: 'toronto',
    city: 'Toronto',
    country: 'Canada',
    region: 'North America',
    eyebrow: 'APPLIED AI LAB',
    heroTitle: 'Next-Generation Machine Intelligence & Semantic Knowledge Graphs',
    summary: 'Our dedicated R&D hub for applied machine learning, deterministic RAG pipelines, and enterprise ontology modeling.',
    marketContext: 'Leveraging world-class Canadian AI research talent for international enterprise deployments.',
    keyPractices: ['Vector Database Engineering', 'Semantic Search', 'Autonomous Reasoning Bots'],
    contactEmail: 'toronto@omnioedge.com',
    seo: {
      title: 'Toronto Applied AI & Digital Engineering | OMNIOEDGE',
      description: 'OMNIOEDGE Toronto: Applied AI architecture, semantic knowledge graphs, and machine learning software.'
    }
  },

  'riyadh': {
    slug: 'riyadh',
    city: 'Riyadh',
    country: 'Saudi Arabia',
    region: 'Middle East',
    eyebrow: 'GIGA-PROJECTS',
    heroTitle: 'Accelerating Vision 2030 Transformation Across the Kingdom',
    summary: 'Engineering large-scale digital platforms for giga-projects, ministerial institutions, and rapidly scaling Saudi enterprises.',
    marketContext: 'Delivering bilingual Arabic-first high-performance architectures compliant with national data sovereignty laws.',
    keyPractices: ['Giga-Project Platforms', 'Bilingual Design Systems', 'Public Sector Modernization'],
    contactEmail: 'riyadh@omnioedge.com',
    seo: {
      title: 'Riyadh Digital Transformation & Web Engineering | OMNIOEDGE',
      description: 'OMNIOEDGE Riyadh: Saudi Vision 2030 digital partner, giga-project platforms, and Arabic web design.'
    }
  }
};

export const caseStudiesData: Record<string, CaseStudyData> = {
  'aura-genomics': {
    slug: 'aura-genomics',
    client: 'Aura Genomic Intelligence',
    industry: 'Healthcare & Life Sciences',
    timeline: '24-Month Engagement',
    heroTitle: 'Consolidating 16 Regional Repositories into a Sovereign Diagnostic Vault',
    challenge: 'Aura faced severe scaling limits: petabytes of gene-sequencing datasets were locked in regional silos with incompatible schemas and 48-hour diagnostic turnaround times.',
    architecture: 'Designed an event-driven edge delivery topology with type-safe analytical surfaces and biometrically encrypted access gates.',
    businessImpact: 'Diagnostic reporting time dropped from 48 hours to under 90 seconds while scaling to 500,000+ patient records with zero security breaches.',
    metrics: [
      { label: 'Diagnostic Speed', value: '90 Sec' },
      { label: 'Silos Consolidated', value: '16 Repos' },
      { label: 'Uptime Integrity', value: '100%' }
    ],
    servicesUsed: ['custom-software-development', 'web-design', 'applied-ai-architecture'],
    featuredImage: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
    seo: {
      title: 'Aura Genomics Platform Case Study | OMNIOEDGE',
      description: 'Case archive: How OMNIOEDGE engineered the sovereign diagnostic data vault for Aura Genomics.'
    }
  },

  'vanguard-asset-management': {
    slug: 'vanguard-asset-management',
    client: 'Vanguard Global Asset Management',
    industry: 'Banking & Wealth',
    timeline: '18-Month Engagement',
    heroTitle: 'Executive Wealth Portal Redesign: Transitioning Liquidity into Clarity',
    challenge: 'Managing $40B+ in cross-border liquidity across three legacy desktop portals caused severe operational latency and executive friction.',
    architecture: 'Built a unified executive command canvas on Astro and React with websocket-driven portfolio telemetry and multi-jurisdictional compliance logic.',
    businessImpact: 'Daily portfolio reconciliation time decreased by 73% and client reporting portal engagement surged by 140%.',
    metrics: [
      { label: 'Assets Monitored', value: '$40B+' },
      { label: 'Reporting Velocity', value: '+140%' }
    ],
    servicesUsed: ['web-design', 'custom-software-development'],
    featuredImage: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
    seo: {
      title: 'Vanguard Asset Management Case Study | OMNIOEDGE',
      description: 'Case study: Executive wealth portal engineering and real-time liquidity analytics canvas.'
    }
  },

  'solaria-clean-energy': {
    slug: 'solaria-clean-energy',
    client: 'Solaria Planetary Energy',
    industry: 'Energy & Infrastructure',
    timeline: '12-Month Engagement',
    heroTitle: 'Planetary Infrastructure Interface Managing Sub-Second Grid Telemetry',
    challenge: 'Sub-second sensor data from 120 renewable energy generation sites across 4 continents overwhelmed central dispatch controllers.',
    architecture: 'Engineered an edge ingestion pipeline with WebGL geospatial vector maps and automated anomaly detection.',
    businessImpact: 'Unscheduled grid curtailment reduced by 31%, preserving $18M in renewable energy revenue annually.',
    metrics: [
      { label: 'Energy Saved', value: '$18M/yr' },
      { label: 'Telemetry Latency', value: '<50ms' }
    ],
    servicesUsed: ['custom-software-development', 'custom-api-integration'],
    featuredImage: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=1200&q=80',
    seo: {
      title: 'Solaria Planetary Clean Energy Case Study | OMNIOEDGE',
      description: 'Case study: Real-time clean energy telemetry interface and predictive grid anomaly detection.'
    }
  },

  'meridian-logistics': {
    slug: 'meridian-logistics',
    client: 'Meridian Global Freight',
    industry: 'Logistics & Supply Chain',
    timeline: '15-Month Engagement',
    heroTitle: 'Autonomous Freight Tracking & Edge Ingestion Across 60 Ports',
    challenge: 'Container visibility blind spots across Pacific transit corridors resulted in substantial demurrage penalties and tracking disputes.',
    architecture: 'Created an offline-first mobile inspection app paired with an edge-cached tracking portal supporting 50,000 daily commercial queries.',
    businessImpact: 'Customs clearance disputes fell by 82% and demurrage fees dropped by $4.2M in the first fiscal year.',
    servicesUsed: ['mobile-application-development', 'website-development'],
    featuredImage: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1200&q=80',
    seo: {
      title: 'Meridian Global Freight Case Study | OMNIOEDGE',
      description: 'Case study: Global logistics tracking platform and edge data synchronization.'
    }
  },

  'helvetica-luxury-horology': {
    slug: 'helvetica-luxury-horology',
    client: 'Helvetica Haute Horlogerie',
    industry: 'Jewellery & Luxury Goods',
    timeline: '9-Month Engagement',
    heroTitle: 'Tactile Digital Provenance for Independent Swiss Mechanical Timepieces',
    challenge: 'An independent Geneva watchmaker required an e-commerce platform matching the artisanal hand-finishing of their mechanical movements.',
    architecture: 'Developed an editorial Astro storefront with fluid micro-interactions, cryptographic serial verification, and private VIP allocation.',
    businessImpact: 'Direct atelier allocations sold out in 4 minutes, reducing distributor margins by 28%.',
    servicesUsed: ['web-design', 'ecommerce-development'],
    featuredImage: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1200&q=80',
    seo: {
      title: 'Helvetica Haute Horlogerie Case Study | OMNIOEDGE',
      description: 'Case study: Haute horlogerie digital provenance and luxury craft e-commerce.'
    }
  },

  'apex-capital-partners': {
    slug: 'apex-capital-partners',
    client: 'Apex Capital Partners',
    industry: 'Private Equity & Advisory',
    timeline: '6-Month Engagement',
    heroTitle: 'Private Equity Deal Sourcing & Sovereign LP Reporting Vault',
    challenge: 'Manual quarterly reporting cycles delayed capital calls and frustrated institutional limited partners across Europe and Asia.',
    architecture: 'Built a secure investor reporting vault with multi-factor biometric authentication and automated waterfall calculations.',
    businessImpact: 'Reporting cycle reduced from 14 days to 4 hours post-quarter end with 100% LP satisfaction.',
    servicesUsed: ['custom-software-development', 'web-design'],
    featuredImage: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
    seo: {
      title: 'Apex Capital Private Equity Case Study | OMNIOEDGE',
      description: 'Case study: Private equity investor portal and automated waterfall distribution engine.'
    }
  },

  'kyoto-mobility-systems': {
    slug: 'kyoto-mobility-systems',
    client: 'Kyoto EV Fleet Networks',
    industry: 'Automotive & EV Mobility',
    timeline: '14-Month Engagement',
    heroTitle: 'Predictive Charging & Battery Health Ingestion for 10,000 EV Taxis',
    challenge: 'Battery degradation and peak-tariff charging costs strained the operating margins of a municipal electric taxi fleet.',
    architecture: 'Implemented a real-time battery analytics pipeline with automated off-peak charging schedules based on hourly wholesale energy tariffs.',
    businessImpact: 'Fleet electricity costs dropped by 24% while extending average battery cycle longevity by 18 months.',
    servicesUsed: ['custom-software-development', 'custom-api-integration'],
    featuredImage: 'https://images.unsplash.com/photo-1558441719-8b489c63f7d1?auto=format&fit=crop&w=1200&q=80',
    seo: {
      title: 'Kyoto Mobility EV Fleet Case Study | OMNIOEDGE',
      description: 'Case study: Electric fleet charging telemetry and predictive battery preservation software.'
    }
  },

  'omni-health-diagnostics': {
    slug: 'omni-health-diagnostics',
    client: 'Omni Health Systems',
    industry: 'Healthcare & Life Sciences',
    timeline: '10-Month Engagement',
    heroTitle: 'Zero-Latency Diagnostic Cloud Infrastructure Across 40 Clinics',
    challenge: 'High-resolution MRI and CT scans caused network freezes when transmitted across remote outpatient clinics.',
    architecture: 'Engineered an edge-compressed DICOM streaming service with web-based radiology canvas.',
    businessImpact: 'Image load times plunged from 45 seconds to 1.2 seconds, allowing immediate clinical emergency evaluations.',
    servicesUsed: ['custom-software-development', 'web-design'],
    featuredImage: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=1200&q=80',
    seo: {
      title: 'Omni Health Diagnostic Cloud Case Study | OMNIOEDGE',
      description: 'Case study: High-speed medical imaging cloud and edge DICOM streaming platform.'
    }
  }
};

export const articlesData: Record<string, ArticleData> = {
  'post-commodity-web': {
    slug: 'post-commodity-web',
    title: 'The Post-Commodity Web: Why Craft Outperforms Standardization',
    essayNo: 'ESSAY NO. 41',
    author: 'Principal Editorial Research Pod',
    publishedAt: '2025-01-15',
    readingTime: '8 MIN READ',
    category: 'Commercial Thesis',
    excerpt: 'As automated design templates and AI code generation proliferate, commercial distinction migrates toward bespoke typographic precision and tactile interactions.',
    content: `
      In an era where generative AI and component libraries reduce the cost of creating a standard interface to near zero, generic cleanliness is no longer a moat.
      
      For the past decade, enterprise digital design converged toward homogenized, frictionless sameness. Design systems prioritized risk mitigation over cultural distinction. The result has been a web populated by indistinguishable blue-button SaaS portals and sterile marketing sites.
      
      When every competitor purchases identical design templates and deploys identical analytics scripts, commercial differentiation migrates upward to tactile craft, typographic intention, and algorithmic speed. High-growth organizations are rediscovering that an editorial aesthetic signals institutional permanence and sovereign authority in a way commodity components never can.
      
      At OmnioEdge, we build digital infrastructure as permanent architecture rather than disposable software. This shift lowers long-term maintenance costs and elevates brand equity into an enduring compounding asset.
    `,
    seo: {
      title: 'The Post-Commodity Web: Craft vs Standardization | OMNIOEDGE',
      description: 'Why bespoke typographic craft and editorial design outperform generic SaaS templates for enterprise growth.'
    }
  },

  'cognitive-systems-knowledge-architecture': {
    slug: 'cognitive-systems-knowledge-architecture',
    title: 'Cognitive Systems and the Architecture of Modern Knowledge',
    essayNo: 'RESEARCH PAPER',
    author: 'Applied AI & Systems Group',
    publishedAt: '2025-01-28',
    readingTime: '14 MIN READ',
    category: 'Applied AI',
    excerpt: 'Preparing corporate knowledge vaults for generative retrieval engines through structured ontology modeling and semantic vector indexing.',
    content: `
      Autonomous agents and generative retrieval engines cannot reason over fragmented PDFs and disconnected enterprise databases without structured semantic ontologies.
      
      The transition from keyword-based indexing to semantic vector space requires organizations to treat their institutional intelligence as an executable asset. We analyze how knowledge vaults must be structured to support retrieval-augmented generation (RAG) and sovereign reasoning agents without hallucination risk.
      
      By designing deterministic ontology models and low-latency vector pipelines, enterprise leadership can query decades of proprietary insights with mathematical precision.
    `,
    seo: {
      title: 'Cognitive Systems & Modern Knowledge Architecture | OMNIOEDGE',
      description: 'Structuring enterprise knowledge vaults for generative AI, vector search, and sovereign reasoning agents.'
    }
  },

  'long-horizon-enterprise-value': {
    slug: 'long-horizon-enterprise-value',
    title: 'Designing for Long-Horizon Enterprise Value',
    essayNo: 'COMMERCIAL THESIS',
    author: 'Strategic Capital Advisory',
    publishedAt: '2025-02-04',
    readingTime: '11 MIN READ',
    category: 'Technology Governance',
    excerpt: 'How avoiding cyclical front-end framework rewrites in favor of foundational web standards creates sustainable margin expansion.',
    content: `
      The modern agency trap is the infinite rewrite cycle. Sustainable technical governance requires decoupling business logic from ephemeral framework fads.
      
      Every two years, organizations are persuaded to rebuild their web presence to match whichever JavaScript framework is trending. This cycle wastes millions in capital and paralyzes engineering velocity.
      
      Our deterministic framework establishes an immutable layer of semantic HTML, resilient web standards, and distributed edge microservices. This approach guarantees that a platform built today continues running with peak efficiency a decade from now.
    `,
    seo: {
      title: 'Designing for Long-Horizon Enterprise Value | OMNIOEDGE',
      description: 'Avoiding the infinite framework rewrite trap: sustainable web standards for enterprise capital efficiency.'
    }
  },

  'the-headless-commerce-frontier': {
    slug: 'the-headless-commerce-frontier',
    title: 'The Headless Commerce Frontier: Sub-Second Checkout Benchmarks',
    essayNo: 'TECHNICAL STUDY',
    author: 'Commerce Engineering Team',
    publishedAt: '2025-02-12',
    readingTime: '9 MIN READ',
    category: 'Commerce',
    excerpt: 'Benchmarking the conversion impact of edge-cached product catalogs against monolithic e-commerce platforms.',
    content: `
      When checkout latency drops below 200 milliseconds, buyer psychological friction virtually vanishes. We analyze real-world telemetry across 2.4 million transactions, comparing traditional monolithic carts with distributed edge-rendered storefronts.
      
      The empirical results demonstrate a 23.4% lift in completed mobile purchases when storefront hydration is removed in favor of static edge HTML with isolated checkout islands.
    `,
    seo: {
      title: 'Headless Commerce Benchmarks & Sub-Second Checkout | OMNIOEDGE',
      description: 'Empirical data on conversion rate optimization through headless architecture and edge-cached product catalogs.'
    }
  },

  'zero-monolith-systems-architecture': {
    slug: 'zero-monolith-systems-architecture',
    title: 'Zero-Monolith Systems Architecture for Enterprise Resilience',
    essayNo: 'WHITE PAPER',
    author: 'Core Architecture Pod',
    publishedAt: '2025-02-18',
    readingTime: '12 MIN READ',
    category: 'Engineering',
    excerpt: 'Principles of decoupling frontend interaction surfaces from backend transactional pipelines to eliminate single points of failure.',
    content: `
      A single database lock should never render a global marketing surface unavailable. Zero-monolith architecture isolates marketing discovery, customer identity, and transactional ordering into independent, resilient failure domains.
      
      This architectural separation ensures uninterrupted availability even during major backend ERP maintenance or cloud provider regional degradation.
    `,
    seo: {
      title: 'Zero-Monolith Systems Architecture | OMNIOEDGE',
      description: 'Decoupled system architecture, edge failure domain isolation, and enterprise software resiliency.'
    }
  },

  'generative-engine-optimization': {
    slug: 'generative-engine-optimization',
    title: 'Generative Engine Optimization (GEO): The Next Frontier Beyond Traditional SEO',
    essayNo: 'SEARCH THESIS',
    author: 'Search & Intelligence Group',
    publishedAt: '2025-02-25',
    readingTime: '10 MIN READ',
    category: 'Search & Intelligence',
    excerpt: 'How AI search engines like ChatGPT Search, Perplexity, and Google AI Overviews evaluate corporate entity authority.',
    content: `
      Generative search engines do not rank blue links; they synthesize answers. To be cited as an authoritative source in AI synthesis, corporate websites must publish structured, factual claims supported by clear Schema.org entity graphs.
      
      We detail the three core pillars of GEO: verified entity ownership, factual citation density, and crawlable semantic HTML markup that machine reasoning models can ingest effortlessly.
    `,
    seo: {
      title: 'Generative Engine Optimization (GEO) Guide | OMNIOEDGE',
      description: 'How to optimize enterprise websites for AI search engines, Perplexity citations, and Google AI Overviews.'
    }
  },

  'tactile-digital-modernism': {
    slug: 'tactile-digital-modernism',
    title: 'Tactile Digital Modernism: Bringing Materiality into Code',
    essayNo: 'DESIGN MONOGRAPH',
    author: 'Creative Direction Pod',
    publishedAt: '2025-03-02',
    readingTime: '7 MIN READ',
    category: 'Design Systems',
    excerpt: 'Why the tension between physical materials—stone, paper, titanium—and digital screens creates unforgettable brand experiences.',
    content: `
      When software interfaces mirror the mathematical proportions of physical architecture, users intuitively perceive quality and permanence. We explore how Swiss graphic modernism and material restraint elevate digital screens into museum-grade art.
    `,
    seo: {
      title: 'Tactile Digital Modernism in Interface Design | OMNIOEDGE',
      description: 'Exploring typographic discipline, material tension, and Swiss modernist design in digital platforms.'
    }
  },

  'capital-efficient-engineering': {
    slug: 'capital-efficient-engineering',
    title: 'Capital-Efficient Engineering: Replacing Headcount with Technical Leverage',
    essayNo: 'EXECUTIVE BRIEF',
    author: 'Partner Advisory',
    publishedAt: '2025-03-10',
    readingTime: '8 MIN READ',
    category: 'Technology Capital',
    excerpt: 'How lean, senior engineering pods utilizing deterministic frameworks outperform sprawling 50-person agency teams.',
    content: `
      Adding more junior developers to a struggling software initiative invariably slows delivery. High-performing organizations achieve velocity through architectural simplicity, type-safe tooling, and direct partner governance.
    `,
    seo: {
      title: 'Capital-Efficient Engineering & Strategic Leverage | OMNIOEDGE',
      description: 'Strategic technology management: why small, highly senior engineering pods deliver superior ROI.'
    }
  }
};

export const genericPagesData: Record<string, GenericPageData> = {
  'about': {
    slug: 'about',
    title: 'About the Studio & Laboratory',
    type: 'landing',
    hero: {
      eyebrow: '00 / INSTITUTIONAL IDENTITY',
      headline: 'At the Confluence of Tactile Craft and Computing Rigor.',
      supportingText: 'OMNIOEDGE is an integrated creative studio, engineering laboratory, and strategic capital partner. We reject the divide between aesthetic distinction and algorithmic durability.',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80'
    },
    sections: [
      {
        component: 'EditorialSplit',
        id: 'manifesto',
        eyebrow: '01 / THESIS',
        headline: 'We operate as an integrated practice—transforming complex ambition into enduring digital advantage.',
        quote: 'In our studio, an algorithm is crafted with the same semantic discipline as a bespoke typeface.',
        body: 'Most organizations treat brand strategy, digital design, and software engineering as disconnected silos. The result is either beautiful software that fails to scale, or robust backend architecture wrapped in generic templates. OmnioEdge replaces fragmented vendors with a single multidisciplinary pod governed by senior partners.'
      },
      {
        component: 'FeatureShowcase',
        id: 'standards',
        eyebrow: '02 / STANDARDS',
        headline: 'Constitutional Standards That Guard Quality',
        features: [
          { title: 'Zero Monolith Code', desc: 'Every architecture is decoupled and modular, eliminating vendor lock-in.' },
          { title: 'Partner Direct Governance', desc: 'Senior partners lead both code architecture and strategic board reviews. No junior handoffs.' },
          { title: 'Bespoke Typographic Craft', desc: 'Custom token hierarchies tailored to your sovereign market identity.' },
          { title: 'Foundational Web Standards', desc: 'Built on resilient web standards to ensure systems last decades, not framework release cycles.' }
        ]
      }
    ],
    seo: {
      title: 'About OMNIOEDGE | Creative Technology & Strategic Capital',
      description: 'Learn about OMNIOEDGE: our philosophy, integrated studio-laboratory model, and constitutional engineering standards.'
    }
  },

  'free-website-audit': {
    slug: 'free-website-audit',
    title: 'Forensic Code & Architectural Performance Review',
    type: 'landing',
    hero: {
      eyebrow: 'DIAGNOSTIC INTAKE',
      headline: 'Uncover Hidden Code Debt, Latency Bottlenecks & Search Blindspots.',
      supportingText: 'Request a complimentary forensic audit conducted directly by our senior engineering partners. We evaluate Core Web Vitals, crawl topologies, security headers, and conversion flow under bilateral NDA.',
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80'
    },
    sections: [
      {
        component: 'ProcessTimeline',
        id: 'audit-process',
        eyebrow: 'AUDIT PHASES',
        headline: 'What Our Forensic Review Evaluates',
        phases: [
          { phase: 'STEP 01', title: 'Edge Performance & TTFB', desc: 'Measuring real-world Time to First Byte and Core Web Vitals across 6 continents.', output: 'Latency Scorecard' },
          { phase: 'STEP 02', title: 'Code Architecture & Debt', desc: 'Inspecting bundle sizes, DOM tree depth, third-party script bloat, and CSS efficiency.', output: 'Codebase Monograph' },
          { phase: 'STEP 03', title: 'Search & Semantic Graph', desc: 'Checking Schema.org validity, canonical conflicts, and crawl budget consumption.', output: 'Technical SEO Audit' },
          { phase: 'STEP 04', title: 'Executive Summary', desc: 'Delivering prioritized, high-ROI architectural recommendations for your leadership team.', output: 'Actionable Roadmap' }
        ]
      },
      {
        component: 'ContactSection',
        id: 'audit-intake',
        eyebrow: 'REQUEST AUDIT',
        headline: 'Initiate Your Forensic Architectural Review'
      }
    ],
    seo: {
      title: 'Free Forensic Website & Code Audit | OMNIOEDGE',
      description: 'Request a complimentary forensic website audit: Core Web Vitals, code debt, and technical SEO review by senior architects.'
    }
  },

  'request-proposal': {
    slug: 'request-proposal',
    title: 'Initiate Strategic Partnership & Project Scoping',
    type: 'landing',
    hero: {
      eyebrow: 'PARTNER INTAKE',
      headline: 'Your Next Chapter Starts With a Better Digital Foundation.',
      supportingText: 'Direct partner advisory for global institutions, fast-scaling ventures, and cultural organizations. We accept a select number of collaborative transformation initiatives per quarter.',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80'
    },
    sections: [
      {
        component: 'ContactSection',
        id: 'proposal-form',
        eyebrow: 'START AN ENGAGEMENT',
        headline: 'Initiate Partner Review Under Mutual NDA'
      }
    ],
    seo: {
      title: 'Request a Proposal & Project Scoping | OMNIOEDGE',
      description: 'Initiate project scoping and partner review for enterprise digital platforms, software engineering, and search architecture.'
    }
  },

  'contact': {
    slug: 'contact',
    title: 'Global Studio Practice & Direct Dialogue',
    type: 'landing',
    hero: {
      eyebrow: '06 / DIALOGUE',
      headline: 'Global Practice Presence. Direct Partner Access.',
      supportingText: 'We maintain synchronized studio practices across Zurich, London, New York, and Dubai. All enquiries are reviewed directly by senior partners under mutual non-disclosure.',
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80'
    },
    sections: [
      {
        component: 'ContactSection',
        id: 'contact-form',
        eyebrow: 'INITIATE DIALOGUE',
        headline: 'Start an Engagement'
      }
    ],
    seo: {
      title: 'Contact OMNIOEDGE | Global Practice Presence & Inquiries',
      description: 'Get in touch with OMNIOEDGE across Zurich, London, New York, and Dubai. Direct partner advisory and project scoping.'
    }
  }
};

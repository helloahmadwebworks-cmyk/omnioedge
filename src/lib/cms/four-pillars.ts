import type { ImageMetadata } from 'astro';
import { serviceDivisionsData } from './services-registry';
import { getDivisionPhoto } from '../media/photography';
import type { ServiceSummary } from '../../types/content';

export interface FourPillarServiceItem extends ServiceSummary {
  divisionSlug: string;
  href: string;
}

export interface FourPillarDivision {
  number: string;
  id: string;
  slug: string;
  shortTitle: string;
  title: string;
  overviewHref: string;
  lead: string;
  image: ImageMetadata;
  imageAlt: string;
  services: FourPillarServiceItem[];
}

function pickService(
  divisionSlug: string,
  serviceSlug: string,
  overrides?: { name?: string; shortDesc?: string; customHref?: string; isPopular?: boolean }
): FourPillarServiceItem {
  const div = serviceDivisionsData[divisionSlug];
  const found = div?.services.find((s) => s.slug === serviceSlug);

  return {
    slug: serviceSlug,
    divisionSlug,
    name: overrides?.name || found?.name || serviceSlug,
    shortDesc: overrides?.shortDesc || found?.shortDesc || '',
    isPopular: overrides?.isPopular ?? found?.isPopular,
    href: overrides?.customHref || `/services/${divisionSlug}/${serviceSlug}/`,
  };
}

export function getFourPillars(): FourPillarDivision[] {
  return [
    {
      number: '01',
      id: 'web-commerce',
      slug: 'web-design-development',
      shortTitle: 'Websites · Stores · Cloud Hosting',
      title: 'Web, E-Commerce & Cloud Hosting',
      overviewHref: '/services/web-design-development/',
      lead: 'Bilingual corporate sites, Shopify/WooCommerce stores built for UAE checkout conversion, bespoke sector portals, cloud hosting only, and Managed WordPress.',
      image: getDivisionPhoto('web-design-development').image,
      imageAlt: getDivisionPhoto('web-design-development').alt,
      services: [
        pickService('web-design-development', 'custom-website-development', {
          name: 'Custom Websites & High-Conversion Landing Pages',
        }),
        pickService('ecommerce-development', 'shopify-plus-development', {
          name: 'D2C & B2B E-Commerce Stores',
        }),
        pickService('web-design-development', 'enterprise-web-portals', {
          name: 'Custom Portals & Sector Platforms',
        }),
        pickService('hosting-cloud-care', 'managed-cloud-edge-hosting', {
          name: 'Managed Cloud Hosting & Managed WordPress',
        }),
      ],
    },
    {
      number: '02',
      id: 'search-marketing',
      slug: 'digital-marketing-seo',
      shortTitle: 'SEO, AEO & GEO · Ads · Marketplaces',
      title: 'Search, AI Visibility & Growth',
      overviewHref: '/services/digital-marketing-seo/',
      lead: 'Unified SEO, AEO & GEO visibility alongside targeted Google/Meta acquisition, Amazon & Noon marketplace growth, and WhatsApp/email retention.',
      image: getDivisionPhoto('digital-marketing-seo').image,
      imageAlt: getDivisionPhoto('digital-marketing-seo').alt,
      services: [
        pickService('digital-marketing-seo', 'seo-services-dubai', {
          name: 'SEO Services Dubai (Google & AI Search)',
          customHref: '/services/seo-services-dubai/',
        }),
        pickService('digital-marketing-seo', 'google-ads-ppc', {
          name: 'Paid Search & Social Advertising',
        }),
        pickService('ecommerce-development', 'marketplace-qcommerce', {
          name: 'Marketplace & Q-Commerce Growth',
          shortDesc: 'End-to-end catalogue, listing, and account growth across Amazon, Noon, Talabat, Carrefour, and UAE Q-commerce.',
          customHref: '/ecommerce/marketplace-qcommerce/',
          isPopular: true,
        }),
        pickService('digital-marketing-seo', 'whatsapp-email-lifecycle-marketing', {
          name: 'Lifecycle & Retention Marketing',
        }),
        pickService('digital-marketing-seo', 'whatsapp-marketing', {
          name: 'WhatsApp Marketing & Automation',
        }),
      ],
    },
    {
      number: '03',
      id: 'brand-content',
      slug: 'ui-ux-branding',
      shortTitle: 'Brand · Creative Content · Graphic Design',
      title: 'Brand, Creative Content & Graphic Design',
      overviewHref: '/services/ui-ux-branding/',
      lead: 'Brand strategy and UI/UX systems paired with creative-level content production, social media management, dedicated Graphic Designing, video, and sales collateral.',
      image: getDivisionPhoto('ui-ux-branding').image,
      imageAlt: getDivisionPhoto('ui-ux-branding').alt,
      services: [
        pickService('ui-ux-branding', 'brand-identity-design', {
          name: 'Brand Strategy, Identity & UI/UX Design',
        }),
        pickService('ui-ux-branding', 'creative-content-social-media', {
          name: 'Social Media & Creative Content Creation',
        }),
        pickService('ui-ux-branding', 'graphic-design-visual-production', {
          name: 'Graphic Designing, Video & 3D Visuals',
        }),
        pickService('ui-ux-branding', 'corporate-profiles-pitch-decks', {
          name: 'Corporate Profiles, Pitch Decks & Collateral',
        }),
      ],
    },
    {
      number: '04',
      id: 'software-automation',
      slug: 'mobile-apps-software',
      shortTitle: 'AI Chatbots · CRM & ERP · Custom Software',
      title: 'Software Development & Automation',
      overviewHref: '/services/mobile-apps-software/',
      lead: 'Knowledge-grounded AI chatbots and voice qualification agents alongside custom web/mobile software, Odoo/Zoho/HubSpot CRM automation, and live attribution reporting.',
      image: getDivisionPhoto('mobile-apps-software').image,
      imageAlt: getDivisionPhoto('mobile-apps-software').alt,
      services: [
        pickService('mobile-apps-software', 'whatsapp-ai-sales-support-agents', {
          name: 'AI Chatbots & Voice Qualification Agents',
        }),
        pickService('mobile-apps-software', 'crm-implementation-odoo-zoho-hubspot', {
          name: 'CRM, ERP & Workflow Automation',
        }),
        pickService('mobile-apps-software', 'power-bi-looker-executive-dashboards', {
          name: 'Executive Analytics & Attribution Dashboards',
        }),
        pickService('mobile-apps-software', 'custom-saas-software', {
          name: 'Custom Web & Mobile Software Development',
        }),
      ],
    },
  ];
}

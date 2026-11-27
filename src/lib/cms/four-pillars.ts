// Single Source of Truth consolidating all capabilities cleanly into 4 Core Brand Divisions
import type { ImageMetadata } from 'astro';
import { serviceDivisionsData } from './services-registry';
import { getDivisionPhoto } from '../media/photography';
import type { ServiceSummary } from '../../types/content';

export interface FourPillarDivision {
  number: string;
  id: string;
  title: string;
  overviewHref: string;
  lead: string;
  image: ImageMetadata;
  imageAlt: string;
  services: Array<ServiceSummary & { divisionSlug: string }>;
}

function mapServices(divisionSlugs: string[]): Array<ServiceSummary & { divisionSlug: string }> {
  const list: Array<ServiceSummary & { divisionSlug: string }> = [];
  for (const dSlug of divisionSlugs) {
    const div = serviceDivisionsData[dSlug];
    if (div) {
      for (const srv of div.services) {
        list.push({ ...srv, divisionSlug: dSlug });
      }
    }
  }
  return list;
}

export function getFourPillars(): FourPillarDivision[] {
  return [
    {
      number: '01',
      id: 'web-commerce',
      title: 'Web & Commerce',
      overviewHref: '/services/web-design-development/',
      lead: 'Corporate flagships, high-converting Shopify Plus storefronts, B2B distributor portals, regional BNPL checkouts, and UAE PDPL-compliant edge hosting.',
      image: getDivisionPhoto('web-design-development').image,
      imageAlt: getDivisionPhoto('web-design-development').alt,
      services: mapServices(['web-design-development', 'ecommerce-development', 'hosting-cloud-care']),
    },
    {
      number: '02',
      id: 'search-marketing',
      title: 'Search & Marketing',
      overviewHref: '/services/digital-marketing-seo/',
      lead: 'Technical SEO consulting, AI search optimisation (GEO/AEO), bilingual Arabic/English campaigns, Google/Meta/TikTok ads, ABM outbound, and retention.',
      image: getDivisionPhoto('digital-marketing-seo').image,
      imageAlt: getDivisionPhoto('digital-marketing-seo').alt,
      services: mapServices(['digital-marketing-seo']),
    },
    {
      number: '03',
      id: 'brand-content',
      title: 'Brand & Content',
      overviewHref: '/services/ui-ux-branding/',
      lead: 'Corporate brand positioning, dual-script Arabic/English identity, boardroom profiles, trade show collateral, founder LinkedIn, and commercial video.',
      image: getDivisionPhoto('ui-ux-branding').image,
      imageAlt: getDivisionPhoto('ui-ux-branding').alt,
      services: mapServices(['ui-ux-branding']),
    },
    {
      number: '04',
      id: 'data-technology',
      title: 'Data & Technology',
      overviewHref: '/services/mobile-apps-software/',
      lead: 'Power BI dashboards, in-house WhatsApp & Voice AI agents, Odoo/Zoho/HubSpot CRM, ERP & Noon/Amazon sync, and custom ETL data pipelines.',
      image: getDivisionPhoto('mobile-apps-software').image,
      imageAlt: getDivisionPhoto('mobile-apps-software').alt,
      services: mapServices(['mobile-apps-software']),
    },
  ];
}

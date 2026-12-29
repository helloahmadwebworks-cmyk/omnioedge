/**
 * Single source of truth for canonical URLs and indexability rules across the
 * streamlined 16 Core Services (15 in `/services/*` + `/ecommerce/marketplace-qcommerce/`).
 *
 * All merged, legacy, or deprecated service/programme URLs remain live (HTTP 200)
 * to prevent 404 errors, while marking `noindex: true` and consolidating canonical
 * signals onto the primary core service pages to avoid doorway/keyword dilution.
 */

export const CORE_SERVICE_CANONICAL_PATHS = new Set<string>([
  // Division 01: Web, E-Commerce & Managed Cloud Hosting (4)
  'services/web-design-development/custom-website-development',
  'services/ecommerce-development/shopify-plus-development',
  'services/web-design-development/enterprise-web-portals',
  'services/hosting-cloud-care/managed-cloud-edge-hosting',

  // Division 02: Search, AI Visibility & Growth (4 in /services + /ecommerce/marketplace-qcommerce)
  'services/seo-services-dubai',
  'services/digital-marketing-seo/google-ads-ppc',
  'services/digital-marketing-seo/whatsapp-email-lifecycle-marketing',
  'services/digital-marketing-seo/whatsapp-marketing',

  // Division 03: Brand, Creative Content & Graphic Design (4)
  'services/ui-ux-branding/brand-identity-design',
  'services/ui-ux-branding/creative-content-social-media',
  'services/ui-ux-branding/graphic-design-visual-production',
  'services/ui-ux-branding/corporate-profiles-pitch-decks',

  // Division 04: Software Development & Automation (4)
  'services/mobile-apps-software/whatsapp-ai-sales-support-agents',
  'services/mobile-apps-software/crm-implementation-odoo-zoho-hubspot',
  'services/mobile-apps-software/power-bi-looker-executive-dashboards',
  'services/mobile-apps-software/custom-saas-software',
]);

const CONSOLIDATED_SERVICE_CANONICAL_MAP: Record<string, string> = {
  // Merged Web & Portals
  'headless-cms-development': '/services/web-design-development/custom-website-development/',
  'website-redesign': '/services/web-design-development/custom-website-development/',
  'landing-page-systems': '/services/web-design-development/custom-website-development/',
  'website-migration-performance-engineering': '/services/web-design-development/custom-website-development/',
  'customer-business-portals': '/services/web-design-development/enterprise-web-portals/',
  'b2b-wholesale-distributor-portals': '/services/web-design-development/enterprise-web-portals/',
  'custom-marketplaces-booking-platforms': '/services/web-design-development/enterprise-web-portals/',

  // Merged E-Commerce
  'headless-ecommerce': '/services/ecommerce-development/shopify-plus-development/',
  'woocommerce-development': '/services/ecommerce-development/shopify-plus-development/',
  'ecommerce-conversion-cro': '/services/ecommerce-development/shopify-plus-development/',
  'cro-uae-checkout-engineering': '/services/ecommerce-development/shopify-plus-development/',

  // Merged Cloud & WordPress Hosting
  'website-security-hardening': '/services/hosting-cloud-care/managed-cloud-edge-hosting/',
  'continuous-digital-care': '/services/hosting-cloud-care/managed-cloud-edge-hosting/',
  'managed-hosting-uae-pdpl-compliance': '/services/hosting-cloud-care/managed-cloud-edge-hosting/',

  // Merged Search (Google and AI search) & Paid
  'technical-seo-audit': '/services/seo-services-dubai/',
  'seo-services-dubai': '/services/seo-services-dubai/',
  'local-international-seo': '/services/seo-services-dubai/',
  'geo-ai-search-optimization': '/services/seo-services-dubai/',
  'bilingual-arabic-english-seo-campaigns': '/services/seo-services-dubai/',
  'meta-tiktok-youtube-advertising': '/services/digital-marketing-seo/google-ads-ppc/',
  'abm-b2b-outbound-systems': '/services/digital-marketing-seo/',
  'app-store-optimisation-aso': '/services/digital-marketing-seo/',

  // Merged Brand, Creative Content, Social & Graphic Designing
  'ui-ux-design': '/services/ui-ux-branding/brand-identity-design/',
  'product-design': '/services/ui-ux-branding/brand-identity-design/',
  'wireframing-prototyping': '/services/ui-ux-branding/brand-identity-design/',
  'bilingual-arabic-english-brand-adaptation': '/services/ui-ux-branding/brand-identity-design/',
  'social-media-marketing': '/services/ui-ux-branding/creative-content-social-media/',
  'founder-thought-leadership-linkedin': '/services/ui-ux-branding/creative-content-social-media/',
  'product-photography-studio': '/services/ui-ux-branding/graphic-design-visual-production/',
  'commercial-video-product-reels': '/services/ui-ux-branding/graphic-design-visual-production/',
  'outdoor-promotional-branding': '/services/ui-ux-branding/',
  'exhibition-event-retail-branding': '/services/ui-ux-branding/',

  // Merged Software Development & Automation
  'ios-android-development': '/services/mobile-apps-software/custom-saas-software/',
  'ai-voice-agents-call-qualification': '/services/mobile-apps-software/whatsapp-ai-sales-support-agents/',
  'workflow-api-automation': '/services/mobile-apps-software/crm-implementation-odoo-zoho-hubspot/',
  'erp-accounting-marketplace-integrations': '/services/mobile-apps-software/crm-implementation-odoo-zoho-hubspot/',
  'data-engineering-etl-internal-portals': '/services/mobile-apps-software/power-bi-looker-executive-dashboards/',
};

export function resolveDynamicRouteSeoPolicy(
  type: string,
  slug: string,
  data: { slug?: string; parentCategory?: string },
  siteUrl: string
): { noindex: boolean; canonicalOverride?: string } {
  const cleanSlug = slug.replace(/^\/|\/$/g, '');

  // Legacy /programmes/* remain live (no 404s) but excluded from sitemap/index
  if (type === 'programme') {
    return { noindex: true };
  }

  if (type !== 'service') {
    return { noindex: false };
  }

  const serviceSlug = data.slug || cleanSlug.split('/').pop() || '';
  const canonicalFull =
    CORE_SERVICE_CANONICAL_PATHS.has(cleanSlug)
      ? `${siteUrl}/${cleanSlug}/`
      : CONSOLIDATED_SERVICE_CANONICAL_MAP[serviceSlug]
        ? `${siteUrl}${CONSOLIDATED_SERVICE_CANONICAL_MAP[serviceSlug]}`
        : data.parentCategory
          ? `${siteUrl}/services/${data.parentCategory}/${serviceSlug}/`
          : `${siteUrl}/${cleanSlug}/`;

  // Only the 15 canonical /services/:division/:slug URLs remain indexed
  if (CORE_SERVICE_CANONICAL_PATHS.has(cleanSlug)) {
    return { noindex: false, canonicalOverride: canonicalFull };
  }

  // Duplicate /services/:slug aliases and merged/retired capabilities stay 200 OK with noindex + canonical target
  return { noindex: true, canonicalOverride: canonicalFull };
}

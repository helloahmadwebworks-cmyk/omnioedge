import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import vercel from '@astrojs/vercel';

// https://astro.build/config
export default defineConfig({
  site: 'https://omnioedge.com',
  trailingSlash: 'ignore',
  output: 'static',
  adapter: vercel(),
  build: {
    inlineStylesheets: 'always',
  },
  integrations: [
    sitemap({
      filter: (page) => {
        const pathname = new URL(page).pathname.replace(/^\/|\/$/g, '');
        if (
          pathname.startsWith('api/') ||
          pathname === 'team-lead' ||
          pathname.startsWith('team-lead/') ||
          pathname === 'programmes' ||
          pathname.startsWith('programmes/')
        ) {
          return false;
        }
        if (pathname.startsWith('services/')) {
          const parts = pathname.split('/');
          const allowedDivisions = new Set([
            'ui-ux-branding',
            'web-design-development',
            'ecommerce-development',
            'mobile-apps-software',
            'digital-marketing-seo',
            'hosting-cloud-care',
          ]);
          const canonicalServices = new Set([
            'web-design-development/custom-website-development',
            'ecommerce-development/shopify-plus-development',
            'web-design-development/enterprise-web-portals',
            'hosting-cloud-care/managed-cloud-edge-hosting',
            'digital-marketing-seo/google-ads-ppc',
            'digital-marketing-seo/whatsapp-marketing',
            'digital-marketing-seo/whatsapp-email-lifecycle-marketing',
            'ui-ux-branding/brand-identity-design',
            'ui-ux-branding/creative-content-social-media',
            'ui-ux-branding/graphic-design-visual-production',
            'ui-ux-branding/corporate-profiles-pitch-decks',
            'mobile-apps-software/whatsapp-ai-sales-support-agents',
            'mobile-apps-software/crm-implementation-odoo-zoho-hubspot',
            'mobile-apps-software/power-bi-looker-executive-dashboards',
            'mobile-apps-software/custom-saas-software',
          ]);
          if (pathname === 'services/seo-services-dubai') return true;
          if (parts.length === 2) return allowedDivisions.has(parts[1]);
          if (parts.length === 3) return canonicalServices.has(`${parts[1]}/${parts[2]}`);
          return false;
        }
        return true;
      },
      changefreq: 'weekly',
      priority: 0.7,
      lastmod: new Date(),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
    build: {
      rolldownOptions: {
        output: {
          codeSplitting: {
            groups: [
              {
                name: 'three-core',
                test: /three\.core/,
              },
            ],
          },
        },
      },
    },
  },
});

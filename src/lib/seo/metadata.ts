import type { SEOData } from '../../types/content';
import { siteConfig } from '../site-config';

export function constructMetadata(customSeo: Partial<SEOData>, defaultPath: string = ''): SEOData {
  const siteUrl = siteConfig.siteUrl;
  const cleanPath = defaultPath.replace(/^\/|\/$/g, '');
  const canonicalUrl = customSeo.canonical || (cleanPath ? `${siteUrl}/${cleanPath}/` : `${siteUrl}/`);

  return {
    title: customSeo.title || 'Whole-Business Growth Partner UAE | Strategy, Web, SEO & Data — OmnioEdge',
    description: customSeo.description || 'Whole-business growth partner in Dubai and the UAE uniting commercial strategy, corporate web, technical SEO, and applied AI. Start with an Edge Audit.',
    canonical: canonicalUrl,
    ogType: customSeo.ogType || 'website',
    ogImage: customSeo.ogImage || `${siteUrl}/images/editorial-fallback.jpg`,
    noindex: customSeo.noindex || false,
  };
}

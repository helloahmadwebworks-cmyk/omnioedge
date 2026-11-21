import type { SEOData } from '../../types/content';

export function constructMetadata(customSeo: Partial<SEOData>, defaultPath: string = ''): SEOData {
  const siteUrl = 'https://omnioedge.com';
  const cleanPath = defaultPath.replace(/^\/|\/$/g, '');
  const canonicalUrl = customSeo.canonical || (cleanPath ? `${siteUrl}/${cleanPath}/` : `${siteUrl}/`);

  return {
    title: customSeo.title || 'OMNIOEDGE — Creative Engineering & Strategic Capital',
    description: customSeo.description || 'We bring strategy, technology and digital growth together to help ambitious businesses build what comes next. An integrated practice operating at the confluence of tactile craft and computing rigor.',
    canonical: canonicalUrl,
    ogType: customSeo.ogType || 'website',
    ogImage: customSeo.ogImage || 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    noindex: customSeo.noindex || false,
  };
}

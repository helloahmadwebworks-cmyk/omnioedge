// Self-Hosted Optimised Editorial Photography Library (Rendered via astro:assets <Image />)
import type { ImageMetadata } from 'astro';

import dubaiSkyline from '../../assets/editorial/dubai-skyline.jpg';
import architectureGlass from '../../assets/editorial/architecture-glass.jpg';
import boardroom from '../../assets/editorial/boardroom.jpg';
import webCommerce from '../../assets/editorial/web-commerce.jpg';
import searchMarketing from '../../assets/editorial/search-marketing.jpg';
import brandContent from '../../assets/editorial/brand-content.jpg';
import dataTechnology from '../../assets/editorial/data-technology.jpg';
import retailSpace from '../../assets/editorial/retail-space.jpg';
import logisticsPort from '../../assets/editorial/logistics-port.jpg';
import professionalServices from '../../assets/editorial/professional-services.jpg';
import founderPortrait from '../../assets/editorial/founder-portrait.jpg';
import zeeshanPortrait from '../../assets/editorial/zeeshan-anjum.jpg';
import mohdAhmadPortrait from '../../assets/editorial/mohd-ahmad.jpg';
import upendraPortrait from '../../assets/editorial/upendra-kumar.jpg';
import satwikPortrait from '../../assets/editorial/satwik-bhattacharji.jpg';
import tasneemPortrait from '../../assets/editorial/tasneem-saboowala.jpg';
import farhanPortrait from '../../assets/editorial/farhan-ansari.jpg';
import strategyTeam from '../../assets/editorial/strategy-team.jpg';
import cloudInfrastructure from '../../assets/editorial/cloud-infrastructure.jpg';
import clinicalPrecision from '../../assets/editorial/clinical-precision.jpg';
import luxuryArchitecture from '../../assets/editorial/luxury-architecture.jpg';
import luxuryCraft from '../../assets/editorial/luxury-craft.jpg';
import dubaiVillaDusk from '../../assets/editorial/dubai-villa-dusk.jpg';
import advisoryBoardroomCalm from '../../assets/editorial/advisory-boardroom-calm.jpg';
import ecommercePackaging from '../../assets/editorial/ecommerce-packaging-studio.jpg';
import dubaiStorefrontCafe from '../../assets/editorial/dubai-storefront-cafe.jpg';
import editorialStudioDesk from '../../assets/editorial/editorial-studio-desk.jpg';

export const generalPhotos = {
  dubaiSkyline,
  architecture: architectureGlass,
  boardroom,
  executiveLeadership: boardroom,
  strategyTeam,
  founderPortrait,
  zeeshanPortrait,
  mohdAhmadPortrait,
  upendraPortrait,
  satwikPortrait,
  tasneemPortrait,
  farhanPortrait,
  webCommerce,
  searchMarketing,
  brandContent,
  dataTechnology,
  retailSpace,
  logisticsPort,
  professionalServices,
  cloudInfrastructure,
  clinicalPrecision,
  luxuryArchitecture,
  luxuryCraft,
  dubaiVillaDusk,
  advisoryBoardroomCalm,
  ecommercePackaging,
  dubaiStorefrontCafe,
  editorialStudioDesk,
} as const;

export type PhotoKey = keyof typeof generalPhotos;

export const divisionPhotos: Record<string, { image: ImageMetadata; alt: string }> = {
  'ui-ux-branding': {
    image: brandContent,
    alt: 'Editorial brand strategy, typography, and tactile design studio',
  },
  'web-design-development': {
    image: webCommerce,
    alt: 'High-performance digital architecture and web engineering platform',
  },
  'ecommerce-development': {
    image: ecommercePackaging,
    alt: 'Minimalist luxury D2C product packaging on warm limestone in morning light',
  },
  'mobile-apps-software': {
    image: dataTechnology,
    alt: 'Custom enterprise software systems, AI agents, and cloud integrations',
  },
  'digital-marketing-seo': {
    image: searchMarketing,
    alt: 'Search intelligence, answer-engine visibility, and attribution reporting',
  },
  'hosting-cloud-care': {
    image: cloudInfrastructure,
    alt: 'Cloudflare edge infrastructure, security hardening, and uptime monitoring',
  },
};

export const industryPhotos: Record<string, { image: ImageMetadata; alt: string }> = {
  retail: {
    image: retailSpace,
    alt: 'Modern retail interior with warm architectural lighting',
  },
  logistics: {
    image: logisticsPort,
    alt: 'Global maritime distribution and supply chain logistics hub',
  },
  finance: {
    image: architectureGlass,
    alt: 'Modern financial centre tower architecture in Dubai',
  },
  healthcare: {
    image: clinicalPrecision,
    alt: 'Advanced clinical environment and healthcare precision engineering',
  },
  'real-estate': {
    image: dubaiVillaDusk,
    alt: 'Contemporary Dubai luxury villa courtyard and emerald infinity pool at dusk',
  },
  legal: {
    image: advisoryBoardroomCalm,
    alt: 'Sunlit executive advisory boardroom with linen strategy notebook and Dubai skyline',
  },
  'jewellery-luxury': {
    image: luxuryCraft,
    alt: 'Bespoke luxury craftsmanship and flagship presentation',
  },
};

export function getDivisionPhoto(slug: string): { image: ImageMetadata; alt: string } {
  return divisionPhotos[slug] || { image: architectureGlass, alt: 'OmnioEdge Digital Architecture' };
}

export function getIndustryPhoto(slug: string): { image: ImageMetadata; alt: string } {
  return industryPhotos[slug] || { image: boardroom, alt: 'OmnioEdge Commercial Sector Advisory' };
}

export function resolvePhoto(keyOrFallback?: string): ImageMetadata {
  if (keyOrFallback && keyOrFallback in generalPhotos) {
    return generalPhotos[keyOrFallback as PhotoKey];
  }
  return boardroom;
}

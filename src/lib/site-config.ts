// Centralised Legal, Brand & Commercial Configuration
export const siteConfig = {
  brandName: 'OmnioEdge',
  legalName: 'OmnioEdge F.Z.E.',
  jurisdiction: 'United Arab Emirates',
  licenceNumber: 'FZE-LICENCE-PENDING', // Replace with issued UAE Free Zone licence number prior to DNS cutover
  whatsappNumber: '971551556206',
  whatsappDisplay: '+971 55 155 6206',
  whatsappUrl: 'https://wa.me/971551556206',
  email: 'seemant@omnioedge.com',
  founder: 'Seemant',
  siteUrl: (typeof import.meta !== 'undefined' && import.meta.env?.SITE) ? import.meta.env.SITE.replace(/\/$/, '') : 'https://omnioedge.com',
  areaServed: ['Dubai', 'Abu Dhabi', 'Sharjah', 'United Arab Emirates', 'Riyadh', 'Saudi Arabia', 'GCC'],
} as const;

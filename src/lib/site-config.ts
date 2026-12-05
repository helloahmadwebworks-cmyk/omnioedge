// Centralised Legal, Brand & Commercial Configuration
export const siteConfig = {
  brandName: 'OmnioEdge',
  legalName: 'OmnioEdge F.Z.E.',
  jurisdiction: 'United Arab Emirates',
  uaeAddress: 'B.C. 1309709, Ajman, United Arab Emirates (UAE)',
  indiaAddress: 'D-76, Sector 63, Noida, UP 201301, India',
  whatsappNumber: '971551556206',
  whatsappDisplay: '+971 55 155 6206',
  whatsappUrl: 'https://wa.me/971551556206',
  email: 'seemant@omnioedge.com',
  partnershipsEmail: 'hello@omnioedge.com',
  founder: 'Seemant',
  siteUrl: (typeof import.meta !== 'undefined' && import.meta.env?.SITE) ? import.meta.env.SITE.replace(/\/$/, '') : 'https://omnioedge.com',
  areaServed: ['Ajman', 'Dubai', 'Abu Dhabi', 'Sharjah', 'United Arab Emirates', 'Riyadh', 'Saudi Arabia', 'GCC', 'India'],
} as const;

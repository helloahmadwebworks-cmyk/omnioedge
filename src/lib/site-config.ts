// Centralised Legal, Brand & Commercial Configuration
export const siteConfig = {
  brandName: 'OmnioEdge',
  legalName: 'OmnioEdge F.Z.E.',
  jurisdiction: 'United Arab Emirates',
  licenceLabel: 'UAE Trade / Licence No. B.C. 1309709',
  uaeAddress: 'UAE Trade / Licence No. B.C. 1309709, Ajman, United Arab Emirates (UAE)',
  indiaAddress: 'D-76, Sector 63, Noida, UP 201301, India',
  whatsappNumber: '971551556206',
  whatsappDisplay: '+971 55 155 6206',
  whatsappUrl: 'https://wa.me/971551556206',
  email: 'seemant@omnioedge.com',
  partnershipsEmail: 'hello@omnioedge.com',
  founder: 'Seemant',
  founderFullName: 'Seemant Prakash',
  founderLinkedIn: 'https://ae.linkedin.com/in/seemantprakash',
  // Add verified company LinkedIn page and Google Business Profile URLs when live:
  companyLinkedIn: '',
  googleBusinessProfile: '',
  web3formsAccessKey:
    typeof import.meta !== 'undefined' && import.meta.env?.PUBLIC_WEB3FORMS_ACCESS_KEY
      ? import.meta.env.PUBLIC_WEB3FORMS_ACCESS_KEY
      : '9ae9e682-0dd4-4311-a084-469e9f688a88',
  ga4MeasurementId:
    typeof import.meta !== 'undefined' && import.meta.env?.PUBLIC_GA4_MEASUREMENT_ID
      ? import.meta.env.PUBLIC_GA4_MEASUREMENT_ID
      : '',
  siteUrl: (typeof import.meta !== 'undefined' && import.meta.env?.SITE) ? import.meta.env.SITE.replace(/\/$/, '') : 'https://omnioedge.com',
  areaServed: ['Ajman', 'Dubai', 'Abu Dhabi', 'Sharjah', 'United Arab Emirates', 'Riyadh', 'Doha', 'Muscat', 'Saudi Arabia', 'GCC', 'India'],
} as const;

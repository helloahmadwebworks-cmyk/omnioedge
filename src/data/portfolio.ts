// src/data/portfolio.ts — Strongly Typed Catalog of 39 Live OmnioEdge Client Websites
export type PortfolioCategory =
  | 'Real Estate & Property'
  | 'Ecommerce & Retail'
  | 'Education & Staffing'
  | 'Travel & Hospitality'
  | 'Architecture & Interiors'
  | 'Legal & Advisory'
  | 'Corporate, Tech & Healthcare';

export interface PortfolioProject {
  index: string;
  name: string;
  url: string;
  domain: string;
  category: PortfolioCategory;
  deliverable: string;
  screenshot?: string;
  wireframeVariant:
    | 'real-estate'
    | 'ecommerce'
    | 'education'
    | 'travel'
    | 'architecture'
    | 'legal'
    | 'corporate';
}

export const PORTFOLIO_CATEGORIES: readonly PortfolioCategory[] = [
  'Real Estate & Property',
  'Ecommerce & Retail',
  'Education & Staffing',
  'Travel & Hospitality',
  'Architecture & Interiors',
  'Legal & Advisory',
  'Corporate, Tech & Healthcare',
] as const;

export const portfolioProjects: readonly PortfolioProject[] = [
  // Category: Real Estate & Property (8)
  {
    index: '01',
    name: 'ProRealtor',
    url: 'https://prorealtor.me/',
    domain: 'prorealtor.me',
    category: 'Real Estate & Property',
    deliverable: 'UAE/MENA Property Advisory & Listing Portal',
    screenshot: '/portfolio-screens/01-prorealtor.webp',
    wireframeVariant: 'real-estate',
  },
  {
    index: '02',
    name: 'PE Realtors',
    url: 'https://www.perealtors.com/',
    domain: 'www.perealtors.com',
    category: 'Real Estate & Property',
    deliverable: 'Commercial & residential brokerage website',
    screenshot: '/portfolio-screens/02-pe-realtors.webp',
    wireframeVariant: 'real-estate',
  },
  {
    index: '03',
    name: 'Classic Link Realtors',
    url: 'https://classiclinkrealtors.com/',
    domain: 'classiclinkrealtors.com',
    category: 'Real Estate & Property',
    deliverable: 'Residential advisory & direct enquiry site',
    screenshot: '/portfolio-screens/03-classic-link-realtors.webp',
    wireframeVariant: 'real-estate',
  },
  {
    index: '04',
    name: 'RD Brothers',
    url: 'https://www.rdbrothers.com/',
    domain: 'www.rdbrothers.com',
    category: 'Real Estate & Property',
    deliverable: 'Property developer showcase & project ledger',
    screenshot: '/portfolio-screens/04-rd-brothers.webp',
    wireframeVariant: 'real-estate',
  },
  {
    index: '05',
    name: 'R Realtors',
    url: 'https://rrealtors.in/',
    domain: 'rrealtors.in',
    category: 'Real Estate & Property',
    deliverable: 'Investor-focused listings & area guides',
    wireframeVariant: 'real-estate',
  },
  {
    index: '06',
    name: 'Shree Ram Real Estate',
    url: 'https://www.shreeramrealestate.com/',
    domain: 'www.shreeramrealestate.com',
    category: 'Real Estate & Property',
    deliverable: 'Property sales inventory & buyer intake',
    screenshot: '/portfolio-screens/06-shree-ram-real-estate.webp',
    wireframeVariant: 'real-estate',
  },
  {
    index: '07',
    name: 'Town Real Estate',
    url: 'https://townrealestate.in/',
    domain: 'townrealestate.in',
    category: 'Real Estate & Property',
    deliverable: 'Local residential property search site',
    wireframeVariant: 'real-estate',
  },
  {
    index: '08',
    name: 'Realistic Realty',
    url: 'https://realisticrealty.in/',
    domain: 'realisticrealty.in',
    category: 'Real Estate & Property',
    deliverable: 'Brokerage credentials & project overview',
    screenshot: '/portfolio-screens/08-realistic-realty.webp',
    wireframeVariant: 'real-estate',
  },

  // Category: Ecommerce & Retail (6)
  {
    index: '09',
    name: 'Sistaco',
    url: 'https://sistaco.com/',
    domain: 'sistaco.com',
    category: 'Ecommerce & Retail',
    deliverable: 'International D2C Beauty & Nail Systems Storefront',
    screenshot: '/portfolio-screens/09-sistaco.webp',
    wireframeVariant: 'ecommerce',
  },
  {
    index: '10',
    name: 'Libas',
    url: 'https://www.libas.in/',
    domain: 'www.libas.in',
    category: 'Ecommerce & Retail',
    deliverable: 'High-Volume Fashion & Apparel Ecommerce Experience',
    screenshot: '/portfolio-screens/10-libas.webp',
    wireframeVariant: 'ecommerce',
  },
  {
    index: '11',
    name: 'Cora Crea Crafts',
    url: 'https://coracreacrafts.com/',
    domain: 'coracreacrafts.com',
    category: 'Ecommerce & Retail',
    deliverable: 'Global Stationery & Craft Subscription Store',
    screenshot: '/portfolio-screens/11-cora-crea-crafts.webp',
    wireframeVariant: 'ecommerce',
  },
  {
    index: '12',
    name: 'The Bespoke Craft Studio',
    url: 'https://thebespokecraftstudio.com/',
    domain: 'thebespokecraftstudio.com',
    category: 'Ecommerce & Retail',
    deliverable: 'Artisanal Decor & Luxury Craft Storefront',
    wireframeVariant: 'ecommerce',
  },
  {
    index: '13',
    name: 'Nayab Stores',
    url: 'https://nayabstores.com/',
    domain: 'nayabstores.com',
    category: 'Ecommerce & Retail',
    deliverable: 'Multi-Category Retail & Online Store',
    screenshot: '/portfolio-screens/13-nayab-stores.webp',
    wireframeVariant: 'ecommerce',
  },
  {
    index: '14',
    name: 'Libas Tailor',
    url: 'https://libastailor.in/',
    domain: 'libastailor.in',
    category: 'Ecommerce & Retail',
    deliverable: 'Bespoke Tailoring & Custom Apparel Platform',
    screenshot: '/portfolio-screens/14-libas-tailor.webp',
    wireframeVariant: 'ecommerce',
  },

  // Category: Education & Staffing (6)
  {
    index: '15',
    name: 'Usamont',
    url: 'https://usamont.com/',
    domain: 'usamont.com',
    category: 'Education & Staffing',
    deliverable: 'US K-12 Special Education Staffing & Clinician Portal',
    screenshot: '/portfolio-screens/15-usamont.webp',
    wireframeVariant: 'education',
  },
  {
    index: '16',
    name: 'Impact Talent Centre',
    url: 'https://impacttalentcentre.com/',
    domain: 'impacttalentcentre.com',
    category: 'Education & Staffing',
    deliverable: 'Vocational skills training & employer placement site',
    wireframeVariant: 'education',
  },
  {
    index: '17',
    name: 'VLearnPro Education',
    url: 'https://vlearnproeducation.com/',
    domain: 'vlearnproeducation.com',
    category: 'Education & Staffing',
    deliverable: 'Course catalogue & certification enrolment site',
    screenshot: '/portfolio-screens/17-vlearnpro-education.webp',
    wireframeVariant: 'education',
  },
  {
    index: '18',
    name: 'Al-Qalam Institute',
    url: 'https://al-qalaminstitute.com/',
    domain: 'al-qalaminstitute.com',
    category: 'Education & Staffing',
    deliverable: 'Academy admissions, syllabus & student sign-up',
    screenshot: '/portfolio-screens/18-al-qalam-institute.webp',
    wireframeVariant: 'education',
  },
  {
    index: '19',
    name: 'Lasolas Education',
    url: 'https://lasolaseducation.com/',
    domain: 'lasolaseducation.com',
    category: 'Education & Staffing',
    deliverable: 'International study pathways & counselling site',
    screenshot: '/portfolio-screens/19-lasolas-education.webp',
    wireframeVariant: 'education',
  },
  {
    index: '20',
    name: 'ANZ Learning Solutions',
    url: 'https://anzlearningsolutions.com/',
    domain: 'anzlearningsolutions.com',
    category: 'Education & Staffing',
    deliverable: 'Enterprise learning & corporate training programmes',
    screenshot: '/portfolio-screens/20-anz-learning-solutions.webp',
    wireframeVariant: 'education',
  },

  // Category: Travel & Hospitality (5)
  {
    index: '21',
    name: 'WorldTrips',
    url: 'https://www.worldtrips.com/',
    domain: 'www.worldtrips.com',
    category: 'Travel & Hospitality',
    deliverable: 'Global Travel Insurance & Protection Platform',
    screenshot: '/portfolio-screens/21-worldtrips.webp',
    wireframeVariant: 'travel',
  },
  {
    index: '22',
    name: 'Antilog Vacations',
    url: 'https://antilogvacations.com/',
    domain: 'antilogvacations.com',
    category: 'Travel & Hospitality',
    deliverable: 'Curated International Holiday & Tour Booking Engine',
    screenshot: '/portfolio-screens/22-antilog-vacations.webp',
    wireframeVariant: 'travel',
  },
  {
    index: '23',
    name: 'Voyage Kernel',
    url: 'https://voyagekernel.com/',
    domain: 'voyagekernel.com',
    category: 'Travel & Hospitality',
    deliverable: 'Bespoke Travel Planning & Itinerary Platform',
    screenshot: '/portfolio-screens/23-voyage-kernel.webp',
    wireframeVariant: 'travel',
  },
  {
    index: '24',
    name: 'Jetpat Trip',
    url: 'https://jetpattrip.com/',
    domain: 'jetpattrip.com',
    category: 'Travel & Hospitality',
    deliverable: 'Flight, Holiday & Destination Booking Portal',
    screenshot: '/portfolio-screens/24-jetpat-trip.webp',
    wireframeVariant: 'travel',
  },
  {
    index: '25',
    name: "Pepper's Landing",
    url: 'https://www.pepperslanding.com/',
    domain: 'www.pepperslanding.com',
    category: 'Travel & Hospitality',
    deliverable: 'Hospitality, Dining & Reservations Experience',
    screenshot: '/portfolio-screens/25-pepper-s-landing.webp',
    wireframeVariant: 'travel',
  },

  // Category: Architecture & Interiors (4)
  {
    index: '26',
    name: 'Arcon Architects',
    url: 'https://www.arconarchitects.com/',
    domain: 'www.arconarchitects.com',
    category: 'Architecture & Interiors',
    deliverable: 'Architectural Practice & Spatial Portfolio',
    screenshot: '/portfolio-screens/26-arcon-architects.webp',
    wireframeVariant: 'architecture',
  },
  {
    index: '27',
    name: 'ExcelDes',
    url: 'https://exceldes.com/',
    domain: 'exceldes.com',
    category: 'Architecture & Interiors',
    deliverable: 'Commercial & Residential Interior Design Studio',
    screenshot: '/portfolio-screens/27-exceldes.webp',
    wireframeVariant: 'architecture',
  },
  {
    index: '28',
    name: 'Artify Interio',
    url: 'https://artifyinterio.com/',
    domain: 'artifyinterio.com',
    category: 'Architecture & Interiors',
    deliverable: 'Turnkey Interior Architecture & Space Planning',
    screenshot: '/portfolio-screens/28-artify-interio.webp',
    wireframeVariant: 'architecture',
  },
  {
    index: '29',
    name: 'Ashu Chandhok',
    url: 'https://ashuchandhok.com/',
    domain: 'ashuchandhok.com',
    category: 'Architecture & Interiors',
    deliverable: 'Luxury Interior Design & Bespoke Spaces Portfolio',
    screenshot: '/portfolio-screens/29-ashu-chandhok.webp',
    wireframeVariant: 'architecture',
  },

  // Category: Legal & Advisory (4)
  {
    index: '30',
    name: 'Lawyer Inc.',
    url: 'https://lawyerinc.net/',
    domain: 'lawyerinc.net',
    category: 'Legal & Advisory',
    deliverable: 'Corporate counsel & commercial litigation website',
    screenshot: '/portfolio-screens/30-lawyer-inc.webp',
    wireframeVariant: 'legal',
  },
  {
    index: '31',
    name: 'Legals 365',
    url: 'https://www.legals365.com/',
    domain: 'www.legals365.com',
    category: 'Legal & Advisory',
    deliverable: 'Company filings, compliance & advisory storefront',
    screenshot: '/portfolio-screens/31-legals-365.webp',
    wireframeVariant: 'legal',
  },
  {
    index: '32',
    name: 'Lawgimax',
    url: 'https://lawgimax.com/',
    domain: 'lawgimax.com',
    category: 'Legal & Advisory',
    deliverable: 'Practice-area directory & client consultation flow',
    screenshot: '/portfolio-screens/32-lawgimax.webp',
    wireframeVariant: 'legal',
  },
  {
    index: '33',
    name: 'Lawyer in Noida',
    url: 'https://lawyerinnoida.com/',
    domain: 'lawyerinnoida.com',
    category: 'Legal & Advisory',
    deliverable: 'Local counsel credentials & direct case intake',
    wireframeVariant: 'legal',
  },

  // Category: Corporate, Tech & Healthcare (6)
  {
    index: '34',
    name: 'Belectriq',
    url: 'https://belectriq.co/',
    domain: 'belectriq.co',
    category: 'Corporate, Tech & Healthcare',
    deliverable: 'Clean Energy, EV & Industrial Technology Platform',
    screenshot: '/portfolio-screens/34-belectriq.webp',
    wireframeVariant: 'corporate',
  },
  {
    index: '35',
    name: 'Ariia Consultech',
    url: 'https://ariiaconsultech.com/',
    domain: 'ariiaconsultech.com',
    category: 'Corporate, Tech & Healthcare',
    deliverable: 'Technology Consulting & Enterprise Solutions',
    screenshot: '/portfolio-screens/35-ariia-consultech.webp',
    wireframeVariant: 'corporate',
  },
  {
    index: '36',
    name: 'Sarah L. Vogt',
    url: 'https://sarahlvogt.com/',
    domain: 'sarahlvogt.com',
    category: 'Corporate, Tech & Healthcare',
    deliverable: 'Executive Advisory & Personal Brand Website',
    screenshot: '/portfolio-screens/36-sarah-l-vogt.webp',
    wireframeVariant: 'corporate',
  },
  {
    index: '37',
    name: 'Jivani Digital',
    url: 'https://jivanidigital.com/',
    domain: 'jivanidigital.com',
    category: 'Corporate, Tech & Healthcare',
    deliverable: 'Digital Growth & Marketing Solutions Showcase',
    screenshot: '/portfolio-screens/37-jivani-digital.webp',
    wireframeVariant: 'corporate',
  },
  {
    index: '38',
    name: 'Komfy Surgicals',
    url: 'https://komfysurgicals.com/',
    domain: 'komfysurgicals.com',
    category: 'Corporate, Tech & Healthcare',
    deliverable: 'Medical & Surgical Equipment Catalog',
    screenshot: '/portfolio-screens/38-komfy-surgicals.webp',
    wireframeVariant: 'corporate',
  },
  {
    index: '39',
    name: 'Kitchen Appliances Service',
    url: 'https://kitchenappliancesservice.com/',
    domain: 'kitchenappliancesservice.com',
    category: 'Corporate, Tech & Healthcare',
    deliverable: 'Consumer Appliance Repair & Service Booking',
    wireframeVariant: 'corporate',
  },
] as const;

export function getPortfolioCategoryCounts(): Record<'All' | PortfolioCategory, number> {
  const counts: Record<string, number> = { All: portfolioProjects.length };
  for (const cat of PORTFOLIO_CATEGORIES) {
    counts[cat] = portfolioProjects.filter((p) => p.category === cat).length;
  }
  return counts as Record<'All' | PortfolioCategory, number>;
}

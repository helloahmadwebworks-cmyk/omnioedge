export interface BreadcrumbItem {
  name: string;
  url: string;
}

export interface OrganizationSchema {
  name: string;
  url: string;
  logo: string;
  description: string;
  foundingDate: string;
  sameAs?: string[];
  contactPoint?: {
    email: string;
    contactType: string;
  };
}

export interface ServiceSchema {
  name: string;
  description: string;
  providerName: string;
  areaServed?: string;
  serviceType: string;
  url: string;
}

export interface ArticleSchema {
  headline: string;
  description: string;
  authorName: string;
  datePublished: string;
  dateModified?: string;
  url: string;
  image?: string;
}

export interface ContactFormData {
  email: string;
  scope: string;
  company?: string;
  message?: string;
  honeypot?: string;
}

export interface FormResponse {
  success: boolean;
  message: string;
  errors?: Record<string, string>;
}

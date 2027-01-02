export type ProjectCategory =
  | 'Business Websites'
  | 'E-commerce'
  | 'SaaS Platforms'
  | 'AI Applications'
  | 'Mobile Applications'
  | 'Dashboards'
  | 'Experimental Projects'
  // Legacy categories preserved for backwards compatibility with existing Firestore docs
  | 'Restaurants'
  | 'Business'
  | 'Portfolio'
  | 'Creative'
  | 'Landing Pages';

export type TemplateCategoryGroup =
  | 'Restaurant'
  | 'Business'
  | 'E-commerce'
  | 'Personal'
  | 'Other';

export type BudgetRange =
  | 'Under ₹2,000'
  | '₹2,000–₹5,000'
  | '₹5,000–₹10,000'
  | '₹10,000–₹20,000'
  | '₹20,000+'
  | 'Custom / To Be Discussed';

export type EnquiryStatus = 'New' | 'Contacted' | 'Proposal Sent' | 'Closed';

export interface Project {
  id: string;
  slug: string;
  title: string;
  category: ProjectCategory;
  summary: string;
  description: string;
  thumbnailUrl: string;
  liveDemoUrl: string;
  features: string[];
  technologies?: string[];
  problem?: string;
  solution?: string;
  results?: string;
  isFeatured: boolean;
  isDemoConcept: boolean;
  isPublished: boolean;
  createdAt: string;
  updatedAt?: string;
  /** Visual mockup theme key when custom image URL is empty */
  mockupVariant?: string;
}

export interface TemplatePalette {
  bg: string;
  surface: string;
  accent: string;
  ink: string;
}

export interface WebsiteTemplate {
  id: string;
  slug: string;
  name: string;
  categoryGroup: TemplateCategoryGroup;
  subCategory: string;
  shortDescription: string;
  previewImageUrl: string;
  previewUrl: string;
  themePalette: TemplatePalette;
  isActive: boolean;
  createdAt: string;
  updatedAt?: string;
  features: string[];
  layoutStyle:
    | 'luxury-dining'
    | 'artisan-cafe'
    | 'craft-burger'
    | 'bakery'
    | 'corporate'
    | 'agency'
    | 'real-estate'
    | 'construction'
    | 'fashion'
    | 'electronics'
    | 'beauty'
    | 'photographer'
    | 'freelancer'
    | 'gym'
    | 'travel'
    | 'event';
}

export interface Enquiry {
  id: string;
  fullName: string;
  businessName: string;
  email: string;
  whatsappNumber: string;
  websiteType: string;
  selectedTemplate: string;
  budget: BudgetRange;
  timeline?: string;
  projectDescription: string;
  status: EnquiryStatus;
  createdAt: string;
  updatedAt?: string;
}

export interface AdminUserRecord {
  uid: string;
  email: string;
  displayName: string;
  role: 'admin' | 'owner';
  createdAt: string;
}

export interface SiteSettings {
  brandName: string;
  tagline: string;
  contactEmail: string;
  whatsappNumber: string;
  location: string;
  siteUrl: string;
  instagramUrl?: string;
  linkedinUrl?: string;
  githubUrl?: string;
  xUrl?: string;
  updatedAt?: string;
}

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  shortDescription: string;
  detailedDescription: string;
  suitableFor: string[];
  features: string[];
  benefits?: string[];
  process?: string[];
  visualKey?: string;
  demoPath: string;
  demoLabel: string;
}

export interface ManagedService {
  id: string;
  index: string;
  title: string;
  shortDescription: string;
  detailedDescription: string;
  features: string[];
  benefits: string[];
  process: string[];
  visualKey: string;
  demoPath: string;
  demoLabel: string;
  sortOrder: number;
  isActive: boolean;
  updatedAt?: string;
}

export interface PricingPackage {
  id: string;
  name: string;
  badge: string;
  priceLabel: string;
  timelineLabel: string;
  scopeSummary: string;
  features: string[];
  ctaLabel: string;
  highlighted: boolean;
  sortOrder: number;
  isActive: boolean;
  updatedAt?: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  authorName: string;
  authorRole: string;
  isPlaceholder: boolean;
  sortOrder: number;
  isActive: boolean;
  updatedAt?: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  sortOrder: number;
  isActive: boolean;
  updatedAt?: string;
}

export interface HomeContent {
  heroEyebrow: string;
  heroHeadline: string;
  heroHeadlineAccent: string;
  heroSubheadline: string;
  heroPrimaryCta: string;
  heroSecondaryCta: string;
  capabilityHighlights: string[];
  introEyebrow: string;
  introTitle: string;
  introDescription: string;
  finalCtaTitle: string;
  finalCtaDescription: string;
  finalCtaButton: string;
  updatedAt?: string;
}

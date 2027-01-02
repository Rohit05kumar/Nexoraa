import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import {
  User,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
} from 'firebase/auth';
import {
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  limit,
  serverTimestamp,
  writeBatch,
  Timestamp,
} from 'firebase/firestore';
import {
  Project,
  WebsiteTemplate,
  Enquiry,
  EnquiryStatus,
  AdminUserRecord,
  SiteSettings,
  TemplatePalette,
  ManagedService,
  PricingPackage,
  TestimonialItem,
  FaqItem,
  HomeContent,
} from '../types';
import { INITIAL_PROJECTS, INITIAL_TEMPLATES } from '../data/seedData';
import {
  MANAGED_SERVICES_DEFAULT,
  DEFAULT_PRICING_PACKAGES,
  DEFAULT_TESTIMONIALS,
  DEFAULT_FAQS,
  DEFAULT_HOME_CONTENT,
} from '../data/studioDefaults';
import { SITE_CONFIG, isValidSafeUrl } from '../lib/config';
import {
  db,
  auth,
  getLazyStorage,
  googleProvider,
  FIREBASE_META,
  OperationType,
  handleFirestoreError,
  formatReadableFirestoreError,
} from '../lib/firebase';

const DEFAULT_SETTINGS: SiteSettings = {
  brandName: SITE_CONFIG.brandName,
  tagline: SITE_CONFIG.tagline,
  contactEmail: SITE_CONFIG.email,
  whatsappNumber: SITE_CONFIG.whatsappNumber,
  location: SITE_CONFIG.location,
  siteUrl: SITE_CONFIG.siteUrl,
  instagramUrl: '',
  linkedinUrl: '',
  githubUrl: '',
  xUrl: '',
};

const DEFAULT_PALETTE: TemplatePalette = {
  bg: '#050814',
  surface: '#0B1022',
  accent: '#8B5CF6',
  ink: '#F4F7FF',
};

const VALID_ID_REGEX = /^[a-zA-Z0-9_-]+$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function toIsoString(value: unknown): string {
  if (value instanceof Timestamp) return value.toDate().toISOString();
  if (typeof value === 'string') return value;
  return new Date().toISOString();
}

function sanitizeSlug(raw: string): string {
  const cleaned = raw
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 120);
  return cleaned || `item-${Date.now()}`;
}

function sanitizeStringList(arr: unknown, maxLen = 14): string[] {
  if (!Array.isArray(arr)) return [];
  return arr
    .map((item) => String(item).trim().slice(0, 240))
    .filter(Boolean)
    .slice(0, maxLen);
}

function sanitizePalette(palette?: Partial<TemplatePalette>): TemplatePalette {
  return {
    bg: String(palette?.bg || DEFAULT_PALETTE.bg).slice(0, 32),
    surface: String(palette?.surface || DEFAULT_PALETTE.surface).slice(0, 32),
    accent: String(palette?.accent || DEFAULT_PALETTE.accent).slice(0, 32),
    ink: String(palette?.ink || DEFAULT_PALETTE.ink).slice(0, 32),
  };
}

function mapDocProject(id: string, data: Record<string, unknown>): Project {
  return {
    id,
    slug: String(data.slug || id),
    title: String(data.title || ''),
    category: (data.category as Project['category']) || 'Business Websites',
    summary: String(data.summary || ''),
    description: String(data.description || ''),
    thumbnailUrl: String(data.thumbnailUrl || ''),
    liveDemoUrl: String(data.liveDemoUrl || ''),
    features: Array.isArray(data.features) ? data.features.map(String) : [],
    technologies: Array.isArray(data.technologies) ? data.technologies.map(String) : [],
    problem: typeof data.problem === 'string' ? data.problem : '',
    solution: typeof data.solution === 'string' ? data.solution : '',
    results: typeof data.results === 'string' ? data.results : '',
    isFeatured: Boolean(data.isFeatured),
    isDemoConcept: data.isDemoConcept !== false,
    isPublished: data.isPublished !== false,
    createdAt: toIsoString(data.createdAt),
    updatedAt: data.updatedAt ? toIsoString(data.updatedAt) : undefined,
  };
}

function mapDocTemplate(id: string, data: Record<string, unknown>): WebsiteTemplate {
  const seedMatch = INITIAL_TEMPLATES.find((t) => t.slug === String(data.slug));
  const palette = sanitizePalette(data.themePalette as Partial<TemplatePalette> | undefined);
  return {
    id,
    slug: String(data.slug || id),
    name: String(data.name || ''),
    categoryGroup: (data.categoryGroup as WebsiteTemplate['categoryGroup']) || 'Business',
    subCategory: String(data.subCategory || ''),
    shortDescription: String(data.shortDescription || ''),
    previewImageUrl: String(data.previewImageUrl || ''),
    previewUrl: String(data.previewUrl || `/templates/${String(data.slug || id)}/preview`),
    themePalette: palette,
    isActive: data.isActive !== false,
    createdAt: toIsoString(data.createdAt),
    updatedAt: data.updatedAt ? toIsoString(data.updatedAt) : undefined,
    features: Array.isArray(data.features)
      ? data.features.map(String)
      : seedMatch?.features || ['Responsive layout', 'Modern typography', 'Lead capture form'],
    layoutStyle: (data.layoutStyle as WebsiteTemplate['layoutStyle']) || seedMatch?.layoutStyle || 'corporate',
  };
}

function mapDocEnquiry(id: string, data: Record<string, unknown>): Enquiry {
  return {
    id,
    fullName: String(data.fullName || ''),
    businessName: String(data.businessName || ''),
    email: String(data.email || ''),
    whatsappNumber: String(data.whatsappNumber || ''),
    websiteType: String(data.websiteType || ''),
    selectedTemplate: String(data.selectedTemplate || ''),
    budget: (data.budget as Enquiry['budget']) || 'Custom / To Be Discussed',
    timeline: typeof data.timeline === 'string' ? data.timeline : '',
    projectDescription: String(data.projectDescription || ''),
    status: (data.status as EnquiryStatus) || 'New',
    createdAt: toIsoString(data.createdAt),
    updatedAt: data.updatedAt ? toIsoString(data.updatedAt) : undefined,
  };
}

function mapDocAdminUser(uid: string, data: Record<string, unknown>): AdminUserRecord {
  return {
    uid,
    email: String(data.email || ''),
    displayName: String(data.displayName || ''),
    role: data.role === 'owner' ? 'owner' : 'admin',
    createdAt: toIsoString(data.createdAt),
  };
}

function mapDocSiteSettings(data: Record<string, unknown>): SiteSettings {
  return {
    brandName: String(data.brandName || DEFAULT_SETTINGS.brandName),
    tagline: String(data.tagline || DEFAULT_SETTINGS.tagline),
    contactEmail: String(data.contactEmail || DEFAULT_SETTINGS.contactEmail),
    whatsappNumber: String(data.whatsappNumber || ''),
    location: String(data.location || DEFAULT_SETTINGS.location),
    siteUrl: String(data.siteUrl || ''),
    instagramUrl: typeof data.instagramUrl === 'string' ? data.instagramUrl : '',
    linkedinUrl: typeof data.linkedinUrl === 'string' ? data.linkedinUrl : '',
    githubUrl: typeof data.githubUrl === 'string' ? data.githubUrl : '',
    xUrl: typeof data.xUrl === 'string' ? data.xUrl : '',
    updatedAt: data.updatedAt ? toIsoString(data.updatedAt) : undefined,
  };
}

function mapDocService(id: string, data: Record<string, unknown>): ManagedService {
  return {
    id,
    index: String(data.index || '01'),
    title: String(data.title || ''),
    shortDescription: String(data.shortDescription || ''),
    detailedDescription: String(data.detailedDescription || ''),
    features: Array.isArray(data.features) ? data.features.map(String) : [],
    benefits: Array.isArray(data.benefits) ? data.benefits.map(String) : [],
    process: Array.isArray(data.process) ? data.process.map(String) : [],
    visualKey: String(data.visualKey || 'web'),
    demoPath: String(data.demoPath || ''),
    demoLabel: String(data.demoLabel || 'Explore'),
    sortOrder: typeof data.sortOrder === 'number' ? data.sortOrder : 99,
    isActive: data.isActive !== false,
    updatedAt: data.updatedAt ? toIsoString(data.updatedAt) : undefined,
  };
}

function mapDocPricingPackage(id: string, data: Record<string, unknown>): PricingPackage {
  return {
    id,
    name: String(data.name || ''),
    badge: String(data.badge || ''),
    priceLabel: String(data.priceLabel || 'Custom Quote'),
    timelineLabel: String(data.timelineLabel || ''),
    scopeSummary: String(data.scopeSummary || ''),
    features: Array.isArray(data.features) ? data.features.map(String) : [],
    ctaLabel: String(data.ctaLabel || 'Enquire Now'),
    highlighted: Boolean(data.highlighted),
    sortOrder: typeof data.sortOrder === 'number' ? data.sortOrder : 99,
    isActive: data.isActive !== false,
    updatedAt: data.updatedAt ? toIsoString(data.updatedAt) : undefined,
  };
}

function mapDocTestimonial(id: string, data: Record<string, unknown>): TestimonialItem {
  return {
    id,
    quote: String(data.quote || ''),
    authorName: String(data.authorName || ''),
    authorRole: String(data.authorRole || ''),
    isPlaceholder: Boolean(data.isPlaceholder),
    sortOrder: typeof data.sortOrder === 'number' ? data.sortOrder : 99,
    isActive: data.isActive !== false,
    updatedAt: data.updatedAt ? toIsoString(data.updatedAt) : undefined,
  };
}

function mapDocFaq(id: string, data: Record<string, unknown>): FaqItem {
  return {
    id,
    question: String(data.question || ''),
    answer: String(data.answer || ''),
    sortOrder: typeof data.sortOrder === 'number' ? data.sortOrder : 99,
    isActive: data.isActive !== false,
    updatedAt: data.updatedAt ? toIsoString(data.updatedAt) : undefined,
  };
}

function mapDocHomeContent(data: Record<string, unknown>): HomeContent {
  return {
    heroEyebrow: String(data.heroEyebrow || DEFAULT_HOME_CONTENT.heroEyebrow),
    heroHeadline: String(data.heroHeadline || DEFAULT_HOME_CONTENT.heroHeadline),
    heroHeadlineAccent: String(data.heroHeadlineAccent || DEFAULT_HOME_CONTENT.heroHeadlineAccent),
    heroSubheadline: String(data.heroSubheadline || DEFAULT_HOME_CONTENT.heroSubheadline),
    heroPrimaryCta: String(data.heroPrimaryCta || DEFAULT_HOME_CONTENT.heroPrimaryCta),
    heroSecondaryCta: String(data.heroSecondaryCta || DEFAULT_HOME_CONTENT.heroSecondaryCta),
    capabilityHighlights: Array.isArray(data.capabilityHighlights)
      ? data.capabilityHighlights.map(String)
      : DEFAULT_HOME_CONTENT.capabilityHighlights,
    introEyebrow: String(data.introEyebrow || DEFAULT_HOME_CONTENT.introEyebrow),
    introTitle: String(data.introTitle || DEFAULT_HOME_CONTENT.introTitle),
    introDescription: String(data.introDescription || DEFAULT_HOME_CONTENT.introDescription),
    finalCtaTitle: String(data.finalCtaTitle || DEFAULT_HOME_CONTENT.finalCtaTitle),
    finalCtaDescription: String(data.finalCtaDescription || DEFAULT_HOME_CONTENT.finalCtaDescription),
    finalCtaButton: String(data.finalCtaButton || DEFAULT_HOME_CONTENT.finalCtaButton),
    updatedAt: data.updatedAt ? toIsoString(data.updatedAt) : undefined,
  };
}

export interface StoreContextValue {
  isLoading: boolean;
  dataError: string | null;
  hasFirestoreProjects: boolean;
  hasFirestoreTemplates: boolean;
  hasFirestoreServices: boolean;
  hasFirestorePricing: boolean;
  hasFirestoreTestimonials: boolean;
  hasFirestoreFaqs: boolean;
  // Auth state
  user: User | null;
  isAdmin: boolean;
  authLoading: boolean;
  signInAdminWithGoogle: () => Promise<{ error: string | null }>;
  signOutAdmin: () => Promise<void>;
  // Data collections
  projects: Project[];
  templates: WebsiteTemplate[];
  enquiries: Enquiry[];
  adminUsers: AdminUserRecord[];
  siteSettings: SiteSettings;
  services: ManagedService[];
  pricingPackages: PricingPackage[];
  testimonials: TestimonialItem[];
  faqs: FaqItem[];
  homeContent: HomeContent;
  // Core mutations
  addProject: (project: Omit<Project, 'id' | 'createdAt' | 'updatedAt'>) => Promise<{ error: string | null }>;
  updateProject: (id: string, project: Partial<Project>) => Promise<{ error: string | null }>;
  deleteProject: (id: string) => Promise<{ error: string | null }>;
  addTemplate: (template: Omit<WebsiteTemplate, 'id' | 'createdAt' | 'updatedAt'>) => Promise<{ error: string | null }>;
  updateTemplate: (id: string, template: Partial<WebsiteTemplate>) => Promise<{ error: string | null }>;
  deleteTemplate: (id: string) => Promise<{ error: string | null }>;
  submitEnquiry: (enquiry: Omit<Enquiry, 'id' | 'status' | 'createdAt' | 'updatedAt'>) => Promise<{ error: string | null }>;
  updateEnquiryStatus: (id: string, status: EnquiryStatus) => Promise<{ error: string | null }>;
  deleteEnquiry: (id: string) => Promise<{ error: string | null }>;
  addAdminUser: (entry: { uid: string; email: string; displayName: string; role: 'admin' | 'owner' }) => Promise<{ error: string | null }>;
  deleteAdminUser: (uid: string) => Promise<{ error: string | null }>;
  saveSiteSettings: (settings: Omit<SiteSettings, 'updatedAt'>) => Promise<{ error: string | null }>;
  // Studio CMS mutations
  saveService: (item: Omit<ManagedService, 'updatedAt'>) => Promise<{ error: string | null }>;
  savePricingPackage: (item: Omit<PricingPackage, 'updatedAt'>) => Promise<{ error: string | null }>;
  deletePricingPackage: (id: string) => Promise<{ error: string | null }>;
  saveTestimonial: (item: Omit<TestimonialItem, 'updatedAt'>) => Promise<{ error: string | null }>;
  deleteTestimonial: (id: string) => Promise<{ error: string | null }>;
  saveFaq: (item: Omit<FaqItem, 'updatedAt'>) => Promise<{ error: string | null }>;
  deleteFaq: (id: string) => Promise<{ error: string | null }>;
  saveHomeContent: (content: Omit<HomeContent, 'updatedAt'>) => Promise<{ error: string | null }>;
  seedInitialContent: () => Promise<{ error: string | null; summary?: string }>;
  uploadMediaFile: (file: File, folder: 'projects' | 'templates') => Promise<{ url: string | null; error: string | null }>;
  refreshData: () => Promise<void>;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [projects, setProjects] = useState<Project[]>(INITIAL_PROJECTS);
  const [templates, setTemplates] = useState<WebsiteTemplate[]>(INITIAL_TEMPLATES);
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [adminUsers, setAdminUsers] = useState<AdminUserRecord[]>([]);
  const [siteSettings, setSiteSettings] = useState<SiteSettings>(DEFAULT_SETTINGS);
  const [services, setServices] = useState<ManagedService[]>(MANAGED_SERVICES_DEFAULT);
  const [pricingPackages, setPricingPackages] = useState<PricingPackage[]>(DEFAULT_PRICING_PACKAGES);
  const [testimonials, setTestimonials] = useState<TestimonialItem[]>(DEFAULT_TESTIMONIALS);
  const [faqs, setFaqs] = useState<FaqItem[]>(DEFAULT_FAQS);
  const [homeContent, setHomeContent] = useState<HomeContent>(DEFAULT_HOME_CONTENT);

  const [hasFirestoreProjects, setHasFirestoreProjects] = useState(false);
  const [hasFirestoreTemplates, setHasFirestoreTemplates] = useState(false);
  const [hasFirestoreServices, setHasFirestoreServices] = useState(false);
  const [hasFirestorePricing, setHasFirestorePricing] = useState(false);
  const [hasFirestoreTestimonials, setHasFirestoreTestimonials] = useState(false);
  const [hasFirestoreFaqs, setHasFirestoreFaqs] = useState(false);

  const [isLoading, setIsLoading] = useState(false);
  const [dataError, setDataError] = useState<string | null>(null);

  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [authLoading, setAuthLoading] = useState(true);

  const verifyAdminRole = useCallback(async (authUser: User | null): Promise<boolean> => {
    if (!authUser || !authUser.emailVerified) {
      return false;
    }
    if (authUser.email === FIREBASE_META.bootstrappedOwnerEmail) {
      return true;
    }
    try {
      const adminSnap = await getDoc(doc(db, 'adminUsers', authUser.uid));
      return adminSnap.exists();
    } catch {
      return false;
    }
  }, []);

  const refreshData = useCallback(async () => {
    setIsLoading(true);
    setDataError(null);
    try {
      const projectsQuery = isAdmin
        ? query(collection(db, 'projects'), limit(50))
        : query(collection(db, 'projects'), where('isPublished', '==', true), limit(50));

      const templatesQuery = isAdmin
        ? query(collection(db, 'templates'), limit(50))
        : query(collection(db, 'templates'), where('isActive', '==', true), limit(50));

      const servicesQuery = isAdmin
        ? query(collection(db, 'services'), limit(30))
        : query(collection(db, 'services'), where('isActive', '==', true), limit(30));

      const pricingQuery = isAdmin
        ? query(collection(db, 'pricingPackages'), limit(20))
        : query(collection(db, 'pricingPackages'), where('isActive', '==', true), limit(20));

      const testimonialsQuery = isAdmin
        ? query(collection(db, 'testimonials'), limit(30))
        : query(collection(db, 'testimonials'), where('isActive', '==', true), limit(30));

      const faqsQuery = isAdmin
        ? query(collection(db, 'faqs'), limit(40))
        : query(collection(db, 'faqs'), where('isActive', '==', true), limit(40));

      const [
        projResult,
        tplResult,
        settingsResult,
        svcResult,
        pkgResult,
        testiResult,
        faqResult,
        homeResult,
      ] = await Promise.allSettled([
        getDocs(projectsQuery),
        getDocs(templatesQuery),
        getDoc(doc(db, 'siteSettings', 'global')),
        getDocs(servicesQuery),
        getDocs(pricingQuery),
        getDocs(testimonialsQuery),
        getDocs(faqsQuery),
        getDoc(doc(db, 'siteContent', 'home')),
      ]);

      if (projResult.status === 'fulfilled') {
        const docs = projResult.value.docs.map((d) =>
          mapDocProject(d.id, d.data() as Record<string, unknown>)
        );
        docs.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        setProjects(docs.length > 0 ? docs : INITIAL_PROJECTS);
        setHasFirestoreProjects(docs.length > 0);
      } else {
        try {
          handleFirestoreError(projResult.reason, OperationType.LIST, 'projects');
        } catch (wrapped) {
          setDataError(formatReadableFirestoreError(wrapped));
        }
      }

      if (tplResult.status === 'fulfilled') {
        const docs = tplResult.value.docs.map((d) =>
          mapDocTemplate(d.id, d.data() as Record<string, unknown>)
        );
        docs.sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
        setTemplates(docs.length > 0 ? docs : INITIAL_TEMPLATES);
        setHasFirestoreTemplates(docs.length > 0);
      } else {
        try {
          handleFirestoreError(tplResult.reason, OperationType.LIST, 'templates');
        } catch (wrapped) {
          setDataError(formatReadableFirestoreError(wrapped));
        }
      }

      if (settingsResult.status === 'fulfilled' && settingsResult.value.exists()) {
        setSiteSettings(mapDocSiteSettings(settingsResult.value.data() as Record<string, unknown>));
      }

      if (svcResult.status === 'fulfilled' && svcResult.value.docs.length > 0) {
        const docs = svcResult.value.docs
          .map((d) => mapDocService(d.id, d.data() as Record<string, unknown>))
          .sort((a, b) => a.sortOrder - b.sortOrder);
        setServices(docs);
        setHasFirestoreServices(true);
      } else {
        setServices(MANAGED_SERVICES_DEFAULT);
        setHasFirestoreServices(false);
      }

      if (pkgResult.status === 'fulfilled' && pkgResult.value.docs.length > 0) {
        const docs = pkgResult.value.docs
          .map((d) => mapDocPricingPackage(d.id, d.data() as Record<string, unknown>))
          .sort((a, b) => a.sortOrder - b.sortOrder);
        setPricingPackages(docs);
        setHasFirestorePricing(true);
      } else {
        setPricingPackages(DEFAULT_PRICING_PACKAGES);
        setHasFirestorePricing(false);
      }

      if (testiResult.status === 'fulfilled' && testiResult.value.docs.length > 0) {
        const docs = testiResult.value.docs
          .map((d) => mapDocTestimonial(d.id, d.data() as Record<string, unknown>))
          .sort((a, b) => a.sortOrder - b.sortOrder);
        setTestimonials(docs);
        setHasFirestoreTestimonials(true);
      } else {
        setTestimonials(DEFAULT_TESTIMONIALS);
        setHasFirestoreTestimonials(false);
      }

      if (faqResult.status === 'fulfilled' && faqResult.value.docs.length > 0) {
        const docs = faqResult.value.docs
          .map((d) => mapDocFaq(d.id, d.data() as Record<string, unknown>))
          .sort((a, b) => a.sortOrder - b.sortOrder);
        setFaqs(docs);
        setHasFirestoreFaqs(true);
      } else {
        setFaqs(DEFAULT_FAQS);
        setHasFirestoreFaqs(false);
      }

      if (homeResult.status === 'fulfilled' && homeResult.value.exists()) {
        setHomeContent(mapDocHomeContent(homeResult.value.data() as Record<string, unknown>));
      } else {
        setHomeContent(DEFAULT_HOME_CONTENT);
      }

      if (isAdmin) {
        try {
          const [enqSnap, adminSnap] = await Promise.all([
            getDocs(query(collection(db, 'enquiries'), limit(150))),
            getDocs(query(collection(db, 'adminUsers'), limit(50))),
          ]);
          const enqDocs = enqSnap.docs.map((d) =>
            mapDocEnquiry(d.id, d.data() as Record<string, unknown>)
          );
          enqDocs.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
          setEnquiries(enqDocs);

          const adminDocs = adminSnap.docs.map((d) =>
            mapDocAdminUser(d.id, d.data() as Record<string, unknown>)
          );
          setAdminUsers(adminDocs);
        } catch (err) {
          handleFirestoreError(err, OperationType.LIST, 'enquiries');
        }
      } else {
        setEnquiries([]);
        setAdminUsers([]);
      }
    } catch (err) {
      setDataError(formatReadableFirestoreError(err));
    } finally {
      setIsLoading(false);
    }
  }, [isAdmin]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      if (nextUser) {
        const allowed = await verifyAdminRole(nextUser);
        setIsAdmin(allowed);
      } else {
        setIsAdmin(false);
        setEnquiries([]);
        setAdminUsers([]);
      }
      setAuthLoading(false);
    });
    return unsubscribe;
  }, [verifyAdminRole]);

  useEffect(() => {
    if (!authLoading) {
      void refreshData();
    }
  }, [authLoading, isAdmin, refreshData]);

  const signInAdminWithGoogle = async (): Promise<{ error: string | null }> => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const allowed = await verifyAdminRole(result.user);
      if (!allowed) {
        await signOut(auth);
        setUser(null);
        setIsAdmin(false);
        return {
          error:
            'This Google account is verified, but not authorized as a NEXORA administrator.',
        };
      }
      setUser(result.user);
      setIsAdmin(true);
      return { error: null };
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Google sign-in failed.';
      if (message.includes('popup-closed-by-user')) {
        return { error: 'Sign-in cancelled.' };
      }
      return { error: message };
    }
  };

  const signOutAdmin = async (): Promise<void> => {
    await signOut(auth);
    setUser(null);
    setIsAdmin(false);
    setEnquiries([]);
    setAdminUsers([]);
  };

  const uploadMediaFile = async (
    file: File,
    folder: 'projects' | 'templates'
  ): Promise<{ url: string | null; error: string | null }> => {
    if (!isAdmin) {
      return { url: null, error: 'Only authorized administrators can upload images.' };
    }
    const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/avif'];
    if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
      return {
        url: null,
        error: 'Only JPG, PNG, WebP, or AVIF images are allowed (SVG is blocked for security).',
      };
    }
    if (file.size > 5 * 1024 * 1024) {
      return { url: null, error: 'Image size must be 5 MB or smaller.' };
    }
    try {
      const [{ ref, uploadBytes, getDownloadURL }, storage] = await Promise.all([
        import('firebase/storage'),
        getLazyStorage(),
      ]);
      const ext = (file.name.split('.').pop() || 'jpg').toLowerCase().replace(/[^a-z0-9]/g, '');
      const safeName = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext || 'jpg'}`;
      const storageRef = ref(storage, safeName);
      await uploadBytes(storageRef, file, { contentType: file.type });
      const downloadUrl = await getDownloadURL(storageRef);
      return { url: downloadUrl, error: null };
    } catch (error) {
      const msg = error instanceof Error ? error.message : 'Upload failed.';
      return {
        url: null,
        error: `${msg} You can also paste an HTTPS image URL directly, or enable Firebase Storage rules in the Firebase Console.`,
      };
    }
  };

  const addProject = async (
    project: Omit<Project, 'id' | 'createdAt' | 'updatedAt'>
  ): Promise<{ error: string | null }> => {
    if (!isAdmin) return { error: 'Admin authorization required.' };
    const cleanThumb = project.thumbnailUrl.trim();
    const cleanDemo = project.liveDemoUrl.trim();
    if (cleanThumb && !isValidSafeUrl(cleanThumb)) {
      return { error: 'Thumbnail URL must start with https:// or a local /path.' };
    }
    if (cleanDemo && !isValidSafeUrl(cleanDemo)) {
      return { error: 'Live Demo URL must start with https:// or a local /path.' };
    }
    const docRef = doc(collection(db, 'projects'));
    const path = `projects/${docRef.id}`;
    const payload = {
      slug: sanitizeSlug(project.slug || project.title),
      title: project.title.trim().slice(0, 140),
      category: project.category,
      summary: project.summary.trim().slice(0, 400),
      description: (project.description.trim() || project.summary.trim()).slice(0, 3000),
      thumbnailUrl: cleanThumb.slice(0, 1000),
      liveDemoUrl: cleanDemo.slice(0, 500),
      features: sanitizeStringList(project.features, 14),
      technologies: sanitizeStringList(project.technologies || [], 16),
      problem: (project.problem || '').trim().slice(0, 1500),
      solution: (project.solution || '').trim().slice(0, 1500),
      results: (project.results || '').trim().slice(0, 1000),
      isFeatured: Boolean(project.isFeatured),
      isDemoConcept: Boolean(project.isDemoConcept),
      isPublished: Boolean(project.isPublished),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };
    try {
      await setDoc(docRef, payload);
      await refreshData();
      return { error: null };
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.CREATE, path);
      } catch (wrapped) {
        return { error: formatReadableFirestoreError(wrapped) };
      }
    }
  };

  const updateProject = async (
    id: string,
    updates: Partial<Project>
  ): Promise<{ error: string | null }> => {
    if (!isAdmin) return { error: 'Admin authorization required.' };
    if (!hasFirestoreProjects) {
      return { error: 'Seed starter data to Firestore first before editing starter items.' };
    }
    const path = `projects/${id}`;
    const payload: Record<string, unknown> = { updatedAt: serverTimestamp() };
    if (updates.slug !== undefined) payload.slug = sanitizeSlug(updates.slug);
    if (updates.title !== undefined) payload.title = updates.title.trim().slice(0, 140);
    if (updates.category !== undefined) payload.category = updates.category;
    if (updates.summary !== undefined) payload.summary = updates.summary.trim().slice(0, 400);
    if (updates.description !== undefined) payload.description = updates.description.trim().slice(0, 3000);
    if (updates.thumbnailUrl !== undefined) {
      const clean = updates.thumbnailUrl.trim();
      if (clean && !isValidSafeUrl(clean)) return { error: 'Thumbnail URL must be https:// or /path.' };
      payload.thumbnailUrl = clean.slice(0, 1000);
    }
    if (updates.liveDemoUrl !== undefined) {
      const clean = updates.liveDemoUrl.trim();
      if (clean && !isValidSafeUrl(clean)) return { error: 'Live Demo URL must be https:// or /path.' };
      payload.liveDemoUrl = clean.slice(0, 500);
    }
    if (updates.features !== undefined) payload.features = sanitizeStringList(updates.features, 14);
    if (updates.technologies !== undefined) payload.technologies = sanitizeStringList(updates.technologies, 16);
    if (updates.problem !== undefined) payload.problem = updates.problem.trim().slice(0, 1500);
    if (updates.solution !== undefined) payload.solution = updates.solution.trim().slice(0, 1500);
    if (updates.results !== undefined) payload.results = updates.results.trim().slice(0, 1000);
    if (updates.isFeatured !== undefined) payload.isFeatured = Boolean(updates.isFeatured);
    if (updates.isDemoConcept !== undefined) payload.isDemoConcept = Boolean(updates.isDemoConcept);
    if (updates.isPublished !== undefined) payload.isPublished = Boolean(updates.isPublished);

    try {
      await updateDoc(doc(db, 'projects', id), payload);
      setProjects((prev) =>
        prev.map((p) => (p.id === id ? { ...p, ...updates, updatedAt: new Date().toISOString() } : p))
      );
      return { error: null };
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.UPDATE, path);
      } catch (wrapped) {
        return { error: formatReadableFirestoreError(wrapped) };
      }
    }
  };

  const deleteProject = async (id: string): Promise<{ error: string | null }> => {
    if (!isAdmin) return { error: 'Admin authorization required.' };
    if (!hasFirestoreProjects) {
      return { error: 'Starter preview items are not stored in Firestore yet. Seed data first to manage them.' };
    }
    const path = `projects/${id}`;
    try {
      await deleteDoc(doc(db, 'projects', id));
      setProjects((prev) => prev.filter((p) => p.id !== id));
      return { error: null };
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.DELETE, path);
      } catch (wrapped) {
        return { error: formatReadableFirestoreError(wrapped) };
      }
    }
  };

  const addTemplate = async (
    tpl: Omit<WebsiteTemplate, 'id' | 'createdAt' | 'updatedAt'>
  ): Promise<{ error: string | null }> => {
    if (!isAdmin) return { error: 'Admin authorization required.' };
    const safeSlug = sanitizeSlug(tpl.slug || tpl.name);
    const cleanImage = tpl.previewImageUrl.trim();
    const cleanPreview = tpl.previewUrl.trim() || `/templates/${safeSlug}/preview`;
    if (cleanImage && !isValidSafeUrl(cleanImage)) {
      return { error: 'Preview image URL must start with https:// or a local /path.' };
    }
    if (!isValidSafeUrl(cleanPreview)) {
      return { error: 'Preview URL must start with https:// or a local /path.' };
    }
    const docRef = doc(collection(db, 'templates'));
    const path = `templates/${docRef.id}`;
    const payload = {
      slug: safeSlug,
      name: tpl.name.trim().slice(0, 120),
      categoryGroup: tpl.categoryGroup,
      subCategory: tpl.subCategory.trim().slice(0, 80),
      shortDescription: tpl.shortDescription.trim().slice(0, 400),
      previewImageUrl: cleanImage.slice(0, 1000),
      previewUrl: cleanPreview.slice(0, 500),
      themePalette: sanitizePalette(tpl.themePalette),
      features: sanitizeStringList(tpl.features, 12),
      layoutStyle: String(tpl.layoutStyle || 'corporate').slice(0, 60),
      isActive: Boolean(tpl.isActive),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };
    try {
      await setDoc(docRef, payload);
      await refreshData();
      return { error: null };
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.CREATE, path);
      } catch (wrapped) {
        return { error: formatReadableFirestoreError(wrapped) };
      }
    }
  };

  const updateTemplate = async (
    id: string,
    updates: Partial<WebsiteTemplate>
  ): Promise<{ error: string | null }> => {
    if (!isAdmin) return { error: 'Admin authorization required.' };
    if (!hasFirestoreTemplates) {
      return { error: 'Seed starter data to Firestore first before editing starter templates.' };
    }
    const path = `templates/${id}`;
    const payload: Record<string, unknown> = { updatedAt: serverTimestamp() };
    if (updates.slug !== undefined) payload.slug = sanitizeSlug(updates.slug);
    if (updates.name !== undefined) payload.name = updates.name.trim().slice(0, 120);
    if (updates.categoryGroup !== undefined) payload.categoryGroup = updates.categoryGroup;
    if (updates.subCategory !== undefined) payload.subCategory = updates.subCategory.trim().slice(0, 80);
    if (updates.shortDescription !== undefined) payload.shortDescription = updates.shortDescription.trim().slice(0, 400);
    if (updates.previewImageUrl !== undefined) payload.previewImageUrl = updates.previewImageUrl.trim().slice(0, 1000);
    if (updates.previewUrl !== undefined) payload.previewUrl = updates.previewUrl.trim().slice(0, 500);
    if (updates.themePalette !== undefined) payload.themePalette = sanitizePalette(updates.themePalette);
    if (updates.features !== undefined) payload.features = sanitizeStringList(updates.features, 12);
    if (updates.layoutStyle !== undefined) payload.layoutStyle = String(updates.layoutStyle).slice(0, 60);
    if (updates.isActive !== undefined) payload.isActive = Boolean(updates.isActive);

    try {
      await updateDoc(doc(db, 'templates', id), payload);
      setTemplates((prev) =>
        prev.map((t) => (t.id === id ? { ...t, ...updates, updatedAt: new Date().toISOString() } : t))
      );
      return { error: null };
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.UPDATE, path);
      } catch (wrapped) {
        return { error: formatReadableFirestoreError(wrapped) };
      }
    }
  };

  const deleteTemplate = async (id: string): Promise<{ error: string | null }> => {
    if (!isAdmin) return { error: 'Admin authorization required.' };
    if (!hasFirestoreTemplates) {
      return { error: 'Starter preview templates are not stored in Firestore yet. Seed data first to manage them.' };
    }
    const path = `templates/${id}`;
    try {
      await deleteDoc(doc(db, 'templates', id));
      setTemplates((prev) => prev.filter((t) => t.id !== id));
      return { error: null };
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.DELETE, path);
      } catch (wrapped) {
        return { error: formatReadableFirestoreError(wrapped) };
      }
    }
  };

  const submitEnquiry = async (
    enquiry: Omit<Enquiry, 'id' | 'status' | 'createdAt' | 'updatedAt'>
  ): Promise<{ error: string | null }> => {
    const docRef = doc(collection(db, 'enquiries'));
    const path = `enquiries/${docRef.id}`;
    const payload = {
      fullName: enquiry.fullName.trim().slice(0, 120),
      businessName: enquiry.businessName.trim().slice(0, 140),
      email: enquiry.email.trim().slice(0, 180),
      whatsappNumber: enquiry.whatsappNumber.trim().slice(0, 30),
      websiteType: enquiry.websiteType.trim().slice(0, 120),
      selectedTemplate: enquiry.selectedTemplate.trim().slice(0, 120),
      budget: enquiry.budget,
      timeline: (enquiry.timeline || '').trim().slice(0, 100),
      projectDescription: enquiry.projectDescription.trim().slice(0, 2500),
      status: 'New' as const,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };
    try {
      await setDoc(docRef, payload);
      return { error: null };
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.CREATE, path);
      } catch (wrapped) {
        return { error: formatReadableFirestoreError(wrapped) };
      }
    }
  };

  const updateEnquiryStatus = async (
    id: string,
    status: EnquiryStatus
  ): Promise<{ error: string | null }> => {
    if (!isAdmin) return { error: 'Admin authorization required.' };
    const path = `enquiries/${id}`;
    try {
      await updateDoc(doc(db, 'enquiries', id), {
        status,
        updatedAt: serverTimestamp(),
      });
      setEnquiries((prev) =>
        prev.map((e) => (e.id === id ? { ...e, status, updatedAt: new Date().toISOString() } : e))
      );
      return { error: null };
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.UPDATE, path);
      } catch (wrapped) {
        return { error: formatReadableFirestoreError(wrapped) };
      }
    }
  };

  const deleteEnquiry = async (id: string): Promise<{ error: string | null }> => {
    if (!isAdmin) return { error: 'Admin authorization required.' };
    const path = `enquiries/${id}`;
    try {
      await deleteDoc(doc(db, 'enquiries', id));
      setEnquiries((prev) => prev.filter((e) => e.id !== id));
      return { error: null };
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.DELETE, path);
      } catch (wrapped) {
        return { error: formatReadableFirestoreError(wrapped) };
      }
    }
  };

  const addAdminUser = async (entry: {
    uid: string;
    email: string;
    displayName: string;
    role: 'admin' | 'owner';
  }): Promise<{ error: string | null }> => {
    if (!isAdmin) return { error: 'Admin authorization required.' };
    const uid = entry.uid.trim();
    const email = entry.email.trim();
    if (!VALID_ID_REGEX.test(uid) || uid.length > 128) {
      return { error: 'Please provide a valid Firebase Auth UID (letters, numbers, _ or -).' };
    }
    if (!EMAIL_REGEX.test(email) || email.length > 180) {
      return { error: 'Please provide a valid email address.' };
    }
    const path = `adminUsers/${uid}`;
    try {
      await setDoc(doc(db, 'adminUsers', uid), {
        email,
        displayName: entry.displayName.trim().slice(0, 120),
        role: entry.role === 'owner' ? 'owner' : 'admin',
        createdAt: serverTimestamp(),
      });
      await refreshData();
      return { error: null };
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.CREATE, path);
      } catch (wrapped) {
        return { error: formatReadableFirestoreError(wrapped) };
      }
    }
  };

  const deleteAdminUser = async (uid: string): Promise<{ error: string | null }> => {
    if (!isAdmin) return { error: 'Admin authorization required.' };
    if (user?.uid === uid) {
      return { error: 'You cannot remove your own currently signed-in admin entry.' };
    }
    const path = `adminUsers/${uid}`;
    try {
      await deleteDoc(doc(db, 'adminUsers', uid));
      setAdminUsers((prev) => prev.filter((a) => a.uid !== uid));
      return { error: null };
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.DELETE, path);
      } catch (wrapped) {
        return { error: formatReadableFirestoreError(wrapped) };
      }
    }
  };

  const saveSiteSettings = async (
    settings: Omit<SiteSettings, 'updatedAt'>
  ): Promise<{ error: string | null }> => {
    if (!isAdmin) return { error: 'Admin authorization required.' };
    const email = settings.contactEmail.trim();
    if (!EMAIL_REGEX.test(email)) {
      return { error: 'Please provide a valid public contact email address.' };
    }
    const cleanSiteUrl = settings.siteUrl.trim();
    if (cleanSiteUrl && !isValidSafeUrl(cleanSiteUrl)) {
      return { error: 'Site URL must start with https:// (for example https://yourdomain.com).' };
    }
    const cleanSocial = (val?: string) => {
      const s = (val || '').trim();
      if (s && !isValidSafeUrl(s)) return null;
      return s.slice(0, 300);
    };
    const instagramUrl = cleanSocial(settings.instagramUrl);
    const linkedinUrl = cleanSocial(settings.linkedinUrl);
    const githubUrl = cleanSocial(settings.githubUrl);
    const xUrl = cleanSocial(settings.xUrl);
    if ([instagramUrl, linkedinUrl, githubUrl, xUrl].some((u) => u === null)) {
      return { error: 'Social URLs must start with https:// or be left empty.' };
    }
    const path = 'siteSettings/global';
    const payload = {
      brandName: settings.brandName.trim().slice(0, 80) || 'NEXORA',
      tagline: settings.tagline.trim().slice(0, 160),
      contactEmail: email.slice(0, 180),
      whatsappNumber: settings.whatsappNumber.replace(/[^\d]/g, '').slice(0, 30),
      location: settings.location.trim().slice(0, 140),
      siteUrl: cleanSiteUrl.slice(0, 250),
      instagramUrl: instagramUrl || '',
      linkedinUrl: linkedinUrl || '',
      githubUrl: githubUrl || '',
      xUrl: xUrl || '',
      updatedAt: serverTimestamp(),
    };
    try {
      await setDoc(doc(db, 'siteSettings', 'global'), payload);
      setSiteSettings({ ...payload, updatedAt: new Date().toISOString() });
      return { error: null };
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.WRITE, path);
      } catch (wrapped) {
        return { error: formatReadableFirestoreError(wrapped) };
      }
    }
  };

  // Studio CMS Mutations
  const saveService = async (
    item: Omit<ManagedService, 'updatedAt'>
  ): Promise<{ error: string | null }> => {
    if (!isAdmin) return { error: 'Admin authorization required.' };
    const safeId = sanitizeSlug(item.id || item.title);
    const demoPath = item.demoPath.trim();
    if (demoPath && !isValidSafeUrl(demoPath)) {
      return { error: 'Demo path must start with / or https://.' };
    }
    const payload = {
      index: item.index.trim().slice(0, 8),
      title: item.title.trim().slice(0, 120),
      shortDescription: item.shortDescription.trim().slice(0, 400),
      detailedDescription: item.detailedDescription.trim().slice(0, 1800),
      features: sanitizeStringList(item.features, 12),
      benefits: sanitizeStringList(item.benefits, 12),
      process: sanitizeStringList(item.process, 8),
      visualKey: (item.visualKey || 'web').trim().slice(0, 40),
      demoPath: demoPath.slice(0, 300),
      demoLabel: item.demoLabel.trim().slice(0, 80),
      sortOrder: Number.isFinite(item.sortOrder) ? item.sortOrder : 1,
      isActive: Boolean(item.isActive),
      updatedAt: serverTimestamp(),
    };
    try {
      await setDoc(doc(db, 'services', safeId), payload);
      await refreshData();
      return { error: null };
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.WRITE, `services/${safeId}`);
      } catch (wrapped) {
        return { error: formatReadableFirestoreError(wrapped) };
      }
    }
  };

  const savePricingPackage = async (
    item: Omit<PricingPackage, 'updatedAt'>
  ): Promise<{ error: string | null }> => {
    if (!isAdmin) return { error: 'Admin authorization required.' };
    const safeId = sanitizeSlug(item.id || item.name);
    const payload = {
      name: item.name.trim().slice(0, 80),
      badge: item.badge.trim().slice(0, 60),
      priceLabel: item.priceLabel.trim().slice(0, 120),
      timelineLabel: item.timelineLabel.trim().slice(0, 120),
      scopeSummary: item.scopeSummary.trim().slice(0, 500),
      features: sanitizeStringList(item.features, 14),
      ctaLabel: item.ctaLabel.trim().slice(0, 80),
      highlighted: Boolean(item.highlighted),
      sortOrder: Number.isFinite(item.sortOrder) ? item.sortOrder : 1,
      isActive: Boolean(item.isActive),
      updatedAt: serverTimestamp(),
    };
    try {
      await setDoc(doc(db, 'pricingPackages', safeId), payload);
      await refreshData();
      return { error: null };
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.WRITE, `pricingPackages/${safeId}`);
      } catch (wrapped) {
        return { error: formatReadableFirestoreError(wrapped) };
      }
    }
  };

  const deletePricingPackage = async (id: string): Promise<{ error: string | null }> => {
    if (!isAdmin) return { error: 'Admin authorization required.' };
    if (!hasFirestorePricing) {
      return { error: 'Seed studio CMS data first before deleting starter pricing packages.' };
    }
    try {
      await deleteDoc(doc(db, 'pricingPackages', id));
      setPricingPackages((prev) => prev.filter((p) => p.id !== id));
      return { error: null };
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.DELETE, `pricingPackages/${id}`);
      } catch (wrapped) {
        return { error: formatReadableFirestoreError(wrapped) };
      }
    }
  };

  const saveTestimonial = async (
    item: Omit<TestimonialItem, 'updatedAt'>
  ): Promise<{ error: string | null }> => {
    if (!isAdmin) return { error: 'Admin authorization required.' };
    const safeId = sanitizeSlug(item.id || `testimonial-${Date.now()}`);
    const payload = {
      quote: item.quote.trim().slice(0, 900),
      authorName: item.authorName.trim().slice(0, 100),
      authorRole: item.authorRole.trim().slice(0, 140),
      isPlaceholder: Boolean(item.isPlaceholder),
      sortOrder: Number.isFinite(item.sortOrder) ? item.sortOrder : 1,
      isActive: Boolean(item.isActive),
      updatedAt: serverTimestamp(),
    };
    try {
      await setDoc(doc(db, 'testimonials', safeId), payload);
      await refreshData();
      return { error: null };
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.WRITE, `testimonials/${safeId}`);
      } catch (wrapped) {
        return { error: formatReadableFirestoreError(wrapped) };
      }
    }
  };

  const deleteTestimonial = async (id: string): Promise<{ error: string | null }> => {
    if (!isAdmin) return { error: 'Admin authorization required.' };
    if (!hasFirestoreTestimonials) {
      return { error: 'Seed studio CMS data first before deleting placeholder testimonials.' };
    }
    try {
      await deleteDoc(doc(db, 'testimonials', id));
      setTestimonials((prev) => prev.filter((t) => t.id !== id));
      return { error: null };
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.DELETE, `testimonials/${id}`);
      } catch (wrapped) {
        return { error: formatReadableFirestoreError(wrapped) };
      }
    }
  };

  const saveFaq = async (item: Omit<FaqItem, 'updatedAt'>): Promise<{ error: string | null }> => {
    if (!isAdmin) return { error: 'Admin authorization required.' };
    const safeId = sanitizeSlug(item.id || `faq-${Date.now()}`);
    const payload = {
      question: item.question.trim().slice(0, 300),
      answer: item.answer.trim().slice(0, 1600),
      sortOrder: Number.isFinite(item.sortOrder) ? item.sortOrder : 1,
      isActive: Boolean(item.isActive),
      updatedAt: serverTimestamp(),
    };
    try {
      await setDoc(doc(db, 'faqs', safeId), payload);
      await refreshData();
      return { error: null };
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.WRITE, `faqs/${safeId}`);
      } catch (wrapped) {
        return { error: formatReadableFirestoreError(wrapped) };
      }
    }
  };

  const deleteFaq = async (id: string): Promise<{ error: string | null }> => {
    if (!isAdmin) return { error: 'Admin authorization required.' };
    if (!hasFirestoreFaqs) {
      return { error: 'Seed studio CMS data first before deleting starter FAQs.' };
    }
    try {
      await deleteDoc(doc(db, 'faqs', id));
      setFaqs((prev) => prev.filter((f) => f.id !== id));
      return { error: null };
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.DELETE, `faqs/${id}`);
      } catch (wrapped) {
        return { error: formatReadableFirestoreError(wrapped) };
      }
    }
  };

  const saveHomeContent = async (
    content: Omit<HomeContent, 'updatedAt'>
  ): Promise<{ error: string | null }> => {
    if (!isAdmin) return { error: 'Admin authorization required.' };
    const payload = {
      heroEyebrow: content.heroEyebrow.trim().slice(0, 100),
      heroHeadline: content.heroHeadline.trim().slice(0, 160),
      heroHeadlineAccent: content.heroHeadlineAccent.trim().slice(0, 160),
      heroSubheadline: content.heroSubheadline.trim().slice(0, 600),
      heroPrimaryCta: content.heroPrimaryCta.trim().slice(0, 60),
      heroSecondaryCta: content.heroSecondaryCta.trim().slice(0, 60),
      capabilityHighlights: sanitizeStringList(content.capabilityHighlights, 8),
      introEyebrow: content.introEyebrow.trim().slice(0, 100),
      introTitle: content.introTitle.trim().slice(0, 220),
      introDescription: content.introDescription.trim().slice(0, 1000),
      finalCtaTitle: content.finalCtaTitle.trim().slice(0, 200),
      finalCtaDescription: content.finalCtaDescription.trim().slice(0, 500),
      finalCtaButton: content.finalCtaButton.trim().slice(0, 60),
      updatedAt: serverTimestamp(),
    };
    try {
      await setDoc(doc(db, 'siteContent', 'home'), payload);
      setHomeContent({ ...payload, updatedAt: new Date().toISOString() });
      return { error: null };
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.WRITE, 'siteContent/home');
      } catch (wrapped) {
        return { error: formatReadableFirestoreError(wrapped) };
      }
    }
  };

  const seedInitialContent = async (): Promise<{ error: string | null; summary?: string }> => {
    if (!isAdmin) return { error: 'Admin authorization required.' };
    try {
      let seededProjects = 0;
      let seededTemplates = 0;
      let seededCms = 0;

      if (!hasFirestoreProjects) {
        const batch = writeBatch(db);
        for (const p of INITIAL_PROJECTS) {
          batch.set(doc(db, 'projects', p.id), {
            slug: sanitizeSlug(p.slug),
            title: p.title.slice(0, 140),
            category: p.category,
            summary: p.summary.slice(0, 400),
            description: p.description.slice(0, 3000),
            thumbnailUrl: p.thumbnailUrl.slice(0, 1000),
            liveDemoUrl: p.liveDemoUrl.slice(0, 500),
            features: sanitizeStringList(p.features, 14),
            technologies: sanitizeStringList(p.technologies || [], 16),
            problem: (p.problem || '').slice(0, 1500),
            solution: (p.solution || '').slice(0, 1500),
            results: (p.results || '').slice(0, 1000),
            isFeatured: Boolean(p.isFeatured),
            isDemoConcept: Boolean(p.isDemoConcept),
            isPublished: true,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
          seededProjects += 1;
        }
        await batch.commit();
      }

      if (!hasFirestoreTemplates) {
        const chunkSize = 8;
        for (let i = 0; i < INITIAL_TEMPLATES.length; i += chunkSize) {
          const chunk = INITIAL_TEMPLATES.slice(i, i + chunkSize);
          const batch = writeBatch(db);
          for (const t of chunk) {
            batch.set(doc(db, 'templates', t.id), {
              slug: sanitizeSlug(t.slug),
              name: t.name.slice(0, 120),
              categoryGroup: t.categoryGroup,
              subCategory: t.subCategory.slice(0, 80),
              shortDescription: t.shortDescription.slice(0, 400),
              previewImageUrl: t.previewImageUrl.slice(0, 1000),
              previewUrl: t.previewUrl.slice(0, 500),
              themePalette: sanitizePalette(t.themePalette),
              features: sanitizeStringList(t.features, 12),
              layoutStyle: String(t.layoutStyle).slice(0, 60),
              isActive: Boolean(t.isActive),
              createdAt: serverTimestamp(),
              updatedAt: serverTimestamp(),
            });
            seededTemplates += 1;
          }
          await batch.commit();
        }
      }

      if (!hasFirestoreServices) {
        const batch = writeBatch(db);
        for (const s of MANAGED_SERVICES_DEFAULT) {
          batch.set(doc(db, 'services', s.id), {
            index: s.index,
            title: s.title,
            shortDescription: s.shortDescription,
            detailedDescription: s.detailedDescription,
            features: s.features,
            benefits: s.benefits,
            process: s.process,
            visualKey: s.visualKey,
            demoPath: s.demoPath,
            demoLabel: s.demoLabel,
            sortOrder: s.sortOrder,
            isActive: s.isActive,
            updatedAt: serverTimestamp(),
          });
          seededCms += 1;
        }
        await batch.commit();
      }

      if (!hasFirestorePricing) {
        const batch = writeBatch(db);
        for (const pkg of DEFAULT_PRICING_PACKAGES) {
          batch.set(doc(db, 'pricingPackages', pkg.id), {
            name: pkg.name,
            badge: pkg.badge,
            priceLabel: pkg.priceLabel,
            timelineLabel: pkg.timelineLabel,
            scopeSummary: pkg.scopeSummary,
            features: pkg.features,
            ctaLabel: pkg.ctaLabel,
            highlighted: pkg.highlighted,
            sortOrder: pkg.sortOrder,
            isActive: pkg.isActive,
            updatedAt: serverTimestamp(),
          });
          seededCms += 1;
        }
        await batch.commit();
      }

      if (!hasFirestoreTestimonials) {
        const batch = writeBatch(db);
        for (const item of DEFAULT_TESTIMONIALS) {
          batch.set(doc(db, 'testimonials', item.id), {
            quote: item.quote,
            authorName: item.authorName,
            authorRole: item.authorRole,
            isPlaceholder: item.isPlaceholder,
            sortOrder: item.sortOrder,
            isActive: item.isActive,
            updatedAt: serverTimestamp(),
          });
          seededCms += 1;
        }
        await batch.commit();
      }

      if (!hasFirestoreFaqs) {
        const batch = writeBatch(db);
        for (const faq of DEFAULT_FAQS) {
          batch.set(doc(db, 'faqs', faq.id), {
            question: faq.question,
            answer: faq.answer,
            sortOrder: faq.sortOrder,
            isActive: faq.isActive,
            updatedAt: serverTimestamp(),
          });
          seededCms += 1;
        }
        await batch.commit();
      }

      const [settingsSnap, homeSnap] = await Promise.all([
        getDoc(doc(db, 'siteSettings', 'global')),
        getDoc(doc(db, 'siteContent', 'home')),
      ]);

      if (!settingsSnap.exists()) {
        await setDoc(doc(db, 'siteSettings', 'global'), {
          ...DEFAULT_SETTINGS,
          updatedAt: serverTimestamp(),
        });
      }

      if (!homeSnap.exists()) {
        await setDoc(doc(db, 'siteContent', 'home'), {
          ...DEFAULT_HOME_CONTENT,
          updatedAt: serverTimestamp(),
        });
      }

      await refreshData();
      return {
        error: null,
        summary: `Synced ${seededProjects} project(s), ${seededTemplates} template(s), and ${seededCms} CMS item(s) to Firestore.`,
      };
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.WRITE, 'studio-seed');
      } catch (wrapped) {
        return { error: formatReadableFirestoreError(wrapped) };
      }
    }
  };

  return (
    <StoreContext.Provider
      value={{
        isLoading,
        dataError,
        hasFirestoreProjects,
        hasFirestoreTemplates,
        hasFirestoreServices,
        hasFirestorePricing,
        hasFirestoreTestimonials,
        hasFirestoreFaqs,
        user,
        isAdmin,
        authLoading,
        signInAdminWithGoogle,
        signOutAdmin,
        projects,
        templates,
        enquiries,
        adminUsers,
        siteSettings,
        services,
        pricingPackages,
        testimonials,
        faqs,
        homeContent,
        addProject,
        updateProject,
        deleteProject,
        addTemplate,
        updateTemplate,
        deleteTemplate,
        submitEnquiry,
        updateEnquiryStatus,
        deleteEnquiry,
        addAdminUser,
        deleteAdminUser,
        saveSiteSettings,
        saveService,
        savePricingPackage,
        deletePricingPackage,
        saveTestimonial,
        deleteTestimonial,
        saveFaq,
        deleteFaq,
        saveHomeContent,
        seedInitialContent,
        uploadMediaFile,
        refreshData,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}

import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  LayoutDashboard,
  FolderKanban,
  LayoutTemplate,
  Inbox,
  Users,
  Settings,
  ShieldCheck,
  Plus,
  Pencil,
  Trash2,
  LogOut,
  AlertCircle,
  ExternalLink,
  X,
  Upload,
  Check,
  Database,
  Search,
  Wrench,
  CreditCard,
  MessageSquareQuote,
  HelpCircle,
  Home,
} from 'lucide-react';
import { PageSEO } from '../components/PageSEO';
import { useStore } from '../context/StoreContext';
import { FIREBASE_META } from '../lib/firebase';
import { isValidSafeUrl } from '../lib/config';
import {
  Project,
  ProjectCategory,
  WebsiteTemplate,
  TemplateCategoryGroup,
  EnquiryStatus,
} from '../types';
import {
  ServicesAdminTab,
  PricingAdminTab,
  TestimonialsAdminTab,
  FaqsAdminTab,
  HomepageAdminTab,
} from '../components/admin/StudioCmsTabs';

type AdminTab =
  | 'dashboard'
  | 'projects'
  | 'templates'
  | 'enquiries'
  | 'services'
  | 'pricing'
  | 'testimonials'
  | 'faqs'
  | 'homepage'
  | 'admins'
  | 'settings'
  | 'firebase';

const PROJECT_CATEGORIES: ProjectCategory[] = [
  'Business Websites',
  'E-commerce',
  'SaaS Platforms',
  'AI Applications',
  'Mobile Applications',
  'Dashboards',
  'Experimental Projects',
  'Restaurants',
  'Business',
  'Portfolio',
  'Creative',
  'Landing Pages',
];

const TEMPLATE_GROUPS: TemplateCategoryGroup[] = [
  'Restaurant',
  'Business',
  'E-commerce',
  'Personal',
  'Other',
];

const ENQUIRY_STATUSES: EnquiryStatus[] = ['New', 'Contacted', 'Proposal Sent', 'Closed'];

function toSlug(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

function splitCsvOrLines(raw: string): string[] {
  return raw
    .split(/[\n,]+/)
    .map((s) => s.trim())
    .filter(Boolean);
}

const inputCls =
  'min-h-[42px] w-full rounded-lg border border-[#1E2A4A] bg-[#050814] px-3.5 py-2 text-sm text-[#F4F7FF] placeholder:text-[#5C6F94] focus:border-[#22D3EE] focus:outline-none';
const textAreaCls =
  'w-full rounded-lg border border-[#1E2A4A] bg-[#050814] px-3.5 py-2.5 text-sm text-[#F4F7FF] placeholder:text-[#5C6F94] focus:border-[#22D3EE] focus:outline-none';

export const AdminPage: React.FC = () => {
  const {
    user,
    isAdmin,
    authLoading,
    hasFirestoreProjects,
    hasFirestoreTemplates,
    signInAdminWithGoogle,
    signOutAdmin,
    projects,
    templates,
    enquiries,
    adminUsers,
    siteSettings,
    addProject,
    updateProject,
    deleteProject,
    addTemplate,
    updateTemplate,
    deleteTemplate,
    updateEnquiryStatus,
    deleteEnquiry,
    addAdminUser,
    deleteAdminUser,
    saveSiteSettings,
    seedInitialContent,
    uploadMediaFile,
  } = useStore();

  const [activeTab, setActiveTab] = useState<AdminTab>('dashboard');
  const [authError, setAuthError] = useState<string | null>(null);
  const [authBusy, setAuthBusy] = useState(false);

  // Enquiries search & filter
  const [enqSearch, setEnqSearch] = useState('');
  const [enqStatusFilter, setEnqStatusFilter] = useState<'All' | EnquiryStatus>('All');

  // Project editor state
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [projectFormOpen, setProjectFormOpen] = useState(false);
  const [pTitle, setPTitle] = useState('');
  const [pCategory, setPCategory] = useState<ProjectCategory>('Business Websites');
  const [pSummary, setPSummary] = useState('');
  const [pDescription, setPDescription] = useState('');
  const [pThumb, setPThumb] = useState('');
  const [pDemoUrl, setPDemoUrl] = useState('');
  const [pFeatures, setPFeatures] = useState('');
  const [pTech, setPTech] = useState('');
  const [pProblem, setPProblem] = useState('');
  const [pSolution, setPSolution] = useState('');
  const [pResults, setPResults] = useState('');
  const [pFeatured, setPFeatured] = useState(false);
  const [pIsDemo, setPIsDemo] = useState(true);
  const [pPublished, setPPublished] = useState(true);
  const [pBusy, setPBusy] = useState(false);
  const [pMsg, setPMsg] = useState<string | null>(null);

  // Template editor state
  const [editingTemplate, setEditingTemplate] = useState<WebsiteTemplate | null>(null);
  const [templateFormOpen, setTemplateFormOpen] = useState(false);
  const [tName, setTName] = useState('');
  const [tGroup, setTGroup] = useState<TemplateCategoryGroup>('Business');
  const [tSub, setTSub] = useState('');
  const [tDesc, setTDesc] = useState('');
  const [tImage, setTImage] = useState('');
  const [tPreviewUrl, setTPreviewUrl] = useState('');
  const [tActive, setTActive] = useState(true);
  const [tBusy, setTBusy] = useState(false);
  const [tMsg, setTMsg] = useState<string | null>(null);

  // Admin Users form state
  const [aUid, setAUid] = useState('');
  const [aEmail, setAEmail] = useState('');
  const [aDisplayName, setADisplayName] = useState('');
  const [aRole, setARole] = useState<'admin' | 'owner'>('admin');
  const [aBusy, setABusy] = useState(false);
  const [aMsg, setAMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  // Site Settings form state
  const [sBrand, setSBrand] = useState(siteSettings.brandName);
  const [sTagline, setSTagline] = useState(siteSettings.tagline);
  const [sEmail, setSEmail] = useState(siteSettings.contactEmail);
  const [sWhatsapp, setSWhatsapp] = useState(siteSettings.whatsappNumber);
  const [sLocation, setSLocation] = useState(siteSettings.location);
  const [sUrl, setSUrl] = useState(siteSettings.siteUrl);
  const [sInstagram, setSInstagram] = useState(siteSettings.instagramUrl || '');
  const [sLinkedin, setSLinkedin] = useState(siteSettings.linkedinUrl || '');
  const [sGithub, setSGithub] = useState(siteSettings.githubUrl || '');
  const [sX, setSX] = useState(siteSettings.xUrl || '');
  const [sBusy, setSBusy] = useState(false);
  const [sMsg, setSMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  // Seed state
  const [seedBusy, setSeedBusy] = useState(false);
  const [seedMsg, setSeedMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  useEffect(() => {
    setSBrand(siteSettings.brandName);
    setSTagline(siteSettings.tagline);
    setSEmail(siteSettings.contactEmail);
    setSWhatsapp(siteSettings.whatsappNumber);
    setSLocation(siteSettings.location);
    setSUrl(siteSettings.siteUrl);
    setSInstagram(siteSettings.instagramUrl || '');
    setSLinkedin(siteSettings.linkedinUrl || '');
    setSGithub(siteSettings.githubUrl || '');
    setSX(siteSettings.xUrl || '');
  }, [siteSettings]);

  const filteredEnquiries = useMemo(() => {
    const q = enqSearch.trim().toLowerCase();
    return enquiries.filter((e) => {
      const matchStatus = enqStatusFilter === 'All' || e.status === enqStatusFilter;
      const matchQuery =
        !q ||
        e.fullName.toLowerCase().includes(q) ||
        e.businessName.toLowerCase().includes(q) ||
        e.email.toLowerCase().includes(q) ||
        e.websiteType.toLowerCase().includes(q) ||
        e.projectDescription.toLowerCase().includes(q);
      return matchStatus && matchQuery;
    });
  }, [enquiries, enqSearch, enqStatusFilter]);

  const canAccessPanel = Boolean(user && isAdmin);

  const handleGoogleSignIn = async () => {
    setAuthError(null);
    setAuthBusy(true);
    const res = await signInAdminWithGoogle();
    setAuthBusy(false);
    if (res.error) setAuthError(res.error);
  };

  const handleSeed = async () => {
    setSeedBusy(true);
    setSeedMsg(null);
    const res = await seedInitialContent();
    setSeedBusy(false);
    if (res.error) setSeedMsg({ type: 'err', text: res.error });
    else setSeedMsg({ type: 'ok', text: res.summary || 'Starter CMS content synced.' });
  };

  const openNewProject = () => {
    setEditingProject(null);
    setPTitle('');
    setPCategory('Business Websites');
    setPSummary('');
    setPDescription('');
    setPThumb('');
    setPDemoUrl('');
    setPFeatures('');
    setPTech('');
    setPProblem('');
    setPSolution('');
    setPResults('');
    setPFeatured(false);
    setPIsDemo(true);
    setPPublished(true);
    setPMsg(null);
    setProjectFormOpen(true);
  };

  const openEditProject = (proj: Project) => {
    setEditingProject(proj);
    setPTitle(proj.title);
    setPCategory(proj.category);
    setPSummary(proj.summary);
    setPDescription(proj.description);
    setPThumb(proj.thumbnailUrl);
    setPDemoUrl(proj.liveDemoUrl);
    setPFeatures((proj.features || []).join('\n'));
    setPTech((proj.technologies || []).join(', '));
    setPProblem(proj.problem || '');
    setPSolution(proj.solution || '');
    setPResults(proj.results || '');
    setPFeatured(proj.isFeatured);
    setPIsDemo(proj.isDemoConcept);
    setPPublished(proj.isPublished !== false);
    setPMsg(null);
    setProjectFormOpen(true);
  };

  const handleProjectUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPMsg(null);
    setPBusy(true);
    const res = await uploadMediaFile(file, 'projects');
    setPBusy(false);
    if (res.error) setPMsg(`Upload failed: ${res.error}`);
    else if (res.url) setPThumb(res.url);
  };

  const handleSaveProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pTitle.trim() || !pSummary.trim()) {
      setPMsg('Title and summary are required.');
      return;
    }
    if (pThumb.trim() && !isValidSafeUrl(pThumb.trim())) {
      setPMsg('Thumbnail URL must start with https:// or /path.');
      return;
    }
    if (pDemoUrl.trim() && !isValidSafeUrl(pDemoUrl.trim())) {
      setPMsg('Live Demo URL must start with https:// or /path.');
      return;
    }
    setPBusy(true);
    setPMsg(null);
    const payload = {
      slug: editingProject?.slug || toSlug(pTitle),
      title: pTitle.trim(),
      category: pCategory,
      summary: pSummary.trim(),
      description: pDescription.trim() || pSummary.trim(),
      thumbnailUrl: pThumb.trim(),
      liveDemoUrl: pDemoUrl.trim(),
      features: pFeatures
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      technologies: splitCsvOrLines(pTech),
      problem: pProblem.trim(),
      solution: pSolution.trim(),
      results: pResults.trim(),
      isFeatured: pFeatured,
      isDemoConcept: pIsDemo,
      isPublished: pPublished,
    };
    const res = editingProject
      ? await updateProject(editingProject.id, payload)
      : await addProject(payload);
    setPBusy(false);
    if (res.error) setPMsg(res.error);
    else setProjectFormOpen(false);
  };

  const openNewTemplate = () => {
    setEditingTemplate(null);
    setTName('');
    setTGroup('Business');
    setTSub('');
    setTDesc('');
    setTImage('');
    setTPreviewUrl('');
    setTActive(true);
    setTMsg(null);
    setTemplateFormOpen(true);
  };

  const openEditTemplate = (tpl: WebsiteTemplate) => {
    setEditingTemplate(tpl);
    setTName(tpl.name);
    setTGroup(tpl.categoryGroup);
    setTSub(tpl.subCategory);
    setTDesc(tpl.shortDescription);
    setTImage(tpl.previewImageUrl);
    setTPreviewUrl(tpl.previewUrl);
    setTActive(tpl.isActive);
    setTMsg(null);
    setTemplateFormOpen(true);
  };

  const handleTemplateUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setTMsg(null);
    setTBusy(true);
    const res = await uploadMediaFile(file, 'templates');
    setTBusy(false);
    if (res.error) setTMsg(`Upload failed: ${res.error}`);
    else if (res.url) setTImage(res.url);
  };

  const handleSaveTemplate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!tName.trim() || !tSub.trim() || !tDesc.trim()) {
      setTMsg('Name, subcategory, and description are required.');
      return;
    }
    setTBusy(true);
    setTMsg(null);
    const slug = editingTemplate?.slug || toSlug(tName);
    const payload = {
      slug,
      name: tName.trim(),
      categoryGroup: tGroup,
      subCategory: tSub.trim(),
      shortDescription: tDesc.trim(),
      previewImageUrl: tImage.trim(),
      previewUrl: tPreviewUrl.trim() || `/templates/${slug}/preview`,
      themePalette: editingTemplate?.themePalette || {
        bg: '#050814',
        surface: '#0B1022',
        accent: '#8B5CF6',
        ink: '#F4F7FF',
      },
      features: editingTemplate?.features || ['Responsive layout', 'Modern UI'],
      layoutStyle: editingTemplate?.layoutStyle || 'corporate',
      isActive: tActive,
    };
    const res = editingTemplate
      ? await updateTemplate(editingTemplate.id, payload)
      : await addTemplate(payload);
    setTBusy(false);
    if (res.error) setTMsg(res.error);
    else setTemplateFormOpen(false);
  };

  const handleAddAdmin = async (e: React.FormEvent) => {
    e.preventDefault();
    setABusy(true);
    setAMsg(null);
    const res = await addAdminUser({ uid: aUid, email: aEmail, displayName: aDisplayName, role: aRole });
    setABusy(false);
    if (res.error) setAMsg({ type: 'err', text: res.error });
    else {
      setAMsg({ type: 'ok', text: `Authorized ${aEmail}.` });
      setAUid('');
      setAEmail('');
      setADisplayName('');
    }
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setSBusy(true);
    setSMsg(null);
    const res = await saveSiteSettings({
      brandName: sBrand,
      tagline: sTagline,
      contactEmail: sEmail,
      whatsappNumber: sWhatsapp,
      location: sLocation,
      siteUrl: sUrl,
      instagramUrl: sInstagram,
      linkedinUrl: sLinkedin,
      githubUrl: sGithub,
      xUrl: sX,
    });
    setSBusy(false);
    if (res.error) setSMsg({ type: 'err', text: res.error });
    else setSMsg({ type: 'ok', text: 'Studio settings updated.' });
  };

  // Auth loading
  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#050814] font-mono text-xs uppercase tracking-[0.2em] text-[#22D3EE]">
        Verifying Session...
      </div>
    );
  }

  // Protected Login Screen
  if (!canAccessPanel) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#050814] px-5 py-16 text-[#F4F7FF]">
        <PageSEO title="Private Studio Admin" description="Protected studio administration console." />
        <div className="w-full max-w-[440px] rounded-3xl border border-[#1E2A4A] bg-[#0B1022] p-8 sm:p-10 space-y-6 text-center shadow-[0_24px_80px_rgba(5,8,20,0.85)]">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#8B5CF6]/15 text-[#A78BFA]">
            <ShieldCheck className="h-6 w-6" aria-hidden="true" />
          </div>
          <div className="space-y-2">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#22D3EE]">
              NEXORA Private Console
            </p>
            <h1 className="font-display text-3xl font-semibold">Admin Access Only</h1>
            <p className="text-xs leading-relaxed text-[#9FB0CC]">
              Sign in with an authorized, verified Google account to manage portfolio projects,
              services, pricing, FAQs, homepage content, and incoming enquiries.
            </p>
          </div>
          {authError && (
            <div className="flex items-start gap-2.5 rounded-xl border border-red-500/40 bg-red-950/35 p-3.5 text-left text-xs text-red-200">
              <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
              <span>{authError}</span>
            </div>
          )}
          <button
            type="button"
            onClick={handleGoogleSignIn}
            disabled={authBusy}
            className="flex min-h-[48px] w-full items-center justify-center rounded-xl nx-accent-gradient px-6 text-sm font-medium text-white hover:brightness-110 disabled:opacity-60 transition-all cursor-pointer"
          >
            {authBusy ? 'Authenticating...' : 'Sign in with Google'}
          </button>
          <Link to="/" className="inline-block text-xs text-[#6F82A6] hover:text-[#22D3EE] transition-colors">
            ← Return to Public Site
          </Link>
        </div>
      </div>
    );
  }

  const NAV_ITEMS: Array<{ id: AdminTab; label: string; icon: React.FC<{ className?: string }> }> = [
    { id: 'dashboard', label: 'Overview', icon: LayoutDashboard },
    { id: 'enquiries', label: `Enquiries (${enquiries.length})`, icon: Inbox },
    { id: 'projects', label: `Projects (${projects.length})`, icon: FolderKanban },
    { id: 'templates', label: `Templates (${templates.length})`, icon: LayoutTemplate },
    { id: 'services', label: 'Services', icon: Wrench },
    { id: 'pricing', label: 'Pricing', icon: CreditCard },
    { id: 'testimonials', label: 'Testimonials', icon: MessageSquareQuote },
    { id: 'faqs', label: 'FAQs', icon: HelpCircle },
    { id: 'homepage', label: 'Homepage', icon: Home },
    { id: 'settings', label: 'Studio Info', icon: Settings },
    { id: 'admins', label: 'Admin Users', icon: Users },
    { id: 'firebase', label: 'Database Sync', icon: Database },
  ];

  const newLeadsCount = enquiries.filter((e) => e.status === 'New').length;

  return (
    <div className="min-h-screen bg-[#050814] text-[#F4F7FF] flex flex-col lg:flex-row">
      <PageSEO title="NEXORA Admin Console" description="Private studio content and lead management." />

      {/* Sidebar */}
      <aside className="lg:w-[250px] shrink-0 border-b lg:border-b-0 lg:border-r border-[#1E2A4A] bg-[#070B1A] flex flex-col">
        <div className="flex items-center justify-between px-5 py-5 border-b border-[#1E2A4A]">
          <Link to="/" className="font-display text-lg font-semibold tracking-[0.2em] text-[#F4F7FF]">
            {siteSettings.brandName}
          </Link>
          <span className="font-mono text-[10px] uppercase text-[#22D3EE]">CMS</span>
        </div>

        <nav className="flex lg:flex-col gap-1 overflow-x-auto p-3 flex-1">
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
            const active = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setActiveTab(id)}
                className={`flex items-center gap-2.5 rounded-lg px-3.5 py-2.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#111936] text-[#F4F7FF] border border-[#8B5CF6]/50'
                    : 'text-[#9FB0CC] hover:bg-[#0B1022] hover:text-[#F4F7FF] border border-transparent'
                }`}
              >
                <Icon className={`h-4 w-4 shrink-0 ${active ? 'text-[#22D3EE]' : 'text-[#6F82A6]'}`} />
                <span>{label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-[#1E2A4A] flex items-center justify-between gap-2 text-xs">
          <div className="min-w-0">
            <p className="truncate font-medium text-[#F4F7FF]">{user?.email}</p>
            <p className="font-mono text-[10px] text-[#22D3EE]">Verified Admin</p>
          </div>
          <button
            type="button"
            onClick={signOutAdmin}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#1E2A4A] text-[#9FB0CC] hover:border-red-500/60 hover:text-red-300 cursor-pointer"
            aria-label="Sign out"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </aside>

      {/* Main Workspace */}
      <main className="flex-1 overflow-y-auto p-5 sm:p-8 lg:p-10 max-w-[1200px]">
        {activeTab === 'dashboard' && (
          <div className="space-y-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h1 className="font-display text-3xl font-semibold text-[#F4F7FF]">Studio Overview</h1>
                <p className="text-xs text-[#9FB0CC] mt-1">
                  Real-time records synced with Firebase Firestore.
                </p>
              </div>
              <Link
                to="/"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#1E2A4A] bg-[#0B1022] px-4 py-2 text-xs text-[#F4F7FF] hover:border-[#22D3EE]"
              >
                <span>View Public Site</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
              {[
                { label: 'Total Enquiries', value: enquiries.length },
                { label: 'New Leads', value: newLeadsCount },
                { label: 'Projects', value: projects.length },
                { label: 'Templates', value: templates.length },
              ].map((stat) => (
                <div key={stat.label} className="rounded-2xl border border-[#1E2A4A] bg-[#0B1022] p-5 space-y-2">
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#6F82A6]">
                    {stat.label}
                  </p>
                  <p className="font-display text-3xl font-semibold tabular-nums text-[#F4F7FF]">
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>

            {(!hasFirestoreProjects || !hasFirestoreTemplates) && (
              <div className="rounded-2xl border border-[#8B5CF6]/45 bg-[#111936]/70 p-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="space-y-1">
                  <p className="text-sm font-medium text-[#F4F7FF]">
                    Sync default studio content to Firestore
                  </p>
                  <p className="text-xs text-[#9FB0CC]">
                    One click seeds starter projects, templates, 10 services, pricing packages, FAQs, and homepage copy so every item is editable directly.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleSeed}
                  disabled={seedBusy}
                  className="inline-flex min-h-[42px] shrink-0 items-center justify-center rounded-lg nx-accent-gradient px-5 text-xs font-medium text-white cursor-pointer disabled:opacity-60"
                >
                  {seedBusy ? 'Syncing...' : 'Sync Starter Data'}
                </button>
              </div>
            )}
            {seedMsg && (
              <div className={`rounded-lg border px-4 py-3 text-xs ${seedMsg.type === 'ok' ? 'border-[#22D3EE]/40 bg-[#22D3EE]/10 text-[#67E8F9]' : 'border-red-500/40 bg-red-950/35 text-red-200'}`}>
                {seedMsg.text}
              </div>
            )}
          </div>
        )}

        {activeTab === 'enquiries' && (
          <div className="space-y-6">
            <div>
              <h2 className="font-display text-2xl font-semibold text-[#F4F7FF]">Client Enquiries</h2>
              <p className="text-xs text-[#9FB0CC] mt-1">Search, filter, update status, or delete incoming project briefs.</p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6F82A6]" />
                <input
                  type="search"
                  value={enqSearch}
                  onChange={(e) => setEnqSearch(e.target.value)}
                  placeholder="Search name, email, business, project type..."
                  className={`${inputCls} pl-10`}
                />
              </div>
              <select
                value={enqStatusFilter}
                onChange={(e) => setEnqStatusFilter(e.target.value as 'All' | EnquiryStatus)}
                className={`${inputCls} sm:w-48`}
              >
                <option value="All">All Statuses</option>
                {ENQUIRY_STATUSES.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>

            {filteredEnquiries.length === 0 ? (
              <div className="rounded-2xl border border-[#1E2A4A] bg-[#0B1022] p-10 text-center text-sm text-[#9FB0CC]">
                No enquiries match the current filter.
              </div>
            ) : (
              <div className="space-y-3">
                {filteredEnquiries.map((enq) => (
                  <div key={enq.id} className="rounded-2xl border border-[#1E2A4A] bg-[#0B1022] p-5 space-y-3">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="space-y-1">
                        <h3 className="text-base font-semibold text-[#F4F7FF]">
                          {enq.fullName}
                          {enq.businessName ? <span className="text-[#6F82A6] font-normal"> — {enq.businessName}</span> : null}
                        </h3>
                        <p className="font-mono text-xs text-[#22D3EE]">
                          {enq.websiteType} · {enq.budget}
                          {enq.timeline ? ` · ${enq.timeline}` : ''}
                        </p>
                        <p className="text-xs text-[#9FB0CC]">
                          {enq.email}
                          {enq.whatsappNumber ? ` · WhatsApp: ${enq.whatsappNumber}` : ''}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <select
                          value={enq.status}
                          onChange={(e) => void updateEnquiryStatus(enq.id, e.target.value as EnquiryStatus)}
                          className="h-9 rounded-lg border border-[#1E2A4A] bg-[#050814] px-3 text-xs text-[#F4F7FF] focus:border-[#22D3EE] focus:outline-none"
                        >
                          {ENQUIRY_STATUSES.map((s) => (
                            <option key={s} value={s}>{s}</option>
                          ))}
                        </select>
                        <button
                          type="button"
                          onClick={() => void deleteEnquiry(enq.id)}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#1E2A4A] text-red-400 hover:border-red-500/60 cursor-pointer"
                          aria-label="Delete enquiry"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                    <p className="text-sm leading-relaxed text-[#C7D3EA]">{enq.projectDescription}</p>
                    <p className="font-mono text-[10px] text-[#6F82A6]">
                      Received {new Date(enq.createdAt).toLocaleString()}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'projects' && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="font-display text-2xl font-semibold text-[#F4F7FF]">Portfolio Projects</h2>
                <p className="text-xs text-[#9FB0CC] mt-1">Manage case studies, images, live demo URLs, and technologies.</p>
              </div>
              <button
                type="button"
                onClick={openNewProject}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg nx-accent-gradient px-4 text-xs font-medium text-white cursor-pointer"
              >
                <Plus className="h-4 w-4" />
                <span>Add Project</span>
              </button>
            </div>

            {projectFormOpen && (
              <form onSubmit={handleSaveProject} className="rounded-2xl border border-[#8B5CF6]/50 bg-[#0B1022] p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-lg font-semibold text-[#F4F7FF]">
                    {editingProject ? `Edit: ${editingProject.title}` : 'New Project'}
                  </h3>
                  <button type="button" onClick={() => setProjectFormOpen(false)} className="text-[#9FB0CC] hover:text-white cursor-pointer"><X className="h-4 w-4" /></button>
                </div>
                {pMsg && <p className="text-xs text-red-300">{pMsg}</p>}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <input className={inputCls} value={pTitle} onChange={(e) => setPTitle(e.target.value)} placeholder="Project title" required />
                  <select className={inputCls} value={pCategory} onChange={(e) => setPCategory(e.target.value as ProjectCategory)}>
                    {PROJECT_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <textarea className={textAreaCls} rows={2} value={pSummary} onChange={(e) => setPSummary(e.target.value)} placeholder="Short card summary" required />
                <textarea className={textAreaCls} rows={3} value={pDescription} onChange={(e) => setPDescription(e.target.value)} placeholder="Full overview" />
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <textarea className={textAreaCls} rows={2} value={pProblem} onChange={(e) => setPProblem(e.target.value)} placeholder="Problem being solved (optional)" />
                  <textarea className={textAreaCls} rows={2} value={pSolution} onChange={(e) => setPSolution(e.target.value)} placeholder="Solution (optional)" />
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <textarea className={textAreaCls} rows={3} value={pFeatures} onChange={(e) => setPFeatures(e.target.value)} placeholder="Features (1 per line)" />
                  <div className="space-y-3">
                    <input className={inputCls} value={pTech} onChange={(e) => setPTech(e.target.value)} placeholder="Technologies (comma-separated)" />
                    <input className={inputCls} value={pResults} onChange={(e) => setPResults(e.target.value)} placeholder="Verified results ONLY (optional)" />
                  </div>
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="flex gap-2">
                    <input className={inputCls} value={pThumb} onChange={(e) => setPThumb(e.target.value)} placeholder="Image URL (https:// or /path)" />
                    <label className="inline-flex h-[42px] shrink-0 items-center justify-center rounded-lg border border-[#1E2A4A] bg-[#050814] px-3 text-xs text-[#22D3EE] hover:border-[#22D3EE] cursor-pointer">
                      <Upload className="h-4 w-4" />
                      <input type="file" accept="image/*" className="hidden" onChange={handleProjectUpload} />
                    </label>
                  </div>
                  <input className={inputCls} value={pDemoUrl} onChange={(e) => setPDemoUrl(e.target.value)} placeholder="Live Demo URL (optional)" />
                </div>
                <div className="flex flex-wrap gap-5 text-xs text-[#C7D3EA]">
                  <label className="flex items-center gap-2"><input type="checkbox" checked={pPublished} onChange={(e) => setPPublished(e.target.checked)} />Published</label>
                  <label className="flex items-center gap-2"><input type="checkbox" checked={pFeatured} onChange={(e) => setPFeatured(e.target.checked)} />Featured on Home</label>
                  <label className="flex items-center gap-2"><input type="checkbox" checked={pIsDemo} onChange={(e) => setPIsDemo(e.target.checked)} />Label as DEMO PROJECT</label>
                </div>
                <button type="submit" disabled={pBusy} className="inline-flex min-h-[42px] items-center gap-2 rounded-lg nx-accent-gradient px-6 text-xs font-medium text-white cursor-pointer disabled:opacity-60">
                  <Check className="h-4 w-4" />
                  <span>{pBusy ? 'Saving...' : 'Save Project'}</span>
                </button>
              </form>
            )}

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {projects.map((p) => (
                <div key={p.id} className="flex items-start justify-between gap-4 rounded-xl border border-[#1E2A4A] bg-[#0B1022] p-4">
                  <div className="min-w-0 space-y-1">
                    <p className="font-mono text-[10px] uppercase text-[#22D3EE]">
                      {p.category} · {p.isPublished ? 'Published' : 'Draft'}
                    </p>
                    <h3 className="text-sm font-medium text-[#F4F7FF] truncate">{p.title}</h3>
                    <p className="text-xs text-[#9FB0CC] line-clamp-2">{p.summary}</p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button type="button" onClick={() => openEditProject(p)} className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#1E2A4A] text-[#9FB0CC] hover:border-[#8B5CF6] cursor-pointer"><Pencil className="h-3.5 w-3.5" /></button>
                    <button type="button" onClick={() => void deleteProject(p.id)} className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#1E2A4A] text-red-400 hover:border-red-500/60 cursor-pointer"><Trash2 className="h-3.5 w-3.5" /></button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'templates' && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="font-display text-2xl font-semibold text-[#F4F7FF]">Templates Library</h2>
                <p className="text-xs text-[#9FB0CC] mt-1">Manage interactive demo concepts.</p>
              </div>
              <button type="button" onClick={openNewTemplate} className="inline-flex min-h-[40px] items-center gap-2 rounded-lg nx-accent-gradient px-4 text-xs font-medium text-white cursor-pointer">
                <Plus className="h-4 w-4" /><span>Add Template</span>
              </button>
            </div>

            {templateFormOpen && (
              <form onSubmit={handleSaveTemplate} className="rounded-2xl border border-[#8B5CF6]/50 bg-[#0B1022] p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-lg font-semibold text-[#F4F7FF]">{editingTemplate ? `Edit ${editingTemplate.name}` : 'New Template'}</h3>
                  <button type="button" onClick={() => setTemplateFormOpen(false)} className="text-[#9FB0CC] hover:text-white cursor-pointer"><X className="h-4 w-4" /></button>
                </div>
                {tMsg && <p className="text-xs text-red-300">{tMsg}</p>}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <input className={inputCls} value={tName} onChange={(e) => setTName(e.target.value)} placeholder="Name" required />
                  <select className={inputCls} value={tGroup} onChange={(e) => setTGroup(e.target.value as TemplateCategoryGroup)}>
                    {TEMPLATE_GROUPS.map((g) => <option key={g} value={g}>{g}</option>)}
                  </select>
                  <input className={inputCls} value={tSub} onChange={(e) => setTSub(e.target.value)} placeholder="Subcategory" required />
                </div>
                <textarea className={textAreaCls} rows={2} value={tDesc} onChange={(e) => setTDesc(e.target.value)} placeholder="Short description" required />
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="flex gap-2">
                    <input className={inputCls} value={tImage} onChange={(e) => setTImage(e.target.value)} placeholder="Preview image URL" />
                    <label className="inline-flex h-[42px] shrink-0 items-center justify-center rounded-lg border border-[#1E2A4A] bg-[#050814] px-3 text-xs text-[#22D3EE] cursor-pointer">
                      <Upload className="h-4 w-4" />
                      <input type="file" accept="image/*" className="hidden" onChange={handleTemplateUpload} />
                    </label>
                  </div>
                  <input className={inputCls} value={tPreviewUrl} onChange={(e) => setTPreviewUrl(e.target.value)} placeholder="Preview route URL" />
                </div>
                <label className="flex items-center gap-2 text-xs text-[#C7D3EA]"><input type="checkbox" checked={tActive} onChange={(e) => setTActive(e.target.checked)} />Active on site</label>
                <button type="submit" disabled={tBusy} className="inline-flex min-h-[42px] items-center gap-2 rounded-lg nx-accent-gradient px-6 text-xs font-medium text-white cursor-pointer"><Check className="h-4 w-4" /><span>{tBusy ? 'Saving...' : 'Save Template'}</span></button>
              </form>
            )}

            <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
              {templates.map((t) => (
                <div key={t.id} className="flex items-start justify-between gap-3 rounded-xl border border-[#1E2A4A] bg-[#0B1022] p-4">
                  <div className="min-w-0 space-y-1">
                    <p className="font-mono text-[10px] uppercase text-[#22D3EE]">{t.categoryGroup} · {t.subCategory}</p>
                    <h3 className="text-sm font-medium text-[#F4F7FF] truncate">{t.name}</h3>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button type="button" onClick={() => openEditTemplate(t)} className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#1E2A4A] text-[#9FB0CC] hover:border-[#8B5CF6] cursor-pointer"><Pencil className="h-3.5 w-3.5" /></button>
                    <button type="button" onClick={() => void deleteTemplate(t.id)} className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#1E2A4A] text-red-400 hover:border-red-500/60 cursor-pointer"><Trash2 className="h-3.5 w-3.5" /></button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'services' && <ServicesAdminTab />}
        {activeTab === 'pricing' && <PricingAdminTab />}
        {activeTab === 'testimonials' && <TestimonialsAdminTab />}
        {activeTab === 'faqs' && <FaqsAdminTab />}
        {activeTab === 'homepage' && <HomepageAdminTab />}

        {activeTab === 'settings' && (
          <form onSubmit={handleSaveSettings} className="space-y-5 rounded-2xl border border-[#1E2A4A] bg-[#0B1022] p-6 sm:p-8">
            <div>
              <h2 className="font-display text-2xl font-semibold text-[#F4F7FF]">Studio Information</h2>
              <p className="text-xs text-[#9FB0CC] mt-1">Manage contact details, brand copy, and social profile URLs.</p>
            </div>
            {sMsg && <div className={`rounded-lg border px-4 py-3 text-xs ${sMsg.type === 'ok' ? 'border-[#22D3EE]/40 bg-[#22D3EE]/10 text-[#67E8F9]' : 'border-red-500/40 bg-red-950/35 text-red-200'}`}>{sMsg.text}</div>}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-1"><label className="text-[11px] font-mono text-[#9FB0CC]">Brand Name</label><input className={inputCls} value={sBrand} onChange={(e) => setSBrand(e.target.value)} required /></div>
              <div className="space-y-1"><label className="text-[11px] font-mono text-[#9FB0CC]">Tagline</label><input className={inputCls} value={sTagline} onChange={(e) => setSTagline(e.target.value)} /></div>
              <div className="space-y-1"><label className="text-[11px] font-mono text-[#9FB0CC]">Public Contact Email</label><input type="email" className={inputCls} value={sEmail} onChange={(e) => setSEmail(e.target.value)} required /></div>
              <div className="space-y-1"><label className="text-[11px] font-mono text-[#9FB0CC]">WhatsApp Number (digits only)</label><input className={inputCls} value={sWhatsapp} onChange={(e) => setSWhatsapp(e.target.value)} placeholder="9198XXXXXXXX" /></div>
              <div className="space-y-1"><label className="text-[11px] font-mono text-[#9FB0CC]">Location Label</label><input className={inputCls} value={sLocation} onChange={(e) => setSLocation(e.target.value)} /></div>
              <div className="space-y-1"><label className="text-[11px] font-mono text-[#9FB0CC]">Website URL (https://...)</label><input className={inputCls} value={sUrl} onChange={(e) => setSUrl(e.target.value)} /></div>
              <div className="space-y-1"><label className="text-[11px] font-mono text-[#9FB0CC]">Instagram URL</label><input className={inputCls} value={sInstagram} onChange={(e) => setSInstagram(e.target.value)} placeholder="https://instagram.com/..." /></div>
              <div className="space-y-1"><label className="text-[11px] font-mono text-[#9FB0CC]">LinkedIn URL</label><input className={inputCls} value={sLinkedin} onChange={(e) => setSLinkedin(e.target.value)} placeholder="https://linkedin.com/..." /></div>
              <div className="space-y-1"><label className="text-[11px] font-mono text-[#9FB0CC]">GitHub URL</label><input className={inputCls} value={sGithub} onChange={(e) => setSGithub(e.target.value)} placeholder="https://github.com/..." /></div>
              <div className="space-y-1"><label className="text-[11px] font-mono text-[#9FB0CC]">Website / X URL</label><input className={inputCls} value={sX} onChange={(e) => setSX(e.target.value)} placeholder="https://..." /></div>
            </div>
            <button type="submit" disabled={sBusy} className="inline-flex min-h-[44px] items-center gap-2 rounded-lg nx-accent-gradient px-7 text-sm font-medium text-white cursor-pointer disabled:opacity-60">
              <Check className="h-4 w-4" /><span>{sBusy ? 'Saving...' : 'Save Studio Settings'}</span>
            </button>
          </form>
        )}

        {activeTab === 'admins' && (
          <div className="space-y-6">
            <div>
              <h2 className="font-display text-2xl font-semibold text-[#F4F7FF]">Authorized Admins</h2>
              <p className="text-xs text-[#9FB0CC] mt-1">Owner email: {FIREBASE_META.bootstrappedOwnerEmail}</p>
            </div>
            <form onSubmit={handleAddAdmin} className="rounded-2xl border border-[#1E2A4A] bg-[#0B1022] p-6 space-y-4">
              {aMsg && <p className={`text-xs ${aMsg.type === 'ok' ? 'text-[#67E8F9]' : 'text-red-300'}`}>{aMsg.text}</p>}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <input className={inputCls} value={aUid} onChange={(e) => setAUid(e.target.value)} placeholder="Firebase Auth UID" required />
                <input type="email" className={inputCls} value={aEmail} onChange={(e) => setAEmail(e.target.value)} placeholder="Google email" required />
                <input className={inputCls} value={aDisplayName} onChange={(e) => setADisplayName(e.target.value)} placeholder="Display name" />
                <select className={inputCls} value={aRole} onChange={(e) => setARole(e.target.value as 'admin' | 'owner')}>
                  <option value="admin">Admin</option>
                  <option value="owner">Owner</option>
                </select>
              </div>
              <button type="submit" disabled={aBusy} className="inline-flex min-h-[42px] items-center gap-2 rounded-lg nx-accent-gradient px-6 text-xs font-medium text-white cursor-pointer">
                <Plus className="h-4 w-4" /><span>Authorize Admin</span>
              </button>
            </form>
            <div className="space-y-2.5">
              {adminUsers.map((a) => (
                <div key={a.uid} className="flex items-center justify-between gap-4 rounded-xl border border-[#1E2A4A] bg-[#0B1022] p-4">
                  <div>
                    <p className="text-sm font-medium text-[#F4F7FF]">{a.displayName || a.email}</p>
                    <p className="font-mono text-[11px] text-[#6F82A6]">{a.email} · {a.role}</p>
                  </div>
                  <button type="button" onClick={() => void deleteAdminUser(a.uid)} className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#1E2A4A] text-red-400 hover:border-red-500/60 cursor-pointer"><Trash2 className="h-3.5 w-3.5" /></button>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'firebase' && (
          <div className="space-y-6 rounded-2xl border border-[#1E2A4A] bg-[#0B1022] p-6 sm:p-8">
            <div className="space-y-1">
              <h2 className="font-display text-2xl font-semibold text-[#F4F7FF]">Database Sync</h2>
              <p className="text-xs text-[#9FB0CC]">
                Project ID: <span className="font-mono text-[#22D3EE]">{FIREBASE_META.projectId}</span>
              </p>
            </div>
            {seedMsg && <div className={`rounded-lg border px-4 py-3 text-xs ${seedMsg.type === 'ok' ? 'border-[#22D3EE]/40 bg-[#22D3EE]/10 text-[#67E8F9]' : 'border-red-500/40 bg-red-950/35 text-red-200'}`}>{seedMsg.text}</div>}
            <button type="button" onClick={handleSeed} disabled={seedBusy} className="inline-flex min-h-[44px] items-center gap-2 rounded-lg nx-accent-gradient px-6 text-sm font-medium text-white cursor-pointer disabled:opacity-60">
              <Database className="h-4 w-4" />
              <span>{seedBusy ? 'Syncing Content...' : 'Sync Default CMS Content to Firestore'}</span>
            </button>
          </div>
        )}
      </main>
    </div>
  );
};

import {
  ManagedService,
  PricingPackage,
  TestimonialItem,
  FaqItem,
  HomeContent,
} from '../types';

export const DEFAULT_HOME_CONTENT: HomeContent = {
  heroEyebrow: 'Digital Product & Engineering Studio',
  heroHeadline: 'Engineering Digital Experiences',
  heroHeadlineAccent: 'Beyond Expectations.',
  heroSubheadline:
    'We design and build high-performance websites, custom web applications, mobile platforms, and AI-enabled systems crafted for ambitious brands.',
  heroPrimaryCta: 'Explore Our Work',
  heroSecondaryCta: 'Start Your Project',
  capabilityHighlights: [
    'Web & SaaS Engineering',
    'Mobile Apps (iOS & Android)',
    'AI Automation & Chatbots',
    'Interactive 3D & UI/UX',
  ],
  introEyebrow: 'Studio Perspective',
  introTitle: 'Built with architectural discipline, modern engineering, and visual precision.',
  introDescription:
    'NEXORA approaches every digital product as an engineered system—balancing unmistakable visual craft, responsive mobile performance, clean maintainable code, and clear conversion journeys without bloated templates or filler.',
  finalCtaTitle: 'Ready to turn your next idea into a flagship digital product?',
  finalCtaDescription:
    'Share your goals, timeline, and scope. We respond with a clear technical direction and tailored project proposal.',
  finalCtaButton: 'Start Your Project',
};

export const MANAGED_SERVICES_DEFAULT: ManagedService[] = [
  {
    id: 'professional-website-development',
    index: '01',
    title: 'Professional Website Development',
    shortDescription:
      'High-craft corporate, agency, and brand websites engineered for speed, clarity, and lasting first impressions.',
    detailedDescription:
      'We architect bespoke business websites that articulate your positioning, organize your services cleanly, and turn mobile and desktop visitors into qualified enquiries—grounded in semantic HTML, accessible contrast, and rapid page loads.',
    features: [
      'Bespoke responsive layout tailored to your brand identity',
      'Clear navigation architecture and structured service pages',
      'Validated lead-capture and consultation enquiry flows',
      'Technical SEO foundations, Open Graph metadata, and sitemap',
    ],
    benefits: [
      'Stronger brand authority across mobile and desktop screens',
      'Frictionless pathways for prospects to contact your team',
      'Clean, maintainable codebase ready to evolve as you grow',
    ],
    process: ['Discovery & Architecture', 'Visual Direction & UI', 'Responsive Engineering', 'SEO & Launch QA'],
    visualKey: 'web',
    demoPath: '/templates/meridian-capital/preview',
    demoLabel: 'Explore Corporate Demo',
    sortOrder: 1,
    isActive: true,
  },
  {
    id: 'ecommerce-website-development',
    index: '02',
    title: 'E-commerce Website Development',
    shortDescription:
      'Conversion-focused online storefronts built for seamless product discovery, mobile checkout, and catalog management.',
    detailedDescription:
      'From boutique fashion labels to electronics and skincare catalogs, we design distraction-free online stores where product photography, clean variant selection, cart usability, and order clarity drive revenue without clutter.',
    features: [
      'Filterable product catalog with structured category taxonomy',
      'Rich product detail layouts with responsive image galleries',
      'Streamlined cart experience and WhatsApp/gateway-ready checkout',
      'Mobile-first interaction design tuned for thumb navigation',
    ],
    benefits: [
      'Effortless browsing experience that highlights product value',
      'Faster mobile shopping sessions with optimized assets',
      'Flexible structure prepared for payment and shipping integrations',
    ],
    process: ['Catalog Mapping', 'Storefront UX Design', 'Cart & Flow Build', 'Performance Verification'],
    visualKey: 'ecommerce',
    demoPath: '/templates/atelier-soren/preview',
    demoLabel: 'Explore E-commerce Demo',
    sortOrder: 2,
    isActive: true,
  },
  {
    id: 'custom-web-applications',
    index: '03',
    title: 'Custom Web Applications',
    shortDescription:
      'Tailored SaaS platforms, client portals, booking engines, and interactive browser software engineered around your workflow.',
    detailedDescription:
      'When static sites or off-the-shelf builders hit their ceiling, we build full-stack TypeScript web applications backed by secure authentication, real-time databases, role-based access control, and structured admin dashboards.',
    features: [
      'Role-based authentication and database security rules',
      'Interactive dashboards, workflows, and CRUD management views',
      'Modular React and TypeScript component architecture',
      'API integration layer with proper validation and error handling',
    ],
    benefits: [
      'Software tailored to your exact operational logic',
      'Isolated, security-hardened access for teams and customers',
      'Built to extend cleanly without rewriting from scratch',
    ],
    process: ['System Specification', 'Data & Security Schema', 'Full-Stack Build', 'Testing & Deployment'],
    visualKey: 'webapp',
    demoPath: '/request-quote?service=Custom+Web+Applications',
    demoLabel: 'Discuss Your Web App',
    sortOrder: 3,
    isActive: true,
  },
  {
    id: 'mobile-app-development',
    index: '04',
    title: 'Android and iOS App Development',
    shortDescription:
      'Responsive cross-platform mobile applications delivering crisp touch ergonomics, offline resilience, and cloud sync.',
    detailedDescription:
      'We design and engineer modern mobile experiences for Android and iOS that feel immediate and cohesive. From customer-facing booking apps to internal field tools, every screen is calibrated for real-world touch usage.',
    features: [
      'Cross-platform Android and iOS architecture planning',
      'Touch-friendly navigation, gestures, and responsive layouts',
      'Secure authentication, cloud data sync, and push-ready hooks',
      'App store preparation, metadata, and launch readiness checklist',
    ],
    benefits: [
      'Consistent brand experience across Android and Apple devices',
      'Direct presence on your customers’ home screens',
      'Efficient single-codebase iteration for faster product updates',
    ],
    process: ['Mobile Flow Mapping', 'Interactive Prototype', 'Cross-Platform Build', 'Device QA & Packaging'],
    visualKey: 'mobile',
    demoPath: '/request-quote?service=Android+and+iOS+App+Development',
    demoLabel: 'Plan Your Mobile App',
    sortOrder: 4,
    isActive: true,
  },
  {
    id: 'ai-integration-and-automation',
    index: '05',
    title: 'AI Integration and Automation',
    shortDescription:
      'Practical AI workflows that automate repetitive tasks, summarize information, and connect your operational tools.',
    detailedDescription:
      'We integrate modern language and automation APIs directly into your web platforms—handling document processing, smart lead routing, internal knowledge search, and workflow triggers through secure server-side endpoints.',
    features: [
      'Server-side API integration with zero exposed client credentials',
      'Automated enquiry triage, summarization, and workflow triggers',
      'Structured prompt engineering with validation and guardrails',
      'Seamless connection with existing dashboards and forms',
    ],
    benefits: [
      'Less manual sorting, copying, and repetitive back-office work',
      'Faster response turnaround for inbound enquiries and requests',
      'Production-safe architecture protecting your API keys and data',
    ],
    process: ['Workflow Audit', 'API & Guardrail Design', 'Backend Integration', 'Evaluation & Handover'],
    visualKey: 'ai',
    demoPath: '/request-quote?service=AI+Integration+and+Automation',
    demoLabel: 'Scope AI Automation',
    sortOrder: 5,
    isActive: true,
  },
  {
    id: 'ai-chatbots-customer-support',
    index: '06',
    title: 'AI Chatbots and Customer Support Systems',
    shortDescription:
      'Intelligent, brand-aligned support assistants that answer FAQs, qualify enquiries, and hand off cleanly to humans.',
    detailedDescription:
      'Give visitors immediate answers grounded in your actual documentation and service scope—paired with structured lead capture and clear escalation to email or WhatsApp when a real conversation is needed.',
    features: [
      'Knowledge-grounded FAQ and service guidance flows',
      'Human handoff triggers for complex or sales-ready questions',
      'Embedded chat UI styled seamlessly to match your website',
      'Rate limiting, input sanitization, and server-side key safety',
    ],
    benefits: [
      'Round-the-clock instant guidance for common visitor questions',
      'Higher-quality enquiries captured before reaching your inbox',
      'Consistent, accurate tone aligned with your brand standards',
    ],
    process: ['Knowledge Structuring', 'Conversation Design', 'Secure Integration', 'Live Tuning & Review'],
    visualKey: 'chatbot',
    demoPath: '/request-quote?service=AI+Chatbots+and+Customer+Support+Systems',
    demoLabel: 'Build Support Assistant',
    sortOrder: 6,
    isActive: true,
  },
  {
    id: 'business-management-software',
    index: '07',
    title: 'Business Management Software',
    shortDescription:
      'Centralized internal systems for managing leads, inventory, schedules, team roles, and operational records.',
    detailedDescription:
      'Replace fragmented spreadsheets with a unified, role-protected dashboard designed specifically around how your business tracks projects, customers, invoices, content, and day-to-day execution.',
    features: [
      'Searchable tables, filters, status pipelines, and detail views',
      'Granular admin and staff role-based access permissions',
      'Clean visual reporting layouts fed strictly by real records',
      'Audit-friendly data models backed by persistent cloud storage',
    ],
    benefits: [
      'Single source of truth for teams and decision makers',
      'Fewer manual tracking mistakes across growing operations',
      'Clear permissions separating public visitors from internal data',
    ],
    process: ['Operations Mapping', 'Role & Data Modeling', 'Dashboard Engineering', 'Onboarding & Rollout'],
    visualKey: 'dashboard',
    demoPath: '/request-quote?service=Business+Management+Software',
    demoLabel: 'Scope Internal System',
    sortOrder: 7,
    isActive: true,
  },
  {
    id: 'ui-ux-product-design',
    index: '08',
    title: 'UI/UX and Product Design',
    shortDescription:
      'Distinctive visual identities, design systems, and interactive interfaces balancing clarity with modern depth.',
    detailedDescription:
      'We craft intentional digital design systems—covering typography, color harmony, spacing rhythm, interactive states, and responsive breakpoints—so every screen feels cohesive, intuitive, and unmistakable.',
    features: [
      'Information architecture, wireframes, and user journey mapping',
      'Reusable component design systems and typographic hierarchy',
      'Desktop, tablet, and mobile responsive interface specifications',
      'Interactive micro-animations and accessibility contrast reviews',
    ],
    benefits: [
      'Cohesive visual quality that elevates perceived product value',
      'Reduced confusion and drop-off across key user journeys',
      'Developer-ready tokens that keep future screens consistent',
    ],
    process: ['Research & Positioning', 'Wireframes & Flow', 'Visual System & Motion', 'Handoff Specifications'],
    visualKey: 'design',
    demoPath: '/templates',
    demoLabel: 'View Design Concepts',
    sortOrder: 8,
    isActive: true,
  },
  {
    id: 'website-maintenance-optimization',
    index: '09',
    title: 'Website Maintenance and Optimization',
    shortDescription:
      'Ongoing performance tuning, security hardening, dependency updates, and structural refinements to keep sites fast.',
    detailedDescription:
      'Launching is the starting line. We optimize bundle sizes, compress media, resolve mobile layout bugs, update security headers, and keep your digital platform resilient as browsers and dependencies evolve.',
    features: [
      'Bundle splitting, lazy loading, and Core Web Vitals tuning',
      'Image optimization and mobile responsiveness audits',
      'Security header checks, rule audits, and dependency updates',
      'Ongoing content, section, and visual polish enhancements',
    ],
    benefits: [
      'Faster page loads on real cellular networks and mid-range phones',
      'Lower risk of broken dependencies or outdated security rules',
      'Consistent polish without needing to rebuild every year',
    ],
    process: ['Technical Audit', 'Priority Optimization', 'Regression Testing', 'Continuous Care Plan'],
    visualKey: 'optimization',
    demoPath: '/request-quote?service=Website+Maintenance+and+Optimization',
    demoLabel: 'Request Site Audit',
    sortOrder: 9,
    isActive: true,
  },
  {
    id: 'custom-software-solutions',
    index: '10',
    title: 'Custom Software Solutions',
    shortDescription:
      'Bespoke end-to-end engineering for unique digital concepts, interactive 3D showcases, and specialized workflows.',
    detailedDescription:
      'Have a concept that does not fit standard categories? We partner from technical discovery through architecture and production launch to turn ambitious, custom requirements into dependable software.',
    features: [
      'Feasibility review, system architecture, and phased roadmaps',
      'Interactive 3D web experiences optimized for mobile performance',
      'Custom third-party API connectors and data sync pipelines',
      'End-to-end TypeScript quality with clean documentation',
    ],
    benefits: [
      'Tailored engineering aligned directly with your business model',
      'Honest scoping focused on stability, speed, and real value',
      'Flexible phased delivery from working MVP to full platform',
    ],
    process: ['Technical Discovery', 'Architecture Blueprint', 'Iterative Delivery', 'Production Hardening'],
    visualKey: 'custom',
    demoPath: '/request-quote?service=Custom+Software+Solutions',
    demoLabel: 'Start Technical Discussion',
    sortOrder: 10,
    isActive: true,
  },
];

export const DEFAULT_PRICING_PACKAGES: PricingPackage[] = [
  {
    id: 'pkg-starter',
    name: 'Starter',
    badge: 'Foundation',
    priceLabel: 'Custom Quote — Configure in Admin',
    timelineLabel: 'Timeline placeholder (e.g., 1–2 weeks)',
    scopeSummary:
      'Ideal for new businesses, portfolios, and focused single-page or multi-section brand launches.',
    features: [
      'Responsive custom layout (mobile, tablet, desktop)',
      'Core brand sections and contact/enquiry form',
      'Essential SEO metadata and Open Graph setup',
      'Clean deployment setup and handover guide',
    ],
    ctaLabel: 'Enquire About Starter',
    highlighted: false,
    sortOrder: 1,
    isActive: true,
  },
  {
    id: 'pkg-professional',
    name: 'Professional',
    badge: 'Most Versatile',
    priceLabel: 'Custom Quote — Configure in Admin',
    timelineLabel: 'Timeline placeholder (e.g., 2–4 weeks)',
    scopeSummary:
      'Designed for growing businesses needing multi-page architecture, CMS editing, and elevated motion.',
    features: [
      'Multi-page studio-grade visual design system',
      'Portfolio, services, and enquiry database storage',
      'Performance optimization and responsive motion design',
      'Secure admin dashboard integration for content edits',
    ],
    ctaLabel: 'Enquire About Professional',
    highlighted: true,
    sortOrder: 2,
    isActive: true,
  },
  {
    id: 'pkg-premium',
    name: 'Premium',
    badge: 'Full Experience',
    priceLabel: 'Custom Quote — Configure in Admin',
    timelineLabel: 'Timeline placeholder (e.g., 4–6 weeks)',
    scopeSummary:
      'Built for flagship launches combining bespoke 3D visuals, e-commerce flows, or rich interactive demos.',
    features: [
      'Custom 3D hero visuals with graceful mobile fallbacks',
      'E-commerce storefront or interactive showcase system',
      'Full CMS admin controls for pages, packages, and leads',
      'Advanced SEO, structured data, and hardening audit',
    ],
    ctaLabel: 'Enquire About Premium',
    highlighted: false,
    sortOrder: 3,
    isActive: true,
  },
  {
    id: 'pkg-enterprise',
    name: 'Enterprise / Custom',
    badge: 'Tailored Build',
    priceLabel: 'Custom Quote — Configure in Admin',
    timelineLabel: 'Timeline defined during discovery',
    scopeSummary:
      'End-to-end engineering for SaaS products, mobile applications, AI automation, and internal systems.',
    features: [
      'Custom web app, mobile app, or business software build',
      'AI workflow automation or custom support assistant',
      'Role-based access control and custom API architecture',
      'Dedicated technical roadmap and phased delivery',
    ],
    ctaLabel: 'Request Custom Scope',
    highlighted: false,
    sortOrder: 4,
    isActive: true,
  },
];

export const DEFAULT_TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'testi-placeholder-1',
    quote:
      'Editable testimonial placeholder. Replace this entry from the Admin Dashboard with verified client feedback once a live engagement is completed.',
    authorName: 'Client Name Placeholder',
    authorRole: 'Role / Company — Editable in Admin',
    isPlaceholder: true,
    sortOrder: 1,
    isActive: true,
  },
  {
    id: 'testi-placeholder-2',
    quote:
      'Editable testimonial placeholder. No fabricated reviews or invented client quotes are published on this site.',
    authorName: 'Partner Name Placeholder',
    authorRole: 'Organization — Editable in Admin',
    isPlaceholder: true,
    sortOrder: 2,
    isActive: true,
  },
  {
    id: 'testi-placeholder-3',
    quote:
      'Editable testimonial placeholder. Add verified feedback, or hide placeholder cards anytime inside the Studio Admin panel.',
    authorName: 'Founder Name Placeholder',
    authorRole: 'Business Sector — Editable in Admin',
    isPlaceholder: true,
    sortOrder: 3,
    isActive: true,
  },
];

export const DEFAULT_FAQS: FaqItem[] = [
  {
    id: 'faq-pricing',
    question: 'How is project pricing determined?',
    answer:
      'Every project is scoped around real deliverables—page count, custom functionality, database needs, e-commerce logic, or AI integrations. Because no two builds share the same complexity, we provide transparent custom quotes after reviewing your brief rather than fixed generic figures.',
    sortOrder: 1,
    isActive: true,
  },
  {
    id: 'faq-demos',
    question: 'Are the showcased portfolio items real client work or demo concepts?',
    answer:
      'All sample concepts currently displayed in our portfolio and template gallery are clearly marked as DEMO PROJECTS. They exist to demonstrate layout quality, responsiveness, and technical capabilities—never misrepresented as commissioned client work.',
    sortOrder: 2,
    isActive: true,
  },
  {
    id: 'faq-mobile',
    question: 'Will my website perform smoothly on Android and iPhone devices?',
    answer:
      'Yes. We design mobile-first and keep 3D graphics lightweight, cap rendering resolution, pause off-screen animations, and provide crisp fallbacks for lower-power hardware so pages remain responsive without draining battery or causing lag.',
    sortOrder: 3,
    isActive: true,
  },
  {
    id: 'faq-admin',
    question: 'Can I update portfolio projects, pricing, and text myself after launch?',
    answer:
      'Yes. Projects built with our CMS layer include a private, role-protected Admin Dashboard where authorized administrators can edit portfolio entries, pricing packages, services, FAQs, testimonials, homepage messaging, and incoming enquiries.',
    sortOrder: 4,
    isActive: true,
  },
  {
    id: 'faq-ai',
    question: 'Do you support custom AI workflows and backend security?',
    answer:
      'Yes. API keys and sensitive secrets stay strictly on server-side endpoints or environment variables—never exposed in client bundles. Public enquiry forms include validation, honeypot spam protection, and isolated database access rules.',
    sortOrder: 5,
    isActive: true,
  },
  {
    id: 'faq-start',
    question: 'How do we get started on a project?',
    answer:
      'Submit your brief through the Start a Project form with your desired service, expected timeline, and description. Your enquiry is stored securely, and you will receive a clear confirmation and next-step response.',
    sortOrder: 6,
    isActive: true,
  },
];

export const TECH_STACK_GROUPS = [
  {
    group: 'Frontend & Motion',
    items: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'Framer Motion', 'Vite'],
  },
  {
    group: '3D & Visual Engineering',
    items: ['Three.js', 'WebGL', 'Canvas API', 'CSS 3D Transforms', 'Responsive SVG', 'Performance Profiling'],
  },
  {
    group: 'Backend & Data',
    items: ['Node.js', 'Express', 'Firebase Firestore', 'Firebase Auth', 'Cloud Storage', 'REST APIs'],
  },
  {
    group: 'Mobile & AI Systems',
    items: ['React Native', 'Progressive Web Apps', 'Gemini API Integration', 'Automation Workflows', 'Security Rules', 'Edge Deployment'],
  },
];

export const DEVELOPMENT_PROCESS = [
  {
    step: '01',
    title: 'Discovery & Strategy',
    description:
      'We clarify your business objective, audience, core features, and technical constraints before designing a single screen.',
  },
  {
    step: '02',
    title: 'Architecture & Design System',
    description:
      'We shape the information hierarchy, typography, responsive layouts, and interactive 3D/motion direction into a cohesive blueprint.',
  },
  {
    step: '03',
    title: 'Engineering & Security',
    description:
      'Clean TypeScript components, mobile-optimized rendering, validated forms, role-based access rules, and persistent cloud storage.',
  },
  {
    step: '04',
    title: 'QA, Launch & Care',
    description:
      'Cross-device testing across phones and desktops, SEO metadata, performance checks, and smooth deployment with ongoing support options.',
  },
];

export const WHY_CHOOSE_STUDIO = [
  {
    index: '01',
    title: 'Performance-First 3D Craft',
    description:
      'Interactive depth and modern aesthetics engineered to stay fluid on Android phones, iPhones, and desktop monitors alike.',
  },
  {
    index: '02',
    title: 'Honest, Transparent Positioning',
    description:
      'No invented awards, fake metrics, or inflated claims. Demo concepts are clearly labeled, and pricing is scoped honestly.',
  },
  {
    index: '03',
    title: 'Security Built In From Day One',
    description:
      'Verified admin authentication, strict database rules, sanitized URLs, spam protection, and zero exposed client secrets.',
  },
  {
    index: '04',
    title: 'Full Ownership & Editability',
    description:
      'Manage your projects, pricing packages, services, FAQs, and client enquiries through a dedicated private CMS dashboard.',
  },
];

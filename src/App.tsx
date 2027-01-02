import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { StoreProvider } from './context/StoreContext';
import { Layout } from './components/Layout';
import { PageTransition } from './components/PageTransition';
import { HomePage } from './pages/HomePage';

const ServicesPage = lazy(() =>
  import('./pages/ServicesPage').then((m) => ({ default: m.ServicesPage }))
);
const WorkPage = lazy(() =>
  import('./pages/WorkPage').then((m) => ({ default: m.WorkPage }))
);
const ProjectDetailPage = lazy(() =>
  import('./pages/ProjectDetailPage').then((m) => ({ default: m.ProjectDetailPage }))
);
const TemplatesPage = lazy(() =>
  import('./pages/TemplatesPage').then((m) => ({ default: m.TemplatesPage }))
);
const TemplatePreviewPage = lazy(() =>
  import('./pages/TemplatePreviewPage').then((m) => ({ default: m.TemplatePreviewPage }))
);
const PricingPage = lazy(() =>
  import('./pages/PricingPage').then((m) => ({ default: m.PricingPage }))
);
const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const RequestQuotePage = lazy(() =>
  import('./pages/RequestQuotePage').then((m) => ({ default: m.RequestQuotePage }))
);
const PrivacyPage = lazy(() =>
  import('./pages/PrivacyPage').then((m) => ({ default: m.PrivacyPage }))
);
const TermsPage = lazy(() =>
  import('./pages/TermsPage').then((m) => ({ default: m.TermsPage }))
);
const AdminPage = lazy(() =>
  import('./pages/AdminPage').then((m) => ({ default: m.AdminPage }))
);
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
);

function PageLoader() {
  return (
    <div
      className="min-h-[60vh] flex items-center justify-center bg-[#050814] font-mono text-xs tracking-[0.22em] uppercase text-[#22D3EE]"
      role="status"
      aria-live="polite"
    >
      Loading...
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <StoreProvider>
        <BrowserRouter>
          <Suspense fallback={<PageLoader />}>
            <Routes>
              {/* Standalone interactive demo preview route */}
              <Route path="/templates/:slug/preview" element={<TemplatePreviewPage />} />

              {/* Zero-scroll full-screen 3D Spatial Portal Home */}
              <Route
                path="/"
                element={
                  <PageTransition>
                    <HomePage />
                  </PageTransition>
                }
              />
              <Route
                path="/services"
                element={
                  <Layout>
                    <PageTransition>
                      <ServicesPage />
                    </PageTransition>
                  </Layout>
                }
              />
              <Route
                path="/work"
                element={
                  <Layout>
                    <PageTransition>
                      <WorkPage />
                    </PageTransition>
                  </Layout>
                }
              />
              <Route
                path="/work/:slug"
                element={
                  <Layout>
                    <PageTransition>
                      <ProjectDetailPage />
                    </PageTransition>
                  </Layout>
                }
              />
              <Route
                path="/templates"
                element={
                  <Layout>
                    <PageTransition>
                      <TemplatesPage />
                    </PageTransition>
                  </Layout>
                }
              />
              <Route
                path="/pricing"
                element={
                  <Layout>
                    <PageTransition>
                      <PricingPage />
                    </PageTransition>
                  </Layout>
                }
              />
              <Route
                path="/about"
                element={
                  <Layout>
                    <PageTransition>
                      <AboutPage />
                    </PageTransition>
                  </Layout>
                }
              />
              <Route
                path="/contact"
                element={
                  <Layout>
                    <PageTransition>
                      <ContactPage />
                    </PageTransition>
                  </Layout>
                }
              />
              <Route
                path="/request-quote"
                element={
                  <Layout>
                    <PageTransition>
                      <RequestQuotePage />
                    </PageTransition>
                  </Layout>
                }
              />
              <Route
                path="/privacy"
                element={
                  <Layout>
                    <PageTransition>
                      <PrivacyPage />
                    </PageTransition>
                  </Layout>
                }
              />
              <Route
                path="/terms"
                element={
                  <Layout>
                    <PageTransition>
                      <TermsPage />
                    </PageTransition>
                  </Layout>
                }
              />
              {/* Private Admin Vault Route — /admin intentionally returns 404 */}
              <Route path="/nx-vault-74k" element={<AdminPage />} />
              <Route
                path="*"
                element={
                  <Layout>
                    <PageTransition>
                      <NotFoundPage />
                    </PageTransition>
                  </Layout>
                }
              />
            </Routes>
          </Suspense>
        </BrowserRouter>
      </StoreProvider>
    </MotionConfig>
  );
}

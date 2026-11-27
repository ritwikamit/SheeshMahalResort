import React, { useState, useEffect, lazy, Suspense } from 'react';
import { Navigation, PageRoute } from './components/Navigation.tsx';
import { Hero } from './components/Hero.tsx';
import { ServicesGrid } from './components/ServicesGrid.tsx';
import { PortfolioGrid } from './components/PortfolioGrid.tsx';
import { PhilosophySection } from './components/PhilosophySection.tsx';
import { ReelShowcase } from './components/ReelShowcase.tsx';
import { InstagramReelsSection } from './components/InstagramReelsSection.tsx';
import { MapSection } from './components/MapSection.tsx';
import { FAQSection } from './components/FAQSection.tsx';

import { Footer } from './components/Footer.tsx';
import { ScrollToTopProgress } from './components/ScrollToTopProgress.tsx';
import { MobileQuickBar } from './components/MobileQuickBar.tsx';
import { LoadingScreen } from './components/LoadingScreen.tsx';
import { CookieConsentBanner } from './components/CookieConsentBanner.tsx';

// Dedicated Pages
import { VenuesPage } from './pages/VenuesPage.tsx';
import { CateringPage } from './pages/CateringPage.tsx';
import { RitualsPage } from './pages/RitualsPage.tsx';
import { GalleryPage } from './pages/GalleryPage.tsx';
import { PackagesPage } from './pages/PackagesPage.tsx';
import { FaqsPage } from './pages/FaqsPage.tsx';
import { TermsPage } from './pages/TermsPage.tsx';
import { CookiesPage } from './pages/CookiesPage.tsx';
import { FeedbackPage } from './pages/FeedbackPage.tsx';

import { VenueSpace, ResortService } from './data/resortData.ts';
import { SEO_ROUTES, VALID_PAGE_ROUTES, buildRouteStructuredData } from './data/seoRoutes.ts';

// Deferred interactive overlays to reduce initial mobile JS payload
const CaseStudyModal = lazy(() =>
  import('./components/CaseStudyModal.tsx').then((m) => ({ default: m.CaseStudyModal }))
);
const ConciergeInquiryModal = lazy(() =>
  import('./components/ConciergeInquiryModal.tsx').then((m) => ({ default: m.ConciergeInquiryModal }))
);
const ServiceDetailModal = lazy(() =>
  import('./components/ServiceDetailModal.tsx').then((m) => ({ default: m.ServiceDetailModal }))
);
const WeddingChatbot = lazy(() =>
  import('./components/WeddingChatbot.tsx').then((m) => ({ default: m.WeddingChatbot }))
);

const getInitialPage = (): PageRoute => {
  if (typeof window === 'undefined') return 'home';
  const path = window.location.pathname.replace(/^\/|\/$/g, '').toLowerCase();
  if (VALID_PAGE_ROUTES.includes(path as PageRoute)) {
    return path as PageRoute;
  }
  const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  if (VALID_PAGE_ROUTES.includes(hash as PageRoute)) {
    return hash as PageRoute;
  }
  return 'home';
};

interface AppProps {
  initialPage?: PageRoute;
}

export default function App({ initialPage }: AppProps = {}) {
  const isServer = typeof window === 'undefined';
  const [isMounted, setIsMounted] = useState(false);
  const [isLoading, setIsLoading] = useState(!isServer);
  const [isFadingOut, setIsFadingOut] = useState(false);
  const [currentPage, setCurrentPage] = useState<PageRoute>(() => initialPage || getInitialPage());
  const [selectedCase, setSelectedCase] = useState<VenueSpace | null>(null);
  const [isCaseModalOpen, setIsCaseModalOpen] = useState(false);
  const [isInquiryModalOpen, setIsInquiryModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<ResortService | null>(null);
  const [isServiceModalOpen, setIsServiceModalOpen] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Dynamic SEO, Canonical, OpenGraph & JSON-LD updates per route
  useEffect(() => {
    const seo = SEO_ROUTES[currentPage] || SEO_ROUTES.home;
    document.title = seo.title;

    const setMeta = (selector: string, attr: 'content' | 'href', value: string) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute(attr, value);
    };

    setMeta('meta[name="description"]', 'content', seo.description);
    setMeta('meta[name="robots"]', 'content', seo.robots);
    setMeta('link[rel="canonical"]', 'href', seo.canonical);
    setMeta('meta[property="og:url"]', 'content', seo.canonical);
    setMeta('meta[property="og:title"]', 'content', seo.title);
    setMeta('meta[property="og:description"]', 'content', seo.description);
    setMeta('meta[name="twitter:title"]', 'content', seo.title);
    setMeta('meta[name="twitter:description"]', 'content', seo.description);

    const ldEl = document.getElementById('route-structured-data');
    if (ldEl) {
      ldEl.textContent = buildRouteStructuredData(currentPage);
    }
  }, [currentPage]);

  // Sync browser back/forward history navigation for SXO & deep URLs
  useEffect(() => {
    const handlePopState = () => {
      setCurrentPage(getInitialPage());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Brief brand loading overlay while keeping hero paintable for fast LCP
  useEffect(() => {
    let dismissed = false;
    const triggerFadeOut = () => {
      if (dismissed) return;
      dismissed = true;
      setIsFadingOut(true);
      setTimeout(() => {
        setIsLoading(false);
      }, 450);
    };

    const timer = setTimeout(triggerFadeOut, 350);
    return () => clearTimeout(timer);
  }, []);

  const handleOpenCase = (spaceItem: VenueSpace) => {
    setSelectedCase(spaceItem);
    setIsCaseModalOpen(true);
  };

  const handleBookFromCase = (spaceItem: VenueSpace) => {
    setSelectedCase(spaceItem);
    setIsCaseModalOpen(false);
    setIsInquiryModalOpen(true);
  };

  const handleSelectService = (service: ResortService) => {
    setSelectedService(service);
    setIsServiceModalOpen(true);
  };

  const handleNavigatePage = (page: PageRoute) => {
    setCurrentPage(page);
    const targetPath = page === 'home' ? '/' : `/${page}`;
    if (window.location.pathname !== targetPath) {
      window.history.pushState({ page }, '', targetPath);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateSection = (sectionId: string) => {
    if (currentPage !== 'home') {
      setCurrentPage('home');
      window.history.pushState({ page: 'home' }, '', '/');
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF6EE] text-[#1D261E] font-['League_Spartan',sans-serif] selection:bg-[#E88A1A] selection:text-[#1D261E]">
      {/* Minimal Loading Screen: Displays briefly on client, absent in SSR HTML */}
      {isLoading && <LoadingScreen isFadingOut={isFadingOut} />}

      <div>
        <Navigation
          currentPage={currentPage}
          onNavigatePage={handleNavigatePage}
          onOpenInquiry={() => setIsInquiryModalOpen(true)}
          onNavigateSection={handleNavigateSection}
        />

        <main>
          {currentPage === 'home' && (
            <div id="landing-page-flow" className="relative w-full overflow-hidden">
              <Hero
                onExploreClick={() => handleNavigateSection('spaces')}
                onOpenInquiry={() => setIsInquiryModalOpen(true)}
              />

              <ReelShowcase onOpenInquiry={() => setIsInquiryModalOpen(true)} />

              <InstagramReelsSection />

              <ServicesGrid
                onSelectService={handleSelectService}
                onOpenInquiry={() => setIsInquiryModalOpen(true)}
                onNavigatePage={handleNavigatePage}
              />

              <PortfolioGrid
                onSelectCase={handleOpenCase}
                onOpenInquiry={() => setIsInquiryModalOpen(true)}
                onOpenGallery={() => handleNavigatePage('gallery')}
                onNavigatePage={handleNavigatePage}
              />

              <PhilosophySection
                onOpenInquiry={() => setIsInquiryModalOpen(true)}
                onNavigatePage={handleNavigatePage}
              />

              <MapSection onOpenInquiry={() => setIsInquiryModalOpen(true)} />

              <FAQSection
                onOpenInquiry={() => setIsInquiryModalOpen(true)}
                onNavigatePage={handleNavigatePage}
              />
            </div>
          )}

          {currentPage === 'venues' && (
            <VenuesPage
              onSelectSpace={handleOpenCase}
              onOpenInquiry={() => setIsInquiryModalOpen(true)}
              onNavigatePage={handleNavigatePage}
            />
          )}

          {currentPage === 'catering' && (
            <CateringPage
              onOpenInquiry={() => setIsInquiryModalOpen(true)}
              onNavigatePage={handleNavigatePage}
            />
          )}

          {currentPage === 'rituals' && (
            <RitualsPage
              onOpenInquiry={() => setIsInquiryModalOpen(true)}
              onNavigatePage={handleNavigatePage}
            />
          )}

          {currentPage === 'gallery' && (
            <GalleryPage
              onOpenInquiry={() => setIsInquiryModalOpen(true)}
              onNavigatePage={handleNavigatePage}
            />
          )}

          {currentPage === 'packages' && (
            <PackagesPage
              onOpenInquiry={() => setIsInquiryModalOpen(true)}
              onNavigatePage={handleNavigatePage}
            />
          )}

          {currentPage === 'faqs' && (
            <FaqsPage
              onOpenInquiry={() => setIsInquiryModalOpen(true)}
              onNavigatePage={handleNavigatePage}
            />
          )}

          {currentPage === 'terms' && (
            <TermsPage onBack={() => handleNavigatePage('home')} />
          )}

          {currentPage === 'cookies' && (
            <CookiesPage onBack={() => handleNavigatePage('home')} />
          )}

          {currentPage === 'feedback' && <FeedbackPage />}
        </main>

        <Footer
          onOpenInquiry={() => setIsInquiryModalOpen(true)}
          onNavigateSection={handleNavigateSection}
          onNavigatePage={handleNavigatePage}
          onOpenTerms={() => handleNavigatePage('terms')}
          onOpenCookies={() => handleNavigatePage('cookies')}
        />

        <aside
          aria-label="Floating Actions"
          className="fixed bottom-[74px] md:bottom-6 right-3 sm:right-6 z-[60] flex flex-col-reverse items-center gap-2.5 sm:gap-3"
        >
          {isMounted && (
            <Suspense fallback={null}>
              <WeddingChatbot onOpenInquiry={() => setIsInquiryModalOpen(true)} />
            </Suspense>
          )}
          <ScrollToTopProgress isStandalone={false} />
        </aside>

        <MobileQuickBar
          currentPage={currentPage}
          onNavigatePage={handleNavigatePage}
          onOpenInquiry={() => setIsInquiryModalOpen(true)}
        />

        <CookieConsentBanner
          isLoading={isLoading}
          onOpenCookiesPolicy={() => handleNavigatePage('cookies')}
        />

        {isMounted && (
          <Suspense fallback={null}>
            {isCaseModalOpen && (
              <CaseStudyModal
                caseItem={selectedCase}
                isOpen={isCaseModalOpen}
                onClose={() => setIsCaseModalOpen(false)}
                onBookCase={handleBookFromCase}
              />
            )}
            {isInquiryModalOpen && (
              <ConciergeInquiryModal
                isOpen={isInquiryModalOpen}
                onClose={() => setIsInquiryModalOpen(false)}
                selectedCase={selectedCase}
              />
            )}
            {isServiceModalOpen && (
              <ServiceDetailModal
                service={selectedService}
                isOpen={isServiceModalOpen}
                onClose={() => setIsServiceModalOpen(false)}
                onInquire={() => setIsInquiryModalOpen(true)}
              />
            )}
          </Suspense>
        )}
      </div>
    </div>
  );
}

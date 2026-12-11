import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import type { Locale } from './types/content';
import { GlobalParticles3D } from './components/canvas/GlobalParticles3D';
import { Navbar } from './components/ui/Navbar';
import { WelcomeSplash } from './components/ui/WelcomeSplash';
import { WhatsAppGateModal } from './components/ui/WhatsAppGateModal';
import { PageLoader } from './components/ui/PageLoader';
import { HeroSection } from './components/sections/HeroSection';
import { AboutSection } from './components/sections/AboutSection';
import { ServicesSection } from './components/sections/ServicesSection';
/* import { CaseStudiesSection } from './components/sections/CaseStudiesSection'; */
import { WhyUsSection } from './components/sections/WhyUsSection';
import { PartnersSection } from './components/sections/PartnersSection';
import { ContactSection } from './components/sections/ContactSection';
import { Footer } from './components/sections/Footer';

/* const CaseDetailPage = lazy(() => import('./pages/CaseDetailPage')); */
const AboutPage = lazy(() => import('./pages/AboutPage'));

type RouteState =
  | { view: 'home' }
  | { view: 'about' }
  | { view: 'case'; slug: string };

function parseHashRoute(): RouteState {
  const hash = window.location.hash.replace(/^#/, '');
  if (hash === '/about') {
    return { view: 'about' };
  }
  /* Projects / Cases route temporarily commented out
  if (hash.startsWith('/cases/')) {
    const slug = decodeURIComponent(hash.slice('/cases/'.length));
    if (slug) return { view: 'case', slug };
  }
  */
  return { view: 'home' };
}

const SLIDE_TRANSITION = {
  duration: 0.52,
  ease: [0.22, 1, 0.36, 1] as const,
};

export function App() {
  const [locale, setLocale] = useState<Locale>('en');
  const [showSplash, setShowSplash] = useState(true);
  const [waGateUnlocked, setWaGateUnlocked] = useState(false);
  const [pageLoadingLabel, setPageLoadingLabel] = useState<string | null>(null);
  const [route, setRoute] = useState<RouteState>(() => parseHashRoute());
  const [slideMode, setSlideMode] = useState<'none' | 'about-forward' | 'about-back'>('none');
  const loaderTimerRef = useRef<number | null>(null);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr';
  }, [locale]);

  useEffect(() => {
    const locked = showSplash || !waGateUnlocked;
    document.body.style.overflow = locked ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [showSplash, waGateUnlocked]);

  useEffect(() => {
    const onHashChange = () => {
      setRoute((prev) => {
        const next = parseHashRoute();
        if (prev.view === 'home' && next.view === 'about') setSlideMode('about-forward');
        else if (prev.view === 'about' && next.view === 'home') setSlideMode('about-back');
        else setSlideMode('none');
        return next;
      });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => {
      window.removeEventListener('hashchange', onHashChange);
      if (loaderTimerRef.current) window.clearTimeout(loaderTimerRef.current);
    };
  }, []);

  const handleSplashComplete = useCallback(() => {
    setShowSplash(false);
  }, []);

  const handleUnlockGate = useCallback(() => {
    setWaGateUnlocked(true);
  }, []);

  const triggerPageLoader = useCallback((label: string, onSwitch: () => void) => {
    if (loaderTimerRef.current) window.clearTimeout(loaderTimerRef.current);
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      onSwitch();
      return;
    }

    setPageLoadingLabel(label);
    loaderTimerRef.current = window.setTimeout(() => {
      onSwitch();
      loaderTimerRef.current = window.setTimeout(() => {
        setPageLoadingLabel(null);
      }, 180);
    }, 420);
  }, []);

  const toggleLocale = useCallback(() => {
    setLocale((prev) => (prev === 'en' ? 'ar' : 'en'));
  }, []);

  const navigateHome = useCallback(
    (sectionId?: string) => {
      const perform = () => {
        setSlideMode(route.view === 'about' ? 'about-back' : 'none');
        if (window.location.hash) {
          window.history.pushState(null, '', '#');
        }
        setRoute({ view: 'home' });

        if (sectionId) {
          window.setTimeout(() => {
            document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
          }, 120);
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      };

      if (route.view !== 'home') {
        triggerPageLoader(
          locale === 'en' ? 'RETURNING TO OVERVIEW' : 'جارٍ العودة للصفحة الرئيسية',
          perform,
        );
      } else {
        perform();
      }
    },
    [route.view, locale, triggerPageLoader],
  );

  const openAboutPage = useCallback(() => {
    triggerPageLoader(
      locale === 'en' ? 'OPENING ABOUT US' : 'جارٍ تحميل صفحة من نحن',
      () => {
        setSlideMode('about-forward');
        window.location.hash = '#/about';
        setRoute({ view: 'about' });
        window.scrollTo({ top: 0, behavior: 'auto' });
      },
    );
  }, [locale, triggerPageLoader]);

  /* Projects / Cases navigation temporarily commented out
  const openCaseDetail = useCallback(
    (slug: string) => {
      triggerPageLoader(
        locale === 'en' ? 'LOADING TRANSACTION BRIEF' : 'جارٍ تحميل تفاصيل الصفقة',
        () => {
          setSlideMode('none');
          window.location.hash = `#/cases/${encodeURIComponent(slug)}`;
          setRoute({ view: 'case', slug });
          window.scrollTo({ top: 0, behavior: 'smooth' });
        },
      );
    },
    [locale, triggerPageLoader],
  );
  */

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-hidden bg-canvas text-ink selection:bg-primary selection:text-canvas">
        {/* Welcome Intro Splash Screen with Assembling OS Group Logo */}
        <AnimatePresence>
          {showSplash && (
            <WelcomeSplash
              locale={locale}
              onComplete={handleSplashComplete}
            />
          )}
        </AnimatePresence>

        {/* Mandatory WhatsApp Consultation Gate Box right after Splash */}
        <AnimatePresence>
          {!showSplash && !waGateUnlocked && (
            <WhatsAppGateModal
              locale={locale}
              onToggleLocale={toggleLocale}
              onUnlock={handleUnlockGate}
            />
          )}
        </AnimatePresence>

        {/* Page-to-Page Branded Transition Loader */}
        <AnimatePresence>
          {pageLoadingLabel && <PageLoader label={pageLoadingLabel} />}
        </AnimatePresence>

        {/* Global 3D Sculptural Brand & Particles Backdrop */}
        <GlobalParticles3D />

        <div inert={showSplash || !waGateUnlocked || undefined}>
          <Navbar
            locale={locale}
            onToggleLocale={toggleLocale}
            currentView={route.view}
            onNavigateHome={navigateHome}
          />

          <div className="relative overflow-x-hidden">
            <AnimatePresence mode="popLayout" initial={false}>
              {route.view === 'home' && (
                <motion.main
                  key="home-view"
                  initial={
                    slideMode === 'about-back'
                      ? { x: '-100%', opacity: 0.4 }
                      : { opacity: 0 }
                  }
                  animate={{ x: '0%', opacity: 1 }}
                  exit={
                    slideMode === 'about-forward'
                      ? { x: '-100%', opacity: 0.35 }
                      : { opacity: 0 }
                  }
                  transition={SLIDE_TRANSITION}
                  className="relative z-10 w-full"
                >
                  <HeroSection
                    locale={locale}
                    /* onScrollToCases={() => navigateHome('cases')} */
                  />
                  <AboutSection locale={locale} onLearnMore={openAboutPage} />
                  <ServicesSection locale={locale} />
                  {/* Projects / Portfolio section temporarily commented out
                  <CaseStudiesSection locale={locale} onSelectCase={openCaseDetail} />
                  */}
                  <WhyUsSection locale={locale} />
                  <PartnersSection locale={locale} />
                  <ContactSection locale={locale} />
                </motion.main>
              )}

              {route.view === 'about' && (
                <motion.div
                  key="about-view"
                  initial={{ x: '100%', opacity: 0.6 }}
                  animate={{ x: '0%', opacity: 1 }}
                  exit={{ x: '100%', opacity: 0.6 }}
                  transition={SLIDE_TRANSITION}
                  className="relative z-10 w-full border-s border-tertiary/70 bg-canvas/50 backdrop-blur-[2px]"
                >
                  <Suspense fallback={<PageLoader label="OS GROUP // ABOUT" />}>
                    <AboutPage
                      locale={locale}
                      onBackHome={() => navigateHome('about')}
                    />
                  </Suspense>
                </motion.div>
              )}

              {/* Case Detail Page route temporarily commented out
              {route.view === 'case' && (
                <motion.div
                  key={`case-${route.slug}`}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="relative z-10 w-full"
                >
                  <Suspense fallback={<PageLoader label="OS GROUP // TRANSACTION" />}>
                    <CaseDetailPage
                      slug={route.slug}
                      locale={locale}
                      onBackHome={() => navigateHome('cases')}
                      onSelectCase={openCaseDetail}
                    />
                  </Suspense>
                </motion.div>
              )}
              */}
            </AnimatePresence>
          </div>

          <Footer locale={locale} onNavigateHome={navigateHome} />
        </div>
      </div>
    </MotionConfig>
  );
}

export default App;

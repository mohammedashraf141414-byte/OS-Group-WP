import { memo, useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { ArrowUpRight, Globe, Menu, X } from 'lucide-react';
import type { Locale } from '../../types/content';
import { UI_COPY, buildWhatsAppUrl, pickText } from '../../data/siteContent';

interface NavbarProps {
  locale: Locale;
  onToggleLocale: () => void;
  currentView: 'home' | 'case' | 'about';
  onNavigateHome: (sectionId?: string) => void;
}

export const Navbar = memo(function Navbar({
  locale,
  onToggleLocale,
  currentView,
  onNavigateHome,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('hero');

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 220, damping: 32, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 28);
      if (currentView !== 'home') return;

      const sections = ['hero', 'about', 'services', /* 'cases', */ 'why-us', 'partners', 'contact'];
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 240) {
            setActiveSection(sections[i]);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [currentView]);

  const navLinks = [
    { id: 'hero', label: pickText(UI_COPY.nav.home, locale) },
    { id: 'about', label: pickText(UI_COPY.nav.about, locale) },
    { id: 'services', label: pickText(UI_COPY.nav.services, locale) },
    /* { id: 'cases', label: pickText(UI_COPY.nav.cases, locale) }, */
    { id: 'why-us', label: pickText(UI_COPY.nav.whyUs, locale) },
    /* { id: 'partners', label: pickText(UI_COPY.nav.testimonials, locale) }, */
    { id: 'contact', label: pickText(UI_COPY.nav.contact, locale) },
  ];

  const handleNavClick = (sectionId: string) => {
    setMobileOpen(false);
    setActiveSection(sectionId);
    onNavigateHome(sectionId);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <motion.div
        style={{ scaleX }}
        className="h-[2px] w-full origin-left bg-gradient-to-r from-secondary via-primary to-primary-light"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className={`mt-3 flex items-center justify-between rounded-2xl border px-4 py-2.5 transition-all duration-300 sm:px-6 ${
            scrolled
              ? 'border-tertiary bg-surface/85 shadow-[0_14px_38px_rgba(0,0,0,0.5)] backdrop-blur-md'
              : 'border-tertiary/50 bg-canvas/50 backdrop-blur-sm'
          }`}
        >
          {/* OS Group Logo */}
          <button
            type="button"
            onClick={() => onNavigateHome('hero')}
            className="flex items-center focus:outline-none"
            aria-label="OS Group Home"
          >
            <img
              src="/brand/os-logo-mark.png"
              alt="OS Group"
              width={86}
              height={35}
              className="h-8 w-auto object-contain transition-transform duration-300 hover:scale-[1.03]"
            />
          </button>

          {/* Clean Pill Nav Dock inspired by Design System Image */}
          <nav
            aria-label="Primary"
            className="hidden items-center gap-0.5 rounded-full border border-tertiary/80 bg-neutral/85 p-1 lg:flex"
          >
            {navLinks.map((item) => {
              const isActive =
                (currentView === 'home' && activeSection === item.id) ||
                (currentView === 'about' && item.id === 'about') ||
                (currentView === 'case' && item.id === 'cases');
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`relative whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-medium transition-colors duration-200 xl:px-3.5 ${
                    isActive ? 'text-canvas' : 'text-ink-secondary hover:text-ink'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-primary"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Controls: Language Switch + CTA */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onToggleLocale}
              className="inline-flex items-center gap-1.5 rounded-lg border border-tertiary bg-surface/85 px-2.5 py-1.5 font-mono text-[11px] font-medium text-ink-secondary transition-colors hover:border-primary/60 hover:text-primary"
              title={locale === 'en' ? 'التبديل إلى العربية' : 'Switch to English'}
            >
              <Globe className="h-3.5 w-3.5 text-primary" />
              <span>{locale === 'en' ? 'AR' : 'EN'}</span>
            </button>

            <a
              href={buildWhatsAppUrl(locale)}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden cursor-pointer items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-canvas transition-all duration-200 hover:scale-[1.035] hover:bg-primary-light active:scale-[0.97] sm:inline-flex"
            >
              <span>{pickText(UI_COPY.nav.cta, locale)}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-tertiary bg-neutral text-ink lg:hidden"
              aria-label="Toggle Menu"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="mx-4 mt-2 rounded-2xl border border-tertiary bg-surface/95 p-4 shadow-2xl backdrop-blur-xl lg:hidden"
          >
            <div className="flex flex-col gap-1.5">
              {navLinks.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className="flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-neutral"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="h-4 w-4 text-primary" />
                </button>
              ))}
              <a
                href={buildWhatsAppUrl(locale)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-canvas"
              >
                <span>{pickText(UI_COPY.nav.cta, locale)}</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
});

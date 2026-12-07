import { memo } from 'react';
import type { Locale } from '../../types/content';
import { CONTACT_DETAILS, UI_COPY, buildGmailComposeUrl, pickText } from '../../data/siteContent';

interface FooterProps {
  locale: Locale;
  onNavigateHome: (sectionId?: string) => void;
}

export const Footer = memo(function Footer({ locale, onNavigateHome }: FooterProps) {
  return (
    <footer className="relative z-10 border-t border-tertiary/80 bg-canvas/90 py-14 backdrop-blur-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <img
              src="/brand/os-logo-full.png"
              alt="OS Group Financial Consulting & Financing Solutions"
              width={200}
              height={102}
              loading="lazy"
              className="h-14 w-auto object-contain"
            />
            <p className="mt-4 max-w-sm text-xs leading-relaxed text-ink-muted">
              {locale === 'en'
                ? 'Independent corporate debt advisory, bank-ready financial modeling, and credit facilitation in Egypt.'
                : 'مجموعة استشارات مالية مستقلة متخصصة في هيكلة التمويلات المؤسسية وتسهيلات القروض ودراسات الجدوى البنكية.'}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 md:col-span-7 md:grid-cols-3">
            <div>
              <div className="font-mono text-[11px] tracking-[0.16em] text-primary uppercase">
                {locale === 'en' ? 'Sections' : 'الأقسام'}
              </div>
              <ul className="mt-4 space-y-2.5 text-xs text-ink-secondary">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigateHome('about')}
                    className="transition-colors hover:text-primary"
                  >
                    {pickText(UI_COPY.nav.about, locale)}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigateHome('services')}
                    className="transition-colors hover:text-primary"
                  >
                    {pickText(UI_COPY.nav.services, locale)}
                  </button>
                </li>
                {/* Portfolio link temporarily commented out
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigateHome('cases')}
                    className="transition-colors hover:text-primary"
                  >
                    {pickText(UI_COPY.nav.cases, locale)}
                  </button>
                </li>
                */}
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigateHome('contact')}
                    className="transition-colors hover:text-primary"
                  >
                    {pickText(UI_COPY.nav.contact, locale)}
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <div className="font-mono text-[11px] tracking-[0.16em] text-primary uppercase">
                {locale === 'en' ? 'Advisory' : 'الخدمات'}
              </div>
              <ul className="mt-4 space-y-2.5 text-xs text-ink-secondary">
                <li>{locale === 'en' ? 'Corporate Credit Lines' : 'تسهيلات الشركات'}</li>
                <li>{locale === 'en' ? 'Debt Restructuring' : 'إعادة جدولة الديون'}</li>
                <li>{locale === 'en' ? 'Asset & Lease Finance' : 'التمويل العقاري والتأجيري'}</li>
                <li>{locale === 'en' ? 'Bankable Feasibility' : 'دراسات الجدوى البنكية'}</li>
              </ul>
            </div>

            <div className="col-span-2 md:col-span-1">
              <div className="font-mono text-[11px] tracking-[0.16em] text-primary uppercase">
                {locale === 'en' ? 'Headquarters' : 'المقر الرئيسي'}
              </div>
              <a
                href={CONTACT_DETAILS.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 block text-xs leading-relaxed text-ink-secondary transition-colors hover:text-primary"
              >
                {pickText(CONTACT_DETAILS.officeAddress, locale)}
              </a>
              <a
                href={`tel:${CONTACT_DETAILS.phoneTel}`}
                className="mt-2.5 block font-mono text-[11px] tabular-nums text-ink-muted transition-colors hover:text-primary"
                dir="ltr"
              >
                {CONTACT_DETAILS.phoneDisplay}
              </a>
              <a
                href={buildGmailComposeUrl(locale)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1.5 block font-mono text-[11px] text-ink-muted transition-colors hover:text-primary"
                dir="ltr"
              >
                {CONTACT_DETAILS.email}
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-tertiary/60 pt-6 text-[11px] text-ink-muted">
          <span>
            © {new Date().getFullYear()} OS Group Financial Consulting.{' '}
            {locale === 'en' ? 'All rights reserved.' : 'جميع الحقوق محفوظة.'}
          </span>
          <span className="font-mono tracking-wider uppercase">
            OS GROUP // FINANCIAL CONSULTING
          </span>
        </div>
      </div>
    </footer>
  );
});

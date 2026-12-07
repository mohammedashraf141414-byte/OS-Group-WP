import { memo } from 'react';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import type { Locale } from '../types/content';
import {
  /* CHAIRMAN_PROFILE, TEAM_MEMBERS, */
  UI_COPY,
  buildWhatsAppUrl,
  pickText,
} from '../data/siteContent';
/* import { TeamFlipCard } from '../components/ui/TeamFlipCard'; */
import { MagneticButton } from '../components/ui/MagneticButton';

interface AboutPageProps {
  locale: Locale;
  onBackHome: () => void;
}

export const AboutPage = memo(function AboutPage({
  locale,
  onBackHome,
}: AboutPageProps) {
  return (
    <main className="relative z-10 min-h-screen overflow-x-hidden pt-28 pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Back Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-tertiary/80 pb-6">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 rounded-lg border border-tertiary bg-surface/85 px-4 py-2 text-xs font-medium text-ink backdrop-blur-sm transition-colors hover:border-primary/60 hover:text-primary"
          >
            <ArrowLeft className={`h-3.5 w-3.5 ${locale === 'ar' ? 'rotate-180' : ''}`} />
            <span>{pickText(UI_COPY.about.backToOverview, locale)}</span>
          </button>

          <span className="font-mono text-xs tracking-[0.18em] text-primary uppercase">
            {pickText(UI_COPY.about.aboutPageTag, locale)}
          </span>
        </div>

        {/* Expanded Learn More About Us Story */}
        <div className="mt-12 grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h1 className="font-display text-3xl leading-[1.15] font-semibold tracking-tight text-ink sm:text-5xl">
              {pickText(UI_COPY.about.aboutPageHeadline, locale)}
            </h1>

            <p className="mt-6 text-base leading-relaxed text-ink-secondary sm:text-lg">
              {pickText(UI_COPY.about.aboutPageStory, locale)}
            </p>

            {/* 3 Core Practice Pillars */}
            <div className="mt-10 grid gap-5 sm:grid-cols-3">
              {UI_COPY.about.pillars.map((pillar, idx) => (
                <div
                  key={pillar.title.en}
                  className="rounded-2xl border border-tertiary bg-surface/80 p-5 backdrop-blur-sm"
                >
                  <span className="font-mono text-xs text-primary">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <h2 className="mt-3 font-display text-base font-semibold text-ink">
                    {pickText(pillar.title, locale)}
                  </h2>
                  <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
                    {pickText(pillar.desc, locale)}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-tertiary bg-surface/80 backdrop-blur-sm">
              <img
                src="/images/boardroom.jpg"
                alt="OS Group Advisory Boardroom"
                width={1280}
                height={714}
                className="h-72 w-full object-cover sm:h-80"
              />
              <div className="flex items-center justify-between border-t border-tertiary/80 px-5 py-4">
                <span className="font-mono text-[11px] tracking-[0.14em] text-primary uppercase">
                  6TH OF OCTOBER // ADVISORY HQ
                </span>
                <span className="font-mono text-[11px] text-ink-muted">EST. PRACTICE</span>
              </div>
            </div>
          </div>
        </div>

        {/* Leadership Hierarchy: Featured Chairman / CEO & Credit Director + 4 Department Heads (temporarily commented out to add later)
        <section className="mt-24 border-t border-tertiary/70 pt-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="font-mono text-xs tracking-[0.18em] text-primary uppercase">
                {pickText(UI_COPY.about.leadershipTitle, locale)}
              </span>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
                {locale === 'en'
                  ? 'Chairman & Executive Department Heads'
                  : 'رئيس مجلس الإدارة ورؤساء القطاعات'}
              </h2>
            </div>

            <p className="text-xs text-ink-secondary sm:text-sm">
              {pickText(UI_COPY.about.leadershipHint, locale)}
            </p>
          </div>

          <div className="mt-12">
            <div className="mb-5 text-center font-mono text-[11px] tracking-[0.2em] text-primary uppercase">
              {locale === 'en'
                ? 'COMPANY FOUNDER // CHAIRMAN & CREDIT DIRECTOR'
                : 'مؤسس وصاحب الشركة // رئيس مجلس الإدارة ومدير الائتمان'}
            </div>
            <TeamFlipCard member={CHAIRMAN_PROFILE} locale={locale} index={0} featured />
          </div>

          <div className="mt-14 mb-8 flex items-center gap-4">
            <div className="h-px flex-1 bg-tertiary/80" />
            <span className="font-mono text-[11px] tracking-[0.18em] text-ink-muted uppercase">
              {locale === 'en' ? 'EXECUTIVE PRACTICE HEADS (04)' : 'رؤساء القطاعات التنفيذية (04)'}
            </span>
            <div className="h-px flex-1 bg-tertiary/80" />
          </div>

          <div className="mx-auto grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {TEAM_MEMBERS.map((member, idx) => (
              <TeamFlipCard key={member.id} member={member} locale={locale} index={idx + 1} />
            ))}
          </div>
        </section>
        */}

        {/* Bottom CTA */}
        <div className="mt-16 flex flex-wrap items-center justify-between gap-6 rounded-2xl border border-tertiary bg-surface/80 p-6 backdrop-blur-sm sm:p-8">
          <div>
            <div className="font-mono text-[11px] text-primary uppercase">
              {locale === 'en' ? 'DIRECT ADVISORY ACCESS' : 'تواصل مباشر مع القيادة'}
            </div>
            <div className="mt-1 font-display text-xl font-semibold text-ink sm:text-2xl">
              {locale === 'en'
                ? 'Discuss your financing structure directly with our leadership team.'
                : 'ناقش احتياجات شركتك التمويلية مباشرة مع قيادات المجموعة.'}
            </div>
          </div>

          <MagneticButton variant="primary" href={buildWhatsAppUrl(locale)} className="px-6 py-3.5">
            <span>{pickText(UI_COPY.nav.cta, locale)}</span>
            <ArrowUpRight className="h-4 w-4" />
          </MagneticButton>
        </div>
      </div>
    </main>
  );
});

export default AboutPage;

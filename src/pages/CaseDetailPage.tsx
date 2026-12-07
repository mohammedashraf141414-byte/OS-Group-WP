import { memo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2, FileSpreadsheet, Layers } from 'lucide-react';
import type { Locale } from '../types/content';
import { CASE_STUDIES, UI_COPY, buildWhatsAppUrl, pickText } from '../data/siteContent';
import { AllocationBar } from '../components/ui/AllocationBar';
import { MagneticButton } from '../components/ui/MagneticButton';

interface CaseDetailPageProps {
  slug: string;
  locale: Locale;
  onBackHome: () => void;
  onSelectCase: (slug: string) => void;
}

export const CaseDetailPage = memo(function CaseDetailPage({
  slug,
  locale,
  onBackHome,
  onSelectCase,
}: CaseDetailPageProps) {
  const currentIndex = CASE_STUDIES.findIndex((c) => c.slug === slug);
  const item = currentIndex >= 0 ? CASE_STUDIES[currentIndex] : CASE_STUDIES[0];
  const nextItem = CASE_STUDIES[(Math.max(0, currentIndex) + 1) % CASE_STUDIES.length];

  const [mockupTab, setMockupTab] = useState<'stack' | 'covenant'>('stack');

  return (
    <motion.main
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.35 }}
      className="relative z-10 min-h-screen pt-28 pb-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Back Breadcrumb */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-tertiary/80 pb-6">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 rounded-lg border border-tertiary bg-surface px-3.5 py-2 text-xs font-medium text-ink transition-colors hover:border-primary/60 hover:text-primary"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{pickText(UI_COPY.cases.backHome, locale)}</span>
          </button>

          <div className="flex items-center gap-3 font-mono text-xs">
            <span className="text-primary">{item.refCode}</span>
            <span className="text-tertiary">/</span>
            <span className="text-ink-muted">{pickText(item.location, locale)}</span>
          </div>
        </div>

        {/* Hero Deal Header */}
        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="rounded-md border border-primary/40 bg-primary/10 px-2.5 py-1 font-mono text-[11px] tracking-[0.14em] text-primary uppercase">
              {pickText(item.sector, locale)}
            </span>

            <h1 className="mt-5 font-display text-3xl leading-[1.14] font-semibold tracking-tight text-ink sm:text-4xl lg:text-5xl">
              {pickText(item.title, locale)}
            </h1>

            <p className="mt-5 text-base leading-relaxed text-ink-secondary sm:text-lg">
              {pickText(item.summary, locale)}
            </p>

            {/* Key Outcome Strip */}
            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {item.outcomeMetrics.map((metric) => (
                <div
                  key={metric.label.en}
                  className="rounded-xl border border-tertiary bg-surface p-4"
                >
                  <div className="font-display text-xl font-semibold tabular-nums text-primary">
                    {metric.value}
                  </div>
                  <div className="mt-1 text-[11px] text-ink-muted">
                    {pickText(metric.label, locale)}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Dossier / Financial Structure Mockup */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-tertiary bg-surface shadow-[0_24px_55px_rgba(0,0,0,0.45)]">
              {/* Mockup Window Chrome */}
              <div className="flex items-center justify-between border-b border-tertiary bg-neutral/80 px-4 py-3">
                <div className="flex items-center gap-2">
                  <FileSpreadsheet className="h-4 w-4 text-primary" />
                  <span className="font-mono text-[11px] text-ink">
                    CREDIT_MEMO_{item.refCode.replace(/\s+\/\/\s+/g, '_')}.XLSX
                  </span>
                </div>
                <div className="flex items-center gap-1 rounded-md border border-tertiary bg-canvas p-0.5 font-mono text-[10px]">
                  <button
                    type="button"
                    onClick={() => setMockupTab('stack')}
                    className={`rounded px-2 py-1 transition-colors ${
                      mockupTab === 'stack' ? 'bg-primary text-canvas' : 'text-ink-muted hover:text-ink'
                    }`}
                  >
                    {locale === 'en' ? 'STACK' : 'الهيكل'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setMockupTab('covenant')}
                    className={`rounded px-2 py-1 transition-colors ${
                      mockupTab === 'covenant' ? 'bg-primary text-canvas' : 'text-ink-muted hover:text-ink'
                    }`}
                  >
                    {locale === 'en' ? 'TERMS' : 'الشروط'}
                  </button>
                </div>
              </div>

              <div className="p-6">
                {mockupTab === 'stack' ? (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] tracking-[0.14em] text-ink-muted uppercase">
                        {locale === 'en' ? 'CAPITAL STACK ALLOCATION' : 'توزيع هيكل التمويل'}
                      </span>
                      <Layers className="h-4 w-4 text-primary" />
                    </div>
                    {item.capitalStack.map((tranche) => (
                      <AllocationBar
                        key={tranche.tranche.en}
                        label={pickText(tranche.tranche, locale)}
                        percent={tranche.share}
                        tone={tranche.tone}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="space-y-3 text-xs">
                    <div className="flex items-center justify-between border-b border-tertiary/70 py-2">
                      <span className="text-ink-muted">{locale === 'en' ? 'Instrument' : 'أداة التمويل'}</span>
                      <span className="font-medium text-ink">{pickText(item.facilityType, locale)}</span>
                    </div>
                    <div className="flex items-center justify-between border-b border-tertiary/70 py-2">
                      <span className="text-ink-muted">{locale === 'en' ? 'Amortization Tenor' : 'أجل السداد'}</span>
                      <span className="font-mono text-ink">{pickText(item.tenor, locale)}</span>
                    </div>
                    <div className="flex items-center justify-between border-b border-tertiary/70 py-2">
                      <span className="text-ink-muted">{locale === 'en' ? 'Execution Time' : 'مدة التنفيذ'}</span>
                      <span className="font-mono text-primary">{pickText(item.turnaround, locale)}</span>
                    </div>
                    <div className="flex items-center justify-between py-2">
                      <span className="text-ink-muted">{locale === 'en' ? 'Committee Status' : 'حالة اللجنة'}</span>
                      <span className="inline-flex items-center gap-1 font-mono text-primary">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        {locale === 'en' ? 'APPROVED & DISBURSED' : 'معتمد ومصروف'}
                      </span>
                    </div>
                  </div>
                )}

                <div className="mt-6 overflow-hidden rounded-xl border border-tertiary">
                  <img
                    src={item.image}
                    alt={pickText(item.title, locale)}
                    width={1280}
                    height={714}
                    className="h-40 w-full object-cover opacity-85"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Challenge vs Solution */}
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-tertiary bg-surface p-7">
            <span className="font-mono text-[11px] tracking-[0.16em] text-ink-muted uppercase">
              {locale === 'en' ? '01 // STRUCTURING CHALLENGE' : '01 // التحدي التمويلي'}
            </span>
            <p className="mt-4 text-sm leading-relaxed text-ink-secondary sm:text-base">
              {pickText(item.challenge, locale)}
            </p>
          </div>

          <div className="rounded-2xl border border-primary/40 bg-surface p-7">
            <span className="font-mono text-[11px] tracking-[0.16em] text-primary uppercase">
              {locale === 'en' ? '02 // OS GROUP SOLUTION' : '02 // الحل الاستشاري والهيكلة'}
            </span>
            <p className="mt-4 text-sm leading-relaxed text-ink sm:text-base">
              {pickText(item.solution, locale)}
            </p>
          </div>
        </div>

        {/* Execution Timeline */}
        <div className="mt-14 rounded-2xl border border-tertiary bg-surface p-7 sm:p-9">
          <div className="font-mono text-xs tracking-[0.16em] text-primary uppercase">
            {locale === 'en' ? 'EXECUTION TIMELINE & MILESTONES' : 'الجدول الزمني للتنفيذ'}
          </div>
          <div className="mt-7 grid gap-6 md:grid-cols-3">
            {item.timeline.map((t, idx) => (
              <div key={t.phase.en} className="relative border-t border-tertiary pt-5">
                <span className="font-mono text-xs text-primary">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-2 font-display text-base font-semibold text-ink">
                  {pickText(t.phase, locale)}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-ink-secondary sm:text-sm">
                  {pickText(t.detail, locale)}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Action Bar */}
        <div className="mt-12 flex flex-wrap items-center justify-between gap-6 rounded-2xl border border-tertiary bg-neutral/50 p-6 sm:p-8">
          <div>
            <div className="font-mono text-[11px] text-ink-muted uppercase">
              {locale === 'en' ? 'SIMILAR MANDATE REQUIREMENT?' : 'هل تواجه شركتك احتياجًا مماثلاً؟'}
            </div>
            <div className="mt-1 font-display text-xl font-semibold text-ink">
              {locale === 'en'
                ? 'Request a tailored feasibility review with our structuring desk.'
                : 'اطلب جلسة تقييم مبدئي مع فريق الهيكلة المالية.'}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <MagneticButton
              variant="primary"
              href={buildWhatsAppUrl(locale, pickText(item.facilityType, locale))}
            >
              <span>{locale === 'en' ? 'Request Similar Review' : 'اطلب تمويل مشابه'}</span>
              <ArrowUpRight className="h-4 w-4" />
            </MagneticButton>

            <button
              type="button"
              onClick={() => onSelectCase(nextItem.slug)}
              className="inline-flex items-center gap-2 rounded-lg border border-tertiary bg-surface px-4 py-3 text-xs font-medium text-ink transition-colors hover:border-primary/60 hover:text-primary"
            >
              <span>{locale === 'en' ? 'Next Case' : 'الصفقة التالية'}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </motion.main>
  );
});

export default CaseDetailPage;

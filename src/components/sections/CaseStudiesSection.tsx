import { memo } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import type { CaseStudy, Locale } from '../../types/content';
import { CASE_STUDIES, UI_COPY, pickText } from '../../data/siteContent';

interface CaseStudiesSectionProps {
  locale: Locale;
  onSelectCase: (slug: string) => void;
}

export const CaseStudiesSection = memo(function CaseStudiesSection({
  locale,
  onSelectCase,
}: CaseStudiesSectionProps) {
  const [featured, second, third, fourth] = CASE_STUDIES;

  return (
    <section
      id="cases"
      className="relative z-10 border-b border-tertiary/50 py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl"
        >
          <span className="font-mono text-xs tracking-[0.18em] text-primary uppercase">
            {pickText(UI_COPY.cases.tag, locale)}
          </span>
          <h2 className="mt-4 font-display text-3xl leading-[1.16] font-semibold tracking-tight text-ink sm:text-4xl">
            {pickText(UI_COPY.cases.heading, locale)}
          </h2>
        </motion.div>

        {/* Non-traditional Staggered Grid */}
        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          <CaseCard
            item={featured}
            locale={locale}
            onSelect={onSelectCase}
            className="lg:col-span-7"
            featured
          />
          <CaseCard
            item={second}
            locale={locale}
            onSelect={onSelectCase}
            className="lg:col-span-5"
          />
          <CaseCard
            item={third}
            locale={locale}
            onSelect={onSelectCase}
            className="lg:col-span-5"
          />
          <CaseCard
            item={fourth}
            locale={locale}
            onSelect={onSelectCase}
            className="lg:col-span-7"
          />
        </div>
      </div>
    </section>
  );
});

const CaseCard = memo(function CaseCard({
  item,
  locale,
  onSelect,
  className = '',
  featured = false,
}: {
  item: CaseStudy;
  locale: Locale;
  onSelect: (slug: string) => void;
  className?: string;
  featured?: boolean;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      onClick={() => onSelect(item.slug)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(item.slug);
        }
      }}
      role="button"
      tabIndex={0}
      className={`group relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border border-tertiary bg-surface/75 backdrop-blur-sm transition-all duration-300 hover:scale-[1.015] hover:border-primary/65 ${className}`}
    >
      <div className={`relative overflow-hidden border-b border-tertiary/80 ${featured ? 'h-56 sm:h-64' : 'h-48 sm:h-52'}`}>
        <img
          src={item.image}
          alt={pickText(item.title, locale)}
          width={1280}
          height={714}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/50 to-transparent" />

        <div className="absolute inset-x-5 top-5 flex items-center justify-between gap-2">
          <span className="rounded-md border border-tertiary bg-canvas/85 px-2.5 py-1 font-mono text-[10px] tracking-[0.14em] text-primary uppercase backdrop-blur-sm">
            {pickText(item.sector, locale)}
          </span>
          <span className="rounded-md border border-tertiary bg-canvas/85 px-2.5 py-1 font-mono text-xs font-semibold tabular-nums text-ink backdrop-blur-sm">
            {item.amount}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <h3 className="font-display text-xl font-semibold text-ink transition-colors group-hover:text-primary sm:text-2xl">
            {pickText(item.title, locale)}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
            {pickText(item.summary, locale)}
          </p>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-tertiary/70 pt-4 text-xs">
          <span className="font-mono text-ink-muted">{pickText(item.turnaround, locale)}</span>
          <span className="inline-flex items-center gap-1 font-semibold text-primary">
            <span>{pickText(UI_COPY.cases.viewDetail, locale)}</span>
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </span>
        </div>
      </div>
    </motion.article>
  );
});

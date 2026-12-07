import { memo } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Building2,
  FileSpreadsheet,
  Landmark,
  Layers,
  RefreshCw,
  TrendingUp,
  UserCheck,
} from 'lucide-react';
import type { Locale } from '../../types/content';
import { SERVICES, UI_COPY, buildWhatsAppUrl, pickText } from '../../data/siteContent';

interface ServicesSectionProps {
  locale: Locale;
}

const SERVICE_ICON_MAP: Record<string, typeof Landmark> = {
  'personal-loans': UserCheck,
  'corporate-credit': Landmark,
  'sme-growth': TrendingUp,
  'debt-restructuring': RefreshCw,
  'real-estate-asset': Building2,
  'feasibility-modeling': FileSpreadsheet,
  'syndication-capital': Layers,
};

export const ServicesSection = memo(function ServicesSection({
  locale,
}: ServicesSectionProps) {
  return (
    <section
      id="services"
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
            {pickText(UI_COPY.services.tag, locale)}
          </span>
          <h2 className="mt-4 font-display text-3xl leading-[1.16] font-semibold tracking-tight text-ink sm:text-4xl">
            {pickText(UI_COPY.services.heading, locale)}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-ink-secondary sm:text-base">
            {locale === 'en'
              ? 'End-to-end personal and corporate loan facilitation built around commercial banking criteria.'
              : 'خدمات استشارات مالية وتسهيلات قروض للأفراد والشركات مصممة وفق معايير التقييم البنكي.'}
          </p>
        </motion.div>

        {/* Clean Dynamic Hover-Reveal Motion Cards Grid */}
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, idx) => {
            const Icon = SERVICE_ICON_MAP[service.id] ?? Landmark;
            const title = pickText(service.title, locale);
            return (
              <motion.a
                key={service.id}
                href={buildWhatsAppUrl(locale, title)}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                whileHover={{ scale: 1.025, transition: { duration: 0.22, ease: [0.22, 1, 0.36, 1] } }}
                whileTap={{ scale: 0.99 }}
                className="group relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border border-tertiary bg-surface/75 p-6 backdrop-blur-sm transition-colors duration-300 hover:border-primary/70 hover:bg-surface/95 sm:p-7"
              >
                <span className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-primary transition-transform duration-300 group-hover:scale-x-100" />

                <div>
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-tertiary bg-canvas/80 text-primary transition-colors duration-300 group-hover:border-primary/60 group-hover:bg-primary group-hover:text-canvas">
                      <Icon className="h-5 w-5" />
                    </span>

                    <span className="font-mono text-xs tabular-nums text-ink-muted transition-colors group-hover:text-primary">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-xl font-semibold text-ink transition-colors group-hover:text-primary">
                    {title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                    {pickText(service.description, locale)}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-tertiary/70 pt-4 text-xs">
                  {/* Duration / Tenor removed per request
                  <span className="font-mono text-ink-muted">
                    {pickText(service.typicalTenor, locale)}
                  </span>
                  */}
                  <span className="font-mono text-[11px] text-ink-muted">
                    {locale === 'en' ? 'DIRECT ADVISORY' : 'استشارة مباشرة'}
                  </span>

                  <span className="inline-flex items-center gap-1 font-semibold text-primary opacity-85 transition-all duration-200 group-hover:translate-x-0.5 group-hover:opacity-100">
                    <span>{locale === 'en' ? 'Request Consultation' : 'اطلب استشارة مالية'}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
});

import { memo /* , useState */ } from 'react';
import { /* AnimatePresence, */ motion } from 'framer-motion';
/* import { ArrowLeft, ArrowRight, Quote } from 'lucide-react'; */
import type { Locale } from '../../types/content';
import { ECOSYSTEM_SECTORS, /* TESTIMONIALS, */ UI_COPY, pickText } from '../../data/siteContent';

interface PartnersSectionProps {
  locale: Locale;
}

export const PartnersSection = memo(function PartnersSection({ locale }: PartnersSectionProps) {
  /* Testimonials state temporarily commented out until real client quotes are added
  const [activeIndex, setActiveIndex] = useState(0);
  const current = TESTIMONIALS[activeIndex];

  const handleNext = () => setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  const handlePrev = () =>
    setActiveIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  */

  return (
    <section
      id="partners"
      className="relative z-10 overflow-hidden border-b border-tertiary/50 py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl"
        >
          <span className="font-mono text-xs tracking-[0.18em] text-primary uppercase">
            {pickText(UI_COPY.partners.tag, locale)}
          </span>
          <h2 className="mt-4 font-display text-3xl leading-[1.16] font-semibold tracking-tight text-ink sm:text-4xl">
            {pickText(UI_COPY.partners.heading, locale)}
          </h2>
        </motion.div>

        {/* Partner Sectors Marquee */}
        <div
          dir="ltr"
          className="relative mt-10 overflow-hidden rounded-2xl border border-tertiary bg-surface/75 py-5 backdrop-blur-sm"
        >
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-surface to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-surface to-transparent" />

          <div className="animate-marquee flex items-center gap-4 px-4">
            {[...ECOSYSTEM_SECTORS, ...ECOSYSTEM_SECTORS].map((sector, idx) => (
              <div
                key={`${sector.code}-${idx}`}
                className="flex shrink-0 items-center gap-3 rounded-xl border border-tertiary bg-canvas/80 px-5 py-3 transition-colors hover:border-primary/50"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                <span className="font-display text-xs font-medium tracking-wider text-ink-secondary uppercase">
                  {pickText(sector.name, locale)}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonials Slider temporarily commented out (sample testimonials preserved in siteContent.ts)
        <div className="mt-10 rounded-2xl border border-tertiary bg-surface/80 p-6 backdrop-blur-sm sm:p-10">
          <div className="flex items-center justify-between gap-4 border-b border-tertiary/80 pb-5">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-primary/40 bg-primary/10 text-primary">
              <Quote className="h-4 w-4" />
            </span>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous testimonial"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-tertiary bg-neutral text-ink transition-colors hover:border-primary hover:text-primary"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <span className="px-2 font-mono text-xs tabular-nums text-ink-muted">
                {String(activeIndex + 1).padStart(2, '0')} / {String(TESTIMONIALS.length).padStart(2, '0')}
              </span>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next testimonial"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-tertiary bg-neutral text-ink transition-colors hover:border-primary hover:text-primary"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="mt-7 min-h-[140px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${locale}-${current.id}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3 }}
              >
                <blockquote className="font-display text-xl leading-relaxed text-ink sm:text-2xl">
                  “{pickText(current.quote, locale)}”
                </blockquote>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-tertiary/70 pt-5">
                  <div>
                    <div className="font-display text-base font-semibold text-ink">
                      {pickText(current.author, locale)}
                    </div>
                    <div className="mt-0.5 text-xs text-ink-secondary">
                      {pickText(current.position, locale)} — {pickText(current.company, locale)}
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    {TESTIMONIALS.map((item, idx) => (
                      <button
                        key={item.id}
                        type="button"
                        aria-label={`Select endorsement ${idx + 1}`}
                        onClick={() => setActiveIndex(idx)}
                        className={`h-1.5 rounded-full transition-all duration-300 ${
                          idx === activeIndex ? 'w-8 bg-primary' : 'w-2.5 bg-tertiary hover:bg-secondary'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
        */}
      </div>
    </section>
  );
});

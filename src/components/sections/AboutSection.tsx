import { memo, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import type { Locale } from '../../types/content';
import { UI_COPY, pickText } from '../../data/siteContent';
import { MagneticButton } from '../ui/MagneticButton';

interface AboutSectionProps {
  locale: Locale;
  onLearnMore: () => void;
}

export const AboutSection = memo(function AboutSection({
  locale,
  onLearnMore,
}: AboutSectionProps) {
  const containerRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [-18, 18]);

  return (
    <section
      id="about"
      ref={containerRef}
      className="relative z-10 border-b border-tertiary/50 py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Split Left: Architectural Boardroom Image */}
          <motion.div
            initial={{ opacity: 0, x: locale === 'ar' ? 24 : -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="overflow-hidden rounded-2xl border border-tertiary bg-surface/80 backdrop-blur-sm">
              <div className="aspect-[4/3.8] overflow-hidden">
                <motion.img
                  style={{ y: imageY, scale: 1.07 }}
                  src="/images/boardroom.jpg"
                  alt="OS Group Executive Boardroom"
                  width={1280}
                  height={714}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="border-t border-tertiary/80 px-5 py-3.5">
                <span className="font-mono text-[11px] tracking-[0.14em] text-primary uppercase">
                  {locale === 'en' ? 'OS GROUP // CAPITAL ADVISORY' : 'مجموعة OS // استشارات مالية'}
                </span>
              </div>
            </div>
          </motion.div>

          {/* Split Right: Concise Overview + Learn More CTA */}
          <motion.div
            initial={{ opacity: 0, x: locale === 'ar' ? -24 : 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <span className="font-mono text-xs tracking-[0.18em] text-primary uppercase">
              {pickText(UI_COPY.about.tag, locale)}
            </span>

            <h2 className="mt-4 font-display text-3xl leading-[1.18] font-semibold tracking-tight text-ink sm:text-4xl">
              {pickText(UI_COPY.about.heading, locale)}
            </h2>

            <p className="mt-5 text-base leading-relaxed text-ink-secondary sm:text-lg">
              {pickText(UI_COPY.about.lead, locale)}
            </p>

            <p className="mt-4 text-sm leading-relaxed text-ink-muted sm:text-base">
              {pickText(UI_COPY.about.body, locale)}
            </p>

            <div className="mt-8">
              <MagneticButton
                variant="primary"
                onClick={onLearnMore}
                className="px-7 py-3.5 text-sm"
              >
                <span>{pickText(UI_COPY.about.learnMoreCta, locale)}</span>
                <ArrowRight className={`h-4 w-4 ${locale === 'ar' ? 'rotate-180' : ''}`} />
              </MagneticButton>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
});

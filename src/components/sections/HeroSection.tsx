import { memo, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import type { Locale } from '../../types/content';
import { UI_COPY, buildWhatsAppUrl, pickText } from '../../data/siteContent';
import { MagneticButton } from '../ui/MagneticButton';

interface HeroSectionProps {
  locale: Locale;
  /* onScrollToCases: () => void; */
}

export const HeroSection = memo(function HeroSection({
  locale,
  /* onScrollToCases, */
}: HeroSectionProps) {
  const [targetIdx, setTargetIdx] = useState(0);
  const rotatingList = UI_COPY.hero.rotatingTargets[locale];

  useEffect(() => {
    const interval = window.setInterval(() => {
      setTargetIdx((prev) => (prev + 1) % rotatingList.length);
    }, 3000);
    return () => window.clearInterval(interval);
  }, [rotatingList.length]);

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center justify-center border-b border-tertiary/50 pt-28 pb-20"
    >
      <div className="relative z-10 mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        {/* Official Company Logo Front & Center */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="mx-auto mb-8 inline-flex justify-center"
        >
          <img
            src="/brand/os-logo-full.png"
            alt="OS Group Financial Consulting & Financing Solutions"
            width={280}
            height={142}
            className="h-24 w-auto object-contain sm:h-28"
          />
        </motion.div>

        {/* Bold, Clean Kinetic Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-display text-4xl leading-[1.12] font-semibold tracking-tight text-ink sm:text-6xl lg:text-[4.25rem]"
        >
          <span className="block">{pickText(UI_COPY.hero.headlinePrefix, locale)}</span>
          <span className="relative mt-2 block min-h-[1.24em] overflow-hidden text-primary">
            <AnimatePresence mode="wait">
              <motion.span
                key={`${locale}-${targetIdx}`}
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                exit={{ y: '-100%', opacity: 0 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="block"
              >
                {rotatingList[targetIdx]}
              </motion.span>
            </AnimatePresence>
          </span>
        </motion.h1>

        {/* Concise Human Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.18 }}
          className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-ink-secondary sm:text-lg"
        >
          {pickText(UI_COPY.hero.subhead, locale)}
        </motion.p>

        {/* Clear Action CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.26 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <MagneticButton
            variant="primary"
            href={buildWhatsAppUrl(locale)}
            className="px-7 py-3.5 text-sm"
          >
            <span>{pickText(UI_COPY.hero.primaryCta, locale)}</span>
            <ArrowUpRight className="h-4 w-4" />
          </MagneticButton>

          {/* Projects / Cases CTA temporarily commented out to use later
          <MagneticButton
            variant="outlined"
            onClick={onScrollToCases}
            className="bg-surface/60 px-7 py-3.5 text-sm backdrop-blur-sm"
          >
            <span>{pickText(UI_COPY.hero.secondaryCta, locale)}</span>
          </MagneticButton>
          */}
        </motion.div>

        {/* Minimal Scroll Cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-16 inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-ink-muted uppercase"
        >
          <ArrowDown className="h-3.5 w-3.5 text-primary" />
          <span>{pickText(UI_COPY.hero.scrollHint, locale)}</span>
        </motion.div>
      </div>
    </section>
  );
});

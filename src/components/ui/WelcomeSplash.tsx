import { memo, useEffect } from 'react';
import { motion } from 'framer-motion';
import type { Locale } from '../../types/content';

interface WelcomeSplashProps {
  locale: Locale;
  onComplete: () => void;
}

export const WelcomeSplash = memo(function WelcomeSplash({
  locale,
  onComplete,
}: WelcomeSplashProps) {
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const duration = prefersReduced ? 600 : 2350;

    const timer = window.setTimeout(() => {
      onComplete();
    }, duration);

    return () => window.clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      key="welcome-splash"
      initial={{ opacity: 1, y: 0 }}
      exit={{
        y: '-100%',
        opacity: 0.9,
        transition: { duration: 0.7, ease: [0.77, 0, 0.175, 1] },
      }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#131313] px-6 select-none"
      aria-label="Welcome to OS Group"
    >
      {/* Architectural ambient grid & warm radial glow */}
      <div className="bg-architectural-grid pointer-events-none absolute inset-0 opacity-35" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-[420px] w-[420px] rounded-full bg-radial from-primary/12 via-secondary/5 to-transparent blur-3xl"
      />

      {/* Top/Bottom subtle framing hairlines */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="mb-10 h-px w-48 origin-center bg-gradient-to-r from-transparent via-primary/70 to-transparent sm:w-64"
      />

      {/* Assembling OS Group Logo (3 Exact Interlocking Components) */}
      <div className="relative aspect-[841/339] w-[min(74vw,330px)] sm:w-[370px]">
        {/* Part 1: Gold O gliding in from left */}
        <motion.img
          src="/brand/os-part-o.png"
          alt="O"
          width={841}
          height={339}
          initial={{ x: -64, y: 8, scale: 0.88, rotate: -7, opacity: 0 }}
          animate={{ x: 0, y: 0, scale: 1, rotate: 0, opacity: 1 }}
          transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 h-full w-full object-contain"
        />

        {/* Part 2: White S top interlocking curve descending from top-right */}
        <motion.img
          src="/brand/os-part-s.png"
          alt="S"
          width={841}
          height={339}
          initial={{ x: 58, y: -42, scale: 0.88, rotate: 6, opacity: 0 }}
          animate={{ x: 0, y: 0, scale: 1, rotate: 0, opacity: 1 }}
          transition={{ duration: 0.85, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 h-full w-full object-contain"
        />

        {/* Part 3: Gold GROUP base wedge locking up from bottom-right */}
        <motion.img
          src="/brand/os-part-group.png"
          alt="Group"
          width={841}
          height={339}
          initial={{ x: 32, y: 40, scale: 0.9, opacity: 0 }}
          animate={{ x: 0, y: 0, scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 h-full w-full object-contain"
        />

        {/* Subtle champagne light shimmer sweep once assembled */}
        <motion.div
          aria-hidden="true"
          initial={{ x: '-120%', opacity: 0 }}
          animate={{ x: '130%', opacity: [0, 0.45, 0] }}
          transition={{ duration: 0.95, delay: 1.05, ease: 'easeInOut' }}
          className="pointer-events-none absolute inset-y-0 w-1/3 skew-x-[-22deg] bg-gradient-to-r from-transparent via-primary-light/30 to-transparent"
        />
      </div>

      {/* Tagline Reveal */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.95, ease: [0.22, 1, 0.36, 1] }}
        className="mt-7 text-center"
      >
        <p className="font-sans text-xs font-medium tracking-[0.22em] text-ink/90 uppercase sm:text-sm">
          Financial Consulting &amp; Financing Solutions
        </p>
        <p className="mt-2 font-mono text-[10px] tracking-[0.24em] text-primary/85 uppercase">
          {locale === 'en' ? 'WELCOME TO OS GROUP' : 'مرحبًا بكم في مجموعة OS للاستشارات المالية'}
        </p>
      </motion.div>

      {/* Slim Gold Precision Progress Bar */}
      <div className="mt-8 h-[2px] w-44 overflow-hidden rounded-full bg-neutral sm:w-56">
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.95, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="h-full w-full origin-left bg-gradient-to-r from-secondary via-primary to-primary-light"
        />
      </div>

      {/* Discreet Skip Action */}
      <motion.button
        type="button"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.7 }}
        whileHover={{ opacity: 1, scale: 1.04 }}
        transition={{ delay: 0.5 }}
        onClick={onComplete}
        className="mt-10 cursor-pointer rounded-full border border-tertiary/80 bg-surface/60 px-4 py-1.5 font-mono text-[10px] tracking-[0.18em] text-ink-secondary uppercase transition-colors hover:border-primary/60 hover:text-primary"
      >
        {locale === 'en' ? 'Skip Intro' : 'تخطي'}
      </motion.button>
    </motion.div>
  );
});

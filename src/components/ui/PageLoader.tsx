import { memo } from 'react';
import { motion } from 'framer-motion';

interface PageLoaderProps {
  label?: string;
}

export const PageLoader = memo(function PageLoader({
  label = 'OS GROUP // LOADING',
}: PageLoaderProps) {
  return (
    <motion.div
      key="page-loader-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.22, ease: 'easeOut' }}
      className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-canvas/92 backdrop-blur-md select-none"
      role="status"
      aria-live="polite"
    >
      {/* Compact Brand Emblem Animation */}
      <div className="relative aspect-[841/339] w-36 sm:w-44">
        <motion.img
          src="/brand/os-part-o.png"
          alt=""
          width={841}
          height={339}
          initial={{ x: -16, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 h-full w-full object-contain"
        />
        <motion.img
          src="/brand/os-part-s.png"
          alt=""
          width={841}
          height={339}
          initial={{ x: 14, y: -10, opacity: 0 }}
          animate={{ x: 0, y: 0, opacity: 1 }}
          transition={{ duration: 0.35, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 h-full w-full object-contain"
        />
        <motion.img
          src="/brand/os-part-group.png"
          alt=""
          width={841}
          height={339}
          initial={{ y: 12, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.35, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 h-full w-full object-contain"
        />
      </div>

      {/* Sleek Animated Gold Shimmer Track */}
      <div className="relative mt-5 h-[2px] w-36 overflow-hidden rounded-full bg-neutral">
        <motion.div
          initial={{ x: '-100%' }}
          animate={{ x: '100%' }}
          transition={{ duration: 0.75, repeat: Infinity, ease: 'easeInOut' }}
          className="h-full w-1/2 rounded-full bg-gradient-to-r from-transparent via-primary to-transparent"
        />
      </div>

      <span className="mt-3 font-mono text-[10px] tracking-[0.2em] text-ink-muted uppercase">
        {label}
      </span>
    </motion.div>
  );
});

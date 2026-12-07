import { memo } from 'react';
import { motion } from 'framer-motion';

interface MagneticButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  href?: string;
  variant?: 'primary' | 'secondary' | 'inverted' | 'outlined';
  className?: string;
  type?: 'button' | 'submit';
  ariaLabel?: string;
}

const VARIANT_CLASSES: Record<NonNullable<MagneticButtonProps['variant']>, string> = {
  primary:
    'bg-primary text-canvas hover:bg-primary-light border border-primary/80 font-semibold shadow-[0_8px_24px_rgba(212,175,115,0.16)]',
  secondary:
    'bg-neutral text-ink hover:bg-tertiary border border-tertiary font-medium',
  inverted:
    'bg-inverted text-canvas hover:bg-white border border-inverted font-semibold',
  outlined:
    'bg-transparent text-ink hover:border-primary/70 hover:text-primary border border-tertiary font-medium',
};

const HOVER_SPRING = { type: 'spring', stiffness: 380, damping: 24 } as const;

export const MagneticButton = memo(function MagneticButton({
  children,
  onClick,
  href,
  variant = 'primary',
  className = '',
  type = 'button',
  ariaLabel,
}: MagneticButtonProps) {
  const sharedClasses = `inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${VARIANT_CLASSES[variant]} ${className}`;

  if (href) {
    return (
      <motion.a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={ariaLabel}
        whileHover={{ scale: 1.035 }}
        whileTap={{ scale: 0.97 }}
        transition={HOVER_SPRING}
        className={sharedClasses}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      aria-label={ariaLabel}
      whileHover={{ scale: 1.035 }}
      whileTap={{ scale: 0.97 }}
      transition={HOVER_SPRING}
      onClick={onClick}
      className={sharedClasses}
    >
      {children}
    </motion.button>
  );
});

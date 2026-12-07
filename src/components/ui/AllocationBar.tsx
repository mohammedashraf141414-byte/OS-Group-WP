import { memo } from 'react';
import { motion } from 'framer-motion';

interface AllocationBarProps {
  label: string;
  percent: number;
  tone: 'primary' | 'secondary' | 'inverted';
  valueLabel?: string;
}

const TONE_CLASS: Record<AllocationBarProps['tone'], string> = {
  primary: 'bg-primary',
  secondary: 'bg-secondary-light',
  inverted: 'bg-inverted',
};

export const AllocationBar = memo(function AllocationBar({
  label,
  percent,
  tone,
  valueLabel,
}: AllocationBarProps) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between text-xs">
        <span className="text-ink-secondary">{label}</span>
        <span className="font-mono tabular-nums text-ink">{valueLabel ?? `${percent}%`}</span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-neutral">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${percent}%` }}
          viewport={{ once: true, amount: 0.4 }}
          animate={{ width: `${percent}%` }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className={`h-full rounded-full ${TONE_CLASS[tone]}`}
        />
      </div>
    </div>
  );
});

import { memo, useEffect, useRef, useState } from 'react';
import { animate, motion, useInView, useMotionValue, useSpring, useTransform } from 'framer-motion';
import type { Locale, MetricItem, ProcessStep } from '../../types/content';
import { KEY_METRICS, PROCESS_STEPS, UI_COPY, pickText } from '../../data/siteContent';

interface WhyUsSectionProps {
  locale: Locale;
}

export const WhyUsSection = memo(function WhyUsSection({ locale }: WhyUsSectionProps) {
  return (
    <section
      id="why-us"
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
            {pickText(UI_COPY.whyUs.tag, locale)}
          </span>
          <h2 className="mt-4 font-display text-3xl leading-[1.16] font-semibold tracking-tight text-ink sm:text-4xl">
            {pickText(UI_COPY.whyUs.heading, locale)}
          </h2>
        </motion.div>

        {/* Interactive Animated Counters */}
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {KEY_METRICS.map((metric, idx) => (
            <CounterCard key={metric.id} metric={metric} locale={locale} delay={idx * 0.08} />
          ))}
        </div>

        {/* Interactive 3D-Tilt Core Advantages / Workflow */}
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((step, idx) => (
            <TiltCard key={step.step} step={step} locale={locale} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
});

const CounterCard = memo(function CounterCard({
  metric,
  locale,
  delay,
}: {
  metric: MetricItem;
  locale: Locale;
  delay: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [displayValue, setDisplayValue] = useState<string>(
    metric.decimals ? (0).toFixed(metric.decimals) : '0',
  );

  useEffect(() => {
    if (!inView) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setDisplayValue(metric.decimals ? metric.value.toFixed(metric.decimals) : String(metric.value));
      return;
    }

    const controls = animate(0, metric.value, {
      duration: 1.4,
      delay,
      ease: [0.22, 1, 0.36, 1],
      onUpdate(latest) {
        setDisplayValue(metric.decimals ? latest.toFixed(metric.decimals) : String(Math.round(latest)));
      },
    });
    return () => controls.stop();
  }, [inView, metric.value, metric.decimals, delay]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.45, delay }}
      className="cursor-pointer rounded-2xl border border-tertiary bg-surface/75 p-6 backdrop-blur-sm transition-transform duration-200 hover:scale-[1.02] hover:border-primary/50"
    >
      <div className="font-display text-3xl font-semibold tracking-tight tabular-nums text-primary sm:text-4xl">
        {metric.prefix
          ? typeof metric.prefix === 'string'
            ? metric.prefix
            : pickText(metric.prefix, locale)
          : ''}
        {displayValue}
        {typeof metric.suffix === 'string' ? metric.suffix : pickText(metric.suffix, locale)}
      </div>
      <h3 className="mt-3 text-sm font-semibold text-ink">{pickText(metric.label, locale)}</h3>
      <p className="mt-1 text-xs leading-relaxed text-ink-muted">{pickText(metric.note, locale)}</p>
    </motion.div>
  );
});

const TiltCard = memo(function TiltCard({
  step,
  locale,
  index,
}: {
  step: ProcessStep;
  locale: Locale;
  index: number;
}) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), { stiffness: 260, damping: 24 });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-6, 6]), { stiffness: 260, damping: 24 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      className="group cursor-pointer rounded-2xl border border-tertiary bg-surface/75 p-6 backdrop-blur-sm transition-colors duration-200 hover:border-primary/60"
    >
      <div className="flex items-center justify-between border-b border-tertiary/70 pb-3">
        <span className="font-mono text-xl font-semibold tabular-nums text-primary">{step.step}</span>
        <span className="font-mono text-[10px] text-ink-muted">{pickText(step.duration, locale)}</span>
      </div>

      <h3 className="mt-4 font-display text-lg font-semibold text-ink transition-colors group-hover:text-primary">
        {pickText(step.title, locale)}
      </h3>
      <p className="mt-2 text-xs leading-relaxed text-ink-secondary sm:text-sm">
        {pickText(step.description, locale)}
      </p>
    </motion.div>
  );
});

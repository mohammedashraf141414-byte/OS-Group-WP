import { memo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Globe, MessageSquare, ShieldCheck } from 'lucide-react';
import type { Locale } from '../../types/content';
import { CONTACT_DETAILS, buildWhatsAppUrl } from '../../data/siteContent';

interface WhatsAppGateModalProps {
  locale: Locale;
  onToggleLocale: () => void;
  onUnlock: () => void;
}

const GATE_TOPICS = [
  {
    id: 'personal',
    label: { en: 'Personal Loan', ar: 'قرض شخصي' },
    topic: {
      en: 'Personal Loan Consultation (Employee / Business Owner)',
      ar: 'استشارة قرض شخصي (موظف / صاحب عمل)',
    },
  },
  {
    id: 'corporate',
    label: { en: 'Corporate Credit', ar: 'تمويل شركات' },
    topic: {
      en: 'Corporate Credit Facility Consultation',
      ar: 'استشارة تسهيلات وتمويل شركات',
    },
  },
  {
    id: 'general',
    label: { en: 'General Advisory', ar: 'استشارة مالية عامة' },
    topic: {
      en: 'General Financial Consultation',
      ar: 'استشارة مالية عامة',
    },
  },
] as const;

export const WhatsAppGateModal = memo(function WhatsAppGateModal({
  locale,
  onToggleLocale,
  onUnlock,
}: WhatsAppGateModalProps) {
  const [selectedTopicId, setSelectedTopicId] = useState<string>('personal');

  const selectedItem =
    GATE_TOPICS.find((t) => t.id === selectedTopicId) ?? GATE_TOPICS[0];

  const whatsappUrl = buildWhatsAppUrl(locale, selectedItem.topic[locale]);

  return (
    <motion.div
      key="whatsapp-gate-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.35, ease: 'easeInOut' } }}
      className="fixed inset-0 z-[95] flex items-center justify-center bg-canvas/82 px-4 py-6 backdrop-blur-lg"
      role="dialog"
      aria-modal="true"
      aria-labelledby="wa-gate-title"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: -12 }}
        transition={{ duration: 0.45, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-primary/45 bg-surface/95 p-6 shadow-[0_32px_90px_rgba(0,0,0,0.75)] sm:p-9"
      >
        {/* Subtle top champagne hairline */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-primary to-transparent"
        />

        {/* Top Bar: OS Logo + Language Toggle */}
        <div className="flex items-center justify-between gap-4 border-b border-tertiary/80 pb-5">
          <div className="flex items-center gap-3">
            <img
              src="/brand/os-logo-mark.png"
              alt="OS Group"
              width={78}
              height={32}
              className="h-7 w-auto object-contain"
            />
            <span className="hidden border-s border-tertiary ps-3 font-mono text-[10px] tracking-[0.16em] text-primary uppercase sm:inline-block">
              {locale === 'en' ? 'ADVISORY GATEWAY' : 'بوابة الاستشارات'}
            </span>
          </div>

          <button
            type="button"
            onClick={onToggleLocale}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-tertiary bg-canvas/80 px-2.5 py-1.5 font-mono text-[11px] font-medium text-ink-secondary transition-colors hover:border-primary/60 hover:text-primary"
          >
            <Globe className="h-3.5 w-3.5 text-primary" />
            <span>{locale === 'en' ? 'AR' : 'EN'}</span>
          </button>
        </div>

        {/* Main Message */}
        <div className="mt-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/35 bg-primary/10 px-3 py-1 font-mono text-[10px] tracking-[0.14em] text-primary uppercase">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>
              {locale === 'en' ? 'DIRECT CREDIT CONSULTATION' : 'استشارة مالية مباشرة'}
            </span>
          </div>

          <h2
            id="wa-gate-title"
            className="mt-4 font-display text-2xl leading-[1.2] font-semibold tracking-tight text-ink sm:text-3xl"
          >
            {locale === 'en'
              ? 'Connect on WhatsApp to Request Your Financial Consultation'
              : 'تواصل معنا عبر واتساب لطلب استشارة مالية قبل دخول الموقع'}
          </h2>

          <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
            {locale === 'en'
              ? 'Speak directly with an OS Group financial advisor to evaluate your financing eligibility, then continue exploring our full services.'
              : 'تواصل مباشرة مع مستشار ائتمان من فريق OS Group عبر واتساب لتقييم طلبك التمويلي، وسيفتح لك تصفح الموقع بالكامل فور الضغط.'}
          </p>
        </div>

        {/* Quick Topic Selector */}
        <div className="mt-6">
          <div className="mb-2.5 font-mono text-[10px] tracking-[0.16em] text-ink-muted uppercase">
            {locale === 'en' ? 'SELECT CONSULTATION TYPE' : 'اختر نوع الاستشارة'}
          </div>
          <div className="grid grid-cols-3 gap-2">
            {GATE_TOPICS.map((item) => {
              const active = item.id === selectedTopicId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedTopicId(item.id)}
                  className={`cursor-pointer rounded-xl border px-2.5 py-2.5 text-center text-xs font-medium transition-all ${
                    active
                      ? 'border-primary bg-primary/15 text-primary'
                      : 'border-tertiary bg-canvas/70 text-ink-secondary hover:border-primary/40 hover:text-ink'
                  }`}
                >
                  {item.label[locale]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Mandatory WhatsApp CTA Button (only way to unlock site) */}
        <div className="mt-7">
          <motion.a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onUnlock}
            whileHover={{ scale: 1.025 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 380, damping: 24 }}
            className="flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-xl bg-primary px-6 py-4 text-sm font-semibold text-canvas shadow-[0_12px_30px_rgba(212,175,115,0.24)] transition-colors hover:bg-primary-light"
          >
            <MessageSquare className="h-4 w-4 shrink-0" />
            <span>
              {locale === 'en'
                ? 'Request Financial Consultation on WhatsApp'
                : 'تواصل معنا عبر واتساب لطلب استشارة مالية'}
            </span>
            <ArrowUpRight className="h-4 w-4 shrink-0" />
          </motion.a>
        </div>

        {/* Footer Info Strip */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-tertiary/70 pt-4 font-mono text-[10px] text-ink-muted">
          <span dir="ltr">{CONTACT_DETAILS.phoneDisplay}</span>
          <span>
            {locale === 'en'
              ? 'REQUIRED STEP TO ENTER PLATFORM'
              : 'خطوة مطلوبة لدخول وتصفح الموقع'}
          </span>
        </div>
      </motion.div>
    </motion.div>
  );
});

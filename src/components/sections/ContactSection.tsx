import { memo, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  CheckCircle2,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Send,
} from 'lucide-react';
import type { Locale } from '../../types/content';
import { CONTACT_DETAILS, SERVICES, UI_COPY, buildGmailComposeUrl, buildWhatsAppUrl, pickText } from '../../data/siteContent';
import { MagneticButton } from '../ui/MagneticButton';

interface ContactSectionProps {
  locale: Locale;
}

export const ContactSection = memo(function ContactSection({
  locale,
}: ContactSectionProps) {
  const [company, setCompany] = useState('');
  const [fullName, setFullName] = useState('');
  const [contactInfo, setContactInfo] = useState('');
  const [facilityType, setFacilityType] = useState(pickText(SERVICES[0].title, locale));
  const [message, setMessage] = useState('');
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  useEffect(() => {
    setFacilityType(pickText(SERVICES[0].title, locale));
  }, [locale]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!company.trim() || !fullName.trim() || !contactInfo.trim()) return;

    const compiledText =
      locale === 'en'
        ? `Hello OS Group Financial Consulting,\nCompany: ${company}\nName: ${fullName}\nContact: ${contactInfo}\nService: ${facilityType}${
            message.trim() ? `\nDetails: ${message.trim()}` : ''
          }`
        : `مرحبًا فريق OS Group للاستشارات المالية،\nالشركة: ${company}\nالاسم: ${fullName}\nبيانات التواصل: ${contactInfo}\nالخدمة المطلوبة: ${facilityType}${
            message.trim() ? `\nالتفاصيل: ${message.trim()}` : ''
          }`;

    const url = `https://wa.me/${CONTACT_DETAILS.whatsappNumber}?text=${encodeURIComponent(compiledText)}`;
    setSubmittedUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const whatsappDirectUrl = buildWhatsAppUrl(locale, facilityType);

  return (
    <section
      id="contact"
      className="relative z-10 py-24 sm:py-28 lg:py-32"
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
            {pickText(UI_COPY.contact.tag, locale)}
          </span>
          <h2 className="mt-4 font-display text-3xl leading-[1.16] font-semibold tracking-tight text-ink sm:text-4xl">
            {pickText(UI_COPY.contact.heading, locale)}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-ink-secondary sm:text-base">
            {pickText(UI_COPY.contact.subhead, locale)}
          </p>
        </motion.div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Left Column: Sole Headquarters Interactive Map + Direct Channels */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="space-y-5 lg:col-span-5"
          >
            {/* Interactive Animated Vector Map for Sole HQ (6th of October City) */}
            <div className="overflow-hidden rounded-2xl border border-tertiary bg-surface/85 backdrop-blur-sm">
              <div className="flex items-center justify-between border-b border-tertiary bg-neutral/80 px-4 py-3">
                <span className="flex items-center gap-2 font-mono text-[11px] text-primary uppercase">
                  <MapPin className="h-3.5 w-3.5" />
                  <span>
                    {locale === 'en' ? 'HEADQUARTERS // 6TH OF OCTOBER' : 'المقر الرئيسي // 6 أكتوبر'}
                  </span>
                </span>
                <a
                  href={CONTACT_DETAILS.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-[10px] text-ink-secondary transition-colors hover:text-primary"
                >
                  <span>{locale === 'en' ? 'GOOGLE MAPS' : 'خرائط جوجل'}</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </div>

              <a
                href={CONTACT_DETAILS.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block h-64 w-full overflow-hidden bg-[#171717]"
                aria-label={pickText(CONTACT_DETAILS.officeAddress, locale)}
              >
                <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="h-full w-full" aria-hidden="true">
                  <defs>
                    <pattern id="contact-grid" width="10" height="10" patternUnits="userSpaceOnUse">
                      <path d="M 10 0 L 0 0 0 10" fill="none" stroke="#292929" strokeWidth="0.3" />
                    </pattern>
                  </defs>
                  <rect width="100" height="100" fill="url(#contact-grid)" />
                  {/* 6th of October urban corridor axes */}
                  <path d="M 10 78 Q 42 54 90 28" fill="none" stroke="#383838" strokeWidth="1.2" />
                  <path d="M 18 28 Q 50 48 86 72" fill="none" stroke="#303030" strokeWidth="0.9" />
                  <path d="M 50 10 L 50 90" fill="none" stroke="#2A2A2A" strokeWidth="0.8" />
                  <circle cx="50" cy="44" r="14" fill="none" stroke="#886239" strokeWidth="0.45" strokeDasharray="2 2" />
                </svg>

                {/* Sole HQ Pulsing Beacon */}
                <div
                  style={{ left: '50%', top: '44%' }}
                  className="absolute -translate-x-1/2 -translate-y-1/2"
                >
                  <motion.span
                    animate={{ scale: [1, 2.3, 1], opacity: [0.65, 0, 0.65] }}
                    transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                    className="absolute inset-0 -m-2.5 rounded-full border border-primary bg-primary/20"
                  />
                  <span className="relative flex h-5 w-5 items-center justify-center rounded-full border-2 border-canvas bg-primary shadow-[0_0_20px_rgba(212,175,115,0.65)] transition-transform group-hover:scale-110">
                    <span className="h-1.5 w-1.5 rounded-full bg-canvas" />
                  </span>
                </div>

                {/* Address Overlay Card */}
                <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-3 rounded-xl border border-tertiary bg-canvas/92 p-3.5 backdrop-blur-md transition-colors group-hover:border-primary/60">
                  <div>
                    <div className="font-display text-xs font-semibold text-primary">
                      {locale === 'en'
                        ? 'OS Group — Headquarters (Sole Branch)'
                        : 'مجموعة OS — المقر الرئيسي (المقر الوحيد)'}
                    </div>
                    <div className="mt-0.5 text-[11px] text-ink-secondary">
                      {pickText(CONTACT_DETAILS.officeAddress, locale)}
                    </div>
                  </div>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-tertiary bg-surface text-primary transition-colors group-hover:bg-primary group-hover:text-canvas">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </a>
            </div>

            {/* Direct WhatsApp + Phone + Email */}
            <div className="grid gap-3 sm:grid-cols-2">
              <a
                href={whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3.5 text-sm font-semibold text-canvas transition-all duration-200 hover:scale-[1.02] hover:bg-primary-light active:scale-[0.98] sm:col-span-2"
              >
                <MessageSquare className="h-4 w-4" />
                <span>{pickText(UI_COPY.contact.whatsappCta, locale)}</span>
              </a>

              <a
                href={buildGmailComposeUrl(locale)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 rounded-xl border border-tertiary bg-surface/80 px-4 py-3 text-xs text-ink-secondary transition-colors hover:border-primary/60 hover:text-ink"
              >
                <Mail className="h-4 w-4 shrink-0 text-primary" />
                <span className="truncate">{CONTACT_DETAILS.email}</span>
              </a>

              <a
                href={`tel:${CONTACT_DETAILS.phoneTel}`}
                className="flex items-center gap-2.5 rounded-xl border border-tertiary bg-surface/80 px-4 py-3 font-mono text-xs tabular-nums text-ink-secondary transition-colors hover:border-primary/60 hover:text-ink"
                dir="ltr"
              >
                <Phone className="h-4 w-4 shrink-0 text-primary" />
                <span>{CONTACT_DETAILS.phoneDisplay}</span>
              </a>

              <a
                href={CONTACT_DETAILS.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-tertiary bg-surface/80 px-4 py-3 text-xs text-ink-secondary transition-colors hover:border-primary/60 hover:text-ink sm:col-span-2"
              >
                <span className="flex items-center gap-2.5 truncate">
                  <MapPin className="h-4 w-4 shrink-0 text-primary" />
                  <span className="truncate">{pickText(CONTACT_DETAILS.officeAddress, locale)}</span>
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-ink-muted" />
              </a>
            </div>
          </motion.div>

          {/* Right Column: Financial Consultation Form redirecting cleanly to WhatsApp */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <div className="rounded-2xl border border-tertiary bg-surface/85 p-6 backdrop-blur-sm sm:p-8">
              {submittedUrl ? (
                <div className="py-12 text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-primary/50 bg-primary/15 text-primary">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-semibold text-ink">
                    {locale === 'en'
                      ? 'Consultation Details Ready for WhatsApp'
                      : 'تم تجهيز طلب الاستشارة للتحويل إلى واتساب'}
                  </h3>
                  <p className="mx-auto mt-2 max-w-md text-sm text-ink-secondary">
                    {locale === 'en'
                      ? `Thank you, ${fullName}. If WhatsApp did not open automatically, click the button below to send your request directly to ${CONTACT_DETAILS.phoneDisplay}.`
                      : `شكرًا لك ${fullName}. إذا لم يفتح واتساب تلقائيًا، اضغط على الزر بالأسفل لإرسال طلبك مباشرة على رقم ${CONTACT_DETAILS.phoneDisplay}.`}
                  </p>
                  <div className="mt-6 flex flex-wrap justify-center gap-3">
                    <MagneticButton variant="primary" href={submittedUrl}>
                      <MessageSquare className="h-4 w-4" />
                      <span>{locale === 'en' ? 'Open WhatsApp Now' : 'افتح واتساب الآن'}</span>
                    </MagneticButton>
                    <MagneticButton variant="outlined" onClick={() => setSubmittedUrl(null)}>
                      {locale === 'en' ? 'Edit Inquiry' : 'تعديل الطلب'}
                    </MagneticButton>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label className="mb-2 block font-mono text-[11px] tracking-[0.12em] text-ink-secondary uppercase">
                        {locale === 'en' ? 'Company Name *' : 'اسم الشركة *'}
                      </label>
                      <input
                        type="text"
                        required
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder={locale === 'en' ? 'Your company name' : 'اسم الشركة أو النشاط'}
                        className="w-full rounded-lg border border-tertiary bg-canvas/90 px-4 py-3 text-sm text-ink placeholder:text-ink-muted/60 focus:border-primary focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="mb-2 block font-mono text-[11px] tracking-[0.12em] text-ink-secondary uppercase">
                        {locale === 'en' ? 'Full Name *' : 'الاسم الكامل *'}
                      </label>
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder={locale === 'en' ? 'Your name & title' : 'الاسم والمنصب'}
                        className="w-full rounded-lg border border-tertiary bg-canvas/90 px-4 py-3 text-sm text-ink placeholder:text-ink-muted/60 focus:border-primary focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label className="mb-2 block font-mono text-[11px] tracking-[0.12em] text-ink-secondary uppercase">
                        {locale === 'en' ? 'Phone or Email *' : 'رقم الهاتف أو البريد *'}
                      </label>
                      <input
                        type="text"
                        required
                        value={contactInfo}
                        onChange={(e) => setContactInfo(e.target.value)}
                        placeholder="010... / name@company.com"
                        className="w-full rounded-lg border border-tertiary bg-canvas/90 px-4 py-3 text-sm text-ink placeholder:text-ink-muted/60 focus:border-primary focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="mb-2 block font-mono text-[11px] tracking-[0.12em] text-ink-secondary uppercase">
                        {locale === 'en' ? 'Service Needed' : 'الخدمة المطلوبة'}
                      </label>
                      <select
                        value={facilityType}
                        onChange={(e) => setFacilityType(e.target.value)}
                        className="w-full rounded-lg border border-tertiary bg-canvas/90 px-4 py-3 text-sm text-ink focus:border-primary focus:outline-none"
                      >
                        {SERVICES.map((s) => {
                          const title = pickText(s.title, locale);
                          return (
                            <option key={s.id} value={title}>
                              {title}
                            </option>
                          );
                        })}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block font-mono text-[11px] tracking-[0.12em] text-ink-secondary uppercase">
                      {locale === 'en' ? 'Financing Details' : 'تفاصيل التمويل المطلوب'}
                    </label>
                    <textarea
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={
                        locale === 'en'
                          ? 'Briefly describe your target financing amount and objective...'
                          : 'اكتب نبذة مختصرة عن قيمة التمويل المطلوبة والغرض منه...'
                      }
                      className="w-full resize-none rounded-lg border border-tertiary bg-canvas/90 px-4 py-3 text-sm text-ink placeholder:text-ink-muted/60 focus:border-primary focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <span className="font-mono text-[11px] text-ink-muted">
                      {locale === 'en'
                        ? 'DIRECT WHATSAPP CONSULTATION DESK'
                        : 'تحويل مباشر على واتساب الشركة'}
                    </span>

                    <MagneticButton type="submit" variant="primary" className="px-7 py-3.5">
                      <span>
                        {locale === 'en' ? 'Request Consultation via WhatsApp' : 'اطلب استشارة مالية عبر واتساب'}
                      </span>
                      <Send className="h-4 w-4" />
                    </MagneticButton>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
});

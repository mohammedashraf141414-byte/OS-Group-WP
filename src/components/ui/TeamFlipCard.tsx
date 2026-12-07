import { memo, useState } from 'react';
import { motion } from 'framer-motion';
import { Award, RotateCw } from 'lucide-react';
import type { Locale, TeamMember } from '../../types/content';
import { pickText } from '../../data/siteContent';

interface TeamFlipCardProps {
  member: TeamMember;
  locale: Locale;
  index: number;
  featured?: boolean;
}

export const TeamFlipCard = memo(function TeamFlipCard({
  member,
  locale,
  index,
  featured = false,
}: TeamFlipCardProps) {
  const [flipped, setFlipped] = useState(false);

  const toggleFlip = () => setFlipped((prev) => !prev);

  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      style={{ perspective: 1400 }}
      className={
        featured
          ? 'mx-auto h-[370px] w-full max-w-[290px] sm:h-[390px] sm:max-w-[310px]'
          : 'mx-auto h-[335px] w-full max-w-[270px] sm:h-[350px] sm:max-w-none'
      }
    >
      <motion.div
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformStyle: 'preserve-3d' }}
        onClick={toggleFlip}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            toggleFlip();
          }
        }}
        role="button"
        tabIndex={0}
        aria-pressed={flipped}
        aria-label={`${pickText(member.name, locale)} — ${
          flipped
            ? locale === 'en'
              ? 'Flip to portrait'
              : 'العودة للصورة'
            : locale === 'en'
            ? 'Flip for biography and achievements'
            : 'عرض النبذة والإنجازات'
        }`}
        className="relative h-full w-full cursor-pointer select-none focus:outline-none"
      >
        {/* FRONT FACE: Portrait + Bottom Third Name & Title */}
        <div
          style={{ backfaceVisibility: 'hidden' }}
          className={`group absolute inset-0 overflow-hidden rounded-2xl border bg-surface transition-colors ${
            featured
              ? 'border-primary/75 shadow-[0_28px_70px_rgba(212,175,115,0.16)] ring-1 ring-primary/25 hover:border-primary'
              : 'border-tertiary shadow-[0_20px_50px_rgba(0,0,0,0.45)] hover:border-primary/70'
          }`}
        >
          <img
            src={member.image}
            alt={pickText(member.name, locale)}
            width={640}
            height={857}
            className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />

          {/* Top Featured Badge for Chairman / CEO */}
          {featured && member.badge && (
            <div className="absolute top-3 start-3 inline-flex max-w-[78%] items-center gap-1 rounded-full border border-primary/60 bg-canvas/85 px-2.5 py-0.5 backdrop-blur-md">
              <Award className="h-3 w-3 shrink-0 text-primary" />
              <span className="truncate font-mono text-[9px] font-medium tracking-[0.08em] text-primary uppercase">
                {pickText(member.badge, locale)}
              </span>
            </div>
          )}

          {/* Top-right Flip Cue */}
          <span
            className={`absolute top-3 end-3 flex h-7 w-7 items-center justify-center rounded-full border backdrop-blur-sm transition-transform duration-300 group-hover:rotate-90 ${
              featured
                ? 'border-primary/60 bg-primary/15 text-primary'
                : 'border-tertiary/80 bg-canvas/70 text-primary'
            }`}
          >
            <RotateCw className="h-3 w-3" />
          </span>

          {/* Bottom 1/3 Dark Scrim holding Name + Title */}
          <div className="absolute inset-x-0 bottom-0 flex h-[34%] flex-col justify-end bg-gradient-to-t from-canvas via-canvas/90 to-transparent px-4 pb-4 pt-6">
            {featured && <div className="mb-1.5 h-[2px] w-8 bg-primary" />}
            <h3
              className={`font-display font-semibold tracking-tight text-ink ${
                featured ? 'text-xl' : 'text-lg'
              }`}
            >
              {pickText(member.name, locale)}
            </h3>
            <p className="mt-0.5 line-clamp-2 text-[11px] font-medium text-primary sm:text-xs">
              {pickText(member.role, locale)}
            </p>
          </div>
        </div>

        {/* BACK FACE: Bio & Achievements */}
        <div
          style={{
            backfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
          }}
          className={`absolute inset-0 flex flex-col justify-between overflow-y-auto rounded-2xl border bg-surface/95 p-4 backdrop-blur-md sm:p-5 ${
            featured
              ? 'border-primary shadow-[0_24px_60px_rgba(212,175,115,0.18)] ring-1 ring-primary/30'
              : 'border-primary/60 shadow-[0_20px_50px_rgba(0,0,0,0.55)]'
          }`}
        >
          <div>
            <div className="flex items-start justify-between gap-2 border-b border-tertiary pb-2.5">
              <div className="min-w-0">
                <h3
                  className={`truncate font-display font-semibold text-ink ${
                    featured ? 'text-base sm:text-lg' : 'text-base'
                  }`}
                >
                  {pickText(member.name, locale)}
                </h3>
                <p className="mt-0.5 text-[11px] font-medium text-primary">
                  {pickText(member.role, locale)}
                </p>
              </div>
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-tertiary bg-canvas text-ink-muted">
                <RotateCw className="h-3 w-3" />
              </span>
            </div>

            <p className="mt-2.5 text-[11px] leading-relaxed text-ink-secondary sm:text-xs">
              {pickText(member.bio, locale)}
            </p>

            <div className="mt-3">
              <div className="font-mono text-[9px] tracking-[0.14em] text-primary uppercase">
                {locale === 'en' ? 'KEY ACHIEVEMENTS' : 'أبرز الإنجازات في الشركة'}
              </div>
              <ul className="mt-1.5 space-y-1.5">
                {member.achievements[locale].map((ach, i) => (
                  <li key={i} className="flex items-start gap-1.5 text-[11px] leading-snug text-ink">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-primary" />
                    <span>{ach}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-2 flex items-center justify-between gap-2 border-t border-tertiary/70 pt-2.5 font-mono text-[9px] text-ink-muted uppercase">
            <span className="truncate">{pickText(member.credential, locale)}</span>
            <span className="shrink-0 text-primary">
              {locale === 'en' ? 'Flip Back' : 'عودة'}
            </span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
});

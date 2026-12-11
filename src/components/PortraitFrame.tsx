import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { User } from 'lucide-react';
import { profileData } from '../data/profile';
import { DURATION, EASE_EDITORIAL, imageClipReveal } from '../motion/presets';

interface PortraitFrameProps {
  caption?: string;
  variant?: 'hero' | 'about';
}

export function PortraitFrame({
  caption = profileData.portraitCaption,
  variant = 'hero',
}: PortraitFrameProps) {
  const [hasError, setHasError] = useState(false);
  const prefersReduced = useReducedMotion();

  return (
    <figure className="group relative w-full">
      <motion.div
        variants={imageClipReveal}
        initial={prefersReduced ? 'visible' : 'hidden'}
        animate="visible"
        custom={0.14}
        className={`relative w-full overflow-hidden border border-[#12263F]/20 bg-[#12263F] ${
          variant === 'hero' ? 'aspect-[4/5] max-h-[540px]' : 'aspect-[4/5]'
        }`}
      >
        {hasError ? (
          <div className="flex h-full w-full flex-col items-center justify-center p-8 text-center text-[#F4F6F9]">
            <User className="h-10 w-10 text-[#D68D66] mb-4" strokeWidth={1.5} />
            <p className="font-serif text-xl font-medium">{profileData.fullName}</p>
            <p className="mt-2 text-xs text-[#F4F6F9]/75">{profileData.primaryDesignation}</p>
          </div>
        ) : (
          <>
            <motion.img
              initial={prefersReduced ? false : { scale: 1.05, opacity: 0.85 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: DURATION.line, ease: EASE_EDITORIAL }}
              src={profileData.portraitUrl}
              alt={profileData.portraitAlt}
              referrerPolicy="no-referrer"
              loading="eager"
              onError={() => setHasError(true)}
              className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.015]"
            />
            {!prefersReduced && (
              <motion.div
                aria-hidden="true"
                initial={{ x: '-110%', opacity: 0.4 }}
                animate={{ x: '130%', opacity: 0 }}
                transition={{ duration: 1.15, delay: 0.3, ease: EASE_EDITORIAL }}
                className="pointer-events-none absolute inset-y-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-[#F4F6F9]/25 to-transparent"
              />
            )}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-[#12263F]/15"
            />
          </>
        )}
      </motion.div>

      <motion.figcaption
        initial={prefersReduced ? false : { opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: DURATION.base, delay: 0.25, ease: EASE_EDITORIAL }}
        className="mt-3 flex items-center justify-between text-xs text-[#556272]"
      >
        <span>{caption}</span>
        <span className="font-mono text-[11px] text-[#556272]/85">
          {profileData.primaryInstitution.split('(')[0].trim()}
        </span>
      </motion.figcaption>
    </figure>
  );
}

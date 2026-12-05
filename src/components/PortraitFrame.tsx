import { useState } from 'react';
import { motion } from 'motion/react';
import { User } from 'lucide-react';
import { profileData } from '../data/profile';

interface PortraitFrameProps {
  caption?: string;
  variant?: 'hero' | 'about';
}

export function PortraitFrame({
  caption = profileData.portraitCaption,
  variant = 'hero',
}: PortraitFrameProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <figure className="relative w-full">
      <div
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
          <motion.img
            initial={{ scale: 1.04, opacity: 0.85 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            src={profileData.portraitUrl}
            alt={profileData.portraitAlt}
            referrerPolicy="no-referrer"
            loading="eager"
            onError={() => setHasError(true)}
            className="h-full w-full object-cover object-top"
          />
        )}
      </div>

      <figcaption className="mt-3 flex items-center justify-between text-xs text-[#556272]">
        <span>{caption}</span>
        <span className="font-mono text-[11px] text-[#556272]/85">
          {profileData.primaryInstitution.split('(')[0].trim()}
        </span>
      </figcaption>
    </figure>
  );
}

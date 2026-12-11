import { useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { BookOpen } from 'lucide-react';
import { useIsMobileViewport } from '../hooks/useIsMobileViewport';
import { DURATION, EASE_EDITORIAL, VIEWPORT_ONCE, imageClipReveal } from '../motion/presets';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  aspectClass?: string;
  priority?: boolean;
  parallax?: boolean;
}

export function EditorialImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  aspectClass = 'aspect-[4/3]',
  priority = false,
  parallax = true,
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const frameRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const isMobile = useIsMobileViewport();
  const enableParallax = parallax && !prefersReduced && !isMobile;

  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ['start end', 'end start'],
  });
  const imageY = useTransform(
    scrollYProgress,
    [0, 1],
    enableParallax ? [-14, 14] : [0, 0]
  );

  if (hasError) {
    return (
      <div
        className={`${aspectClass} ${className} relative flex flex-col items-center justify-center bg-[#E6ECF2] border border-[#12263F]/15 p-6 text-center`}
        role="img"
        aria-label={alt}
      >
        <BookOpen className="h-7 w-7 text-[#12263F]/60 mb-3" strokeWidth={1.5} />
        <p className="font-serif text-sm text-[#12263F] max-w-xs">{alt}</p>
      </div>
    );
  }

  return (
    <motion.div
      ref={frameRef}
      variants={imageClipReveal}
      initial={prefersReduced ? 'visible' : 'hidden'}
      whileInView="visible"
      viewport={VIEWPORT_ONCE.early}
      className={`${aspectClass} relative overflow-hidden bg-[#E6ECF2] ${className}`}
    >
      <motion.img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading={priority ? 'eager' : 'lazy'}
        onLoad={() => setIsLoaded(true)}
        onError={() => setHasError(true)}
        style={{ y: imageY, scale: enableParallax ? 1.08 : undefined }}
        initial={prefersReduced ? false : { opacity: 0.72 }}
        animate={{ opacity: isLoaded ? 1 : 0.78 }}
        transition={{ duration: DURATION.slow, ease: EASE_EDITORIAL }}
        className={`h-full w-full object-cover transition-transform duration-500 ease-out ${imgClassName}`}
      />
      {/* Subtle archival paper vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-[#12263F]/10"
      />
    </motion.div>
  );
}

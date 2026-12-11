import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUp } from 'lucide-react';
import { DURATION, EASE_EDITORIAL } from '../motion/presets';

export function MobileScrollToTop() {
  const [visible, setVisible] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 320);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={scrollToTop}
          aria-label="Scroll back to top"
          initial={{ opacity: 0, y: 12, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 10, scale: 0.92 }}
          whileTap={{ scale: 0.94 }}
          transition={{ duration: DURATION.fast, ease: EASE_EDITORIAL }}
          className="fixed bottom-5 right-5 z-30 flex h-11 w-11 items-center justify-center border border-[#D68D66]/65 bg-[#12263F] text-[#F4F6F9] shadow-lg transition-colors hover:bg-[#98522E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B86B43] cursor-pointer lg:hidden"
        >
          <ArrowUp className="h-4 w-4" aria-hidden="true" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

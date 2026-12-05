import { motion, useScroll, useSpring } from 'motion/react';

export function ReadingProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <div
      aria-hidden="true"
      className="fixed left-0 right-0 top-16 z-30 h-[2px] bg-[#12263F]/10 pointer-events-none"
    >
      <motion.div
        className="h-full w-full origin-left bg-gradient-to-r from-[#12263F] via-[#B86B43] to-[#D68D66]"
        style={{ scaleX }}
      />
    </div>
  );
}

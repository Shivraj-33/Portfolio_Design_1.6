import { useEffect, useRef, useState } from 'react';
import { animate, useInView, useReducedMotion } from 'motion/react';
import { EASE_EDITORIAL } from '../motion/presets';

interface AnimatedCounterProps {
  value: number;
  duration?: number;
  suffix?: string;
}

export function AnimatedCounter({
  value,
  duration = 1.25,
  suffix = '',
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });
  const prefersReduced = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(prefersReduced ? value : 0);

  useEffect(() => {
    if (prefersReduced) {
      setDisplayValue(value);
      return;
    }
    if (!inView) return;

    const controls = animate(0, value, {
      duration,
      ease: EASE_EDITORIAL,
      onUpdate: (latest) => {
        setDisplayValue(Math.round(latest));
      },
    });

    return () => controls.stop();
  }, [duration, inView, prefersReduced, value]);

  return (
    <span ref={ref} className="inline-block tabular-nums">
      {displayValue}
      {suffix}
    </span>
  );
}

interface AnimatedMetricTextProps {
  text: string;
  duration?: number;
}

/**
 * Splits strings like "24+ Years" or "8 Books · 35+ Papers" into animated
 * numeric segments and static text segments while preserving exact final copy.
 */
export function AnimatedMetricText({ text, duration = 1.3 }: AnimatedMetricTextProps) {
  const parts = text.split(/(\d+)/g);

  return (
    <>
      {parts.map((part, idx) => {
        if (/^\d+$/.test(part)) {
          return (
            <AnimatedCounter
              key={`${idx}-${part}`}
              value={Number(part)}
              duration={duration}
            />
          );
        }
        return <span key={`${idx}-${part}`}>{part}</span>;
      })}
    </>
  );
}

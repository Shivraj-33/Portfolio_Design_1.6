import { motion } from 'motion/react';
import { educationTimeline } from '../data/education';

interface EducationTimelineProps {
  limit?: number;
}

export function EducationTimeline({ limit }: EducationTimelineProps) {
  const items = limit ? educationTimeline.slice(0, limit) : educationTimeline;

  return (
    <div className="divide-y divide-[#12263F]/15 border-y border-[#12263F]/15">
      {items.map((item, idx) => (
        <motion.article
          key={item.id}
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.35, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 gap-4 py-7 sm:py-8 lg:grid-cols-12 lg:gap-8"
        >
          <div className="lg:col-span-3">
            <p className="font-mono text-sm font-medium text-[#98522E] tabular-nums">
              {item.period}
            </p>
            <p className="mt-1 text-xs uppercase tracking-[0.12em] text-[#556272]">
              {item.specialization}
            </p>
          </div>

          <div className="lg:col-span-9">
            <h3 className="font-serif text-2xl font-semibold text-[#12263F]">
              {item.degree}
            </h3>
            <p className="mt-1 text-sm font-medium text-[#556272]">{item.institution}</p>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#1A202C]/85">
              {item.description}
            </p>

            {item.milestones.length > 0 && (
              <ul className="mt-4 flex flex-col gap-1.5 text-xs text-[#556272]">
                {item.milestones.map((milestone) => (
                  <li key={milestone} className="flex items-start gap-2">
                    <span aria-hidden="true" className="text-[#B86B43]">
                      —
                    </span>
                    <span>{milestone}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </motion.article>
      ))}
    </div>
  );
}

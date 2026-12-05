import { phdGuidanceRecords } from '../data/experience';

interface GuidanceSectionProps {
  variant?: 'light' | 'dark';
}

export function GuidanceSection({ variant = 'light' }: GuidanceSectionProps) {
  const completed = phdGuidanceRecords.filter((item) => item.status === 'Completed');
  const ongoing = phdGuidanceRecords.filter((item) => item.status === 'Ongoing');
  const isDark = variant === 'dark';

  return (
    <div className="space-y-8">
      <div
        className={`border p-6 sm:p-8 ${
          isDark
            ? 'border-[#F4F6F9]/15 bg-[#0B1829] text-[#F4F6F9]'
            : 'border-[#12263F]/15 bg-[#12263F] text-[#F4F6F9]'
        }`}
      >
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8">
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#D68D66]">
              Faculty of Commerce &amp; Management · Approved Ph.D. Guide
            </p>
            <h3 className="mt-2 font-serif text-2xl sm:text-3xl font-semibold">
              Doctoral Research Supervision &amp; Mentorship
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#F4F6F9]/80 max-w-2xl">
              Supervising doctoral dissertations across Banking &amp; Finance, Accountancy,
              Financial Management, and Foreign Trade, fostering rigorous empirical inquiry and
              peer-reviewed scholarly publishing.
            </p>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <p className="text-xs uppercase tracking-wider text-[#D68D66]">Authorized Domains</p>
            <p className="mt-1.5 text-sm text-[#F4F6F9]/90">
              Banking &amp; Finance · Accountancy · Financial Management · Foreign Trade
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        {/* Completed Supervision */}
        <section aria-labelledby="completed-guidance-heading">
          <div
            className={`flex items-baseline justify-between border-b pb-3 ${
              isDark ? 'border-[#F4F6F9]/20' : 'border-[#12263F]/15'
            }`}
          >
            <h4
              id="completed-guidance-heading"
              className={`font-serif text-xl sm:text-2xl font-semibold ${
                isDark ? 'text-[#F4F6F9]' : 'text-[#12263F]'
              }`}
            >
              Completed Ph.D. Guidance
            </h4>
            <span
              className={`font-mono text-xs tabular-nums ${
                isDark ? 'text-[#D68D66]' : 'text-[#98522E]'
              }`}
            >
              {completed.length} Awarded
            </span>
          </div>

          <div
            className={`mt-4 divide-y border-b ${
              isDark
                ? 'divide-[#F4F6F9]/12 border-[#F4F6F9]/12'
                : 'divide-[#12263F]/12 border-[#12263F]/12 bg-white border-x'
            }`}
          >
            {completed.map((item) => (
              <article
                key={item.id}
                className={isDark ? 'py-5' : 'p-5 sm:p-6'}
              >
                <p
                  className={`text-xs font-mono tabular-nums ${
                    isDark ? 'text-[#D68D66]' : 'text-[#98522E]'
                  }`}
                >
                  Completed · {item.researchArea} · {item.yearOrStage}
                </p>
                <h5
                  className={`mt-2 font-serif text-xl font-semibold ${
                    isDark ? 'text-[#F4F6F9]' : 'text-[#12263F]'
                  }`}
                >
                  {item.topic}
                </h5>
                <p
                  className={`mt-2 text-xs ${
                    isDark ? 'text-[#F4F6F9]/75' : 'text-[#556272]'
                  }`}
                >
                  {item.scholarName} · {item.university}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Ongoing Supervision */}
        <section aria-labelledby="ongoing-guidance-heading">
          <div
            className={`flex items-baseline justify-between border-b pb-3 ${
              isDark ? 'border-[#F4F6F9]/20' : 'border-[#12263F]/15'
            }`}
          >
            <h4
              id="ongoing-guidance-heading"
              className={`font-serif text-xl sm:text-2xl font-semibold ${
                isDark ? 'text-[#F4F6F9]' : 'text-[#12263F]'
              }`}
            >
              Ongoing Doctoral Supervision
            </h4>
            <span
              className={`font-mono text-xs tabular-nums ${
                isDark ? 'text-[#F4F6F9]/75' : 'text-[#556272]'
              }`}
            >
              {ongoing.length} In Progress
            </span>
          </div>

          <div
            className={`mt-4 divide-y border-b ${
              isDark
                ? 'divide-[#F4F6F9]/12 border-[#F4F6F9]/12'
                : 'divide-[#12263F]/12 border-[#12263F]/12 bg-[#FAFBFD] border-x'
            }`}
          >
            {ongoing.map((item) => (
              <article
                key={item.id}
                className={isDark ? 'py-5' : 'p-5 sm:p-6'}
              >
                <p
                  className={`text-xs font-mono tabular-nums ${
                    isDark ? 'text-[#D68D66]' : 'text-[#556272]'
                  }`}
                >
                  Ongoing · {item.researchArea} · {item.yearOrStage}
                </p>
                <h5
                  className={`mt-2 font-serif text-xl font-semibold ${
                    isDark ? 'text-[#F4F6F9]' : 'text-[#12263F]'
                  }`}
                >
                  {item.topic}
                </h5>
                <p
                  className={`mt-2 text-xs ${
                    isDark ? 'text-[#F4F6F9]/75' : 'text-[#556272]'
                  }`}
                >
                  {item.scholarName} · {item.university}
                </p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

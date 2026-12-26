import { FadeIn } from './FadeIn';
import { PORTFOLIO } from '../data/portfolio';

export function IndustryResearchSection() {
  return (
    <section
      id="research"
      className="bg-white text-[#050505] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <FadeIn>
          <div className="grid grid-cols-1 gap-8 border-b border-zinc-200 pb-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-6">
              <h2 className="font-display text-[clamp(2.25rem,5vw,3.75rem)] font-extrabold tracking-[-0.03em] leading-[1.05] text-[#050505]">
                {PORTFOLIO.industryResearch.heading}
              </h2>
            </div>

            <div className="lg:col-span-6">
              <p className="text-base sm:text-lg leading-relaxed text-zinc-600">
                {PORTFOLIO.industryResearch.description}
              </p>
            </div>
          </div>
        </FadeIn>

        <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {PORTFOLIO.industryResearch.lenses.map((lens, index) => (
            <FadeIn key={lens.title} delayMs={index * 40}>
              <div className="border-t border-zinc-200 pt-5">
                <span className="font-mono text-xs font-medium tabular-nums text-gradient-accent-dark">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-2 font-display text-xl font-bold tracking-[-0.02em] text-[#050505]">
                  {lens.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                  {lens.detail}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn delayMs={180}>
          <div className="mt-14 grid grid-cols-1 gap-4 border-t border-zinc-200 pt-8 sm:grid-cols-3">
            {PORTFOLIO.industryResearch.takeaways.map((point) => (
              <p key={point} className="text-sm leading-relaxed text-zinc-600">
                {point}
              </p>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

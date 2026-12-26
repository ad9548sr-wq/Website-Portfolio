import { useEffect, useRef, useState } from 'react';
import { PORTFOLIO } from '../data/portfolio';
import { useReducedMotion } from '../hooks/useReducedMotion';

export function StackingHighlights() {
  const prefersReduced = useReducedMotion();
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [scales, setScales] = useState<number[]>(() =>
    PORTFOLIO.highlights.map(() => 1)
  );

  useEffect(() => {
    if (prefersReduced) {
      setScales(PORTFOLIO.highlights.map(() => 1));
      return;
    }

    let rafId = 0;

    const updateStackDepth = () => {
      const nextScales = PORTFOLIO.highlights.map((_, index) => {
        const nextCard = cardRefs.current[index + 1];
        if (!nextCard) return 1;

        const nextRect = nextCard.getBoundingClientRect();
        const stickyTop = 96 + (index + 1) * 24;
        const distance = nextRect.top - stickyTop;
        const range = 360;

        if (distance <= 0) {
          return 0.94;
        }
        if (distance >= range) {
          return 1;
        }
        const progress = 1 - distance / range;
        return Number((1 - progress * 0.06).toFixed(4));
      });

      setScales(nextScales);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateStackDepth);
    };

    updateStackDepth();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [prefersReduced]);

  return (
    <section
      id="highlights"
      className="relative bg-[#050505] text-white py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between border-b border-white/15 pb-8 mb-14 sm:mb-20">
          <h2 className="font-display text-[clamp(2.5rem,5.5vw,4.25rem)] font-extrabold tracking-[-0.03em] leading-[1.02] text-white">
            Highlights
          </h2>
          <p className="text-sm sm:text-base text-zinc-400">
            Selected outcomes across roles
          </p>
        </div>

        {/* Sticky stacking cards container — no overflow:hidden ancestors */}
        <div className="relative flex flex-col gap-10 sm:gap-14 pb-12 sm:pb-24">
          {PORTFOLIO.highlights.map((card, index) => {
            const isLight = card.theme === 'light';
            const topOffset = 88 + index * 22;

            return (
              <div
                key={card.id}
                id={card.id}
                ref={(el) => {
                  cardRefs.current[index] = el;
                }}
                style={{
                  top: prefersReduced ? undefined : `${topOffset}px`,
                  transform: prefersReduced
                    ? undefined
                    : `scale(${scales[index] ?? 1})`,
                  transformOrigin: 'top center',
                  zIndex: index + 1,
                }}
                className={`${
                  prefersReduced ? 'relative' : 'sticky'
                } rounded-3xl p-8 sm:p-12 lg:p-14 transition-transform duration-150 ease-out will-change-transform ${
                  isLight
                    ? 'bg-white text-[#050505] shadow-[0_24px_70px_-24px_rgba(0,0,0,0.65)] border border-zinc-200'
                    : 'bg-[#111114] text-white shadow-[0_24px_70px_-24px_rgba(0,0,0,0.9)] border border-white/12'
                }`}
              >
                {/* Card top header */}
                <div
                  className={`flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between pb-8 border-b ${
                    isLight ? 'border-zinc-200' : 'border-white/12'
                  }`}
                >
                  <div>
                    <p
                      className={`font-mono text-sm font-medium tabular-nums ${
                        isLight ? 'text-gradient-accent-dark' : 'text-gradient-accent'
                      }`}
                    >
                      {card.number}
                    </p>
                    <h3 className="mt-2 font-display text-[clamp(2rem,4vw,3.25rem)] font-extrabold tracking-[-0.03em] leading-[1.05]">
                      {card.organization}
                    </h3>
                  </div>

                  <p
                    className={`text-sm font-medium tabular-nums ${
                      isLight ? 'text-zinc-600' : 'text-zinc-400'
                    }`}
                  >
                    {card.period}
                  </p>
                </div>

                {/* Metrics grid */}
                <dl className="mt-10 grid grid-cols-1 gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
                  {card.metrics.map((metric) => (
                    <div
                      key={`${card.id}-${metric.label}`}
                      className={`pt-5 border-t ${
                        isLight ? 'border-zinc-200' : 'border-white/10'
                      }`}
                    >
                      <dt
                        className={`text-sm sm:text-base leading-snug ${
                          isLight ? 'text-zinc-600' : 'text-zinc-400'
                        }`}
                      >
                        {metric.label}
                      </dt>
                      <dd
                        className={`mt-2 font-display text-[clamp(2.25rem,4vw,3.5rem)] font-extrabold tracking-[-0.035em] leading-none tabular-nums ${
                          isLight ? 'text-[#050505]' : 'text-white'
                        }`}
                      >
                        {metric.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                {/* Thin signature gradient rule at bottom of card */}
                <div
                  aria-hidden="true"
                  className="mt-12 h-0.5 w-24 rounded-full bg-gradient-to-r from-[#6d28d9] via-[#a21caf] to-[#db2777]"
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

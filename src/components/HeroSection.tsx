import { useState } from 'react';
import { ArrowUpRight, Mail, User } from 'lucide-react';
import { PORTFOLIO } from '../data/portfolio';
import { FloatingShapes } from './FloatingShapes';

const PROFILE_IMAGE_URL = '/assets/aistudio/image_9e71d7cd.png';

export function HeroSection() {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="top"
      className="relative bg-[#050505] text-white pt-28 pb-20 sm:pt-36 sm:pb-28 lg:min-h-[88svh] lg:flex lg:items-center overflow-x-clip"
    >
      <FloatingShapes variant="hero" />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column: Display headline, subtitle, CTAs */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <h1 className="font-display text-[clamp(3rem,7.2vw,5.75rem)] font-extrabold leading-[0.98] tracking-[-0.035em] text-white">
              {PORTFOLIO.heroGreeting}
            </h1>

            <p className="mt-6 max-w-xl text-lg sm:text-xl leading-relaxed text-zinc-300 font-normal">
              {PORTFOLIO.subtitle}
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="btn-gradient inline-flex min-h-[48px] items-center gap-2 rounded-lg px-7 py-3.5 text-sm sm:text-base font-semibold whitespace-nowrap shrink-0"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Contact me</span>
              </a>

              <a
                href={PORTFOLIO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-lg border border-white/20 bg-white/[0.04] px-7 py-3.5 text-sm sm:text-base font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:border-white/40 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-400"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right column: Profile portrait */}
          <div className="lg:col-span-5 flex lg:justify-end">
            <figure
              aria-label={`Portrait of ${PORTFOLIO.name}`}
              className="relative w-full max-w-[360px] lg:max-w-[380px] aspect-[4/5] overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-b from-zinc-900 to-[#0B0B0E] shadow-2xl"
            >
              {imageError ? (
                <div className="flex h-full w-full flex-col items-center justify-center gap-4 p-8 text-center">
                  <div className="flex h-24 w-24 items-center justify-center rounded-full border border-white/15 bg-white/[0.04]">
                    <User className="h-10 w-10 text-zinc-400" strokeWidth={1.5} aria-hidden="true" />
                  </div>
                  <p className="font-display text-2xl font-bold tracking-tight text-white">
                    {PORTFOLIO.name}
                  </p>
                </div>
              ) : (
                <>
                  <img
                    src={PROFILE_IMAGE_URL}
                    alt={PORTFOLIO.name}
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="h-full w-full object-cover object-top"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/75 via-black/25 to-transparent"
                  />
                  <figcaption className="absolute inset-x-0 bottom-0 flex items-center justify-between px-6 pb-5 pt-2">
                    <span className="font-display text-lg font-bold tracking-tight text-white">
                      {PORTFOLIO.name}
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-1 w-10 rounded-full bg-gradient-to-r from-violet-500 via-fuchsia-500 to-pink-500"
                    />
                  </figcaption>
                </>
              )}
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}

import { useState } from 'react';
import { ArrowDown, ArrowUp, ArrowUpRight, Check, Copy, Mail, Phone } from 'lucide-react';
import { FadeIn } from './components/FadeIn';
import { FloatingShapes } from './components/FloatingShapes';
import { HeroSection } from './components/HeroSection';
import { IndustryResearchSection } from './components/IndustryResearchSection';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { StackingHighlights } from './components/StackingHighlights';
import { PORTFOLIO } from './data/portfolio';

export default function App() {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2200);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = value;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'absolute';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2200);
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white overflow-x-clip">
      <Navbar />

      <main>
        {/* 1. HERO — Black */}
        <HeroSection />

        {/* 2. ABOUT — White */}
        <section
          id="about"
          className="relative bg-white text-[#050505] py-24 sm:py-32 overflow-x-clip"
        >
          <FloatingShapes variant="about" />

          <div className="relative z-10 mx-auto max-w-6xl px-6 lg:px-8">
            <FadeIn>
              <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
                <div className="lg:col-span-4">
                  <h2 className="font-display text-[clamp(2.5rem,5.5vw,4.25rem)] font-extrabold tracking-[-0.03em] leading-[1.02] text-[#050505]">
                    About
                  </h2>
                </div>

                <div className="lg:col-span-8">
                  <p className="font-display text-[clamp(1.6rem,3vw,2.35rem)] font-bold tracking-[-0.025em] leading-[1.2] text-[#050505] max-w-3xl">
                    {PORTFOLIO.about.lead}
                  </p>
                  <p className="mt-6 text-lg leading-relaxed text-zinc-600 max-w-2xl">
                    {PORTFOLIO.about.credentials}
                  </p>

                  <dl className="mt-12 grid grid-cols-1 gap-8 border-t border-zinc-200 pt-8 sm:grid-cols-3">
                    {PORTFOLIO.about.facts.map((fact) => (
                      <div key={fact.label}>
                        <dt className="text-xs font-medium text-zinc-500">
                          {fact.label}
                        </dt>
                        <dd className="mt-2 text-sm sm:text-base font-medium leading-snug text-[#050505]">
                          {fact.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </FadeIn>
          </div>
        </section>

        {/* 3. PROJECTS (from Notion) — Black */}
        <ProjectsSection />

        {/* 4. INDUSTRY RESEARCH (from Notion) — White */}
        <IndustryResearchSection />

        {/* 5. SKILLS — Black */}
        <section
          id="skills"
          className="bg-[#050505] text-white py-24 sm:py-32"
        >
          <div className="mx-auto max-w-6xl px-6 lg:px-8">
            <FadeIn>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between border-b border-white/15 pb-8">
                <h2 className="font-display text-[clamp(2.5rem,5.5vw,4.25rem)] font-extrabold tracking-[-0.03em] leading-[1.02] text-white">
                  Skills
                </h2>
                <p className="text-sm sm:text-base text-zinc-400">
                  01 – 05
                </p>
              </div>
            </FadeIn>

            <ol className="divide-y divide-white/12 border-b border-white/12">
              {PORTFOLIO.skills.map((skill, index) => (
                <li key={skill.number}>
                  <FadeIn delayMs={index * 60}>
                    <div className="group grid grid-cols-1 gap-4 py-8 sm:grid-cols-12 sm:items-baseline sm:gap-8 sm:py-10 transition-colors hover:bg-white/[0.025] -mx-4 px-4 rounded-xl">
                      <span className="font-mono text-base sm:text-lg font-medium tabular-nums text-gradient-accent sm:col-span-1">
                        {skill.number}
                      </span>

                      <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-white sm:col-span-4 transition-transform duration-200 group-hover:translate-x-1">
                        {skill.title}
                      </h3>

                      <p className="text-base sm:text-lg leading-relaxed text-zinc-300 sm:col-span-7">
                        {skill.items.join(' · ')}
                      </p>
                    </div>
                  </FadeIn>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 4. EXPERIENCE — White */}
        <section
          id="experience"
          className="bg-white text-[#050505] py-24 sm:py-32"
        >
          <div className="mx-auto max-w-6xl px-6 lg:px-8">
            <FadeIn>
              <div className="border-b border-zinc-200 pb-8">
                <h2 className="font-display text-[clamp(2.5rem,5.5vw,4.25rem)] font-extrabold tracking-[-0.03em] leading-[1.02] text-[#050505]">
                  Experience
                </h2>
              </div>
            </FadeIn>

            <div className="relative mt-12">
              {/* Hairline vertical timeline track */}
              <div
                aria-hidden="true"
                className="absolute left-[7px] top-3 bottom-3 w-px bg-zinc-300"
              />

              <ol className="space-y-12 sm:space-y-16">
                {PORTFOLIO.experience.map((item, index) => (
                  <li key={`${item.organization}-${item.period}`} className="relative pl-10 sm:pl-14">
                    <FadeIn delayMs={index * 70}>
                      {/* Crisp timeline marker node */}
                      <span
                        aria-hidden="true"
                        className={`absolute left-0 top-2.5 h-[15px] w-[15px] rounded-full border-2 ${
                          index === 0
                            ? 'border-[#a21caf] bg-[#a21caf]'
                            : 'border-[#050505] bg-white'
                        }`}
                      />

                      <div className="grid grid-cols-1 gap-3 border-b border-zinc-200 pb-10 sm:grid-cols-12 sm:items-baseline sm:gap-8">
                        <div className="sm:col-span-3">
                          <p className="font-mono text-sm font-medium tabular-nums text-zinc-600">
                            {item.period}
                          </p>
                        </div>

                        <div className="sm:col-span-7">
                          <h3 className="font-display text-2xl sm:text-3xl font-extrabold tracking-[-0.025em] leading-tight text-[#050505]">
                            {item.role}
                          </h3>
                          <p className="mt-2 text-base sm:text-lg font-medium text-zinc-600">
                            {item.organization}
                          </p>
                        </div>

                        <div className="sm:col-span-2 sm:flex sm:justify-end">
                          <a
                            href={`#${item.highlightAnchor}`}
                            className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#050505] whitespace-nowrap shrink-0 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pink-600"
                          >
                            <span>Highlights</span>
                            <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        </div>
                      </div>
                    </FadeIn>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* 7. HIGHLIGHTS (Stacking Cards) — Black */}
        <StackingHighlights />

        {/* 8. CERTIFICATIONS — White */}
        <section
          id="certifications"
          className="bg-white text-[#050505] py-24 sm:py-32"
        >
          <div className="mx-auto max-w-6xl px-6 lg:px-8">
            <FadeIn>
              <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
                <div className="lg:col-span-4">
                  <h2 className="font-display text-[clamp(2.25rem,4.5vw,3.5rem)] font-extrabold tracking-[-0.03em] leading-[1.05] text-[#050505]">
                    Certifications
                  </h2>
                </div>

                <div className="lg:col-span-8">
                  <ol className="divide-y divide-zinc-200 border-t border-b border-zinc-200">
                    {PORTFOLIO.certifications.map((cert, index) => (
                      <li
                        key={cert}
                        className="flex items-baseline gap-6 py-6 sm:py-7"
                      >
                        <span className="font-mono text-sm font-medium tabular-nums text-gradient-accent-dark shrink-0">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <span className="font-display text-xl sm:text-2xl font-bold tracking-[-0.02em] text-[#050505]">
                          {cert}
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </FadeIn>
          </div>
        </section>

        {/* 7. EDUCATION — Black */}
        <section
          id="education"
          className="bg-[#050505] text-white py-24 sm:py-32"
        >
          <div className="mx-auto max-w-6xl px-6 lg:px-8">
            <FadeIn>
              <div className="border-b border-white/15 pb-8">
                <h2 className="font-display text-[clamp(2.5rem,5.5vw,4.25rem)] font-extrabold tracking-[-0.03em] leading-[1.02] text-white">
                  Education
                </h2>
              </div>
            </FadeIn>

            <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-10">
              {PORTFOLIO.education.map((edu, index) => (
                <FadeIn key={edu.degree} delayMs={index * 80} className="h-full">
                  <article className="flex h-full flex-col justify-between rounded-2xl border border-white/12 bg-[#111114] p-8 sm:p-10">
                    <div>
                      <p className="font-mono text-sm font-medium tabular-nums text-gradient-accent">
                        {edu.period}
                      </p>
                      <h3 className="mt-4 font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-white">
                        {edu.degree}
                      </h3>
                      <p className="mt-3 text-lg text-zinc-300 leading-relaxed">
                        {edu.institution}
                      </p>
                    </div>

                    {edu.focus && (
                      <p className="mt-8 border-t border-white/10 pt-5 text-sm text-zinc-400">
                        {edu.focus}
                      </p>
                    )}
                  </article>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* 8. CONTACT — White */}
        <section
          id="contact"
          className="relative bg-white text-[#050505] py-24 sm:py-32 overflow-x-clip"
        >
          <FloatingShapes variant="contact" />

          <div className="relative z-10 mx-auto max-w-6xl px-6 lg:px-8">
            <FadeIn>
              <div className="max-w-3xl">
                <h2 className="font-display text-[clamp(2.75rem,6vw,4.75rem)] font-extrabold tracking-[-0.035em] leading-[1.02] text-[#050505]">
                  Contact
                </h2>

                <div className="mt-10 flex flex-wrap items-center gap-4">
                  <a
                    href={`mailto:${PORTFOLIO.email}`}
                    className="btn-gradient inline-flex min-h-[48px] items-center gap-2 rounded-lg px-7 py-3.5 text-sm sm:text-base font-semibold whitespace-nowrap shrink-0"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>{PORTFOLIO.email}</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => handleCopy(PORTFOLIO.email, 'email')}
                    className="inline-flex min-h-[48px] items-center gap-2 rounded-lg border border-zinc-300 bg-white px-6 py-3.5 text-sm sm:text-base font-semibold text-[#050505] whitespace-nowrap shrink-0 transition-colors hover:border-[#050505] hover:bg-zinc-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-600 cursor-pointer"
                  >
                    {copiedField === 'email' ? (
                      <>
                        <Check className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                        <span>Email copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" aria-hidden="true" />
                        <span>Copy email</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="mt-10 grid grid-cols-1 gap-8 border-t border-zinc-200 pt-8 sm:grid-cols-2">
                  <div>
                    <p className="text-xs font-medium text-zinc-500">Phone</p>
                    <div className="mt-2 flex flex-wrap items-center gap-4">
                      <a
                        href={`tel:${PORTFOLIO.phone}`}
                        className="inline-flex items-center gap-2 font-mono text-base sm:text-lg font-medium tabular-nums text-[#050505] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pink-600"
                      >
                        <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>{PORTFOLIO.phone}</span>
                      </a>

                      <button
                        type="button"
                        onClick={() => handleCopy(PORTFOLIO.phone, 'phone')}
                        className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-semibold text-zinc-600 whitespace-nowrap shrink-0 hover:text-[#050505] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-600"
                      >
                        {copiedField === 'phone' ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  <div>
                    <p className="text-xs font-medium text-zinc-500">LinkedIn</p>
                    <a
                      href={PORTFOLIO.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-2 text-base sm:text-lg font-semibold text-[#050505] break-all underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pink-600"
                    >
                      <span>{PORTFOLIO.linkedinUrl}</span>
                      <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </section>
      </main>

      {/* Footer — Black */}
      <footer className="bg-[#050505] text-zinc-400 border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-8 sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
            <span className="font-display font-bold text-white">
              {PORTFOLIO.name}
            </span>
            <span aria-hidden="true">·</span>
            <span>Product Manager</span>
          </div>

          <a
            href="#top"
            className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-zinc-300 transition-colors hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pink-400"
          >
            <span>Back to top</span>
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </footer>
    </div>
  );
}

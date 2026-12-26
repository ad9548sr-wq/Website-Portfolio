import { useEffect, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { FadeIn } from './FadeIn';
import { PORTFOLIO, type ProjectDomain, type ProjectItem } from '../data/portfolio';

const DOMAIN_FILTERS: Array<'All' | ProjectDomain> = [
  'All',
  'AI & Data',
  'Finance',
  'BFSI',
];

export function ProjectsSection() {
  const [activeDomain, setActiveDomain] = useState<'All' | ProjectDomain>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filteredProjects =
    activeDomain === 'All'
      ? PORTFOLIO.projects
      : PORTFOLIO.projects.filter((project) => project.domain === activeDomain);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedProject]);

  return (
    <section
      id="projects"
      className="bg-[#050505] text-white py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <FadeIn>
          <div className="flex flex-col gap-6 border-b border-white/15 pb-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h2 className="font-display text-[clamp(2.5rem,5.5vw,4.25rem)] font-extrabold tracking-[-0.03em] leading-[1.02] text-white">
                Projects
              </h2>
              <p className="mt-3 text-sm sm:text-base text-zinc-400">
                6 products launched across AI, data and finance · E&amp;ICT Academy – IIT Kanpur
              </p>
            </div>

            <a
              href={PORTFOLIO.notionUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pink-400"
            >
              <span>View Notion portfolio</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </FadeIn>

        {/* Functional domain filter controls */}
        <div
          role="tablist"
          aria-label="Filter projects by domain"
          className="mt-10 inline-flex flex-wrap items-center gap-1 rounded-xl border border-white/10 bg-[#111114] p-1"
        >
          {DOMAIN_FILTERS.map((domain) => {
            const isActive = activeDomain === domain;
            const count =
              domain === 'All'
                ? PORTFOLIO.projects.length
                : PORTFOLIO.projects.filter((p) => p.domain === domain).length;

            return (
              <button
                key={domain}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveDomain(domain)}
                className={`min-h-[40px] rounded-lg px-4 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-400 ${
                  isActive
                    ? 'bg-white text-[#050505] shadow-sm'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {domain}{' '}
                <span
                  className={`font-mono text-xs tabular-nums ml-1 ${
                    isActive ? 'text-zinc-600' : 'text-zinc-500'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Projects grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {filteredProjects.map((project, index) => (
            <FadeIn key={project.id} delayMs={index * 50} className="h-full">
              <article className="group flex h-full flex-col justify-between rounded-2xl border border-white/12 bg-[#111114] p-7 sm:p-8 transition-colors hover:border-white/30">
                <div>
                  <div className="flex items-center justify-between gap-4 text-xs text-zinc-400">
                    <span className="font-mono font-medium tabular-nums text-gradient-accent">
                      {project.number}
                    </span>
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-zinc-400">
                      <span>{project.domain}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{project.duration}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.status}</span>
                    </div>
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-extrabold tracking-[-0.025em] leading-tight text-white">
                    {project.title}
                  </h3>

                  <p className="mt-4 text-sm sm:text-base leading-relaxed text-zinc-300">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-8 flex items-center justify-between gap-4 border-t border-white/10 pt-5">
                  <span className="text-xs font-medium text-zinc-400 truncate">
                    {project.offeredVia}
                  </span>

                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 underline-offset-4 group-hover:underline cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pink-400"
                  >
                    <span>View details</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>

      {/* Project detail modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/75 p-4 sm:p-6 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white p-7 sm:p-10 text-[#050505] shadow-2xl border border-zinc-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-6 border-b border-zinc-200 pb-6">
              <div>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-zinc-600">
                  <span className="font-mono text-gradient-accent-dark tabular-nums">
                    {selectedProject.number}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedProject.domain}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{selectedProject.duration}</span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedProject.status}</span>
                </div>
                <h3
                  id="project-modal-title"
                  className="mt-3 font-display text-2xl sm:text-3xl font-extrabold tracking-[-0.025em] leading-tight text-[#050505]"
                >
                  {selectedProject.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-zinc-200 text-[#050505] transition-colors hover:bg-zinc-100 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <dl className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 border-b border-zinc-200 pb-6 text-sm">
              <div>
                <dt className="text-xs font-medium text-zinc-500">My role</dt>
                <dd className="mt-1 font-semibold text-[#050505]">{selectedProject.role}</dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-zinc-500">Offered via</dt>
                <dd className="mt-1 font-semibold text-[#050505]">{selectedProject.offeredVia}</dd>
              </div>
            </dl>

            <div className="mt-6">
              <h4 className="text-xs font-medium text-zinc-500">Overview</h4>
              <p className="mt-2 text-base leading-relaxed text-zinc-700">
                {selectedProject.summary}
              </p>
            </div>

            <div className="mt-8">
              <h4 className="text-xs font-medium text-zinc-500">Deliverables</h4>
              <ul className="mt-3 divide-y divide-zinc-200 border-t border-b border-zinc-200">
                {selectedProject.deliverables.map((item) => (
                  <li key={item} className="py-2.5 text-sm font-medium text-[#050505]">
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
              <a
                href={PORTFOLIO.notionUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gradient inline-flex min-h-[44px] items-center gap-2 rounded-lg px-6 py-2.5 text-sm font-semibold whitespace-nowrap shrink-0"
              >
                <span>Open on Notion</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-zinc-300 px-5 py-2.5 text-sm font-semibold text-[#050505] transition-colors hover:bg-zinc-50 cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

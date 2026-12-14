"use client";

import { useState } from "react";
import { ArrowUpRight, FolderGit2, Sparkles, Star } from "lucide-react";
import {
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/portfolio";

const CATEGORIES: ProjectCategory[] = ["All", "Full-Stack", "AI / ML", "Systems"];

const CATEGORY_BADGE: Record<ProjectItem["category"], string> = {
  "Full-Stack": "border-indigo-500/30 bg-indigo-500/10 text-indigo-300",
  "AI / ML": "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
  Systems: "border-amber-500/30 bg-amber-500/10 text-amber-300",
};

export function ProjectsSection() {
  const [selected, setSelected] = useState<ProjectCategory>("All");

  const filtered =
    selected === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === selected);

  const featuredProjects = filtered.filter((project) => project.featured);
  const additionalProjects = filtered.filter((project) => !project.featured);

  return (
    <section id="projects" className="scroll-mt-24 py-20">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-indigo-400">
            01 // Selected Work
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Featured Projects
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-zinc-400 sm:text-base">
            Production web platforms, ML classification pipelines, and low-level
            systems built across Java, Python, TypeScript, and C++.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-1.5 rounded-xl border border-white/[0.08] bg-white/[0.02] p-1">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setSelected(category)}
              className={`rounded-lg px-3.5 py-1.5 font-mono text-xs transition ${
                selected === category
                  ? "bg-indigo-500 text-white shadow-sm shadow-indigo-500/30"
                  : "text-zinc-400 hover:bg-white/[0.04] hover:text-zinc-200"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Featured Cards Grid */}
      {featuredProjects.length > 0 && (
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {featuredProjects.map((project) => (
            <article
              key={project.id}
              className="card-surface group flex flex-col justify-between rounded-2xl p-6 transition-all duration-300 hover:-translate-y-0.5"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span
                    className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium ${CATEGORY_BADGE[project.category]}`}
                  >
                    {project.category}
                  </span>

                  <div className="flex items-center gap-2">
                    {project.stars ? (
                      <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 font-mono text-[11px] text-zinc-300">
                        <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                        {project.stars}
                      </span>
                    ) : null}
                    {project.liveUrl ? (
                      <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] text-emerald-300">
                        <Sparkles className="h-3 w-3" />
                        Live
                      </span>
                    ) : null}
                  </div>
                </div>

                <h3 className="mt-4 text-xl font-semibold tracking-tight text-white transition-colors group-hover:text-indigo-300">
                  {project.title}
                </h3>
                <p className="mt-1 font-mono text-xs text-zinc-400">
                  {project.tagline}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                  {project.description}
                </p>

                <ul className="mt-4 space-y-1.5 border-t border-white/[0.06] pt-4 text-xs text-zinc-400">
                  {project.highlights.map((highlight) => (
                    <li key={highlight} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-indigo-400" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6">
                <div className="flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-white/[0.06] pt-4">
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-500 px-3.5 py-2 text-xs font-medium text-white transition hover:bg-indigo-400"
                    >
                      Live Demo
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ) : null}
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-zinc-200 transition hover:border-indigo-400/40 hover:bg-white/[0.08] hover:text-white"
                  >
                    <FolderGit2 className="h-3.5 w-3.5 text-zinc-400" />
                    View Repository
                    <ArrowUpRight className="h-3.5 w-3.5 text-zinc-400" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Additional Repositories */}
      {additionalProjects.length > 0 && (
        <div className="mt-10">
          <h3 className="font-mono text-xs uppercase tracking-wider text-zinc-400">
            More Repositories
          </h3>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {additionalProjects.map((project) => (
              <a
                key={project.id}
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="card-surface group flex flex-col justify-between rounded-xl p-5 transition-all hover:-translate-y-0.5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`rounded-full border px-2 py-0.5 font-mono text-[10px] ${CATEGORY_BADGE[project.category]}`}
                    >
                      {project.category}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-zinc-500 transition group-hover:text-indigo-400" />
                  </div>
                  <h4 className="mt-3 text-base font-semibold text-zinc-100 group-hover:text-indigo-300">
                    {project.title}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                    {project.description}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.techStack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-white/[0.06] bg-white/[0.02] px-2 py-0.5 font-mono text-[10px] text-zinc-400"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </a>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

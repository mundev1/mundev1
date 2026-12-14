import { ArrowUpRight, Briefcase, Calendar, MapPin } from "lucide-react";
import { EXPERIENCES, PROFILE } from "@/data/portfolio";
import { LinkedInIcon } from "./Icons";

export function ExperienceSection() {
  return (
    <section id="experience" className="scroll-mt-24 py-16">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-indigo-400">
            02 // Background
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Experience
          </h2>
        </div>

        <a
          href={PROFILE.links.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 self-start rounded-lg border border-white/10 bg-white/[0.03] px-3.5 py-2 text-xs font-medium text-zinc-300 transition hover:border-sky-400/40 hover:bg-white/[0.07] hover:text-white"
        >
          <LinkedInIcon className="h-3.5 w-3.5 text-sky-400" />
          Full Profile on LinkedIn
          <ArrowUpRight className="h-3.5 w-3.5 text-zinc-400" />
        </a>
      </div>

      <div className="mt-8 space-y-4">
        {EXPERIENCES.map((exp) => (
          <div
            key={`${exp.company}-${exp.role}`}
            className="card-surface rounded-2xl p-6 sm:p-7"
          >
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-indigo-500/25 bg-indigo-500/10 text-indigo-300">
                  <Briefcase className="h-5 w-5" />
                </div>

                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="text-lg font-semibold text-white sm:text-xl">
                      {exp.role}
                    </h3>
                    <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] text-emerald-300">
                      {exp.type}
                    </span>
                  </div>

                  <p className="mt-1 text-base font-medium text-indigo-300">
                    {exp.company}
                  </p>

                  <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs text-zinc-400">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-zinc-500" />
                      {exp.period} · {exp.duration}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-zinc-500" />
                      {exp.location} · {exp.workMode}
                    </span>
                  </div>
                </div>
              </div>

              <span className="self-start rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-1 font-mono text-xs text-zinc-300">
                {exp.domain}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

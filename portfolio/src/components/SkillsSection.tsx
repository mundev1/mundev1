import { Cpu, Database, Layers, Wrench } from "lucide-react";
import { SKILL_GROUPS } from "@/data/portfolio";

const GROUP_ICONS = [Cpu, Layers, Database, Wrench];

export function SkillsSection() {
  return (
    <section id="skills" className="scroll-mt-24 py-16">
      <div>
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-indigo-400">
          03 // Tech Stack
        </p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          Skills &amp; Arsenal
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-zinc-400 sm:text-base">
          Technologies used across backend services, machine learning workflows,
          and systems programming.
        </p>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {SKILL_GROUPS.map((group, idx) => {
          const Icon = GROUP_ICONS[idx % GROUP_ICONS.length];
          return (
            <div key={group.title} className="card-surface rounded-2xl p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-500/25 bg-indigo-500/10 text-indigo-300">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-white">
                    {group.title}
                  </h3>
                  <p className="text-xs text-zinc-400">{group.subtitle}</p>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <div
                    key={item.name}
                    className="inline-flex items-center gap-2 rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 transition hover:border-indigo-400/35 hover:bg-indigo-500/10"
                  >
                    <span className="font-mono text-xs font-medium text-zinc-200">
                      {item.name}
                    </span>
                    {item.context ? (
                      <span className="hidden text-[11px] text-zinc-500 sm:inline">
                        · {item.context}
                      </span>
                    ) : null}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

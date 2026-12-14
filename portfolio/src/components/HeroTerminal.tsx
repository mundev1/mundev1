"use client";

import { useState } from "react";
import { Check, Copy, Terminal } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

type TabKey = "profile" | "stack";

const STACK_LINES: { key: string; values: string[] }[] = [
  { key: "languages", values: ["Java", "Python", "C++", "SQL", "JS"] },
  { key: "backend", values: ["Spring Boot 3", "FastAPI", "Flask"] },
  { key: "ml_ai", values: ["TensorFlow", "PyTorch", "Scikit-Learn"] },
  { key: "databases", values: ["PostgreSQL", "MySQL"] },
  { key: "devops", values: ["Docker", "MLflow", "DVC", "Linux"] },
  { key: "spoken", values: ["English (Native)", "Hindi (Native)"] },
];

export function HeroTerminal() {
  const [activeTab, setActiveTab] = useState<TabKey>("profile");
  const [copied, setCopied] = useState(false);

  const cloneCmd = `gh repo clone ${PROFILE.handle}/ms-admission-assistant`;

  const copyCommand = () => {
    navigator.clipboard?.writeText(cloneCmd);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="card-surface w-full min-w-0 overflow-hidden rounded-2xl shadow-2xl shadow-black/50">
      {/* Window chrome */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] bg-white/[0.02] px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
          <span className="ml-1.5 hidden items-center gap-1.5 font-mono text-xs text-zinc-400 sm:flex">
            <Terminal className="h-3.5 w-3.5 text-indigo-400" />
            {activeTab === "profile" ? "profile.yaml" : "stack.json"}
          </span>
        </div>

        <div className="flex items-center gap-1 rounded-lg border border-white/[0.07] bg-black/30 p-0.5 font-mono text-[11px]">
          <button
            type="button"
            onClick={() => setActiveTab("profile")}
            className={`rounded-md px-2.5 py-1 transition ${
              activeTab === "profile"
                ? "bg-indigo-500/20 text-indigo-300"
                : "text-zinc-400 hover:text-zinc-200"
            }`}
          >
            profile.yaml
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("stack")}
            className={`rounded-md px-2.5 py-1 transition ${
              activeTab === "stack"
                ? "bg-indigo-500/20 text-indigo-300"
                : "text-zinc-400 hover:text-zinc-200"
            }`}
          >
            stack.json
          </button>
        </div>
      </div>

      {/* Terminal body */}
      <div className="p-4 font-mono text-[12px] leading-relaxed sm:p-5 sm:text-[13px]">
        {activeTab === "profile" ? (
          <div className="space-y-1.5 break-words text-zinc-300">
            <div>
              <span className="text-indigo-400">name:</span>{" "}
              <span className="text-emerald-300">&quot;{PROFILE.name}&quot;</span>
            </div>
            <div>
              <span className="text-indigo-400">role:</span>{" "}
              <span className="text-zinc-100">{PROFILE.role}</span>
            </div>
            <div>
              <span className="text-indigo-400">recent_experience:</span>{" "}
              <span className="text-sky-300">AI Intern @ Nishchit (2026)</span>
            </div>
            <div>
              <span className="text-indigo-400">location:</span>{" "}
              <span className="text-zinc-200">{PROFILE.location} · Remote-ready</span>
            </div>
            <div className="pt-1">
              <span className="text-indigo-400">interests:</span>
            </div>
            <div className="pl-4 text-zinc-400">
              {PROFILE.interests.map((interest) => (
                <div key={interest}>
                  <span className="text-indigo-500">-</span> {interest}
                </div>
              ))}
            </div>
            <div className="pt-1">
              <span className="text-indigo-400">status:</span>{" "}
              <span className="inline-flex items-center gap-1.5 text-emerald-400">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                {PROFILE.availability}
              </span>
            </div>
          </div>
        ) : (
          <div className="space-y-1 break-words text-zinc-300">
            <div className="text-zinc-500">{"{"}</div>
            {STACK_LINES.map((entry, idx) => (
              <div key={entry.key} className="pl-3">
                <span className="text-indigo-400">&quot;{entry.key}&quot;</span>
                <span className="text-zinc-500">: [</span>
                <span className="text-emerald-300">
                  {entry.values.map((v, vIdx) => (
                    <span key={v}>
                      &quot;{v}&quot;
                      {vIdx < entry.values.length - 1 ? (
                        <span className="text-zinc-500">, </span>
                      ) : null}
                    </span>
                  ))}
                </span>
                <span className="text-zinc-500">
                  ]{idx < STACK_LINES.length - 1 ? "," : ""}
                </span>
              </div>
            ))}
            <div className="text-zinc-500">{"}"}</div>
          </div>
        )}

        <div className="mt-5 flex items-center justify-between gap-2 rounded-xl border border-white/[0.06] bg-black/40 px-3 py-2.5 text-[11px] sm:px-3.5">
          <div className="min-w-0 flex-1 overflow-x-auto whitespace-nowrap text-zinc-400">
            <span className="mr-1.5 text-emerald-400">$</span>
            <span className="text-zinc-200">{cloneCmd}</span>
          </div>
          <button
            type="button"
            onClick={copyCommand}
            aria-label="Copy clone command"
            className="flex shrink-0 items-center gap-1 rounded-md border border-white/10 bg-white/[0.04] px-2 py-1 text-[11px] text-zinc-300 transition hover:border-indigo-400/40 hover:text-white"
          >
            {copied ? (
              <>
                <Check className="h-3 w-3 text-emerald-400" />
                Copied
              </>
            ) : (
              <>
                <Copy className="h-3 w-3" />
                Copy
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

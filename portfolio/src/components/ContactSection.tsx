"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "./Icons";

export function ContactSection() {
  const [copiedLink, setCopiedLink] = useState<string | null>(null);

  const handleCopy = (label: string, value: string) => {
    navigator.clipboard?.writeText(value);
    setCopiedLink(label);
    setTimeout(() => setCopiedLink(null), 1800);
  };

  return (
    <section id="contact" className="scroll-mt-24 py-20">
      <div className="card-surface relative overflow-hidden rounded-3xl p-8 sm:p-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-64 w-64 rounded-full bg-indigo-500/15 blur-3xl"
        />

        <div className="relative z-10 flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-indigo-400">
              04 // Get In Touch
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Let&apos;s build something together.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
              I&apos;m currently open to software engineering, backend, and AI/ML
              opportunities. Reach out directly on LinkedIn or explore my code on
              GitHub.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:min-w-[300px]">
            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between rounded-xl bg-indigo-500 px-5 py-3.5 text-sm font-medium text-white shadow-lg shadow-indigo-500/20 transition hover:bg-indigo-400"
            >
              <span className="flex items-center gap-3">
                <LinkedInIcon className="h-4 w-4" />
                Connect on LinkedIn
              </span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] px-5 py-3.5 text-sm font-medium text-zinc-100 transition hover:border-indigo-400/40 hover:bg-white/[0.08]"
            >
              <span className="flex items-center gap-3">
                <GitHubIcon className="h-4 w-4" />
                github.com/{PROFILE.handle}
              </span>
              <ArrowUpRight className="h-4 w-4 text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
            </a>

            {PROFILE.links.email ? (
              <a
                href={`mailto:${PROFILE.links.email}`}
                className="group flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] px-5 py-3.5 text-sm font-medium text-zinc-100 transition hover:border-indigo-400/40 hover:bg-white/[0.08]"
              >
                <span className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-indigo-300" />
                  {PROFILE.links.email}
                </span>
                <ArrowUpRight className="h-4 w-4 text-zinc-400" />
              </a>
            ) : (
              <button
                type="button"
                onClick={() => handleCopy("linkedin", PROFILE.links.linkedin)}
                className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-black/30 px-5 py-3 font-mono text-xs text-zinc-400 transition hover:border-white/20 hover:text-zinc-200"
              >
                <span>Copy LinkedIn profile URL</span>
                {copiedLink === "linkedin" ? (
                  <span className="inline-flex items-center gap-1 text-emerald-400">
                    <Check className="h-3.5 w-3.5" />
                    Copied
                  </span>
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

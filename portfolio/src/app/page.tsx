import Image from "next/image";
import { ArrowDownRight, ArrowUpRight, MapPin } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { ContactSection } from "@/components/ContactSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { HeroTerminal } from "@/components/HeroTerminal";
import { GitHubIcon, LinkedInIcon } from "@/components/Icons";
import { Navbar } from "@/components/Navbar";
import { ProjectsSection } from "@/components/ProjectsSection";
import { SkillsSection } from "@/components/SkillsSection";

export default function HomePage() {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#090b10]">
      {/* Subtle architectural background glow & grid */}
      <div
        aria-hidden="true"
        className="bg-grid-pattern pointer-events-none fixed inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed left-1/2 top-0 -z-0 h-[420px] w-[780px] -translate-x-1/2 rounded-full bg-indigo-600/15 blur-[130px]"
      />

      <Navbar />

      <main className="relative z-10 mx-auto w-full max-w-6xl overflow-x-clip px-5 sm:px-6">
        {/* Hero */}
        <section className="grid items-center gap-10 pb-16 pt-10 sm:gap-12 sm:pt-14 lg:grid-cols-12 lg:pb-24 lg:pt-20">
          <div className="min-w-0 lg:col-span-7">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3.5 py-1.5 font-mono text-xs text-emerald-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              {PROFILE.availability}
              <span className="text-emerald-500/60">·</span>
              <span className="inline-flex items-center gap-1 text-zinc-300">
                <MapPin className="h-3 w-3 text-emerald-400" />
                {PROFILE.location}
              </span>
            </div>

            <div className="mt-6 flex items-center gap-4">
              <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl border border-white/15 bg-zinc-900 shadow-lg shadow-indigo-500/10">
                <Image
                  src={PROFILE.avatarPath}
                  alt={PROFILE.name}
                  width={64}
                  height={64}
                  className="h-full w-full object-cover"
                  priority
                />
              </div>
              <div className="min-w-0">
                <p className="font-mono text-xs uppercase tracking-widest text-indigo-400">
                  @{PROFILE.handle}
                </p>
                <h1 className="text-2xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
                  {PROFILE.name}
                </h1>
              </div>
            </div>

            <p className="mt-5 text-lg font-medium text-zinc-200 sm:text-xl">
              {PROFILE.role}
            </p>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
              {PROFILE.bio}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-500 px-5 py-3 text-sm font-medium text-white shadow-lg shadow-indigo-500/25 transition hover:bg-indigo-400"
              >
                Explore Projects
                <ArrowDownRight className="h-4 w-4" />
              </a>

              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm font-medium text-zinc-200 transition hover:border-indigo-400/40 hover:bg-white/[0.08] hover:text-white"
              >
                <GitHubIcon className="h-4 w-4" />
                GitHub
                <ArrowUpRight className="h-3.5 w-3.5 text-zinc-400" />
              </a>

              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm font-medium text-zinc-200 transition hover:border-sky-400/40 hover:bg-white/[0.08] hover:text-white"
              >
                <LinkedInIcon className="h-4 w-4 text-sky-400" />
                LinkedIn
                <ArrowUpRight className="h-3.5 w-3.5 text-zinc-400" />
              </a>
            </div>

            {/* Quick telemetry strip */}
            <div className="mt-9 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {PROFILE.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-white/[0.07] bg-white/[0.02] px-3.5 py-3"
                >
                  <div className="font-mono text-sm font-semibold text-white">
                    {stat.value}
                  </div>
                  <div className="mt-0.5 text-[11px] text-zinc-400">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="min-w-0 lg:col-span-5">
            <HeroTerminal />
          </div>
        </section>

        <ProjectsSection />
        <ExperienceSection />
        <SkillsSection />
        <ContactSection />
      </main>

      <footer className="relative z-10 border-t border-white/[0.07] py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-xs text-zinc-500 sm:flex-row">
          <p className="font-mono">
            © {new Date().getFullYear()} {PROFILE.name} (@{PROFILE.handle})
          </p>
          <div className="flex items-center gap-5 font-mono">
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-zinc-300"
            >
              GitHub
            </a>
            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-zinc-300"
            >
              LinkedIn
            </a>
            <span>Next.js · Tailwind CSS</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { useLocale } from "@/components/i18n/LocaleProvider";
import { Eyebrow } from "@/components/ui/Button";
import EnterWords from "@/components/ui/EnterWords";
import type { ProjectKind } from "@/lib/catalog";
import { PROJECTS, type Project } from "@/lib/projects";
import ProjectCover from "./ProjectCover";
import ProjectsCta from "./ProjectsCta";

type Filter = "all" | Exclude<ProjectKind, "mobile_app">;

function Card({ project, featured }: { project: Project; featured: boolean }) {
  const { locale, t } = useLocale();
  return (
    <Link
      href={`/${locale}/projects/${project.slug}`}
      className={`group flex flex-col ${featured ? "lg:col-span-2 lg:grid lg:grid-cols-[1.35fr_1fr] lg:items-center lg:gap-10" : ""}`}
    >
      <div
        className={`relative overflow-hidden rounded-[28px] ring-1 ring-white/10 transition duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:-translate-y-1 group-hover:ring-white/25 ${
          featured ? "aspect-[16/11]" : "aspect-[4/3]"
        }`}
      >
        <ProjectCover
          project={project}
          eager={featured}
          className="absolute inset-0 transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.025]"
        />
      </div>

      <div className={featured ? "pt-6 lg:pt-0" : "pt-5"}>
        <p className="text-[11.5px] font-medium uppercase tracking-[0.16em] text-haze-400">
          {t.projects.filters[project.kind as Exclude<ProjectKind, "mobile_app">]} · {project.year}
        </p>
        <h2
          className={`mt-2 font-semibold leading-tight tracking-[-0.035em] text-white ${
            featured ? "text-[clamp(1.6rem,2.8vw,2.4rem)]" : "text-[clamp(1.25rem,1.9vw,1.6rem)]"
          }`}
        >
          {project.title[locale]}
        </h2>
        <p className="mt-1 text-[14.5px] font-medium text-haze-200">{project.tagline[locale]}</p>
        <p className={`mt-3 leading-relaxed text-haze-300 ${featured ? "text-[16px]" : "line-clamp-3 text-[15px]"}`}>
          {project.summary[locale]}
        </p>

        <div className="mt-5 flex items-center justify-between gap-4">
          <ul className="flex min-w-0 flex-wrap gap-1.5">
            {project.stack.slice(0, featured ? 5 : 3).map((s) => (
              <li key={s} className="rounded-full border border-white/10 bg-white/[.04] px-2.5 py-1 text-[11.5px] text-haze-300">
                {s}
              </li>
            ))}
          </ul>
          <span className="grid size-11 shrink-0 place-items-center rounded-full border border-white/15 text-white transition-all duration-500 group-hover:rotate-45 group-hover:border-white group-hover:bg-white group-hover:text-ink-950">
            <ArrowUpRight className="size-5" />
          </span>
        </div>
      </div>
    </Link>
  );
}

export default function ProjectsIndex() {
  const { t } = useLocale();
  const [filter, setFilter] = useState<Filter>("all");

  const counts = useMemo(() => {
    const c: Record<string, number> = { all: PROJECTS.length };
    for (const p of PROJECTS) c[p.kind] = (c[p.kind] ?? 0) + 1;
    return c;
  }, []);

  const filters: Filter[] = (["all", "website", "telegram_bot", "other"] as Filter[]).filter(
    (f) => f === "all" || counts[f],
  );
  const visible = filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.kind === filter);

  return (
    <>
      <section data-tone="dark" className="relative">
        <div className="mx-auto w-full max-w-6xl px-5 pb-12 pt-36 sm:pb-16 sm:pt-44">
          <div className="enter">
            <Eyebrow>{t.projects.eyebrow}</Eyebrow>
          </div>
          <h1 className="mt-6 max-w-4xl text-balance text-[clamp(2.3rem,6vw,4.8rem)] font-semibold leading-[1] tracking-[-0.05em] text-white">
            <EnterWords text={t.projects.title} />{" "}
            <EnterWords text={t.projects.accent} wordClassName="prism-text" delay={0.08} />
          </h1>
          <p
            className="enter mt-6 max-w-2xl text-balance text-[16px] leading-relaxed text-haze-200 sm:text-[18px]"
            style={{ "--enter-delay": "0.14s" } as React.CSSProperties}
          >
            {t.projects.lead}
          </p>

          <div
            role="tablist"
            aria-label={t.projects.eyebrow}
            className="enter mt-10 flex flex-wrap gap-2"
            style={{ "--enter-delay": "0.2s" } as React.CSSProperties}
          >
            {filters.map((f) => {
              const on = filter === f;
              return (
                <button
                  key={f}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  onClick={() => setFilter(f)}
                  className={`relative rounded-full border px-4 py-2 text-[14px] font-medium transition ${
                    on
                      ? "border-white bg-white text-ink-950"
                      : "border-white/15 bg-white/[.04] text-haze-200 backdrop-blur-md hover:border-white/35 hover:text-white"
                  }`}
                >
                  {f === "all" ? t.projects.filterAll : t.projects.filters[f]}
                  <span className={`ml-1.5 ${on ? "text-ink-950/50" : "text-haze-400"}`}>{counts[f]}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section data-tone="dark" className="relative">
        <motion.div layout className="mx-auto grid w-full max-w-6xl gap-x-8 gap-y-16 px-5 pb-28 sm:pb-36 lg:grid-cols-2">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((p, i) => {
              // The first project leads at full width; a last one that would
              // otherwise sit alone in its row is given the full row too.
              const lead = filter === "all" && i === 0;
              const before = filter === "all" ? i - 1 : i;
              const alone = i === visible.length - 1 && before % 2 === 0 && before >= 0;
              const wide = lead || alone;
              return (
                <motion.div
                  key={p.slug}
                  layout
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1], delay: Math.min(i * 0.05, 0.25) }}
                  className={wide ? "lg:col-span-2" : ""}
                >
                  <Card project={p} featured={wide} />
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </section>

      <ProjectsCta />
    </>
  );
}

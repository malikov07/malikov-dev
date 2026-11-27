"use client";

import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from "lucide-react";
import Link from "next/link";
import type { CSSProperties } from "react";
import { useLocale } from "@/components/i18n/LocaleProvider";
import RequestButton from "@/components/site/RequestButton";
import { Eyebrow } from "@/components/ui/Button";
import EnterWords from "@/components/ui/EnterWords";
import { Reveal } from "@/components/ui/Reveal";
import type { ProjectKind } from "@/lib/catalog";
import { PROJECTS, type Project } from "@/lib/projects";
import { BrowserFrame, PhoneFrame, ReelFrame } from "./Frames";
import ProjectCover from "./ProjectCover";
import ProjectsCta from "./ProjectsCta";

const label = "text-[11px] font-medium uppercase tracking-[0.16em] text-haze-400";

/** One project's page: the cover, the story, the facts, then every screen. */
export default function ProjectDetail({ project }: { project: Project }) {
  const { locale, t } = useLocale();
  const kindLabel = t.projects.filters[project.kind as Exclude<ProjectKind, "mobile_app">];
  const title = project.title[locale];

  const index = PROJECTS.findIndex((p) => p.slug === project.slug);
  const next = PROJECTS[(index + 1) % PROJECTS.length];

  const browsers = project.shots.filter((s) => s.frame === "browser");
  const phones = project.shots.filter((s) => s.frame === "phone");
  const reels = project.shots.filter((s) => s.frame === "reel");

  return (
    <>
      {/* ------------------------------------------------------------ Header */}
      <section data-tone="dark" className="relative">
        <div className="mx-auto w-full max-w-6xl px-5 pt-32 sm:pt-40">
          <Link
            href={`/${locale}/projects`}
            className="enter group inline-flex items-center gap-2 text-[14px] font-medium text-haze-300 transition hover:text-white"
          >
            <ArrowLeft className="size-4 transition-transform duration-300 group-hover:-translate-x-1" />
            {t.projects.back}
          </Link>

          <div className="mt-8 grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-end">
            <div>
              <div className="enter" style={{ "--enter-delay": "0.04s" } as CSSProperties}>
                <Eyebrow>
                  {kindLabel} · {project.year}
                </Eyebrow>
              </div>
              <h1 className="mt-6 text-balance text-[clamp(2.3rem,6vw,4.6rem)] font-semibold leading-[1] tracking-[-0.05em] text-white">
                <EnterWords text={title} delay={0.06} />
              </h1>
              <p
                className="enter mt-5 max-w-xl text-balance text-[17px] leading-relaxed text-haze-200 sm:text-[19px]"
                style={{ "--enter-delay": "0.14s" } as CSSProperties}
              >
                {project.tagline[locale]}
              </p>
            </div>

            <div
              className="enter flex flex-wrap gap-2.5 lg:justify-end"
              style={{ "--enter-delay": "0.2s" } as CSSProperties}
            >
              {project.links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center gap-2 rounded-full border border-white/18 bg-white/[.05] px-5 text-[14px] font-medium text-white backdrop-blur-md transition hover:-translate-y-0.5 hover:border-white/40 hover:bg-white/[.1]"
                >
                  {l.label[locale]}
                  <ArrowUpRight className="size-4" />
                </a>
              ))}
              <RequestButton size="md" kind={project.kind} context={{ project: title }} className="h-12 px-6">
                {t.projects.similar}
              </RequestButton>
            </div>
          </div>

          <div
            className="enter mt-12 aspect-[4/3] overflow-hidden rounded-[32px] ring-1 ring-white/10 sm:aspect-[16/9]"
            style={{ "--enter-delay": "0.24s" } as CSSProperties}
          >
            <ProjectCover project={project} eager play padding={0.84} className="relative h-full w-full" />
          </div>
        </div>
      </section>

      {/* -------------------------------------------------- Story and facts */}
      <section data-tone="dark" className="relative">
        <div className="mx-auto grid w-full max-w-6xl gap-14 px-5 py-20 sm:py-28 lg:grid-cols-[1.35fr_1fr] lg:gap-20">
          <div>
            <Reveal>
              <p className={label}>{t.projects.about}</p>
              <p className="mt-5 text-[clamp(1.1rem,1.6vw,1.35rem)] leading-relaxed text-haze-100">
                {project.body[locale]}
              </p>
            </Reveal>

            <Reveal delay={0.06}>
              <p className={`${label} mt-14`}>{t.projects.features}</p>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {project.features[locale].map((f) => (
                  <li
                    key={f}
                    className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[.04] px-4 py-3.5 text-[15px] leading-snug text-haze-100 backdrop-blur-md"
                  >
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-prism-a/15 text-prism-a ring-1 ring-prism-a/30">
                      <Check className="size-3" strokeWidth={3} />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <aside className="space-y-10 lg:pt-1">
            <Reveal>
              <dl className="grid grid-cols-3 gap-3 lg:grid-cols-1">
                {project.facts.map((f) => (
                  <div key={f.label.en} className="glass flex flex-col-reverse rounded-2xl px-4 py-4 sm:px-5">
                    <dt className="mt-1.5 text-[12.5px] leading-snug text-haze-300">{f.label[locale]}</dt>
                    <dd className="prism-text font-heading text-[clamp(1.6rem,3vw,2.4rem)] font-semibold leading-none tracking-[-0.04em]">
                      {f.value}
                    </dd>
                  </div>
                ))}
              </dl>
              {project.asOf && <p className="mt-3 text-[12px] text-haze-400">{project.asOf[locale]}</p>}
            </Reveal>

            <Reveal delay={0.06}>
              <p className={label}>{t.projects.role}</p>
              <p className="mt-3 text-[15.5px] leading-relaxed text-haze-100">{project.role[locale]}</p>
            </Reveal>

            <Reveal delay={0.1}>
              <p className={label}>{t.projects.stack}</p>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {project.stack.map((s) => (
                  <li key={s} className="rounded-full border border-white/12 bg-white/[.05] px-3 py-1.5 text-[13px] text-haze-200">
                    {s}
                  </li>
                ))}
              </ul>
            </Reveal>
          </aside>
        </div>
      </section>

      {/* ---------------------------------------------------------- Screens */}
      {project.shots.length > 0 && (
        <section data-tone="dark" className="relative">
          <div className="mx-auto w-full max-w-6xl px-5 pb-24 sm:pb-32">
            <Reveal>
              <p className={label}>{t.projects.screens}</p>
            </Reveal>

            <div className="mt-6 space-y-6">
              {browsers.map((s) => (
                <Reveal key={s.src}>
                  <BrowserFrame src={s.src} alt={s.alt[locale]} url={s.url} />
                </Reveal>
              ))}
            </div>

            {(phones.length > 0 || reels.length > 0) && (
              <div className="mt-6 flex flex-wrap justify-center gap-6 rounded-[32px] border border-white/10 bg-white/[.03] px-6 py-12 sm:gap-10">
                {phones.map((s) => (
                  <Reveal key={s.src} className="w-[min(240px,70vw)]">
                    <PhoneFrame src={s.src} alt={s.alt[locale]} />
                  </Reveal>
                ))}
                {reels.map((s, i) => (
                  <Reveal key={s.src} delay={i * 0.05} className="w-[min(240px,70vw)]">
                    <ReelFrame src={s.src} alt={s.alt[locale]} video={i === 0 ? project.video : undefined} />
                  </Reveal>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* ------------------------------------------------------ Next project */}
      <section data-tone="dark" className="relative">
        <div className="mx-auto w-full max-w-6xl px-5 pb-20">
          <Link
            href={`/${locale}/projects/${next.slug}`}
            className="group grid items-center gap-6 border-t border-white/10 pt-10 sm:grid-cols-[1fr_auto]"
          >
            <div>
              <p className={label}>{t.projects.next}</p>
              <p className="mt-3 text-[clamp(1.6rem,4vw,3rem)] font-semibold leading-tight tracking-[-0.045em] text-white transition-colors group-hover:text-prism-a">
                {next.title[locale]}
              </p>
              <p className="mt-1 text-[15px] text-haze-300">{next.tagline[locale]}</p>
            </div>
            <span className="grid size-14 place-items-center rounded-full border border-white/15 text-white transition-all duration-500 group-hover:border-white group-hover:bg-white group-hover:text-ink-950">
              <ArrowRight className="size-5 transition-transform duration-500 group-hover:translate-x-0.5" />
            </span>
          </Link>
        </div>
      </section>

      <ProjectsCta kind={project.kind} context={{ project: title }} />
    </>
  );
}

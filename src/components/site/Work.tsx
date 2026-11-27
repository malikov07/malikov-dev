"use client";

import { motion, useMotionValue, useScroll, useTransform } from "motion/react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useLocale } from "@/components/i18n/LocaleProvider";
import ProjectCover from "@/components/projects/ProjectCover";
import { Eyebrow } from "@/components/ui/Button";
import { fill } from "@/lib/i18n";
import { FEATURED, PROJECT_BY_SLUG, PROJECTS } from "@/lib/projects";

/**
 * Real projects as a horizontal gallery: the section pins, and scrolling down
 * slides a row of project tiles sideways past the reader. Each tile opens the
 * project's own page; the last one opens the full list.
 *
 * The section's height is set from the row's measured width, so one pixel of
 * scroll moves the row one pixel — it never feels faster or slower than the
 * wheel.
 */
export default function Work() {
  const { locale, t } = useLocale();
  const items = FEATURED.map((slug) => PROJECT_BY_SLUG[slug]).filter(Boolean);

  const section = useRef<HTMLElement | null>(null);
  const viewport = useRef<HTMLDivElement | null>(null);
  const track = useRef<HTMLDivElement | null>(null);
  const distance = useMotionValue(0);
  const [height, setHeight] = useState<string>("400vh");

  useEffect(() => {
    const measure = () => {
      if (!track.current || !viewport.current) return;
      const d = Math.max(0, track.current.scrollWidth - viewport.current.clientWidth);
      distance.set(d);
      setHeight(`calc(${d}px + 100svh)`);
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (track.current) ro.observe(track.current);
    if (viewport.current) ro.observe(viewport.current);
    return () => ro.disconnect();
  }, [distance]);

  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const x = useTransform(() => -scrollYProgress.get() * distance.get());

  return (
    <section
      ref={section}
      id="work"
      data-tone="dark"
      className="relative scroll-mt-0 text-white"
      style={{ height }}
    >
      <div ref={viewport} className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden">
        <motion.div
          ref={track}
          style={{ x }}
          className="flex w-max items-stretch gap-5 px-5 sm:gap-6 lg:px-[max(1.25rem,calc((100vw-72rem)/2+1.25rem))]"
        >
          {/* Heading panel — the first thing in the row. */}
          <div className="flex w-[82vw] shrink-0 flex-col justify-center pr-6 sm:w-[46vw] lg:w-[32rem]">
            <Eyebrow className="self-start">{t.work.eyebrow}</Eyebrow>
            <h2 className="mt-6 text-balance text-[clamp(1.9rem,4.2vw,3.5rem)] font-semibold leading-[1.02] tracking-[-0.045em]">
              {t.work.title} <span className="prism-text">{t.work.accent}</span>
            </h2>
            <p className="mt-6 max-w-md text-[16px] leading-relaxed text-haze-200 sm:text-[17px]">{t.work.lead}</p>
            <Link
              href={`/${locale}/projects`}
              className="group mt-8 inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/[.05] px-5 py-2.5 text-[14px] font-semibold backdrop-blur-md transition hover:border-white/35 hover:bg-white/[.1]"
            >
              {t.work.all}
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>

          {items.map((p, i) => (
            <Link
              key={p.slug}
              href={`/${locale}/projects/${p.slug}`}
              className="group flex h-[min(72svh,620px)] w-[84vw] shrink-0 flex-col sm:w-[62vw] lg:w-[44rem]"
            >
              <div className="relative min-h-0 flex-1 overflow-hidden rounded-[30px] ring-1 ring-white/10 transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[.985]">
                <ProjectCover project={p} className="absolute inset-0" />
                <span className="absolute left-6 top-5 rounded-full bg-black/25 px-2.5 py-1 font-mono text-[11px] text-white/85 backdrop-blur-md">
                  {String(i + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
                </span>
              </div>
              <div className="flex items-start justify-between gap-6 pt-5">
                <div className="min-w-0">
                  <p className="text-[12px] font-medium uppercase tracking-[0.16em] text-haze-400">
                    {t.projects.filters[p.kind as keyof typeof t.projects.filters] ?? ""} · {p.year}
                  </p>
                  <h3 className="mt-1.5 text-[clamp(1.2rem,1.8vw,1.6rem)] font-semibold leading-tight tracking-[-0.03em]">
                    {p.title[locale]}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 max-w-lg text-[15px] leading-relaxed text-haze-300">{p.summary[locale]}</p>
                </div>
                <span className="grid size-12 shrink-0 place-items-center rounded-full border border-white/15 transition-all duration-500 group-hover:rotate-45 group-hover:border-white group-hover:bg-white group-hover:text-ink-950">
                  <ArrowUpRight className="size-5" />
                </span>
              </div>
            </Link>
          ))}

          {/* The last panel: the full list. */}
          <Link
            href={`/${locale}/projects`}
            className="group glass flex h-[min(72svh,620px)] w-[84vw] shrink-0 flex-col justify-between rounded-[30px] p-8 sm:w-[46vw] sm:p-10 lg:w-[28rem]"
          >
            <span className="font-mono text-[12px] text-white/50">+{PROJECTS.length - items.length}</span>
            <div>
              <h3 className="text-balance text-[clamp(1.6rem,2.4vw,2.1rem)] font-semibold leading-[1.05] tracking-[-0.04em]">
                {t.work.allTitle}
              </h3>
              <p className="mt-4 text-[15px] leading-relaxed text-haze-300">
                {fill(t.work.allBody, { count: PROJECTS.length })}
              </p>
              <span className="mt-8 inline-flex h-14 items-center gap-2.5 rounded-full bg-white px-7 text-[15px] font-medium text-ink-950 shadow-[0_10px_34px_-10px_rgba(108,242,200,.7)] transition duration-300 group-hover:-translate-y-0.5">
                {t.work.all}
                <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            </div>
          </Link>
        </motion.div>

        {/* How far along the row you are. */}
        <div className="mx-auto mt-8 h-[2px] w-[min(72rem,calc(100vw-2.5rem))] overflow-hidden rounded-full bg-white/10">
          <motion.div style={{ scaleX: scrollYProgress }} className="h-full origin-left bg-gradient-to-r from-prism-a to-prism-b" />
        </div>
      </div>
    </section>
  );
}

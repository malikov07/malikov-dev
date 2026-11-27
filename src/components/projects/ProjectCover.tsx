"use client";

import { CheckCircle2, FileText, GraduationCap } from "lucide-react";
import { useLocale } from "@/components/i18n/LocaleProvider";
import { Fit } from "@/components/site/Scenes";
import type { Locale } from "@/lib/i18n/config";
import type { Project } from "@/lib/projects";
import { BrowserFrame, PhoneFrame, ReelFrame } from "./Frames";

/**
 * A project's cover: its real screens, framed and composed on the project's
 * own colour. Drawn on the same fixed 560×420 stage as the homepage scenes and
 * scaled to whatever tile holds it, so every card composes identically.
 */
export default function ProjectCover({
  project,
  className = "relative",
  padding = 0.86,
  eager = false,
  play = false,
}: {
  project: Project;
  className?: string;
  padding?: number;
  eager?: boolean;
  /** Play a project's video loop (detail page), rather than its still. */
  play?: boolean;
}) {
  return (
    // `className` carries the positioning (`relative`, or `absolute inset-0`
    // when it fills a tile), so it is never fixed here to fight it.
    <div className={`overflow-hidden ${className}`} style={{ background: project.tone }}>
      {/* Soft light from the top-left, so flat gradients read as a lit surface. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(90%_70%_at_15%_0%,rgba(255,255,255,.28),transparent_60%)]"
      />
      <Fit padding={padding}>
        <Composition project={project} eager={eager} play={play} />
      </Fit>
    </div>
  );
}

function Composition({ project, eager, play }: { project: Project; eager: boolean; play: boolean }) {
  const { locale } = useLocale();
  const browsers = project.shots.filter((s) => s.frame === "browser");
  const phones = project.shots.filter((s) => s.frame === "phone");
  const reels = project.shots.filter((s) => s.frame === "reel");

  if (project.scene === "dorm-bot") return <DormScene locale={locale} />;

  if (reels.length) {
    const [a, b, c] = reels;
    return (
      <div className="relative h-full w-full">
        {b && (
          <ReelFrame src={b.src} alt={b.alt[locale]} eager={eager} className="absolute left-[46px] top-[62px] w-[150px] -rotate-[7deg] opacity-90" />
        )}
        {c && (
          <ReelFrame src={c.src} alt={c.alt[locale]} eager={eager} className="absolute right-[46px] top-[62px] w-[150px] rotate-[7deg] opacity-90" />
        )}
        <ReelFrame
          src={a.src}
          alt={a.alt[locale]}
          video={play ? project.video : undefined}
          eager={eager}
          className="absolute left-1/2 top-[6px] w-[196px] -translate-x-1/2"
        />
      </div>
    );
  }

  if (!browsers.length && phones.length) {
    const [a, b, c] = phones;
    return (
      <div className="relative h-full w-full">
        {b && (
          <PhoneFrame src={b.src} alt={b.alt[locale]} eager={eager} className="absolute left-[40px] top-[44px] w-[156px] -rotate-[6deg]" />
        )}
        {c && (
          <PhoneFrame src={c.src} alt={c.alt[locale]} eager={eager} className="absolute right-[40px] top-[44px] w-[156px] rotate-[6deg]" />
        )}
        <PhoneFrame src={a.src} alt={a.alt[locale]} eager={eager} className="absolute left-1/2 top-0 w-[194px] -translate-x-1/2" />
      </div>
    );
  }

  const [main, second] = browsers;
  const phone = phones[0];

  if (second && !phone) {
    // Two pages, one behind the other.
    return (
      <div className="relative h-full w-full">
        <BrowserFrame src={second.src} alt={second.alt[locale]} url={second.url} eager={eager} className="absolute right-0 top-0 w-[430px] opacity-95" />
        <BrowserFrame src={main.src} alt={main.alt[locale]} url={main.url} eager={eager} className="absolute bottom-0 left-0 w-[450px]" />
      </div>
    );
  }

  return (
    <div className="relative h-full w-full">
      <BrowserFrame
        src={main.src}
        alt={main.alt[locale]}
        url={main.url}
        eager={eager}
        className="absolute left-0 top-[34px] w-[480px]"
      />
      {phone && (
        <PhoneFrame
          src={phone.src}
          alt={phone.alt[locale]}
          eager={eager}
          className="absolute bottom-0 right-0 w-[136px]"
        />
      )}
    </div>
  );
}

/* --------------------------------------------------------------------------
   The dormitory bot has no screenshots to show, so its cover is drawn: the
   chat as a student saw it, and the admission figures from the project report.
   -------------------------------------------------------------------------- */

const DORM_COPY: Record<
  Locale,
  { title: string; step: string; doc: string; result: string; ok: string; applied: string; admitted: string }
> = {
  en: {
    title: "TTPU Dormitory",
    step: "Step 4 of 6 · Upload your documents",
    doc: "passport.pdf",
    result: "Congratulations! You have been admitted to the dormitory.",
    ok: "Your application is saved",
    applied: "applications",
    admitted: "admitted",
  },
  ru: {
    title: "Общежитие ТТПУ",
    step: "Шаг 4 из 6 · Загрузите документы",
    doc: "pasport.pdf",
    result: "Поздравляем! Вы приняты в общежитие.",
    ok: "Ваша заявка сохранена",
    applied: "заявок",
    admitted: "заселено",
  },
  uz: {
    title: "TTPU Yotoqxona",
    step: "6 qadamdan 4-si · Hujjatlarni yuklang",
    doc: "pasport.pdf",
    result: "Tabriklaymiz! Siz yotoqxonaga qabul qilindingiz.",
    ok: "Arizangiz saqlandi",
    applied: "ta ariza",
    admitted: "qabul qilindi",
  },
};

function DormScene({ locale }: { locale: Locale }) {
  const c = DORM_COPY[locale];
  return (
    <div className="relative h-full w-full">
      <PhoneFrame className="absolute left-1/2 top-0 w-[194px] -translate-x-1/2">
        <div className="flex h-full flex-col rounded-[24px] bg-[#cfe0f5]">
          <div className="flex items-center gap-2 bg-white px-3 pb-2 pt-6">
            <span className="grid size-7 place-items-center rounded-full bg-[#2563eb] text-white">
              <GraduationCap className="size-3.5" />
            </span>
            <span className="text-[10px] font-semibold leading-tight text-[#0b0c10]">
              {c.title}
              <span className="block text-[8px] font-normal text-black/45">bot</span>
            </span>
          </div>
          <div className="flex flex-1 flex-col justify-end gap-1.5 p-2">
            <span className="max-w-[88%] rounded-xl rounded-bl-sm bg-white px-2 py-1.5 text-[8.5px] leading-snug text-[#0b0c10]">
              {c.step}
            </span>
            <span className="ml-auto flex items-center gap-1.5 rounded-xl rounded-br-sm bg-[#dcf8c6] px-2 py-1.5 text-[8.5px] text-[#0b0c10]">
              <FileText className="size-3 text-[#2563eb]" />
              {c.doc}
            </span>
            <span className="max-w-[88%] rounded-xl rounded-bl-sm bg-white px-2 py-1.5 text-[8.5px] leading-snug text-[#0b0c10]">
              ✅ {c.ok}
            </span>
            <span className="max-w-[92%] rounded-xl rounded-bl-sm bg-white px-2 py-1.5 text-[8.5px] font-semibold leading-snug text-[#0b0c10]">
              🎉 {c.result}
            </span>
            <div className="mt-1 grid grid-cols-2 gap-1">
              {["O‘zbekcha", "Русский"].map((l) => (
                <span key={l} className="rounded-lg bg-white/70 py-1 text-center text-[8px] text-[#2563eb]">
                  {l}
                </span>
              ))}
            </div>
          </div>
        </div>
      </PhoneFrame>

      <div className="absolute left-[14px] top-[96px] rounded-2xl bg-white/95 px-4 py-3 shadow-[0_30px_60px_-24px_rgba(0,0,0,.6)]">
        <div className="font-heading text-[30px] font-semibold leading-none tracking-[-0.04em] text-[#0b0c10]">409</div>
        <div className="mt-1 text-[11px] text-black/55">{c.applied}</div>
      </div>
      <div className="absolute bottom-[54px] right-[14px] flex items-center gap-3 rounded-2xl bg-white/95 px-4 py-3 shadow-[0_30px_60px_-24px_rgba(0,0,0,.6)]">
        <CheckCircle2 className="size-6 text-[#16a34a]" />
        <div>
          <div className="font-heading text-[30px] font-semibold leading-none tracking-[-0.04em] text-[#0b0c10]">175</div>
          <div className="mt-1 text-[11px] text-black/55">{c.admitted}</div>
        </div>
      </div>
    </div>
  );
}

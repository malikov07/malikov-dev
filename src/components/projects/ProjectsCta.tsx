"use client";

import { useLocale } from "@/components/i18n/LocaleProvider";
import RequestButton from "@/components/site/RequestButton";
import Magnetic from "@/components/ui/Magnetic";
import { Reveal } from "@/components/ui/Reveal";
import type { RequestContext } from "@/components/request/RequestProvider";
import type { ProjectKind } from "@/lib/catalog";

/** The closing call to action on the project pages. */
export default function ProjectsCta({
  kind,
  context,
}: {
  kind?: ProjectKind;
  context?: RequestContext;
}) {
  const { t } = useLocale();
  return (
    <section data-tone="dark" className="relative">
      <div className="mx-auto w-full max-w-6xl px-5 pb-28 sm:pb-36">
        <Reveal>
          <div className="glass relative overflow-hidden rounded-[32px] px-6 py-14 text-center sm:px-12 sm:py-20">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_80%_at_50%_0%,rgba(108,242,200,.16),transparent_70%)]"
            />
            <h2 className="relative mx-auto max-w-2xl text-balance text-[clamp(1.8rem,4vw,3.2rem)] font-semibold leading-[1.04] tracking-[-0.045em] text-white">
              {t.projects.ctaTitle}
            </h2>
            <p className="relative mx-auto mt-5 max-w-lg text-[16px] leading-relaxed text-haze-200 sm:text-[17px]">
              {t.projects.ctaBody}
            </p>
            <div className="relative mt-9 flex justify-center">
              <Magnetic strength={0.25}>
                <RequestButton size="lg" kind={kind} context={context} className="px-9">
                  {context?.project ? t.projects.similar : t.projects.cta}
                  <span className="ml-1 text-ink-950/40">→</span>
                </RequestButton>
              </Magnetic>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

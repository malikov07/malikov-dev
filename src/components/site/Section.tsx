import type { ReactNode } from "react";
import { Eyebrow } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

/**
 * Shared section shell: rhythm, heading treatment and max width.
 *
 * Every chapter is dark and transparent, so the aurora the hero opens on runs
 * behind the whole page. `data-tone="dark"` is what keeps the 3D layer drawing
 * (see Background3D) and the nav in its white-on-dark state.
 */
export default function Section({
  id,
  eyebrow,
  title,
  accent,
  lead,
  children,
  align = "left",
  className = "",
}: {
  id?: string;
  eyebrow: string;
  title: string;
  /** Lit with the prism gradient, after the title. */
  accent?: string;
  lead?: string;
  children: ReactNode;
  align?: "center" | "left";
  className?: string;
}) {
  const centered = align === "center";

  return (
    <section id={id} data-tone="dark" className={`relative w-full scroll-mt-24 ${className}`}>
      <div className="mx-auto w-full max-w-6xl px-5 py-24 sm:py-32">
        <div className={centered ? "text-center" : ""}>
          <Reveal>
            <Eyebrow>{eyebrow}</Eyebrow>
          </Reveal>

          <Reveal delay={0.06}>
            <h2
              className={`mt-6 max-w-4xl text-balance text-[clamp(1.9rem,4.6vw,3.7rem)] font-semibold leading-[1.02] tracking-[-0.045em] text-white ${
                centered ? "mx-auto" : ""
              }`}
            >
              {title}
              {accent && (
                <>
                  {" "}
                  <span className="prism-text">{accent}</span>
                </>
              )}
            </h2>
          </Reveal>

          {lead && (
            <Reveal delay={0.12}>
              <p
                className={`mt-6 max-w-2xl text-balance text-[16px] leading-relaxed text-haze-200 sm:text-[18px] ${
                  centered ? "mx-auto" : ""
                }`}
              >
                {lead}
              </p>
            </Reveal>
          )}
        </div>

        <div className="mt-14 sm:mt-20">{children}</div>
      </div>
    </section>
  );
}

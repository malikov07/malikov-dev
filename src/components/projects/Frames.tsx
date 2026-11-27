import type { ReactNode } from "react";

/**
 * Device frames for real screenshots. Plain markup with no client code, so the
 * project pages can render them on the server.
 *
 * Images are plain <img> rather than next/image: the covers are scaled as a
 * whole by `Fit`, so the browser — not a `sizes` guess — has to pick the
 * resolution, and the files in /public/projects are already sized WebP.
 */

function Dots() {
  return (
    <span className="flex gap-1.5">
      {["#ff5f57", "#febc2e", "#28c840"].map((c) => (
        <span key={c} className="size-2.5 rounded-full" style={{ background: c }} />
      ))}
    </span>
  );
}

export function BrowserFrame({
  src,
  alt,
  url,
  className = "",
  ratio = "16 / 10",
  eager = false,
}: {
  src: string;
  alt: string;
  url?: string;
  className?: string;
  /** Aspect ratio of the visible page area. */
  ratio?: string;
  eager?: boolean;
}) {
  return (
    <figure
      className={`overflow-hidden rounded-[14px] bg-white shadow-[0_40px_90px_-30px_rgba(0,0,0,.65)] ring-1 ring-black/10 ${className}`}
    >
      <div className="flex items-center gap-3 border-b border-black/[.06] bg-[#f4f5f8] px-3.5 py-2.5">
        <Dots />
        {url && (
          <span className="mx-auto flex h-6 min-w-0 max-w-[60%] flex-1 items-center justify-center truncate rounded-md bg-white px-3 font-mono text-[11px] text-black/45 ring-1 ring-black/[.05]">
            {url}
          </span>
        )}
        {url && <span className="w-[46px]" aria-hidden />}
      </div>
      <img
        src={src}
        alt={alt}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        className="block w-full object-cover object-top"
        style={{ aspectRatio: ratio }}
      />
    </figure>
  );
}

// Phone and reel frames need a positioning context for what is layered inside
// them, but the caller often positions the frame itself (`absolute …`). So
// `relative` is the default value of `className`, never hard-coded beside it,
// where it would win over the caller's `absolute` and drop the frame into flow.

export function PhoneFrame({
  src,
  alt,
  className = "relative",
  eager = false,
  children,
}: {
  src?: string;
  alt?: string;
  className?: string;
  eager?: boolean;
  /** Drawn screen content instead of an image. */
  children?: ReactNode;
}) {
  return (
    <figure
      className={`overflow-hidden rounded-[30px] border-[6px] border-[#0b0c10] bg-[#0b0c10] shadow-[0_40px_80px_-28px_rgba(0,0,0,.75)] ${className}`}
      style={{ aspectRatio: "9 / 19.5" }}
    >
      <span className="absolute left-1/2 top-1.5 z-10 h-[14px] w-[34%] -translate-x-1/2 rounded-full bg-[#0b0c10]" aria-hidden />
      {children ?? (
        <img
          src={src}
          alt={alt ?? ""}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          className="block h-full w-full rounded-[24px] object-cover object-top"
        />
      )}
    </figure>
  );
}

export function ReelFrame({
  src,
  alt,
  video,
  className = "relative",
  eager = false,
}: {
  src: string;
  alt: string;
  /** A short silent loop to play over the still. */
  video?: string;
  className?: string;
  eager?: boolean;
}) {
  return (
    <figure
      className={`overflow-hidden rounded-[22px] bg-black shadow-[0_40px_80px_-28px_rgba(0,0,0,.75)] ring-1 ring-white/15 ${className}`}
      style={{ aspectRatio: "9 / 16" }}
    >
      <img
        src={src}
        alt={alt}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover"
      />
      {video && (
        <video
          src={video}
          poster={src}
          muted
          loop
          autoPlay
          playsInline
          preload="metadata"
          className="absolute inset-0 h-full w-full object-cover"
          aria-hidden
        />
      )}
    </figure>
  );
}

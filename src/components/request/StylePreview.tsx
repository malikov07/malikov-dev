import type { DesignStyle } from "@/lib/catalog";

/**
 * A real picture of a small website in the style, so the client chooses by
 * looking at something that reads as an actual site, not a recoloured mock.
 *
 * The images live in /public/styles/<id>.webp and are made by
 * brand/style-samples (`node render.mjs`): eight are drawn there as made-up
 * businesses, Liquid Glass is this site's own homepage and 3D is the MELORA
 * sample's dishes. Plain <img>, as in Frames.tsx: the files are already sized
 * WebP, and in the turning ring the browser should pick the resolution.
 */
export default function StylePreview({
  style,
  className = "",
}: {
  style: DesignStyle;
  className?: string;
}) {
  return (
    <div
      className={`relative w-full overflow-hidden ${className}`}
      style={{ background: style.preview.bg }}
      aria-hidden
    >
      <img
        src={`/styles/${style.id}.webp`}
        alt=""
        width={880}
        height={523}
        loading="lazy"
        decoding="async"
        draggable={false}
        className="absolute inset-0 size-full object-cover object-top"
      />
    </div>
  );
}

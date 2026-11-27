import { Manrope, Unbounded } from "next/font/google";

// Headlines: Unbounded — wide, round and heavy, set very large. Body: Manrope.
// Both carry Cyrillic, which Russian needs; Uzbek is Latin. Accent words stay in
// the heading face and take the prism gradient (`.prism-text`), so every
// language renders its accents the same way.
//
// Shared by the site and the admin layouts, which each own an <html>.
const unbounded = Unbounded({
  variable: "--font-unbounded",
  subsets: ["latin", "cyrillic"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin", "cyrillic"],
  display: "swap",
});

/** Put on <html> so `--font-sans` and `--font-heading` resolve. */
export const fontVariables = `${unbounded.variable} ${manrope.variable}`;

import CtaBand from "@/components/site/CtaBand";
import Faq from "@/components/site/Faq";
import Hero from "@/components/site/Hero";
import Manifesto from "@/components/site/Manifesto";
import Process from "@/components/site/Process";
import Services from "@/components/site/Services";
import SiteShell from "@/components/site/SiteShell";
import StyleStrip from "@/components/site/StyleStrip";
import Ticker from "@/components/site/Ticker";
import Work from "@/components/site/Work";

/**
 * Every chapter sits on the same aurora the hero opens on: the sections are
 * transparent over the fixed 3D layer (`data-tone="dark"`).
 *
 *   Hero      pinned; the UI on a 3D phone and browser floats off the screens,
 *             snaps back together, lights up, then the pair recedes into the
 *             aurora
 *   Manifesto · Services · Ticker
 *   Work      real projects, as a pinned horizontal gallery (→ /projects)
 *   Styles    the ten design styles on a 3D carousel
 *   Process · FAQ
 *   CTA       where the devices return · Footer
 */
export default function Home() {
  return (
    <SiteShell>
      <Hero />
      <Manifesto />
      <Services />
      <Ticker />
      <Work />
      <StyleStrip />
      <Process />
      <Faq />
      <CtaBand />
    </SiteShell>
  );
}

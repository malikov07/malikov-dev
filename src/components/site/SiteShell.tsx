import type { ReactNode } from "react";
import RequestProvider from "@/components/request/RequestProvider";
import Background3D from "@/components/three/Background3D";
import Footer from "./Footer";
import Nav from "./Nav";
import ScrollProgress from "./ScrollProgress";
import SmoothScroll from "./SmoothScroll";

/**
 * Everything around a page's own content: the fixed aurora layer behind it,
 * eased scrolling, the nav, the footer, and the request dialog any button on
 * the page can open. Shared by the homepage and the project pages, so they
 * read as one site.
 */
export default function SiteShell({ children }: { children: ReactNode }) {
  return (
    <RequestProvider>
      <SmoothScroll />
      <Background3D />
      <ScrollProgress />
      <Nav />
      <main className="relative flex-1">{children}</main>
      <Footer />
    </RequestProvider>
  );
}

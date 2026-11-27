import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProjectDetail from "@/components/projects/ProjectDetail";
import SiteShell from "@/components/site/SiteShell";
import { isLocale, LOCALES } from "@/lib/i18n/config";
import { PROJECT_BY_SLUG, PROJECTS } from "@/lib/projects";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/projects/[slug]">): Promise<Metadata> {
  const { locale, slug } = await params;
  const project = PROJECT_BY_SLUG[slug];
  if (!isLocale(locale) || !project) return {};
  const cover = project.shots[0]?.src;
  return {
    title: project.title[locale],
    description: project.summary[locale],
    alternates: {
      canonical: `/${locale}/projects/${slug}`,
      languages: Object.fromEntries(LOCALES.map((l) => [l, `/${l}/projects/${slug}`])),
    },
    openGraph: {
      title: `${project.title[locale]} · IT-Network`,
      description: project.summary[locale],
      ...(cover ? { images: [cover] } : {}),
    },
  };
}

export default async function ProjectPage({ params }: PageProps<"/[locale]/projects/[slug]">) {
  const { locale, slug } = await params;
  const project = PROJECT_BY_SLUG[slug];
  if (!isLocale(locale) || !project) notFound();
  return (
    <SiteShell>
      <ProjectDetail project={project} />
    </SiteShell>
  );
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProjectsIndex from "@/components/projects/ProjectsIndex";
import SiteShell from "@/components/site/SiteShell";
import { getDictionary } from "@/lib/i18n";
import { isLocale, LOCALES } from "@/lib/i18n/config";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/projects">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = getDictionary(locale);
  return {
    title: t.projects.metaTitle,
    description: t.projects.metaDescription,
    alternates: {
      canonical: `/${locale}/projects`,
      languages: Object.fromEntries(LOCALES.map((l) => [l, `/${l}/projects`])),
    },
    openGraph: { title: `${t.projects.metaTitle} · IT-Network`, description: t.projects.metaDescription },
  };
}

export default async function ProjectsPage({ params }: PageProps<"/[locale]/projects">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return (
    <SiteShell>
      <ProjectsIndex />
    </SiteShell>
  );
}

import { notFound } from "next/navigation";
import { ProjectsPage } from "@/components/projects/ProjectsPage";
import { projectsMetadata } from "@/components/projects/metadata";

type Props = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  return locale === "en" || locale === "el" ? projectsMetadata(locale) : {};
}
export default async function Page({ params }: Props) {
  const { locale } = await params;
  if (locale !== "en" && locale !== "el") notFound();
  return <ProjectsPage />;
}

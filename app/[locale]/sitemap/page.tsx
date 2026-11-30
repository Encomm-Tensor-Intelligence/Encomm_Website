import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SitemapPage } from "@/components/projects/SitemapPage";
import { projectsCopy } from "@/content/projects";

type Props = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (locale !== "en" && locale !== "el") return {};
  return {
    title: projectsCopy[locale].sitemap.meta.title,
    alternates: {
      canonical: `/${locale}/sitemap`,
      languages: { en: "/en/sitemap", el: "/el/sitemap", "x-default": "/en/sitemap" },
    },
  };
}
export default async function Page({ params }: Props) {
  const { locale } = await params;
  if (locale !== "en" && locale !== "el") notFound();
  return <SitemapPage />;
}

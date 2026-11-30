import type { Metadata } from "next";
import { projectsCopy } from "@/content/projects";

export function projectsMetadata(locale: "en" | "el"): Metadata {
  const { title, description } = projectsCopy[locale].page.meta;
  return {
    title,
    description,
    alternates: {
      canonical: `/${locale}/projects`,
      languages: { en: "/en/projects", el: "/el/projects", "x-default": "/en/projects" },
    },
    openGraph: {
      title,
      description,
      url: `/${locale}/projects`,
      locale: locale === "el" ? "el_GR" : "en_US",
      alternateLocale: locale === "el" ? ["en_US"] : ["el_GR"],
      type: "website",
      images: ["/media/architect/architect-overview-poster.webp"],
    },
  };
}

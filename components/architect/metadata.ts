import type { Metadata } from "next";
import { architectCopy } from "@/content/architect";

export function architectMetadata(locale: "en" | "el"): Metadata {
  const { title, description } = architectCopy[locale].page.meta;
  return {
    title,
    description,
    alternates: {
      canonical: `/${locale}/architect`,
      languages: { en: "/en/architect", el: "/el/architect", "x-default": "/en/architect" },
    },
    openGraph: {
      title,
      description,
      url: `/${locale}/architect`,
      locale: locale === "el" ? "el_GR" : "en_US",
      alternateLocale: locale === "el" ? ["en_US"] : ["el_GR"],
      type: "website",
      images: ["/media/architect/architect-overview-poster.webp"],
    },
    other: { "content-language": locale },
  };
}

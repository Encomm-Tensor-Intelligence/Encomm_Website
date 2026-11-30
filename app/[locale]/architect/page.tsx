import { notFound } from "next/navigation";
import { ArchitectPage } from "@/components/architect/ArchitectPage";
import { architectMetadata } from "@/components/architect/metadata";
type Props = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: Props) { const { locale } = await params; return locale === "en" || locale === "el" ? architectMetadata(locale) : {}; }
export default async function Page({ params }: Props) { const { locale } = await params; if (locale !== "en" && locale !== "el") notFound(); return <ArchitectPage />; }

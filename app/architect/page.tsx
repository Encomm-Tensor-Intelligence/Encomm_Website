import { ArchitectPage } from "@/components/architect/ArchitectPage";
import { architectMetadata } from "@/components/architect/metadata";
export function generateMetadata() { return architectMetadata("en"); }
export default function Page() { return <ArchitectPage />; }

import { ProjectsPage } from "@/components/projects/ProjectsPage";
import { projectsMetadata } from "@/components/projects/metadata";

export function generateMetadata() { return projectsMetadata("en"); }
export default function Page() { return <ProjectsPage />; }

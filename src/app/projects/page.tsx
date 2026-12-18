import type { Metadata } from "next";

import { AllProjects } from "@/components/sections/all-projects";
import { TechStack } from "@/components/sections/tech-stack";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "All projects",
  description:
    "Every side project — shipped, archived or abandoned — filterable by tech and tag.",
  path: "/projects",
});

/** The full archive: the tech map on top filters the project list below it. */
export default function ProjectsPage() {
  return (
    <>
      <TechStack />
      <AllProjects />
    </>
  );
}

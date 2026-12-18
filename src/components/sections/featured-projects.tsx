import { ActionLink } from "@/components/ui/action-link";
import { ProjectCard } from "@/components/ui/project-card";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { getFeaturedProjects } from "@/lib/content/projects";

/**
 * Hand-picked side projects — the four strongest from the GitHub archive.
 * Everything else lives on /projects.
 */
export function FeaturedProjects() {
  const projects = getFeaturedProjects();

  if (projects.length === 0) return null;

  return (
    <Section
      id="projects"
      callsign="Side"
      title="Side projects I ship on my own time"
      lede="Each one shipped, with the write-up on what broke, what it cost and what I would do differently."
    >
      <div className="grid gap-6 lg:grid-cols-2">
        {projects.map((project, index) => (
          <Reveal key={project.frontmatter.slug} delay={index * 0.08}>
            <ProjectCard project={project} priority={index === 0} />
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.2}>
        <div className="mt-8 sm:mt-10">
          <ActionLink href="/projects" className="w-full sm:w-auto">
            See every project
          </ActionLink>
        </div>
      </Reveal>
    </Section>
  );
}

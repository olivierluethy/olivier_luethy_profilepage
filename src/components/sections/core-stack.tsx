import { ActionLink } from "@/components/ui/action-link";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { coreStack } from "@/lib/data/core-stack";
import { techIcon } from "@/lib/tech-icons";

/**
 * The short stack: what I use every day, in four groups. The full,
 * project-derived tech map lives on /projects next to the archive it filters.
 */
export function CoreStack() {
  return (
    <Section id="stack" callsign="Stack" title="The stack I work in every day">
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {coreStack.map((group, index) => (
          <li key={group.group}>
            <Reveal delay={index * 0.06} className="h-full">
              <div className="h-full rounded-xl border border-line bg-panel p-5">
                <h3 className="font-mono text-hud uppercase text-faint">{group.group}</h3>
                <ul className="mt-4 space-y-3">
                  {group.tech.map((name) => {
                    const icon = techIcon(name);
                    return (
                      <li key={name} className="flex items-center gap-3 text-sm">
                        <svg
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                          className={`size-5 shrink-0 text-muted ${icon.branded ? "" : "opacity-50"}`}
                        >
                          <path d={icon.path} fill="currentColor" />
                        </svg>
                        {name}
                      </li>
                    );
                  })}
                </ul>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
      <Reveal delay={0.2}>
        <div className="mt-8">
          <ActionLink href="/projects" className="w-full sm:w-auto">
            All projects &amp; full tech map
          </ActionLink>
        </div>
      </Reveal>
    </Section>
  );
}

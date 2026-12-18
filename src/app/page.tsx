import type { Metadata } from "next";

import { JsonLd } from "@/components/json-ld";
import { SectionNav } from "@/components/section-nav";
import { BeyondWork } from "@/components/sections/beyond-work";
import { ContactCta } from "@/components/sections/contact-cta";
import { CoreStack } from "@/components/sections/core-stack";
import { EmploymentWork } from "@/components/sections/employment-work";
import { Experience } from "@/components/sections/experience";
import { FeaturedProjects } from "@/components/sections/featured-projects";
import { Hackathons } from "@/components/sections/hackathons";
import { Hero } from "@/components/sections/hero";
import { LatestPosts } from "@/components/sections/latest-posts";
import { Maker } from "@/components/sections/maker";
import { buildMetadata } from "@/lib/metadata";
import { personSchema } from "@/lib/schema";
import { site } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: `${site.name} — ${site.jobTitle}`,
  description: site.description,
  path: "/",
  absoluteTitle: true,
});

/**
 * Single-scroll homepage.
 *
 * Section order is deliberate and recruiter-first: work at the current
 * employer sits directly under the hero, then experience and awards. Side
 * projects, maker work and the stack follow as supporting evidence; the full
 * project archive lives on /projects. The order here must match `homeSections`, which
 * drives the jump-nav rail.
 */
export default function Home() {
  return (
    <>
      <JsonLd data={personSchema()} />
      <SectionNav />
      <Hero />
      <EmploymentWork />
      <Experience />
      <Hackathons />
      <FeaturedProjects />
      <Maker />
      <CoreStack />
      <BeyondWork />
      <LatestPosts />
      <ContactCta />
    </>
  );
}

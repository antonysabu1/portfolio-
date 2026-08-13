import { ContactCard } from "@/components/contact/contact-card";
import { Projects } from "@/components/projects/projects";
import { FadeIn } from "@/components/ui/motion-primitives";
import { createMetadata } from "@/lib/metadata";
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = createMetadata({
  title: "Projects",
  description: "Selected work and case studies.",
  path: "/projects",
});

export default function ProjectsPage(): ReactNode {
  return (
    <main id="main-content" className="flex flex-1 flex-col">
      <section className="mx-auto w-full max-w-screen-2xl px-6 pt-28 pb-10 sm:px-10 sm:pt-36 sm:pb-14 lg:px-14">
        <FadeIn className="flex flex-col items-start gap-4">
          <h1 className="font-serif text-[2.5rem] font-medium leading-[1.05] tracking-tight text-foreground md:text-[3rem] lg:text-[3.5rem]">
            My projects
          </h1>
          <p className="max-w-[45ch] text-[18px] leading-[1.4] tracking-tight text-foreground/65 sm:text-[20px]">
            Experiments, labs, and projects I&rsquo;ve built to understand how
            systems break and how to defend them.
          </p>
        </FadeIn>
      </section>
      <Projects />
      <ContactCard />
      <div className="h-12 sm:h-16" />
    </main>
  );
}

import { Achievements } from "@/components/about/achievements";
import { Education } from "@/components/about/education";
import { Experience } from "@/components/about/experience";
import { PolaroidStrip } from "@/components/about/polaroid-strip";
import { Skills } from "@/components/about/skills";
import { Stack } from "@/components/about/stack";
import { ContactCard } from "@/components/contact/contact-card";
import { FadeIn } from "@/components/ui/motion-primitives";
import { createMetadata } from "@/lib/metadata";
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = createMetadata({
  title: "About",
  description: "About me, background, and how to get in touch.",
  path: "/about",
});

export default function AboutPage(): ReactNode {
  return (
    <main id="main-content" className="flex flex-1 flex-col">
      <section className="mx-auto w-full max-w-screen-2xl pt-40 sm:pt-56 px-6 sm:px-10 lg:px-14">
        <PolaroidStrip />
      </section>

      <section className="mx-auto w-full max-w-screen-xl px-6 pt-20 pb-16 sm:px-10 sm:pt-28 sm:pb-24 lg:px-14">
        <FadeIn delay={0.5}>
          <div className="rounded-4xl border border-foreground/5 bg-foreground/1.5 p-8 sm:p-12 dark:bg-foreground/3">
            <h1 className="font-serif text-[1.75rem] font-medium tracking-tight text-foreground sm:text-[2rem]">
              Hello! I&rsquo;m <span className="border-b border-foreground/30 pb-0.5">Antony Sabu</span>.
            </h1>
            <div className="mt-8 space-y-6 text-[17px] leading-[1.7] tracking-tight text-foreground/75 sm:text-[18px]">
              <p>
                A <strong className="font-semibold text-foreground">final-year B.Tech student in Computer Science (Cyber Security)</strong> passionate about finding how systems break and building the defenses that keep them holding. With a foundation in <strong className="font-semibold text-foreground">network security</strong>, <strong className="font-semibold text-foreground">digital forensics</strong>, and <strong className="font-semibold text-foreground">incident response</strong>, I bring hands-on, practical thinking to every challenge.
              </p>
              <p>
                My journey into security began with a simple curiosity about how systems fail. That led me to embrace <strong className="font-semibold text-foreground">hands-on learning</strong> through hackathons, CTFs, and independent security projects — always working to balance defensive craft with a deep understanding of attacker behavior.
              </p>
              <p>
                My internship at the <strong className="font-semibold text-foreground">Cyber Crime Police Station, Kottayam</strong> gave me direct exposure to digital forensics and cybercrime investigation procedures. Currently seeking entry-level roles in <strong className="font-semibold text-foreground">threat detection, incident response, and security analysis</strong>.
              </p>
            </div>

            <div className="mt-12 border-t border-foreground/10 pt-8">
              <h2 className="font-serif text-[1.4rem] font-medium tracking-tight text-foreground sm:text-[1.6rem]">
                Key Highlights
              </h2>
              <ul className="mt-6 space-y-5">
                <li className="flex gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-foreground/5 text-[15px]">★</span>
                  <div>
                    <h3 className="font-medium text-foreground">Hackathon Experience</h3>
                    <p className="mt-1 text-[15px] leading-relaxed text-foreground/75">Top 8 finalist at CineHack.AI National Hackathon out of 80 teams at FISAT, Angamaly.</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-foreground/5 text-[15px]">♻</span>
                  <div>
                    <h3 className="font-medium text-foreground">Law Enforcement Exposure</h3>
                    <p className="mt-1 text-[15px] leading-relaxed text-foreground/75">Interned at Cyber Crime Police Station, Kottayam — studied IT Act, BNS, BNSS, and digital evidence handling.</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-foreground/5 text-[15px]">⚙</span>
                  <div>
                    <h3 className="font-medium text-foreground">Post-Quantum Research</h3>
                    <p className="mt-1 text-[15px] leading-relaxed text-foreground/75">Built Quantum Safe Communication System using CRYSTALS-Kyber key exchange and zero-knowledge architecture.</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-foreground/5 text-[15px]">☆</span>
                  <div>
                    <h3 className="font-medium text-foreground">Leadership &amp; Community</h3>
                    <p className="mt-1 text-[15px] leading-relaxed text-foreground/75">Event Coordinator for Stegosniff CTF (Astra 10.0) and Technical Events Lead for Asthra College Fest.</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </FadeIn>
      </section>

      <section className="mx-auto w-full max-w-screen-xl px-6 pb-20 sm:px-10 sm:pb-28 lg:px-14">
        <FadeIn delay={0.1}>
          <div className="flex flex-col gap-10">
            <Experience />
            <Education />
            <Achievements />
            <Skills />
            <Stack />
          </div>
        </FadeIn>
      </section>

      <ContactCard />
      <div className="h-12 sm:h-16" />
    </main>
  );
}

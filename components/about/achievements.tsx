import { Trophy } from "lucide-react";
import type { ReactNode } from "react";

type Achievement = {
  title: string;
  desc: string;
  highlight: string;
};

const ACHIEVEMENTS: Achievement[] = [
  { title: "CineHack.AI National Hackathon", desc: "Top 8 Finalist out of 80 teams at FISAT, Angamaly", highlight: "National Level" },
  { title: "HackGen AI Hackathon", desc: "Built real-time voice AI model at Kerala Startup Mission, Kochi", highlight: "AI / Voice" },
  { title: "Generative AI Hackathon 2025", desc: "Participated at Technopark Trivandrum — Boston Institute of Analytics", highlight: "Gen-AI" },
  { title: "Mastercard Cybersecurity Simulation", desc: "Certified via Forage — hands-on cybersecurity job simulation", highlight: "Certified" },
  { title: "C-DAC Industrial Visit", desc: "Exposure to Cyber Forensics and Malware Forensics at Trivandrum", highlight: "Forensics" },
  { title: "Stegosniff CTF Coordinator", desc: "Event Coordinator for Astra 10.0 at SJCET — Prize pool: Rs. 1500", highlight: "Leadership" },
];

export function Achievements(): ReactNode {
  return (
    <div className="flex flex-col gap-3">
      <h3 className="text-foreground text-[15px] font-semibold tracking-tight">
        Achievements & Recognition
      </h3>
      <div className="border-foreground/5 bg-foreground/2 dark:bg-foreground/5 relative rounded-4xl border p-2 sm:p-4">
        <ul className="flex flex-col gap-2">
          {ACHIEVEMENTS.map((entry, index) => (
            <li
              key={index}
              className="bg-background border-foreground/5 flex items-center gap-4 rounded-3xl border p-3 sm:p-4"
            >
              <span className="border-foreground/15 inline-flex h-12 w-12 shrink-0 items-center justify-center border rounded-[14px]">
                <Trophy className="h-5 w-5 text-foreground/60" />
              </span>
              <div className="flex min-w-0 flex-col">
                <span className="text-foreground text-[16px] font-semibold tracking-tight sm:text-[17px]">
                  {entry.title}
                </span>
                <span className="text-foreground/65 mt-0.5 text-[13px] tracking-tight sm:text-[14px]">
                  {entry.desc}
                  <span className="text-foreground/30 mx-2">•</span>
                  <span className="text-accent text-emerald-500 font-medium">{entry.highlight}</span>
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

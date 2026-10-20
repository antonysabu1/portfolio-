import {
  ArrowRight,
  Activity,
  Bug,
  Code,
  Lock,
  Map,
  Radar,
  Shield,
  ShieldAlert,
  Terminal,
  Trophy,
  Cpu,
  Github
} from "lucide-react";
import type { ComponentType, ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";

import { FadeIn } from "@/components/ui/motion-primitives";

type Project = {
  id: string;
  icon: ComponentType<{ className?: string }>;
  iconLabel: string;
  title: string;
  description: string;
  tags: string[];
  image?: string;
  imageAlt?: string;
  link: string;
  featured?: boolean;
};

const PROJECTS: Project[] = [
  {
    id: "aegis",
    icon: Shield,
    iconLabel: "Aegis",
    featured: true,
    title: "Aegis — Smart Defense Against Online Harm",
    description: "AI-powered platform detecting online harassment, copyright misuse, and malicious content with real-time threat visualizations. Top 8 out of 80 teams at CineHack.AI National Hackathon, FISAT.",
    tags: ["AI/ML", "Social Media Scanning", "Threat Visualization", "Python"],
    image: "/aegis_ai_thumbnail_1786531581270.png",
    imageAlt: "Aegis AI threat dashboard",
    link: "https://github.com/antonysabu1/Aegis"
  },
  {
    id: "simplehoneypot",
    icon: Bug,
    iconLabel: "Honeypot",
    featured: true,
    title: "Simple Honeypot — Multi-Protocol Deception System",
    description: "Low-interaction honeypot that emulates SSH, Telnet, and a web admin panel to attract, deceive, and log attacker activity. Ships as a hardened Docker container and deploys with a single command.",
    tags: ["Honeypot", "Docker", "SSH Emulation", "Threat Intelligence", "Python"],
    link: "https://github.com/antonysabu1/simplehoneypot"
  },
  {
    id: "relayboy",
    icon: Lock,
    iconLabel: "RelayBoy",
    featured: true,
    title: "Relayboy — Quantum Safe Communication System",
    description: "Post-quantum messaging using CRYSTALS-Kyber key exchange, client-side encryption, and zero-knowledge architecture. S6 Mini Project at SJCET.",
    tags: ["CRYSTALS-Kyber", "Post-Quantum Crypto", "Zero-Knowledge", "Encryption"],
    image: "/relayboy_thumbnail_1786531599151.png",
    imageAlt: "Quantum Safe Communication",
    link: "https://github.com/antonysabu1/Relayboy"
  },
  {
    id: "phishing-detection",
    icon: ShieldAlert,
    iconLabel: "Phishing Detector",
    title: "Phishing Detection Tool",
    description: "Python-based security tool detecting phishing URLs using pattern matching, homograph detection, URL expansion, and integration with VirusTotal and Google Safe Browsing APIs.",
    tags: ["Python", "VirusTotal API", "Homograph Detection", "OSINT", "Security Analysis"],
    link: "https://github.com/antonysabu1/phishing-detection-tool"
  },
  {
    id: "ssh-splunk",
    icon: Activity,
    iconLabel: "SSH Monitor",
    title: "SSH Attack Monitoring using Splunk",
    description: "SIEM-based IDS monitoring SSH authentication logs, detecting brute force attacks, and visualizing threats using Splunk dashboards and automated alerts.",
    tags: ["Splunk", "SIEM", "IDS", "Brute Force Detection", "Log Analysis"],
    link: "https://github.com/antonysabu1/ssh-attack-monitoring-using-splunk"
  },
  {
    id: "port-scan",
    icon: Radar,
    iconLabel: "Port Scan Analyzer",
    title: "Port Scan Analyzer",
    description: "Docker-based detection engineering lab to simulate, analyze, and detect network port scanning and reconnaissance activities. Comprehensive lab for hands-on threat detection practice.",
    tags: ["Docker", "Detection Engineering", "Network Analysis", "Reconnaissance"],
    image: "/nexus_thumbnail_1786531850944.png",
    imageAlt: "IPS Detection Lab",
    link: "https://github.com/antonysabu1/port-scan-analyzer"
  },
  {
    id: "reverse-shell",
    icon: Terminal,
    iconLabel: "Shell Detector",
    title: "Reverse Shell Detector",
    description: "Isolated lab environment for studying reverse shell network patterns, detection techniques, and evasion strategies through controlled simulations and live traffic analysis.",
    tags: ["Network Analysis", "Malware Detection", "Live Traffic", "Detection Lab"],
    image: "/shellsnare_thumbnail_1786531882904.png",
    imageAlt: "Reverse Shell IDS",
    link: "https://github.com/antonysabu1/reverse-shell-detector-"
  },
  {
    id: "honeypot-adapter",
    icon: Bug,
    iconLabel: "Honeypot Adapter",
    title: "Honeypot Adapter",
    description: "Adapter component for honeypot systems, enabling flexible integration and enhanced data collection capabilities.",
    tags: ["Honeypot", "Python", "Adapter Pattern"],
    link: "https://github.com/antonysabu1/honeypot_adapter"
  },
  {
    id: "ip-geolocation",
    icon: Map,
    iconLabel: "IP Geolocator",
    title: "IP Geolocation Finder",
    description: "Flask web app that fetches and visualizes the geolocation of any IP address. Displays city, country, coordinates, and an interactive Leaflet.js map with search history and dark UI.",
    tags: ["Flask", "Python", "Web App", "Geolocation API", "Leaflet.js"],
    link: "https://github.com/antonysabu1/ip-geolocation-finder"
  },
  {
    id: "login-guard",
    icon: ShieldAlert,
    iconLabel: "Login Guard",
    title: "Login Guard — Auth Defense Daemon",
    description: "Watches Linux auth logs for brute-force patterns, enriches with GeoIP, and fires Telegram/Email/SMS alerts plus active IP blocking.",
    tags: ["Host Hardening", "Python", "GeoIP", "Telegram Alerts"],
    image: "/login_guard_thumbnail_1786531866103.png",
    imageAlt: "Auth Defense Daemon",
    link: "https://github.com/antonysabu1/Login_Guard"
  },
  {
    id: "scapy-sniffer",
    icon: Activity,
    iconLabel: "Scapy Sniffer",
    title: "Network Sniffer & Analyzer",
    description: "Scapy-based packet sniffer that decodes and visualizes live traffic, fingerprints protocols, and exports forensic PCAPs.",
    tags: ["Scapy", "Python", "Packet Analysis", "PCAP"],
    image: "/scapy_sniffer_thumbnail_1786531904925.png",
    imageAlt: "Network Sniffer",
    link: "https://github.com/antonysabu1/scapy-sniffer"
  },
  {
    id: "aes-gcm",
    icon: Lock,
    iconLabel: "AES-GCM-256",
    title: "AES-GCM-256 Encryption",
    description: "Implementation and utilities for AES-GCM-256 authenticated encryption with associated data (AEAD) — authenticated, high-performance symmetric encryption.",
    tags: ["Cryptography", "AES-GCM", "Encryption", "Python"],
    link: "https://github.com/antonysabu1/aes-gcm-256"
  },
  {
    id: "audio-fingerprint",
    icon: Activity,
    iconLabel: "Audio Fingerprint",
    title: "Audio Fingerprint",
    description: "Audio fingerprinting system for content identification and similarity detection using signal processing techniques.",
    tags: ["Audio Processing", "Content ID", "Signal Processing", "Python"],
    link: "https://github.com/antonysabu1/audio-fingerprint"
  },
  {
    id: "mufifa",
    icon: Trophy,
    iconLabel: "μFIFA 2026",
    title: "μFIFA World Cup 2026",
    description: "A 6-week gamified innovation tournament where people compete as nations across four Squad Domains: Maker, Coder, Designer, and Strategist. Earn μPoints, unlock tiers, and battle on live leaderboards.",
    tags: ["Gamification", "Tournament Platform", "Leaderboard", "Innovation"],
    link: "https://github.com/antonysabu1/mufifa-2026"
  },
  {
    id: "genai",
    icon: Cpu,
    iconLabel: "Gen-AI",
    title: "Generative AI Projects",
    description: "Collection of generative AI experiments and implementations — built during hackathons and independent learning at Technopark Trivandrum.",
    tags: ["AI", "Generative Models", "Machine Learning", "LLM"],
    link: "https://github.com/antonysabu1/genAI"
  },
  {
    id: "os-concepts",
    icon: Code,
    iconLabel: "OS Concepts",
    title: "Operating System Concepts",
    description: "C programs demonstrating core OS concepts — scheduling algorithms, memory management, and system calls. Fundamental systems programming.",
    tags: ["C", "OS Concepts", "Scheduling", "Memory Management"],
    link: "https://github.com/antonysabu1/operating-system"
  },
  {
    id: "python-scripts",
    icon: Terminal,
    iconLabel: "Python Scripts",
    title: "Python Scripts Collection",
    description: "A collection of handy and reusable Python scripts for everyday automation, utility tasks, and system administration.",
    tags: ["Python", "Automation", "Utilities", "Scripts"],
    link: "https://github.com/antonysabu1/python-scripts"
  },
  {
    id: "shell-scripts",
    icon: Terminal,
    iconLabel: "Shell Scripts",
    title: "Shell Scripts Collection",
    description: "Useful shell scripts for automation, system management, and common terminal tasks. Essential utilities for Linux/Unix administration.",
    tags: ["Shell", "Bash", "Automation", "System Admin"],
    link: "https://github.com/antonysabu1/shellscript-"
  }
];

export type ProjectsProps = {
  withHeadline?: boolean;
  viewMoreVisible?: boolean;
};

export function Projects({
  withHeadline = false,
  viewMoreVisible = false,
}: ProjectsProps): ReactNode {
  const items = viewMoreVisible ? PROJECTS.slice(0, 6) : PROJECTS;
  // On the home page the cards sit below the hero, so none of their images
  // should be preloaded: that only steals bandwidth from the portrait (the
  // LCP element). On /projects the first row is near the top of the page.
  const eagerImages = viewMoreVisible ? 0 : 2;

  return (
    <section className="relative w-full">
      <div className="mx-auto w-full max-w-screen-2xl px-6 sm:px-10 lg:px-14">
        {withHeadline ? (
          <FadeIn className="flex flex-col items-center gap-5 pt-12 pb-10 text-center sm:pt-20 sm:pb-14">
            <h2 className="font-serif text-[2.5rem] font-medium leading-[1.05] tracking-tight text-foreground md:text-[3rem] lg:text-[3.5rem]">
              My projects
            </h2>
            <p className="max-w-[33ch] text-[18px] leading-[1.45] tracking-tight text-foreground/65 sm:text-[20px]">
              From hackathon builds to detection labs, a look at the security
              work I&rsquo;m proud to have shipped.
            </p>
          </FadeIn>
        ) : null}

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {items.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              priority={index < eagerImages}
            />
          ))}
        </div>

        {viewMoreVisible ? (
          <div className="mt-12 flex justify-center sm:mt-16">
            <Link
              href="/projects"
              className="border border-foreground/8 focus-ring group inline-flex cursor-pointer items-center gap-2 rounded-xl bg-background px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-foreground/5"
            >
              View all projects
              <ArrowRight
                suppressHydrationWarning
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        ) : null}
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  index,
  priority,
}: {
  project: Project;
  index: number;
  priority: boolean;
}): ReactNode {
  const Icon = project.icon;
  return (
    <FadeIn
      delay={Math.min(index * 0.04, 0.25)}
      className="h-full"
    >
      <article className="project-card flex h-full flex-col gap-3 rounded-3xl border border-foreground/8 bg-background p-3 sm:p-3.5">
        <header className="flex items-center justify-between px-1 pt-1.5">
          <div className="flex items-center gap-2">
            <span suppressHydrationWarning className="border-foreground/10 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border bg-background">
              <Icon className="h-3.5 w-3.5 text-foreground" aria-hidden="true" />
            </span>
            <span className="text-xs font-medium tracking-tight text-foreground/70">
              {project.iconLabel}
            </span>
          </div>
          <a
            suppressHydrationWarning
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 rounded-full border border-foreground/10 bg-foreground/5 px-2.5 py-1 text-[11px] font-medium text-foreground/70 transition-colors hover:bg-foreground/10 hover:text-foreground"
            aria-label={`View ${project.title} on GitHub`}
          >
            <Github className="h-3 w-3" />
            GitHub
          </a>
        </header>

        {project.image ? (
          <a href={project.link} target="_blank" rel="noopener noreferrer" className="block focus-ring rounded-2xl">
            <div className="project-card__image ring-foreground/5 relative w-full overflow-hidden rounded-xl bg-foreground/5 ring-1" style={{ aspectRatio: "16/9" }}>
              <div suppressHydrationWarning className="project-card__image-inner h-full w-full">
                <Image
                  src={project.image}
                  alt={project.imageAlt ?? ""}
                  fill
                  sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                  priority={priority}
                />
              </div>
            </div>
          </a>
        ) : null}

        <div className="flex flex-1 flex-col gap-2 px-1 pb-1">
          <h3 className="text-[15px] font-semibold leading-[1.25] tracking-tight text-foreground sm:text-[16px]">
            {project.title}
          </h3>
          <p className="flex-1 text-[13px] leading-[1.55] tracking-tight text-foreground/60">
            {project.description}
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span key={tag} className="rounded-full border border-foreground/8 bg-foreground/3 px-2 py-0.5 text-[11px] tracking-tight text-foreground/55">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </article>
    </FadeIn>
  );
}

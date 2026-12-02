/**
 * Single source of truth for everything written on the page.
 * Mirrors Putu_Khana_Resume.docx: update both together.
 */

import type { StaticImageData } from "next/image";
import tissvalley from "@/public/work/tissvalley.jpg";
import zentix from "@/public/work/zentix.jpg";
import kalasurf from "@/public/work/kalasurf.jpg";

export const profile = {
  name: "Putu Khana",
  fullName: "Putu Khana Rahayu Putra",
  shortName: "Khana",
  role: "DevOps & Fullstack Developer",
  location: "Gianyar, Bali",
  email: "putukhana29@gmail.com",
  socials: [
    { label: "LinkedIn", href: "https://linkedin.com/in/putu-khana" },
    { label: "GitHub", href: "https://github.com/khanakhanaputu" },
    { label: "Email", href: "mailto:putukhana29@gmail.com" },
  ],
};

export const hero = {
  headline: ["I build", "the parts", "you don’t see."],
  subline:
    "Putu Khana, DevOps and fullstack developer. I write the APIs, then set up the Linux servers they run on.",
};

/** the strip under the hero: three facts, all from the resume */
export const glance = {
  currently: {
    label: "Currently",
    text: "DevOps Engineer at",
    sites: [
      { label: "kala.surf", href: "https://booking.kala.surf/" },
      { label: "zentix.id", href: "https://zentix.id/" },
    ],
  },
  since: { label: "Building for the web", value: "Since 2022" },
  time: { label: "Local time in Bali", note: "WITA. Available for remote work." },
};

export type Project = {
  index: string;
  title: string;
  /** what I did on it: Frontend, DevOps or Fullstack */
  role: string;
  site: string;
  summary: string;
  stack: string[];
  /** static import, so Next reads the real dimensions from the file */
  image: StaticImageData;
  href: string;
};

export const projects: Project[] = [
  {
    index: "01",
    title: "ZENTIX",
    role: "DevOps",
    site: "zentix.id",
    summary:
      "An event ticketing platform. I run the production side of it: provisioning the Linux servers, routing frontend and backend traffic through Nginx, handling TLS, and watching the logs on the days a sale goes live.",
    stack: ["Linux", "Nginx", "SSL/TLS", "Monitoring"],
    image: zentix,
    href: "https://zentix.id/",
  },
  {
    index: "02",
    title: "Kala Surf Booking",
    role: "Fullstack",
    site: "booking.kala.surf",
    summary:
      "The booking flow for a surf camp, from picking dates to paying: availability across rooms, packages and add-ons, in four steps that each fit on one screen. Built end to end, then deployed and maintained on its own server.",
    stack: ["Laravel", "React", "Linux", "Nginx"],
    image: kalasurf,
    href: "https://booking.kala.surf/",
  },
  {
    index: "03",
    title: "TISS Valley",
    role: "Frontend",
    site: "tissvalley.com",
    summary:
      "A marketing site for a six-villa wellness retreat in the rice terraces above Ubud. I built the frontend from the design: full-bleed photography, editorial type, and a reservation path that never gets in the way of the view.",
    stack: ["React", "Tailwind CSS", "Responsive UI"],
    image: tissvalley,
    href: "https://tissvalley.com/",
  },
];

/** logos in /public/logos, keyed by the skill name they belong to */
export const logos: Record<string, string> = {
  Laravel: "/logos/laravel.svg",
  PHP: "/logos/php.svg",
  Go: "/logos/golang.svg",
  "Node.js": "/logos/nodejs.svg",
  PostgreSQL: "/logos/postgresql.svg",
  MySQL: "/logos/mysql-wordmark.svg",
  React: "/logos/react.svg",
  "Next.js": "/logos/nextjs-dark.svg",
  "Tailwind CSS": "/logos/tailwindcss.svg",
  JavaScript: "/logos/javascript.svg",
  Bootstrap: "/logos/bootstrap.svg",
  Figma: "/logos/figma.svg",
  Postman: "/logos/postman.svg",
  Python: "/logos/python.svg",
  Linux: "/logos/linux.svg",
  Nginx: "/logos/nginx.svg",
  Docker: "/logos/docker.svg",
  "GitHub Actions": "/logos/githubactions.svg",
  Git: "/logos/git.svg",
  GitHub: "/logos/github.svg",
};

export type SkillGroup = {
  label: string;
  /** primary groups get the large cards: they are the core of the work */
  primary: boolean;
  items: string[];
};

export const about = {
  headline: "I enjoy building software that stays up.",
  /** short notes set in the corners of the About poster, all from the resume */
  poster: {
    label: "About",
    topRight: "Mentor to the backend division at INSTIKI Developer Club.",
    bottomLeft: "Informatics Engineering at INSTIKI, 2024 to now.",
    role: "DevOps & Fullstack Developer, Gianyar, Bali.",
  },
  body: [
    "I work on both sides of the deploy. On one side: backend systems in PHP and Laravel, REST APIs in Go, and the frontend that consumes them. On the other: the Linux servers, Nginx configs, and TLS certificates that keep it all reachable.",
    "Lately that means provisioning production servers for kala.surf and zentix.id, and teaching PHP and Laravel to the backend division at INSTIKI Developer Club, which is the fastest way I know to find out what you only half understand.",
  ],
  skills: [
    {
      label: "Backend",
      primary: true,
      items: ["PHP", "Laravel", "Go", "Node.js", "PostgreSQL", "MySQL"],
    },
    {
      label: "DevOps",
      primary: true,
      items: ["Linux", "Nginx", "Docker", "GitHub Actions", "SSL/TLS", "Server security", "Serverless AI API"],
    },
    {
      label: "Frontend",
      primary: false,
      items: ["React", "Next.js", "Tailwind CSS", "JavaScript", "Bootstrap", "HTML5", "CSS3"],
    },
    {
      label: "Tools",
      primary: false,
      items: ["Git", "GitHub", "Figma", "Postman", "Python", "UI/UX design"],
    },
  ] satisfies SkillGroup[],
};

export type Entry = {
  org: string;
  period: string;
  role: string;
  description: string;
};

export const experience: Entry[] = [
  {
    org: "kala.surf",
    period: "May 2026 – Now",
    role: "DevOps Engineer · Project based",
    description:
      "Configure and tune Linux environments for high availability, run Nginx for reverse proxying, load balancing and TLS, and architect serverless AI API deployments.",
  },
  {
    org: "zentix.id",
    period: "Dec 2025 – Now",
    role: "DevOps Engineer · Project based",
    description:
      "Provision production Linux servers, route traffic between frontend and backend through Nginx, and keep them healthy with monitoring, log analysis and security hardening.",
  },
  {
    org: "KBS SMS",
    period: "Jan – Jun 2026",
    role: "Fullstack Developer Intern",
    description:
      "Built the core backend of a Learning Management System, designed its UI/UX layouts, and turned those mockups into responsive frontend components.",
  },
  {
    org: "INSTIKI Developer Club",
    period: "Oct 2025 – Jul 2026",
    role: "Backend Mentor",
    description:
      "Taught PHP fundamentals and OOP to the backend division, ran structured Laravel training (routing, controllers, Eloquent, CRUD), and coached members through REST API practice and Git collaboration.",
  },
  {
    org: "CV Avatar Solution",
    period: "Oct 2022 – Mar 2023",
    role: "Web Developer Intern · IT Support",
    description:
      "Designed and shipped interfaces for corporate client websites, and kept the office running by diagnosing hardware and software issues across workstations.",
  },
];

export const education: Entry[] = [
  {
    org: "INSTIKI",
    period: "2024 – Now",
    role: "Bachelor of Informatics Engineering",
    description:
      "Institut Bisnis dan Teknologi Indonesia, Denpasar. Studying software engineering fundamentals alongside the work above.",
  },
];

export const footer = {
  headline: "Have something in mind?",
  sub: "Let's build it.",
  cta: "Email me",
};

/**
 * Single source of truth for everything written on the page.
 * Mirrors Putu_Khana_Resume.docx — update both together.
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
  available: true,
  email: "putukhana29@gmail.com",
  socials: [
    { label: "LinkedIn", href: "https://linkedin.com/in/putu-khana" },
    // TODO: ganti dengan username GitHub-mu — resume belum mencantumkannya.
    { label: "GitHub", href: "https://github.com/" },
    { label: "Email", href: "mailto:putukhana29@gmail.com" },
  ],
};

export const hero = {
  status: "Available for work",
  headline: ["I build the parts", "you don't see."],
  subline:
    "Putu Khana — backend and DevOps engineer. I write the APIs, then set up the Linux servers they run on.",
  /** the quiet row at the bottom of the hero */
  meta: [
    { label: "Currently", value: "DevOps Engineer at kala.surf and zentix.id" },
    { label: "Working in", value: "Laravel · Go · Linux · Nginx · React" },
    { label: "Based in", value: "Gianyar, Bali — open to remote" },
  ],
};

export type Project = {
  index: string;
  title: string;
  /** what I did on it — Frontend / DevOps / Fullstack */
  role: string;
  site: string;
  summary: string;
  stack: string[];
  /** static import — Next reads the real dimensions from the file */
  image: StaticImageData;
  href: string;
};

export const projects: Project[] = [
  {
    index: "01",
    title: "TISS Valley",
    role: "Frontend",
    site: "tissvalley.com",
    summary:
      "A marketing site for a six-villa wellness retreat in the rice terraces above Ubud. I built the frontend from the design: full-bleed photography, editorial type, and a reservation path that never gets in the way of the view.",
    stack: ["React", "Tailwind CSS", "Responsive UI"],
    image: tissvalley,
    href: "https://tissvalley.com/",
  },
  {
    index: "02",
    title: "ZENTIX",
    role: "DevOps",
    site: "zentix.id",
    summary:
      "An event ticketing platform. I run the production side of it — provisioning the Linux servers, routing frontend and backend traffic through Nginx, handling TLS, and watching the logs on the days a sale goes live.",
    stack: ["Linux", "Nginx", "SSL/TLS", "Monitoring"],
    image: zentix,
    href: "https://zentix.id/",
  },
  {
    index: "03",
    title: "Kala Surf Booking",
    role: "Fullstack",
    site: "booking.kala.surf",
    summary:
      "The booking flow for a surf camp, from picking dates to paying: availability across rooms, packages and add-ons, in four steps that each fit on one screen. Built end to end, then deployed and maintained on its own server.",
    stack: ["Laravel", "React", "Linux", "Nginx"],
    image: kalasurf,
    href: "https://booking.kala.surf/",
  },
];

export const about = {
  headline: ["I enjoy building software", "that stays up."],
  body: [
    "I work on both sides of the deploy. On one side: backend systems in PHP and Laravel, REST APIs in Go, and the frontend that consumes them. On the other: the Linux servers, Nginx configs, and TLS certificates that keep it all reachable.",
    "Lately that means provisioning production servers for kala.surf and zentix.id, and teaching PHP and Laravel to the backend division at INSTIKI Developer Club — which is the fastest way I know to find out what you only half understand.",
  ],
  skills: [
    {
      index: "01",
      label: "Backend",
      items: "PHP · Laravel · Eloquent ORM · Go · REST API",
    },
    {
      index: "02",
      label: "DevOps",
      items: "Linux · Nginx · SSL/TLS · Server security · Serverless AI API",
    },
    {
      index: "03",
      label: "Frontend",
      items: "React · Tailwind CSS · HTML5 · CSS3",
    },
    {
      index: "04",
      label: "Tools",
      items: "Git · GitHub · UI/UX design · PC troubleshooting",
    },
  ],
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
    period: "May 2026—Now",
    role: "DevOps Engineer · Project based",
    description:
      "Configure and tune Linux environments for high availability, run Nginx for reverse proxying, load balancing and TLS, and architect serverless AI API deployments.",
  },
  {
    org: "zentix.id",
    period: "Dec 2025—Now",
    role: "DevOps Engineer · Project based",
    description:
      "Provision production Linux servers, route traffic between frontend and backend through Nginx, and keep them healthy with monitoring, log analysis and security hardening.",
  },
  {
    org: "KBS SMS",
    period: "Jan—Jun 2026",
    role: "Fullstack Developer Intern",
    description:
      "Built the core backend of a Learning Management System, designed its UI/UX layouts, and turned those mockups into responsive frontend components.",
  },
  {
    org: "INSTIKI Developer Club",
    period: "Oct 2025—Jul 2026",
    role: "Backend Mentor",
    description:
      "Taught PHP fundamentals and OOP to the backend division, ran structured Laravel training — routing, controllers, Eloquent, CRUD — and coached members through REST API practice and Git collaboration.",
  },
  {
    org: "CV Avatar Solution",
    period: "Oct 2022—Mar 2023",
    role: "Web Developer Intern · IT Support",
    description:
      "Designed and shipped interfaces for corporate client websites, and kept the office running — diagnosing hardware and software issues across workstations.",
  },
];

export const education: Entry[] = [
  {
    org: "INSTIKI",
    period: "2024—Now",
    role: "Bachelor of Informatics Engineering",
    description:
      "Institut Bisnis dan Teknologi Indonesia, Denpasar. Studying software engineering fundamentals alongside the work above.",
  },
];

export const footer = {
  headline: ["Have something", "in mind?"],
  sub: "Let's build it.",
  cta: "Get in touch",
};

import type { Metadata, Viewport } from "next";
import { Inter_Tight } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import Cursor from "@/components/Cursor";
import "./globals.css";
import { hero, profile } from "@/lib/content";
import { siteUrl } from "@/lib/site";

/** the one family: a tight grotesk in the Swiss tradition */
const grotesk = Inter_Tight({
  variable: "--font-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const title = `${profile.name}, ${profile.role} in Bali`;
// search snippet: name, role, location and stack keywords within ~155 chars
const description =
  "Putu Khana, DevOps and fullstack developer in Bali. I build Laravel, Go and React apps and run them on Linux servers with Nginx and TLS. Open to remote work.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  applicationName: profile.name,
  authors: [{ name: profile.fullName, url: siteUrl }],
  creator: profile.fullName,
  keywords: [
    profile.name,
    profile.fullName,
    "DevOps Engineer Bali",
    "Fullstack Developer Bali",
    "Laravel Developer",
    "Go Developer",
    "React Developer",
    "Linux Server",
    "Nginx",
    "Web Developer Indonesia",
  ],
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  openGraph: {
    title,
    description,
    type: "profile",
    firstName: "Putu Khana",
    lastName: "Rahayu Putra",
    url: "/",
    siteName: profile.name,
    locale: "en_US",
  },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
};

/**
 * Resolves the theme before first paint so dark mode never flashes white.
 * Runs inline, ahead of hydration, and falls back to the OS preference.
 */
const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark"){t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme="light"}})()`;

/** structured data so search engines read the page as a person, not just text */
const profileJsonLd = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: siteUrl,
  name: title,
  description,
  mainEntity: {
    "@type": "Person",
    "@id": `${siteUrl}/#person`,
    name: profile.fullName,
    alternateName: profile.name,
    jobTitle: profile.role,
    description: hero.subline,
    url: siteUrl,
    image: `${siteUrl}/khana.png`,
    email: `mailto:${profile.email}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Gianyar",
      addressRegion: "Bali",
      addressCountry: "ID",
    },
    alumniOf: { "@type": "CollegeOrUniversity", name: "Institut Bisnis dan Teknologi Indonesia (INSTIKI)" },
    knowsAbout: ["DevOps", "Linux", "Nginx", "SSL/TLS", "Laravel", "PHP", "Go", "REST API", "React", "Tailwind CSS"],
    sameAs: profile.socials.filter((s) => s.href.startsWith("https://")).map((s) => s.href),
  },
}).replace(/</g, "\\u003c");

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${grotesk.variable} h-full`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: profileJsonLd }} />
      </head>
      <body className="min-h-full">
        <SmoothScroll />
        <Cursor />
        {children}
      </body>
    </html>
  );
}

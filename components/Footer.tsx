import CopyEmail from "./CopyEmail";
import Magnetic from "./Magnetic";
import Reveal from "./Reveal";
import { PrimaryButton } from "./ui";
import { footer, profile } from "@/lib/content";

const links = [
  { href: "#work", label: "Work" },
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
];

const footerLink =
  "inline-flex min-h-11 items-center text-secondary transition-colors duration-300 hover:text-primary";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer id="contact" className="bg-surface transition-colors duration-500">
      <div className="mx-auto max-w-[1100px] px-4 py-section sm:px-6 md:py-section-lg">
        <div className="flex flex-col items-center text-center">
          <Reveal as="h2" className="reveal-clip type-hero text-balance">
            {footer.headline}
            <br />
            <span className="text-accent">{footer.sub}</span>
          </Reveal>

          <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
            <Magnetic>
              <PrimaryButton href={`mailto:${profile.email}`}>{footer.cta}</PrimaryButton>
            </Magnetic>
            <CopyEmail email={profile.email} />
          </div>
        </div>

        <div className="mt-28 grid gap-8 border-t border-rule pt-10 text-[14px] sm:grid-cols-3">
          <div>
            <p className="text-[15px] font-semibold tracking-[-0.02em]">{profile.fullName}</p>
            <p className="mt-1 text-secondary">
              {profile.role} · {profile.location}
            </p>
          </div>

          <nav aria-label="Footer">
            <p className="font-semibold text-primary">On this page</p>
            <ul className="mt-1">
              {links.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className={footerLink}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="font-semibold text-primary">Elsewhere</p>
            <ul className="mt-1">
              {profile.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    {...(social.href.startsWith("http")
                      ? { target: "_blank", rel: "noreferrer noopener" }
                      : null)}
                    className={footerLink}
                  >
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="mt-10 text-[13px] text-tertiary">
          Copyright © {year} {profile.name}. Built with Next.js.
        </p>
      </div>
    </footer>
  );
}

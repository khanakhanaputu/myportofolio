import Reveal from "./Reveal";
import { PrimaryButton } from "./ui";
import { footer, profile } from "@/lib/content";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer id="contact" className="bg-surface transition-colors duration-500">
      <div className="mx-auto max-w-[1100px] px-4 py-section sm:px-6 md:py-section-lg">
        <div className="flex flex-col gap-12 md:flex-row md:items-end md:justify-between">
          <Reveal as="h2" className="type-section text-balance">
            {footer.headline[0]}
            <br />
            {footer.headline[1]}
            <br />
            <span className="text-secondary">{footer.sub}</span>
          </Reveal>

          <Reveal delay={120} className="shrink-0">
            <PrimaryButton href={`mailto:${profile.email}`}>{footer.cta}</PrimaryButton>
          </Reveal>
        </div>

        <div className="mt-28 flex flex-col gap-6 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
          <ul className="flex flex-wrap gap-8">
            {profile.socials.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="text-[15px] text-secondary transition-colors duration-300 hover:text-primary"
                >
                  {social.label}
                </a>
              </li>
            ))}
          </ul>

          <p className="text-[13px] text-tertiary">
            © {year} {profile.name}
          </p>
        </div>
      </div>
    </footer>
  );
}

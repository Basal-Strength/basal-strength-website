import Link from "next/link";
import { PROFILES } from "@/lib/launch";

const footerLinks = [
  { href: "/offerings", label: "What it costs" },
  {
    href: "/stories/why-strength-belongs-in-the-doctors-office",
    label: "A physician's view",
  },
  { href: "/policies#refunds", label: "Refunds and no-shows" },
  { href: "/policies#privacy", label: "Privacy" },
  { href: "/policies#contact-details", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="bg-[var(--bs-ink)] text-[var(--bs-grey-600)]">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-baseline justify-between gap-x-11 gap-y-4 px-8 py-11 max-sm:px-[18px]">
        <div>
          <div className="flex items-center gap-3">
            <img src="/handoff/basal-mark.svg" alt="" className="h-7 w-7" />

            <div
              className="text-[26px] uppercase leading-none tracking-[-0.02em]"
              style={{
                fontFamily: "var(--font-antonio), Antonio, sans-serif",
              }}
            >
              <span className="font-semibold text-white">Basal</span>{" "}
              <span className="text-[var(--bs-grey-600)]">Strength</span>
            </div>
          </div>

          <p className="mt-[10px] max-w-[44ch] text-[14px] leading-[1.55] text-[var(--bs-grey-400)]">
            Strength assessment for adults who intend to keep doing what they
            do. Austin, Texas.
          </p>
        </div>

        <div className="flex flex-col gap-4">
          <nav
            aria-label="Footer"
            className="flex flex-wrap gap-x-[22px] gap-y-2"
          >
            {footerLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[var(--bs-grey-400)] transition-colors hover:text-white"
              >
                {link.label}
              </Link>
            ))}

            {PROFILES.map((profile) => (
              <a
                key={profile.url}
                href={profile.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[var(--bs-grey-400)] transition-colors hover:text-white"
              >
                {profile.label}
              </a>
            ))}
          </nav>

          <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[var(--bs-grey-600)]">
            © 2026 Basal Strength · Austin, TX · By appointment
          </span>
        </div>
      </div>
    </footer>
  );
}

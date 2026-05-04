import Link from "next/link";

import { siteContent } from "@/data/site-content";

type FooterProps = {
  homePrefix?: string;
};

function withPrefix(prefix: string, href: string) {
  return href.startsWith("#") ? `${prefix}${href}` : href;
}

export function Footer({ homePrefix = "" }: FooterProps) {
  return (
    <footer className="border-t border-white/10 py-10">
      <div className="section-shell flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-xl">
          <p className="font-heading md:text-3xl tracking-[0.16em] text-white">
            {siteContent.brand.wordmark}
          </p>
          <p className="mt-3 text-sm leading-7 text-[var(--brand-smoke)]">
            {siteContent.footer.note}
          </p>
        </div>

        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-8">
          <nav className="flex flex-wrap gap-4 text-sm text-white/74">
            {siteContent.navigation.map((item) => (
              <Link
                key={item.href}
                href={withPrefix(homePrefix, item.href)}
                className="transition hover:text-[var(--brand-lamp)]"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex flex-wrap gap-4 text-sm">
            {siteContent.footer.socials.map((social) => (
              <Link
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/74 transition hover:text-[var(--brand-lamp)]"
              >
                {social.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

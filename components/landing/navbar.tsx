"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";

import { siteContent } from "@/data/site-content";
import { createWhatsappLink } from "@/lib/whatsapp";

type NavbarProps = {
  homePrefix?: string;
};

function withPrefix(prefix: string, href: string) {
  return href.startsWith("#") ? `${prefix}${href}` : href;
}

export function Navbar({ homePrefix = "" }: NavbarProps) {
  const [open, setOpen] = useState(false);
  const whatsappHref = createWhatsappLink(siteContent.hero.primaryMessage);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="section-shell pt-3 sm:pt-4">
        <div className="relative overflow-hidden rounded-[2rem] border border-white/12 bg-[linear-gradient(180deg,rgba(16,16,18,0.96),rgba(10,10,12,0.94))] px-3 py-3 shadow-[0_18px_55px_rgba(0,0,0,0.38)] backdrop-blur-xl sm:px-6">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,107,26,0.18),transparent_0_32%),linear-gradient(90deg,rgba(255,255,255,0.05),transparent_28%,transparent_72%,rgba(255,209,102,0.05))]" />
          <div className="pointer-events-none absolute inset-x-5 bottom-0 h-px bg-[linear-gradient(90deg,transparent,rgba(255,209,102,0.3),transparent)]" />
          <div className="relative flex items-center justify-between gap-3">
          <Link
            href={withPrefix(homePrefix, "#home")}
            className="max-w-[calc(100%-3.75rem)] truncate pr-2 font-heading text-[1rem] tracking-[0.14em] text-white sm:text-xl sm:tracking-[0.18em]"
          >
            {siteContent.brand.wordmark}
          </Link>

          <nav className="hidden items-center gap-6 lg:flex">
            {siteContent.navigation.map((item) => (
              <Link
                key={item.href}
                href={withPrefix(homePrefix, item.href)}
                className="rounded-full border border-transparent px-3 py-2 text-sm font-medium text-white/78 transition hover:border-white/10 hover:bg-white/6 hover:text-[var(--brand-lamp)]"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <Link
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-[var(--brand-lamp)]/28 bg-[linear-gradient(180deg,rgba(255,209,102,0.18),rgba(255,209,102,0.08))] px-4 py-2 text-sm font-semibold text-[var(--brand-lamp)] transition hover:border-[var(--brand-lamp)]/42 hover:bg-[linear-gradient(180deg,rgba(255,209,102,0.24),rgba(255,209,102,0.12))]"
            >
              Pesan Sekarang
            </Link>
          </div>

          <button
            type="button"
            className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-white/12 bg-white/8 text-white transition hover:bg-white/12 sm:size-11 lg:hidden"
            onClick={() => setOpen((current) => !current)}
            aria-expanded={open}
            aria-label={open ? "Tutup menu" : "Buka menu"}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
        </div>

        {open ? (
          <div className="mt-3 overflow-hidden rounded-[2rem] border border-white/12 bg-[linear-gradient(180deg,rgba(15,15,18,0.98),rgba(10,10,12,0.96))] px-4 py-5 shadow-[0_18px_55px_rgba(0,0,0,0.34)] backdrop-blur-xl lg:hidden">
            <nav className="flex flex-col gap-4">
              {siteContent.navigation.map((item) => (
                <Link
                  key={item.href}
                  href={withPrefix(homePrefix, item.href)}
                  className="rounded-2xl border border-white/10 bg-white/6 px-4 py-3 text-sm font-medium text-white/84 transition hover:border-[var(--brand-lamp)]/28 hover:bg-white/10 hover:text-white"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-2xl bg-[var(--brand-ember)] px-4 py-3 text-center text-sm font-semibold text-[var(--brand-asphalt)]"
                onClick={() => setOpen(false)}
              >
                Pesan via WhatsApp
              </Link>
            </nav>
          </div>
        ) : null}
      </div>
    </header>
  );
}

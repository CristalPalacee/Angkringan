import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const bodyFont = localFont({
  src: [
    { path: "./fonts/manrope-200.ttf", weight: "200", style: "normal" },
    { path: "./fonts/manrope-300.ttf", weight: "300", style: "normal" },
    { path: "./fonts/manrope-400.ttf", weight: "400", style: "normal" },
    { path: "./fonts/manrope-500.ttf", weight: "500", style: "normal" },
    { path: "./fonts/manrope-600.ttf", weight: "600", style: "normal" },
    { path: "./fonts/manrope-700.ttf", weight: "700", style: "normal" },
    { path: "./fonts/manrope-800.ttf", weight: "800", style: "normal" },
  ],
  variable: "--font-body-loaded",
  fallback: ["Aptos", "Segoe UI", "Trebuchet MS", "sans-serif"],
  display: "swap",
});

const displayFont = localFont({
  src: [{ path: "./fonts/bebas-neue-400.ttf", weight: "400", style: "normal" }],
  variable: "--font-display-loaded",
  fallback: ["Oswald", "Arial Narrow Bold", "sans-serif"],
  display: "swap",
});

const monoFont = localFont({
  src: [{ path: "./fonts/ibm-plex-mono-400.ttf", weight: "400", style: "normal" }],
  variable: "--font-space-mono-loaded",
  fallback: ["Cascadia Mono", "Consolas", "monospace"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Angkringan Pinggir Jalan | Neon Gerobak Midnight",
  description:
    "Landing page angkringan dengan vibe street-food neon, menu merakyat, paket nongkrong, testimoni, dan CTA WhatsApp yang siap dipakai.",
  keywords: [
    "angkringan",
    "landing page kuliner",
    "nasi kucing",
    "kopi jos",
    "warung pinggir jalan",
    "tempat nongkrong malam",
  ],
  openGraph: {
    title: "Angkringan Pinggir Jalan",
    description:
      "Nongkrong tengah malam dengan menu merakyat, lampu gerobak neon, dan CTA WhatsApp yang jelas.",
    type: "website",
    locale: "id_ID",
  },
  twitter: {
    card: "summary_large_image",
    title: "Angkringan Pinggir Jalan",
    description:
      "Landing page street-food neon untuk angkringan modern yang buka sampai larut malam.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${bodyFont.variable} ${displayFont.variable} ${monoFont.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}

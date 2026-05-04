import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Footer } from "@/components/landing/footer";
import { MenuImageCard } from "@/components/landing/menu-image-card";
import { Navbar } from "@/components/landing/navbar";
import { WhatsappButton } from "@/components/landing/whatsapp-button";
import { getMenuBySlug, siteContent } from "@/data/site-content";
import { createWhatsappLink } from "@/lib/whatsapp";

type MenuDetailPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return siteContent.menuItems.map((item) => ({
    slug: item.slug,
  }));
}

export async function generateMetadata({
  params,
}: MenuDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const menu = getMenuBySlug(slug);

  if (!menu) {
    return {
      title: "Menu Tidak Ditemukan | Angkringan Pinggir Jalan",
    };
  }

  return {
    title: `${menu.name} | Angkringan Pinggir Jalan`,
    description: menu.longDescription,
    openGraph: {
      title: `${menu.name} | Angkringan Pinggir Jalan`,
      description: menu.longDescription,
      type: "article",
      locale: "id_ID",
    },
  };
}

export default async function MenuDetailPage({ params }: MenuDetailPageProps) {
  const { slug } = await params;
  const menu = getMenuBySlug(slug);

  if (!menu) {
    notFound();
  }

  const whatsappHref = createWhatsappLink(menu.ctaMessage);
  const relatedMenus = siteContent.menuItems.filter((item) => item.slug !== menu.slug).slice(0, 3);

  return (
    <>
      <Navbar homePrefix="/" />
      <main className="relative overflow-hidden pb-16 pt-28 sm:pt-32">
        <section className="relative py-10 sm:py-14">
          <div className="section-shell">
            <div className="mb-6">
              <Link
                href="/#menu"
                className="inline-flex items-center rounded-full border border-white/10 bg-white/6 px-4 py-2 font-mono text-xs uppercase tracking-[0.22em] text-[var(--brand-lamp)] transition hover:border-[var(--brand-lamp)]/40 hover:bg-white/10"
              >
                Kembali ke Street Menu
              </Link>
            </div>

            <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
              <article className="surface-card rounded-[2rem] p-6 sm:p-8">
                <p className="section-kicker">{menu.badge}</p>
                <h1 className="headline-glow mt-4 max-w-[11ch] text-balance font-heading text-[clamp(3rem,10vw,6.5rem)] leading-[0.92] tracking-[0.04em] text-white">
                  {menu.name}
                </h1>
                <p className="mt-5 max-w-2xl text-base leading-8 text-smoke)">
                  {menu.longDescription}
                </p>

                <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.26em] text-white/48">
                      Harga
                    </p>
                    <p className="mt-2 font-heading text-5xl leading-none tracking-[0.08em] text-lamp">
                      {menu.price}
                    </p>
                  </div>
                  <WhatsappButton href={whatsappHref} className="w-full sm:w-auto">
                    Pesan Menu Ini
                  </WhatsappButton>
                </div>
              </article>

              <article className="surface-card rounded-[2rem] p-5 sm:p-6">
                <MenuImageCard
                  title={menu.name}
                  imageSrc={menu.imageSrc}
                  imageAlt={menu.imageAlt}
                  imageReady={menu.imageReady}
                  badge={menu.badge}
                  variant="detail"
                  className="h-full"
                />
              </article>
            </div>
          </div>
        </section>

        <section className="relative py-12 sm:py-16">
          <div className="section-shell grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
            <article className="surface-card rounded-[2rem] p-6 sm:p-8">
              <p className="section-kicker">Isi Menu</p>
              <h2 className="mt-4 text-balance font-heading text-4xl leading-[0.95] tracking-[0.04em] text-white sm:text-5xl">
                Kenapa menu ini cocok buat malam ini.
              </h2>
              <div className="mt-8 space-y-3">
                {menu.highlights.map((highlight) => (
                  <div
                    key={highlight}
                    className="rounded-[1.2rem] border border-white/10 bg-white/6 px-4 py-4 text-sm leading-7 text-white/82"
                  >
                    {highlight}
                  </div>
                ))}
              </div>
            </article>

            <article className="surface-card rounded-[2rem] p-6 sm:p-8">
              <p className="section-kicker">Vibe Menu</p>
              <div className="mt-4 space-y-5">
                <p className="text-base leading-8 text-[var(--brand-smoke)]">
                  Detail menu v1 ini dibuat untuk menjawab rasa penasaran user sebelum mereka
                  klik WhatsApp. Fokusnya tetap ringkas, tapi cukup untuk memberi alasan kenapa
                  item ini layak jadi pesanan pertama di meja.
                </p>
                <div className="rounded-[1.5rem] border border-[var(--brand-ember)]/20 bg-[linear-gradient(135deg,rgba(255,107,26,0.16),rgba(179,107,255,0.08))] p-5">
                  <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[var(--brand-lamp)]">
                    Pairing Rekomendasi
                  </p>
                  <p className="mt-3 text-sm leading-7 text-white/82">{menu.pairing}</p>
                </div>
                <div className="rounded-[1.5rem] border border-white/10 bg-white/6 p-5">
                  <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[var(--brand-lamp)]">
                    CTA Message
                  </p>
                  <p className="mt-3 text-sm leading-7 text-white/82">{menu.ctaMessage}</p>
                </div>
              </div>
            </article>
          </div>
        </section>

        <section className="relative py-12 sm:py-16">
          <div className="section-shell">
            <div className="max-w-2xl">
              <p className="section-kicker">Menu Lainnya</p>
              <h2 className="mt-4 text-balance font-heading text-4xl leading-[0.95] tracking-[0.04em] text-white sm:text-5xl">
                Kalau belum yakin, coba lihat menu lain yang masih satu vibe.
              </h2>
            </div>

            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {relatedMenus.map((item) => (
                <Link
                  key={item.slug}
                  href={`/menu/${item.slug}`}
                  className="surface-card rounded-[1.75rem] p-5 transition-transform duration-200 hover:-translate-y-1"
                >
                  <MenuImageCard
                    title={item.name}
                    imageSrc={item.imageSrc}
                    imageAlt={item.imageAlt}
                    imageReady={item.imageReady}
                    badge={item.badge}
                    variant="card"
                  />
                  <h3 className="mt-4 text-balance font-heading text-3xl leading-[0.95] tracking-[0.06em] text-white">
                    {item.name}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-[var(--brand-smoke)]">
                    {item.description}
                  </p>
                  <div className="mt-6 flex items-center justify-between">
                    <span className="font-heading text-3xl tracking-[0.08em] text-[var(--brand-lamp)]">
                      {item.price}
                    </span>
                    <span className="rounded-full border border-white/10 bg-white/8 px-3 py-1 text-[11px] uppercase tracking-[0.2em] text-white/74">
                      Detail
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer homePrefix="/" />
    </>
  );
}

import { MenuImageCard } from "@/components/landing/menu-image-card";
import { SectionHeading } from "@/components/landing/section-heading";
import { siteContent } from "@/data/site-content";

function GalleryTile({
  title,
  caption,
  badge,
  imageSrc,
  imageAlt,
  imageReady,
  featured = false,
}: {
  title: string;
  caption: string;
  badge: string;
  imageSrc: string;
  imageAlt: string;
  imageReady?: boolean;
  featured?: boolean;
}) {
  return (
    <article className="surface-card rounded-[2rem] p-3 sm:p-4">
      <MenuImageCard
        title={title}
        imageSrc={imageSrc}
        imageAlt={imageAlt}
        imageReady={imageReady}
        badge={badge}
        variant={featured ? "detail" : "card"}
        className={featured ? "min-h-88 sm:min-h-116" : ""}
      />
      <div className="px-2 pb-2 pt-4">
        <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-lamp">
          {badge}
        </p>
        <p className="mt-3 text-sm leading-7 text-smoke">{caption}</p>
      </div>
    </article>
  );
}

export function GallerySection() {
  const [featuredItem, ...supportingItems] = siteContent.galleryItems;

  if (!featuredItem) {
    return null;
  }

  return (
    <section id="galery" className="relative py-24">
      <div className="section-shell">
        <SectionHeading
          kicker={siteContent.gallerySection.kicker}
          title={siteContent.gallerySection.title}
          description={siteContent.gallerySection.description}
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-[1.04fr_0.96fr]">
          <GalleryTile {...featuredItem} featured />

          <div className="grid gap-6 sm:grid-cols-2">
            {supportingItems.map((item) => (
              <GalleryTile key={item.imageSrc} {...item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

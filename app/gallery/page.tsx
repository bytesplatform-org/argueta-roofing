import type { Metadata } from "next";
import { ArrowRight } from "@/components/icons";
import GalleryGrid from "@/components/GalleryGrid";
import PageCta from "@/components/PageCta";
import PageFrame from "@/components/PageFrame";
import PageHero from "@/components/PageHero";
import { business } from "@/lib/content";
import { gallery, galleryPage } from "@/lib/pages";

export const metadata: Metadata = {
  title: galleryPage.title,
  description: galleryPage.description,
  alternates: { canonical: "/gallery" },
  openGraph: { title: galleryPage.title, description: galleryPage.description, url: "/gallery" },
};

export default function GalleryPage() {
  return (
    <PageFrame>
      <PageHero
        image={galleryPage.hero.src}
        alt={galleryPage.hero.alt}
        stamp="07:00"
        label="Project gallery"
        title={galleryPage.h1}
        lede={galleryPage.lede}
      >
        <a className="btn btn-primary" href="/#estimate">
          Get a free estimate <ArrowRight />
        </a>
        <a className="btn btn-ghost" href={business.phoneHref}>
          {business.phone}
        </a>
      </PageHero>

      <div className="pg-shell">
        <section className="pg-sheet tone-light" data-hour="10" data-tone="light" data-bg="#fafaf8">
          <div className="wrap pg-pad gal-wrap">
            <header className="gal-head">
              <p className="stamp">
                <b>10:00</b> On the roof
              </p>
              <p className="mono muted">{gallery.length} project photos · tap any to open</p>
            </header>
            <GalleryGrid photos={gallery} />
          </div>
        </section>
      </div>

      <PageCta title={galleryPage.cta.title} body={galleryPage.cta.body} />
    </PageFrame>
  );
}

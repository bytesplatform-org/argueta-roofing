import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight } from "@/components/icons";
import PageCta from "@/components/PageCta";
import PageFrame from "@/components/PageFrame";
import PageHero from "@/components/PageHero";
import { blogPage, formatDate, posts, readMinutes } from "@/lib/pages";

export const metadata: Metadata = {
  title: blogPage.title,
  description: blogPage.description,
  alternates: { canonical: "/blog" },
  openGraph: { title: blogPage.title, description: blogPage.description, url: "/blog" },
};

export default function BlogPage() {
  const [lead, ...rest] = posts;
  return (
    <PageFrame>
      <PageHero
        image={blogPage.hero.src}
        alt={blogPage.hero.alt}
        stamp="07:00"
        label="Roofing tips & insights"
        title={blogPage.h1}
        lede={blogPage.lede}
      />

      <div className="pg-shell">
        <section className="pg-sheet tone-light" data-hour="10" data-tone="light" data-bg="#fafaf8">
          <div className="wrap pg-pad">
            <header className="gal-head">
              <p className="stamp">
                <b>10:00</b> Latest
              </p>
              <p className="mono muted">{posts.length} articles</p>
            </header>

            <a className="post-lead" href={`/blog/${lead.slug}`}>
              <figure className="post-media">
                <Image src={lead.image} alt={lead.title} fill sizes="(max-width: 900px) 100vw, 60vw" />
              </figure>
              <div className="post-copy" data-rise>
                <p className="mono post-meta">
                  <time dateTime={lead.date}>{formatDate(lead.date)}</time> · {readMinutes(lead)} min read
                </p>
                <h2 className="post-lead-title">{lead.title}</h2>
                <p className="muted">{lead.excerpt}</p>
                <span className="link">
                  Read article <ArrowRight />
                </span>
              </div>
            </a>

            <ul className="post-grid" data-lay>
              {rest.map((p) => (
                <li key={p.slug}>
                  <a className="post-card" href={`/blog/${p.slug}`}>
                    <figure className="post-media">
                      <Image src={p.image} alt={p.title} fill sizes="(max-width: 900px) 100vw, 33vw" />
                    </figure>
                    <p className="mono post-meta">
                      <time dateTime={p.date}>{formatDate(p.date)}</time> · {readMinutes(p)} min read
                    </p>
                    <h2 className="h3">{p.title}</h2>
                    <p className="muted">{p.excerpt}</p>
                    <span className="link">
                      Read article <ArrowRight />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>

      <PageCta
        title="A question about your roof?"
        body="Tell us what's going on and we'll come walk it with you. The estimate is free and in writing."
      />
    </PageFrame>
  );
}

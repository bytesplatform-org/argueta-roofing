import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowRight } from "@/components/icons";
import PageCta from "@/components/PageCta";
import PageFrame from "@/components/PageFrame";
import PageHero from "@/components/PageHero";
import { business } from "@/lib/content";
import { formatDate, posts, readMinutes } from "@/lib/pages";

// The whole article is the param, so there is no shell to show before it;
// the four posts are prerendered and pages are reached by full loads.
export const instant = false;

export async function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) return {};
  const { metaTitle: title, metaDescription: description } = post;
  return {
    title,
    description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title,
      description,
      url: `/blog/${post.slug}`,
      publishedTime: post.date,
      images: [post.image],
    },
  };
}

/** [words](/path) in a paragraph becomes a link */
function withLinks(text: string) {
  return text.split(/(\[[^\]]+\]\([^)]+\))/).map((part, i) => {
    const m = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
    return m ? (
      <a key={i} href={m[2]}>
        {m[1]}
      </a>
    ) : (
      part
    );
  });
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const i = posts.findIndex((p) => p.slug === slug);
  if (i < 0) notFound();
  const post = posts[i];
  const more = [posts[(i + 1) % posts.length], posts[(i + 2) % posts.length]];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.metaDescription,
    datePublished: post.date,
    image: `${business.url}${post.image}`,
    author: { "@type": "Organization", name: business.name, url: business.url },
    publisher: { "@type": "Organization", name: business.name, logo: { "@type": "ImageObject", url: `${business.url}/images/logo.png` } },
    mainEntityOfPage: `${business.url}/blog/${post.slug}`,
  };

  return (
    <PageFrame>
      <PageHero image={post.image} alt={post.title} stamp="Article" label={formatDate(post.date)} title={post.title} compact>
        <a className="post-back" href="/blog">
          <ArrowRight /> Back to Blog
        </a>
        <p className="mono post-byline">
          By {business.name} · {readMinutes(post)} min read
        </p>
      </PageHero>

      <div className="pg-shell">
        <section className="pg-sheet tone-light" data-hour="10" data-tone="light" data-bg="#fafaf8">
          <div className="wrap pg-pad post-layout">
            <article className="post-body">
              {post.body.map((p, n) => (
                <p key={n} className={n === 0 ? "post-first" : undefined}>
                  {withLinks(p)}
                </p>
              ))}
            </article>
            <aside className="post-aside">
              <div className="post-ask">
                <p className="mono">Need a second look?</p>
                <p>We&apos;ll walk the roof, take photos, and give you a written estimate. Free.</p>
                <a className="btn btn-primary" href="/#estimate">
                  Get a free estimate <ArrowRight />
                </a>
                <a className="post-ask-call" href={business.phoneHref}>
                  or call {business.phone}
                </a>
              </div>
            </aside>
          </div>

          <div className="wrap post-more">
            <div className="seam" />
            <header className="gal-head">
              <p className="stamp">
                <b>12:00</b> Keep reading
              </p>
              <a className="link" href="/blog">
                All articles <ArrowRight />
              </a>
            </header>
            <ul className="post-grid post-grid-2" data-lay>
              {more.map((p) => (
                <li key={p.slug}>
                  <a className="post-card" href={`/blog/${p.slug}`}>
                    <figure className="post-media">
                      <Image src={p.image} alt={p.title} fill sizes="(max-width: 900px) 100vw, 50vw" />
                    </figure>
                    <p className="mono post-meta">
                      <time dateTime={p.date}>{formatDate(p.date)}</time> · {readMinutes(p)} min read
                    </p>
                    <h2 className="h3">{p.title}</h2>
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
        title="Not sure what your roof needs?"
        body="Get a free, no-pressure estimate and see what a careful, service-first process looks like."
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </PageFrame>
  );
}

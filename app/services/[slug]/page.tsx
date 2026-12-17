import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowRight } from "@/components/icons";
import PageCta from "@/components/PageCta";
import PageFrame from "@/components/PageFrame";
import PageHero from "@/components/PageHero";
import Faq from "@/components/sections/Faq";
import { business, services } from "@/lib/content";
import { serviceDetails, serviceShared as shared } from "@/lib/pages";

// Each page is its service; there is no shell to show before it, and pages
// are reached by full loads.
export const instant = false;

export async function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) return {};
  const { title, description } = serviceDetails[slug];
  return {
    title,
    description,
    alternates: { canonical: `/services/${slug}` },
    openGraph: { title, description, url: `/services/${slug}`, images: [serviceDetails[slug].hero] },
  };
}

function Check() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) notFound();
  const d = serviceDetails[slug];
  const faqs = shared.faqs(d.howLong);
  const related = services.filter((x) => x.slug !== slug);

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  };
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.title,
    alternateName: s.es,
    description: s.lead,
    serviceType: s.title,
    areaServed: "Connecticut and New England",
    provider: { "@type": "RoofingContractor", name: business.name, telephone: "+1-470-624-1232", url: business.url },
  };

  return (
    <PageFrame>
      <PageHero image={d.hero} alt={`${s.title} / ${s.es}`} stamp={s.n} label={d.eyebrow} title={s.title} es={s.es} lede={s.lead}>
        <a className="btn btn-primary" href="/#estimate">
          Get a free estimate <ArrowRight />
        </a>
        <a className="btn btn-ghost" href={business.phoneHref}>
          {business.phone}
        </a>
      </PageHero>

      {/* the work, and the ask beside it */}
      <div className="pg-shell">
        <section className="pg-sheet tone-light" data-hour="8" data-tone="light" data-bg="#fafaf8">
          <div className="wrap pg-pad svc-intro">
            <div className="svc-intro-copy">
              <p className="stamp">
                <b>08:00</b> The work
              </p>
              <h2 className="h2" data-raise>
                {d.introTitle}
              </h2>
              <div className="svc-intro-body" data-rise>
                {d.intro.map((p, i) => (
                  <p key={i} className={i === 0 ? "lede" : undefined}>
                    {p}
                  </p>
                ))}
              </div>
            </div>
            <aside className="svc-ask">
              <div className="post-ask">
                <p className="mono">Free estimate</p>
                <h3 className="h3">{d.ask.title}</h3>
                <p>{d.ask.body}</p>
                <a className="btn btn-primary" href="/#estimate">
                  Get a free estimate <ArrowRight />
                </a>
                <a className="post-ask-call" href={business.phoneHref}>
                  or call {business.phone}
                </a>
                <ul className="svc-ask-points">
                  {[shared.points[0], ...d.badges, shared.points[1]].map((p) => (
                    <li key={p}>
                      <Check />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="svc-serving">
                <p className="mono">{shared.serving.title}</p>
                <p>{d.serving ?? shared.serving.body}</p>
              </div>
            </aside>
          </div>
        </section>
      </div>

      {/* what every job includes */}
      <div className="pg-shell">
        <section className="pg-sheet tone-dark" data-hour="10" data-tone="dark" data-bg="#151a2a">
          <div className="wrap pg-pad svc-ess">
            <header className="pg-head">
              <p className="stamp">
                <b>10:00</b> Included
              </p>
              <h2 className="h2" data-raise>
                {d.essentialsTitle}
              </h2>
            </header>
            <ul className="svc-ess-list" data-rise>
              {d.essentials.map((e, i) => (
                <li key={e}>
                  <span className="mono">{String(i + 1).padStart(2, "0")}</span>
                  <p>{e}</p>
                  <Check />
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>

      {/* how this kind of job runs */}
      <div className="pg-shell">
        <section className="pg-sheet tone-light pg-sheet-paper" data-hour="12" data-tone="light" data-bg="#eef0f1">
          <div className="wrap pg-pad">
            <div className="process-head">
              <p className="stamp">
                <b>12:00</b> How it runs
              </p>
              <h2 className="h2" data-raise>
                {d.stepsTitle}
              </h2>
            </div>
            <ol className="laps" data-rise>
              {d.steps.map((st, i) => (
                <li key={st.title} className="lap">
                  <span className="stitch" aria-hidden="true" />
                  <span className="n" aria-hidden="true">
                    {i + 1}
                  </span>
                  <h3 className="h3">{st.title}</h3>
                  <p>{st.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </div>

      {/* why care shows */}
      <div className="pg-shell">
        <section className="pg-sheet tone-light" data-hour="14" data-tone="light" data-bg="#fafaf8">
          <div className="wrap pg-pad">
            <header className="pg-head">
              <p className="stamp">
                <b>14:00</b> The difference
              </p>
              <h2 className="h2" data-raise>
                {shared.difference.title}
              </h2>
              <p className="lede muted">{shared.difference.lede}</p>
            </header>
            <ol className="pg-points" data-rise>
              {shared.difference.items.map((v, i) => (
                <li key={v.title}>
                  <span className="mono">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="h3">{v.title}</h3>
                  <p>{v.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </div>

      {/* the standard on every job */}
      <div className="pg-shell">
        <section className="pg-sheet tone-dark" data-hour="15" data-tone="dark" data-bg="#151a2a">
          <div className="wrap pg-pad about-habits">
            <header className="about-habits-head">
              <p className="stamp">
                <b>15:00</b> Our standard
              </p>
              <h2 className="h2" data-raise>
                {shared.standards.title}
              </h2>
              <p className="lede muted">{shared.standards.lede}</p>
            </header>
            <ol className="about-habit-list" data-rise>
              {shared.standards.items.map((h, i) => (
                <li key={h.title}>
                  <span className="mono">{String(i + 1).padStart(2, "0")}</span>
                  <h3>{h.title}</h3>
                  <p>{h.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </div>

      <div className="pg-shell">
        <Faq items={faqs} id="questions" hour="17" title="Questions, answered" />
      </div>

      {/* the other two */}
      <div className="pg-shell">
        <section className="pg-sheet tone-light" data-hour="18" data-tone="light" data-bg="#fafaf8">
          <div className="wrap pg-pad">
            <header className="gal-head">
              <div className="pg-head" style={{ marginBottom: 0 }}>
                <p className="stamp">
                  <b>18:00</b> Also from our crew
                </p>
                <h2 className="h2" data-raise>
                  Related services
                </h2>
              </div>
              <a className="link" href="/services">
                View all services <ArrowRight />
              </a>
            </header>
            <ul className="post-grid post-grid-2" data-lay>
              {related.map((r) => (
                <li key={r.slug}>
                  <a className="post-card" href={`/services/${r.slug}`}>
                    <figure className="post-media">
                      <Image src={serviceDetails[r.slug].hero} alt={`${r.title} / ${r.es}`} fill sizes="(max-width: 900px) 100vw, 50vw" />
                    </figure>
                    <p className="mono post-meta">
                      {r.n} · <span lang="es">{r.es}</span>
                    </p>
                    <h3 className="h3">{r.title}</h3>
                    <p className="muted">{r.lead}</p>
                    <span className="link">
                      Learn more <ArrowRight />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>

      <PageCta title={d.cta.title} body={d.cta.body} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </PageFrame>
  );
}

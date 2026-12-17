import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight } from "@/components/icons";
import PageCta from "@/components/PageCta";
import PageFrame from "@/components/PageFrame";
import PageHero from "@/components/PageHero";
import { business, services } from "@/lib/content";
import { locationBySlug, locations, locationsPage, milesTo, stateOf } from "@/lib/locations";

// Each page is its city; there is no shell to show before it, and pages
// are reached by full loads.
export const instant = false;

export async function generateStaticParams() {
  return locations.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: PageProps<"/locations/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const l = locationBySlug(slug);
  if (!l) return {};
  return {
    title: l.title,
    description: l.description,
    alternates: { canonical: `/locations/${slug}` },
    openGraph: { title: l.title, description: l.description, url: `/locations/${slug}` },
  };
}

function Check() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}

export default async function LocationPage({ params }: PageProps<"/locations/[slug]">) {
  const { slug } = await params;
  const l = locationBySlug(slug);
  if (!l) notFound();
  const state = stateOf(slug);
  const mi = milesTo(slug);
  const group = locationsPage.groups.find((g) => g.slugs.includes(slug))!;
  const nearby = group.slugs.filter((s) => s !== slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "RoofingContractor",
    name: business.name,
    telephone: "+1-470-624-1232",
    url: `${business.url}/locations/${slug}`,
    areaServed: { "@type": "City", name: `${l.name}, ${state}` },
    address: { "@type": "PostalAddress", addressLocality: "East Hartford", addressRegion: "CT", addressCountry: "US" },
  };

  return (
    <PageFrame>
      <PageHero
        image={l.photo}
        alt="Argueta Roofing crew on a flat roof job"
        stamp={mi === 0 ? "Home" : `${mi} mi`}
        label={`${group.region} · ${l.name}, ${state}`}
        title={l.h1 ?? `Commercial Roofing in ${l.name}, ${state}`}
        lede={l.lede}
      >
        <a className="btn btn-primary" href="/#estimate">
          Get a free estimate <ArrowRight />
        </a>
        <a className="btn btn-ghost" href={business.phoneHref}>
          {business.phone}
        </a>
      </PageHero>

      {/* the work in this town */}
      <div className="pg-shell">
        <section className="pg-sheet tone-light" data-hour="9" data-tone="light" data-bg="#fafaf8">
          <div className="wrap pg-pad svc-intro">
            <div className="svc-intro-copy">
              <a className="loc-back" href="/locations">
                <ArrowRight /> Back to All Locations
              </a>
              <p className="stamp">
                <b>09:00</b> Working in {l.name}
              </p>
              <h2 className="h2" data-raise>
                Roofing &amp; demolition in {l.name}, {state}
              </h2>
              <div className="svc-intro-body" data-rise>
                {l.body.map((p, i) => (
                  <p key={i} className={i === 0 ? "lede" : undefined}>
                    {p}
                  </p>
                ))}
              </div>
            </div>
            <aside className="svc-ask">
              <div className="post-ask">
                <p className="mono">{mi === 0 ? "Our home base" : `${mi} miles from our shop`}</p>
                <ul className="svc-ask-points loc-highlights">
                  {l.highlights.map((h) => (
                    <li key={h}>
                      <Check />
                      {h}
                    </li>
                  ))}
                </ul>
                <a className="btn btn-primary" href="/#estimate">
                  Get a free estimate <ArrowRight />
                </a>
                <a className="post-ask-call" href={business.phoneHref}>
                  or call {business.phone}
                </a>
              </div>
            </aside>
          </div>
        </section>
      </div>

      {/* the neighborhoods, and what we do there */}
      <div className="pg-shell">
        <section className="pg-sheet tone-dark" data-hour="12" data-tone="dark" data-bg="#151a2a">
          <div className="wrap pg-pad">
            <header className="pg-head">
              <p className="stamp">
                <b>12:00</b> Neighborhoods
              </p>
              <h2 className="h2" data-raise>
                Areas We Serve in {l.name}
              </h2>
            </header>
            <ul className="loc-areas" data-rise>
              {l.areas.map((a, i) => (
                <li key={a}>
                  <span className="mono">{String(i + 1).padStart(2, "0")}</span>
                  {a}
                </li>
              ))}
            </ul>

            <div className="loc-svcs">
              <p className="mono">What we do in {l.name}</p>
              <ul data-rise>
                {services.map((s) => (
                  <li key={s.slug}>
                    <a href={`/services/${s.slug}`}>
                      <span className="mono">{s.n}</span>
                      <b>{s.title}</b>
                      <small>{s.lead}</small>
                      <ArrowRight />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </div>

      {/* the rest of the region */}
      <div className="pg-shell">
        <section className="pg-sheet tone-light" data-hour="15" data-tone="light" data-bg="#fafaf8">
          <div className="wrap pg-pad">
            <header className="gal-head">
              <div className="pg-head" style={{ marginBottom: 0 }}>
                <p className="stamp">
                  <b>15:00</b> {group.note}
                </p>
                <h2 className="h2" data-raise>
                  Also in {group.region}
                </h2>
              </div>
              <a className="link" href="/locations">
                All locations <ArrowRight />
              </a>
            </header>
            <ul className="loc-grid" data-rise>
              {nearby.map((s) => {
                const n = locationBySlug(s)!;
                return (
                  <li key={s}>
                    <a className="loc-card" href={`/locations/${s}`}>
                      <span className="mono loc-card-mi">{String(milesTo(s)).padStart(2, "0")} mi</span>
                      <h3>
                        {n.name}
                        <span>, {stateOf(s)}</span>
                      </h3>
                      <p>{n.highlights[0]}</p>
                      <ArrowRight />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      </div>

      <PageCta
        title={`Need a Commercial Roof Replacement in ${l.name}?`}
        body="Get a free, no-pressure commercial roofing estimate from Argueta Roofing."
        button="Get My Free Estimate"
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </PageFrame>
  );
}

import type { Metadata } from "next";
import { ArrowRight } from "@/components/icons";
import PageCta from "@/components/PageCta";
import PageFrame from "@/components/PageFrame";
import PageHero from "@/components/PageHero";
import Areas from "@/components/sections/Areas";
import { business } from "@/lib/content";
import { locationBySlug, locationsPage, milesTo, stateOf } from "@/lib/locations";

export const metadata: Metadata = {
  title: locationsPage.title,
  description: locationsPage.description,
  alternates: { canonical: "/locations" },
  openGraph: { title: locationsPage.title, description: locationsPage.description, url: "/locations" },
};

export default function LocationsPage() {
  return (
    <PageFrame>
      <PageHero
        image={locationsPage.hero.src}
        alt={locationsPage.hero.alt}
        stamp="07:00"
        label="Service areas"
        title={locationsPage.h1}
        lede={locationsPage.lede}
      >
        <a className="btn btn-primary" href="/#estimate">
          Get a free estimate <ArrowRight />
        </a>
        <a className="btn btn-ghost" href={business.phoneHref}>
          {business.phone}
        </a>
      </PageHero>

      {/* the map, as on the home page */}
      <div className="pg-shell">
        <Areas estimateHref="/#estimate" />
      </div>

      {/* every city, by how far out it is */}
      <div className="pg-shell">
        <section className="pg-sheet tone-light" data-hour="10" data-tone="light" data-bg="#fafaf8">
          <div className="wrap pg-pad">
            <a className="loc-hub" href="/locations/east-hartford-ct">
              <span className="mono">Home base</span>
              <h2 className="loc-hub-title">{locationsPage.hub.title}</h2>
              <p className="muted">{locationsPage.hub.note}</p>
              <span className="link">
                East Hartford <ArrowRight />
              </span>
            </a>

            {locationsPage.groups.map((g, gi) => (
              <section key={g.title} className="loc-group" aria-labelledby={`loc-g-${gi}`}>
                <header className="loc-group-head">
                  <p className="stamp">
                    <b>{String(gi + 1).padStart(2, "0")}</b> {g.note}
                  </p>
                  <h2 className="h2" id={`loc-g-${gi}`} data-raise>
                    {g.title}
                  </h2>
                </header>
                <ul className="loc-grid" data-rise>
                  {g.slugs.map((slug) => {
                    const l = locationBySlug(slug)!;
                    return (
                      <li key={slug}>
                        <a className="loc-card" href={`/locations/${slug}`}>
                          <span className="mono loc-card-mi">{String(milesTo(slug)).padStart(2, "0")} mi</span>
                          <h3>
                            {l.name}
                            <span>, {stateOf(slug)}</span>
                          </h3>
                          <p>{l.highlights[0]}</p>
                          <ArrowRight />
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </section>
            ))}
          </div>
        </section>
      </div>

      <PageCta
        title="Not sure if we cover your address?"
        body="Mention it when you request your free estimate. Jobs across Connecticut and up to four hours from East Hartford."
      />
    </PageFrame>
  );
}

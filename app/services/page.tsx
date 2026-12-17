import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight } from "@/components/icons";
import PageCta from "@/components/PageCta";
import PageFrame from "@/components/PageFrame";
import PageHero from "@/components/PageHero";
import { business, services } from "@/lib/content";
import { serviceDetails, servicesPage } from "@/lib/pages";

export const metadata: Metadata = {
  title: servicesPage.title,
  description: servicesPage.description,
  alternates: { canonical: "/services" },
  openGraph: { title: servicesPage.title, description: servicesPage.description, url: "/services" },
};

export default function ServicesPage() {
  return (
    <PageFrame>
      <PageHero
        image={servicesPage.hero.src}
        alt={servicesPage.hero.alt}
        stamp="07:00"
        label="Commercial Roofing · Demolition · Asbestos"
        title={servicesPage.h1}
        lede={servicesPage.lede}
      >
        <a className="btn btn-primary" href="/#estimate">
          Get a free estimate <ArrowRight />
        </a>
        <a className="btn btn-ghost" href={business.phoneHref}>
          {business.phone}
        </a>
      </PageHero>

      <div className="pg-shell">
        <section className="pg-sheet tone-light" data-hour="9" data-tone="light" data-bg="#fafaf8">
          <div className="wrap pg-pad">
            <header className="gal-head">
              <p className="stamp">
                <b>09:00</b> What we do
              </p>
              <p className="mono muted">One crew · one schedule</p>
            </header>
            <ol className="svc-rows">
              {services.map((s) => (
                <li key={s.slug}>
                  <a className="svc-row" href={`/services/${s.slug}`}>
                    <span className="mono svc-row-n">{s.n}</span>
                    <div className="svc-row-copy" data-rise>
                      <h2 className="svc-row-title">
                        {s.title}
                        <span lang="es">{s.es}</span>
                      </h2>
                      <p className="lede muted">{s.lead}</p>
                      <ul className="svc-row-list">
                        {s.includes.map((x) => (
                          <li key={x}>{x}</li>
                        ))}
                      </ul>
                      <span className="link">
                        Learn more about {s.title.toLowerCase()} <ArrowRight />
                      </span>
                    </div>
                    <figure className="svc-row-media">
                      <Image
                        src={serviceDetails[s.slug].hero}
                        alt={`${s.title} / ${s.es}`}
                        fill
                        sizes="(max-width: 1000px) 100vw, 40vw"
                      />
                    </figure>
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </div>

      <PageCta title={servicesPage.cta.title} body={servicesPage.cta.body} button={servicesPage.cta.button} />
    </PageFrame>
  );
}

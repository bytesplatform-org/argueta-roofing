import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight } from "@/components/icons";
import PageCta from "@/components/PageCta";
import PageFrame from "@/components/PageFrame";
import PageHero from "@/components/PageHero";
import { business, habits, steps } from "@/lib/content";
import { about } from "@/lib/pages";

export const metadata: Metadata = {
  title: about.title,
  description: about.description,
  alternates: { canonical: "/about" },
  openGraph: { title: about.title, description: about.description, url: "/about" },
};

export default function AboutPage() {
  return (
    <PageFrame>
      <PageHero image={about.hero.src} alt={about.hero.alt} stamp="07:00" label="About us" title={about.h1} lede={about.lede}>
        <a className="btn btn-primary" href="/#estimate">
          Get a free estimate <ArrowRight />
        </a>
        <a className="btn btn-ghost" href={business.phoneHref}>
          {business.phone}
        </a>
      </PageHero>

      {/* the story, and who started it */}
      <div className="pg-shell">
        <section className="pg-sheet tone-light" data-hour="8" data-tone="light" data-bg="#fafaf8">
          <div className="wrap pg-pad about-story">
            <header className="about-story-head">
              <p className="stamp">
                <b>08:00</b> Our story
              </p>
              <h2 className="h2" data-raise>
                {about.story.title}
              </h2>
            </header>
            <div className="about-story-body" data-rise>
              {about.story.body.map((p, i) => (
                <p key={i} className={i === 0 ? "lede" : undefined}>
                  {p}
                </p>
              ))}
              <p className="about-founder">
                <span className="mono">Founder</span>
                <strong>{business.founder}</strong>
                <span className="mono">{business.base}</span>
              </p>
            </div>
            <div className="about-photos" data-lay>
              <figure>
                <Image src="/images/gallery/15.jpg" alt="Argueta crew in hi-vis vests laying a new roof" fill sizes="(max-width: 900px) 100vw, 58vw" />
              </figure>
              <figure>
                <Image src="/images/gallery/13.jpg" alt="Roof torn off to the deck beside a red commercial building" fill sizes="(max-width: 900px) 100vw, 38vw" />
              </figure>
            </div>
          </div>
        </section>
      </div>

      {/* six standards */}
      <div className="pg-shell">
        <section className="pg-sheet tone-dark" data-hour="10" data-tone="dark" data-bg="#151a2a">
          <div className="wrap pg-pad">
            <header className="pg-head">
              <p className="stamp">
                <b>10:00</b> What we stand for
              </p>
              <h2 className="h2" data-raise>
                {about.values.title}
              </h2>
              <p className="lede muted">{about.values.lede}</p>
            </header>
            <ol className="about-values" data-rise>
              {about.values.items.map((v, i) => (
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

      {/* the habits behind the promises */}
      <div className="pg-shell">
        <section className="pg-sheet tone-light" data-hour="12" data-tone="light" data-bg="#fafaf8">
          <div className="wrap pg-pad about-habits">
            <header className="about-habits-head">
              <p className="stamp">
                <b>12:00</b> Service, by design
              </p>
              <h2 className="h2" data-raise>
                {about.experience.title}
              </h2>
              <p className="lede muted">{about.experience.lede}</p>
            </header>
            <ol className="about-habit-list" data-rise>
              {habits.map((h, i) => (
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

      {/* how a job runs */}
      <div className="pg-shell">
        <section className="pg-sheet tone-light pg-sheet-paper" data-hour="14" data-tone="light" data-bg="#eef0f1">
          <div className="wrap pg-pad">
            <div className="process-head">
              <p className="stamp">
                <b>14:00</b> How a job runs
              </p>
              <h2 className="h2" data-raise>
                {about.process.title}
              </h2>
              <p className="lede muted">{about.process.lede}</p>
            </div>
            <ol className="laps" data-rise>
              {steps.map((s, i) => (
                <li key={s.title} className="lap">
                  <span className="stitch" aria-hidden="true" />
                  <span className="n" aria-hidden="true">
                    {i + 1}
                  </span>
                  <h3 className="h3">{s.title}</h3>
                  <p>{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </div>

      {/* where we go */}
      <div className="pg-shell">
        <section className="pg-sheet pg-band tone-dark" data-hour="16" data-tone="dark" data-bg="#0a1424">
          <div className="pg-band-media" aria-hidden="true">
            <Image src="/images/gallery/22.jpg" alt="" fill sizes="100vw" />
          </div>
          <div className="wrap pg-band-inner">
            <p className="stamp">
              <b>16:00</b> Where we work
            </p>
            <h2 className="h2" data-raise>
              {about.travel.title}
            </h2>
            <div className="pg-band-base" data-rise>
              <p className="lede">{about.travel.body}</p>
              <a className="btn btn-ghost" href="/locations">
                View service areas <ArrowRight />
              </a>
            </div>
          </div>
        </section>
      </div>

      <PageCta title={about.cta.title} body={about.cta.body} />
    </PageFrame>
  );
}

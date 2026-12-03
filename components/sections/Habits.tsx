"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { habits, stats } from "@/lib/content";
import { gsap, raiseLines, reducedMotion, riseIn, ScrollTrigger } from "@/lib/motion";

/**
 * Six habits as a punch list. Each box gets checked as its line passes the
 * middle of the screen, and unchecks on the way back up.
 */
export default function Habits() {
  const root = useRef<HTMLElement>(null);
  const title = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      raiseLines(title.current!);
      riseIn(".habits-aside .lede, .stats > div, .habits-photo", root.current!, 0.08);
      gsap.utils.toArray<HTMLElement>(".habit").forEach((el) => {
        if (reducedMotion()) {
          el.dataset.done = "true";
          return;
        }
        ScrollTrigger.create({
          trigger: el,
          start: "top 58%",
          end: "max",
          onToggle: (self) => (el.dataset.done = String(self.isActive)),
        });
      });
      if (!reducedMotion()) {
        gsap.fromTo(
          ".habits-photo img",
          { scale: 1.12, yPercent: -4 },
          { scale: 1, yPercent: 4, ease: "none", scrollTrigger: { trigger: ".habits-photo", start: "top bottom", end: "bottom top", scrub: true } },
        );
      }
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="why" ref={root} className="tone-light" data-hour="10" data-tone="light" data-bg="#f5f5f2">
      <div className="wrap habits">
        <div className="habits-aside">
          <p className="stamp">
            <b>10:00</b> Why Argueta
          </p>
          <h2 ref={title} className="h2">
            Built on the roof. Run like a business.
          </h2>
          <p className="lede muted">Six habits that shape every job we take on, from the first roof walk to the last seam check.</p>
          <dl className="stats">
            {stats.map((s) => (
              <div key={s.label}>
                <dd>{s.value}</dd>
                <dt>{s.label}</dt>
              </div>
            ))}
          </dl>
          <div className="habits-photo">
            <Image src="/images/work/crew-hi-vis.jpg" alt="Argueta crew in hi-vis vests working on a flat roof" fill sizes="(max-width: 900px) 100vw, 40vw" />
          </div>
        </div>
        <ol>
          {habits.map((h, i) => (
            <li key={h.title} className="habit" data-done="false">
              <span className="check" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M5 12.5l4.5 4.5L19 7.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <h3 className="h3">{h.title}</h3>
              <p>{h.body}</p>
              <span className="mono">{String(i + 1).padStart(2, "0")} / 06</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

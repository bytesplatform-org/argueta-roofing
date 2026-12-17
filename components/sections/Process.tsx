"use client";

import { useEffect, useRef } from "react";
import { steps } from "@/lib/content";
import { gsap, raiseLines, reducedMotion, riseIn } from "@/lib/motion";
import { ArrowRight } from "../icons";

/**
 * The four steps are laid like membrane sheets: each slides in from the
 * right and laps over the one before it, then its lap seam is stitched.
 * Scrubbed to scroll, so the sheets come back off on the way up.
 */
export default function Process() {
  const root = useRef<HTMLElement>(null);
  const title = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      raiseLines(title.current!);
      riseIn(".process-head .lede, .process-head .btn", root.current!);
      if (reducedMotion()) return;
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1001px)", () => {
        const laps = gsap.utils.toArray<HTMLElement>(".lap");
        const tl = gsap.timeline({
          scrollTrigger: { trigger: ".laps", start: "top 88%", end: "bottom 62%", scrub: 0.8 },
        });
        laps.forEach((lap, i) => {
          tl.from(lap, { xPercent: 70 + i * 25, rotation: 2.5, opacity: 0, ease: "power2.out", duration: 1 }, i * 0.55);
          const stitch = lap.querySelector(".stitch");
          if (stitch) tl.from(stitch, { scaleY: 0, ease: "none", duration: 0.5 }, i * 0.55 + 0.75);
        });
      });
      mm.add("(max-width: 1000px)", () => {
        gsap.utils.toArray<HTMLElement>(".lap").forEach((lap) =>
          gsap.from(lap, { y: 48, opacity: 0, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: lap, start: "top 90%", once: true } }),
        );
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="process" ref={root} className="tone-light" data-hour="12" data-tone="light" data-bg="#fafaf8">
      <div className="wrap process">
        <div className="process-head">
          <p className="stamp">
            <b>12:00</b> How a job runs
          </p>
          <h2 ref={title} className="h2">
            How Your Free Roof Estimate Works, From Roof Walk to Final Walkthrough
          </h2>
          <div style={{ display: "grid", gap: 24, justifyItems: "start" }}>
            <p className="lede muted">A four-step process, so you always know what happens next and who is responsible for it.</p>
            <a className="btn btn-primary" href="#estimate">
              Start with step one <ArrowRight />
            </a>
          </div>
        </div>
        <ol className="laps">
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
  );
}

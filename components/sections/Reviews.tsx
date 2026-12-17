"use client";

import { useEffect, useRef } from "react";
import { sampleReviews } from "@/lib/content";
import { gsap, raiseLines, reducedMotion, riseIn } from "@/lib/motion";

function Stars() {
  return (
    <span className="review-stars" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} viewBox="0 0 20 20" aria-hidden="true">
          <path d="M10 1.8l2.5 5.2 5.7.8-4.1 4 1 5.6L10 14.7l-5.1 2.7 1-5.6-4.1-4 5.7-.8z" />
        </svg>
      ))}
    </span>
  );
}

export default function Reviews() {
  const root = useRef<HTMLElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      raiseLines(title.current!);
      riseIn(".review", root.current!.querySelector(".reviews-grid")!, 0.07);
      if (reducedMotion()) return;
      // leave: the service-area sheet is laid over the reviews
      const next = root.current!.nextElementSibling as HTMLElement | null;
      if (next) {
        gsap.fromTo(
          root.current,
          { y: 0 },
          {
            y: () => window.innerHeight * 0.5,
            ease: "none",
            immediateRender: false,
            scrollTrigger: { trigger: next, start: "top bottom", end: "top top", scrub: true, invalidateOnRefresh: true },
          },
        );
      }
    }, root);
    return () => ctx.revert();
  }, []);
  return (
    <section ref={root} className="reviews-sheet tone-dark" data-hour="17" data-tone="dark" data-bg="#151a2a">
      <div className="wrap reviews">
        <div className="reviews-head">
          <div>
            <p className="stamp">
              <b>17:00</b> Reviews
            </p>
            <h2 ref={title} className="h2" style={{ marginTop: 24 }}>
              What Our Commercial Roofing Clients Say
            </h2>
          </div>
          <a className="btn btn-ghost" href="#estimate">
            Become the next one
          </a>
        </div>
        {/* sample copy, see sampleReviews in lib/content */}
        <ul className="reviews-grid">
          {sampleReviews.map((r) => (
            <li key={r.quote} className="review">
              <Stars />
              <blockquote>&ldquo;{r.quote}&rdquo;</blockquote>
              <footer>
                <span>{r.who}</span>
                <span className="mono">
                  {r.where} · {r.job}
                </span>
              </footer>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

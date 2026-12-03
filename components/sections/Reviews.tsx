"use client";

import { useEffect, useRef } from "react";
import { embeds } from "@/lib/content";
import { gsap, raiseLines } from "@/lib/motion";

export default function Reviews() {
  const root = useRef<HTMLElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => raiseLines(title.current!), root);
    return () => ctx.revert();
  }, []);
  return (
    <section ref={root} className="tone-dark" data-hour="17" data-tone="dark" data-bg="#151a2a">
      <div className="wrap reviews">
        <p className="stamp">
          <b>17:00</b> Reviews
        </p>
        <h2 ref={title} className="h2" style={{ marginTop: 24 }}>
          What our clients say
        </h2>
        <div className="reviews-frame">
          <iframe className="lc_reviews_widget" src={embeds.reviews} title="Argueta Roofing customer reviews" loading="lazy" scrolling="no" />
        </div>
      </div>
    </section>
  );
}

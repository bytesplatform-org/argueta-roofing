"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { work } from "@/lib/content";
import { getStage } from "@/lib/gl/stage";
import { createReelPass } from "@/lib/gl/passes/reel";
import { gsap, raiseLines, riseIn, ScrollTrigger } from "@/lib/motion";
import { ArrowRight } from "../icons";

export default function Work() {
  const root = useRef<HTMLElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const stage = getStage();
    const pass = stage ? createReelPass(strip.current!, work.map((w) => w.src)) : null;
    const remove = pass ? stage!.add(pass) : null;
    if (pass) pass.onCenter = (i) => setCurrent(i);

    const ctx = gsap.context(() => {
      raiseLines(title.current!);
      riseIn(".work-head .lede, .work-head .link", root.current!);
      if (pass) {
        ScrollTrigger.create({
          trigger: strip.current,
          start: "top bottom",
          end: "bottom top",
          onUpdate: (self) => pass.setScroll(self.progress),
        });
      }
    }, root);
    return () => {
      ctx.revert();
      remove?.();
    };
  }, []);

  return (
    <section id="work" ref={root} className="tone-light" data-hour="14" data-tone="light" data-bg="#ecebe6">
      <div className="work">
        <div className="wrap work-head">
          <div>
            <p className="stamp">
              <b>14:00</b> Recent work
            </p>
            <h2 ref={title} className="h2">
              Recent Commercial Roofing Projects
            </h2>
          </div>
          <p className="lede muted" style={{ maxWidth: 26 + "em" }}>
            Real photos from commercial flat roofs we&apos;ve torn off, rebuilt, and finished across Connecticut. Drag through, or
            open the full gallery.
          </p>
        </div>
        <div ref={strip} className="strip" aria-label="Job site photos">
          <div className="strip-fallback gl-fallback" data-lenis-prevent>
            {work.map((w) => (
              <Image key={w.src} src={w.src} alt={w.caption} width={1024} height={768} sizes="60vh" />
            ))}
          </div>
        </div>
        <div className="wrap work-foot">
          <p className="mono" aria-live="polite">
            <b>{String(current + 1).padStart(2, "0")}</b> / {work.length} · {work[current].caption}
          </p>
          <a className="link" href="/gallery">
            Full gallery <ArrowRight className="size-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { services } from "@/lib/content";
import { getStage } from "@/lib/gl/stage";
import { createPeelPass } from "@/lib/gl/passes/peel";
import { gsap, raiseLines, reducedMotion, riseIn } from "@/lib/motion";
import { ArrowRight } from "../icons";

/**
 * Three services in one pinned frame. Scrolling peels each job's photo off
 * to uncover the next, like a tear-off; the copy beside it trades places on
 * the same progress, so the whole thing scrubs forward and back.
 */
export default function Services() {
  const root = useRef<HTMLElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  const media = useRef<HTMLDivElement>(null);
  const title = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const reduced = reducedMotion();
    const stage = getStage();
    const pass = stage ? createPeelPass(media.current!, services.map((s) => s.image)) : null;
    const remove = pass ? stage!.add(pass) : null;
    const items = Array.from(root.current!.querySelectorAll<HTMLElement>(".svc-item"));
    const fallbacks = Array.from(media.current!.querySelectorAll<HTMLElement>(".gl-fallback"));
    const ticks = Array.from(root.current!.querySelectorAll<HTMLElement>(".svc-ticks b"));
    const n = services.length;

    const show = (p: number) => {
      items.forEach((el, i) => {
        const d = p - i;
        const a = Math.abs(d);
        const o = 1 - Math.min(1, Math.max(0, (a - 0.3) / 0.3));
        el.style.opacity = String(o);
        el.style.transform = `translate3d(0, ${(-d * 56).toFixed(1)}px, 0)`;
        el.style.visibility = o < 0.01 ? "hidden" : "visible";
        el.inert = o < 0.5;
      });
      // without the canvas, the photos crossfade on the same progress
      fallbacks.forEach((el, i) => (el.style.opacity = String(Math.max(0, 1 - Math.abs(p - i)))));
      ticks.forEach((el, i) => (el.style.transform = `scaleX(${Math.min(1, Math.max(0, p - i + 1))})`));
      pass?.setProgress(p);
    };
    show(0);

    const ctx = gsap.context(() => {
      raiseLines(title.current!);
      riseIn(".statement .lede, .statement .stamp", root.current!);
      if (reduced) return;
      gsap.timeline({
        scrollTrigger: {
          trigger: pin.current,
          start: "top top",
          end: () => `+=${window.innerHeight * (n - 1) * 1.1}`,
          pin: true,
          scrub: 0.6,
          onUpdate: (self) => show(self.progress * (n - 1)),
        },
      });
    }, root);

    return () => {
      ctx.revert();
      remove?.();
    };
  }, []);

  return (
    <section id="services" ref={root} className="tone-light" data-hour="8" data-tone="light" data-bg="#eef0f1">
      <div className="svc-sheet">
      <div className="wrap statement">
        <p className="stamp">
          <b>08:00</b> What we do
        </p>
        <h2 ref={title} className="h2">
          Three services, one accountable crew
        </h2>
        <p className="lede">
          Roofing, demolition, and asbestos removal often show up on the same job. We handle all three ourselves, so the
          tear-off, the cleanup, and the new roof run on one schedule with one point of contact.
        </p>
      </div>
      </div>
      <div ref={pin} className="wrap svc-pin">
        <div className="svc-copy">
          {services.map((s) => (
            <article key={s.slug} className="svc-item">
              <p className="num">
                {s.n} / 0{services.length}
              </p>
              <h3>
                {s.title}
                <span lang="es">{s.es}</span>
              </h3>
              <p className="muted">{s.lead}</p>
              <ul>
                {s.includes.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
              <a className="link" href={`/services/${s.slug}`}>
                More on {s.title.toLowerCase()} <ArrowRight className="size-4" />
              </a>
            </article>
          ))}
        </div>
        <div ref={media} className="svc-media">
          {services.map((s, i) => (
            <Image
              key={s.slug}
              className="gl-fallback"
              src={s.image}
              alt={s.alt}
              fill
              sizes="(max-width: 900px) 100vw, 58vw"
              style={{ opacity: i === 0 ? 1 : 0 }}
            />
          ))}
        </div>
        <div className="svc-ticks" aria-hidden="true">
          {services.map((s) => (
            <i key={s.slug}>
              <b />
            </i>
          ))}
        </div>
      </div>
    </section>
  );
}

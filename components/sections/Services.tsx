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

    // every piece of copy rides in its own slot. Pieces are staggered top to
    // bottom (letters of the title closer together than the lines), so a
    // service arrives and leaves as a wave, and the wave runs backwards on
    // the way back up
    // every piece holds still while the service is up (|d| < HOLD - its
    // stagger), and is fully out by half way to the next one
    const HOLD = 0.14;
    const RAMP = 0.2;
    const parts = items.map((el) => {
      const list = Array.from(el.querySelectorAll<HTMLElement>(".svc-part, .svc-ch, .svc-rule"));
      let at = 0;
      const offs = list.map((p) => {
        const o = at;
        at += p.classList.contains("svc-ch") ? 0.008 : 0.03;
        return o;
      });
      const mid = at / 2;
      // a long title must not stretch the wave past the hold, or its first
      // and last pieces would never come to rest
      const fit = Math.min(1, (HOLD - 0.02) / mid);
      return list.map((p, k) => ({ el: p, c: (mid - offs[k]) * fit, kind: p.classList.contains("svc-ch") ? 1 : p.classList.contains("svc-rule") ? 2 : 0 }));
    });
    const show = (p: number) => {
      items.forEach((el, i) => {
        const d = p - i;
        const on = Math.abs(d) < 0.75;
        el.style.visibility = on ? "visible" : "hidden";
        el.inert = Math.abs(d) > 0.4;
        if (!on) return;
        parts[i].forEach(({ el: part, c, kind }) => {
          const dk = d + c;
          const t = Math.min(1, Math.max(0, (Math.abs(dk) - HOLD) / RAMP));
          const e = t * t * (3 - 2 * t);
          const dir = dk < 0 ? 1 : -1; // below on the way in, above on the way out
          if (kind === 2) {
            part.style.transformOrigin = dk < 0 ? "left" : "right";
            part.style.transform = `scaleX(${1 - e})`;
          } else if (kind === 1) {
            part.style.transform = `translate3d(0, ${(dir * e * 140).toFixed(2)}%, 0) rotate(${(dir * e * 6).toFixed(2)}deg)`;
          } else {
            part.style.transform = `translate3d(0, ${(dir * e * 105).toFixed(2)}%, 0)`;
          }
        });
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
    <section id="services" ref={root} className="tone-dark" data-hour="8" data-tone="dark" data-bg="#151a2a">
      <div className="svc-sheet">
      <div className="wrap statement">
        <p className="stamp">
          <b>08:00</b> What we do
        </p>
        <h2 ref={title} className="h2">
          Commercial Roofing, Demolition &amp; Asbestos Removal from One Crew
        </h2>
        <p className="lede">
          Commercial roofing, demolition, and asbestos removal often show up on the same job. We handle all three ourselves,
          so the tear-off, the cleanup, and the new flat roof run on one schedule with one point of contact.
        </p>
      </div>
      </div>
      <div ref={pin} className="wrap svc-pin">
        <div className="svc-copy">
          {services.map((s) => (
            <article key={s.slug} className="svc-item">
              <p className="num svc-m">
                <span className="svc-part">
                  {s.n} / 0{services.length}
                </span>
              </p>
              <h3 aria-label={`${s.title}, ${s.es}`} className="notranslate" translate="no">
                {/* both languages, one shown: Google Translate would turn
                    the letter-by-letter title into nonsense */}
                {([["en", s.title, s.es], ["es", s.es, s.title]] as const).map(([lang, big, small]) => (
                  <span key={lang} className="svc-lang" data-lang={lang} lang={lang} aria-hidden="true">
                    <span className="svc-title">
                      {big.split(" ").map((w, wi) => (
                        <span key={wi} className="svc-word">
                          {Array.from(w).map((c, ci) => (
                            <span key={ci} className="svc-ch">
                              {c}
                            </span>
                          ))}
                        </span>
                      ))}
                    </span>
                    <span className="svc-es svc-m" lang={lang === "en" ? "es" : "en"}>
                      <span className="svc-part">{small}</span>
                    </span>
                  </span>
                ))}
              </h3>
              <div className="svc-m">
                <p className="muted svc-part">{s.lead}</p>
              </div>
              <i className="svc-rule" aria-hidden="true" />
              <ul>
                {s.includes.map((x) => (
                  <li key={x} className="svc-m">
                    <span className="svc-part">{x}</span>
                  </li>
                ))}
              </ul>
              <div className="svc-m">
                <a className="link svc-part" href={`/services/${s.slug}`}>
                  More on {s.title.toLowerCase()} <ArrowRight className="size-4" />
                </a>
              </div>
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

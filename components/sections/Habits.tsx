"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { habits, stats } from "@/lib/content";
import { gsap, raiseLines, reducedMotion, riseIn, ScrollTrigger } from "@/lib/motion";

const COURSES = 7;
const SLICES = 5;
const PHOTO = "/images/work/crew-hi-vis.jpg";

/**
 * Why Argueta, on the brand navy.
 *
 * In: the section is roofed over the one before it. Seven navy courses
 * slide in from alternating sides as each one comes into view, the same
 * move as the menu, scrubbed to scroll.
 * Inside: the photo is laid in slices, the numbers run up, and the six
 * habits are a punch list where the line you are on is struck in red.
 * Out: the next section slides over this one while it holds back.
 */
export default function Habits() {
  const shell = useRef<HTMLDivElement>(null);
  const root = useRef<HTMLElement>(null);
  const title = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const reduced = reducedMotion();
    const ctx = gsap.context(() => {
      const rows = gsap.utils.toArray<HTMLElement>(".habit");
      const setActive = () => {
        let last = -1;
        rows.forEach((r, i) => r.dataset.done === "true" && (last = i));
        rows.forEach((r, i) => (r.dataset.active = String(i === last)));
      };

      if (reduced) {
        rows.forEach((r) => (r.dataset.done = "true"));
        setActive();
        return;
      }

      // in: courses laid edge to edge, alternating sides
      gsap.utils.toArray<HTMLElement>(".why-courses i").forEach((c, i) => {
        gsap.fromTo(
          c,
          { xPercent: i % 2 ? 101 : -101 },
          {
            xPercent: 0,
            ease: "power2.out",
            scrollTrigger: { trigger: c, start: "top bottom", end: "top 86%", scrub: 0.5 },
          },
        );
      });

      raiseLines(title.current!, { delay: 0.1 });
      riseIn(".why-head .lede, .why-head .stamp", root.current!, 0.1);

      // the photo, slice by slice from alternating sides
      gsap.fromTo(
        ".why-slices > span",
        { xPercent: (i) => (i % 2 ? 104 : -104) },
        {
          xPercent: 0,
          ease: "expo.out",
          duration: 1.4,
          stagger: 0.08,
          scrollTrigger: { trigger: ".why-photo", start: "top 80%", once: true },
        },
      );
      gsap.fromTo(
        ".why-slices img",
        { scale: 1.18 },
        { scale: 1, ease: "none", scrollTrigger: { trigger: ".why-photo", start: "top bottom", end: "bottom top", scrub: true } },
      );

      // numbers run up from zero
      gsap.utils.toArray<HTMLElement>(".why-stat dd b").forEach((b) => {
        const end = Number(b.dataset.to);
        const n = { v: 0 };
        b.textContent = "0";
        gsap.to(n, {
          v: end,
          duration: 1.8,
          ease: "power3.out",
          snap: { v: 1 },
          onUpdate: () => (b.textContent = String(n.v)),
          scrollTrigger: { trigger: b, start: "top 88%", once: true },
        });
      });
      gsap.from(".why-stat", {
        yPercent: 30,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        stagger: 0.08,
        scrollTrigger: { trigger: ".why-stats", start: "top 88%", once: true },
      });

      // punch list: rows past the middle are checked, the newest is struck red
      rows.forEach((el) => {
        ScrollTrigger.create({
          trigger: el,
          start: "top 60%",
          end: "max",
          onToggle: (self) => {
            el.dataset.done = String(self.isActive);
            setActive();
          },
        });
      });

      // out: the next section is laid over this one
      const next = shell.current!.nextElementSibling as HTMLElement | null;
      if (next) {
        gsap.fromTo(
          shell.current,
          { top: 0 },
          {
            top: () => window.innerHeight * 0.5,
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
    <div ref={shell} className="why-shell">
      <section id="why" ref={root} className="why tone-dark" data-hour="10" data-tone="dark" data-bg="#151a2a">
        <div className="why-courses" aria-hidden="true">
          {Array.from({ length: COURSES }, (_, i) => (
            <i key={i} />
          ))}
        </div>

        <div className="wrap why-head">
          <p className="stamp">
            <b>10:00</b> Why Argueta
          </p>
          <h2 ref={title} className="why-title">
            Why Property Owners Choose Our Commercial Roofing Crew
          </h2>
          <p className="lede">
            Built on the roof, run like a business: six habits that shape every commercial roofing job, from the first roof
            walk to the last seam check.
          </p>
        </div>

        <div className="wrap why-mid">
          <figure className="why-photo">
            <div className="why-slices">
              {Array.from({ length: SLICES }, (_, i) => (
                <span key={i} style={{ top: `${(i * 100) / SLICES}%`, height: `${100 / SLICES}%` }}>
                  <span style={{ height: `${SLICES * 100}%`, top: `${-i * 100}%` }}>
                    <Image
                      src={PHOTO}
                      alt={i === 0 ? "Argueta crew in hi-vis vests working on a flat roof" : ""}
                      fill
                      sizes="(max-width: 900px) 100vw, 40vw"
                    />
                  </span>
                </span>
              ))}
            </div>
            <figcaption className="mono">Crew on a tear-off, East Hartford</figcaption>
          </figure>
          <dl className="why-stats">
            {stats.map((s) => {
              const m = /^(\d+)(.*)$/.exec(s.value);
              return (
                <div key={s.label} className="why-stat">
                  <dd>
                    <b data-to={m ? m[1] : ""}>{m ? m[1] : s.value}</b>
                    {m?.[2] ? <small>{m[2].trim()}</small> : null}
                  </dd>
                  <dt className="mono">{s.label}</dt>
                </div>
              );
            })}
          </dl>
        </div>

        <ol className="wrap why-list">
          {habits.map((h, i) => (
            <li key={h.title} className="habit" data-done="false" data-active="false" data-side={i % 2 ? "r" : "l"}>
              <span className="habit-num mono">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="habit-title">{h.title}</h3>
              <p>{h.body}</p>
              <span className="check" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M5 12.5l4.5 4.5L19 7.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}

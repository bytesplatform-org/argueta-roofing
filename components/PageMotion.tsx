"use client";

import { useEffect } from "react";
import { gsap, raiseLines, reducedMotion, riseIn, ScrollTrigger } from "@/lib/motion";
import { whenRevealed } from "@/lib/transition";

/**
 * The motion for the inner pages, read off the markup so the pages
 * themselves stay server components:
 *
 *   .pg-hero         picture settles in, title stands up line by line
 *   [data-raise]     a headline stands up when it reaches the view
 *   [data-rise]      its children rise in, one after the other
 *   [data-lay]       its children are laid in like sheets, bottom edge first
 *   .pg-shell        each one holds back while the next is laid over it
 */
export default function PageMotion() {
  useEffect(() => {
    if (reducedMotion()) return;
    let ctx: gsap.Context | null = null;
    let cancelled = false;

    // split lines only once the type has loaded, or they break in the wrong
    // places; and not under the cover when arriving from another page
    Promise.all([document.fonts?.ready, whenRevealed()]).then(() => {
      if (cancelled) return;
      ctx = gsap.context(() => {
        const hero = document.querySelector<HTMLElement>(".pg-hero");
        if (hero) {
          const img = hero.querySelector(".pg-hero-media img");
          if (img) {
            gsap.fromTo(img, { scale: 1.14 }, { scale: 1, duration: 2.2, ease: "expo.out" });
            gsap.to(hero.querySelector(".pg-hero-media"), {
              yPercent: 18,
              ease: "none",
              scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true },
            });
          }
          const title = hero.querySelector<HTMLElement>("[data-hero-title]");
          if (title) raiseLines(title, { scroll: false, delay: 0.15 });
          gsap.from(hero.querySelectorAll("[data-hero-in]"), {
            y: 24,
            opacity: 0,
            duration: 1,
            ease: "power3.out",
            stagger: 0.08,
            delay: 0.45,
          });
        }

        gsap.utils.toArray<HTMLElement>("[data-raise]").forEach((el) => raiseLines(el));
        gsap.utils.toArray<HTMLElement>("[data-rise]").forEach((el) => riseIn(el.children, el, 0.07));

        // laid in as they reach the view, a few at a time
        gsap.utils.toArray<HTMLElement>("[data-lay]").forEach((el) => {
          const items = Array.from(el.children) as HTMLElement[];
          gsap.set(items, { clipPath: "inset(100% 0% 0% 0%)", y: 40 });
          ScrollTrigger.batch(items, {
            start: "top 92%",
            once: true,
            onEnter: (batch) =>
              gsap.to(batch, { clipPath: "inset(0% 0% 0% 0%)", y: 0, duration: 1.2, ease: "expo.out", stagger: 0.07 }),
          });
        });

        // the takeover: the section on top slides down at half speed as the
        // next sheet is laid over it
        const shells = gsap.utils.toArray<HTMLElement>(".pg-shell");
        shells.forEach((shell, i) => {
          const next = shells[i + 1];
          if (!next || shell.nextElementSibling !== next) return;
          gsap.fromTo(
            shell,
            { y: 0 },
            {
              y: () => Math.min(window.innerHeight * 0.5, shell.offsetHeight * 0.5),
              ease: "none",
              immediateRender: false,
              // clamp: a short hero already shows the next sheet at scroll 0
              scrollTrigger: { trigger: next, start: "clamp(top bottom)", end: "top top", scrub: true, invalidateOnRefresh: true },
            },
          );
        });
      });
    });

    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, []);

  return null;
}

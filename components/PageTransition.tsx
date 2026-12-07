"use client";

import { useEffect, useRef } from "react";
import { whenTranslated } from "@/lib/lang";
import { gsap, lockScroll, reducedMotion } from "@/lib/motion";
import { arriving, coverHold, markRevealed, NOTE } from "@/lib/transition";

const STRIPS = 7;
/** the longest a page may keep the cover on while it gets ready */
const MAX_HOLD = 8000;

/** follow this click to another page with the transition? */
function destination(e: MouseEvent): URL | null {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return null;
  const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
  if (!a || a.hasAttribute("download") || (a.target && a.target !== "_self") || a.dataset.noTransition !== undefined) return null;
  const url = new URL(a.href, location.href);
  if (url.origin !== location.origin) return null;
  // a jump within this page is the smooth scroll's job
  if (url.pathname === location.pathname && url.search === location.search && url.hash) return null;
  return url;
}

/** the inner page is ready once its hero picture is in, or soon after */
function heroLoaded(): Promise<unknown> {
  const img = document.querySelector<HTMLImageElement>(".pg-hero-media img");
  const loaded = img && !img.complete ? new Promise((r) => img.addEventListener("load", r, { once: true })) : null;
  const pictured = Promise.race([Promise.all([loaded, document.fonts?.ready]), new Promise((r) => setTimeout(r, 1400))]);
  // in Spanish, not before the page is: English never shows under the courses
  return Promise.all([pictured, whenTranslated()]);
}

/**
 * Between pages, the menu's own courses: they slide in from alternate
 * sides over the page being left, and on the next page carry on across
 * and off the other side.
 */
export default function PageTransition() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current!;
    const strips = el.querySelectorAll<HTMLElement>(".pt-strips i");
    const mark = el.querySelector<HTMLElement>(".pt-mark")!;
    const html = document.documentElement;
    let leaving = false;

    // arriving covered: wait for the page, then take the courses off
    if (arriving()) {
      gsap.set(el, { visibility: "visible" });
      gsap.set(strips, { xPercent: 0 });
      lockScroll(true);
      // the mark only shows if the wait is long enough to notice
      const slow = gsap.to(mark, { opacity: 1, duration: 0.5, delay: 0.6 });
      // a frame's grace, so a page with its own wait can register it first
      requestAnimationFrame(() => {
        const hold = coverHold() ?? heroLoaded();
        Promise.race([hold, new Promise((r) => setTimeout(r, MAX_HOLD))]).then(() => {
          slow.kill();
          const done = () => {
            gsap.set(el, { visibility: "hidden" });
            html.classList.remove("pt-in");
          };
          lockScroll(false);
          if (reducedMotion()) {
            markRevealed();
            gsap.to(el, { opacity: 0, duration: 0.3, onComplete: () => (done(), gsap.set(el, { opacity: 1 })) });
            return;
          }
          const tl = gsap.timeline({ onComplete: done });
          tl.to(mark, { opacity: 0, duration: 0.25 }, 0);
          tl.to(strips, { xPercent: (i) => (i % 2 ? -101 : 101), duration: 0.8, ease: "expo.inOut", stagger: 0.045 }, 0.05);
          // the page's own intro starts while the last courses are still going
          tl.call(markRevealed, [], 0.45);
        });
      });
    }

    const go = (url: URL) => {
      leaving = true;
      const away = () => {
        try {
          sessionStorage.setItem(NOTE, String(Date.now()));
        } catch {}
        location.href = url.href;
      };
      gsap.killTweensOf([el, strips, mark]);
      gsap.set(el, { visibility: "visible", opacity: 1, pointerEvents: "auto" });
      gsap.set(mark, { opacity: 0 });
      if (reducedMotion()) {
        gsap.set(strips, { xPercent: 0 });
        gsap.fromTo(el, { opacity: 0 }, { opacity: 1, duration: 0.25, onComplete: away });
        return;
      }
      gsap.fromTo(
        strips,
        { xPercent: (i) => (i % 2 ? 101 : -101) },
        { xPercent: 0, duration: 0.8, ease: "expo.inOut", stagger: 0.045, onComplete: away },
      );
    };

    // capture, ahead of everything: the menu should stay as it is under the
    // courses, not close and show the page again on the way out
    const onClick = (e: MouseEvent) => {
      const url = destination(e);
      if (!url) return;
      e.preventDefault();
      e.stopPropagation();
      if (!leaving) go(url);
    };
    window.addEventListener("click", onClick, true);

    // back to this page out of the back/forward cache: it was left covered
    const onShow = (e: PageTransitionEvent) => {
      if (!e.persisted) return;
      leaving = false;
      gsap.killTweensOf([el, strips, mark]);
      gsap.set(el, { visibility: "hidden", pointerEvents: "none" });
      gsap.set(strips, { xPercent: (i) => (i % 2 ? 101 : -101) });
      html.classList.remove("pt-in");
    };
    window.addEventListener("pageshow", onShow);

    return () => {
      window.removeEventListener("click", onClick, true);
      window.removeEventListener("pageshow", onShow);
    };
  }, []);

  return (
    <div ref={root} className="pt" aria-hidden="true">
      <div className="pt-strips">
        {Array.from({ length: STRIPS }, (_, i) => (
          <i key={i} />
        ))}
      </div>
      <svg className="pt-mark" viewBox="0 0 120 62">
        <path d="M6 56L60 8L114 56" />
        <path d="M30 56L60 29L90 56" />
      </svg>
    </div>
  );
}

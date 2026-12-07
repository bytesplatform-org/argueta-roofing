"use client";

import { useEffect, useRef, useState } from "react";
import { business } from "@/lib/content";
import { gsap, jumpToHash, lockScroll, reducedMotion } from "@/lib/motion";
import { raiseCurtain, whenHeroReady } from "@/lib/preloader";
import { arriving, holdCover, whenRevealed } from "@/lib/transition";
import { isSpanish, whenTranslated } from "@/lib/lang";

const STRIPS = 6;
const MIN = 1.5; // seconds: never a flash, even from cache
const MAX = 8; // seconds: never stuck, even if the picture never comes

/**
 * Before the day starts. The roof peak is drawn in and the count runs to
 * 100 as the hero's picture and the type load; then the cover comes off
 * in courses, top edge last, and the hero's own intro plays underneath.
 */
export default function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const time = useRef<HTMLSpanElement>(null);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const el = root.current!;
    const outer = el.querySelector<SVGPathElement>(".pl-outer")!;
    const inner = el.querySelector<SVGPathElement>(".pl-inner")!;
    const seam = el.querySelector<HTMLElement>(".pl-seam")!;

    // the cover is kept out of Google Translate (it would swap the words
    // mid-count), so it speaks Spanish itself
    if (isSpanish()) {
      el.setAttribute("aria-label", "Cargando");
      el.querySelector("[data-pl-label]")!.textContent = "Cargando";
    }

    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    window.scrollTo(0, 0);

    // from another page of the site: the page transition's courses stand in
    // for the count, held until the stage is ready
    if (arriving()) {
      holdCover(Promise.all([whenHeroReady, document.fonts?.ready, whenTranslated()]));
      whenRevealed().then(() => {
        raiseCurtain();
        jumpToHash();
        setGone(true);
      });
      return;
    }

    lockScroll(true);

    let ready = false;
    Promise.race([
      // in Spanish the count also waits for the page to be translated, so
      // the cover never comes off over English
      Promise.all([whenHeroReady, document.fonts?.ready, whenTranslated()]),
      new Promise((r) => setTimeout(r, MAX * 1000)),
    ]).then(() => (ready = true));

    const t0 = performance.now();
    let shown = 0;
    let leaving = false;
    const clamp = (v: number) => Math.min(1, Math.max(0, v));

    const paint = (q: number) => {
      outer.style.strokeDashoffset = String(1 - clamp(q / 0.65));
      inner.style.strokeDashoffset = String(1 - clamp((q - 0.35) / 0.65));
      seam.style.transform = `scaleX(${q})`;
      time.current!.textContent = String(Math.round(q * 100));
    };

    const leave = () => {
      leaving = true;
      gsap.ticker.remove(tick);
      if (reducedMotion()) {
        raiseCurtain();
        lockScroll(false);
        jumpToHash();
        gsap.to(el, { opacity: 0, duration: 0.3, onComplete: () => setGone(true) });
        return;
      }
      const tl = gsap.timeline({
        onComplete: () => {
          lockScroll(false);
          jumpToHash();
          setGone(true);
        },
      });
      tl.to(el.querySelectorAll(".pl-fade"), { y: -24, opacity: 0, duration: 0.6, ease: "power3.in", stagger: 0.04 }, 0.15);
      tl.call(raiseCurtain, [], 0.75);
      tl.to(
        el.querySelectorAll(".pl-strips i"),
        { scaleY: 0, duration: 1, ease: "expo.inOut", stagger: { each: 0.07, from: "end" } },
        0.55,
      );
    };

    function tick() {
      const dt = gsap.ticker.deltaRatio() / 60;
      const t = (performance.now() - t0) / 1000;
      // creep while waiting, never past 90%, and never faster than MIN allows
      const creep = 0.9 * (1 - Math.exp(-t / 1.8));
      const target = Math.min(ready ? 1 : creep, t / MIN);
      shown += (target - shown) * Math.min(1, dt * 5);
      if (ready && target >= 1 && shown > 0.996) shown = 1;
      paint(shown);
      if (shown === 1 && !leaving) gsap.delayedCall(0.35, leave);
      if (shown === 1) leaving = true;
    }
    gsap.ticker.add(tick);

    return () => {
      gsap.ticker.remove(tick);
      lockScroll(false);
    };
  }, []);

  if (gone) return null;

  return (
    <div ref={root} className="preloader notranslate" translate="no" role="status" aria-label="Loading">
      <div className="pl-strips" aria-hidden="true">
        {Array.from({ length: STRIPS }, (_, i) => (
          <i key={i} />
        ))}
      </div>

      <div className="pl-frame" aria-hidden="true">
        <p className="mono pl-fade pl-tl">{business.name}</p>
        <p className="mono pl-fade pl-tr">{business.base}</p>

        <div className="pl-mark pl-fade">
          <svg viewBox="0 0 120 62">
            <path className="pl-outer" pathLength={1} d="M6 56L60 8L114 56" />
            <path className="pl-inner" pathLength={1} d="M30 56L60 29L90 56" />
          </svg>
          <span className="pl-seam-track">
            <span className="pl-seam" />
          </span>
        </div>

        <p className="mono pl-fade pl-bl" data-pl-label>
          Loading
        </p>
        <p className="pl-fade pl-br">
          <span ref={time}>0</span>
          <span className="pl-unit">%</span>
        </p>
      </div>
    </div>
  );
}

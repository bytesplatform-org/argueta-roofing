"use client";

import { useEffect } from "react";
import { gsap, startSmoothScroll } from "@/lib/motion";

/**
 * The page is one workday on the roof, 7 AM to 7 PM.
 *
 * Every section carries data-hour (when on the day it sits), data-tone
 * (light or dark type) and data-bg (the light at that hour). As the page
 * scrolls this keeps the background and the nav in step
 * with whatever section is under them.
 */
export default function Experience() {
  useEffect(() => {
    const stopScroll = startSmoothScroll();
    const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-hour]"));
    const nav = document.querySelector<HTMLElement>(".nav");
    let lastY = window.scrollY;
    let bg = "";

    // a pinned section's real extent is its pin-spacer
    const box = (s: HTMLElement) => {
      const p = s.parentElement;
      return (p?.classList.contains("pin-spacer") ? p : s).getBoundingClientRect();
    };
    const at = (y: number) => {
      for (let i = 0; i < sections.length; i++) {
        const r = box(sections[i]);
        if (r.top <= y && r.bottom > y) return i;
      }
      return y < 0 ? 0 : sections.length - 1;
    };

    const update = () => {
      const vh = window.innerHeight;
      const y = window.scrollY;
      if (!sections.length) return;

      const top = sections[at(48)];
      let mi = at(vh * 0.55);
      // a section that paints its own full-bleed picture (the hero) never
      // needs the page colour behind it, so hand over to the next section
      // as soon as that one shows its top edge
      const following = sections[mi + 1];
      if (sections[mi].dataset.cover === "true" && following && box(following).top < vh) mi += 1;
      const mid = sections[mi];
      if (nav) {
        nav.dataset.tone = top.dataset.tone ?? "dark";
        // the hero is a full-bleed picture; the bar only gets a backing once it has gone
        nav.dataset.scrolled = String(y > 40 && top.id !== "top");
        const down = y > lastY + 2;
        const up = y < lastY - 2;
        if (down && y > vh) nav.dataset.hidden = "true";
        else if (up || y < vh) nav.dataset.hidden = "false";
      }
      lastY = y;
      if (mid.dataset.bg && mid.dataset.bg !== bg) {
        bg = mid.dataset.bg;
        document.body.style.backgroundColor = bg;
        document.documentElement.style.backgroundColor = bg;
      }
    };
    gsap.ticker.add(update);
    update();
    return () => {
      gsap.ticker.remove(update);
      stopScroll();
    };
  }, []);

  return null;
}

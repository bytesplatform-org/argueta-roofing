"use client";

import { useEffect, useRef, useState } from "react";
import { business, services } from "@/lib/content";
import { gsap, reducedMotion } from "@/lib/motion";
import { ArrowRight } from "./icons";
import LanguageToggle from "./LanguageToggle";

const links = [
  ["Services", "#services"],
  ["Why Argueta", "#why"],
  ["How a job runs", "#process"],
  ["Recent work", "#work"],
  ["Where we work", "#areas"],
  ["Questions", "#faq"],
  ["Free estimate", "#estimate"],
] as const;

const STRIPS = 7;

/**
 * A bar with almost nothing in it, and a menu that is laid like a roof:
 * seven strips slide in from alternating sides, edge to edge, then the
 * links stand up on them. Closing pulls the strips back off.
 */
export default function Nav() {
  const [open, setOpen] = useState(false);
  const deck = useRef<HTMLDivElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    const root = deck.current!;
    const ctx = gsap.context(() => {
      const strips = root.querySelectorAll(".deck-strips i");
      const t = gsap.timeline({
        paused: true,
        defaults: { ease: "expo.inOut" },
        onReverseComplete: () => gsap.set(root, { visibility: "hidden" }),
      });
      t.set(root, { visibility: "visible" });
      t.fromTo(
        strips,
        { xPercent: (i) => (i % 2 ? 101 : -101) },
        { xPercent: 0, duration: 0.8, stagger: 0.045 },
      );
      t.fromTo(".deck-link span", { yPercent: 110 }, { yPercent: 0, duration: 0.9, ease: "expo.out", stagger: 0.04 }, 0.45);
      t.fromTo(".deck-side > *", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out", stagger: 0.05 }, 0.6);
      tl.current = t;
    }, root);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const t = tl.current;
    if (!t) return;
    if (reducedMotion()) {
      t.progress(open ? 1 : 0);
      if (!open) gsap.set(deck.current, { visibility: "hidden" });
      return;
    }
    if (open) t.timeScale(1).play();
    else if (t.progress() > 0) t.timeScale(1.6).reverse();
    document.documentElement.dataset.menu = String(open);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header className="nav" data-tone="dark" data-open={open}>
        <div className="nav-inner">
          <a href="#top" className="nav-logo" aria-label="Argueta Roofing, back to top" onClick={() => setOpen(false)}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="logo-ink" src="/images/logo.png" alt="" width={1039} height={240} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="logo-light" src="/images/logo-light.png" alt="" width={1039} height={240} />
          </a>
          <div className="nav-right">
            <span className="nav-lang">
              <LanguageToggle />
            </span>
            <a className="nav-phone mono" href={business.phoneHref}>
              {business.phone}
            </a>
            <a className="nav-cta" href="#estimate" onClick={() => setOpen(false)}>
              Free estimate
            </a>
            <button
              className="nav-menu"
              aria-expanded={open}
              aria-controls="deck"
              onClick={() => setOpen((o) => !o)}
            >
              <span className="nav-menu-label">
                <span>{open ? "Close" : "Menu"}</span>
              </span>
              <span className="nav-menu-icon" aria-hidden="true">
                <i />
                <i />
              </span>
            </button>
          </div>
        </div>
      </header>

      <div id="deck" ref={deck} className="deck" aria-hidden={!open} inert={!open}>
        <div className="deck-strips" aria-hidden="true">
          {Array.from({ length: STRIPS }, (_, i) => (
            <i key={i} />
          ))}
        </div>
        <div className="deck-body">
          <nav className="deck-nav" aria-label="Menu">
            {links.map(([label, href], i) => (
              <a key={href} className="deck-link" href={href} onClick={() => setOpen(false)}>
                <span>
                  <em className="mono">{String(i + 1).padStart(2, "0")}</em>
                  {label}
                </span>
              </a>
            ))}
          </nav>
          <aside className="deck-side">
            <div>
              <p className="mono deck-label">Call or text</p>
              <a className="deck-phone" href={business.phoneHref}>
                {business.phone}
              </a>
            </div>
            <div>
              <p className="mono deck-label">Email</p>
              <a href={`mailto:${business.email}`}>{business.email}</a>
            </div>
            <div>
              <p className="mono deck-label">Hours</p>
              <p>{business.hours}</p>
            </div>
            <div>
              <p className="mono deck-label">What we do</p>
              <ul>
                {services.map((s) => (
                  <li key={s.slug}>{s.title}</li>
                ))}
              </ul>
            </div>
            <a className="btn btn-primary" href="#estimate" onClick={() => setOpen(false)}>
              Get a free estimate <ArrowRight />
            </a>
          </aside>
        </div>
      </div>
    </>
  );
}

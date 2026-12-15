"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { business, home, places, services } from "@/lib/content";
import { gsap, reducedMotion } from "@/lib/motion";
import { ArrowRight } from "./icons";
import LanguageToggle from "./LanguageToggle";

const links = [
  ["Home", "/"],
  ["Services", "/services"],
  ["Locations", "/locations"],
  ["Gallery", "/gallery"],
  ["Blog", "/blog"],
  ["About", "/about"],
] as const;

// the cities, by region, for the Locations panel; East Hartford leads as home base
const regions = ["Greater Hartford", "Across Connecticut", "New England & New York"].map((region) => ({
  region,
  cities: [
    ...(region === "Greater Hartford" ? [{ name: home.name, state: home.state, slug: "east-hartford-ct" }] : []),
    ...places.filter((p) => p.region === region),
  ],
}));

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
  const path = usePathname();
  const isHome = path === "/";
  // the home page's anchors, reached from any page
  const to = (hash: string) => (isHome ? hash : `/${hash}`);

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
          <a
            href={isHome ? "#top" : "/"}
            className="nav-logo"
            aria-label={isHome ? "Argueta Roofing, back to top" : "Argueta Roofing, home"} onClick={() => setOpen(false)}>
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
            <a className="nav-cta" href={to("#estimate")} onClick={() => setOpen(false)}>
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
              <div
                key={href}
                className="deck-item"
                data-sub={href === "/services" ? "svc" : href === "/locations" ? "loc" : undefined}
              >
                <a
                  className="deck-link"
                  href={isHome && href.startsWith("/#") ? href.slice(1) : isHome && href === "/" ? "#top" : href}
                  aria-current={href === "/" ? (isHome ? "page" : undefined) : path.startsWith(href) ? "page" : undefined}
                  onClick={() => setOpen(false)}
                >
                  <span>
                    <em className="mono">{String(i + 1).padStart(2, "0")}</em>
                    {label}
                    {(href === "/services" || href === "/locations") && (
                      <svg className="deck-chev" viewBox="0 0 12 12" aria-hidden="true">
                        <path d="M4.5 2.5L8 6l-3.5 3.5" />
                      </svg>
                    )}
                  </span>
                </a>
                {/* hovering Services lays its three pages out beside it */}
                {href === "/services" && (
                  <ul className="deck-sub" aria-label="Services">
                    {services.map((s, j) => (
                      <li key={s.slug} style={{ "--i": j } as React.CSSProperties}>
                        <a href={`/services/${s.slug}`} onClick={() => setOpen(false)}>
                          <b>
                            {s.title} <i lang="es">/ {s.es}</i>
                          </b>
                          <small>{s.lead}</small>
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
                {/* hovering Locations lays out every city, by region */}
                {href === "/locations" && (
                  <div className="deck-sub" data-kind="loc" aria-label="Locations">
                    {regions.map((r, j) => (
                      <div key={r.region} className="deck-sub-col">
                        <p className="mono">{r.region}</p>
                        <ul>
                          {r.cities.map((c) => (
                            <li key={c.slug} style={{ "--i": j } as React.CSSProperties}>
                              <a href={`/locations/${c.slug}`} onClick={() => setOpen(false)}>
                                {c.name}
                                <i>, {c.state}</i>
                              </a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>
          <aside className="deck-side">
            {/* only where the header has no room for it */}
            <div className="deck-lang">
              <p className="mono deck-label">Language</p>
              <LanguageToggle />
            </div>
            <div>
              <p className="mono deck-label">Call or text</p>
              <a className="deck-phone" href={business.phoneHref}>
                {business.phone}
              </a>
            </div>
            <div>
              <p className="mono deck-label">Email</p>
              {/* Google Translate rewrites the address itself in Spanish */}
              <a className="notranslate" translate="no" href={`mailto:${business.email}`}>
                {business.email}
              </a>
            </div>
            <div>
              <p className="mono deck-label">Hours</p>
              <p>{business.hours}</p>
            </div>
            <div>
              <p className="mono deck-label">What we do</p>
              <ul>
                {services.map((s) => (
                  <li key={s.slug}>
                    <a href={`/services/${s.slug}`} onClick={() => setOpen(false)}>
                      {s.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <a className="btn btn-primary" href={to("#estimate")} onClick={() => setOpen(false)}>
              Get a free estimate <ArrowRight />
            </a>
          </aside>
        </div>
      </div>
    </>
  );
}

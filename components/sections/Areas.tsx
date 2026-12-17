"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { business, home, milesFromHome, places } from "@/lib/content";
import { gsap, raiseLines, reducedMotion, riseIn } from "@/lib/motion";

/**
 * Where we work: a real street map around the shop, with the 100 mile
 * radius dashed in, every city we serve pinned, and a card laid over the
 * bottom of the map with the list of towns.
 *
 * The map is plain raster tiles placed with Web Mercator maths, so there
 * is no map library: it fits itself to the box on resize and never pans.
 */

const TILE = 256;
const RADIUS_MI = 100;
// OpenStreetMap's standard tiles (attribution below). For heavy traffic,
// swap in a keyed provider with the same {z}/{x}/{y} scheme.
const TILES = (z: number, x: number, y: number) =>
  `https://tile.openstreetmap.org/${z}/${x}/${y}.png`;

/** world pixel at zoom 0 */
const world = (lat: number, lon: number) => {
  const s = Math.sin((lat * Math.PI) / 180);
  return {
    x: ((lon + 180) / 360) * TILE,
    y: (0.5 - Math.log((1 + s) / (1 - s)) / (4 * Math.PI)) * TILE,
  };
};

const regions = [
  "Greater Hartford",
  "Across Connecticut",
  "New England & New York",
];
const regionLabel: Record<string, string> = {
  "Greater Hartford": "Greater Hartford",
  "Across Connecticut": "Across Connecticut",
  "New England & New York": "Massachusetts, Rhode Island & New York",
};

function useMapView(box: React.RefObject<HTMLDivElement | null>) {
  const [size, setSize] = useState({ w: 0, h: 0 });
  useEffect(() => {
    const el = box.current!;
    const ro = new ResizeObserver(([e]) =>
      setSize({ w: e.contentRect.width, h: e.contentRect.height }),
    );
    ro.observe(el);
    return () => ro.disconnect();
  }, [box]);

  return useMemo(() => {
    const { w, h } = size;
    if (!w || !h) return null;
    // the part of the map above the card is roughly the top 62%; fit the
    // 100 mile circle (plus a little air) into it, or into the width on phones
    const visH = h * 0.66;
    const cosLat = Math.cos((home.lat * Math.PI) / 180);
    const diaDeg = (RADIUS_MI * 2.12) / (69.17 * cosLat); // in longitude degrees
    const fit = Math.min(visH, w * 0.92);
    const zf = Math.log2((fit * 360) / (diaDeg * TILE));
    const z = Math.max(3, Math.min(12, Math.ceil(zf)));
    const k = 2 ** zf; // css px per world px
    const c = world(home.lat, home.lon);
    const cx = w * 0.5;
    const cy = visH * 0.5 + 28;
    const project = (lat: number, lon: number) => {
      const p = world(lat, lon);
      return { x: cx + (p.x - c.x) * k, y: cy + (p.y - c.y) * k };
    };
    // tiles at integer zoom z, drawn scaled to the fractional zoom
    const n = 2 ** z;
    const ts = TILE * (k / n); // css size of one tile
    const ox = c.x * n - cx / (k / n); // tile-space px at the left edge of the box
    const oy = c.y * n - cy / (k / n);
    // how far the map can be dragged before it stops
    const lim = { x: Math.min(w * 0.18, 300), y: Math.min(h * 0.12, 100) };
    // tiles reach past the box by the drag limit, plus some for the scroll drift
    const padX = (lim.x + 16) / (k / n);
    const padY = (lim.y + h * 0.15) / (k / n);
    const x0 = Math.floor((ox - padX) / TILE);
    const y0 = Math.floor((oy - padY) / TILE);
    const x1 = Math.floor((ox + w / (k / n) + padX) / TILE);
    const y1 = Math.floor((oy + h / (k / n) + padY) / TILE);
    const tiles: { key: string; src: string; left: number; top: number }[] = [];
    for (let ty = y0; ty <= y1; ty++) {
      for (let tx = x0; tx <= x1; tx++) {
        if (ty < 0 || ty >= n) continue;
        const wx = ((tx % n) + n) % n;
        tiles.push({
          key: `${z}/${tx}/${ty}`,
          src: TILES(z, wx, ty),
          left: tx * ts - ox * (k / n),
          top: ty * ts - oy * (k / n),
        });
      }
    }
    const r = (RADIUS_MI / (69.17 * cosLat)) * (TILE / 360) * k;
    return {
      w,
      h,
      ts,
      tiles,
      project,
      home: project(home.lat, home.lon),
      r,
      lim,
    };
  }, [size]);
}

function Pin() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z" />
      <circle cx="12" cy="10" r="2.4" />
    </svg>
  );
}

function Arrow() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export default function Areas({ estimateHref = "#estimate" }: { estimateHref?: string } = {}) {
  const root = useRef<HTMLElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const pan = useRef<HTMLDivElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const [active, setActive] = useState<string | null>(null);
  const view = useMapView(box);
  const pts = useMemo(
    () => places.map((p) => ({ ...p, mi: Math.round(milesFromHome(p)) })),
    [],
  );
  const drawn = view !== null;

  useEffect(() => {
    const ctx = gsap.context(() => {
      raiseLines(title.current!);
      riseIn(".areas-copy > *:not(h2), .areas-list", root.current!, 0.07);
      if (reducedMotion()) return;
      // the card rises over the map
      gsap.from(".areas-card", {
        y: 80,
        duration: 1.2,
        ease: "expo.out",
        scrollTrigger: { trigger: ".areas-card", start: "top 92%", once: true },
      });
      // the map drifts a little slower than the page
      gsap.fromTo(
        ".areas-tiles",
        { yPercent: -6 },
        {
          yPercent: 6,
          ease: "none",
          scrollTrigger: {
            trigger: box.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );
      // leave: the questions are laid over the map
      const next = root.current!.nextElementSibling as HTMLElement | null;
      if (next) {
        gsap.fromTo(
          root.current,
          { y: 0 },
          {
            y: () => window.innerHeight * 0.5,
            ease: "none",
            immediateRender: false,
            scrollTrigger: { trigger: next, start: "top bottom", end: "top top", scrub: true, invalidateOnRefresh: true },
          },
        );
      }
    }, root);
    return () => ctx.revert();
  }, []);

  // drag to look around, within limits. The further out you pull, the
  // harder it gets: the shown offset is lim * tanh(pull / lim), so the map
  // slows down as it nears the edge and comes to a stop there.
  const lim = useRef({ x: 1, y: 1 });
  const viewLim = view?.lim;
  useEffect(() => {
    if (viewLim) lim.current = viewLim;
  }, [viewLim]);
  useEffect(() => {
    const el = box.current!;
    const layer = pan.current!;
    const pull = { x: 0, y: 0 };
    const vel = { x: 0, y: 0 };
    let down = false;
    let lx = 0;
    let ly = 0;
    let lt = 0;
    let raf = 0;
    const MAX = 2.4; // keep the pull close to the edge so reversing is immediate
    const clamp = (v: number, l: number) =>
      Math.max(-l * MAX, Math.min(l * MAX, v));
    const apply = () => {
      const L = lim.current;
      layer.style.transform = `translate3d(${L.x * Math.tanh(pull.x / L.x)}px, ${L.y * Math.tanh(pull.y / L.y)}px, 0)`;
    };
    const coast = (t0: number) => {
      let prev = t0;
      const step = (t: number) => {
        const dt = Math.min(0.05, (t - prev) / 1000);
        prev = t;
        const L = lim.current;
        pull.x = clamp(pull.x + vel.x * dt, L.x);
        pull.y = clamp(pull.y + vel.y * dt, L.y);
        const f = Math.pow(0.003, dt);
        vel.x *= f;
        vel.y *= f;
        apply();
        if (Math.hypot(vel.x, vel.y) > 4) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    };
    const onDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
      down = true;
      cancelAnimationFrame(raf);
      lx = e.clientX;
      ly = e.clientY;
      lt = e.timeStamp;
      vel.x = vel.y = 0;
      el.setPointerCapture(e.pointerId);
      el.dataset.dragging = "true";
    };
    const onMove = (e: PointerEvent) => {
      if (!down) return;
      const dx = e.clientX - lx;
      const dy = e.pointerType === "touch" ? 0 : e.clientY - ly; // touch keeps vertical for page scroll
      const dt = Math.max(1, e.timeStamp - lt) / 1000;
      lx = e.clientX;
      ly = e.clientY;
      lt = e.timeStamp;
      const L = lim.current;
      pull.x = clamp(pull.x + dx, L.x);
      pull.y = clamp(pull.y + dy, L.y);
      vel.x = vel.x * 0.6 + (dx / dt) * 0.4;
      vel.y = vel.y * 0.6 + (dy / dt) * 0.4;
      apply();
    };
    const onUp = (e: PointerEvent) => {
      if (!down) return;
      down = false;
      delete el.dataset.dragging;
      if (e.timeStamp - lt > 80) vel.x = vel.y = 0; // held still before letting go
      if (!reducedMotion()) coast(performance.now());
    };
    el.addEventListener("pointerdown", onDown);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerup", onUp);
    el.addEventListener("pointercancel", onUp);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointerdown", onDown);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerup", onUp);
      el.removeEventListener("pointercancel", onUp);
    };
  }, []);

  // pins drop in once the map has been laid out, nearest town first
  useEffect(() => {
    if (!drawn || reducedMotion()) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: { trigger: box.current, start: "top 70%", once: true },
      });
      tl.from(
        ".areas-ring",
        {
          scale: 0.2,
          opacity: 0,
          transformOrigin: "50% 50%",
          transformBox: "fill-box",
          duration: 1.6,
          ease: "expo.out",
        },
        0,
      );
      tl.from(
        ".areas-home",
        {
          scale: 0,
          transformOrigin: "50% 100%",
          transformBox: "fill-box",
          duration: 0.7,
          ease: "back.out(2.4)",
        },
        0.1,
      );
      gsap.utils.toArray<SVGGElement>(".areas-dot").forEach((g) => {
        tl.from(
          g,
          {
            scale: 0,
            opacity: 0,
            transformOrigin: "50% 50%",
            transformBox: "fill-box",
            duration: 0.5,
            ease: "back.out(3)",
          },
          0.3 + Number(g.dataset.mi) / 110,
        );
      });
    }, root);
    return () => ctx.revert();
  }, [drawn]);

  const on = pts.find((p) => p.slug === active);
  const onPt = on && view ? view.project(on.lat, on.lon) : null;

  return (
    <section
      id="areas"
      ref={root}
      className="areas-sheet tone-light"
      data-cover="true"
      data-hour="17.5"
      data-tone="light"
      data-bg="#ffffff"
    >
      <div
        ref={box}
        className="areas-map"
        role="img"
        aria-label="Map of the cities we serve within about 100 miles of East Hartford, Connecticut"
      >
        <div className="areas-tiles" aria-hidden="true">
          <div ref={pan} className="areas-pan">
            {view?.tiles.map((t) => (
              <div
                key={t.key}
                className="areas-tile"
                style={{
                  left: t.left,
                  top: t.top,
                  width: view.ts + 0.5,
                  height: view.ts + 0.5,
                  backgroundImage: `url(${t.src})`,
                }}
              />
            ))}
            {view && (
              <svg
                className="areas-overlay"
                width={view.w}
                height={view.h}
                viewBox={`0 0 ${view.w} ${view.h}`}
              >
                <circle
                  className="areas-ring"
                  cx={view.home.x}
                  cy={view.home.y}
                  r={view.r}
                />
                {onPt && (
                  <line
                    className="areas-route"
                    x1={view.home.x}
                    y1={view.home.y}
                    x2={onPt.x}
                    y2={onPt.y}
                  />
                )}
                {pts.map((p) => {
                  const q = view.project(p.lat, p.lon);
                  return (
                    <g
                      key={p.slug}
                      className="areas-dot"
                      data-on={active === p.slug}
                      data-mi={p.mi}
                      onPointerEnter={() => setActive(p.slug)}
                      onPointerLeave={() => setActive(null)}
                    >
                      <circle
                        cx={q.x}
                        cy={q.y}
                        r={14}
                        className="areas-dot-hit"
                      />
                      <circle cx={q.x} cy={q.y} r={active === p.slug ? 8 : 6} />
                    </g>
                  );
                })}
                <g className="areas-home">
                  <path
                    transform={`translate(${view.home.x - 15} ${view.home.y - 38})`}
                    d="M15 38s-12-10.4-12-20.4a12 12 0 0 1 24 0C27 27.6 15 38 15 38z"
                  />
                  <circle
                    cx={view.home.x}
                    cy={view.home.y - 20.4}
                    r={4.6}
                    fill="#fff"
                  />
                </g>
              </svg>
            )}
            {view && on && onPt && (
              <div className="areas-tip" style={{ left: onPt.x, top: onPt.y }}>
                <b>
                  {on.name}, {on.state}
                </b>
                <span className="mono">{on.mi} mi from the shop</span>
              </div>
            )}
          </div>
        </div>
        <div className="areas-fade" aria-hidden="true" />
        <p className="areas-credit">
          ©{" "}
          <a
            href="https://www.openstreetmap.org/copyright"
            target="_blank"
            rel="noreferrer"
          >
            OpenStreetMap
          </a>{" "}
          contributors
        </p>
      </div>

      <div className="wrap">
        <div className="areas-card">
          <div className="areas-copy">
            <p className="areas-chip">
              <Pin />
              Coverage
            </p>
            <h2 ref={title} className="h2 areas-title">
              Commercial Roofing Service Areas in <em>CT, MA, RI &amp; NY</em>
            </h2>
            <p className="lede">
              Based in East Hartford, Connecticut, with crews traveling up to
              four hours for commercial roofing, flat roof replacement,
              demolition, and asbestos work.
            </p>
            <ul className="areas-pills">
              <li data-tone="red">
                <Pin />
                {home.name}, {home.state}
              </li>
              <li data-tone="blue">
                <i />
                {places.length + 1} Service Areas
              </li>
            </ul>
            <div className="areas-ctas">
              <a className="btn btn-primary" href={estimateHref}>
                Get Free Estimate <Arrow />
              </a>
              <a className="btn areas-phone" href={business.phoneHref}>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M6.6 3.5h3l1.5 4-2 1.3a11 11 0 0 0 6.1 6.1l1.3-2 4 1.5v3a2 2 0 0 1-2.2 2A17 17 0 0 1 4.6 5.7a2 2 0 0 1 2-2.2z" />
                </svg>
                {business.phone}
              </a>
            </div>
          </div>

          <div className="areas-list">
            <div className="areas-list-head">
              <h3 className="mono">Neighborhoods &amp; cities</h3>
              <a href="/locations">
                View all <Arrow />
              </a>
            </div>
            <div className="areas-scroll" data-lenis-prevent>
              <a className="areas-homecard" href="/locations/east-hartford-ct">
                <span className="areas-homecard-icon">
                  <Pin />
                </span>
                <span>
                  <b>
                    {home.name}, {home.state}
                  </b>
                  <small>Home base · Fastest scheduling</small>
                </span>
              </a>
              {regions.map((region) => (
                <div key={region} className="areas-group">
                  <h4 className="mono">{regionLabel[region]}</h4>
                  <ul>
                    {pts
                      .filter((p) => p.region === region)
                      .map((p) => (
                        <li key={p.slug}>
                          <a
                            href={`/locations/${p.slug}`}
                            data-on={active === p.slug}
                            onPointerEnter={() => setActive(p.slug)}
                            onPointerLeave={() => setActive(null)}
                            onFocus={() => setActive(p.slug)}
                            onBlur={() => setActive(null)}
                          >
                            <i />
                            {p.name}, {p.state}
                          </a>
                        </li>
                      ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

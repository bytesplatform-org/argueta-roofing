"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { home, milesFromHome, places } from "@/lib/content";
import { gsap, raiseLines, reducedMotion, riseIn } from "@/lib/motion";

/** px per mile in the SVG; East Hartford sits at the origin */
const S = 3.2;
const W = 220 * S;
const H = 180 * S;
const OX = 100 * S;
const OY = 92 * S;
const COS = Math.cos((home.lat * Math.PI) / 180);
const project = (lat: number, lon: number) => ({
  x: OX + (lon - home.lon) * COS * 69.17 * S,
  y: OY - (lat - home.lat) * 69.0 * S,
});
const ALWAYS = new Set(["Boston", "Albany", "Providence", "New Haven", "Springfield", "Worcester", "Bridgeport", "Norwich", "Waterbury"]);
const regions = ["Greater Hartford", "Across Connecticut", "New England & New York"];

export default function Areas() {
  const root = useRef<HTMLElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const [active, setActive] = useState<string | null>(null);
  const pts = useMemo(
    () => places.map((p) => ({ ...p, ...project(p.lat, p.lon), mi: Math.round(milesFromHome(p)) })),
    [],
  );
  const on = pts.find((p) => p.slug === active);

  useEffect(() => {
    const ctx = gsap.context(() => {
      raiseLines(title.current!);
      riseIn(".areas .lede, .place-groups > div", root.current!, 0.08);
      if (reducedMotion()) return;
      const tl = gsap.timeline({ scrollTrigger: { trigger: ".map", start: "top 75%", once: true } });
      tl.from(".map .ring", { scale: 0, transformOrigin: `${OX}px ${OY}px`, duration: 1.6, ease: "expo.out", stagger: 0.12 }, 0);
      // every city lights up when the ripple reaches it
      gsap.utils.toArray<SVGGElement>(".map .city").forEach((g) => {
        tl.from(g, { opacity: 0, scale: 0, transformOrigin: "center", transformBox: "fill-box", duration: 0.5, ease: "back.out(3)" }, 0.25 + Number(g.dataset.mi) / 90);
      });
    }, root);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!on || reducedMotion()) return;
    const tween = gsap.fromTo(".map .route", { strokeDashoffset: 200 }, { strokeDashoffset: 0, duration: 0.8, ease: "power3.out" });
    return () => {
      tween.kill();
    };
  }, [on]);

  const rings = [25, 50, 75, 100];

  return (
    <section id="areas" ref={root} className="tone-dark" data-hour="17.5" data-tone="dark" data-bg="#0e1628">
      <div className="wrap areas">
        <p className="stamp">
          <b>17:30</b> Where we work
        </p>
        <div style={{ display: "grid", gap: 24, marginTop: 24, maxWidth: 900 }}>
          <h2 ref={title} className="h2">
            Based in East Hartford, on the road up to four hours out
          </h2>
          <p className="lede muted">
            All of Connecticut, Massachusetts, Rhode Island, and eastern New York for commercial roofing, demolition, and
            asbestos work. East Hartford and Greater Hartford get the fastest scheduling.
          </p>
        </div>

        <div className="areas-grid">
          <div className="map">
            <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Map of the cities we serve around East Hartford, Connecticut">
              {[41, 42, 43].map((lat) => {
                const y = project(lat, home.lon).y;
                return (
                  <g key={lat}>
                    <line className="grat" x1={0} x2={W} y1={y} y2={y} />
                    <text x={10} y={y - 6}>{lat}°N</text>
                  </g>
                );
              })}
              {[71, 72, 73, 74].map((lon) => {
                const x = project(home.lat, -lon).x;
                return (
                  <g key={lon}>
                    <line className="grat" y1={0} y2={H} x1={x} x2={x} />
                    <text x={x + 6} y={H - 10}>{lon}°W</text>
                  </g>
                );
              })}
              {rings.map((r) => (
                <g key={r}>
                  <circle className={`ring ${r === 100 ? "ring-outer" : ""}`} cx={OX} cy={OY} r={r * S} />
                  <text x={OX + 6} y={OY - r * S - 6}>{r} mi</text>
                </g>
              ))}
              {on && <line className="route" x1={OX} y1={OY} x2={on.x} y2={on.y} />}
              {pts.map((p) => (
                <g
                  key={p.slug}
                  className={`city ${active === p.slug ? "on" : ""} ${ALWAYS.has(p.name) ? "label" : ""}`}
                  data-mi={p.mi}
                  onPointerEnter={() => setActive(p.slug)}
                  onPointerLeave={() => setActive(null)}
                >
                  <circle cx={p.x} cy={p.y} r={active === p.slug ? 6 : 4} />
                  <text x={p.x + 10} y={p.y + 4}>
                    {p.name}
                    {active === p.slug ? ` · ${p.mi} mi` : ""}
                  </text>
                </g>
              ))}
              <circle className="homebase" cx={OX} cy={OY} r={7} />
              <circle cx={OX} cy={OY} r={14} fill="none" stroke="var(--red)" strokeOpacity={0.5} />
              <text x={OX + 18} y={OY + 22} style={{ fill: "var(--on-dark)", fontSize: 13 }}>
                East Hartford · home base
              </text>
            </svg>
          </div>

          <div className="place-groups">
            {regions.map((region) => (
              <div key={region}>
                <h3>{region}</h3>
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
                          <span>
                            {p.name}, {p.state}
                          </span>
                          <span className="mono">{p.mi} mi</span>
                        </a>
                      </li>
                    ))}
                </ul>
              </div>
            ))}
            <p className="mono" style={{ color: "var(--on-dark-3)" }}>
              Distances are straight-line miles from the shop
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { business } from "@/lib/content";
import { isSpanish } from "@/lib/lang";
import { getStage } from "@/lib/gl/stage";
import { createStormPass, type StormPass } from "@/lib/gl/passes/storm";
import { gsap, reducedMotion, ScrollTrigger } from "@/lib/motion";
import { markHeroReady, whenCurtainUp } from "@/lib/preloader";
import { ArrowRight, Phone } from "../icons";

const IMAGE = "/images/work/membrane-field-clouds.jpg";

/**
 * The headline is ours in both languages: Google Translate reads the three
 * lines as one sentence and runs it far past the edge, and the canvas copy
 * would not follow its swap anyway.
 */
const HEADLINE = {
  en: ["Commercial Roofing", "Contractor in", "East Hartford, CT"],
  es: ["Contratista de", "techos comerciales", "en East Hartford, CT"],
};

/** shrink the type if a line would run past the edge (long words, narrow screens) */
function fitHeadline(big: HTMLElement, lines: HTMLElement[]) {
  const fit = parseFloat(big.style.getPropertyValue("--fit")) || 1;
  const widest = Math.max(...lines.map((l) => l.offsetWidth));
  const room = big.clientWidth;
  if (!widest || !room) return;
  const next = Math.min(1, (fit * room) / widest);
  if (Math.abs(next - fit) > 0.005) big.style.setProperty("--fit", next.toFixed(3));
}

const STRETCH: Record<string, string> = {
  "100%": "normal",
  "112.5%": "semi-expanded",
  "125%": "expanded",
};

/**
 * Paints the headline lines into the pass's canvas at exactly the place the
 * DOM laid them out, so the type can sit behind the wet glass while the
 * real <h1> stays in the page for reading, selecting, and search.
 */
function paintHeadline(pass: StormPass, section: HTMLElement, lines: HTMLElement[]) {
  const canvas = pass.textCanvas;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const box = section.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.max(2, Math.round(box.width * dpr));
  canvas.height = Math.max(2, Math.round(box.height * dpr));
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, box.width, box.height);
  ctx.fillStyle = "#fff";
  for (const line of lines) {
    const r = line.getBoundingClientRect();
    const cs = getComputedStyle(line);
    ctx.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
    ctx.fontStretch = (STRETCH[cs.fontStretch] ?? "normal") as CanvasFontStretch;
    ctx.letterSpacing = cs.letterSpacing === "normal" ? "0px" : cs.letterSpacing;
    const text = line.textContent ?? "";
    const m = ctx.measureText(text);
    const lh = parseFloat(cs.lineHeight);
    const asc = m.fontBoundingBoxAscent;
    const desc = m.fontBoundingBoxDescent;
    const baseline = r.top - box.top + (lh - (asc + desc)) / 2 + asc;
    // trailing letter-spacing makes the canvas run a hair long; fit to the DOM box
    const sx = m.width > 0 ? r.width / m.width : 1;
    ctx.save();
    ctx.translate(r.left - box.left, baseline);
    ctx.scale(sx, 1);
    ctx.fillText(text, 0, 0);
    ctx.restore();
  }
  pass.textUpdated();
}

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const media = useRef<HTMLDivElement>(null);
  const big = useRef<HTMLHeadingElement>(null);
  const shell = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = root.current!;
    const reduced = reducedMotion();
    const stage = getStage();
    const pass = stage ? createStormPass(section, IMAGE) : null;
    const remove = pass ? stage!.add(pass) : null;
    const lines = Array.from(big.current!.querySelectorAll<HTMLElement>(".hero-line"));
    if (isSpanish()) {
      HEADLINE.es.forEach((t, i) => (lines[i].textContent = t));
      big.current!.lang = "es";
    }

    const repaint = () => {
      fitHeadline(big.current!, lines);
      if (pass) paintHeadline(pass, section, lines);
    };
    // the type's own metrics decide the fit, so measure again once it is in
    document.fonts?.ready.then(() => live && repaint());
    // the preloader waits for the picture; the intro waits for the preloader
    let live = true;
    const ro = new ResizeObserver(repaint);
    const pictured = (pass ? pass.ready : Promise.resolve()).then(() => {
      if (live) repaint();
      markHeroReady();
    });

    const ctx = gsap.context(() => {
      if (reduced) return;
      const intro = gsap.timeline({ paused: true });

      if (pass) {
        const s = pass.state;
        intro.call(() => pass.flash(), [], 0.25);
        intro.to(s, { zoom: 1.03, duration: 3.2, ease: "power3.out" }, 0);
        intro.to(s, { streaks: 1, duration: 1.2, ease: "none" }, 0.1);
        intro.to(s, { beads: 0.85, duration: 2.6, ease: "power1.out" }, 0.2);
        intro.to(s, { runners: 0.8, duration: 2.2, ease: "power1.in" }, 0.6);
        intro.to(s, { fog: 0.62, duration: 5, ease: "power1.inOut" }, 2.6);

        // a hand wipes the headline clear, line by line, like you would a
        // fogged window to see out
        const hand = { t: 0 };
        let path: { x: number; y: number; r: number }[] = [];
        intro.call(() => {
          const box = section.getBoundingClientRect();
          path = [];
          lines.forEach((l, i) => {
            const r = l.getBoundingClientRect();
            const y = r.top - box.top + r.height * 0.55;
            const ends = [r.left - box.left - r.height * 0.3, r.right - box.left + r.height * 0.3];
            const [a, b] = i % 2 ? [ends[1], ends[0]] : ends;
            path.push({ x: a, y, r: r.height * 0.62 }, { x: b, y: y + r.height * 0.12, r: r.height * 0.62 });
          });
        }, [], 0.85);
        intro.to(hand, {
          t: 1,
          duration: 1.9,
          ease: "power1.inOut",
          onUpdate: () => {
            if (path.length < 2) return;
            const f = hand.t * (path.length - 1);
            const i = Math.min(Math.floor(f), path.length - 2);
            const k = f - i;
            const a = path[i];
            const b = path[i + 1];
            pass.brush(a.x + (b.x - a.x) * k, a.y + (b.y - a.y) * k, a.r);
          },
          onComplete: () => pass.brush(null),
        }, 0.9);
      } else {
        intro.from(lines, { yPercent: 40, opacity: 0, duration: 1.2, ease: "expo.out", stagger: 0.1 }, 0.2);
      }

      intro.from(".hero-kicker, .hero-hint", { opacity: 0, y: 12, duration: 0.9, ease: "power3.out", stagger: 0.08 }, 1.4);
      intro.from(".hero-base > *", { opacity: 0, y: 24, duration: 1, ease: "power3.out", stagger: 0.08 }, 1.7);
      intro.from(".hero-base", { "--seam": 0, duration: 1.4, ease: "expo.inOut" }, 1.5);

      Promise.all([pictured, whenCurtainUp]).then(() => {
        if (live) intro.play();
      });

      // leave: the next section is laid over the hero. Nothing in the hero
      // changes; it holds back at half speed while the sheet below rides up
      // at full speed and covers it, storm and all.
      const next = shell.current!.nextElementSibling as HTMLElement | null;
      if (next) {
        const leave = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: next,
            start: "top bottom",
            end: "top top",
            scrub: true,
            invalidateOnRefresh: true,
          },
        });
        leave.fromTo(shell.current, { top: 0 }, { top: () => window.innerHeight * 0.5, duration: 1, immediateRender: false }, 0);
      }
    }, section);

    ro.observe(section);
    // the copy below can change height on its own (Spanish arriving) and
    // push the headline up, so the painted one has to follow
    ro.observe(section.querySelector(".hero-base")!);
    ScrollTrigger.refresh();
    return () => {
      live = false;
      ro.disconnect();
      ctx.revert();
      remove?.();
    };
  }, []);

  return (
    <div ref={shell} className="hero-shell">
    <section id="top" ref={root} className="hero tone-dark" data-cover="true" data-hour="7" data-tone="dark" data-bg="#0b1220">
      <div ref={media} className="hero-media">
        <Image
          className="gl-fallback"
          src={IMAGE}
          alt="A crew finishing a large white single-ply roof under summer clouds"
          fill
          preload
          sizes="100vw"
        />
      </div>
      <div className="hero-inner">
        <div className="hero-top">
          <p className="hero-hint mono" aria-hidden="true">
            <span className="hint-fine">Move across the glass to wipe it</span>
            <span className="hint-coarse">Drag across the glass to wipe it</span>
          </p>
        </div>
        <div className="hero-title">
          <p className="hero-kicker mono">
            <b>07:00</b> Commercial roofs built to hold for decades
          </p>
          {/* the spaces keep the lines apart for search and screen readers */}
          <h1 ref={big} className="hero-big notranslate" translate="no">
            <span className="hero-line">{HEADLINE.en[0]}</span>{" "}
            <span className="hero-line hero-line-2">{HEADLINE.en[1]}</span>{" "}
            <span className="hero-line">{HEADLINE.en[2]}</span>
          </h1>
        </div>
        <div className="hero-base">
          <p className="hero-lede">
            Argueta Roofing is a commercial roofing contractor based in East Hartford, CT. We replace, install, and repair
            flat and low-slope roofs (TPO, EPDM, and PVC), handle full tear-offs and demolition, and remove
            asbestos-containing materials, with a crew that picks up the phone six days a week across Connecticut and New
            England.
          </p>
          <ul className="hero-facts mono">
            <li>Free written estimates</li>
            <li>English y Español</li>
            <li>Licensed and insured</li>
          </ul>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#estimate">
              Get My Free Roofing Estimate <ArrowRight />
            </a>
            <a className="btn btn-ghost" href={business.phoneHref}>
              <Phone /> {business.phone}
            </a>
          </div>
        </div>
      </div>
    </section>
    </div>
  );
}

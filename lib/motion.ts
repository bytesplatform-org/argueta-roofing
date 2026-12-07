import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { reducedMotion } from "./gl/stage";
import { isSpanish } from "./lang";

gsap.registerPlugin(ScrollTrigger, SplitText);

export { gsap, ScrollTrigger, SplitText, reducedMotion };

type LenisLike = { resize(): void; raf(t: number): void; stop(): void; start(): void; destroy(): void; on(e: "scroll", cb: () => void): void; scrollTo(t: number | string | HTMLElement, o?: object): void };
let lenis: LenisLike | null = null;
let locked = false;

/** Holds the page still (the preloader is up) and lets it go again. */
export function lockScroll(on: boolean) {
  locked = on;
  document.documentElement.classList.toggle("is-locked", on);
  if (on) lenis?.stop();
  else lenis?.start();
}

/**
 * Lenis rides the GSAP ticker at the front of the queue, so the stage
 * (also on the ticker) always measures rects after the scroll has moved.
 */
export function startSmoothScroll(): () => void {
  // ScrollTrigger remembers where the page was on refresh; it should not
  ScrollTrigger.clearScrollMemory("manual");
  window.scrollTo(0, 0);
  if (reducedMotion()) return () => {};
  let cancelled = false;
  const tick = (time: number) => lenis?.raf(time * 1000);
  import("lenis").then(({ default: Lenis }) => {
    if (cancelled) return;
    lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 0.9 }) as unknown as LenisLike;
    lenis.on("scroll", ScrollTrigger.update);
    lenis.scrollTo(0, { immediate: true, force: true });
    if (locked) lenis.stop();
    gsap.ticker.add(tick, false, true);
    gsap.ticker.lagSmoothing(0);
  });
  const onAnchor = (e: MouseEvent) => {
    const a = (e.target as HTMLElement).closest?.("a[href^='#']") as HTMLAnchorElement | null;
    if (!a || e.metaKey || e.ctrlKey) return;
    const id = a.getAttribute("href")!;
    const target = id === "#top" ? 0 : document.querySelector<HTMLElement>(id);
    if (target === null) return;
    e.preventDefault();
    if (lenis) lenis.scrollTo(target, { duration: 1.6 });
    else if (target === 0) window.scrollTo({ top: 0, behavior: "smooth" });
    else target.scrollIntoView({ behavior: "smooth" });
  };
  document.addEventListener("click", onAnchor);

  // ScrollTrigger (and Lenis) measure on load and on window resize only. When the page
  // changes height under it (Google Translate swapping Spanish in as the
  // copy scrolls into view, late images), the pins start and end in the
  // wrong places: a section snaps to the top, or runs the wrong way first.
  // So measure again whenever the document settles at a new height.
  let height = document.body.scrollHeight;
  let settle = 0;
  const ro = new ResizeObserver(() => {
    const h = document.body.scrollHeight;
    if (Math.abs(h - height) < 2) return;
    height = h;
    clearTimeout(settle);
    // the smooth scroll keeps its own limit too: left stale, the wheel stops
    // short of the new bottom and pulls back there after a scrollbar drag
    lenis?.resize();
    settle = window.setTimeout(() => {
      ScrollTrigger.refresh();
      lenis?.resize();
      height = document.body.scrollHeight;
    }, 200);
  });
  ro.observe(document.body);

  return () => {
    cancelled = true;
    ro.disconnect();
    clearTimeout(settle);
    document.removeEventListener("click", onAnchor);
    gsap.ticker.remove(tick);
    lenis?.destroy();
    lenis = null;
  };
}

/**
 * Arriving from another page at /#estimate: the reload-at-top rule has
 * already put the page at 0, so once the page is free to move, glide to
 * the anchor the link asked for.
 */
export function jumpToHash() {
  const id = decodeURIComponent(location.hash.slice(1));
  if (!id || id === "top") return;
  const el = document.getElementById(id);
  if (!el) return;
  if (lenis) lenis.scrollTo(el, { duration: 1.6 });
  else el.scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth" });
}

/**
 * Headline lines stand up from flat, hinged on their baseline, like a sheet
 * being raised on the deck. Returns the tween for timelines that want it.
 */
export function raiseLines(el: HTMLElement, opts: { scroll?: boolean; delay?: number } = {}) {
  if (reducedMotion()) return null;
  const from = {
    rotationX: -88,
    yPercent: 30,
    opacity: 0,
    transformOrigin: "50% 100%",
    duration: 1.25,
    ease: "expo.out",
    delay: opts.delay ?? 0,
    scrollTrigger: opts.scroll === false ? undefined : { trigger: el, start: "top 85%", once: true },
  };
  // In Spanish the heading stands up whole. Google Translate reaches each
  // part of the page only as it is scrolled near, so lines split from the
  // English would be translated one by one (garbled, and broken at the
  // wrong widths), and splitting after it arrives cannot be timed.
  if (isSpanish()) {
    gsap.set(el, { transformPerspective: 900 });
    return gsap.from(el, { ...from, rotationX: -50 });
  }
  const split = SplitText.create(el, { type: "lines", linesClass: "raise-line" });
  gsap.set(el, { perspective: 900 });
  return gsap.from(split.lines, { ...from, stagger: 0.09 });
}
export function riseIn(targets: gsap.TweenTarget, trigger: Element, stagger = 0.06) {
  if (reducedMotion()) return;
  gsap.from(targets, {
    y: 24,
    opacity: 0,
    duration: 0.9,
    ease: "power3.out",
    stagger,
    scrollTrigger: { trigger, start: "top 85%", once: true },
  });
}

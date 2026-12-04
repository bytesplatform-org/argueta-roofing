import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { reducedMotion } from "./gl/stage";

gsap.registerPlugin(ScrollTrigger, SplitText);

export { gsap, ScrollTrigger, SplitText, reducedMotion };

type LenisLike = { raf(t: number): void; stop(): void; start(): void; destroy(): void; on(e: "scroll", cb: () => void): void; scrollTo(t: number | string | HTMLElement, o?: object): void };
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
  return () => {
    cancelled = true;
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
  const split = SplitText.create(el, { type: "lines", linesClass: "raise-line" });
  gsap.set(el, { perspective: 900 });
  return gsap.from(split.lines, {
    rotationX: -88,
    yPercent: 30,
    opacity: 0,
    transformOrigin: "50% 100%",
    duration: 1.25,
    ease: "expo.out",
    stagger: 0.09,
    delay: opts.delay ?? 0,
    scrollTrigger: opts.scroll === false ? undefined : { trigger: el, start: "top 85%", once: true },
  });
}

/** Fade-and-rise for supporting copy as it enters. */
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

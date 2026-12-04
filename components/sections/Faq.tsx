"use client";

import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import { business, faqs } from "@/lib/content";
import { gsap, raiseLines, reducedMotion, riseIn } from "@/lib/motion";

const WIDE = "(min-width: 961px)";
const subscribe = (cb: () => void) => {
  const mq = window.matchMedia(WIDE);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};
const useWide = () =>
  useSyncExternalStore(
    subscribe,
    () => window.matchMedia(WIDE).matches,
    () => false,
  );

const pad = (n: number) => String(n).padStart(2, "0");
const isSpanish = (q: string) => (q.startsWith("¿") ? "es" : undefined);

function Arrow({ dir }: { dir: "up" | "down" }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" style={dir === "up" ? { transform: "rotate(180deg)" } : undefined}>
      <path d="M12 5v14M6 13l6 6 6-6" />
    </svg>
  );
}

/**
 * Questions, on a dark sheet laid over the service-area map.
 *
 * Wide screens: an index of questions on the left and one answer at a time
 * on the right, set large like a page of a book. A red marker slides down
 * the index to the question you are on. Narrow screens: a plain accordion.
 */
export default function Faq({
  items = faqs,
  id = "faq",
  hour = "18",
  title = (
    <>
      Common
      <br />
      questions
    </>
  ),
  lede = "What building owners and property managers ask before the first roof walk.",
}: {
  items?: [string, string][];
  id?: string;
  hour?: string;
  title?: React.ReactNode;
  lede?: string;
} = {}) {
  const faqs = items;
  const root = useRef<HTMLElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const marker = useRef<HTMLSpanElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const wide = useWide();
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState<number | null>(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      raiseLines(heading.current!);
      riseIn(".faq-top .lede, .faq-q, .faq-panel", root.current!, 0.05);
    }, root);
    return () => ctx.revert();
  }, [wide]);

  // the marker follows the active question
  useLayoutEffect(() => {
    if (!wide) return;
    const tab = tabs.current[active];
    if (!tab || !marker.current) return;
    const to = { y: tab.offsetTop, height: tab.offsetHeight };
    if (reducedMotion()) gsap.set(marker.current, to);
    else gsap.to(marker.current, { ...to, duration: 0.6, ease: "expo.out" });
  }, [active, wide]);

  // the answer is set in fresh each time
  useLayoutEffect(() => {
    if (!wide || !panel.current || reducedMotion()) return;
    const t = gsap.fromTo(
      panel.current.querySelectorAll(".faq-anim"),
      { y: 18, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7, ease: "expo.out", stagger: 0.06 },
    );
    return () => {
      t.kill();
    };
  }, [active, wide]);

  const go = (i: number, focus = false) => {
    const n = (i + faqs.length) % faqs.length;
    setActive(n);
    if (focus) tabs.current[n]?.focus();
  };
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") go(active + 1, true);
    else if (e.key === "ArrowUp") go(active - 1, true);
    else if (e.key === "Home") go(0, true);
    else if (e.key === "End") go(faqs.length - 1, true);
    else return;
    e.preventDefault();
  };

  const [q, a] = faqs[active];

  return (
    <section id={id} ref={root} className="faq-sheet tone-dark" data-hour={hour} data-tone="dark" data-bg="#0b1322">
      <div className="wrap faq">
        <header className="faq-top">
          <div>
            <p className="stamp">
              <b>{hour}:00</b> Questions
            </p>
            <h2 ref={heading} className="h2">
              {title}
            </h2>
          </div>
          <p className="lede">
            {lede} Don&apos;t see yours? Call{" "}
            <a href={business.phoneHref}>{business.phone}</a>.
          </p>
        </header>

        {wide ? (
          <div className="faq-body">
            <div className="faq-index" role="tablist" aria-orientation="vertical" aria-label="Questions" onKeyDown={onKey}>
              <span ref={marker} className="faq-marker" aria-hidden="true" />
              {faqs.map(([question], i) => (
                <button
                  key={question}
                  ref={(el) => {
                    tabs.current[i] = el;
                  }}
                  id={`faq-tab-${i}`}
                  className="faq-q"
                  role="tab"
                  aria-selected={active === i}
                  aria-controls="faq-panel"
                  tabIndex={active === i ? 0 : -1}
                  onClick={() => go(i)}
                >
                  <span className="mono">{pad(i + 1)}</span>
                  <span lang={isSpanish(question)}>{question}</span>
                </button>
              ))}
            </div>

            <div ref={panel} className="faq-panel" id="faq-panel" role="tabpanel" aria-labelledby={`faq-tab-${active}`}>
              <p className="faq-count mono faq-anim">
                <b>{pad(active + 1)}</b> / {pad(faqs.length)}
              </p>
              <h3 className="faq-anim" lang={isSpanish(q)}>
                {q}
              </h3>
              <p className="faq-answer faq-anim">{a}</p>
              <div className="faq-foot">
                <p className="mono">{business.hours}</p>
                <div className="faq-step">
                  <button type="button" onClick={() => go(active - 1)} aria-label="Previous question">
                    <Arrow dir="up" />
                  </button>
                  <button type="button" onClick={() => go(active + 1)} aria-label="Next question">
                    <Arrow dir="down" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="faq-accordion">
            {faqs.map(([question, answer], i) => (
              <div key={question} className="faq-q faq-item" data-open={open === i}>
                <button aria-expanded={open === i} aria-controls={`faq-a-${i}`} onClick={() => setOpen(open === i ? null : i)}>
                  <span className="mono">{pad(i + 1)}</span>
                  <span lang={isSpanish(question)}>{question}</span>
                  <i aria-hidden="true" />
                </button>
                <div className="faq-a" id={`faq-a-${i}`} role="region">
                  <div>
                    <p>{answer}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

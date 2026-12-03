"use client";

import { useEffect, useRef, useState } from "react";
import { business, faqs } from "@/lib/content";
import { gsap, raiseLines, riseIn } from "@/lib/motion";
import { Plus } from "../icons";

export default function Faq() {
  const root = useRef<HTMLElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const [open, setOpen] = useState<number | null>(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      raiseLines(title.current!);
      riseIn(".qa", root.current!, 0.05);
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="faq" ref={root} className="tone-dark" data-hour="18" data-tone="dark" data-bg="#0b1322">
      <div className="wrap faq">
        <div className="faq-head">
          <p className="stamp">
            <b>18:00</b> Questions
          </p>
          <h2 ref={title} className="h2">
            Frequently asked questions
          </h2>
          <p className="lede muted">
            Something else on your mind? Call{" "}
            <a href={business.phoneHref} style={{ color: "var(--on-dark)", textDecoration: "underline", textUnderlineOffset: 4 }}>
              {business.phone}
            </a>
          </p>
        </div>
        <div>
          {faqs.map(([q, a], i) => (
            <div key={q} className="qa" data-open={open === i}>
              <button aria-expanded={open === i} aria-controls={`faq-${i}`} onClick={() => setOpen(open === i ? null : i)}>
                <span lang={q.startsWith("¿") ? "es" : undefined}>{q}</span>
                <Plus />
              </button>
              <div className="answer" id={`faq-${i}`} role="region">
                <div>
                  <p>{a}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

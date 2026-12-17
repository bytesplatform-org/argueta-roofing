"use client";

import { useEffect, useRef } from "react";
import EstimateForm from "@/components/EstimateForm";
import { business } from "@/lib/content";
import { gsap, raiseLines, riseIn } from "@/lib/motion";

/** The day ends where every page should: the estimate form. */
export default function Estimate() {
  const root = useRef<HTMLElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      raiseLines(title.current!);
      riseIn(".estimate-copy > *:not(h2), .form-card", root.current!, 0.07);
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="estimate" ref={root} className="tone-dark" data-hour="19" data-tone="dark" data-bg="#070d18">
      <div className="wrap estimate">
        <div className="estimate-copy">
          <p className="stamp">
            <b>19:00</b> Request Your Free Commercial Roofing Estimate
          </p>
          <h2 ref={title} className="h2">
            Get a Free Commercial Roof Inspection &amp; Estimate
          </h2>
          <p className="lede">
            Send the address and a few details. We&apos;ll schedule an on-site roof inspection and send a written,
            itemized estimate for the repair or replacement.
          </p>
          <a className="big-phone" href={business.phoneHref}>
            {business.phone}
          </a>
          <ul className="ticks">
            <li>Free on-site roof inspections and written estimates</li>
            <li>English &amp; Spanish</li>
            <li>No obligation</li>
            <li>{business.hours}</li>
          </ul>
        </div>
        <EstimateForm />
      </div>
    </section>
  );
}

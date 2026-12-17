"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { getStage } from "@/lib/gl/stage";
import { createFloodPass } from "@/lib/gl/passes/flood";
import { gsap, raiseLines, reducedMotion, riseIn, ScrollTrigger } from "@/lib/motion";

const IMAGE = "/images/work/dusk-red-building.jpg";

export default function OurPromise() {
  const root = useRef<HTMLElement>(null);
  const media = useRef<HTMLDivElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = getStage();
    const pass = stage ? createFloodPass(media.current!, IMAGE) : null;
    const remove = pass ? stage!.add(pass) : null;

    const ctx = gsap.context(() => {
      raiseLines(title.current!);
      riseIn(".promise-inner .lede, .promise-points li", root.current!, 0.07);
      if (reducedMotion()) return;
      // the section is held by CSS (sticky inside a tall track), not by a
      // JS pin, so it never jumps; scroll through the track drains the roof
      ScrollTrigger.create({
        trigger: track.current,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => pass?.setDrain(Math.min(1, Math.max(0, (self.progress - 0.1) / 0.8))),
      });

      // leave: the reviews are laid over the roof. Once the section stops
      // holding, it moves up at half speed while the next one rides over it
      const next = track.current!.nextElementSibling as HTMLElement | null;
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
    return () => {
      ctx.revert();
      remove?.();
    };
  }, []);

  return (
    <div ref={track} className="promise-track">
    <section ref={root} className="promise tone-dark" data-cover="true" data-hour="16.5" data-tone="dark" data-bg="#ecebe6">
      <div ref={media} className="promise-media">
        <Image className="gl-fallback" src={IMAGE} alt="Finished roof at dusk beside a red commercial building" fill sizes="100vw" />
      </div>
      <div className="wrap promise-inner">
        <p className="stamp">
          <b>16:30</b> Our promise
        </p>
        <h2 ref={title} className="h2">
          Not a drop gets through
        </h2>
        <p className="lede">
          We stand behind every roof we build. A commercial flat roof is only as good as its details: the flashings, the drains, the curbs, the edges. We take the time to get
          those right, we tell you plainly what we found, and if something we installed isn&apos;t right, we come back and fix
          it.
        </p>
      </div>
      <ul className="promise-points mono">
        <li>Free written estimates</li>
        <li>Safety-first job sites</li>
        <li>English and Spanish</li>
        <li>Final walkthrough</li>
      </ul>
    </section>
    </div>
  );
}

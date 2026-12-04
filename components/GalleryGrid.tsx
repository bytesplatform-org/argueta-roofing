"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { gsap, lockScroll, reducedMotion } from "@/lib/motion";
import type { GalleryPhoto } from "@/lib/pages";

const pad = (n: number) => String(n).padStart(2, "0");

function Chevron({ dir }: { dir: "l" | "r" }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d={dir === "l" ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} />
    </svg>
  );
}

/**
 * Every job-site photo on one sheet. Tall shots take two courses, wide
 * ones one, packed tight. Any photo opens full screen; arrows, keys and
 * a swipe move through the set.
 */
export default function GalleryGrid({ photos }: { photos: GalleryPhoto[] }) {
  const [index, setIndex] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const swipe = useRef<number | null>(null);
  const open = index !== null;

  const go = useCallback(
    (d: number) => setIndex((i) => (i === null ? i : (i + d + photos.length) % photos.length)),
    [photos.length],
  );

  useEffect(() => {
    const dlg = dialog.current!;
    if (open && !dlg.open) {
      dlg.showModal();
      lockScroll(true);
    }
  }, [open]);

  // each new photo settles in
  useEffect(() => {
    if (index === null || reducedMotion()) return;
    gsap.fromTo(frame.current, { opacity: 0, scale: 0.97 }, { opacity: 1, scale: 1, duration: 0.5, ease: "expo.out" });
  }, [index]);

  const close = () => dialog.current?.close();

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") go(1);
    if (e.key === "ArrowLeft") go(-1);
  };

  const photo = index === null ? null : photos[index];

  return (
    <>
      <ul className="gal" data-lay>
        {photos.map((p, i) => (
          <li key={p.src} className="gal-tile" data-tall={p.h > p.w || undefined}>
            <button
              type="button"
              aria-label={`Open ${p.alt}`}
              onClick={(e) => {
                opener.current = e.currentTarget;
                setIndex(i);
              }}
            >
              <Image src={p.src} alt={p.alt} fill sizes="(max-width: 600px) 50vw, (max-width: 1000px) 33vw, 25vw" />
              <span className="mono gal-n" aria-hidden="true">
                {pad(i + 1)}
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        className="lb"
        aria-label="Project photos"
        onKeyDown={onKey}
        onClose={() => {
          setIndex(null);
          lockScroll(false);
          opener.current?.focus({ preventScroll: true });
        }}
        onClick={(e) => e.target === e.currentTarget && close()}
      >
        {photo && (
          <>
            <header className="lb-bar">
              <p className="mono" aria-live="polite">
                <b>{pad(index! + 1)}</b> / {pad(photos.length)}
              </p>
              <button type="button" className="lb-btn" onClick={close} aria-label="Close" autoFocus>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </header>
            <div
              ref={frame}
              className="lb-frame"
              onPointerDown={(e) => (swipe.current = e.clientX)}
              onPointerUp={(e) => {
                if (swipe.current === null) return;
                const dx = e.clientX - swipe.current;
                swipe.current = null;
                if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
              }}
            >
              <Image key={photo.src} src={photo.src} alt={photo.alt} width={photo.w} height={photo.h} sizes="100vw" />
            </div>
            <button type="button" className="lb-btn lb-prev" onClick={() => go(-1)} aria-label="Previous photo">
              <Chevron dir="l" />
            </button>
            <button type="button" className="lb-btn lb-next" onClick={() => go(1)} aria-label="Next photo">
              <Chevron dir="r" />
            </button>
          </>
        )}
      </dialog>
    </>
  );
}

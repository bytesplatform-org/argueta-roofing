/**
 * THE STAGE: one fixed canvas, one WebGLRenderer, many passes.
 *
 * Same shape as the BytesPlatform engine: the stage owns the renderer and
 * the frame, each section owns a pass. A pass is anchored to a DOM element;
 * every frame the stage measures that element and hands the pass its rect
 * in CSS pixels. Vertex shaders write clip space themselves (see glsl.ts),
 * so a pass can deform past its own box: a roll lifting off the page, a
 * peel folding over its edge.
 *
 * Nothing is created when the reader prefers reduced motion or WebGL is
 * missing. Sections then keep their plain <img> fallbacks.
 */

import * as THREE from "three";
import gsap from "gsap";

export type Pointer = { x: number; y: number; vx: number; vy: number; has: boolean };

export type Frame = {
  rect: DOMRect;
  vw: number;
  vh: number;
  dt: number;
  time: number;
  pointer: Pointer;
  /** for passes that keep their own render targets; leave the target null */
  renderer: THREE.WebGLRenderer;
};

export type Pass = {
  el: HTMLElement;
  scene: THREE.Scene;
  /** draw order, low first */
  order?: number;
  /** extra px around the rect that still counts as on screen */
  margin?: number;
  update(frame: Frame): void;
  dispose(): void;
};

type Stage = {
  renderer: THREE.WebGLRenderer;
  add(pass: Pass): () => void;
};

let stage: Stage | null | undefined;

export function reducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function getStage(): Stage | null {
  if (stage !== undefined) return stage;
  if (typeof window === "undefined" || reducedMotion()) return (stage = null);

  const canvas = document.createElement("canvas");
  canvas.className = "gl-stage";
  canvas.setAttribute("aria-hidden", "true");
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "high-performance" });
  } catch {
    return (stage = null);
  }
  document.body.prepend(canvas);
  renderer.setClearColor(0, 0);
  renderer.autoClear = false;

  const camera = new THREE.Camera(); // vertex shaders write clip space
  const passes = new Set<Pass>();
  const pointer: Pointer = { x: -1e4, y: -1e4, vx: 0, vy: 0, has: false };
  let vw = 0;
  let vh = 0;
  let time = 0;
  let wasDrawing = false;

  const resize = () => {
    vw = window.innerWidth;
    vh = window.innerHeight;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, coarse ? 1.5 : 1.75));
    renderer.setSize(vw, vh, false);
  };
  resize();
  window.addEventListener("resize", resize);

  window.addEventListener(
    "pointermove",
    (e) => {
      if (e.pointerType === "touch") return;
      if (pointer.has) {
        pointer.vx = e.clientX - pointer.x;
        pointer.vy = e.clientY - pointer.y;
      }
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.has = true;
    },
    { passive: true },
  );
  document.documentElement.addEventListener("pointerleave", () => (pointer.has = false));

  const tick = (_t: number, deltaMs: number) => {
    const dt = Math.min(deltaMs / 1000, 0.05);
    time += dt;
    const live: [Pass, DOMRect][] = [];
    for (const pass of passes) {
      const rect = pass.el.getBoundingClientRect();
      const m = pass.margin ?? 0;
      if (rect.bottom + m > 0 && rect.top - m < vh && rect.width > 0) live.push([pass, rect]);
    }
    if (!live.length) {
      if (wasDrawing) renderer.clear();
      wasDrawing = false;
      pointer.vx *= 0.8;
      pointer.vy *= 0.8;
      return;
    }
    wasDrawing = true;
    renderer.clear();
    live.sort((a, b) => (a[0].order ?? 0) - (b[0].order ?? 0));
    for (const [pass, rect] of live) {
      pass.update({ rect, vw, vh, dt, time, pointer, renderer });
      renderer.render(pass.scene, camera);
    }
    pointer.vx *= 0.8;
    pointer.vy *= 0.8;
  };
  gsap.ticker.add(tick);

  stage = {
    renderer,
    add(pass) {
      passes.add(pass);
      return () => {
        passes.delete(pass);
        pass.dispose();
      };
    },
  };
  return stage;
}

/* ---------------------------------------------------------------- textures */

const cache = new Map<string, Promise<THREE.Texture>>();

export function loadTexture(url: string): Promise<THREE.Texture> {
  let p = cache.get(url);
  if (!p) {
    p = new THREE.TextureLoader().loadAsync(url).then((tex) => {
      // The shaders write sampled colour straight out and a ShaderMaterial adds
      // no output conversion, so an untagged texture passes sRGB through as is.
      tex.colorSpace = THREE.NoColorSpace;
      tex.minFilter = THREE.LinearMipmapLinearFilter;
      tex.magFilter = THREE.LinearFilter;
      tex.anisotropy = 4;
      return tex;
    });
    cache.set(url, p);
  }
  return p;
}

export function imageSize(tex: THREE.Texture): THREE.Vector2 {
  const img = tex.image as { width: number; height: number };
  return new THREE.Vector2(img.width || 1, img.height || 1);
}

/** Marks the anchor so CSS can hide its <img> fallback under the canvas. */
export function markReady(el: HTMLElement) {
  el.dataset.gl = "on";
}
export function markOff(el: HTMLElement) {
  delete el.dataset.gl;
}

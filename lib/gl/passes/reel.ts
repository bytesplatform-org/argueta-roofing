/**
 * RECENT WORK: an endless reel of job photos on a curved screen.
 *
 * The photos run end to end and loop forever. Scroll, drag, and a slow
 * idle drift all move the reel. It is laid on the inside of a wide
 * cylinder: toward the left and right edges the photos turn away (squash
 * across) and flare taller, so the strip reads as a wrap-around screen.
 * The faster it moves, the harder it bends and the more the colour
 * channels split at the edges.
 */

import * as THREE from "three";
import { COMMON, COVER, ROUNDED } from "../glsl";
import { imageSize, loadTexture, markReady, type Pass } from "../stage";

const vertex = /* glsl */ `
${COMMON}
uniform float uX;      // tile left edge, local px
uniform float uW;      // tile width
uniform float uBend;   // 0 flat .. ~0.5 hard
uniform float uArc;    // half arc of the screen, radians
varying vec2 vS;
varying float vN;
void main() {
  vec2 s = vec2(uv.x, 1.0 - uv.y);
  vS = s;
  float W = uRect.z;
  float H = uRect.w;
  float x = uX + s.x * uW;
  float n = (x - W * 0.5) / (W * 0.5);          // -1 .. 1 across the screen
  vN = n;
  // around the cylinder: equal arc steps get shorter toward the edges
  float a = clamp(n, -1.7, 1.7) * uArc;
  float px = W * 0.5 + W * 0.5 * sin(a) / sin(uArc);
  // and the edges come toward you, so they stand taller
  float flare = 1.0 + uBend * n * n;
  float py = H * 0.5 + (s.y - 0.5) * H * flare;
  gl_Position = toClip(uRect.xy + vec2(px, py), 0.0);
}
`;

const fragment = /* glsl */ `
${COMMON}
${COVER}
${ROUNDED}
uniform sampler2D uTex;
uniform vec2 uImg;
uniform float uW;
uniform float uHover;
uniform float uSplit;
varying vec2 vS;
varying float vN;
void main() {
  vec2 size = vec2(uW, uRect.w);
  float a = rounded(vS * size, size, 12.0);
  if (a <= 0.0) discard;
  float zoom = 1.0 - 0.05 * uHover;
  vec2 uv = cover((vS - 0.5) * zoom + 0.5, size, uImg);
  uv.y = 1.0 - uv.y;
  // colour split grows toward the edges and with speed
  float e = clamp(abs(vN), 0.0, 1.4);
  vec2 off = vec2(sign(vN) * uSplit * e * e, 0.0);
  vec3 c;
  c.r = texture2D(uTex, uv + off).r;
  c.g = texture2D(uTex, uv).g;
  c.b = texture2D(uTex, uv - off).b;
  // the screen falls off a touch as it turns away
  c *= 1.0 - 0.18 * smoothstep(0.55, 1.15, e);
  c *= 0.95 + 0.05 * uHover;
  gl_FragColor = vec4(c, a);
}
`;

export type ReelPass = Pass & {
  setScroll(q: number): void;
  onCenter?: (index: number) => void;
  ready: Promise<void>;
};

const mod = (a: number, n: number) => ((a % n) + n) % n;

export function createReelPass(el: HTMLElement, urls: string[]): ReelPass {
  const scene = new THREE.Scene();
  scene.visible = false;
  const geometry = new THREE.PlaneGeometry(1, 1, 48, 1);
  type Tile = { mesh: THREE.Mesh; u: Record<string, THREE.IUniform>; hover: number };
  const tiles: Tile[] = urls.map(() => {
    const u: Record<string, THREE.IUniform> = {
      uViewport: { value: new THREE.Vector2(1, 1) },
      uRect: { value: new THREE.Vector4() },
      uTex: { value: null },
      uImg: { value: new THREE.Vector2(4, 3) },
      uX: { value: 0 },
      uW: { value: 100 },
      uBend: { value: 0 },
      uArc: { value: 0.6 },
      uHover: { value: 0 },
      uSplit: { value: 0 },
    };
    const mesh = new THREE.Mesh(
      geometry,
      new THREE.ShaderMaterial({ uniforms: u, vertexShader: vertex, fragmentShader: fragment, transparent: true, depthTest: false, depthWrite: false }),
    );
    mesh.frustumCulled = false;
    scene.add(mesh);
    return { mesh, u, hover: 0 };
  });

  let scrollQ = 0;
  let drift = 0;
  let drag = 0;
  let dragVel = 0;
  let dragging = false;
  let lastX = 0;
  let prev = NaN;
  let speed = 0;
  let centered = -1;

  const onDown = (e: PointerEvent) => {
    dragging = true;
    lastX = e.clientX;
    dragVel = 0;
    el.setPointerCapture(e.pointerId);
    el.dataset.dragging = "true";
  };
  const onMove = (e: PointerEvent) => {
    if (!dragging) return;
    const dx = e.clientX - lastX;
    lastX = e.clientX;
    drag -= dx * 1.3;
    dragVel = -dx * 1.3;
  };
  const onUp = () => {
    dragging = false;
    delete el.dataset.dragging;
  };
  el.addEventListener("pointerdown", onDown);
  el.addEventListener("pointermove", onMove);
  el.addEventListener("pointerup", onUp);
  el.addEventListener("pointercancel", onUp);

  const ready = Promise.all(urls.map(loadTexture)).then((texs) => {
    texs.forEach((t, i) => {
      tiles[i].u.uTex.value = t;
      (tiles[i].u.uImg.value as THREE.Vector2).copy(imageSize(t));
    });
    scene.visible = true;
    markReady(el);
  });

  const api: ReelPass = {
    el,
    scene,
    order: 2,
    margin: 200,
    ready,
    setScroll(q) {
      scrollQ = q;
    },
    update({ rect, vw, vh, dt, pointer }) {
      const W = rect.width;
      const H = rect.height;
      const tileW = Math.round(H * 1.3);
      const gap = Math.max(14, Math.round(W * 0.014));
      const pitch = tileW + gap;
      const loop = urls.length * pitch;

      if (!dragging) {
        drag += dragVel;
        dragVel *= Math.pow(0.04, dt);
        drift += dt * 28; // never quite still
      }
      // a pass through the section moves the reel about two screens
      const offset = scrollQ * W * 2.2 + drag + drift;

      // speed in px/s, smoothed; it drives the bend and the colour split
      const v = Number.isNaN(prev) ? 0 : (offset - prev) / Math.max(dt, 1 / 240);
      prev = offset;
      speed += (Math.min(Math.abs(v), 6000) - speed) * Math.min(1, dt * 5);
      const k = Math.min(speed / 3000, 1);
      const bend = 0.08 + 0.2 * k;
      const arc = 0.55 + 0.35 * k;
      const split = 0.002 + 0.014 * k;

      let best = -1;
      let bestD = Infinity;
      tiles.forEach((t, i) => {
        // wrap each tile into the window [-pitch, loop - pitch)
        const x = mod(i * pitch - offset + pitch, loop) - pitch;
        const u = t.u;
        (u.uViewport.value as THREE.Vector2).set(vw, vh);
        (u.uRect.value as THREE.Vector4).set(rect.left, rect.top, W, H);
        u.uX.value = x;
        u.uW.value = tileW;
        u.uBend.value = bend;
        u.uArc.value = arc;
        u.uSplit.value = split;
        t.mesh.visible = x < W + pitch && x + tileW > -pitch;
        const over =
          pointer.has && !dragging &&
          pointer.y > rect.top && pointer.y < rect.bottom &&
          pointer.x - rect.left > x && pointer.x - rect.left < x + tileW;
        t.hover += ((over ? 1 : 0) - t.hover) * Math.min(1, dt * 8);
        u.uHover.value = t.hover;
        const d = Math.abs(x + tileW / 2 - W / 2);
        if (d < bestD) {
          bestD = d;
          best = i;
        }
      });
      if (best !== centered) {
        centered = best;
        api.onCenter?.(best);
      }
    },
    dispose() {
      el.removeEventListener("pointerdown", onDown);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerup", onUp);
      el.removeEventListener("pointercancel", onUp);
      geometry.dispose();
      tiles.forEach((t) => (t.mesh.material as THREE.Material).dispose());
    },
  };
  return api;
}

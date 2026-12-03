/**
 * RECENT WORK: job photos on a membrane run between two rolls.
 *
 * The photos sit end to end on one long strip. Inside the anchor the strip
 * lies flat; past the left and right roll lines it wraps around a vertical
 * cylinder, so photos come off the right roll and wind onto the left one.
 * Offset = scroll position through the section + the reader's drag, with a
 * little inertia on release. The roll faces turning away are culled, so a
 * roll reads as a solid drum, not a see-through spiral.
 */

import * as THREE from "three";
import { COMMON, COVER, ROUNDED } from "../glsl";
import { imageSize, loadTexture, markReady, type Pass } from "../stage";

const vertex = /* glsl */ `
${COMMON}
uniform float uX;        // tile's left edge on the strip, minus offset, px (local)
uniform float uW;        // tile width, px
uniform float uRollL;    // local x of the left roll line
uniform float uRollR;
uniform float uR;        // roll radius
varying vec2 vS;
varying float vTheta;
void main() {
  vec2 s = vec2(uv.x, 1.0 - uv.y);
  vS = s;
  float x = uX + s.x * uW;
  float y = s.y * uRect.w;
  float z = 0.0;
  float theta = 0.0;
  if (x < uRollL) {
    theta = (uRollL - x) / uR;
    x = uRollL - uR * sin(theta);
    z = -uR * (1.0 - cos(theta));
  } else if (x > uRollR) {
    theta = (x - uRollR) / uR;
    x = uRollR + uR * sin(theta);
    z = -uR * (1.0 - cos(theta));
  }
  vTheta = theta;
  gl_Position = toClip(uRect.xy + vec2(x, y), z * 2.0);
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
varying vec2 vS;
varying float vTheta;
void main() {
  if (vTheta > 9.0) discard; // deep inside the roll
  vec2 size = vec2(uW, uRect.w);
  float a = vTheta > 0.01 ? 1.0 : rounded(vS * size, size, 10.0);
  if (a <= 0.0) discard;
  float zoom = 1.0 - 0.05 * uHover;
  vec2 uv = cover((vS - 0.5) * zoom + 0.5, size, uImg);
  uv.y = 1.0 - uv.y;
  vec3 c = texture2D(uTex, uv).rgb;
  // drums: lit face toward the viewer, falling to dark at the sides
  float face = cos(min(vTheta, 3.14159));
  float spec = exp(-pow(vTheta - 0.55, 2.0) / 0.03) * 0.35;
  c = vTheta > 0.01 ? c * (0.35 + 0.65 * max(face, 0.0)) + spec : c;
  c *= 0.94 + 0.06 * uHover;
  gl_FragColor = vec4(c, a);
}
`;

export type RollsPass = Pass & {
  setScroll(q: number): void;
  onCenter?: (index: number) => void;
  ready: Promise<void>;
};

export function createRollsPass(el: HTMLElement, urls: string[]): RollsPass {
  const scene = new THREE.Scene();
  scene.visible = false;
  const geometry = new THREE.PlaneGeometry(1, 1, 64, 1);
  type Tile = { mesh: THREE.Mesh; u: Record<string, THREE.IUniform>; hover: number };
  const tiles: Tile[] = urls.map(() => {
    const u: Record<string, THREE.IUniform> = {
      uViewport: { value: new THREE.Vector2(1, 1) },
      uRect: { value: new THREE.Vector4() },
      uTex: { value: null },
      uImg: { value: new THREE.Vector2(4, 3) },
      uX: { value: 0 },
      uW: { value: 100 },
      uRollL: { value: 0 },
      uRollR: { value: 0 },
      uR: { value: 20 },
      uHover: { value: 0 },
    };
    const mesh = new THREE.Mesh(
      geometry,
      new THREE.ShaderMaterial({ uniforms: u, vertexShader: vertex, fragmentShader: fragment, transparent: true, depthTest: false, depthWrite: false }),
    );
    mesh.frustumCulled = false;
    scene.add(mesh);
    return { mesh, u, hover: 0 };
  });

  // ---- offset: scroll + drag with inertia
  let scrollQ = 0;
  let drag = 0;
  let dragVel = 0;
  let dragging = false;
  let lastX = 0;
  let span = 0; // strip length minus the flat run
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
    drag -= dx * 1.4;
    dragVel = -dx * 1.4;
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

  const api: RollsPass = {
    el,
    scene,
    order: 2,
    margin: 160,
    ready,
    setScroll(q) {
      scrollQ = q;
    },
    update({ rect, vw, vh, dt, pointer }) {
      const W = rect.width;
      const H = rect.height;
      const tileW = Math.round(H * 1.32);
      const gap = Math.max(12, Math.round(W * 0.012));
      const R = Math.max(14, H * 0.075);
      const rollL = Math.max(R * 1.6, W * 0.05);
      const rollR = W - rollL;
      const total = urls.length * (tileW + gap) - gap;
      span = total - (rollR - rollL);

      if (!dragging) {
        drag += dragVel;
        dragVel *= Math.pow(0.04, dt);
      }
      // keep the strip on its rolls: never run off either end
      const base = scrollQ * span;
      drag = Math.min(Math.max(drag, -base - (rollR - rollL) * 0.4), span - base + (rollR - rollL) * 0.4);
      const offset = base + drag - rollL;

      let best = -1;
      let bestD = Infinity;
      tiles.forEach((t, i) => {
        const x = i * (tileW + gap) - offset;
        const u = t.u;
        (u.uViewport.value as THREE.Vector2).set(vw, vh);
        (u.uRect.value as THREE.Vector4).set(rect.left, rect.top, W, H);
        u.uX.value = x;
        u.uW.value = tileW;
        u.uRollL.value = rollL;
        u.uRollR.value = rollR;
        u.uR.value = R;
        const over =
          pointer.has && !dragging &&
          pointer.y > rect.top && pointer.y < rect.bottom &&
          pointer.x - rect.left > Math.max(x, rollL) && pointer.x - rect.left < Math.min(x + tileW, rollR);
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

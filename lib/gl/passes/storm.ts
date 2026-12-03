/**
 * HERO: a storm, seen through a wet window.
 *
 * The roof photo sits behind a pane of glass. The glass fogs, rain beads on
 * it, and heavier drops run down it in stuttering lines, leaving clear
 * tracks in the fog. Each drop is a little lens: it flips and magnifies
 * whatever is behind it, the headline included, because the headline is
 * drawn behind the glass too (from a canvas the section paints).
 *
 *   pointer   wipes the glass. The wiped band stays clear, then fogs and
 *             beads over again in its own time.
 *   flash()   lightning, a double flicker that lights the sky.
 *   exit 0→1  scrubbed by scroll: the rain stops, the drops drain off the
 *             glass, the fog lifts and the storm grades into a clear
 *             morning. The headline stays put and is covered by the
 *             next section.
 *
 * The wipe lives in a small float render target that fades a little every
 * frame (ping-pong), so it is the only state; everything else is a
 * function of the uniforms.
 */

import * as THREE from "three";
import { COMMON, COVER, NOISE } from "../glsl";
import { imageSize, loadTexture, markReady, type Pass } from "../stage";

/* ------------------------------------------------------------------ wipe */

const trailVertex = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy * 2.0, 0.0, 1.0);
}
`;

const trailFragment = /* glsl */ `
uniform sampler2D uPrev;
uniform vec2 uRes;      // rect size, CSS px
uniform vec2 uA;        // brush segment, CSS px, y down
uniform vec2 uB;
uniform float uRadius;
uniform float uStrength;
uniform float uDecay;
varying vec2 vUv;
float seg(vec2 p, vec2 a, vec2 b) {
  vec2 pa = p - a, ba = b - a;
  float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-4), 0.0, 1.0);
  return length(pa - ba * h);
}
void main() {
  vec2 p = vec2(vUv.x, 1.0 - vUv.y) * uRes;
  float prev = texture2D(uPrev, vUv).r;
  float d = seg(p, uA, uB);
  float brush = (1.0 - smoothstep(uRadius * 0.35, uRadius, d)) * uStrength;
  gl_FragColor = vec4(max(prev - uDecay, brush), 0.0, 0.0, 1.0);
}
`;

/* ----------------------------------------------------------------- glass */

const vertex = /* glsl */ `
${COMMON}
varying vec2 vS;
void main() {
  vec2 s = vec2(uv.x, 1.0 - uv.y);
  vS = s;
  gl_Position = toClip(uRect.xy + s * uRect.zw, 0.0);
}
`;

const fragment = /* glsl */ `
${COMMON}
${COVER}
${NOISE}
uniform sampler2D uTex;
uniform vec2 uImg;
uniform sampler2D uText;
uniform float uHasText;
uniform sampler2D uTrail;
uniform float uTime;
uniform float uFall;      // integrated run time of the drops
uniform float uBeads;     // 0..1 how much of the glass is beaded
uniform float uRunners;   // 0..1 how many drops are running
uniform float uFog;       // 0..1
uniform float uStorm;     // 1 storm, 0 clear morning
uniform float uFlash;
uniform float uZoom;
uniform float uDissolve;  // 0 headline whole, 1 gone
uniform float uStreaks;   // rain falling behind the glass
varying vec2 vS;

// small beads stuck to the glass: xy lens normal, z coverage
vec3 beads(vec2 p, float amt) {
  vec3 acc = vec3(0.0);
  for (int k = 0; k < 2; k++) {
    float cs = k == 0 ? 30.0 : 13.0;
    vec2 g = p / cs + float(k) * 7.31;
    vec2 id = floor(g);
    vec2 f = fract(g) - 0.5;
    float h = hash(id + float(k) * 17.0);
    vec2 o = (vec2(hash(id + 3.1), hash(id + 7.7)) - 0.5) * 0.5;
    float r = mix(0.12, 0.34, h * h);
    // each bead lands at its own moment, sits, and is eventually absorbed
    float life = fract(uTime * 0.025 + hash(id + 9.2));
    float grow = smoothstep(0.0, 0.015, life) * (1.0 - smoothstep(0.93, 1.0, life));
    float on = smoothstep(h, h + 0.08, amt * (k == 0 ? 0.72 : 0.42));
    vec2 d = f - o;
    d.y *= d.y > 0.0 ? 0.9 : 1.15; // a touch heavier at the bottom
    float len = length(d) / r;
    float m = (1.0 - smoothstep(0.72, 1.0, len)) * grow * on;
    acc.xy += d / r * m;
    acc.z = max(acc.z, m);
  }
  return acc;
}

// drops running down the glass: xy lens normal, z coverage, w clear track
vec4 runners(vec2 p, float amt, float H) {
  vec4 acc = vec4(0.0);
  for (int k = 0; k < 2; k++) {
    float fk = float(k);
    float cw = k == 0 ? 120.0 : 76.0;
    float xo = fk * 41.0;
    float col = floor((p.x + xo) / cw);
    float h = hash(vec2(col, 11.0 + fk * 5.0));
    float on = smoothstep(h, h + 0.12, amt * (k == 0 ? 0.9 : 0.6));
    float speed = mix(0.05, 0.12, hash(vec2(col, 3.0 + fk)));
    float ph = uFall * speed + h * 13.0;
    float cyc = fract(ph);
    float lap = floor(ph);
    float hl = hash(vec2(col + fk * 31.0, lap));
    float cx = (col + 0.5) * cw - xo + (hl - 0.5) * cw * 0.45;
    // stick and slip: it hangs, then lets go
    float s = cyc + 0.03 * sin(cyc * 31.4 + hl * 6.0);
    float y = mix(-0.2, 1.2, s) * H;
    float wob = sin(p.y * 0.019 + hl * 9.0) * 7.0 + sin(p.y * 0.051 + hl * 3.0) * 2.5;
    float x = p.x - cx - wob;
    float r = mix(8.0, 15.0, hl);
    vec2 d = vec2(x, p.y - y);
    d.y *= d.y < 0.0 ? 0.6 : 1.0; // the tail drags upward
    float len = length(d) / r;
    float m = (1.0 - smoothstep(0.7, 1.0, len)) * on;
    acc.xy += d / r * m;
    acc.z = max(acc.z, m);
    // the track it leaves: clear of fog, dotted with what it shed
    float above = y - p.y;
    float inTrack = step(0.0, above) * (1.0 - smoothstep(r * 0.15, r * 0.42, abs(x))) * on;
    float fade = exp(-above / (H * 0.4));
    acc.w = max(acc.w, inTrack * fade);
    float segL = 19.0;
    float cell = floor(p.y / segL);
    float th = hash(vec2(col * 3.1 + fk, cell + lap * 7.0));
    vec2 td = vec2(x - (th - 0.5) * 4.0, (fract(p.y / segL) - 0.5) * segL) / mix(2.2, 3.6, th);
    float tm = (1.0 - smoothstep(0.6, 1.0, length(td))) * inTrack * step(0.5, th) * step(r * 1.4, above) * fade;
    acc.xy += td * tm * 0.7;
    acc.z = max(acc.z, tm);
  }
  return acc;
}

vec3 soft(vec2 uv, vec2 px) {
  vec3 c = texture2D(uTex, uv + vec2(px.x, px.y), 3.5).rgb;
  c += texture2D(uTex, uv + vec2(-px.x, px.y), 3.5).rgb;
  c += texture2D(uTex, uv + vec2(px.x, -px.y), 3.5).rgb;
  c += texture2D(uTex, uv + vec2(-px.x, -px.y), 3.5).rgb;
  return c * 0.25;
}

void main() {
  vec2 size = uRect.zw;
  vec2 p = vS * size;
  float wipe = texture2D(uTrail, vec2(vS.x, 1.0 - vS.y)).r;

  vec3 b = beads(p, uBeads * (1.0 - smoothstep(0.2, 0.9, wipe)));
  vec4 rn = runners(p, uRunners, size.y);
  vec2 n = b.xy + rn.xy;
  float cov = max(b.z, rn.z);
  float clear = max(max(cov, rn.w * 0.65), wipe);
  float fog = uFog * (1.0 - clear);

  // what is behind the glass; drops flip and magnify it
  vec2 lens = -n * 22.0 / size;
  vec2 base = (vS - 0.5) / uZoom + 0.5;
  vec2 uv = cover(base + lens, size, uImg);
  uv.y = 1.0 - uv.y;
  vec3 sharp = texture2D(uTex, uv).rgb;
  vec3 blur = soft(uv, vec2(6.0) / size);
  vec3 c = mix(sharp, blur, fog);

  // storm grade: low, cold and flat; clear grade: the plain morning
  float lum = dot(c, vec3(0.299, 0.587, 0.114));
  vec3 stormy = mix(vec3(lum), c, 0.5) * vec3(0.7, 0.79, 0.93) * 0.6;
  vec3 morning = c * vec3(1.02, 1.0, 0.97);
  c = mix(morning, stormy, uStorm);
  c *= mix(1.0, 1.0 - 0.35 * smoothstep(0.35, 0.95, length(vS - 0.5) * 1.3), uStorm);

  // rain falling behind the glass
  float rx = p.x + p.y * 0.16;
  float colId = floor(rx / 3.0);
  float hc = hash(vec2(colId, 2.0));
  float yy = fract(p.y / size.y * 1.6 - uTime * (1.6 + hc * 1.4) + hc * 17.0);
  float streak = smoothstep(0.0, 0.01, yy) * (1.0 - smoothstep(0.01, 0.09, yy)) * step(0.9, hc);
  c += streak * 0.09 * uStreaks;

  // lightning: the sky first, the roof catching some of it
  c += uFlash * mix(0.35, 1.0, 1.0 - vS.y) * vec3(0.82, 0.88, 1.0) * (0.25 + lum * 0.9);

  // the headline, behind the glass, bent by the same drops
  if (uHasText > 0.5) {
    vec2 tuv = vec2(vS.x, 1.0 - vS.y) + vec2(lens.x, -lens.y) * 0.8;
    float ta = texture2D(uText, tuv, fog * 2.2).a;
    float grain = fbm(p * 0.018 + 3.0) * 0.9 + noise(p * 0.11) * 0.1;
    float cut = uDissolve * 1.25 - 0.1;
    ta *= smoothstep(cut - 0.06, cut + 0.06, grain);
    ta *= 1.0 - fog * 0.55;
    vec3 ink = mix(vec3(0.95, 0.96, 0.98), vec3(1.0), uFlash);
    c = mix(c, ink, ta);
  }

  // fog veil
  vec3 veil = mix(vec3(0.86, 0.88, 0.9), vec3(0.5, 0.56, 0.65), uStorm);
  c = mix(c, veil, fog * 0.5);

  // a little weight under the copy at the bottom, while it is still a storm
  c *= 1.0 - 0.35 * smoothstep(0.72, 1.0, vS.y) * uStorm;

  // drops: a dark rim and a cold highlight
  float rim = clamp(cov * (1.0 - cov) * 4.0, 0.0, 1.0);
  c *= 1.0 - rim * 0.16;
  float spec = smoothstep(0.35, 0.9, dot(n, vec2(-0.45, -0.85))) * cov;
  c += spec * vec3(0.75, 0.8, 0.88) * 0.45;
  c += cov * 0.04;

  gl_FragColor = vec4(c, 1.0);
}
`;

export type StormState = {
  beads: number;
  runners: number;
  fog: number;
  storm: number;
  zoom: number;
  streaks: number;
};

export type StormPass = Pass & {
  ready: Promise<void>;
  /** intro values; the section tweens these */
  state: StormState;
  setExit(e: number): void;
  flash(): void;
  /** a virtual hand on the glass, in px of the anchor rect; null lifts it */
  brush(x: number | null, y?: number, radius?: number): void;
  /** the canvas the headline is painted into; call after painting */
  textUpdated(): void;
  textCanvas: HTMLCanvasElement;
};

const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

export function createStormPass(el: HTMLElement, url: string): StormPass {
  const textCanvas = document.createElement("canvas");
  textCanvas.width = textCanvas.height = 2;
  const textTex = new THREE.CanvasTexture(textCanvas);
  textTex.colorSpace = THREE.NoColorSpace;
  textTex.minFilter = THREE.LinearMipmapLinearFilter;
  textTex.generateMipmaps = true;

  // wipe buffer at a quarter of the rect's size
  const rtOpts = { type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false };
  let rtA = new THREE.WebGLRenderTarget(4, 4, rtOpts);
  let rtB = new THREE.WebGLRenderTarget(4, 4, rtOpts);
  const tu = {
    uPrev: { value: rtA.texture as THREE.Texture },
    uRes: { value: new THREE.Vector2(1, 1) },
    uA: { value: new THREE.Vector2(-1e4, -1e4) },
    uB: { value: new THREE.Vector2(-1e4, -1e4) },
    uRadius: { value: 80 },
    uStrength: { value: 0 },
    uDecay: { value: 0 },
  };
  const trailScene = new THREE.Scene();
  const trailQuad = new THREE.Mesh(
    new THREE.PlaneGeometry(1, 1),
    new THREE.ShaderMaterial({ uniforms: tu, vertexShader: trailVertex, fragmentShader: trailFragment, depthTest: false, depthWrite: false }),
  );
  trailQuad.frustumCulled = false;
  trailScene.add(trailQuad);
  const trailCam = new THREE.Camera();

  const u = {
    uViewport: { value: new THREE.Vector2(1, 1) },
    uRect: { value: new THREE.Vector4() },
    uTex: { value: null as THREE.Texture | null },
    uImg: { value: new THREE.Vector2(4, 3) },
    uText: { value: textTex as THREE.Texture },
    uHasText: { value: 0 },
    uTrail: { value: rtA.texture as THREE.Texture },
    uTime: { value: 0 },
    uFall: { value: 0 },
    uBeads: { value: 0 },
    uRunners: { value: 0 },
    uFog: { value: 1 },
    uStorm: { value: 1 },
    uFlash: { value: 0 },
    uZoom: { value: 1.1 },
    uDissolve: { value: 0 },
    uStreaks: { value: 0 },
  };
  const mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(1, 1),
    new THREE.ShaderMaterial({ uniforms: u, vertexShader: vertex, fragmentShader: fragment, depthTest: false, depthWrite: false }),
  );
  mesh.frustumCulled = false;
  const scene = new THREE.Scene();
  scene.add(mesh);
  scene.visible = false;

  const state: StormState = { beads: 0, runners: 0, fog: 1, storm: 1, zoom: 1.12, streaks: 0 };
  let exit = 0;
  let fall = 0;
  let flashAt = -10;
  let nextFlash = 9;
  let rtW = 0;
  let rtH = 0;

  // pointer, including touch, in px of the rect
  const hand = { x: -1e4, y: -1e4, px: -1e4, py: -1e4, on: false };
  const virtual = { x: 0, y: 0, r: 120, on: false, px: 0, py: 0 };
  const onMove = (e: PointerEvent) => {
    const r = el.getBoundingClientRect();
    hand.x = e.clientX - r.left;
    hand.y = e.clientY - r.top;
    if (!hand.on) {
      hand.px = hand.x;
      hand.py = hand.y;
    }
    hand.on = true;
  };
  const onLeave = () => (hand.on = false);
  el.addEventListener("pointermove", onMove, { passive: true });
  el.addEventListener("pointerdown", onMove, { passive: true });
  el.addEventListener("pointerleave", onLeave);

  const ready = Promise.all([loadTexture(url), document.fonts?.ready]).then(([tex]) => {
    u.uTex.value = tex;
    u.uImg.value.copy(imageSize(tex));
    scene.visible = true;
    markReady(el);
  });

  const stamp = (renderer: THREE.WebGLRenderer, ax: number, ay: number, bx: number, by: number, radius: number, strength: number, decay: number) => {
    tu.uPrev.value = rtA.texture;
    tu.uA.value.set(ax, ay);
    tu.uB.value.set(bx, by);
    tu.uRadius.value = radius;
    tu.uStrength.value = strength;
    tu.uDecay.value = decay;
    renderer.setRenderTarget(rtB);
    renderer.render(trailScene, trailCam);
    renderer.setRenderTarget(null);
    [rtA, rtB] = [rtB, rtA];
  };

  return {
    el,
    scene,
    order: 0,
    ready,
    state,
    textCanvas,
    textUpdated() {
      textTex.needsUpdate = true;
      u.uHasText.value = 1;
    },
    setExit(e) {
      exit = e;
    },
    flash() {
      flashAt = u.uTime.value;
    },
    brush(x, y = 0, radius = 120) {
      if (x === null) {
        virtual.on = false;
        return;
      }
      if (!virtual.on) {
        virtual.px = x;
        virtual.py = y;
      }
      virtual.x = x;
      virtual.y = y;
      virtual.r = radius;
      virtual.on = true;
    },
    update({ rect, vw, vh, dt, time, renderer }) {
      u.uViewport.value.set(vw, vh);
      u.uRect.value.set(rect.left, rect.top, rect.width, rect.height);
      u.uTime.value = time;
      tu.uRes.value.set(rect.width, rect.height);

      const w = Math.max(4, Math.round(rect.width / 4));
      const h = Math.max(4, Math.round(rect.height / 4));
      if (w !== rtW || h !== rtH) {
        rtW = w;
        rtH = h;
        rtA.setSize(w, h);
        rtB.setSize(w, h);
      }

      // wipes: the hand, and the scripted one in the intro. The glass fogs
      // back over about 40 seconds.
      const decay = dt / 40;
      const handR = Math.max(70, rect.width * 0.055);
      if (hand.on) {
        stamp(renderer, hand.px, hand.py, hand.x, hand.y, handR, 1, decay);
        hand.px = hand.x;
        hand.py = hand.y;
      } else stamp(renderer, -1e4, -1e4, -1e4, -1e4, 1, 0, decay);
      if (virtual.on) {
        stamp(renderer, virtual.px, virtual.py, virtual.x, virtual.y, virtual.r, 1, 0);
        virtual.px = virtual.x;
        virtual.py = virtual.y;
      }
      u.uTrail.value = rtA.texture;

      // exit: rain stops first, the glass drains, then the sky clears
      const stop = 1 - smooth(0, 0.4, exit);
      const gravity = 1 + 9 * smooth(0.0, 0.5, exit);
      fall += dt * gravity;
      u.uFall.value = fall;
      u.uBeads.value = state.beads * (1 - smooth(0.05, 0.55, exit));
      u.uRunners.value = state.runners * (1 - smooth(0.3, 0.75, exit));
      u.uStreaks.value = state.streaks * stop;
      u.uFog.value = state.fog * (1 - smooth(0.1, 0.6, exit));
      // the sky clears, but the grade only lifts halfway: a bare white roof
      // in full sun is too bright to sit next to the rest of the page
      u.uStorm.value = state.storm * (1 - 0.5 * smooth(0.2, 0.9, exit));
      u.uZoom.value = state.zoom + 0.08 * smooth(0, 1, exit);
      // the headline stays whole; the sheet covering it is the exit
      u.uDissolve.value = 0;

      // lightning while it is still a storm
      if (state.storm * stop > 0.6 && time > nextFlash) {
        flashAt = time;
        nextFlash = time + 7 + Math.random() * 8;
      }
      const ft = time - flashAt;
      const flash = ft < 0 ? 0 : Math.exp(-ft * 16) + (ft > 0.16 ? 0.75 * Math.exp(-(ft - 0.16) * 11) : 0);
      u.uFlash.value = Math.min(1.2, flash) * u.uStorm.value;
    },
    dispose() {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerdown", onMove);
      el.removeEventListener("pointerleave", onLeave);
      mesh.geometry.dispose();
      (mesh.material as THREE.Material).dispose();
      trailQuad.geometry.dispose();
      (trailQuad.material as THREE.Material).dispose();
      rtA.dispose();
      rtB.dispose();
      textTex.dispose();
    },
  };
}

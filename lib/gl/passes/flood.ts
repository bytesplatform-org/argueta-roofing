/**
 * PROMISE: after the storm, the roof drains.
 *
 * A finished roof at dusk under a sheet of standing water. The water is a
 * mirror for the sky, laid in perspective on the roof plane: everything
 * below the roof line reflects the sky above it, broken up by rain rings,
 * a light wind chop and wherever the pointer stirs it. Scroll drains it:
 * the sheet breaks into puddles, the puddles shrink, and the membrane is
 * left dry. That is the promise: water goes where it is sent.
 */

import * as THREE from "three";
import { COMMON, COVER, NOISE } from "../glsl";
import { imageSize, loadTexture, markReady, type Pass } from "../stage";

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
uniform float uDrain;     // 0 flooded, 1 dry
uniform float uTime;
uniform float uHorizon;   // roof line, image space, y down
uniform vec2 uStirAt;     // image space
uniform float uStir;
varying vec2 vS;

vec3 img(vec2 iu) { return texture2D(uTex, vec2(iu.x, 1.0 - iu.y)).rgb; }

// the skylight curb in the foreground stands out of the water
float curb(vec2 q) {
  float box = (1.0 - smoothstep(0.112, 0.122, q.x)) * smoothstep(0.565, 0.575, q.y);
  float top = q.x < 0.24 ? mix(0.735, 0.665, q.x / 0.24) : mix(0.665, 0.785, (q.x - 0.24) / 0.35);
  float right = 0.59 + clamp((q.y - 0.785) / 0.15, 0.0, 1.0) * 0.09;
  float big = smoothstep(top - 0.004, top + 0.004, q.y) * (1.0 - smoothstep(right - 0.004, right + 0.004, q.x));
  return max(box, big);
}

// ring ripples from rain on the plane; returns a slope
vec2 rings(vec2 pl, float t) {
  vec2 acc = vec2(0.0);
  for (int k = 0; k < 2; k++) {
    float cs = k == 0 ? 0.9 : 0.55;
    vec2 g = pl / cs + float(k) * 3.7;
    vec2 id = floor(g);
    vec2 f = fract(g);
    vec2 c = vec2(hash(id), hash(id + 5.3)) * 0.6 + 0.2;
    float ph = fract(t * (0.55 + hash(id + 1.7) * 0.4) + hash(id + 9.1));
    vec2 d = f - c;
    float r = length(d);
    float front = ph * 0.45;
    float w = sin((r - front) * 70.0) * exp(-pow((r - front) * 14.0, 2.0)) * (1.0 - ph);
    acc += normalize(d + 1e-4) * w;
  }
  return acc;
}

void main() {
  vec2 size = uRect.zw;
  vec2 iu = cover(vS, size, uImg);
  vec3 c = img(iu);

  // dusk grade, low enough to set type on
  float lum = dot(c, vec3(0.299, 0.587, 0.114));
  c = mix(vec3(lum), c, 0.9) * vec3(0.92, 0.86, 0.98) * 0.62;

  float depth = iu.y - uHorizon;
  if (depth > 0.002) {
    float z = 1.0 / depth;
    vec2 pl = vec2((iu.x - 0.5) * z, z);

    // where the water sits: low spots hold it longest
    float field = fbm(pl * vec2(0.55, 0.22) + 2.0);
    field = mix(field, 0.5, smoothstep(25.0, 90.0, z));
    float level = mix(-0.15, 0.95, uDrain);
    float edge = 0.025 + 0.02 * smoothstep(5.0, 60.0, z);
    float water = smoothstep(level - edge, level + edge, field) * (1.0 - curb(iu));
    float wet = smoothstep(level - 0.12, level, field) * (1.0 - curb(iu));

    // the surface: rain rings, wind chop, the pointer stirring it
    vec2 slope = rings(pl, uTime) * 0.9;
    slope += (vec2(noise(pl * 1.3 + uTime * 0.6), noise(pl * 1.3 - uTime * 0.5 + 9.0)) - 0.5) * 0.5;
    vec2 sd = iu - uStirAt;
    sd.y *= 3.0;
    float sr = length(sd);
    slope += normalize(sd + 1e-4) * sin(sr * 160.0 - uTime * 9.0) * exp(-sr * 14.0) * uStir * 2.5;

    // the mirror: the sky above the roof line, wobbling with the surface
    float atten = clamp(depth * 3.0, 0.15, 1.0);
    vec2 ru = vec2(iu.x + slope.x * 0.012 * atten, 2.0 * uHorizon - iu.y + slope.y * 0.02 * atten);
    vec3 sky = img(clamp(ru, vec2(0.001), vec2(0.999)));
    sky = mix(vec3(dot(sky, vec3(0.299, 0.587, 0.114))), sky, 1.1);
    float fres = mix(0.95, 0.62, smoothstep(0.0, 0.45, depth));
    vec3 below = c * 0.55;
    vec3 surface = mix(below, sky * 0.95, fres);
    // a cold glint where the chop catches the sky
    surface += smoothstep(0.35, 0.8, slope.y) * 0.08 * vec3(0.9, 0.85, 1.0);

    c *= 1.0 - wet * 0.3;
    c = mix(c, surface, water);
  }

  gl_FragColor = vec4(c, 1.0);
}
`;

export type FloodPass = Pass & { setDrain(p: number): void; ready: Promise<void> };

export function createFloodPass(el: HTMLElement, url: string, horizon = 0.515): FloodPass {
  const u = {
    uViewport: { value: new THREE.Vector2(1, 1) },
    uRect: { value: new THREE.Vector4() },
    uTex: { value: null as THREE.Texture | null },
    uImg: { value: new THREE.Vector2(4, 3) },
    uDrain: { value: 0 },
    uTime: { value: 0 },
    uHorizon: { value: horizon },
    uStirAt: { value: new THREE.Vector2(-9, -9) },
    uStir: { value: 0 },
  };
  const mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(1, 1),
    new THREE.ShaderMaterial({ uniforms: u, vertexShader: vertex, fragmentShader: fragment, depthTest: false, depthWrite: false }),
  );
  mesh.frustumCulled = false;
  const scene = new THREE.Scene();
  scene.add(mesh);
  scene.visible = false;

  let stir = 0;
  const at = new THREE.Vector2(-9, -9);

  const ready = loadTexture(url).then((tex) => {
    u.uTex.value = tex;
    u.uImg.value.copy(imageSize(tex));
    scene.visible = true;
    markReady(el);
  });

  return {
    el,
    scene,
    order: 3,
    ready,
    setDrain(p) {
      u.uDrain.value = p;
    },
    update({ rect, vw, vh, dt, time, pointer }) {
      u.uViewport.value.set(vw, vh);
      u.uRect.value.set(rect.left, rect.top, rect.width, rect.height);
      u.uTime.value = time;

      // pointer to image space, the same cover crop the shader uses
      const inside = pointer.has && pointer.y > rect.top && pointer.y < rect.bottom;
      const speed = Math.hypot(pointer.vx, pointer.vy);
      stir += ((inside ? Math.min(1, speed / 12) : 0) - stir) * Math.min(1, dt * 3);
      if (inside) {
        const img = u.uImg.value;
        const ba = rect.width / rect.height;
        const ia = img.x / img.y;
        const s = ba > ia ? [1, ia / ba] : [ba / ia, 1];
        const sx = (pointer.x - rect.left) / rect.width;
        const sy = (pointer.y - rect.top) / rect.height;
        at.lerp(new THREE.Vector2((sx - 0.5) * s[0] + 0.5, (sy - 0.5) * s[1] + 0.5), Math.min(1, dt * 8));
      }
      u.uStirAt.value.copy(at);
      u.uStir.value = stir;
    },
    dispose() {
      mesh.geometry.dispose();
      (mesh.material as THREE.Material).dispose();
    },
  };
}

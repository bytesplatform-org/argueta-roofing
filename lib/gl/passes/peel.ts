/**
 * SERVICES: a tear-off between jobs.
 *
 * Two sheets share the anchor rect. The lower one is the next service; the
 * upper one is the current service, peeled from its bottom-right corner
 * over a cylinder that travels toward the top-left, the way an old membrane
 * comes off the deck. The peeled part flips and lies back over the sheet,
 * showing its pale underside; the lower sheet darkens in the curl's shadow.
 *
 * progress runs 0 → (count − 1). Everything is a pure function of it.
 */

import * as THREE from "three";
import { COMMON, COVER, ROUNDED } from "../glsl";
import { imageSize, loadTexture, markReady, type Pass } from "../stage";

const PEEL = /* glsl */ `
const float PI = 3.14159265;
uniform float uPeel;      // 0..1 for this sheet
uniform float uRadius;    // corner radius, px

// returns the peeled position (xy) and lift (z); theta for shading in w
vec4 peel(vec2 p, vec2 size) {
  vec2 corner = size;
  vec2 d = normalize(-size);
  float diag = length(size);
  float R = min(size.x, size.y) * 0.085;
  float L = uPeel * (diag + PI * R) * 1.08;
  float s = dot(p - corner, d);
  float sNew = s;
  float z = 0.0;
  float theta = 0.0;
  if (s < L) {
    float a = L - s;
    if (a < PI * R) {
      theta = a / R;
      sNew = L - R * sin(theta);
      z = R * (1.0 - cos(theta));
    } else {
      theta = PI;
      sNew = L + (a - PI * R);
      z = 2.0 * R;
    }
  }
  return vec4(p + d * (sNew - s), z, theta);
}
`;

const topVertex = /* glsl */ `
${COMMON}
${PEEL}
varying vec2 vS;
varying float vTheta;
void main() {
  vec2 s = vec2(uv.x, 1.0 - uv.y);
  vS = s;
  vec4 q = peel(s * uRect.zw, uRect.zw);
  vTheta = q.w;
  gl_Position = toClip(uRect.xy + q.xy, q.z * 1.4);
}
`;

const topFragment = /* glsl */ `
${COMMON}
${COVER}
${ROUNDED}
uniform sampler2D uTex;
uniform vec2 uImg;
uniform float uPeel;
uniform float uRadius;
varying vec2 vS;
varying float vTheta;
void main() {
  vec2 size = uRect.zw;
  float a = rounded(vS * size, size, uRadius);
  if (a <= 0.0) discard;
  vec2 uv = cover(vS, size, uImg);
  uv.y = 1.0 - uv.y;
  vec3 c = texture2D(uTex, uv).rgb;
  if (!gl_FrontFacing) {
    // the underside: the photo ghosted through a pale fleece backing
    float l = dot(c, vec3(0.299, 0.587, 0.114));
    c = mix(vec3(0.86, 0.87, 0.88), vec3(l), 0.18);
  }
  // light falls off around the curl
  float shade = vTheta > 0.0 ? 0.62 + 0.38 * abs(cos(vTheta * 0.5 + 0.35)) : 1.0;
  c *= shade;
  a *= 1.0 - smoothstep(0.55, 0.9, uPeel);
  gl_FragColor = vec4(c, a);
}
`;

const underVertex = /* glsl */ `
${COMMON}
varying vec2 vS;
void main() {
  vec2 s = vec2(uv.x, 1.0 - uv.y);
  vS = s;
  gl_Position = toClip(uRect.xy + s * uRect.zw, 0.0);
}
`;

const underFragment = /* glsl */ `
${COMMON}
${COVER}
${ROUNDED}
uniform sampler2D uTex;
uniform vec2 uImg;
uniform float uPeel;
uniform float uRadius;
varying vec2 vS;
void main() {
  vec2 size = uRect.zw;
  float a = rounded(vS * size, size, uRadius);
  if (a <= 0.0) discard;
  // settles from a slight zoom as it is uncovered
  float zoom = 1.0 - 0.06 * (1.0 - uPeel);
  vec2 uv = cover((vS - 0.5) * zoom + 0.5, size, uImg);
  uv.y = 1.0 - uv.y;
  vec3 c = texture2D(uTex, uv).rgb;
  // shadow under the curl, just on the uncovered side of the fold line
  vec2 d = normalize(-size);
  float s = dot(vS * size - size, d);
  float R = min(size.x, size.y) * 0.085;
  float L = uPeel * (length(size) + 3.14159 * R) * 1.08;
  float sh = smoothstep(L - R * 4.0, L, s) * step(s, L + 1.0) * step(0.001, uPeel);
  c *= 1.0 - sh * 0.55 * (1.0 - smoothstep(0.55, 0.9, uPeel));
  gl_FragColor = vec4(c, a);
}
`;

export type PeelPass = Pass & { setProgress(p: number): void; ready: Promise<void> };

export function createPeelPass(el: HTMLElement, urls: string[], radius = 16): PeelPass {
  const shared = () => ({
    uViewport: { value: new THREE.Vector2(1, 1) },
    uRect: { value: new THREE.Vector4(0, 0, 1, 1) },
    uTex: { value: null as THREE.Texture | null },
    uImg: { value: new THREE.Vector2(4, 3) },
    uPeel: { value: 0 },
    uRadius: { value: radius },
  });
  const top = shared();
  const under = shared();
  const mk = (u: ReturnType<typeof shared>, v: string, f: string, seg: number, side: THREE.Side) => {
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(1, 1, seg, seg),
      new THREE.ShaderMaterial({ uniforms: u, vertexShader: v, fragmentShader: f, transparent: true, depthTest: false, depthWrite: false, side }),
    );
    m.frustumCulled = false;
    return m;
  };
  const underMesh = mk(under, underVertex, underFragment, 1, THREE.FrontSide);
  const topMesh = mk(top, topVertex, topFragment, 90, THREE.DoubleSide);
  underMesh.renderOrder = 0;
  topMesh.renderOrder = 1;
  const scene = new THREE.Scene();
  scene.add(underMesh, topMesh);
  scene.visible = false;

  let textures: THREE.Texture[] = [];
  let progress = 0;

  const apply = () => {
    if (!textures.length) return;
    const n = textures.length;
    const p = Math.min(Math.max(progress, 0), n - 1);
    const k = Math.min(Math.floor(p), n - 2);
    const f = p - k;
    top.uTex.value = textures[k];
    top.uImg.value.copy(imageSize(textures[k]));
    under.uTex.value = textures[k + 1];
    under.uImg.value.copy(imageSize(textures[k + 1]));
    top.uPeel.value = f;
    under.uPeel.value = f;
  };

  const ready = Promise.all(urls.map(loadTexture)).then((t) => {
    textures = t;
    scene.visible = true;
    apply();
    markReady(el);
  });

  return {
    el,
    scene,
    order: 1,
    margin: 200,
    ready,
    setProgress(p) {
      progress = p;
      apply();
    },
    update({ rect, vw, vh }) {
      for (const u of [top, under]) {
        u.uViewport.value.set(vw, vh);
        u.uRect.value.set(rect.left, rect.top, rect.width, rect.height);
      }
    },
    dispose() {
      for (const m of [topMesh, underMesh]) {
        m.geometry.dispose();
        (m.material as THREE.Material).dispose();
      }
    },
  };
}

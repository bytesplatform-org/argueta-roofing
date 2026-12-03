/** Shared GLSL chunks. Positions are CSS pixels, y down, like the DOM. */

export const COMMON = /* glsl */ `
uniform vec2 uViewport;   // canvas size, CSS px
uniform vec4 uRect;       // anchor rect: x, y, w, h in CSS px

// a point in CSS px (y down) with a depth toward the viewer, to clip space.
// Depth is a cheap perspective: things lifted toward you grow about the
// viewport centre.
vec4 toClip(vec2 px, float z) {
  float f = 1400.0;
  vec2 c = uViewport * 0.5;
  vec2 p = c + (px - c) * (f / max(f - z, 1.0));
  return vec4(p.x / uViewport.x * 2.0 - 1.0, 1.0 - p.y / uViewport.y * 2.0, 0.0, 1.0);
}
`;

export const COVER = /* glsl */ `
// object-fit: cover for a box of size b and an image of size i
vec2 cover(vec2 uv, vec2 b, vec2 i) {
  float ba = b.x / max(b.y, 1.0);
  float ia = i.x / max(i.y, 1.0);
  vec2 s = ba > ia ? vec2(1.0, ia / ba) : vec2(ba / ia, 1.0);
  return (uv - 0.5) * s + 0.5;
}
`;

export const NOISE = /* glsl */ `
float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 34.56);
  return fract(p.x * p.y);
}
float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) { v += a * noise(p); p *= 2.03; a *= 0.5; }
  return v;
}
`;

/** rounded-rect coverage for local px p inside a box b, radius r */
export const ROUNDED = /* glsl */ `
float rounded(vec2 p, vec2 b, float r) {
  vec2 q = abs(p - b * 0.5) - (b * 0.5 - r);
  float d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
  return clamp(0.5 - d, 0.0, 1.0);
}
`;

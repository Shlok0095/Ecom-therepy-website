/**
 * Professional Three.js backdrop — hashgraphvc quality.
 *
 * Architecture (matches screenshots exactly):
 *   Layer 1 — Full-viewport procedural sky/ocean (canvas texture + animated shader)
 *   Layer 2 — Glowing particle object floating above the horizon
 *              Morphs shape per section (sphere → helix → grid → vortex → debris → chevron)
 *
 * Interactions:
 *   • Mouse move  → background parallax + particle field tilt
 *   • Click       → expanding ripple wave on image + particle explosion
 *   • Scroll      → camera moves forward, horizon shifts
 *   • Section     → particle formation morphs, colour shifts
 *
 * No external image URLs — texture is generated locally at runtime.
 */

import { Canvas, useFrame } from '@react-three/fiber'
import { PerspectiveCamera } from '@react-three/drei'
import { createPortal } from 'react-dom'
import { Suspense, useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { activePreset, activeFormationNames, ACTIVE_ANIMATION_ENGINE } from '../../data/sceneConfig'
import {
  WireframeEngine,
  MatrixEngine,
  DNAEngine,
  HyperspaceEngine,
  LightningEngine,
  TerrainEngine,
  FluidEngine,
  CrystalsEngine,
  RibbonsEngine,
  FractalEngine,
  ChromabloomEngine,
  FlowFieldEngine,
  MetropolisEngine,
  VoronoiGlassEngine,
  KaleidoBloomEngine,
  // Awwwards batch 2
  WormholeEngine,
  AuroraEngine,
  GlitchEngine,
  NebulaShaderEngine,
  CircuitEngine,
  PlasmaEngine,
  SacredGeometryEngine,
  BlackHoleEngine,
  PixelGridEngine,
  HologramEngine,
  TechStoryAtlasEngine,
  ArchitectClusterEngine,
  DatacenterAislesEngine,
} from './AnimationEngines'

// ─── Constants ────────────────────────────────────────────────────────────────

const N = 1200   // particle count (reduced from 1800 for performance)

// ─── Local canvas texture (no external URL) ───────────────────────────────────
//
// Creates a 1024×512 dark sky/ocean gradient that looks cinematic.
// Generated entirely from <canvas> — safe, always available, no CDN.

function createSkyTexture(): THREE.CanvasTexture {
  const W = 1024, H = 512
  const cv  = document.createElement('canvas')
  cv.width  = W
  cv.height = H
  const ctx = cv.getContext('2d')!
  const p   = activePreset

  /* Sky gradient from preset */
  const g = ctx.createLinearGradient(0, 0, 0, H)
  for (const stop of p.skyGradient) {
    g.addColorStop(stop.y, stop.color)
  }
  ctx.fillStyle = g
  ctx.fillRect(0, 0, W, H)

  /* Radial horizon glow from preset */
  const hg = ctx.createRadialGradient(W / 2, H * 0.60, 0, W / 2, H * 0.60, W * 0.55)
  hg.addColorStop(0.00, p.glowInner)
  hg.addColorStop(0.30, p.glowInner.replace(/[\d.]+\)$/, '0.25)'))
  hg.addColorStop(1.00, p.glowOuter)
  ctx.fillStyle = hg
  ctx.fillRect(0, 0, W, H)

  /* Film grain */
  const px = ctx.getImageData(0, 0, W, H)
  const d  = px.data
  for (let i = 0; i < d.length; i += 4) {
    const gr = (Math.random() - 0.5) * 6
    d[i]     = Math.max(0, Math.min(255, d[i]     + gr))
    d[i + 1] = Math.max(0, Math.min(255, d[i + 1] + gr * 0.8))
    d[i + 2] = Math.max(0, Math.min(255, d[i + 2] + gr * 0.6))
  }
  ctx.putImageData(px, 0, 0)

  const t = new THREE.CanvasTexture(cv)
  t.colorSpace = THREE.SRGBColorSpace
  return t
}

// ─── Background shader — fullscreen quad ─────────────────────────────────────
//
// Renders in clip-space (camera-independent): position.xy IS the NDC quad.
// UV is derived from NDC so the quad always fills the viewport exactly.

const bgVert = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv         = (position.xy + 1.0) * 0.5;   // NDC → 0..1
  gl_Position = vec4(position.xy, 0.99, 1.0); // behind everything in depth
}
`

const bgFrag = /* glsl */ `
precision highp float;

uniform sampler2D uMap;
uniform float     uTime;
uniform float     uScroll;
uniform float     uSection;
uniform vec2      uMouse;
uniform vec2      uClickUV;
uniform float     uClickTime;
/* ── Preset colour uniforms ── */
uniform vec3      uHorizonGlow;
uniform vec3      uCentreBloom;
uniform vec3      uWaveColor;
uniform vec3      uSkyWisp;
uniform vec3      uRippleColor;
varying vec2      vUv;

/* ── Value noise (no variable loop bounds — WebGL-safe) ── */
float h21(vec2 p) {
  p  = fract(p * vec2(234.34, 435.345));
  p += dot(p, p + 34.23);
  return fract(p.x * p.y);
}
float vn(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = h21(i);
  float b = h21(i + vec2(1.0, 0.0));
  float c = h21(i + vec2(0.0, 1.0));
  float d = h21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

/* 3-octave fBm — used for fine ripples */
float fbm3(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  v += a * vn(p); p = p * 2.1 + vec2(1.7, 9.2); a *= 0.5;
  v += a * vn(p); p = p * 2.1 + vec2(1.7, 9.2); a *= 0.5;
  v += a * vn(p);
  return v;
}


void main() {
  /* ── Parallax UV ── */
  vec2 uv = vUv + uMouse * 0.022;
  uv.y   += uScroll * 0.05;

  float t = uTime * 0.10;

  /* ── Sample base canvas texture ── */
  vec3 base = texture2D(uMap, clamp(uv, 0.001, 0.999)).rgb;

  /* ── Horizon position ── */
  float hy = 0.58;

  /* ── Ocean waves (below horizon) ── */
  float oceanMask = 1.0 - smoothstep(hy - 0.05, hy + 0.05, uv.y);
  float wv1 = fbm3(uv * vec2(2.8, 4.5) + vec2(t * 1.3, 0.0));
  float wv2 = fbm3(uv * vec2(6.5, 8.0) - vec2(t * 2.0, t * 0.3));
  float wave = wv1 * 0.65 + wv2 * 0.22;
  base += uWaveColor * smoothstep(0.52, 0.80, wave) * oceanMask * 0.55;

  /* ── Sky wisps (above horizon) ── */
  float skyMask = 1.0 - oceanMask;
  float cl = fbm3(uv * 3.5 + vec2(t * 0.18, 0.0));
  base += uSkyWisp * cl * skyMask;

  /* ── Horizon glow — pulses ── */
  float hd = abs(uv.y - hy);
  float hg = exp(-hd * 14.0) * (0.65 + 0.18 * sin(t * 3.5));
  float cd = abs(uv.x - 0.5) * 1.8;
  float cg = exp(-cd * 2.6);
  base += uHorizonGlow * hg * cg;

  /* ── Tight centre bloom ── */
  float bloom = exp(-hd * 28.0) * exp(-cd * 5.0) * 0.55;
  base += uCentreBloom * bloom;

  /* ── Section tint ── */
  float sec = clamp(uSection / 5.0, 0.0, 1.0);
  base = mix(base, base * (0.88 + uHorizonGlow * 0.20), sec * 0.14);

  /* ── Click ripple ── */
  float age = uTime - uClickTime;
  if (age > 0.0 && age < 3.5) {
    float d    = length(uv - uClickUV);
    float ring = sin(d * 30.0 - age * 9.0) * exp(-d * 5.0) * exp(-age * 1.5);
    base += uRippleColor * max(0.0, ring) * 0.55;
  }

  /* ── Vignette ── */
  vec2  vc  = uv - 0.5;
  float vig = 1.0 - dot(vc * vec2(1.1, 0.95), vc * vec2(1.1, 0.95)) * 2.2;
  vig = clamp(vig, 0.0, 1.0);
  vig = pow(vig, 1.4);
  base *= vig;

  gl_FragColor = vec4(base, 1.0);
}
`

// ─── Particle formations ──────────────────────────────────────────────────────
// All formations return Float32Array of n*3 (x,y,z) positions centred at origin.
// Export them so sceneConfig can reference formation names.

/** Classic solid sphere — the signature hashgraphvc crystal gem */
export function makeSphere(n: number, r = 1.55): Float32Array {
  const o = new Float32Array(n * 3)
  for (let i = 0; i < n; i++) {
    const phi   = Math.acos(1 - 2 * (i + .5) / n)
    const theta = Math.PI * (1 + Math.sqrt(5)) * i
    const jr    = r * (.82 + Math.random() * .34)
    o[i*3]   = jr * Math.sin(phi) * Math.cos(theta)
    o[i*3+1] = jr * Math.cos(phi) * .76
    o[i*3+2] = jr * Math.sin(phi) * Math.sin(theta) * .55
  }
  return o
}

/** DNA double helix */
export function makeHelix(n: number): Float32Array {
  const o = new Float32Array(n * 3)
  for (let i = 0; i < n; i++) {
    const t = i / n, ph = (i % 2) * Math.PI
    const a = t * 14 + ph, r = .54 + Math.random() * .10
    o[i*3]   = r * Math.cos(a)
    o[i*3+1] = t * 3.8 - 1.9 + (Math.random()-.5)*.06
    o[i*3+2] = r * Math.sin(a) * .44
  }
  return o
}

/** Flat rectangular grid/panel */
export function makeGrid(n: number): Float32Array {
  const o = new Float32Array(n * 3), s = Math.ceil(Math.sqrt(n))
  for (let i = 0; i < n; i++) {
    const row = Math.floor(i / s), col = i % s
    o[i*3]   = (col/s-.5)*3.2+(Math.random()-.5)*.05
    o[i*3+1] = (row/s-.5)*2.2+(Math.random()-.5)*.05
    o[i*3+2] = (Math.random()-.5)*.10
  }
  return o
}

/** Rising vortex column */
export function makeVortex(n: number): Float32Array {
  const o = new Float32Array(n * 3)
  for (let i = 0; i < n; i++) {
    const t = i / n, a = t * Math.PI * 12, r = .06 + t * 1.1 + (Math.random()-.5)*.12
    o[i*3]   = r * Math.cos(a)
    o[i*3+1] = t * 3.6 - 1.8 + (Math.random()-.5)*.08
    o[i*3+2] = r * Math.sin(a) * .50
  }
  return o
}

/** Scattered debris cloud */
export function makeDebris(n: number): Float32Array {
  const o = new Float32Array(n * 3)
  for (let i = 0; i < n; i++) {
    const r = .5 + Math.random() * 1.9
    const th = Math.random() * Math.PI * 2
    const ph = Math.acos(Math.random() * 2 - 1)
    o[i*3]   = r * Math.sin(ph) * Math.cos(th)
    o[i*3+1] = r * Math.cos(ph) * .62
    o[i*3+2] = r * Math.sin(ph) * Math.sin(th) * .50
  }
  return o
}

/** V-chevron — like the hashgraphvc logo */
export function makeChevron(n: number): Float32Array {
  const o = new Float32Array(n * 3)
  for (let i = 0; i < n; i++) {
    const t = (i / n) * 2 - 1, x = t * 2.05, y = Math.abs(t) * 1.45 - 0.40
    o[i*3]   = x+(Math.random()-.5)*.07
    o[i*3+1] = y+(Math.random()-.5)*.04
    o[i*3+2] = (Math.random()-.5)*.28
  }
  return o
}

/** Donut / torus ring */
export function makeTorus(n: number): Float32Array {
  const o = new Float32Array(n * 3)
  const R = 1.20, r = 0.38
  for (let i = 0; i < n; i++) {
    const u = (i / n) * Math.PI * 2
    const v = Math.random() * Math.PI * 2
    const jr = R + (r + Math.random() * .12) * Math.cos(v)
    o[i*3]   = jr * Math.cos(u)
    o[i*3+1] = (r + Math.random() * .12) * Math.sin(v) * .65
    o[i*3+2] = jr * Math.sin(u) * .52
  }
  return o
}

/** Flat galaxy spiral with two arms */
export function makeGalaxy(n: number): Float32Array {
  const o = new Float32Array(n * 3)
  for (let i = 0; i < n; i++) {
    const arm   = (i % 2) * Math.PI
    const t     = (i / n)
    const a     = t * Math.PI * 5 + arm
    const r     = 0.12 + t * 1.80
    const spread = t * 0.30
    o[i*3]   = r * Math.cos(a) + (Math.random()-.5) * spread
    o[i*3+1] = (Math.random()-.5) * 0.18 * t
    o[i*3+2] = r * Math.sin(a) * .50 + (Math.random()-.5) * spread * .50
  }
  return o
}

/** Sharp elongated crystal / diamond shard */
export function makeCrystal(n: number): Float32Array {
  const o = new Float32Array(n * 3)
  for (let i = 0; i < n; i++) {
    const t  = (i / n) * 2 - 1          // -1 → 1 along vertical axis
    const r  = (1 - Math.abs(t) * .82) * (.50 + Math.random() * .28)
    const a  = Math.random() * Math.PI * 2
    o[i*3]   = r * Math.cos(a)
    o[i*3+1] = t * 1.85
    o[i*3+2] = r * Math.sin(a) * .48
  }
  return o
}

/** Figure-eight / infinity symbol */
export function makeInfinity(n: number): Float32Array {
  const o = new Float32Array(n * 3)
  for (let i = 0; i < n; i++) {
    const t = (i / n) * Math.PI * 2
    const x = 1.40 * Math.sin(t)
    const y = 0.72 * Math.sin(t) * Math.cos(t)
    const spread = .06
    o[i*3]   = x   + (Math.random()-.5) * spread
    o[i*3+1] = y   + (Math.random()-.5) * spread
    o[i*3+2] = (Math.random()-.5) * .24
  }
  return o
}

/** Atom model — nucleus + 3 electron rings at different angles */
export function makeAtom(n: number): Float32Array {
  const o = new Float32Array(n * 3)
  const nucleus = Math.floor(n * 0.08)
  const ring    = Math.floor((n - nucleus) / 3)
  let   idx = 0

  // nucleus blob
  for (let i = 0; i < nucleus; i++, idx++) {
    const r = Math.random() * .28
    const a = Math.random() * Math.PI * 2
    const b = Math.random() * Math.PI
    o[idx*3]   = r * Math.sin(b) * Math.cos(a)
    o[idx*3+1] = r * Math.cos(b)
    o[idx*3+2] = r * Math.sin(b) * Math.sin(a) * .55
  }

  // three elliptical orbits tilted at 0°, 60°, 120°
  const axes: [number, number][] = [[0, 1], [0.52, .85], [-.52, .85]]
  for (let ri = 0; ri < 3; ri++) {
    const [ax, ay] = axes[ri]
    const rOuter = 1.30 + ri * .12
    for (let i = 0; i < ring; i++, idx++) {
      const t = (i / ring) * Math.PI * 2 + ri * .8
      const x = rOuter * Math.cos(t)
      const y = rOuter * Math.sin(t) * .38
      o[idx*3]   = x * Math.cos(ax * 1.2) - y * Math.sin(ax * 1.2) + (Math.random()-.5) * .04
      o[idx*3+1] = x * Math.sin(ax * 1.2) + y * Math.cos(ax * 1.2) + (Math.random()-.5) * .04
      o[idx*3+2] = rOuter * Math.sin(t) * ay * .50 + (Math.random()-.5) * .04
    }
  }
  // fill remainder
  while (idx < n) {
    o[idx*3]=(Math.random()-.5)*.5; o[idx*3+1]=(Math.random()-.5)*.5; o[idx*3+2]=(Math.random()-.5)*.3
    idx++
  }
  return o
}

/** Rising tornado — wide base, tight apex */
export function makeTornado(n: number): Float32Array {
  const o = new Float32Array(n * 3)
  for (let i = 0; i < n; i++) {
    const t  = i / n
    const a  = t * Math.PI * 18
    const r  = (1 - t) * 1.40 * (.85 + Math.random() * .30)
    o[i*3]   = r * Math.cos(a)
    o[i*3+1] = t * 3.4 - 1.7 + (Math.random()-.5) * .05
    o[i*3+2] = r * Math.sin(a) * .50
  }
  return o
}

/** 6-pointed star / burst */
export function makeStar(n: number): Float32Array {
  const o = new Float32Array(n * 3)
  const spikes = 6
  for (let i = 0; i < n; i++) {
    const t   = i / n
    const arm = Math.floor(t * spikes)
    const u   = (t * spikes) % 1
    const a   = (arm / spikes) * Math.PI * 2
    const r   = 0.40 + u * 1.30 + Math.random() * .12
    o[i*3]   = r * Math.cos(a) + (Math.random()-.5) * .06
    o[i*3+1] = (Math.random()-.5) * (.18 + u * .20)
    o[i*3+2] = r * Math.sin(a) * .50 + (Math.random()-.5) * .06
  }
  return o
}

/** Flat sinusoidal wave surface */
export function makeWave(n: number): Float32Array {
  const o = new Float32Array(n * 3), cols = Math.ceil(Math.sqrt(n * 2))
  const rows = Math.ceil(n / cols)
  for (let i = 0; i < n; i++) {
    const col = i % cols, row = Math.floor(i / cols)
    const x   = (col / cols - .5) * 3.20
    const z   = (row / rows - .5) * 2.20
    const y   = Math.sin(x * 2.4) * Math.cos(z * 1.8) * 0.52
    o[i*3]   = x + (Math.random()-.5) * .04
    o[i*3+1] = y + (Math.random()-.5) * .03
    o[i*3+2] = z * .52 + (Math.random()-.5) * .04
  }
  return o
}

/** Pyramid / triangular cone */
export function makePyramid(n: number): Float32Array {
  const o = new Float32Array(n * 3)
  for (let i = 0; i < n; i++) {
    const t   = Math.random()           // 0 = base, 1 = apex
    const r   = (1 - t) * 1.45 * (.80 + Math.random() * .40)
    const a   = Math.random() * Math.PI * 2
    o[i*3]   = r * Math.cos(a)
    o[i*3+1] = t * 2.80 - 1.40 + (Math.random()-.5) * .04
    o[i*3+2] = r * Math.sin(a) * .52
  }
  return o
}

/** Comet — dense head + long particle tail */
export function makeComet(n: number): Float32Array {
  const o    = new Float32Array(n * 3)
  const head = Math.floor(n * 0.22)
  for (let i = 0; i < head; i++) {
    const r = Math.random() * .42
    const a = Math.random() * Math.PI * 2
    const b = Math.random() * Math.PI
    o[i*3]   = r * Math.sin(b) * Math.cos(a)
    o[i*3+1] = r * Math.cos(b) * .68
    o[i*3+2] = r * Math.sin(b) * Math.sin(a) * .45
  }
  for (let i = head; i < n; i++) {
    const t   = ((i - head) / (n - head))
    const spread = t * .55
    o[i*3]   = (Math.random()-.5) * spread
    o[i*3+1] = -t * 2.60 - .20 + (Math.random()-.5) * spread
    o[i*3+2] = (Math.random()-.5) * spread * .50
  }
  return o
}

/** Ribbon / Möbius-inspired flat band */
export function makeRibbon(n: number): Float32Array {
  const o = new Float32Array(n * 3)
  for (let i = 0; i < n; i++) {
    const t  = (i / n) * Math.PI * 2
    const v  = (Math.random() - .5) * .40   // cross-section width
    const R  = 1.30
    const twist = t * .5                    // half-twist = Möbius
    o[i*3]   = (R + v * Math.cos(twist)) * Math.cos(t)
    o[i*3+1] = v * Math.sin(twist) * .55
    o[i*3+2] = (R + v * Math.cos(twist)) * Math.sin(t) * .50
  }
  return o
}

// ─── Scenery / Object formations ─────────────────────────────────────────────

/** Standing human figure — head, torso, arms, legs */
export function makeHumanBody(n: number): Float32Array {
  const o = new Float32Array(n * 3)
  const head  = Math.floor(n * 0.13)
  const torso = Math.floor(n * 0.22)
  const armL  = Math.floor(n * 0.12)
  const armR  = Math.floor(n * 0.12)
  const legL  = Math.floor(n * 0.18)
  const legR  = n - head - torso - armL - armR - legL
  let idx = 0
  // Head
  for (let i = 0; i < head; i++, idx++) {
    const phi = Math.acos(1 - 2*(i+.5)/head), theta = Math.PI*(1+Math.sqrt(5))*i
    const jr = 0.32*(.85+Math.random()*.30)
    o[idx*3]=jr*Math.sin(phi)*Math.cos(theta); o[idx*3+1]=1.62+jr*Math.cos(phi); o[idx*3+2]=jr*Math.sin(phi)*Math.sin(theta)*.55
  }
  // Torso
  for (let i = 0; i < torso; i++, idx++) {
    const t = i/torso, y = 1.22 - t*1.10
    const side = Math.random()
    let x: number, z: number
    if (side < 0.35)      { x = -.32+(Math.random()-.5)*.04; z = (Math.random()-.5)*.22 }
    else if (side < 0.70) { x =  .32+(Math.random()-.5)*.04; z = (Math.random()-.5)*.22 }
    else if (side < 0.85) { x = (Math.random()-.5)*.64; z =  .18+(Math.random()-.5)*.03 }
    else                  { x = (Math.random()-.5)*.64; z = -.18+(Math.random()-.5)*.03 }
    o[idx*3]=x; o[idx*3+1]=y+(Math.random()-.5)*.04; o[idx*3+2]=z*.55
  }
  // Left arm (angled out+down)
  for (let i = 0; i < armL; i++, idx++) {
    const t = i/armL
    o[idx*3]  = -0.40-t*0.60+(Math.random()-.5)*.06
    o[idx*3+1] = 1.10-t*0.90+(Math.random()-.5)*.04
    o[idx*3+2] = (Math.random()-.5)*.12
  }
  // Right arm
  for (let i = 0; i < armR; i++, idx++) {
    const t = i/armR
    o[idx*3]  = 0.40+t*0.60+(Math.random()-.5)*.06
    o[idx*3+1] = 1.10-t*0.90+(Math.random()-.5)*.04
    o[idx*3+2] = (Math.random()-.5)*.12
  }
  // Left leg
  for (let i = 0; i < legL; i++, idx++) {
    const t = i/legL
    o[idx*3]  = -0.20-t*0.08+(Math.random()-.5)*.09
    o[idx*3+1] = 0.15-t*1.55+(Math.random()-.5)*.04
    o[idx*3+2] = (Math.random()-.5)*.12
  }
  // Right leg
  for (let i = 0; i < legR; i++, idx++) {
    const t = i/legR
    o[idx*3]  = 0.20+t*0.08+(Math.random()-.5)*.09
    o[idx*3+1] = 0.15-t*1.55+(Math.random()-.5)*.04
    o[idx*3+2] = (Math.random()-.5)*.12
  }
  return o
}

/** Egyptian pyramid — four glowing triangular faces + base */
export function makePyramidScene(n: number): Float32Array {
  const o = new Float32Array(n * 3)
  const H = 1.80, B = 1.30   // height, half-base
  const base   = Math.floor(n * 0.12)
  const perFace = Math.floor((n - base) / 4)
  let idx = 0
  // Base
  for (let i = 0; i < base; i++, idx++) {
    o[idx*3]=(Math.random()*2-1)*B; o[idx*3+1]=-H+(Math.random()-.5)*.04; o[idx*3+2]=(Math.random()*2-1)*B*.55
  }
  // Four faces (barycentric sampling of each triangle)
  const corners: [number, number, number][] = [[-B,-H, B*.55],[-B,-H,-B*.55],[B,-H,-B*.55],[B,-H, B*.55]]
  for (let f = 0; f < 4; f++) {
    const c1 = corners[f], c2 = corners[(f+1)%4]
    for (let i = 0; i < perFace; i++, idx++) {
      const s = Math.random(), t = Math.random()*(1-s), u = 1-s-t
      o[idx*3]  = s*0     + t*c1[0] + u*c2[0] + (Math.random()-.5)*.04
      o[idx*3+1]= s*H     + t*c1[1] + u*c2[1] + (Math.random()-.5)*.03
      o[idx*3+2]= s*0     + t*c1[2] + u*c2[2] + (Math.random()-.5)*.04
    }
  }
  while (idx < n) { o[idx*3]=(Math.random()-.5)*.3; o[idx*3+1]=-H+(Math.random()-.5)*.08; o[idx*3+2]=(Math.random()-.5)*.25; idx++ }
  return o
}

/** City skyline — glowing skyscrapers with lit windows */
export function makeCityscape(n: number): Float32Array {
  const o = new Float32Array(n * 3)
  const bldgs = [
    {x:-2.15,w:.22,h:.80},{x:-1.70,w:.18,h:1.35},{x:-1.25,w:.26,h:1.80},
    {x:-0.82,w:.16,h:.95},{x:-0.42,w:.20,h:2.10},{x:0.02,w:.22,h:1.60},
    {x:0.45,w:.18,h:1.00},{x:0.85,w:.24,h:1.72},{x:1.30,w:.16,h:1.15},{x:1.72,w:.20,h:.72},
  ]
  const total = bldgs.reduce((s,b)=>s+b.w*b.h,0)
  let idx = 0
  for (const b of bldgs) {
    const cnt = Math.floor(n*(b.w*b.h/total))
    for (let i = 0; i < cnt && idx < n; i++, idx++) {
      const r = Math.random()
      if (r < 0.28) {
        // left/right wall edge
        o[idx*3]  = b.x + (Math.random()<.5 ? -b.w/2 : b.w/2)+(Math.random()-.5)*.02
        o[idx*3+1]= -1.25+Math.random()*b.h; o[idx*3+2]=(Math.random()-.5)*.30
      } else if (r < 0.46) {
        // rooftop
        o[idx*3]  = b.x+(Math.random()-.5)*b.w
        o[idx*3+1]= -1.25+b.h+(Math.random()-.5)*.03; o[idx*3+2]=(Math.random()-.5)*.28
      } else {
        // window grid
        const floors = Math.max(1,Math.floor(b.h/.26)), fl=Math.floor(Math.random()*floors)
        const col = Math.random()<.5 ? -b.w*.28 : b.w*.28
        o[idx*3]  = b.x+col+(Math.random()-.5)*.03
        o[idx*3+1]= -1.12+fl*.26+(Math.random()-.5)*.04; o[idx*3+2]=(Math.random()-.5)*.28
      }
    }
  }
  while (idx<n) { o[idx*3]=(Math.random()*4.6-2.3); o[idx*3+1]=-1.26+(Math.random()-.5)*.03; o[idx*3+2]=(Math.random()-.5)*.28; idx++ }
  return o
}

/** Rocket ship — nose cone, cylindrical body, four fins */
export function makeRocket(n: number): Float32Array {
  const o = new Float32Array(n * 3)
  const nose = Math.floor(n*.18), body = Math.floor(n*.60), fins = n-nose-body
  let idx = 0
  // Nose cone
  for (let i = 0; i < nose; i++, idx++) {
    const t=Math.random(), r=t*.28*(.80+Math.random()*.25), a=Math.random()*Math.PI*2
    o[idx*3]=r*Math.cos(a); o[idx*3+1]=1.80-t*.82+(Math.random()-.5)*.04; o[idx*3+2]=r*Math.sin(a)*.55
  }
  // Body
  for (let i = 0; i < body; i++, idx++) {
    const r=.28*(.88+Math.random()*.16), a=Math.random()*Math.PI*2, y=-1.10+Math.random()*2.05
    o[idx*3]=r*Math.cos(a); o[idx*3+1]=y; o[idx*3+2]=r*Math.sin(a)*.55
  }
  // 4 fins
  const fpp = Math.floor(fins/4)
  for (let f=0; f<4; f++) {
    const fa=(f/4)*Math.PI*2
    for (let i=0; i<fpp && idx<n; i++, idx++) {
      const t=Math.random(), ft=Math.random()
      o[idx*3]  = (.28+ft*.55)*Math.cos(fa)+(Math.random()-.5)*.04
      o[idx*3+1]= -1.10+t*ft*.68-.10+(Math.random()-.5)*.04
      o[idx*3+2]= (.28+ft*.55)*Math.sin(fa)*.55+(Math.random()-.5)*.04
    }
  }
  return o
}

/** Pine tree — trunk column + layered foliage spheres */
export function makeTree(n: number): Float32Array {
  const o = new Float32Array(n * 3)
  const trunk = Math.floor(n*.10)
  let idx = 0
  for (let i = 0; i < trunk; i++, idx++) {
    const y=-1.60+Math.random()*1.80, r=0.08+(Math.random()-.5)*.04, a=Math.random()*Math.PI*2
    o[idx*3]=r*Math.cos(a); o[idx*3+1]=y; o[idx*3+2]=r*Math.sin(a)*.55
  }
  const layers=[{y:.20,r:.82,w:.30},{y:.72,r:.64,w:.36},{y:1.18,r:.45,w:.22},{y:1.52,r:.26,w:.12}]
  for (const L of layers) {
    const cnt=Math.floor((n-trunk)*L.w)
    for (let i=0; i<cnt && idx<n; i++, idx++) {
      const phi=Math.acos(1-2*(i+.5)/cnt), theta=Math.random()*Math.PI*2
      const jr=L.r*(.60+Math.random()*.55)
      o[idx*3]=jr*Math.sin(phi)*Math.cos(theta); o[idx*3+1]=L.y+jr*Math.cos(phi)*.55; o[idx*3+2]=jr*Math.sin(phi)*Math.sin(theta)*.52
    }
  }
  while (idx<n) { o[idx*3]=(Math.random()-.5)*.12; o[idx*3+1]=-1.62+(Math.random()-.5)*.04; o[idx*3+2]=(Math.random()-.5)*.08; idx++ }
  return o
}

/** Mountain range — three overlapping peaks */
export function makeMountains(n: number): Float32Array {
  const o = new Float32Array(n * 3)
  const peaks=[{x:0,h:2.00,w:1.45},{x:-1.55,h:1.42,w:1.10},{x:1.60,h:1.25,w:1.00}]
  const total=peaks.reduce((s,p)=>s+p.w*p.h,0)
  let idx=0
  for (const pk of peaks) {
    const cnt=Math.floor(n*(pk.w*pk.h/total))
    for (let i=0; i<cnt && idx<n; i++, idx++) {
      const u=(Math.random()*2-1)*pk.w
      const maxH=pk.h*Math.max(0,1-Math.abs(u)/pk.w)
      const y=-1.45+Math.random()*maxH*(.72+Math.random()*.52)
      o[idx*3]=pk.x+u*(.88+Math.random()*.28)+(Math.random()-.5)*.08
      o[idx*3+1]=y+(Math.random()-.5)*.06; o[idx*3+2]=(Math.random()-.5)*.55
    }
  }
  while (idx<n) { o[idx*3]=(Math.random()*6-3); o[idx*3+1]=-1.45+(Math.random()-.5)*.05; o[idx*3+2]=(Math.random()-.5)*.5; idx++ }
  return o
}

/** Dragon silhouette — serpentine body, wings, head */
export function makeDragon(n: number): Float32Array {
  const o = new Float32Array(n * 3)
  const head=Math.floor(n*.10), neck=Math.floor(n*.06), body=Math.floor(n*.28)
  const wingL=Math.floor(n*.22), wingR=Math.floor(n*.22), tail=n-head-neck-body-wingL-wingR
  let idx=0
  // Head (small sphere top-right)
  for (let i=0; i<head; i++, idx++) {
    const phi=Math.acos(1-2*(i+.5)/head), theta=Math.random()*Math.PI*2
    const jr=.28*(.80+Math.random()*.28)
    o[idx*3]=1.10+jr*Math.sin(phi)*Math.cos(theta); o[idx*3+1]=1.25+jr*Math.cos(phi)*.70; o[idx*3+2]=jr*Math.sin(phi)*Math.sin(theta)*.45
  }
  // Neck (diagonal from body to head)
  for (let i=0; i<neck; i++, idx++) {
    const t=i/neck
    o[idx*3]=0.55+t*.55+(Math.random()-.5)*.06; o[idx*3+1]=0.55+t*.70+(Math.random()-.5)*.05; o[idx*3+2]=(Math.random()-.5)*.14
  }
  // Body (sinusoidal S-curve)
  for (let i=0; i<body; i++, idx++) {
    const t=(i/body)*Math.PI*1.5
    const x=Math.cos(t)*.80-(Math.random()-.5)*.22, y=Math.sin(t)*.55-(Math.random()-.5)*.15
    o[idx*3]=x; o[idx*3+1]=y; o[idx*3+2]=(Math.random()-.5)*.20
  }
  // Left wing (sweeps up-left)
  for (let i=0; i<wingL; i++, idx++) {
    const t=Math.random(), u=Math.random()*(1-t)
    // Triangle: body-center(-0.2,0.3), left-tip(-1.8,1.0), mid-tip(-1.0,-0.6)
    o[idx*3]  =-0.20+t*(-1.60)+u*(-.80)+(Math.random()-.5)*.06
    o[idx*3+1]= 0.30+t*.70+u*(-.90)+(Math.random()-.5)*.05
    o[idx*3+2]=(Math.random()-.5)*.18
  }
  // Right wing
  for (let i=0; i<wingR; i++, idx++) {
    const t=Math.random(), u=Math.random()*(1-t)
    o[idx*3]  =-0.20+t*1.40+u*.65+(Math.random()-.5)*.06
    o[idx*3+1]= 0.30+t*.65+u*(-.80)+(Math.random()-.5)*.05
    o[idx*3+2]=(Math.random()-.5)*.18
  }
  // Tail (curving away)
  for (let i=0; i<tail; i++, idx++) {
    const t=i/Math.max(1,tail-1)
    const a=t*Math.PI*.9, r=.55+t*.55
    o[idx*3]  =-r*Math.cos(a)*1.10+(Math.random()-.5)*.06
    o[idx*3+1]= -.35-t*.80+(Math.random()-.5)*.05
    o[idx*3+2]=(Math.random()-.5)*.18
  }
  return o
}

/** Sailing ship — hull, masts, sails */
export function makeShip(n: number): Float32Array {
  const o = new Float32Array(n * 3)
  const hull=Math.floor(n*.24), mast1=Math.floor(n*.12), mast2=Math.floor(n*.10)
  const sail1=Math.floor(n*.25), sail2=Math.floor(n*.20)
  let idx=0
  // Hull — curved boat bottom
  for (let i=0; i<hull; i++, idx++) {
    const t=(i/hull)*2-1  // -1 to 1 along length
    const baseY=-0.55-Math.sqrt(1-t*t*.72)*.40  // curved bottom
    const side=Math.random()
    if (side<0.35) {  // left wall
      o[idx*3]=t*1.85; o[idx*3+1]=baseY+Math.random()*.55+(Math.random()-.5)*.04; o[idx*3+2]=-.28+(Math.random()-.5)*.04
    } else if (side<0.70) { // right wall
      o[idx*3]=t*1.85; o[idx*3+1]=baseY+Math.random()*.55+(Math.random()-.5)*.04; o[idx*3+2]= .28+(Math.random()-.5)*.04
    } else { // keel
      o[idx*3]=t*1.85+(Math.random()-.5)*.06; o[idx*3+1]=baseY+(Math.random()-.5)*.04; o[idx*3+2]=(Math.random()-.5)*.28
    }
  }
  // Mast 1 (main — tall center)
  for (let i=0; i<mast1; i++, idx++) {
    o[idx*3]=(Math.random()-.5)*.04; o[idx*3+1]=-0.20+Math.random()*2.15; o[idx*3+2]=(Math.random()-.5)*.04
  }
  // Mast 2 (fore — shorter front)
  for (let i=0; i<mast2; i++, idx++) {
    o[idx*3]=1.0+(Math.random()-.5)*.04; o[idx*3+1]=-0.10+Math.random()*1.60; o[idx*3+2]=(Math.random()-.5)*.04
  }
  // Sail 1 (main — billows slightly)
  for (let i=0; i<sail1; i++, idx++) {
    const u=(Math.random()-.5)*1.05, v=Math.random()*1.40
    const billow=Math.sin(u/1.05*Math.PI)*.18
    o[idx*3]=u*.38+(Math.random()-.5)*.04; o[idx*3+1]=-0.20+v+(Math.random()-.5)*.04; o[idx*3+2]=billow+(Math.random()-.5)*.04
  }
  // Sail 2 (fore sail)
  for (let i=0; i<sail2; i++, idx++) {
    const u=(Math.random()-.5)*.80, v=Math.random()*1.10
    o[idx*3]=1.0+u*.32+(Math.random()-.5)*.04; o[idx*3+1]=-0.10+v+(Math.random()-.5)*.04; o[idx*3+2]=(Math.sin(u/.40*Math.PI)*.14)+(Math.random()-.5)*.04
  }
  while (idx<n) { o[idx*3]=(Math.random()-.5)*.05; o[idx*3+1]=-0.95+(Math.random()-.5)*.04; o[idx*3+2]=(Math.random()-.5)*.30; idx++ }
  return o
}

// Map of all available formation names → factory functions
export const FORMATION_MAP: Record<string, (n: number) => Float32Array> = {
  sphere:      makeSphere,
  helix:       makeHelix,
  grid:        makeGrid,
  vortex:      makeVortex,
  debris:      makeDebris,
  chevron:     makeChevron,
  torus:       makeTorus,
  galaxy:      makeGalaxy,
  crystal:     makeCrystal,
  infinity:    makeInfinity,
  atom:        makeAtom,
  tornado:     makeTornado,
  star:        makeStar,
  wave:        makeWave,
  pyramid:     makePyramid,
  comet:       makeComet,
  ribbon:      makeRibbon,
  // ── Scenery objects ──
  humanBody:   makeHumanBody,
  pyramidScene:makePyramidScene,
  cityscape:   makeCityscape,
  rocket:      makeRocket,
  tree:        makeTree,
  mountains:   makeMountains,
  dragon:      makeDragon,
  ship:        makeShip,
}

// ─── Particle shaders ─────────────────────────────────────────────────────────

const ptVert = /* glsl */ `
attribute float aRand;
attribute float aSize;
uniform   float uTime;
varying   float vAlpha;
varying   float vRand;
void main() {
  vec3 p = position;
  float spd = .70 + aRand * .65;
  p += normalize(p + .001) * sin(uTime * spd + aRand * 6.283) * .007;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  float pulse = .50 + .50 * sin(uTime * 1.10 + aRand * 6.283);
  float depth = clamp(1.0 - length(p) / 5.5, 0.0, 1.0);
  vAlpha  = pulse * depth;
  vRand   = aRand;
  gl_PointSize = clamp(aSize * (220.0 / -mv.z), .4, 22.0);
}
`
const ptFrag = /* glsl */ `
precision highp float;
uniform vec3  uColA;
uniform vec3  uColB;
varying float vAlpha;
varying float vRand;
void main() {
  vec2  c = gl_PointCoord - .5;
  float d = length(c) * 2.0;
  if (d > 1.0) discard;
  float a = (1.0 - smoothstep(.0, .88, d)) * vAlpha;
  vec3  col = mix(uColA, uColB, vRand * .55);
  gl_FragColor = vec4(col, a);
}
`

// ─── Interaction state ────────────────────────────────────────────────────────

type Interaction = {
  mx: number; my: number
  cx: number; cy: number
  clickElapsed: number
  newClick: boolean
}

// ─── Background component ─────────────────────────────────────────────────────

function Background({
  scrollProgressRef,
  sectionIndexRef,
  interaction,
  tabVisibleRef,
}: {
  scrollProgressRef: React.MutableRefObject<number>
  sectionIndexRef:   React.MutableRefObject<number>
  interaction:       React.MutableRefObject<Interaction>
  tabVisibleRef:     React.MutableRefObject<boolean>
}) {
  const matRef = useRef<THREE.ShaderMaterial>(null)

  const uniforms = useMemo(() => {
    const p = activePreset
    return {
      uMap:          { value: createSkyTexture() },
      uTime:         { value: 0 },
      uScroll:       { value: 0 },
      uSection:      { value: 0 },
      uMouse:        { value: new THREE.Vector2(0, 0) },
      uClickUV:      { value: new THREE.Vector2(0.5, 0.5) },
      uClickTime:    { value: -99.0 },
      uHorizonGlow:  { value: new THREE.Vector3(...p.horizonGlow) },
      uCentreBloom:  { value: new THREE.Vector3(...p.centreBloom) },
      uWaveColor:    { value: new THREE.Vector3(...p.waveColor)   },
      uSkyWisp:      { value: new THREE.Vector3(...p.skyWisp)     },
      uRippleColor:  { value: new THREE.Vector3(...p.rippleColor) },
    }
  }, [])

  useFrame((state) => {
    if (!tabVisibleRef.current || !matRef.current) return
    const u = matRef.current.uniforms
    u.uTime.value    = state.clock.elapsedTime
    u.uScroll.value  = scrollProgressRef.current
    u.uSection.value = sectionIndexRef.current
    u.uMouse.value.set(interaction.current.mx, interaction.current.my)

    if (interaction.current.newClick) {
      // Convert NDC click to UV
      u.uClickUV.value.set(
        (interaction.current.cx + 1) / 2,
        (interaction.current.cy + 1) / 2,
      )
      u.uClickTime.value = state.clock.elapsedTime
    }
  })

  /* Fullscreen clip-space quad — always covers viewport regardless of camera */
  return (
    <mesh renderOrder={0}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={matRef}
        uniforms={uniforms}
        vertexShader={bgVert}
        fragmentShader={bgFrag}
        depthTest={false}
        depthWrite={false}
        toneMapped={false}
      />
    </mesh>
  )
}

// ─── Particle object ──────────────────────────────────────────────────────────

function ParticleObject({
  sectionIndexRef,
  interaction,
  tabVisibleRef,
}: {
  sectionIndexRef: React.MutableRefObject<number>
  interaction:     React.MutableRefObject<Interaction>
  tabVisibleRef:   React.MutableRefObject<boolean>
}) {
  const ptRef   = useRef<THREE.Points>(null)
  const curPos  = useRef(new Float32Array(N * 3))
  const tgtPos  = useRef(new Float32Array(N * 3))
  const vel     = useRef(new Float32Array(N * 3))
  const lastSec = useRef(-1)
  // Track whether the JS lerp loop actually needs to run this frame:
  // true while morphing to a new formation OR while click velocity is non-zero.
  const morphActive = useRef(false)
  const velActive   = useRef(false)

  const formations = useMemo(
    () => activeFormationNames.map(name => FORMATION_MAP[name](N)),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  )

  useEffect(() => {
    curPos.current.set(formations[0])
    tgtPos.current.set(formations[0])
  }, [formations])

  const [rands, sizes] = useMemo(() => {
    const r = new Float32Array(N), s = new Float32Array(N)
    for (let i = 0; i < N; i++) { r[i] = Math.random(); s[i] = 1.4 + Math.random() * 2.8 }
    return [r, s]
  }, [])

  const geo = useMemo(() => {
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(curPos.current, 3))
    g.setAttribute('aRand',    new THREE.BufferAttribute(rands, 1))
    g.setAttribute('aSize',    new THREE.BufferAttribute(sizes, 1))
    return g
  }, [rands, sizes])

  const uniforms = useMemo(() => {
    const c0 = activePreset.particleColor[0]
    const c1 = activePreset.particleColor[1] ?? c0
    return {
      uTime:  { value: 0 },
      uColA:  { value: new THREE.Vector3(c0[0], c0[1], c0[2]) },
      uColB:  { value: new THREE.Vector3(c1[0] * 1.2, c1[1] * 1.2, c1[2] * 1.2) },
    }
  }, [])

  useFrame((state, dt) => {
    if (!tabVisibleRef.current || !ptRef.current) return

    const t   = state.clock.elapsedTime
    const sec = Math.min(sectionIndexRef.current, formations.length - 1)

    /* Section change → begin morphing to new formation */
    if (sec !== lastSec.current) {
      lastSec.current = sec
      tgtPos.current.set(formations[sec])
      morphActive.current = true
      const colors = activePreset.particleColor
      const ca = colors[sec]
      const cb = colors[(sec + 1) % colors.length]
      uniforms.uColA.value.set(ca[0], ca[1], ca[2])
      uniforms.uColB.value.set(
        Math.min(1, cb[0] * 1.3),
        Math.min(1, cb[1] * 1.3),
        Math.min(1, cb[2] * 1.3),
      )
    }

    /* Click → scatter particles outward (physics impulse) */
    if (interaction.current.newClick) {
      const cx = interaction.current.cx * 2.2
      const cy = interaction.current.cy * 1.5
      const cur = curPos.current
      const v   = vel.current
      for (let i = 0; i < N; i++) {
        const dx = cur[i*3]   - cx
        const dy = cur[i*3+1] - cy
        const d  = Math.sqrt(dx*dx + dy*dy) + .001
        const f  = Math.max(0, 1 - d / 2.8) * .90 / d
        v[i*3]   += dx * f
        v[i*3+1] += dy * f
        v[i*3+2] += (Math.random() - .5) * f * .40
      }
      velActive.current = true
    }

    /* ── Hot path: only iterate when something is actually changing ──
     *
     * When particles are at rest (no morph, no velocity) we skip the
     * 3×N float loop and the GPU buffer upload entirely.
     * The vertex shader still floats/pulses the particles via uTime.
     */
    if (morphActive.current || velActive.current) {
      const k   = 1 - Math.exp(-dt * 2.0)
      const cur = curPos.current
      const tgt = tgtPos.current
      const v   = vel.current
      let maxDelta = 0
      let maxVel   = 0

      for (let i = 0; i < cur.length; i++) {
        cur[i] += v[i]
        v[i]   *= 0.91
        const delta = (tgt[i] - cur[i] - v[i]) * k
        cur[i] += delta
        const ad = Math.abs(delta)
        const av = Math.abs(v[i])
        if (ad > maxDelta) maxDelta = ad
        if (av > maxVel)   maxVel   = av
      }

      ptRef.current.geometry.attributes.position.needsUpdate = true

      // Stop tracking when positions have converged
      if (morphActive.current && maxDelta < 0.00008) {
        curPos.current.set(tgtPos.current) // snap to exact target
        morphActive.current = false
      }
      if (velActive.current && maxVel < 0.00008) {
        velActive.current = false
      }
    }

    uniforms.uTime.value = t

    /* Float + rotate (always runs — cheap scalar ops) */
    ptRef.current.position.y  = 0.95 + Math.sin(t * .38) * .14
    ptRef.current.rotation.y += dt * .055
    ptRef.current.rotation.x  = THREE.MathUtils.lerp(
      ptRef.current.rotation.x,
      interaction.current.my * .08,
      dt * 1.4,
    )
  })

  return (
    <points ref={ptRef} geometry={geo} renderOrder={1} position={[0, 0.95, 0]}>
      <shaderMaterial
        uniforms={uniforms}
        vertexShader={ptVert}
        fragmentShader={ptFrag}
        transparent
        blending={THREE.AdditiveBlending}
        depthTest={false}
        depthWrite={false}
      />
    </points>
  )
}

// ─── Scene ────────────────────────────────────────────────────────────────────

function Scene({
  scrollProgressRef,
  sectionIndexRef,
  interaction,
  tabVisibleRef,
}: {
  scrollProgressRef: React.MutableRefObject<number>
  sectionIndexRef:   React.MutableRefObject<number>
  interaction:       React.MutableRefObject<Interaction>
  tabVisibleRef:     React.MutableRefObject<boolean>
}) {
  // These engines supply their own full-screen visual — skip the ocean background
  const fullscreenEngines = [
    'matrix', 'fractal',
    'wormhole', 'aurora', 'glitch', 'nebula',
    'circuit', 'plasma', 'geometrix', 'blackhole', 'pixelgrid', 'hologram',
    'storyatlas',
  ]
  const showOcean = !fullscreenEngines.includes(ACTIVE_ANIMATION_ENGINE)

  const darkEngines: Record<string, string> = {
    matrix:    '#000a00',
    fractal:   '#000000',
    wormhole:  '#000008',
    aurora:    '#000510',
    glitch:    '#000500',
    nebula:    '#020008',
    circuit:   '#010802',
    plasma:    '#050005',
    geometrix: '#000308',
    blackhole: '#000000',
    pixelgrid: '#010308',
    hologram:  '#000608',
    storyatlas: '#030810',
  }
  const bgColor = darkEngines[ACTIVE_ANIMATION_ENGINE] ?? activePreset.bgColor

  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0.8, 5]} fov={56} near={.1} far={60} />
      <color attach="background" args={[bgColor]} />

      {/* Layer 1: ocean / sky background — hidden when matrix engine is active */}
      {showOcean && (
        <Background
          scrollProgressRef={scrollProgressRef}
          sectionIndexRef={sectionIndexRef}
          interaction={interaction}
          tabVisibleRef={tabVisibleRef}
        />
      )}

      {/* Layer 2: the active animation engine */}
      {ACTIVE_ANIMATION_ENGINE === 'particles'  && (
        <ParticleObject
          sectionIndexRef={sectionIndexRef}
          interaction={interaction}
          tabVisibleRef={tabVisibleRef}
        />
      )}
      {ACTIVE_ANIMATION_ENGINE === 'wireframe'  && (
        <WireframeEngine
          sectionIndexRef={sectionIndexRef}
          interaction={interaction}
          tabVisibleRef={tabVisibleRef}
        />
      )}
      {ACTIVE_ANIMATION_ENGINE === 'matrix'     && (
        <MatrixEngine
          sectionIndexRef={sectionIndexRef}
          interaction={interaction}
          tabVisibleRef={tabVisibleRef}
        />
      )}
      {ACTIVE_ANIMATION_ENGINE === 'dna'        && (
        <DNAEngine
          sectionIndexRef={sectionIndexRef}
          interaction={interaction}
          tabVisibleRef={tabVisibleRef}
        />
      )}
      {ACTIVE_ANIMATION_ENGINE === 'hyperspace' && (
        <HyperspaceEngine
          sectionIndexRef={sectionIndexRef}
          interaction={interaction}
          tabVisibleRef={tabVisibleRef}
        />
      )}
      {ACTIVE_ANIMATION_ENGINE === 'lightning'  && (
        <LightningEngine
          sectionIndexRef={sectionIndexRef}
          interaction={interaction}
          tabVisibleRef={tabVisibleRef}
        />
      )}
      {ACTIVE_ANIMATION_ENGINE === 'terrain'    && (
        <TerrainEngine
          sectionIndexRef={sectionIndexRef}
          interaction={interaction}
          tabVisibleRef={tabVisibleRef}
        />
      )}
      {ACTIVE_ANIMATION_ENGINE === 'fluid'      && (
        <FluidEngine
          sectionIndexRef={sectionIndexRef}
          interaction={interaction}
          tabVisibleRef={tabVisibleRef}
        />
      )}
      {ACTIVE_ANIMATION_ENGINE === 'crystals'   && (
        <CrystalsEngine
          sectionIndexRef={sectionIndexRef}
          interaction={interaction}
          tabVisibleRef={tabVisibleRef}
        />
      )}
      {ACTIVE_ANIMATION_ENGINE === 'ribbons'    && (
        <RibbonsEngine
          sectionIndexRef={sectionIndexRef}
          interaction={interaction}
          tabVisibleRef={tabVisibleRef}
        />
      )}
      {ACTIVE_ANIMATION_ENGINE === 'fractal'    && (
        <FractalEngine
          sectionIndexRef={sectionIndexRef}
          interaction={interaction}
          tabVisibleRef={tabVisibleRef}
        />
      )}
      {ACTIVE_ANIMATION_ENGINE === 'chromabloom' && (
        <ChromabloomEngine
          sectionIndexRef={sectionIndexRef}
          interaction={interaction}
          tabVisibleRef={tabVisibleRef}
        />
      )}
      {ACTIVE_ANIMATION_ENGINE === 'flowfield'  && (
        <FlowFieldEngine
          sectionIndexRef={sectionIndexRef}
          interaction={interaction}
          tabVisibleRef={tabVisibleRef}
        />
      )}
      {ACTIVE_ANIMATION_ENGINE === 'metropolis' && (
        <MetropolisEngine
          sectionIndexRef={sectionIndexRef}
          interaction={interaction}
          tabVisibleRef={tabVisibleRef}
        />
      )}
      {ACTIVE_ANIMATION_ENGINE === 'voronoiglass' && (
        <VoronoiGlassEngine
          sectionIndexRef={sectionIndexRef}
          interaction={interaction}
          tabVisibleRef={tabVisibleRef}
        />
      )}
      {ACTIVE_ANIMATION_ENGINE === 'kaleido'    && (
        <KaleidoBloomEngine
          sectionIndexRef={sectionIndexRef}
          interaction={interaction}
          tabVisibleRef={tabVisibleRef}
        />
      )}

      {/* ── Awwwards batch 2 ── */}
      {ACTIVE_ANIMATION_ENGINE === 'wormhole'   && (
        <WormholeEngine
          sectionIndexRef={sectionIndexRef}
          interaction={interaction}
          tabVisibleRef={tabVisibleRef}
        />
      )}
      {ACTIVE_ANIMATION_ENGINE === 'aurora'     && (
        <AuroraEngine
          sectionIndexRef={sectionIndexRef}
          interaction={interaction}
          tabVisibleRef={tabVisibleRef}
        />
      )}
      {ACTIVE_ANIMATION_ENGINE === 'glitch'     && (
        <GlitchEngine
          sectionIndexRef={sectionIndexRef}
          interaction={interaction}
          tabVisibleRef={tabVisibleRef}
        />
      )}
      {ACTIVE_ANIMATION_ENGINE === 'nebula'     && (
        <NebulaShaderEngine
          sectionIndexRef={sectionIndexRef}
          interaction={interaction}
          tabVisibleRef={tabVisibleRef}
        />
      )}
      {ACTIVE_ANIMATION_ENGINE === 'circuit'    && (
        <CircuitEngine
          sectionIndexRef={sectionIndexRef}
          interaction={interaction}
          tabVisibleRef={tabVisibleRef}
        />
      )}
      {ACTIVE_ANIMATION_ENGINE === 'plasma'     && (
        <PlasmaEngine
          sectionIndexRef={sectionIndexRef}
          interaction={interaction}
          tabVisibleRef={tabVisibleRef}
        />
      )}
      {ACTIVE_ANIMATION_ENGINE === 'geometrix'  && (
        <SacredGeometryEngine
          sectionIndexRef={sectionIndexRef}
          interaction={interaction}
          tabVisibleRef={tabVisibleRef}
        />
      )}
      {ACTIVE_ANIMATION_ENGINE === 'blackhole'  && (
        <BlackHoleEngine
          sectionIndexRef={sectionIndexRef}
          interaction={interaction}
          tabVisibleRef={tabVisibleRef}
        />
      )}
      {ACTIVE_ANIMATION_ENGINE === 'pixelgrid'  && (
        <PixelGridEngine
          sectionIndexRef={sectionIndexRef}
          interaction={interaction}
          tabVisibleRef={tabVisibleRef}
        />
      )}
      {ACTIVE_ANIMATION_ENGINE === 'hologram'   && (
        <HologramEngine
          sectionIndexRef={sectionIndexRef}
          interaction={interaction}
          tabVisibleRef={tabVisibleRef}
        />
      )}

      {/* Domain-themed building / atlas engines */}
      {ACTIVE_ANIMATION_ENGINE === 'storyatlas' && (
        <TechStoryAtlasEngine
          scrollProgressRef={scrollProgressRef}
          sectionIndexRef={sectionIndexRef}
          interaction={interaction}
          tabVisibleRef={tabVisibleRef}
        />
      )}
      {ACTIVE_ANIMATION_ENGINE === 'architect'   && (
        <ArchitectClusterEngine
          scrollProgressRef={scrollProgressRef}
          sectionIndexRef={sectionIndexRef}
          interaction={interaction}
          tabVisibleRef={tabVisibleRef}
        />
      )}
      {ACTIVE_ANIMATION_ENGINE === 'serverhall' && (
        <DatacenterAislesEngine
          scrollProgressRef={scrollProgressRef}
          sectionIndexRef={sectionIndexRef}
          interaction={interaction}
          tabVisibleRef={tabVisibleRef}
        />
      )}
    </>
  )
}

// ─── Public component ─────────────────────────────────────────────────────────

export type StoryScrollFieldProps = {
  paused:            boolean
  scrollProgressRef: React.MutableRefObject<number>
  sectionIndexRef:   React.MutableRefObject<number>
}

export function StoryScrollField({ paused, scrollProgressRef, sectionIndexRef }: StoryScrollFieldProps) {
  const interaction = useRef<Interaction>({
    mx: 0, my: 0, cx: 0, cy: 0, clickElapsed: -99, newClick: false,
  })
  const tabVisibleRef = useRef(
    typeof document === 'undefined' ? true : document.visibilityState !== 'hidden'
  )

  useEffect(() => {
    const onVis = () => { tabVisibleRef.current = document.visibilityState !== 'hidden' }
    document.addEventListener('visibilitychange', onVis)
    return () => document.removeEventListener('visibilitychange', onVis)
  }, [])

  useEffect(() => {
    // Throttle pointermove to one update per animation frame.
    // High-DPI mice fire 120–240 events/sec; applying every one wastes CPU.
    let rafPending = false
    let pendingX = 0, pendingY = 0

    const onMove = (e: PointerEvent) => {
      pendingX = e.clientX
      pendingY = e.clientY
      if (rafPending) return
      rafPending = true
      requestAnimationFrame(() => {
        rafPending = false
        const w = window.innerWidth, h = window.innerHeight
        if (!w || !h) return
        interaction.current.mx = (pendingX / w) * 2 - 1
        interaction.current.my = -((pendingY / h) * 2 - 1)
      })
    }

    const onClick = (e: MouseEvent) => {
      const t = e.target as Element | null
      if (t?.closest('a,button,input,textarea,select,label,[role="button"]')) return
      const w = window.innerWidth, h = window.innerHeight
      interaction.current.cx = (e.clientX / w) * 2 - 1
      interaction.current.cy = -((e.clientY / h) * 2 - 1)
      interaction.current.newClick = true
      requestAnimationFrame(() => { interaction.current.newClick = false })
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('click', onClick)
    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('click', onClick)
    }
  }, [])

  if (paused) return null

  /* Portal to <body> so position:fixed is never inside a transform context */
  return createPortal(
    <div
      style={{ position: 'fixed', inset: 0, zIndex: 0, width: '100%', height: '100%', pointerEvents: 'none', overflow: 'hidden' }}
      aria-hidden
    >
      <Canvas
        style={{ display: 'block', width: '100%', height: '100%' }}
        dpr={[1, Math.min(1.2, typeof window !== 'undefined' ? window.devicePixelRatio : 1)]}
        gl={{
          alpha:              true,
          premultipliedAlpha: false,
          antialias:          false, // particles/shaders don't benefit from MSAA
          powerPreference:    'high-performance',
          stencil:            false,
          depth:              false, // all meshes use depthTest:false — no depth buffer needed
        }}
      >
        <Suspense fallback={null}>
          <Scene
            scrollProgressRef={scrollProgressRef}
            sectionIndexRef={sectionIndexRef}
            interaction={interaction}
            tabVisibleRef={tabVisibleRef}
          />
        </Suspense>
      </Canvas>
    </div>,
    document.body,
  )
}

/**
 * AnimationEngines — completely different visual effects, each reacting to scroll sections.
 *
 *  WireframeEngine   → rotating glowing 3-D wire-frame polyhedra (shape morphs per section)
 *  MatrixEngine      → classic falling digital-code rain (speed + colour shift per section)
 *  DNAEngine         → spinning double-helix tubes (scale + colour change per section)
 *  HyperspaceEngine  → warp-speed star-field — gets faster with each section
 *  LightningEngine   → electric plasma-ball — bolt count grows per section
 *
 *  TerrainEngine     → animated wireframe landscape — amplitude rises per section
 *  FluidEngine       → organic morphing lava-blob — speed increases per section
 *  CrystalsEngine    → floating crystal shards — count grows per section
 *  RibbonsEngine     → layered flowing silk ribbons — wave frequency rises per section
 *  FractalEngine     → full-screen animated Julia-set fractal — C param shifts per section
 *
 *  Awwwards-style (premium WebGL portfolios — awwwards.com):
 *  ChromabloomEngine → drifting soft blobs + chromatic aberration & vignette overlay
 *  FlowFieldEngine   → thousands of dots advected in a curling flow field (generative motion)
 *  MetropolisEngine  → instanced skyline “digital city” with additive glow boxes
 *  VoronoiGlassEngine→ animated crystalline Voronoi / frost-glass fullscreen pattern
 *  KaleidoBloomEngine→ symmetrical kaleidoscopic mirror tunnel & ring shimmer
 *
 *  Awwwards-inspired batch (premium motion / shader hero trends):
 *  ChromabloomEngine → drifting soft-light orbs + chromatic fringe + vignette + grain overlay
 *  FlowFieldEngine   → thousands of points advected by 2‑D curl flow (generative particle art)
 *  MetropolisEngine  → procedural instanced skyline / glowing “data city” blocks
 *  VoronoiGlassEngine→ animated crystalline Voronoi glass (frosted‑cell interiors)
 *  KaleidoBloomEngine→ mirrored radial kaleidoscope + tunnel noise (optic-showcase vibe)
 *
 * Section tracking uses useRef (not useState) to avoid stale-closure bugs inside useFrame.
 * Geometry/uniform changes are direct Three.js mutations — no React re-renders needed.
 */

import { useFrame } from '@react-three/fiber'
import { useMemo, useRef, useEffect, useState } from 'react'
import * as THREE from 'three'
import { activePreset } from '../../data/sceneConfig'

export type EngineProps = {
  sectionIndexRef: React.MutableRefObject<number>
  interaction:     React.MutableRefObject<{
    mx: number; my: number
    cx: number; cy: number
    clickElapsed: number; newClick: boolean
  }>
  tabVisibleRef:   React.MutableRefObject<boolean>
  /** Optional 0…1 page scroll — used for smooth, continuous motion in some engines */
  scrollProgressRef?: React.MutableRefObject<number>
}

// ─────────────────────────────────────────────────────────────────────────────
// ENGINE 1 — WIREFRAME
// Morphs to a different polyhedron each section via direct geometry swap.
// ─────────────────────────────────────────────────────────────────────────────

export function WireframeEngine({ sectionIndexRef, interaction, tabVisibleRef }: EngineProps) {
  const lsRef     = useRef<THREE.LineSegments>(null)
  const lastSec   = useRef(-1)
  const rotY      = useRef(0)
  const rotX      = useRef(0)

  const geos = useMemo(() => {
    const shapes: THREE.BufferGeometry[] = [
      new THREE.IcosahedronGeometry(1.40, 1),        // §0 – 20-face gem
      new THREE.TorusKnotGeometry(0.85, 0.26, 90, 10), // §1 – pretzel knot
      new THREE.OctahedronGeometry(1.55, 0),         // §2 – 8-face diamond
      new THREE.DodecahedronGeometry(1.30, 0),       // §3 – 12-face
      new THREE.TorusGeometry(1.10, 0.40, 14, 44),   // §4 – ring / donut
      new THREE.IcosahedronGeometry(1.20, 2),        // §5 – hi-detail sphere
    ]
    return shapes.map(s => { const w = new THREE.WireframeGeometry(s); s.dispose(); return w })
  }, [])

  // Set initial geometry imperatively (avoids JSX geometry child conflict)
  useEffect(() => {
    if (lsRef.current) lsRef.current.geometry = geos[0]
    return () => geos.forEach(g => g.dispose())
  }, [geos])

  useFrame((state, dt) => {
    const ls = lsRef.current
    if (!ls || !tabVisibleRef.current) return

    const sec = Math.min(sectionIndexRef.current, geos.length - 1)

    // Section changed → swap geometry + update colour (no React re-render needed)
    if (sec !== lastSec.current) {
      lastSec.current = sec
      ls.geometry = geos[sec]
      const c = activePreset.particleColor[sec] ?? activePreset.particleColor[0]
      ;(ls.material as THREE.LineBasicMaterial).color.setRGB(c[0], c[1], c[2])
    }

    rotY.current += dt * 0.30
    rotX.current += dt * 0.11
    ls.rotation.y = rotY.current
    ls.rotation.x = rotX.current
    ls.rotation.z = THREE.MathUtils.lerp(ls.rotation.z, interaction.current.mx * 0.16, dt * 2.0)
    ls.position.y = 0.80 + Math.sin(state.clock.elapsedTime * 0.42) * 0.14
  })

  const c0 = activePreset.particleColor[0]
  return (
    <lineSegments ref={lsRef} position={[0, 0.80, 0]}>
      {/* geometry is set imperatively in useEffect + useFrame */}
      <lineBasicMaterial
        color={new THREE.Color(c0[0], c0[1], c0[2])}
        transparent opacity={0.90}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </lineSegments>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// ENGINE 2 — MATRIX RAIN
// Speed and accent colour shift per section.
// ─────────────────────────────────────────────────────────────────────────────

const matrixVert = /* glsl */`
varying vec2 vUv;
void main() {
  vUv         = (position.xy + 1.0) * 0.5;
  gl_Position = vec4(position.xy, 0.99, 1.0);
}
`
const matrixFrag = /* glsl */`
precision highp float;
uniform float uTime;
uniform float uSpeed;   // 1.0 = normal, grows with section
uniform vec3  uColor;
varying vec2  vUv;

float h11(float n) { return fract(sin(n) * 43758.5453); }
float h21(vec2 p)  { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }

void main() {
  float COLS = 56.0;
  float ROWS = 34.0;

  vec2 cell   = floor(vUv * vec2(COLS, ROWS));
  vec2 cellUV = fract(vUv * vec2(COLS, ROWS));

  float speed  = (0.50 + h11(cell.x * 7.13 + 1.0) * 0.65) * uSpeed;
  float offset = h11(cell.x * 17.91 + 5.0);
  float headY  = fract(uTime * speed * 0.18 + offset);
  float rowN   = cell.y / ROWS;
  float dist   = rowN - headY;

  float trailLen  = 0.18 + h11(cell.x * 3.77 + 2.0) * 0.30;
  float brightness = 0.0;
  if (dist <= 0.0 && dist > -trailLen)
    brightness = pow(1.0 + dist / trailLen, 2.2);
  if (dist > -0.012 && dist < 0.022)
    brightness = 2.2;

  float charOn = step(0.28, h21(cell));
  float cx = cellUV.x, cy = cellUV.y;
  float glyph = step(0.08, min(min(cx, 1.0-cx), min(cy, 1.0-cy)));
  float flicker = step(0.90, h21(cell + floor(uTime * 4.0)));
  brightness = max(brightness, flicker * 0.55);

  float alpha = brightness * charOn * glyph;
  vec3  col   = mix(uColor, uColor * 2.5 + 0.35, smoothstep(0.0, -0.02, dist));
  gl_FragColor = vec4(col, clamp(alpha, 0.0, 1.0));
}
`

// Speed multiplier per section — rain accelerates as you scroll deeper
const MATRIX_SPEEDS = [0.8, 1.0, 1.3, 1.6, 2.0, 2.5]

export function MatrixEngine({ sectionIndexRef, tabVisibleRef }: EngineProps) {
  const matRef  = useRef<THREE.ShaderMaterial>(null)
  const lastSec = useRef(-1)

  const uniforms = useMemo(() => {
    const c = activePreset.particleColor[0]
    return {
      uTime:  { value: 0 },
      uSpeed: { value: MATRIX_SPEEDS[0] },
      uColor: { value: new THREE.Vector3(c[0], c[1], c[2]) },
    }
  }, [])

  useFrame((state) => {
    if (!matRef.current || !tabVisibleRef.current) return
    matRef.current.uniforms.uTime.value = state.clock.elapsedTime

    const sec = Math.min(sectionIndexRef.current, MATRIX_SPEEDS.length - 1)
    if (sec !== lastSec.current) {
      lastSec.current = sec
      matRef.current.uniforms.uSpeed.value = MATRIX_SPEEDS[sec]
      // Shift accent colour per section
      const c = activePreset.particleColor[sec] ?? activePreset.particleColor[0]
      matRef.current.uniforms.uColor.value.set(c[0], c[1], c[2])
    }
  })

  return (
    <mesh renderOrder={1}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={matRef}
        uniforms={uniforms}
        vertexShader={matrixVert}
        fragmentShader={matrixFrag}
        transparent
        depthTest={false}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        toneMapped={false}
      />
    </mesh>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// ENGINE 3 — DNA HELIX
// Scale shrinks / expands and colour accent shifts per section.
// ─────────────────────────────────────────────────────────────────────────────

// Scale of the helix per section (grows more dramatic as you scroll)
const DNA_SCALES = [0.75, 0.90, 1.00, 1.10, 1.20, 1.30]

export function DNAEngine({ sectionIndexRef, tabVisibleRef, interaction }: EngineProps) {
  const groupRef = useRef<THREE.Group>(null)
  const mat1Ref  = useRef<THREE.MeshBasicMaterial>(null)
  const mat2Ref  = useRef<THREE.MeshBasicMaterial>(null)
  const bpMatRef = useRef<THREE.LineBasicMaterial>(null)
  const lastSec  = useRef(-1)

  const { geo1, geo2, bpGeo } = useMemo(() => {
    const TURNS = 3.5, H = 3.4, R = 0.60, SEG = 140
    const ptA: THREE.Vector3[] = []
    const ptB: THREE.Vector3[] = []
    for (let i = 0; i <= SEG; i++) {
      const t = i / SEG
      const a = t * Math.PI * 2 * TURNS
      const y = t * H - H / 2
      ptA.push(new THREE.Vector3(R * Math.cos(a),            y, R * Math.sin(a) * 0.50))
      ptB.push(new THREE.Vector3(R * Math.cos(a + Math.PI), y, R * Math.sin(a + Math.PI) * 0.50))
    }
    const geo1 = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(ptA), 140, 0.028, 7, false)
    const geo2 = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(ptB), 140, 0.028, 7, false)
    const bp: number[] = []
    for (let i = 0; i < SEG; i += 7) {
      bp.push(ptA[i].x, ptA[i].y, ptA[i].z, ptB[i].x, ptB[i].y, ptB[i].z)
    }
    const bpGeo = new THREE.BufferGeometry()
    bpGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(bp), 3))
    return { geo1, geo2, bpGeo }
  }, [])

  useEffect(() => () => { geo1.dispose(); geo2.dispose(); bpGeo.dispose() }, [geo1, geo2, bpGeo])

  useFrame((state, dt) => {
    const g = groupRef.current
    if (!g || !tabVisibleRef.current) return

    const sec = Math.min(sectionIndexRef.current, DNA_SCALES.length - 1)
    if (sec !== lastSec.current) {
      lastSec.current = sec
      // Update colours per section
      const c  = activePreset.particleColor[sec]  ?? activePreset.particleColor[0]
      const c2 = activePreset.particleColor[(sec + 1) % activePreset.particleColor.length]
      mat1Ref.current?.color.setRGB(c[0],  c[1],  c[2])
      mat2Ref.current?.color.setRGB(c2[0], c2[1], c2[2])
      bpMatRef.current?.color.setRGB(c[0], c[1], c[2])
    }

    g.rotation.y += dt * 0.22
    // Lerp scale toward target for section
    const targetScale = DNA_SCALES[sec]
    g.scale.setScalar(THREE.MathUtils.lerp(g.scale.x, targetScale, dt * 1.2))
    g.position.y = 0.10 + Math.sin(state.clock.elapsedTime * 0.35) * 0.12
    g.rotation.z = THREE.MathUtils.lerp(g.rotation.z, interaction.current.mx * 0.10, dt * 1.5)
  })

  const c0  = activePreset.particleColor[0]
  const c1  = activePreset.particleColor[1] ?? c0
  const col0 = new THREE.Color(c0[0], c0[1], c0[2])
  const col1 = new THREE.Color(c1[0], c1[1], c1[2])

  return (
    <group ref={groupRef} position={[0, 0.10, 0]}>
      <mesh geometry={geo1}>
        <meshBasicMaterial ref={mat1Ref} color={col0} transparent opacity={0.92}
          blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>
      <mesh geometry={geo2}>
        <meshBasicMaterial ref={mat2Ref} color={col1} transparent opacity={0.92}
          blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>
      <lineSegments geometry={bpGeo}>
        <lineBasicMaterial ref={bpMatRef} color={col0} transparent opacity={0.50}
          blending={THREE.AdditiveBlending} depthWrite={false} />
      </lineSegments>
    </group>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// ENGINE 4 — HYPERSPACE
// Star speed increases dramatically with each section (slow drift → full warp).
// ─────────────────────────────────────────────────────────────────────────────

const hypVert = /* glsl */`
attribute float aBase;     // base speed
uniform   float uMult;     // section speed multiplier
varying   float vBright;
void main() {
  float t     = clamp(1.0 - (-position.z / 55.0), 0.0, 1.0);
  vBright     = t * t;
  vec4 mv     = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = clamp(1.5 + t * 14.0, 1.0, 18.0);
}
`
const hypFrag = /* glsl */`
precision highp float;
uniform vec3  uColor;
varying float vBright;
void main() {
  vec2  c = gl_PointCoord - 0.5;
  float d = length(c) * 2.0;
  if (d > 1.0) discard;
  float a = (1.0 - smoothstep(0.0, 0.8, d)) * vBright;
  gl_FragColor = vec4(mix(uColor, vec3(1.0), vBright * 0.5), a);
}
`

// Speed multiplier per section — dramatic ramp-up
const WARP_MULTS = [1.0, 1.6, 2.5, 3.8, 5.5, 8.0]

export function HyperspaceEngine({ sectionIndexRef, interaction, tabVisibleRef }: EngineProps) {
  const ptRef      = useRef<THREE.Points>(null)
  const lastSec    = useRef(-1)
  const speedMultRef = useRef(WARP_MULTS[0])

  const N = 3500
  const { geo, spdArr } = useMemo(() => {
    const pos = new Float32Array(N * 3)
    const spd = new Float32Array(N)
    for (let i = 0; i < N; i++) {
      const a = Math.random() * Math.PI * 2
      const r = 0.4 + Math.random() * 5.5
      pos[i*3]   = r * Math.cos(a)
      pos[i*3+1] = r * Math.sin(a) * 0.60
      pos[i*3+2] = -(5 + Math.random() * 60)
      spd[i] = 14 + Math.random() * 22
    }
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    g.setAttribute('aBase',    new THREE.BufferAttribute(spd, 1))
    return { geo: g, spdArr: spd }
  }, [])

  useEffect(() => () => geo.dispose(), [geo])

  const uniforms = useMemo(() => {
    const c = activePreset.particleColor[0]
    return {
      uColor: { value: new THREE.Vector3(c[0], c[1], c[2]) },
      uMult:  { value: WARP_MULTS[0] },
    }
  }, [])

  useFrame((_, dt) => {
    const pts = ptRef.current
    if (!pts || !tabVisibleRef.current) return

    const sec = Math.min(sectionIndexRef.current, WARP_MULTS.length - 1)
    if (sec !== lastSec.current) {
      lastSec.current = sec
      // Smoothly lerp speed multiplier in the animation loop below
      speedMultRef.current = WARP_MULTS[sec]
      // Colour shift
      const c = activePreset.particleColor[sec] ?? activePreset.particleColor[0]
      uniforms.uColor.value.set(c[0], c[1], c[2])
    }

    const attr = pts.geometry.attributes.position as THREE.BufferAttribute
    const arr  = attr.array as Float32Array
    const mult = speedMultRef.current
    for (let i = 0; i < N; i++) {
      arr[i*3+2] += spdArr[i] * mult * dt
      if (arr[i*3+2] > 7) {
        const a = Math.random() * Math.PI * 2
        const r = 0.4 + Math.random() * 5.5
        arr[i*3]   = r * Math.cos(a)
        arr[i*3+1] = r * Math.sin(a) * 0.60
        arr[i*3+2] = -60 + Math.random() * 8
      }
    }
    attr.needsUpdate = true

    pts.rotation.z = THREE.MathUtils.lerp(pts.rotation.z, interaction.current.mx * 0.10, dt * 1.4)
    pts.rotation.x = THREE.MathUtils.lerp(pts.rotation.x, interaction.current.my * 0.06, dt * 1.4)
  })

  return (
    <points ref={ptRef} geometry={geo} renderOrder={1}>
      <shaderMaterial
        uniforms={uniforms}
        vertexShader={hypVert}
        fragmentShader={hypFrag}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        toneMapped={false}
      />
    </points>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// ENGINE 5 — LIGHTNING
// Bolt count grows per section; arcs are forced to regenerate on section change.
// ─────────────────────────────────────────────────────────────────────────────

function bolt(
  a: THREE.Vector3, b: THREE.Vector3,
  pts: number[], depth: number, spread: number,
) {
  if (depth <= 0) { pts.push(a.x, a.y, a.z, b.x, b.y, b.z); return }
  const m = a.clone().lerp(b, 0.5)
  m.x += (Math.random() - 0.5) * spread
  m.y += (Math.random() - 0.5) * spread
  m.z += (Math.random() - 0.5) * spread * 0.45
  bolt(a, m, pts, depth - 1, spread * 0.55)
  bolt(m, b, pts, depth - 1, spread * 0.55)
  if (Math.random() < 0.28 && depth > 1) {
    const br = new THREE.Vector3(
      m.x + (Math.random() - 0.5) * spread * 1.3,
      m.y + (Math.random() - 0.5) * spread * 0.9,
      m.z + (Math.random() - 0.5) * spread * 0.4,
    )
    bolt(m, br, pts, depth - 2, spread * 0.42)
  }
}

// Number of bolts per section (starts sparse, fills the screen by §5)
const BOLT_COUNTS = [4, 5, 6, 8, 10, 12]

function buildLightningGeo(numBolts: number): THREE.BufferGeometry {
  const pts: number[] = []
  for (let i = 0; i < numBolts; i++) {
    const a = (i / numBolts) * Math.PI * 2
    const r = 1.45 + Math.random() * 0.65
    const end = new THREE.Vector3(
      Math.cos(a) * r,
      Math.sin(a) * (0.90 + Math.random() * 0.40),
      (Math.random() - 0.5) * 0.55,
    )
    bolt(new THREE.Vector3(0, 0, 0), end, pts, 4, 0.38)
  }
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(pts), 3))
  return g
}

export function LightningEngine({ sectionIndexRef, tabVisibleRef, interaction }: EngineProps) {
  const groupRef  = useRef<THREE.Group>(null)
  const lsRef     = useRef<THREE.LineSegments>(null)
  const matRef    = useRef<THREE.LineBasicMaterial>(null)
  const coreRef   = useRef<THREE.MeshBasicMaterial>(null)
  const lastGen   = useRef(0)
  const lastSec   = useRef(-1)
  const REGEN_INT = 1.80  // seconds between normal regenerations

  const [geo, setGeo] = useState<THREE.BufferGeometry>(() => buildLightningGeo(BOLT_COUNTS[0]))

  useFrame((state, dt) => {
    if (!tabVisibleRef.current) return

    const sec = Math.min(sectionIndexRef.current, BOLT_COUNTS.length - 1)

    // Section changed → immediate regen with new bolt count + colour update
    if (sec !== lastSec.current) {
      lastSec.current = sec
      lastGen.current = state.clock.elapsedTime  // reset timer so normal regen doesn't fire too soon
      const next = buildLightningGeo(BOLT_COUNTS[sec])
      setGeo(prev => { prev.dispose(); return next })
      const c = activePreset.particleColor[sec] ?? activePreset.particleColor[0]
      matRef.current?.color.setRGB(c[0], c[1], c[2])
      coreRef.current?.color.setRGB(
        Math.min(1, c[0] * 1.5),
        Math.min(1, c[1] * 1.5),
        Math.min(1, c[2] * 1.5),
      )
    }

    // Periodic crackle re-generation
    if (state.clock.elapsedTime - lastGen.current > REGEN_INT) {
      lastGen.current = state.clock.elapsedTime
      const next = buildLightningGeo(BOLT_COUNTS[sec])
      setGeo(prev => { prev.dispose(); return next })
    }

    if (groupRef.current) {
      groupRef.current.position.y = 0.80 + Math.sin(state.clock.elapsedTime * 0.38) * 0.12
      groupRef.current.rotation.y += dt * 0.08
      groupRef.current.rotation.z = THREE.MathUtils.lerp(
        groupRef.current.rotation.z, interaction.current.mx * 0.12, dt * 1.6,
      )
    }
  })

  useEffect(() => () => geo.dispose(), [geo])

  const c0    = activePreset.particleColor[0]
  const color = new THREE.Color(c0[0], c0[1], c0[2])
  const coreColor = new THREE.Color(
    Math.min(1, c0[0] * 1.5),
    Math.min(1, c0[1] * 1.5),
    Math.min(1, c0[2] * 1.5),
  )

  return (
    <group ref={groupRef} position={[0, 0.80, 0]}>
      <mesh>
        <sphereGeometry args={[0.13, 14, 10]} />
        <meshBasicMaterial ref={coreRef} color={coreColor} transparent opacity={0.95}
          blending={THREE.AdditiveBlending} />
      </mesh>
      <mesh rotation={[Math.PI/2, 0, 0]}>
        <torusGeometry args={[0.28, 0.025, 8, 36]} />
        <meshBasicMaterial color={color} transparent opacity={0.55}
          blending={THREE.AdditiveBlending} />
      </mesh>
      <lineSegments ref={lsRef} geometry={geo}>
        <lineBasicMaterial ref={matRef} color={color} transparent opacity={0.85}
          blending={THREE.AdditiveBlending} depthWrite={false} />
      </lineSegments>
    </group>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// ENGINE 6 — TERRAIN
// Animated wireframe landscape generated from noise.
// Flat at §0, becomes dramatic mountain peaks by §5.
// Inspired by awwwards WebGL terrain aesthetics.
// ─────────────────────────────────────────────────────────────────────────────

const terrainVert = /* glsl */`
uniform float uTime;
uniform float uAmp;
varying float vH;
varying vec2  vUv2;

float h22(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float n2(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(h22(i), h22(i+vec2(1,0)), f.x),
             mix(h22(i+vec2(0,1)), h22(i+vec2(1,1)), f.x), f.y);
}
float fbm(vec2 p) {
  float v = 0.0;
  v += 0.500 * n2(p); p *= 2.08;
  v += 0.250 * n2(p); p *= 2.08;
  v += 0.125 * n2(p); p *= 2.08;
  v += 0.062 * n2(p); p *= 2.08;
  v += 0.031 * n2(p);
  return v;
}

void main() {
  vUv2       = uv;
  vec2 st    = position.xz * 0.36 + uTime * vec2(0.014, 0.009);
  float h    = (fbm(st) - 0.46) * 2.0 * uAmp;
  vH         = h;
  vec3 disp  = position + vec3(0.0, h, 0.0);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(disp, 1.0);
}
`
const terrainFrag = /* glsl */`
precision highp float;
uniform vec3  uColLow;
uniform vec3  uColHigh;
varying float vH;
varying vec2  vUv2;
void main() {
  float t   = clamp(vH * 0.55 + 0.5, 0.0, 1.0);
  vec3  col = mix(uColLow, uColHigh, t);
  float fog = clamp(length(vUv2 - 0.5) * 1.9, 0.0, 1.0);
  fog       = fog * fog;
  col       = mix(col, vec3(0.0), fog * 0.90);
  gl_FragColor = vec4(col, 1.0 - fog * 0.65);
}
`

const TERRAIN_AMPS = [0.45, 0.70, 0.95, 1.30, 1.70, 2.20]

export function TerrainEngine({ sectionIndexRef, tabVisibleRef }: EngineProps) {
  const matRef  = useRef<THREE.ShaderMaterial>(null)
  const lastSec = useRef(-1)

  const uniforms = useMemo(() => {
    const c  = activePreset.particleColor[0]
    const c2 = activePreset.particleColor[1] ?? c
    return {
      uTime:    { value: 0 },
      uAmp:     { value: TERRAIN_AMPS[0] },
      uColLow:  { value: new THREE.Vector3(c[0]  * 0.35, c[1]  * 0.35, c[2]  * 0.35) },
      uColHigh: { value: new THREE.Vector3(c2[0], c2[1], c2[2]) },
    }
  }, [])

  useFrame((state) => {
    if (!matRef.current || !tabVisibleRef.current) return
    matRef.current.uniforms.uTime.value = state.clock.elapsedTime

    const sec = Math.min(sectionIndexRef.current, TERRAIN_AMPS.length - 1)
    if (sec !== lastSec.current) {
      lastSec.current = sec
      matRef.current.uniforms.uAmp.value = TERRAIN_AMPS[sec]
      const c  = activePreset.particleColor[sec]  ?? activePreset.particleColor[0]
      const c2 = activePreset.particleColor[(sec + 1) % activePreset.particleColor.length]
      matRef.current.uniforms.uColLow.value.set(c[0] * 0.35, c[1] * 0.35, c[2] * 0.35)
      matRef.current.uniforms.uColHigh.value.set(c2[0], c2[1], c2[2])
    }
  })

  return (
    <mesh rotation={[-Math.PI * 0.36, 0, 0]} position={[0, -0.8, -1]}>
      <planeGeometry args={[20, 20, 72, 72]} />
      <shaderMaterial
        ref={matRef}
        uniforms={uniforms}
        vertexShader={terrainVert}
        fragmentShader={terrainFrag}
        wireframe
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        side={THREE.DoubleSide}
        toneMapped={false}
      />
    </mesh>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// ENGINE 7 — FLUID BLOB
// Organic morphing sphere — looks like liquid metal / lava lamp / alien life.
// Vertex-shader multi-frequency displacement. Iridescent fresnel fragment shader.
// ─────────────────────────────────────────────────────────────────────────────

const fluidVert = /* glsl */`
uniform float uTime;
uniform float uSpeed;
varying vec3  vNorm;
varying float vDisp;

void main() {
  float t = uTime * uSpeed;
  vec3 n  = normalize(position);

  float d =
    sin(n.x * 3.2 + t * 1.10) * 0.18 +
    sin(n.y * 2.8 + t * 0.90) * 0.16 +
    sin(n.z * 3.5 + t * 1.30) * 0.13 +
    sin((n.x + n.y) * 4.5 + t * 0.70) * 0.10 +
    sin((n.y + n.z) * 5.8 + t * 1.50) * 0.07 +
    sin((n.x + n.z) * 6.2 + t * 0.55) * 0.04;

  vDisp = d;
  vNorm = normal;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position + n * d, 1.0);
}
`
const fluidFrag = /* glsl */`
precision highp float;
uniform vec3  uColA;
uniform vec3  uColB;
varying vec3  vNorm;
varying float vDisp;
void main() {
  float t       = clamp(vDisp * 2.5 + 0.5, 0.0, 1.0);
  vec3  col     = mix(uColA, uColB, t);
  float fresnel = pow(1.0 - abs(dot(normalize(vNorm), vec3(0.0, 0.0, 1.0))), 3.0);
  col          += fresnel * uColB * 1.6;
  gl_FragColor  = vec4(col, 0.88 + fresnel * 0.12);
}
`

const FLUID_SPEEDS = [0.50, 0.70, 0.92, 1.18, 1.50, 1.88]

export function FluidEngine({ sectionIndexRef, tabVisibleRef, interaction }: EngineProps) {
  const meshRef = useRef<THREE.Mesh>(null)
  const matRef  = useRef<THREE.ShaderMaterial>(null)
  const lastSec = useRef(-1)

  const uniforms = useMemo(() => {
    const c  = activePreset.particleColor[0]
    const c2 = activePreset.particleColor[1] ?? c
    return {
      uTime:  { value: 0 },
      uSpeed: { value: FLUID_SPEEDS[0] },
      uColA:  { value: new THREE.Vector3(c[0]  * 0.5, c[1]  * 0.5, c[2]  * 0.5) },
      uColB:  { value: new THREE.Vector3(c2[0], c2[1], c2[2]) },
    }
  }, [])

  useFrame((state, dt) => {
    const m = meshRef.current
    if (!m || !tabVisibleRef.current) return
    matRef.current!.uniforms.uTime.value = state.clock.elapsedTime

    const sec = Math.min(sectionIndexRef.current, FLUID_SPEEDS.length - 1)
    if (sec !== lastSec.current) {
      lastSec.current = sec
      matRef.current!.uniforms.uSpeed.value = FLUID_SPEEDS[sec]
      const c  = activePreset.particleColor[sec]  ?? activePreset.particleColor[0]
      const c2 = activePreset.particleColor[(sec + 1) % activePreset.particleColor.length]
      matRef.current!.uniforms.uColA.value.set(c[0] * 0.5, c[1] * 0.5, c[2] * 0.5)
      matRef.current!.uniforms.uColB.value.set(c2[0], c2[1], c2[2])
    }

    m.rotation.y += dt * 0.12
    m.position.y  = 0.80 + Math.sin(state.clock.elapsedTime * 0.38) * 0.14
    m.rotation.z  = THREE.MathUtils.lerp(m.rotation.z, interaction.current.mx * 0.22, dt * 1.5)
  })

  return (
    <mesh ref={meshRef} position={[0, 0.80, 0]}>
      <sphereGeometry args={[1.20, 80, 60]} />
      <shaderMaterial
        ref={matRef}
        uniforms={uniforms}
        vertexShader={fluidVert}
        fragmentShader={fluidFrag}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        side={THREE.DoubleSide}
        toneMapped={false}
      />
    </mesh>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// ENGINE 8 — CRYSTALS
// Floating gem / crystal shards scattered through the scene.
// Crystal count grows from 8 → 22 as you scroll.
// ─────────────────────────────────────────────────────────────────────────────

const CRYSTAL_COUNT_PER_SEC = [8, 10, 12, 15, 18, 22]
const MAX_CRYSTALS = 22

type CrystalDatum = {
  pos:      THREE.Vector3
  scale:    number
  rotX:     number
  rotY:     number
  rotZ:     number
  phase:    number
  fAmp:     number
  fFreq:    number
  wire:     boolean
}

export function CrystalsEngine({ sectionIndexRef, tabVisibleRef, interaction }: EngineProps) {
  const groupRef = useRef<THREE.Group>(null)
  const lastSec  = useRef(-1)

  const data = useMemo<CrystalDatum[]>(() =>
    Array.from({ length: MAX_CRYSTALS }, () => ({
      pos:   new THREE.Vector3(
        (Math.random() - 0.5) * 5.5,
        (Math.random() - 0.5) * 3.0 + 0.50,
        (Math.random() - 0.5) * 2.5 - 0.5,
      ),
      scale: 0.12 + Math.random() * 0.34,
      rotX:  (Math.random() - 0.5) * 0.90,
      rotY:  (Math.random() - 0.5) * 1.30,
      rotZ:  (Math.random() - 0.5) * 0.60,
      phase: Math.random() * Math.PI * 2,
      fAmp:  0.04 + Math.random() * 0.10,
      fFreq: 0.30 + Math.random() * 0.50,
      wire:  Math.random() < 0.40,          // 40 % are wireframe overlays
    })),
  [])

  useFrame((state, dt) => {
    const g = groupRef.current
    if (!g || !tabVisibleRef.current) return

    const sec     = Math.min(sectionIndexRef.current, CRYSTAL_COUNT_PER_SEC.length - 1)
    const visible = CRYSTAL_COUNT_PER_SEC[sec]

    g.children.forEach((child, i) => {
      child.visible = i < visible
      if (!child.visible) return
      const d = data[i]
      child.rotation.x += d.rotX * dt
      child.rotation.y += d.rotY * dt
      child.rotation.z += d.rotZ * dt
      child.position.y  = d.pos.y + Math.sin(state.clock.elapsedTime * d.fFreq + d.phase) * d.fAmp
    })

    g.rotation.z = THREE.MathUtils.lerp(g.rotation.z, interaction.current.mx * 0.10, dt * 1.5)

    if (sec !== lastSec.current) {
      lastSec.current = sec
      const c = activePreset.particleColor[sec] ?? activePreset.particleColor[0]
      const col = new THREE.Color(c[0], c[1], c[2])
      g.children.forEach(child => {
        if (child instanceof THREE.Mesh)
          (child.material as THREE.MeshBasicMaterial).color.copy(col)
      })
    }
  })

  const c0  = activePreset.particleColor[0]
  const col = new THREE.Color(c0[0], c0[1], c0[2])

  return (
    <group ref={groupRef}>
      {data.map((d, i) => (
        <mesh key={i} position={d.pos} scale={d.scale} visible={i < CRYSTAL_COUNT_PER_SEC[0]}>
          <octahedronGeometry args={[1, 0]} />
          <meshBasicMaterial
            color={col}
            transparent opacity={d.wire ? 0.90 : 0.55}
            wireframe={d.wire}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>
      ))}
    </group>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// ENGINE 9 — RIBBONS
// Layered flowing silk / aurora ribbons animated entirely in the vertex shader.
// Wave frequency climbs with each scroll section.
// ─────────────────────────────────────────────────────────────────────────────

const ribbonVert = /* glsl */`
uniform float uTime;
uniform float uPhase;
uniform float uFreq;
uniform float uAmp;
uniform float uYBase;   // vertical centre of this ribbon strip

void main() {
  float t    = position.x * 0.5 + 0.5;         // 0..1 along ribbon length
  float wave = sin(6.28318 * uFreq * t + uPhase + uTime * 0.80) * uAmp;
  float wavZ = cos(3.14159 * uFreq * t + uPhase * 0.70 + uTime * 0.55) * uAmp * 0.32;
  vec3  pos  = vec3(
    position.x * 4.6,
    uYBase + position.y + wave,
    wavZ
  );
  gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
}
`
const ribbonFrag = /* glsl */`
precision highp float;
uniform vec3  uColor;
uniform float uOpacity;
void main() { gl_FragColor = vec4(uColor, uOpacity); }
`

type RibbonDef = { y: number; phase: number; baseFreq: number; baseAmp: number }
const RIBBON_DEFS: RibbonDef[] = [
  { y: -1.30, phase: 0.00, baseFreq: 1.0, baseAmp: 0.62 },
  { y: -0.75, phase: 1.25, baseFreq: 1.3, baseAmp: 0.50 },
  { y: -0.20, phase: 0.80, baseFreq: 0.8, baseAmp: 0.72 },
  { y:  0.35, phase: 2.10, baseFreq: 1.5, baseAmp: 0.45 },
  { y:  0.90, phase: 1.60, baseFreq: 1.1, baseAmp: 0.56 },
  { y:  1.45, phase: 0.40, baseFreq: 0.9, baseAmp: 0.66 },
  { y:  2.00, phase: 2.80, baseFreq: 1.4, baseAmp: 0.48 },
  { y:  2.55, phase: 1.90, baseFreq: 1.2, baseAmp: 0.54 },
]

// Frequency multiplier and amplitude multiplier per section
const RIB_FREQ_MULT = [0.65, 0.85, 1.00, 1.25, 1.55, 1.90]
const RIB_AMP_MULT  = [0.80, 0.90, 1.00, 1.12, 1.25, 1.40]

export function RibbonsEngine({ sectionIndexRef, tabVisibleRef }: EngineProps) {
  // Shared time and colour uniforms — ONE object, referenced by all 8 materials
  const uTime  = useRef({ value: 0 })
  const uColor = useRef({ value: new THREE.Vector3(...activePreset.particleColor[0]) })
  const lastSec = useRef(-1)

  // Per-ribbon uniform sets (freq & amp are individual, time & colour are shared)
  const ribUniforms = useMemo(() =>
    RIBBON_DEFS.map(r => ({
      uTime:    uTime.current,
      uColor:   uColor.current,
      uPhase:   { value: r.phase },
      uFreq:    { value: r.baseFreq * RIB_FREQ_MULT[0] },
      uAmp:     { value: r.baseAmp  * RIB_AMP_MULT[0]  },
      uYBase:   { value: r.y },
      uOpacity: { value: 0.68 },
    })),
  [])

  useFrame((state) => {
    if (!tabVisibleRef.current) return
    uTime.current.value = state.clock.elapsedTime

    const sec = Math.min(sectionIndexRef.current, RIB_FREQ_MULT.length - 1)
    if (sec !== lastSec.current) {
      lastSec.current = sec
      const c = activePreset.particleColor[sec] ?? activePreset.particleColor[0]
      uColor.current.value.set(c[0], c[1], c[2])
      ribUniforms.forEach((u, i) => {
        u.uFreq.value = RIBBON_DEFS[i].baseFreq * RIB_FREQ_MULT[sec]
        u.uAmp.value  = RIBBON_DEFS[i].baseAmp  * RIB_AMP_MULT[sec]
      })
    }
  })

  return (
    <group>
      {RIBBON_DEFS.map((_, i) => (
        <mesh key={i}>
          <planeGeometry args={[2.0, 0.07, 64, 2]} />
          <shaderMaterial
            uniforms={ribUniforms[i]}
            vertexShader={ribbonVert}
            fragmentShader={ribbonFrag}
            transparent
            depthWrite={false}
            blending={THREE.AdditiveBlending}
            side={THREE.DoubleSide}
            toneMapped={false}
          />
        </mesh>
      ))}
    </group>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// ENGINE 10 — FRACTAL (Julia set)
// Full-screen animated Julia-set fractal rendered entirely in a fragment shader.
// Each section shifts to a different C parameter, revealing a new fractal shape.
// Inspired by WebGL fractal art seen on awwwards.com premium sites.
// ─────────────────────────────────────────────────────────────────────────────

const fractalVert = /* glsl */`
varying vec2 vUv;
void main() {
  vUv         = (position.xy + 1.0) * 0.5;
  gl_Position = vec4(position.xy, 0.99, 1.0);
}
`
const fractalFrag = /* glsl */`
precision highp float;
uniform float uTime;
uniform vec2  uC;       // Julia-set C parameter
uniform float uZoom;    // zoom level (increases with section)
uniform vec3  uColA;
uniform vec3  uColB;
uniform vec3  uColC;
varying vec2  vUv;

void main() {
  /* Map UV to complex plane, apply zoom */
  vec2 z = (vUv - 0.5) * (3.20 / uZoom);
  z.y   *= -1.0;

  /* Animate C with a tiny orbit so it never looks static */
  vec2 c = uC + vec2(cos(uTime * 0.07) * 0.006, sin(uTime * 0.07) * 0.006);

  float maxIter = 88.0;
  float iter    = 0.0;
  for (int i = 0; i < 88; i++) {
    if (dot(z, z) > 4.0) break;
    z     = vec2(z.x*z.x - z.y*z.y + c.x, 2.0*z.x*z.y + c.y);
    iter += 1.0;
  }

  /* Inside the set — very dark background */
  if (iter >= maxIter - 1.0) {
    gl_FragColor = vec4(uColA * 0.08, 1.0);
    return;
  }

  /* Smooth colouring (Hubbard-Douady potential) */
  float zLen    = max(1.001, length(z));
  float smooth_i = iter + 1.0 - log2(log2(zLen));
  float t       = clamp(smooth_i / maxIter, 0.0, 1.0);

  /* Three-band colour gradient */
  vec3 col;
  if (t < 0.5)  col = mix(uColA, uColB, t * 2.0);
  else          col = mix(uColB, uColC, (t - 0.5) * 2.0);

  /* Slight glow at fractal edge */
  float edge = 1.0 - clamp(abs(iter - maxIter * 0.15) / (maxIter * 0.10), 0.0, 1.0);
  col += uColC * edge * 0.35;

  gl_FragColor = vec4(col, 0.96);
}
`

// Famous Julia-set C values — each gives a totally different shape
const FRACTAL_PARAMS: [number, number][] = [
  [-0.700,  0.270],  // §0 — classic spiraling arms
  [ 0.355,  0.355],  // §1 — symmetric cauliflower tree
  [-0.540,  0.540],  // §2 — dendritic branches
  [ 0.285,  0.010],  // §3 — rabbit / Douady ears
  [-0.620,  0.440],  // §4 — amoeba / sea-creature
  [-0.400,  0.600],  // §5 — snowflake arcs
]
const FRACTAL_ZOOMS = [1.0, 1.08, 1.18, 1.28, 1.40, 1.55]

export function FractalEngine({ sectionIndexRef, tabVisibleRef }: EngineProps) {
  const matRef   = useRef<THREE.ShaderMaterial>(null)
  const lastSec  = useRef(-1)
  // Lerp C toward target smoothly
  const cCurrent = useRef(new THREE.Vector2(...FRACTAL_PARAMS[0]))
  const cTarget  = useRef(new THREE.Vector2(...FRACTAL_PARAMS[0]))

  const uniforms = useMemo(() => {
    const c  = activePreset.particleColor[0]
    const c2 = activePreset.particleColor[2] ?? activePreset.particleColor[0]
    const c3 = activePreset.particleColor[4] ?? activePreset.particleColor[0]
    return {
      uTime:  { value: 0 },
      uC:     { value: cCurrent.current },
      uZoom:  { value: FRACTAL_ZOOMS[0] },
      uColA:  { value: new THREE.Vector3(c[0],  c[1],  c[2])  },
      uColB:  { value: new THREE.Vector3(c2[0], c2[1], c2[2]) },
      uColC:  { value: new THREE.Vector3(c3[0], c3[1], c3[2]) },
    }
  }, [])

  useFrame((state, dt) => {
    if (!matRef.current || !tabVisibleRef.current) return
    matRef.current.uniforms.uTime.value = state.clock.elapsedTime

    const sec = Math.min(sectionIndexRef.current, FRACTAL_PARAMS.length - 1)
    if (sec !== lastSec.current) {
      lastSec.current = sec
      cTarget.current.set(...FRACTAL_PARAMS[sec])
      matRef.current.uniforms.uZoom.value = FRACTAL_ZOOMS[sec]
      const c  = activePreset.particleColor[sec] ?? activePreset.particleColor[0]
      const c2 = activePreset.particleColor[(sec + 2) % activePreset.particleColor.length]
      const c3 = activePreset.particleColor[(sec + 4) % activePreset.particleColor.length]
      matRef.current.uniforms.uColA.value.set(c[0],  c[1],  c[2])
      matRef.current.uniforms.uColB.value.set(c2[0], c2[1], c2[2])
      matRef.current.uniforms.uColC.value.set(c3[0], c3[1], c3[2])
    }

    // Smoothly interpolate C toward target (gives cinematic morph between sections)
    cCurrent.current.lerp(cTarget.current, dt * 0.80)
    matRef.current.uniforms.uC.value.copy(cCurrent.current)
  })

  return (
    <mesh renderOrder={1}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={matRef}
        uniforms={uniforms}
        vertexShader={fractalVert}
        fragmentShader={fractalFrag}
        transparent
        depthTest={false}
        depthWrite={false}
        toneMapped={false}
      />
    </mesh>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// ENGINE 11 — CHROMA BLOOM (cinematic HUD overlay — soft blobs + aberration edge)
// Full-screen translucent layer; keeps ocean readable at low‑mid strength per section.
// ─────────────────────────────────────────────────────────────────────────────

const chromabloomVert = /* glsl */`
varying vec2 vUv;
void main() {
  vUv         = (position.xy + 1.0) * 0.5;
  gl_Position = vec4(position.xy, 0.997, 1.0);
}
`
const chromabloomFrag = /* glsl */`
precision highp float;
uniform float uTime;
uniform float uChroma;
uniform vec3  uCol;
uniform vec2  uMouse;
varying vec2  vUv;

float blobs(vec2 p) {
  float b = 0.0;
  b += exp(-distance(p, vec2(0.32 + sin(uTime*0.31)*0.07, 0.44 + cos(uTime*0.27)*0.08)) * 13.5);
  b += exp(-distance(p, vec2(0.68 + cos(uTime*0.24)*0.09, 0.36 + sin(uTime*0.36)*0.06)) * 14.2);
  b += exp(-distance(p, vec2(0.48 + sin(uTime*0.21)*0.11, 0.66 + cos(uTime*0.29)*0.07)) * 11.8);
  b += exp(-distance(p, vec2(0.22 + cos(uTime*0.34)*0.05, 0.62)) * 16.5);
  return clamp(b * 1.85, 0.0, 1.55);
}

void main() {
  vec2 uv = vUv + uMouse * 0.05;
  float vig = smoothstep(0.92, 0.42, max(abs(uv.x - 0.5), abs(uv.y - 0.5)) * 1.18);
  vec2 ctr = normalize(vUv - vec2(0.503)) * uChroma * 0.028;

  vec2 pR = uv + ctr * vec2( 1.0, -0.3);
  vec2 pG = uv;
  vec2 pB = uv - ctr * vec2( 0.85, -0.2);

  float rv = blobs(pR) * vig;
  float gv = blobs(pG) * vig;
  float bv = blobs(pB) * vig;

  float grain = fract(sin(dot(vUv.xy * vec2(uTime + 413.7, uTime + 919.3), vec2(12.9898, 78.233))) * 43758.5453);
  grain = (grain - 0.5) * 0.038;

  vec3 col = vec3(rv + grain, gv * 1.015 + grain * 0.5, bv + grain) * uCol;
  float lum = rv + gv + bv;
  float alpha = clamp(lum * 0.42, 0.0, 0.92);
  gl_FragColor = vec4(col * 1.06, alpha);
}
`

const CHROMA_SECTION = [0.45, 0.58, 0.74, 0.90, 1.06, 1.22]

export function ChromabloomEngine({ sectionIndexRef, tabVisibleRef, interaction }: EngineProps) {
  const matRef      = useRef<THREE.ShaderMaterial>(null)
  const mouseSmooth = useRef(new THREE.Vector2(0, 0))
  const lastSec     = useRef(-1)

  const uniforms = useMemo(() => {
    const c = activePreset.particleColor[0]
    return {
      uTime:   { value: 0 },
      uChroma: { value: CHROMA_SECTION[0] },
      uCol:    { value: new THREE.Vector3(c[0] * 1.1, c[1] * 1.05, c[2] * 1.15) },
      uMouse:  { value: new THREE.Vector2(0, 0) },
    }
  }, [])

  useFrame((state, dt) => {
    if (!matRef.current || !tabVisibleRef.current) return
    matRef.current.uniforms.uTime.value = state.clock.elapsedTime
    mouseSmooth.current.x = THREE.MathUtils.lerp(mouseSmooth.current.x, interaction.current.mx, dt * 2.8)
    mouseSmooth.current.y = THREE.MathUtils.lerp(mouseSmooth.current.y, interaction.current.my, dt * 2.8)
    matRef.current.uniforms.uMouse.value.copy(mouseSmooth.current)

    const sec = Math.min(sectionIndexRef.current, CHROMA_SECTION.length - 1)
    if (sec !== lastSec.current) {
      lastSec.current = sec
      matRef.current.uniforms.uChroma.value = CHROMA_SECTION[sec]
      const cx = activePreset.particleColor[sec] ?? activePreset.particleColor[0]
      matRef.current.uniforms.uCol.value.set(cx[0] * 1.1, cx[1] * 1.05, cx[2] * 1.15)
    }
  })

  return (
    <mesh renderOrder={2}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={matRef}
        uniforms={uniforms}
        vertexShader={chromabloomVert}
        fragmentShader={chromabloomFrag}
        transparent
        depthTest={false}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        toneMapped={false}
      />
    </mesh>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// ENGINE 12 — FLOW FIELD — curl‑noise advected particle cloud (generative motion)
// ─────────────────────────────────────────────────────────────────────────────

function flowScalar(x: number, y: number, t: number): number {
  return Math.sin(0.18 * x + 0.9 * t)
    * Math.cos(0.16 * y - 0.55 * t)
    + Math.sin(0.05 * x * x + 0.04 * y * y + 0.72 * t) * 0.55
}

function curlFlow(x: number, y: number, t: number, eps: number): [number, number] {
  const dy = (flowScalar(x, y + eps, t) - flowScalar(x, y - eps, t)) / (2 * eps)
  const dx = (flowScalar(x + eps, y, t) - flowScalar(x - eps, y, t)) / (2 * eps)
  return [-dy, dx]
}

const FLOW_SPEED = [28, 38, 50, 64, 80, 98]
const FLOW_COUNT = 1500
const FLOW_POINT_PIXEL = typeof window !== 'undefined' ? Math.min(window.devicePixelRatio * 2.8, 4.8) : 3

export function FlowFieldEngine({ sectionIndexRef, interaction, tabVisibleRef }: EngineProps) {
  const ptsRef  = useRef<THREE.Points>(null)
  const matRef  = useRef<THREE.PointsMaterial>(null)
  const lastSec = useRef(-1)
  const spdRef  = useRef(FLOW_SPEED[0])

  const { geo, pos } = useMemo(() => {
    const positions = new Float32Array(FLOW_COUNT * 3)
    for (let i = 0; i < FLOW_COUNT; i++) {
      positions[i * 3]     = (Math.random() - 0.5) * 9.6
      positions[i * 3 + 1] = (Math.random() - 0.5) * 5.2 + 0.35
      positions[i * 3 + 2] = (Math.random() - 0.5) * 3.8
    }
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    return { geo: g, pos: positions }
  }, [])

  useEffect(() => () => geo.dispose(), [geo])

  useFrame((state, dt) => {
    const mesh = ptsRef.current
    if (!mesh || !tabVisibleRef.current) return

    const sec = Math.min(sectionIndexRef.current, FLOW_SPEED.length - 1)
    if (sec !== lastSec.current) {
      lastSec.current = sec
      spdRef.current = FLOW_SPEED[sec]
      const c = activePreset.particleColor[sec] ?? activePreset.particleColor[0]
      matRef.current?.color.setRGB(c[0], c[1], c[2])
    }

    const t = state.clock.elapsedTime * 0.55
    const sp = spdRef.current
    const ax = interaction.current.mx * 0.9
    const ay = interaction.current.my * 0.62

    for (let i = 0; i < FLOW_COUNT; i++) {
      const ix = i * 3
      let px = pos[ix]
      let py = pos[ix + 1]
      let pz = pos[ix + 2]

      const cf = curlFlow(px * 1.08 + ax, py * 0.94 + ay, t, 0.055)
      px += cf[0] * sp * dt
      py += cf[1] * sp * dt * 0.78
      pz += Math.sin(px * 0.25 + py * 0.31 + t) * sp * dt * 0.012

      if (Math.abs(px) > 5.8 || Math.abs(py) > 4.9 || Math.abs(pz) > 3.1) {
        px = (Math.random() - 0.5) * 10.2
        py = (Math.random() - 0.5) * 5.4 + 0.4
        pz = (Math.random() - 0.5) * 3.9
      }

      pos[ix] = px
      pos[ix + 1] = py
      pos[ix + 2] = pz
    }

    const attr = geo.attributes.position as THREE.BufferAttribute
    attr.needsUpdate = true

    mesh.rotation.z = THREE.MathUtils.lerp(mesh.rotation.z, interaction.current.mx * 0.04, dt * 1.8)
    mesh.rotation.x = THREE.MathUtils.lerp(mesh.rotation.x, interaction.current.my * 0.03, dt * 1.8)
  })

  const c0 = activePreset.particleColor[0]
  return (
    <points ref={ptsRef} geometry={geo} position={[0, -0.1, -0.2]}>
      <pointsMaterial ref={matRef} size={FLOW_POINT_PIXEL}
        transparent opacity={0.55} blending={THREE.AdditiveBlending} depthWrite={false}
        color={new THREE.Color(c0[0], c0[1], c0[2])} sizeAttenuation />
    </points>
  )
}

// ─────────────────────────────────────────────────────────────────────────────

// ─────────────────────────────────────────────────────────────────────────────
// ENGINE 13 — METROPOLIS — instanced skyline blocks (premium "digital city" look)
// ─────────────────────────────────────────────────────────────────────────────

const CITY_COLS = 18
const CITY_DEEP = 4
const CITY_INSTANCES = CITY_COLS * CITY_DEEP

function hash01(n: number): number {
  const x = Math.sin(n * 12.9898) * 43758.5453123
  return x - Math.floor(x)
}

const CITY_SCALE = [0.42, 0.52, 0.68, 0.86, 1.06, 1.35]

export function MetropolisEngine({ sectionIndexRef, interaction, tabVisibleRef }: EngineProps) {
  const meshRef = useRef<THREE.InstancedMesh>(null)
  const lastSec = useRef(-1)
  const dummy = useMemo(() => new THREE.Object3D(), [])
  const baseHei = useMemo(() => {
    const a = new Float32Array(CITY_INSTANCES)
    for (let i = 0; i < CITY_INSTANCES; i++)
      a[i] = 0.12 + hash01(i * 71.817 + 13.02) ** 2 * 1.85
    return a
  }, [])

  const { geoCity, matCity } = useMemo(() => {
    const g = new THREE.BoxGeometry(1, 1, 1)
    const c = activePreset.particleColor[0]
    const m = new THREE.MeshBasicMaterial({
      color:           new THREE.Color(c[0], c[1], c[2]),
      transparent:     true,
      opacity:         0.92,
      blending:        THREE.AdditiveBlending,
      depthWrite:      false,
    })
    return { geoCity: g, matCity: m }
  }, [])

  useEffect(() => () => {
    geoCity.dispose()
    matCity.dispose()
  }, [geoCity, matCity])

  useFrame((state, dt) => {
    const im = meshRef.current
    if (!im || !tabVisibleRef.current) return

    const sec = Math.min(sectionIndexRef.current, CITY_SCALE.length - 1)
    if (sec !== lastSec.current) {
      lastSec.current = sec
      const c = activePreset.particleColor[sec] ?? activePreset.particleColor[0]
      matCity.color.setRGB(c[0], c[1], c[2])
    }

    const H = CITY_SCALE[sec]
    const cx = CITY_COLS * 0.32 * 0.5 + 0.16
    let idxMs = 0
    for (let z = 0; z < CITY_DEEP; z++) {
      for (let ix = 0; ix < CITY_COLS; ix++) {
        const bh = baseHei[idxMs]
        const h = Math.max(0.06, bh * H)
        const x = ix * 0.32 - cx
        const zz = z * (-0.45) + 1.85
        dummy.position.set(x, h * 0.5 + 0.25, zz)
        dummy.scale.set(0.26, h, 0.26)
        dummy.updateMatrix()
        im.setMatrixAt(idxMs++, dummy.matrix)
      }
    }
    im.instanceMatrix.needsUpdate = true

    im.rotation.y = THREE.MathUtils.lerp(im.rotation.y, interaction.current.mx * 0.12, dt * 1.8)
    im.rotation.x =
      0.12 +
      Math.sin(state.clock.elapsedTime * 0.18) * 0.035 +
      interaction.current.my * 0.06 * 0.3
    im.position.z = THREE.MathUtils.lerp(im.position.z, -0.85 + interaction.current.my * 0.15, dt * 0.8)
  })

  return (
    <instancedMesh
      ref={meshRef}
      args={[geoCity, matCity, CITY_INSTANCES]}
      position={[0, -2.95, -1]}
      frustumCulled={false}
    />
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// ENGINE 14 — VORONOI GLASS — animated crystalline cells (premium glass morphism)
// ─────────────────────────────────────────────────────────────────────────────

const voronoiVert = /* glsl */`
varying vec2 vUv;
void main() {
  vUv         = (position.xy + 1.0) * 0.5;
  gl_Position = vec4(position.xy, 0.996, 1.0);
}
`
const voronoiFrag = /* glsl */`
precision highp float;
uniform float uTime;
uniform vec3  uCol;
uniform vec3  uGlow;
uniform float uCellBoost;
uniform float uSharp;
uniform vec2  uMouse;
varying vec2  vUv;

vec2 h2(vec2 p) {
  vec2 q = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));
  return fract(sin(q) * 43758.5453123);
}

void main() {
  vec2 uvo = vUv + uMouse * 0.04;
  vec2 scaled = uvo * uCellBoost + vec2(uTime * 0.008, -uTime * 0.006);
  vec2 i_uv = floor(scaled);
  vec2 cell = fract(scaled) - 0.5;

  float md = 10.0, sm = 10.0;

  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec2 g = vec2(float(i), float(j));
      vec2 cid = i_uv + g;
      vec2 rh = h2(cid);
      vec2 jt = vec2(sin(dot(cid + uTime * 0.15, vec2(2.71, 1.93))), cos(dot(cid, vec2(5.19, 2.77))))
        * 0.25;
      vec2 hvec = rh + vec2(jt.x, jt.y) * 0.18;
      vec2 pt = g + vec2(hvec.x, hvec.y) - vec2(cell.x, cell.y);
      float d = length(pt);
      if (d < md) {
        sm = md;
        md = d;
      } else if (d < sm) {
        sm = d;
      }
    }
  }

  float edge = sm - md;
  float glass = smoothstep(0.0, uSharp, edge);

  vec3 tint = mix(uGlow * glass, uCol, glass * glass);
  tint += pow((1.0 - glass), 2.8) * uGlow * 0.55;

  float alpha = 0.12 + edge * 0.85 + (1.0 - glass) * 0.15;
  gl_FragColor = vec4(tint, clamp(alpha * 1.06, 0.0, 0.94));
}
`

const VOR_CELLS = [9.5, 11.0, 13.5, 16.5, 20.5, 25.5]
const VOR_SHARP = [0.14, 0.16, 0.185, 0.21, 0.236, 0.26]

export function VoronoiGlassEngine({ sectionIndexRef, tabVisibleRef, interaction }: EngineProps) {
  const matRef = useRef<THREE.ShaderMaterial>(null)
  const mouseSmooth = useRef(new THREE.Vector2(0, 0))
  const lastSec = useRef(-1)

  const uniforms = useMemo(() => {
    const c = activePreset.particleColor[0]
    const g = activePreset.particleColor[2] ?? c
    return {
      uTime:       { value: 0 },
      uCol:        { value: new THREE.Vector3(c[0], c[1], c[2]) },
      uGlow:       { value: new THREE.Vector3(g[0] * 1.3, g[1] * 1.3, g[2] * 1.3) },
      uCellBoost:  { value: VOR_CELLS[0] },
      uSharp:      { value: VOR_SHARP[0] },
      uMouse:      { value: new THREE.Vector2(0, 0) },
    }
  }, [])

  useFrame((state, dt) => {
    if (!matRef.current || !tabVisibleRef.current) return
    matRef.current.uniforms.uTime.value = state.clock.elapsedTime
    mouseSmooth.current.x = THREE.MathUtils.lerp(mouseSmooth.current.x, interaction.current.mx, dt * 2.6)
    mouseSmooth.current.y = THREE.MathUtils.lerp(mouseSmooth.current.y, interaction.current.my, dt * 2.6)
    matRef.current.uniforms.uMouse.value.copy(mouseSmooth.current)

    const sec = Math.min(sectionIndexRef.current, VOR_CELLS.length - 1)
    if (sec !== lastSec.current) {
      lastSec.current = sec
      matRef.current.uniforms.uCellBoost.value = VOR_CELLS[sec]
      matRef.current.uniforms.uSharp.value     = VOR_SHARP[sec]
      const c = activePreset.particleColor[sec] ?? activePreset.particleColor[0]
      const gv = activePreset.particleColor[(sec + 2) % activePreset.particleColor.length]
      matRef.current.uniforms.uCol.value.set(c[0], c[1], c[2])
      matRef.current.uniforms.uGlow.value.set(gv[0] * 1.35, gv[1] * 1.35, gv[2] * 1.35)
    }
  })

  return (
    <mesh renderOrder={1}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={matRef}
        uniforms={uniforms}
        vertexShader={voronoiVert}
        fragmentShader={voronoiFrag}
        transparent
        depthTest={false}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        toneMapped={false}
      />
    </mesh>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// ENGINE 15 — KALEIDO BLOOM — radial mirror tunnel + shimmering rings ("optic show")
// ─────────────────────────────────────────────────────────────────────────────

const kaleidoVert = /* glsl */`
varying vec2 vUv;
void main() {
  vUv         = (position.xy + 1.0) * 0.5;
  gl_Position = vec4(position.xy, 0.995, 1.0);
}
`
const kaleidoFrag = /* glsl */`
precision highp float;
uniform float uTime;
uniform float uDivs;
uniform vec3  uColA;
uniform vec3  uColB;
uniform vec2  uMouse;
varying vec2  vUv;

const float TWO_PI = 6.28318530718;

float n3(vec3 p3) {
  float n = sin(dot(p3, vec3(70.9898, 78.233, 93.883))) * 43758.5453;
  return fract(n * 43758.5453);
}

void main() {
  vec2 uv = vUv * 2.0 - 1.0 + uMouse * 0.12;

  float r = length(uv);
  if (r < 0.0005) discard;

  float ang = atan(uv.y, uv.x);
  float seg = TWO_PI / uDivs;
  ang = abs(mod(ang + seg * 0.5 + uTime * 0.035, seg) - seg * 0.5);
  vec2 p = vec2(cos(ang), sin(ang)) * r;

  float ring = sin(18.5 * length(p) - uTime * 2.55) * 0.5 + 0.5;

  vec3 tint = mix(uColA * 0.6, uColB, ring * 0.92);
  float vig = smoothstep(0.95, 0.06, length(vUv - 0.5) * 1.25);

  tint += vec3(n3(vec3(uv * r * 120.3, uTime * 0.2))) * vig * uColB * 0.22;

  float alpha = 0.32 + vig * ring * 0.55;
  gl_FragColor = vec4(tint * vig, clamp(alpha * 0.94, 0.0, 0.93));
}
`

const KAL_DIVS = [6.0, 7.0, 8.0, 9.0, 10.0, 12.0]

export function KaleidoBloomEngine({ sectionIndexRef, tabVisibleRef, interaction }: EngineProps) {
  const matRef = useRef<THREE.ShaderMaterial>(null)
  const mouseSmooth = useRef(new THREE.Vector2(0, 0))
  const lastSec = useRef(-1)

  const uniforms = useMemo(() => {
    const c = activePreset.particleColor[0]
    const c2 = activePreset.particleColor[3] ?? c
    return {
      uTime:  { value: 0 },
      uDivs:  { value: KAL_DIVS[0] },
      uColA:  { value: new THREE.Vector3(c[0], c[1], c[2]) },
      uColB:  { value: new THREE.Vector3(c2[0], c2[1], c2[2]) },
      uMouse: { value: new THREE.Vector2(0, 0) },
    }
  }, [])

  useFrame((state, dt) => {
    if (!matRef.current || !tabVisibleRef.current) return
    matRef.current.uniforms.uTime.value = state.clock.elapsedTime
    mouseSmooth.current.x = THREE.MathUtils.lerp(mouseSmooth.current.x, interaction.current.mx * 1.35, dt * 2.4)
    mouseSmooth.current.y = THREE.MathUtils.lerp(mouseSmooth.current.y, interaction.current.my * 1.35, dt * 2.4)
    matRef.current.uniforms.uMouse.value.copy(mouseSmooth.current)

    const sec = Math.min(sectionIndexRef.current, KAL_DIVS.length - 1)
    if (sec !== lastSec.current) {
      lastSec.current = sec
      matRef.current.uniforms.uDivs.value = KAL_DIVS[sec]
      const c  = activePreset.particleColor[sec] ?? activePreset.particleColor[0]
      const c2 = activePreset.particleColor[(sec + 3) % activePreset.particleColor.length]
      matRef.current.uniforms.uColA.value.set(c[0], c[1], c[2])
      matRef.current.uniforms.uColB.value.set(c2[0], c2[1], c2[2])
    }
  })

  return (
    <mesh renderOrder={1}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={matRef}
        uniforms={uniforms}
        vertexShader={kaleidoVert}
        fragmentShader={kaleidoFrag}
        transparent
        depthTest={false}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        toneMapped={false}
      />
    </mesh>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
//  NEW ENGINES  (Awwwards-batch 2 — 10 unique styles)
// ─────────────────────────────────────────────────────────────────────────────

const fsVert = /* glsl */ `
varying vec2 vUv;
void main() { vUv = (position.xy + 1.0) * 0.5; gl_Position = vec4(position.xy, 0.99, 1.0); }
`

// ── 1. WormholeEngine ─────────────────────────────────────────────────────────
// Spinning portal tunnel — concentric spiral rings fly toward the camera.
// Speed & colour palette ramp up each section (portal feels like it's accelerating).

const wormholeFrag = /* glsl */ `
precision highp float;
uniform float uTime;
uniform float uSpeed;
uniform vec3  uColA;
uniform vec3  uColB;
varying vec2  vUv;

float hash(float n){ return fract(sin(n)*43758.5453); }

void main() {
  vec2 uv = (vUv - 0.5) * vec2(1.78, 1.0);
  float dist  = length(uv) + 0.001;
  float angle = atan(uv.y, uv.x);
  float t     = uTime * uSpeed;

  /* Perspective rings: 1/dist creates depth foreshortening */
  float depth  = 1.0 / dist;
  float rings  = fract(depth * 0.35 - t);
  float ring   = smoothstep(0.0, 0.3, rings) * smoothstep(1.0, 0.3, rings);

  /* Spiral twist on each ring */
  float twist  = angle + depth * 1.2 - t * 0.6;
  float spokes = 0.55 + 0.45 * sin(twist * 5.0);
  ring *= spokes;

  /* Colour rotates around the tube */
  float hue = fract(angle / 6.2832 + uTime * 0.06);
  vec3  col = mix(uColA, uColB, hue) * ring * depth * 0.18;

  /* Bright iris at the centre */
  col += uColA * exp(-dist * 9.0) * 0.9;

  /* Vignette */
  col *= 1.0 - smoothstep(0.4, 0.55, dist);
  gl_FragColor = vec4(col, 1.0);
}
`

export function WormholeEngine({ sectionIndexRef, tabVisibleRef }: EngineProps) {
  const matRef  = useRef<THREE.ShaderMaterial>(null)
  const lastSec = useRef(-1)
  const uniforms = useMemo(() => ({
    uTime:  { value: 0 },
    uSpeed: { value: 0.55 },
    uColA:  { value: new THREE.Vector3(0.10, 0.50, 1.00) },
    uColB:  { value: new THREE.Vector3(0.55, 0.10, 1.00) },
  }), [])

  useFrame((state) => {
    if (!tabVisibleRef.current || !matRef.current) return
    const u   = matRef.current.uniforms
    u.uTime.value = state.clock.elapsedTime
    const sec = sectionIndexRef.current
    if (sec !== lastSec.current) {
      lastSec.current = sec
      const speeds = [0.55, 0.80, 1.10, 1.50, 1.90, 2.40, 3.00]
      u.uSpeed.value = speeds[Math.min(sec, speeds.length - 1)]
      const c = activePreset.particleColor
      const ca = c[sec % c.length], cb = c[(sec + 2) % c.length]
      u.uColA.value.set(ca[0], ca[1], ca[2])
      u.uColB.value.set(cb[0], cb[1], cb[2])
    }
  })

  return (
    <mesh renderOrder={1}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial ref={matRef} uniforms={uniforms}
        vertexShader={fsVert} fragmentShader={wormholeFrag}
        depthTest={false} depthWrite={false} toneMapped={false} />
    </mesh>
  )
}

// ── 2. AuroraEngine ───────────────────────────────────────────────────────────
// Northern-lights curtains — layered fBm bands drifting across the sky.
// Colour palette and intensity shift per section.

const auroraFrag = /* glsl */ `
precision highp float;
uniform float uTime;
uniform float uIntensity;
uniform vec3  uC1;
uniform vec3  uC2;
uniform vec3  uC3;
varying vec2  vUv;

float h21(vec2 p){ p=fract(p*vec2(234.34,435.345)); p+=dot(p,p+34.23); return fract(p.x*p.y); }
float vnoise(vec2 p){
  vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
  return mix(mix(h21(i),h21(i+vec2(1,0)),f.x), mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x), f.y);
}
float fbm3(vec2 p){
  float v=0.0, a=0.5;
  v+=a*vnoise(p); p=p*2.1+1.7; a*=0.5;
  v+=a*vnoise(p); p=p*2.1+9.2; a*=0.5;
  v+=a*vnoise(p); return v;
}

void main() {
  vec2 uv = vUv;
  float t  = uTime * 0.10;

  float n1 = fbm3(vec2(uv.x * 2.8 + t,       uv.y * 3.5 + t * 0.4));
  float n2 = fbm3(vec2(uv.x * 2.0 - t * 0.7, uv.y * 2.8 + t * 0.3));
  float n3 = fbm3(vec2(uv.x * 3.5 + t * 0.5, uv.y * 4.5 - t * 0.2));

  float b1 = exp(-pow((uv.y - 0.54 - n1 * 0.11) * 7.0, 2.0));
  float b2 = exp(-pow((uv.y - 0.64 - n2 * 0.09) * 9.0, 2.0));
  float b3 = exp(-pow((uv.y - 0.72 - n3 * 0.07) * 11.0, 2.0));

  vec3 col = uC1*(b1*(0.7+0.3*n1)) + uC2*(b2*(0.7+0.3*n2)) + uC3*(b3*(0.7+0.3*n3));

  /* Stars */
  float star = step(0.998 + vnoise(uv*120.0+t)*0.001, vnoise(uv*120.0));
  col += vec3(0.8,0.9,1.0) * star * smoothstep(0.5, 1.0, uv.y);

  col *= uIntensity;
  float vig = 1.0 - length((uv - 0.5) * vec2(1.0, 0.65)) * 0.85;
  col *= clamp(vig, 0.0, 1.0);
  gl_FragColor = vec4(col, 1.0);
}
`

export function AuroraEngine({ sectionIndexRef, tabVisibleRef }: EngineProps) {
  const matRef  = useRef<THREE.ShaderMaterial>(null)
  const lastSec = useRef(-1)
  const palettes: Array<[[number,number,number],[number,number,number],[number,number,number]]> = [
    [[0.0,1.0,0.4],[0.0,0.6,1.0],[0.5,0.0,1.0]],
    [[0.0,0.8,1.0],[0.0,0.4,0.8],[0.2,0.0,0.8]],
    [[1.0,0.4,0.0],[1.0,0.1,0.4],[0.6,0.0,0.8]],
    [[0.0,1.0,0.6],[0.2,0.8,0.4],[0.0,0.5,0.9]],
    [[0.8,0.2,1.0],[0.4,0.0,0.8],[0.1,0.1,1.0]],
    [[1.0,0.6,0.0],[0.8,0.2,0.0],[1.0,0.0,0.4]],
    [[0.0,0.9,0.8],[0.0,0.6,1.0],[0.3,0.0,0.8]],
  ]
  const uniforms = useMemo(() => ({
    uTime:      { value: 0 },
    uIntensity: { value: 1.0 },
    uC1: { value: new THREE.Vector3(0.0,1.0,0.4) },
    uC2: { value: new THREE.Vector3(0.0,0.6,1.0) },
    uC3: { value: new THREE.Vector3(0.5,0.0,1.0) },
  }), [])

  useFrame((state) => {
    if (!tabVisibleRef.current || !matRef.current) return
    const u   = matRef.current.uniforms
    u.uTime.value = state.clock.elapsedTime
    const sec = sectionIndexRef.current
    if (sec !== lastSec.current) {
      lastSec.current = sec
      u.uIntensity.value = 0.8 + sec * 0.10
      const [c1, c2, c3] = palettes[Math.min(sec, palettes.length - 1)]
      u.uC1.value.set(...c1); u.uC2.value.set(...c2); u.uC3.value.set(...c3)
    }
  })

  return (
    <mesh renderOrder={1}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial ref={matRef} uniforms={uniforms}
        vertexShader={fsVert} fragmentShader={auroraFrag}
        depthTest={false} depthWrite={false} toneMapped={false} />
    </mesh>
  )
}

// ── 3. GlitchEngine ──────────────────────────────────────────────────────────
// Cyberpunk RGB-glitch art — scanlines, block displace, channel separation.
// Glitch intensity and accent colour increase each section.

const glitchFrag = /* glsl */ `
precision highp float;
uniform float uTime;
uniform float uGlitch;
uniform vec3  uAccent;
varying vec2  vUv;

float hash(float n){ return fract(sin(n)*43758.5453); }
float hash2(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); }

void main() {
  vec2 uv = vUv;
  float t  = uTime;

  /* Block glitch row displacement */
  float blockY   = floor(uv.y * 28.0);
  float gTime    = floor(t * 9.0);
  float blockRng = hash(blockY + gTime * 1000.0);
  float amt      = step(1.0 - uGlitch * 0.45, blockRng);
  uv.x += amt * (hash(blockY + gTime) - 0.5) * 0.14;

  /* RGB channel separation */
  float ca  = uGlitch * 0.013;
  vec2 uvR  = uv + vec2(ca, 0.0);
  vec2 uvB  = uv - vec2(ca, 0.0);

  /* Digital data-stream characters */
  float col  = floor(uv.x * 22.0);
  float row  = uv.y + t * (0.28 + hash(col) * 0.42);
  float data = step(0.62, hash2(vec2(col, floor(row * 32.0) + floor(t * 6.0))));

  /* Fine grid */
  vec2 gCell = fract(uv * 42.0) - 0.5;
  float grid = 1.0 - min(abs(gCell.x), abs(gCell.y)) * 10.0;
  grid = clamp(grid, 0.0, 0.07);

  /* Scanlines */
  float scan = 0.84 + 0.16 * step(0.5, fract(uv.y * 130.0));

  vec3 base = vec3(0.01, 0.03, 0.01);
  base += uAccent * (grid + data * (0.35 + 0.2 * fract(row * 12.0)));
  base.r += hash2(uvR * 3.0 + t * 0.12) * grid * uGlitch * uAccent.r * 0.55;
  base.b += hash2(uvB * 3.0 - t * 0.12) * grid * uGlitch * uAccent.b * 0.55;

  /* Horizontal streak */
  float streak = step(0.982, hash(floor(t * 22.0) + floor(uv.y * 110.0)));
  base += uAccent * streak * uGlitch * 0.75;

  base *= scan;
  float vig = 1.0 - length(uv - 0.5) * 1.25;
  base *= clamp(vig, 0.0, 1.0);
  gl_FragColor = vec4(base, 1.0);
}
`

export function GlitchEngine({ sectionIndexRef, tabVisibleRef }: EngineProps) {
  const matRef  = useRef<THREE.ShaderMaterial>(null)
  const lastSec = useRef(-1)
  const uniforms = useMemo(() => ({
    uTime:   { value: 0 },
    uGlitch: { value: 0.25 },
    uAccent: { value: new THREE.Vector3(0.0, 1.0, 0.3) },
  }), [])

  useFrame((state) => {
    if (!tabVisibleRef.current || !matRef.current) return
    matRef.current.uniforms.uTime.value = state.clock.elapsedTime
    const sec = sectionIndexRef.current
    if (sec !== lastSec.current) {
      lastSec.current = sec
      matRef.current.uniforms.uGlitch.value = 0.18 + sec * 0.13
      const c = activePreset.particleColor[sec % activePreset.particleColor.length]
      matRef.current.uniforms.uAccent.value.set(c[0], c[1], c[2])
    }
  })

  return (
    <mesh renderOrder={1}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial ref={matRef} uniforms={uniforms}
        vertexShader={fsVert} fragmentShader={glitchFrag}
        depthTest={false} depthWrite={false} toneMapped={false} />
    </mesh>
  )
}

// ── 4. NebulaEngine ───────────────────────────────────────────────────────────
// Deep-space nebula — layered fBm gas clouds with emission glow + star field.
// Cloud density and colour evolve per section.

const nebulaFrag = /* glsl */ `
precision highp float;
uniform float uTime;
uniform float uDensity;
uniform float uPulseT;   /* raw uTime value when last click fired; -1000 = no pulse */
uniform vec2  uPulsePos; /* click position in 0-1 UV space */
/* Fixed palette — colours never change with scroll */
const vec3 C1 = vec3(0.22, 0.03, 0.78);  /* deep violet cloud */
const vec3 C2 = vec3(0.75, 0.18, 1.00);  /* pink-magenta wisp */
const vec3 C3 = vec3(1.00, 0.55, 0.15);  /* warm golden core */
varying vec2  vUv;

float h21(vec2 p){ p=fract(p*vec2(234.34,435.345)); p+=dot(p,p+34.23); return fract(p.x*p.y); }
float vn(vec2 p){
  vec2 i=floor(p),f=fract(p); f=f*f*(3.0-2.0*f);
  return mix(mix(h21(i),h21(i+vec2(1,0)),f.x), mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);
}
float fbm4(vec2 p){
  float v=0.0,a=0.5;
  v+=a*vn(p); p=p*2.1+1.7; a*=0.5;
  v+=a*vn(p); p=p*2.1+9.2; a*=0.5;
  v+=a*vn(p); p=p*2.1+4.5; a*=0.5;
  v+=a*vn(p); return v;
}

void main() {
  vec2  uv = vUv;
  float t  = uTime * 0.035;

  float n1 = fbm4(uv * 2.2 + vec2(t, t * 0.7));
  float n2 = fbm4(uv * 4.0 + vec2(-t * 0.5, t) + n1 * 0.38);
  float n3 = fbm4(uv * 7.5 + vec2(t * 0.3, -t) + n2 * 0.28);

  float cloud  = smoothstep(0.22, 0.80, n1) * uDensity;
  float detail = n2 * 0.5 + n3 * 0.25;

  /* Core bloom */
  float core = exp(-length((uv - vec2(0.5 + sin(t*0.4)*0.08, 0.5)) * vec2(1.4,1.0)) * 2.8);

  /* Stars */
  float star = step(0.997 + vn(uv*200.0)*0.002, vn(uv*200.0 + 0.5));

  vec3 col = vec3(0.0);
  col += C1 * cloud * (0.55 + detail);
  col += C2 * smoothstep(0.38, 0.82, n2) * 0.65 * uDensity;
  col += C3 * core * 1.3;
  col += vec3(0.7, 0.8, 1.0) * star * (1.0 - cloud * 0.75);

  /* Click shockwave: expanding ring from click position */
  float pAge   = clamp(uTime - uPulseT, 0.0, 5.5);
  float radius = pAge * 0.24;
  float dClick = length(uv - uPulsePos);
  float ring   = exp(-pow(dClick - radius, 2.0) * 68.0);
  float fade   = exp(-pAge * 0.75) * step(0.001, uPulseT + 999.0);
  col += vec3(0.55, 0.72, 1.0) * ring * fade * 3.2;

  float vig = 1.0 - length((uv - 0.5) * 1.35);
  col *= clamp(vig * 1.55, 0.0, 1.5);
  gl_FragColor = vec4(col, 1.0);
}
`

export function NebulaShaderEngine({ sectionIndexRef, interaction, tabVisibleRef }: EngineProps) {
  const matRef     = useRef<THREE.ShaderMaterial>(null)
  const lastSec    = useRef(-1)
  const tgtDensity = useRef(0.9)

  const uniforms = useMemo(() => ({
    uTime:     { value: 0 },
    uDensity:  { value: 0.9 },
    uPulseT:   { value: -1000.0 },             // no pulse yet
    uPulsePos: { value: new THREE.Vector2(0.5, 0.5) },
  }), [])

  useFrame((state, dt) => {
    if (!tabVisibleRef.current || !matRef.current) return
    const u   = matRef.current.uniforms
    const t   = state.clock.elapsedTime
    u.uTime.value = t

    /* Smoothly lerp density toward target — no sudden jump */
    u.uDensity.value += (tgtDensity.current - u.uDensity.value) * Math.min(dt * 1.2, 1)

    const sec = sectionIndexRef.current
    if (sec !== lastSec.current) {
      lastSec.current  = sec
      tgtDensity.current = 0.75 + sec * 0.07  // only density changes, not colour
    }

    /* Click → expand shockwave from click position */
    if (interaction.current.newClick) {
      u.uPulseT.value   = t
      /* cx/cy are NDC (-1..1); convert to UV (0..1) */
      u.uPulsePos.value.set(
        (interaction.current.cx + 1) * 0.5,
        (interaction.current.cy + 1) * 0.5,
      )
    }
  })

  return (
    <mesh renderOrder={1}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial ref={matRef} uniforms={uniforms}
        vertexShader={fsVert} fragmentShader={nebulaFrag}
        depthTest={false} depthWrite={false} toneMapped={false} />
    </mesh>
  )
}

// ── 5. CircuitEngine ──────────────────────────────────────────────────────────
// PCB circuit-board — animated glowing traces with signal pulses.
// Scale and signal speed increase each section.

const circuitFrag = /* glsl */ `
precision highp float;
uniform float uTime;
uniform float uScale;
uniform vec3  uTrace;
uniform vec3  uPulse;
varying vec2  vUv;

float hash(float n) { return fract(sin(n)*43758.5453); }
float hash2(vec2 p)  { return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }

void main() {
  vec2 cell   = floor(vUv * uScale);
  vec2 cellUv = fract(vUv * uScale);
  float h  = hash2(cell);
  float h2 = hash2(cell + 113.7);

  /* Trace direction: horizontal or vertical */
  float isH = step(0.5, h);
  float traceH = clamp(1.0 - abs(cellUv.y - 0.5) * 9.0, 0.0, 1.0) * isH;
  float traceV = clamp(1.0 - abs(cellUv.x - 0.5) * 9.0, 0.0, 1.0) * (1.0 - isH);
  float trace  = clamp(traceH + traceV, 0.0, 1.0);

  /* Junction blobs */
  float junc = clamp(1.0 - length(cellUv - 0.5) * 6.5, 0.0, 1.0);

  /* Component pads */
  float isPad = step(0.84, h2);
  float pad   = clamp(1.0 - length(cellUv - 0.5) * 4.8, 0.0, 1.0) * isPad;

  /* Signal pulse travelling along trace */
  float paceH = fract(vUv.x * uScale * 0.5 - uTime * (1.4 + hash(h) * 2.2)) * isH;
  float paceV = fract(vUv.y * uScale * 0.5 - uTime * (1.4 + hash(h2) * 2.2)) * (1.0 - isH);
  float pulse = exp(-pow(paceH - 0.5, 2.0) * 38.0) * isH
              + exp(-pow(paceV - 0.5, 2.0) * 38.0) * (1.0 - isH);

  /* Subtle background grid */
  vec2 gv = fract(vUv * uScale) - 0.5;
  float grid = clamp(1.0 - min(abs(gv.x), abs(gv.y)) * 22.0, 0.0, 0.06);

  vec3 col = vec3(0.01, 0.03, 0.015);
  col += uTrace * (trace * 0.35 + pad * 0.65 + junc * 0.18 + grid);
  col += uPulse  * pulse * trace * 2.8;

  float vig = 1.0 - length((vUv - 0.5) * 1.3);
  col *= clamp(vig, 0.0, 1.0);
  gl_FragColor = vec4(col, 1.0);
}
`

export function CircuitEngine({ sectionIndexRef, tabVisibleRef }: EngineProps) {
  const matRef  = useRef<THREE.ShaderMaterial>(null)
  const lastSec = useRef(-1)
  const uniforms = useMemo(() => ({
    uTime:  { value: 0 },
    uScale: { value: 18.0 },
    uTrace: { value: new THREE.Vector3(0.0, 0.8, 0.3) },
    uPulse: { value: new THREE.Vector3(0.4, 1.0, 0.6) },
  }), [])

  useFrame((state) => {
    if (!tabVisibleRef.current || !matRef.current) return
    const u = matRef.current.uniforms
    u.uTime.value = state.clock.elapsedTime
    const sec = sectionIndexRef.current
    if (sec !== lastSec.current) {
      lastSec.current = sec
      u.uScale.value = 18.0 + sec * 4.0
      const c  = activePreset.particleColor
      const ca = c[sec % c.length]
      const cp = c[(sec + 1) % c.length]
      u.uTrace.value.set(ca[0] * 0.6, ca[1] * 0.6, ca[2] * 0.6)
      u.uPulse.value.set(Math.min(1, cp[0] * 1.4), Math.min(1, cp[1] * 1.4), Math.min(1, cp[2] * 1.4))
    }
  })

  return (
    <mesh renderOrder={1}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial ref={matRef} uniforms={uniforms}
        vertexShader={fsVert} fragmentShader={circuitFrag}
        depthTest={false} depthWrite={false} toneMapped={false} />
    </mesh>
  )
}

// ── 6. PlasmaEngine ───────────────────────────────────────────────────────────
// Classic plasma — superimposed sin/cos waves create living colour fields.
// Speed and palette shift per section.

const plasmaFrag = /* glsl */ `
precision highp float;
uniform float uTime;
uniform float uSpeed;
uniform vec3  uCA;
uniform vec3  uCB;
uniform vec3  uCC;
varying vec2  vUv;

void main() {
  vec2 uv = (vUv - 0.5) * 3.2;
  float t  = uTime * uSpeed;

  float v = 0.0;
  v += sin(uv.x + t);
  v += sin(uv.y * 0.80 + t * 1.15);
  v += sin((uv.x + uv.y) * 0.60 + t * 0.85);
  v += sin(sqrt(max(0.0, uv.x*uv.x + uv.y*uv.y)) * 1.50 + t);
  v += sin(length(uv - vec2(sin(t * 0.9), cos(t * 0.7))) * 2.20);
  v = v * 0.5 + 0.5;

  float v1 = 0.5 + 0.5 * sin(v * 6.2832);
  float v2 = 0.5 + 0.5 * sin(v * 6.2832 + 2.094);
  float v3 = 0.5 + 0.5 * sin(v * 6.2832 + 4.188);

  vec3 col = uCA * v1 + uCB * v2 + uCC * v3;
  col = pow(clamp(col, 0.0, 1.0), vec3(0.78));

  float vig = 1.0 - length(vUv - 0.5) * 0.92;
  col *= clamp(vig, 0.0, 1.0);
  gl_FragColor = vec4(col, 1.0);
}
`

export function PlasmaEngine({ sectionIndexRef, tabVisibleRef }: EngineProps) {
  const matRef  = useRef<THREE.ShaderMaterial>(null)
  const lastSec = useRef(-1)
  const palettes: Array<[[number,number,number],[number,number,number],[number,number,number]]> = [
    [[1.0,0.0,0.5],[0.0,0.5,1.0],[0.5,1.0,0.0]],
    [[1.0,0.5,0.0],[0.0,1.0,0.5],[0.5,0.0,1.0]],
    [[0.0,1.0,1.0],[1.0,0.0,0.5],[0.5,0.5,1.0]],
    [[1.0,0.8,0.0],[0.0,0.4,1.0],[0.8,0.0,0.8]],
    [[0.0,0.8,0.4],[0.8,0.2,0.8],[1.0,0.6,0.0]],
    [[0.2,0.0,1.0],[1.0,0.0,0.4],[0.0,1.0,0.6]],
    [[0.8,0.8,0.0],[0.0,0.8,0.8],[0.8,0.0,0.8]],
  ]
  const uniforms = useMemo(() => ({
    uTime:  { value: 0 },
    uSpeed: { value: 0.4 },
    uCA: { value: new THREE.Vector3(1.0,0.0,0.5) },
    uCB: { value: new THREE.Vector3(0.0,0.5,1.0) },
    uCC: { value: new THREE.Vector3(0.5,1.0,0.0) },
  }), [])

  useFrame((state) => {
    if (!tabVisibleRef.current || !matRef.current) return
    const u = matRef.current.uniforms
    u.uTime.value = state.clock.elapsedTime
    const sec = sectionIndexRef.current
    if (sec !== lastSec.current) {
      lastSec.current = sec
      u.uSpeed.value = 0.35 + sec * 0.12
      const [ca, cb, cc] = palettes[Math.min(sec, palettes.length - 1)]
      u.uCA.value.set(...ca); u.uCB.value.set(...cb); u.uCC.value.set(...cc)
    }
  })

  return (
    <mesh renderOrder={1}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial ref={matRef} uniforms={uniforms}
        vertexShader={fsVert} fragmentShader={plasmaFrag}
        depthTest={false} depthWrite={false} toneMapped={false} />
    </mesh>
  )
}

// ── 7. SacredGeometryEngine ───────────────────────────────────────────────────
// Flower-of-Life / Metatron's-Cube — SDF circle geometry rotates & breathes.
// Number of rings and rainbow saturation increase per section.

const sacredFrag = /* glsl */ `
precision highp float;
uniform float uTime;
uniform float uRings;
uniform vec3  uCol;
varying vec2  vUv;

float sdCircle(vec2 p, vec2 c, float r){ return abs(length(p - c) - r); }

float ring(vec2 uv, vec2 c, float r, float th){
  return 1.0 - smoothstep(0.0, th, sdCircle(uv, c, r));
}

void main() {
  vec2 uv = (vUv - 0.5) * vec2(1.78, 1.0) * 2.0;

  /* Slow rotation */
  float a  = uTime * 0.08;
  float ca = cos(a), sa = sin(a);
  uv = mat2(ca, -sa, sa, ca) * uv;

  float th = 0.022;
  float r  = 0.52;
  float p  = 0.0;

  /* Central circle */
  p += ring(uv, vec2(0.0), r, th);

  /* 6 petal circles (Seed of Life) */
  for (int i = 0; i < 6; i++) {
    float ang = float(i) * 1.0472;
    vec2  ctr = vec2(cos(ang), sin(ang)) * r;
    p += ring(uv, ctr, r, th);
  }

  /* Outer enclosing ring */
  p += ring(uv, vec2(0.0), r * 2.0, th);

  /* Second-ring circles */
  if (uRings > 1.5) {
    for (int i = 0; i < 6; i++) {
      float ang = float(i) * 1.0472 + 0.5236;
      vec2  ctr = vec2(cos(ang), sin(ang)) * r * 1.732;
      p += ring(uv, ctr, r, th);
    }
  }

  /* Third ring */
  if (uRings > 2.5) {
    for (int i = 0; i < 12; i++) {
      float ang = float(i) * 0.5236;
      vec2  ctr = vec2(cos(ang), sin(ang)) * r * 2.0;
      p += ring(uv, ctr, r, th * 0.8);
    }
    p += ring(uv, vec2(0.0), r * 3.0, th);
  }

  p = clamp(p, 0.0, 1.0);

  /* Iridescent colour by angle */
  float hue = atan(uv.y, uv.x) / 6.2832 + uTime * 0.04;
  vec3 rainbow = 0.5 + 0.5 * cos(hue * 6.2832 + vec3(0.0, 2.094, 4.188));
  vec3 col = mix(uCol, rainbow, 0.55) * p;

  float vig = 1.0 - length(vUv - 0.5) * 1.45;
  col *= clamp(vig, 0.0, 1.0);
  gl_FragColor = vec4(col, 1.0);
}
`

export function SacredGeometryEngine({ sectionIndexRef, tabVisibleRef }: EngineProps) {
  const matRef  = useRef<THREE.ShaderMaterial>(null)
  const lastSec = useRef(-1)
  const uniforms = useMemo(() => ({
    uTime:  { value: 0 },
    uRings: { value: 1.0 },
    uCol:   { value: new THREE.Vector3(0.4, 0.8, 1.0) },
  }), [])

  useFrame((state) => {
    if (!tabVisibleRef.current || !matRef.current) return
    matRef.current.uniforms.uTime.value = state.clock.elapsedTime
    const sec = sectionIndexRef.current
    if (sec !== lastSec.current) {
      lastSec.current = sec
      matRef.current.uniforms.uRings.value = 1.0 + Math.floor(sec / 2)
      const c = activePreset.particleColor[sec % activePreset.particleColor.length]
      matRef.current.uniforms.uCol.value.set(c[0], c[1], c[2])
    }
  })

  return (
    <mesh renderOrder={1}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial ref={matRef} uniforms={uniforms}
        vertexShader={fsVert} fragmentShader={sacredFrag}
        depthTest={false} depthWrite={false} toneMapped={false} />
    </mesh>
  )
}

// ── 8. BlackHoleEngine ────────────────────────────────────────────────────────
// Gravitational lensing + swirling accretion disk with relativistic beaming.
// Disk temperature and lensing strength increase per section.

const blackholeFrag = /* glsl */ `
precision highp float;
uniform float uTime;
uniform float uMass;
uniform vec3  uDisk;
varying vec2  vUv;

float h21(vec2 p){ p=fract(p*vec2(234.34,435.345)); p+=dot(p,p+34.23); return fract(p.x*p.y); }
float vn(vec2 p){
  vec2 i=floor(p),f=fract(p); f=f*f*(3.0-2.0*f);
  return mix(mix(h21(i),h21(i+vec2(1,0)),f.x), mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);
}

void main() {
  vec2 uv   = (vUv - 0.5) * vec2(1.78, 1.0);
  float dist = length(uv) + 0.0001;
  float angle = atan(uv.y, uv.x);
  float t     = uTime;

  float rs       = uMass * 0.075;
  float diskIn   = rs * 2.6;
  float diskOut  = rs * 7.5;

  /* Gravitational light bending */
  float bend = rs * rs / (dist * dist + 0.001) * 0.025;
  vec2 lensed = uv + normalize(uv) * bend;
  float lDist  = length(lensed);

  /* Accretion disk mask */
  float inDisk = smoothstep(diskIn, diskIn * 1.3, dist)
               * (1.0 - smoothstep(diskOut * 0.75, diskOut, dist));

  /* Swirling hot gas noise */
  float swirl   = angle + t * (0.25 + rs / (dist + 0.001) * 0.15) - dist * 2.2;
  float diskN   = vn(vec2(swirl * 2.5, dist * 12.0 + t * 0.4));
  float diskGlow = inDisk * (0.55 + 0.45 * diskN);

  float temp   = clamp(1.0 - (dist - diskIn) / (diskOut - diskIn), 0.0, 1.0);
  vec3  diskCol = mix(uDisk * 0.25, uDisk * 1.6, temp) * diskGlow;

  /* Relativistic beaming — approaching side brighter */
  float beam = 0.45 + 0.55 * sin(angle + t * 0.35);
  diskCol *= (0.4 + beam * 0.9);

  /* Event horizon */
  float horizon = 1.0 - smoothstep(rs * 0.75, rs, dist);

  /* Background star field (lensed) */
  float starRng = h21(vec2(floor(atan(lensed.y,lensed.x)*40.0), floor(lDist*62.0)));
  float star    = step(0.996, starRng) * (1.0 - inDisk);
  vec3 bg = vec3(0.55, 0.65, 0.9) * star + vec3(0.003, 0.006, 0.016) * (1.0 - dist);

  vec3 col = (bg + diskCol) * (1.0 - horizon);

  float vig = 1.0 - length(vUv - 0.5) * 0.9;
  col *= clamp(vig, 0.0, 1.0);
  gl_FragColor = vec4(col, 1.0);
}
`

export function BlackHoleEngine({ sectionIndexRef, tabVisibleRef }: EngineProps) {
  const matRef    = useRef<THREE.ShaderMaterial>(null)
  const lastSec   = useRef(-1)
  const tgtMass   = useRef(0.50)

  const uniforms = useMemo(() => ({
    uTime: { value: 0 },
    uMass: { value: 0.50 },
    /* Fixed warm-gold accretion disk — never changes colour */
    uDisk: { value: new THREE.Vector3(1.0, 0.52, 0.08) },
  }), [])

  useFrame((state, dt) => {
    if (!tabVisibleRef.current || !matRef.current) return
    const u = matRef.current.uniforms
    u.uTime.value = state.clock.elapsedTime

    /* Smoothly lerp mass toward target → black hole drifts closer, no pop */
    u.uMass.value += (tgtMass.current - u.uMass.value) * Math.min(dt * 0.9, 1)

    const sec = sectionIndexRef.current
    if (sec !== lastSec.current) {
      lastSec.current  = sec
      tgtMass.current  = 0.42 + sec * 0.09   // only size changes, not colour
    }
  })

  return (
    <mesh renderOrder={1}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial ref={matRef} uniforms={uniforms}
        vertexShader={fsVert} fragmentShader={blackholeFrag}
        depthTest={false} depthWrite={false} toneMapped={false} />
    </mesh>
  )
}

// ── 9. PixelGridEngine ────────────────────────────────────────────────────────
// Cellular pixel grid — each cell oscillates at its own phase; a scroll-wave
// propagates from the centre. Grid zoom tightens each section.

const pixelGridFrag = /* glsl */ `
precision highp float;
uniform float uTime;
uniform float uZoom;
uniform vec3  uCol;
varying vec2  vUv;

float hash(float n)  { return fract(sin(n)*43758.5453); }
float hash2(vec2 p)  { return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }

void main() {
  vec2 cell   = floor(vUv * uZoom);
  vec2 cellUv = fract(vUv * uZoom);

  float h  = hash2(cell);
  float h2 = hash2(cell + 13.7);
  float t  = uTime;

  /* Per-cell oscillation */
  float phase = t * (0.5 + h * 1.6) + h2 * 6.2832;
  float val   = 0.5 + 0.5 * sin(phase);

  /* Centre wave propagation */
  float waveDist = length(cell - vec2(uZoom * 0.5)) * 0.18;
  float wave     = 0.5 + 0.5 * sin(waveDist - t * 2.2);
  val = mix(val, wave, 0.42);

  /* Cell border */
  float brd = 1.0 - min(cellUv.x, min(1.0 - cellUv.x, min(cellUv.y, 1.0 - cellUv.y))) * 10.0;
  brd = clamp(brd, 0.0, 1.0);

  float fill  = val * (1.0 - brd * 0.5);
  float active = step(0.68, val);

  vec3 col = uCol * (0.04 + fill * 0.55 + active * 0.45)
           + vec3(0.5, 0.8, 1.0) * brd * 0.07;

  float vig = 1.0 - length((vUv - 0.5) * 1.35);
  col *= clamp(vig, 0.0, 1.0);
  gl_FragColor = vec4(col, 1.0);
}
`

export function PixelGridEngine({ sectionIndexRef, tabVisibleRef }: EngineProps) {
  const matRef  = useRef<THREE.ShaderMaterial>(null)
  const lastSec = useRef(-1)
  const uniforms = useMemo(() => ({
    uTime: { value: 0 },
    uZoom: { value: 28.0 },
    uCol:  { value: new THREE.Vector3(0.0, 0.8, 1.0) },
  }), [])

  useFrame((state) => {
    if (!tabVisibleRef.current || !matRef.current) return
    const u = matRef.current.uniforms
    u.uTime.value = state.clock.elapsedTime
    const sec = sectionIndexRef.current
    if (sec !== lastSec.current) {
      lastSec.current = sec
      u.uZoom.value = 28.0 + sec * 8.0
      const c = activePreset.particleColor[sec % activePreset.particleColor.length]
      u.uCol.value.set(c[0], c[1], c[2])
    }
  })

  return (
    <mesh renderOrder={1}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial ref={matRef} uniforms={uniforms}
        vertexShader={fsVert} fragmentShader={pixelGridFrag}
        depthTest={false} depthWrite={false} toneMapped={false} />
    </mesh>
  )
}

// ── 10. HologramEngine ────────────────────────────────────────────────────────
// Holographic interference — Newton's rings + rotating spokes + scanlines.
// Spin speed and colour chroma increase per section.

const hologramFrag = /* glsl */ `
precision highp float;
uniform float uTime;
uniform float uSpin;
uniform vec3  uCol;
varying vec2  vUv;

void main() {
  vec2  uv   = vUv - 0.5;
  uv.x *= 1.78;
  float dist  = length(uv);
  float angle = atan(uv.y, uv.x);
  float t     = uTime * uSpin;

  /* Interference rings */
  float rings = cos(dist * 22.0 - t) * 0.5 + 0.5;

  /* Rotating spokes */
  float spokes = cos(angle * 7.0 + t * 1.8) * 0.5 + 0.5;

  /* Chromatic dispersion */
  float r = (0.5 + 0.5 * cos(dist * 22.0 - t))           * (0.65 + 0.35 * spokes);
  float g = (0.5 + 0.5 * cos(dist * 22.0 - t + 2.094))   * (0.65 + 0.35 * cos(angle * 7.0 + t * 1.8 + 1.047));
  float b = (0.5 + 0.5 * cos(dist * 22.0 - t + 4.188))   * (0.65 + 0.35 * cos(angle * 7.0 + t * 1.8 + 2.094));

  vec3 iridescent = vec3(r, g, b);
  vec3 col = mix(uCol, iridescent, 0.7) * (rings * 0.7 + spokes * 0.3);

  /* Hot-spot at centre */
  col += uCol * exp(-dist * dist * 3.5) * 0.55;

  /* Scan lines */
  float scan = 0.84 + 0.16 * step(0.5, fract(vUv.y * 130.0));
  col *= scan;

  /* Edge fade */
  col *= 1.0 - smoothstep(0.35, 0.55, dist);
  gl_FragColor = vec4(col, 1.0);
}
`

export function HologramEngine({ sectionIndexRef, tabVisibleRef }: EngineProps) {
  const matRef  = useRef<THREE.ShaderMaterial>(null)
  const lastSec = useRef(-1)
  const uniforms = useMemo(() => ({
    uTime: { value: 0 },
    uSpin: { value: 0.7 },
    uCol:  { value: new THREE.Vector3(0.0, 0.9, 1.0) },
  }), [])

  useFrame((state) => {
    if (!tabVisibleRef.current || !matRef.current) return
    const u = matRef.current.uniforms
    u.uTime.value = state.clock.elapsedTime
    const sec = sectionIndexRef.current
    if (sec !== lastSec.current) {
      lastSec.current = sec
      u.uSpin.value = 0.65 + sec * 0.15
      const c = activePreset.particleColor[sec % activePreset.particleColor.length]
      u.uCol.value.set(c[0], c[1], c[2])
    }
  })

  return (
    <mesh renderOrder={1}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial ref={matRef} uniforms={uniforms}
        vertexShader={fsVert} fragmentShader={hologramFrag}
        depthTest={false} depthWrite={false} toneMapped={false} />
    </mesh>
  )
}

// ═══════════════════════════════════════════════════════════════════════════
//  DOMAIN ENGINES — building / datacenter motifs, scroll-linked motion,
//  fixed palettes (no activePreset hue shifting). Suitable for swapping in
//  real atlas images later via TextureLoader + same shader.
// ═══════════════════════════════════════════════════════════════════════════

const ATLAS_SEGMENTS = 6
const ATLAS_CELL_W   = 256
const ATLAS_CELL_H   = 320

function drawTechAtlasSlide(
  ctx: CanvasRenderingContext2D,
  slideIdx: number,
  ox: number,
  oy: number,
  w: number,
  h: number,
) {
  const gSky = ctx.createLinearGradient(ox, oy, ox, oy + h)
  gSky.addColorStop(0.0,   '#071018')
  gSky.addColorStop(0.45,  '#0a1628')
  gSky.addColorStop(0.72,  '#0c1a35')
  gSky.addColorStop(1.0,   '#050a12')
  ctx.fillStyle = gSky
  ctx.fillRect(ox, oy, w, h)

  const cyan = '#5eead4'
  const ice  = '#7dd3fc'
  const ind  = '#818cf8'
  ctx.save()
  ctx.translate(ox, oy)

  const rnd = (a: number) => Math.abs(Math.sin(slideIdx * 19.413 + a * 7.917) * 43758.913) % 1

  if (slideIdx === 0) {
    /* Server aisle */
    ctx.fillStyle = '#0f172a'
    for (let i = -1; i < 14; i++) {
      const x = i * 22 + 8
      ctx.fillRect(x, 38, 16, h - 50)
      for (let r = 0; r < 9; r++) {
        ctx.fillStyle = rnd(r) > 0.35 ? cyan : '#1e293b'
        ctx.fillRect(x + 3, 50 + r * 28, 10, 6)
      }
      ctx.fillStyle = '#0f172a'
    }
    ctx.fillStyle = `${ice}66`
    ctx.fillRect(w * 0.48, 44, w * 0.04, h - 60)
  } else if (slideIdx === 1) {
    /* Network topology */
    const nodes: [number, number][] = []
    for (let n = 0; n < 16; n++) {
      nodes.push([(rnd(n) + 0.05) * w * 0.9 + 12, (rnd(n + 3) + 0.06) * h * 0.75 + 40])
    }
    ctx.strokeStyle = `${ind}99`
    ctx.lineWidth = 1.6
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        if (Math.abs(rnd(i * 20 + j) - 0.5) > 0.82) continue
        ctx.beginPath()
        ctx.moveTo(nodes[i][0], nodes[i][1])
        ctx.lineTo(nodes[j][0], nodes[j][1])
        ctx.stroke()
      }
    }
    ctx.fillStyle = cyan
    for (const [nx, ny] of nodes) {
      ctx.beginPath()
      ctx.arc(nx, ny, 4.2 + rnd(nx)*2, 0, Math.PI * 2)
      ctx.fill()
    }
  } else if (slideIdx === 2) {
    /* Cloud / edge schematic */
    for (let c = 0; c < 4; c++) {
      ctx.fillStyle = `${ice}44`
      const cx = 40 + c * 54 + rnd(c + 11) * 30
      const cy = 80 + rnd(c)*40
      ctx.beginPath()
      ctx.ellipse(cx, cy, 38, 16, rnd(c)*0.4 - 0.2, 0, Math.PI*2)
      ctx.fill()
    }
    ctx.strokeStyle = cyan
    ctx.lineWidth = 2
    for (let i = 0; i < 11; i++) {
      ctx.beginPath()
      ctx.moveTo(30 + rnd(i)* (w - 46), h * 0.55 + rnd(i)*8)
      ctx.lineTo(30 + rnd(i)*(w - 46), h * 0.82 + rnd(i)*4)
      ctx.stroke()
      ctx.fillStyle = ind
      ctx.beginPath()
      ctx.moveTo(w/2 + rnd(i)*120 - 60, h*0.38)
      ctx.lineTo(w/2 + rnd(i)*110 - 55, h*0.54)
      ctx.lineTo(w/2 + rnd(i)*108 - 48, h*0.54)
      ctx.fill()
    }
  } else if (slideIdx === 3) {
    /* IDE / codebase abstraction */
    for (let ln = 0; ln < 18; ln++) {
      let x = 16
      const y = 34 + ln * 15 + (rnd(ln) > 0.8 ? -2 : 0)
      const len = Math.floor(rnd(ln)* (w-x-30)) + 20
      const hueTint = rnd(ln + 44) > 0.72 ? cyan : rnd(ln) > 0.58 ? '#34d399' : ice
      ctx.fillStyle = `${hueTint}b3`
      ctx.fillRect(x, y + 5, Math.min(len, w - x - 12), 4)
      x += 16
      if (rnd(ln*2)>0.45) ctx.fillRect(x + len*0.4, y+5, rnd(ln)+24, 4)
    }
    ctx.strokeStyle = '#1e3a5200'
    ctx.strokeRect(10, 24, w-20, h-54)
    ctx.strokeStyle = `${cyan}77`
    ctx.strokeRect(10, 24, w - 20, h - 54)
  } else if (slideIdx === 4) {
    /* City skyline silhouettes — fixed amber windows only */
    const base = h * 0.58
    for (let i = 0; i < 26; i++) {
      const bw = rnd(i + 91) * 16 + 10
      const bh = rnd(i*(i % 11)) * 210 + 40
      const bx = i * 18 + rnd(i)*4
      ctx.fillStyle = '#111827'
      ctx.fillRect(bx, base - bh, bw + 14, bh)
      for (let wy = base - bh + 10; wy < base - 6; wy += 11) {
        for (let wx = bx + 3; wx < bx + bw + 11; wx += 9 + rnd(wx)*3) {
          if (rnd(wx+wy)>0.55) {
            ctx.fillStyle = `#fbbf24${rnd(wx) > 0.5 ? 'dd' : '88'}`
            ctx.fillRect(wx, wy, 4, 5)
          }
        }
      }
    }
    ctx.fillStyle = '#050810'
    ctx.fillRect(0, base, w + 80, h - base + 80)
    ctx.strokeStyle = '#1e293b'
    ctx.beginPath(); ctx.moveTo(0, base); ctx.lineTo(w, base); ctx.stroke()
  } else {
    /* Partnership handshake curves */
    ctx.strokeStyle = `${cyan}c8`
    ctx.lineWidth = 8
    ctx.lineCap = 'round'
    ctx.beginPath()
    ctx.moveTo(18, h * 0.58)
    ctx.bezierCurveTo(80, h * 0.18, w * 0.38, h * 0.14, w * 0.48, h * 0.48)
    ctx.stroke()

    ctx.strokeStyle = `${ice}c8`
    ctx.beginPath()
    ctx.moveTo(w - 22, h * 0.55)
    ctx.bezierCurveTo(w - 90, h * 0.20, w * 0.58, h * 0.12, w * 0.50, h * 0.48)
    ctx.stroke()

    ctx.fillStyle = `${ind}a6`
    ctx.beginPath()
    ctx.arc(w * 0.5, h * 0.505, 10, 0, Math.PI*2)
    ctx.fill()
    ctx.strokeStyle = cyan
    ctx.lineWidth = 2
    ctx.strokeRect(w * 0.5 - 70, h * 0.33, 140, 88)
    for (let s = -1; s < 14; s++) {
      ctx.strokeStyle = `${cyan}55`
      ctx.beginPath(); ctx.arc(w*0.5, h * 0.47, s*8, 0, Math.PI); ctx.stroke()
    }
  }
  ctx.restore()
}

function createTechDomainAtlasTexture(): THREE.CanvasTexture {
  const cv    = document.createElement('canvas')
  cv.width  = ATLAS_CELL_W * ATLAS_SEGMENTS
  cv.height = ATLAS_CELL_H
  const ctx   = cv.getContext('2d')!
  for (let s = 0; s < ATLAS_SEGMENTS; s++) {
    drawTechAtlasSlide(ctx, s, s * ATLAS_CELL_W, 0, ATLAS_CELL_W, ATLAS_CELL_H)
  }

  /* Subtle vignette overlay per strip cohesion */
  const vg = ctx.createRadialGradient(ATLAS_CELL_W * 3, ATLAS_CELL_H * 0.5, ATLAS_CELL_H * 0.2, ATLAS_CELL_W * 3, ATLAS_CELL_H * 0.5, ATLAS_CELL_W * 8)
  vg.addColorStop(0, 'rgba(0,0,0,0)')
  vg.addColorStop(1, 'rgba(0,0,0,0.22)')
  ctx.fillStyle = vg
  ctx.fillRect(0, 0, cv.width, cv.height)

  const tex = new THREE.CanvasTexture(cv)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.minFilter  = THREE.LinearFilter
  tex.magFilter  = THREE.LinearFilter
  tex.flipY      = true
  tex.generateMipmaps = false
  tex.needsUpdate = true
  return tex
}

const storyAtlasFrag = /* glsl */ `
precision highp float;

uniform sampler2D uAtlas;
uniform float uBlend;
uniform float uTime;
uniform float uFlash;

varying vec2 vUv;

void main() {
  float seg = ${ATLAS_SEGMENTS}.0;
  vec2 uv = vUv;
  uv += vec2(uFlash * 0.012 + sin(uTime * 0.05 + uv.y * 3.1415) * 0.0045,
             cos(uTime * 0.04 + uv.x * 3.1415) * 0.0035);

  float b = clamp(uBlend, 0.0, seg - 1.0 - 1.0e-4);
  float f0 = floor(b);
  float f1 = min(f0 + 1.0, seg - 1.0);
  float tmix = fract(b);

  vec2 cell0 = vec2((uv.x + f0) / seg, uv.y);
  vec2 cell1 = vec2((uv.x + f1) / seg, uv.y);
  vec3 c0 = texture2D(uAtlas, cell0).rgb;
  vec3 c1 = texture2D(uAtlas, cell1).rgb;

  /* Cross/stagger: corners shift slightly later; t=0 → 100% c0, t=1 → 100% c1 */
  float manhattan = abs(uv.x - 0.5) + abs(uv.y - 0.5);
  float crossAxis = abs(abs(uv.x - 0.5) - abs(uv.y - 0.5));
  float delay     = (manhattan * 0.11 + crossAxis * 0.10) * (1.0 - tmix) * 0.48;
  float blendAmt  = smoothstep(0.0, 1.0, tmix - delay + uFlash * 0.05);

  vec3 rgb = mix(c0, c1, clamp(blendAmt, 0.0, 1.0));
  gl_FragColor = vec4(rgb, 1.0);
}
`

/**
 * Smooth scroll-linked blend across six procedural IT slides (texture atlas).
 * Cross / quadrant-style transition — no reliance on preset colour palettes.
 */
export function TechStoryAtlasEngine({
  sectionIndexRef,
  interaction,
  tabVisibleRef,
  scrollProgressRef,
}: EngineProps) {
  const matRef       = useRef<THREE.ShaderMaterial>(null)
  const atlas        = useMemo(() => createTechDomainAtlasTexture(), [])
  const smoothBlend  = useRef(0)
  const tgtBlend     = useRef(0)
  const flashDecay   = useRef(0)

  const uniforms = useMemo(() => ({
    uAtlas: { value: atlas },
    uBlend: { value: 0 },
    uTime:  { value: 0 },
    uFlash: { value: 0 },
  }), [atlas])

  /* Do NOT dispose atlas in effect cleanup — React Strict Mode would dispose the
     GPU texture between dev remounts while ShaderMaterial still references it → black. */

  useFrame((state, dt) => {
    if (!matRef.current || !tabVisibleRef.current) return
    const u = matRef.current.uniforms
    const t = state.clock.elapsedTime
    u.uTime.value = t

    const prog = THREE.MathUtils.clamp(scrollProgressRef?.current ?? 0, 0, 1)
    const secBump = THREE.MathUtils.clamp(sectionIndexRef.current ?? 0, 0, ATLAS_SEGMENTS - 1) * 0.002
    /* Continuous scroll-driven chapter index + microscopic section cohesion */
    tgtBlend.current =
      THREE.MathUtils.clamp(prog * (ATLAS_SEGMENTS - 1) + secBump * 0.08, 0, ATLAS_SEGMENTS - 1 - 1e-4)

    smoothBlend.current += (tgtBlend.current - smoothBlend.current)
      * Math.min(dt * 3.25, 0.22)

    u.uBlend.value = smoothBlend.current

    if (interaction.current.newClick) flashDecay.current = 1
    flashDecay.current = THREE.MathUtils.lerp(flashDecay.current, 0, dt * 4)
    u.uFlash.value = flashDecay.current * 0.55
  })

  return (
    <mesh renderOrder={1}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial ref={matRef} uniforms={uniforms}
        vertexShader={fsVert} fragmentShader={storyAtlasFrag}
        depthTest={false} depthWrite={false} toneMapped={false} />
    </mesh>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
//  ARCHITECT — instanced prism towers — fixed graphite / cyan trims
// ─────────────────────────────────────────────────────────────────────────────

const ARCH_COUNT = 44

function rand01(seed: number) {
  const x = Math.sin(seed * 12.9898) * 43758.5453
  return x - Math.floor(x)
}

export function ArchitectClusterEngine({
  sectionIndexRef,
  interaction,
  tabVisibleRef,
  scrollProgressRef,
}: EngineProps) {
  const meshRef       = useRef<THREE.InstancedMesh>(null)
  const dummy         = useMemo(() => new THREE.Object3D(), [])
  const baseHeights   = useMemo(() => {
    const a = new Float32Array(ARCH_COUNT)
    for (let i = 0; i < ARCH_COUNT; i++)
      a[i] = 0.14 + rand01(i * 4.917 + 81.03) ** 1.85 * 1.35
    return a
  }, [])
  const smoothGrowth  = useRef(1)
  const { geoA, matA } = useMemo(() => ({
    geoA: new THREE.BoxGeometry(1, 1, 1),
    matA: new THREE.MeshBasicMaterial({
      color:       0x1e293b,
      transparent: true,
      opacity:     0.94,
      depthWrite:  false,
    }),
  }), [])

  useEffect(() => () => {
    geoA.dispose()
    matA.dispose()
  }, [geoA, matA])

  useFrame((state, dt) => {
    const im = meshRef.current
    if (!im || !tabVisibleRef.current) return
    const t = state.clock.elapsedTime

    const scroll = THREE.MathUtils.clamp(scrollProgressRef?.current ?? 0, 0, 1)
    const sec    = THREE.MathUtils.clamp(sectionIndexRef.current ?? 0, 0, 40)
    const tgtG   = THREE.MathUtils.lerp(0.42, 1.38,
      THREE.MathUtils.clamp(scroll * 0.85 + sec * 0.03, 0, 1))
    smoothGrowth.current += (tgtG - smoothGrowth.current) * Math.min(dt * 2.8, 0.18)

    const G = smoothGrowth.current
    const cxSpread = ARCH_COUNT * 0.13 * 0.5

    let idxMs = 0
    const cols = Math.ceil(Math.sqrt(ARCH_COUNT * 1.05))
    for (let i = 0; i < ARCH_COUNT; i++) {
      const iy = Math.floor(i / cols)
      const ix = i % cols
      const rx = ix + rand01(i * 71.113) - 0.42
      const rz = iy + rand01(i * 33.917) - 0.52
      const x  = (rx / cols - 0.52) * 8.8 - cxSpread * 0.35
      const z  = rz * (-0.36) + 2.85
      const bh = baseHeights[i]
      const h  = THREE.MathUtils.clamp(G * bh + rand01(i) * G * 0.18, 0.08, 3.55)

      dummy.position.set(x, -2.92 + h * 0.5 + 0.22, z)
      dummy.scale.set((0.12 + rand01(i * 101) * 0.08) * G, h, (0.12 + rand01(i * 50) * 0.085) * G)
      dummy.rotation.y = rand01(i * 91.313) * 0.035
      dummy.updateMatrix()
      im.setMatrixAt(idxMs++, dummy.matrix)
    }
    im.instanceMatrix.needsUpdate = true

    im.rotation.y = THREE.MathUtils.lerp(im.rotation.y,
      interaction.current.mx * (0.1 + scroll * 0.05), dt * 1.85)
    im.position.x =
      THREE.MathUtils.lerp(0,
        interaction.current.mx * 0.22 + Math.sin(t * 0.12) * scroll * 0.04, dt * 2.2)
    im.rotation.x =
      THREE.MathUtils.lerp(im.rotation.x, 0.1 + interaction.current.my * 0.065, dt * 1.55)

    /* Smooth unified scale creep with scroll */
    const tgtScl = 1.02 + scroll * 0.11
    im.scale.setScalar(
      THREE.MathUtils.lerp(im.scale.x, tgtScl, Math.min(dt * 3.25, 1)),
    )
  })

  return (
    <instancedMesh
      ref={meshRef}
      args={[geoA, matA, ARCH_COUNT]}
      position={[0, 0, -0.92]}
      frustumCulled={false}
      renderOrder={1}
    />
  )
}

// ─────────────────────────────────────────────────────────────────────────────
//  SERVERHALL — datacenter aisles — fixed cyan LEDs, smooth depth with scroll
// ─────────────────────────────────────────────────────────────────────────────

const SERVER_PAIR = 38 /* 19 bays × two sides */

function bayJitter(seed: number) {
  const x = Math.sin(seed * 9.811 + 201.917) * 43758
  return x - Math.floor(x)
}

export function DatacenterAislesEngine({
  interaction,
  tabVisibleRef,
  scrollProgressRef,
}: EngineProps) {
  const grpRef      = useRef<THREE.Group>(null)
  const rackRef     = useRef<THREE.InstancedMesh>(null)
  const ledStripRef = useRef<THREE.InstancedMesh>(null)
  const dummy       = useMemo(() => new THREE.Object3D(), [])
  const smoothFwd   = useRef(0)
  const ledBoost    = useRef(0)

  const { rackGeo, ledGeo, rackMat, ledMat } = useMemo(() => ({
    rackGeo: new THREE.BoxGeometry(0.68, 1.94, 0.15),
    ledGeo:  new THREE.BoxGeometry(0.55, 0.06, 0.035),
    rackMat: new THREE.MeshBasicMaterial({
      color:       0x111827,
      transparent: true,
      opacity:     0.94,
      depthWrite:  false,
    }),
    ledMat: new THREE.MeshBasicMaterial({
      color:       0x5eead4,
      blending:    THREE.AdditiveBlending,
      transparent: true,
      opacity:     0.58,
      depthWrite:  false,
    }),
  }), [])

  useEffect(() => () => {
    rackGeo.dispose()
    ledGeo.dispose()
    rackMat.dispose()
    ledMat.dispose()
  }, [rackGeo, ledGeo, rackMat, ledMat])

  useFrame((state, dt) => {
    const grp = grpRef.current
    const ir  = rackRef.current
    const il  = ledStripRef.current
    if (!grp || !ir || !il || !tabVisibleRef.current) return

    const scr = THREE.MathUtils.clamp(scrollProgressRef?.current ?? 0, 0, 1)
    const tgtZ = THREE.MathUtils.lerp(2.82, -2.55, scr) + interaction.current.mx * -0.09
    smoothFwd.current += (tgtZ - smoothFwd.current) * Math.min(dt * 2.85, 0.22)

    grp.position.z = smoothFwd.current
    grp.rotation.y =
      THREE.MathUtils.lerp(grp.rotation.y, interaction.current.mx * -0.08, dt * 1.85)
    grp.position.x = THREE.MathUtils.lerp(
      grp.position.x,
      interaction.current.mx * 0.11,
      Math.min(dt * 2.2, 1),
    )

    if (interaction.current.newClick) ledBoost.current = 1
    ledBoost.current = THREE.MathUtils.lerp(ledBoost.current, 0, dt * 3.8)

    const tw = state.clock.elapsedTime * (0.95 + scr * 1.2)
    const flick = Math.sin(tw + interaction.current.cy * 1.13) * 0.065

    const half = SERVER_PAIR >>> 1
    const gap  = THREE.MathUtils.lerp(1.94, 1.66, scr)
    const depthStep = THREE.MathUtils.lerp(-0.87, -0.98, THREE.MathUtils.clamp(scr * 1.08, 0, 1))
    const depthBase = scr * -2.1
    let k = 0
    const rackYCenter = -2.94 + 1.94 * 0.5 + 0.06

    for (let bay = 0; bay < half; bay++) {
      const zs        = bay * depthStep + depthBase
      const bayWobble = (bayJitter(bay + 7) - 0.5) * 0.038

      for (const sx of [-1, 1] as const) {
        const xRack = sx * gap

        dummy.position.set(xRack + bayWobble * sx, rackYCenter, zs)
        dummy.rotation.set(0, sx * flick * -0.04, sx * flick * -0.02)
        dummy.scale.setScalar(1)
        dummy.updateMatrix()
        ir.setMatrixAt(k, dummy.matrix)

        dummy.position.set(xRack - sx * 0.065 + bayWobble * sx, -2.94 + 0.94, zs)
        dummy.rotation.set(-0.04 * flick, sx * -0.04, sx * flick * -0.03)
        const ledPump = THREE.MathUtils.clamp(scr + ledBoost.current * 0.82, 0, 1)
        dummy.scale.set(
          THREE.MathUtils.lerp(1, 1.22 + ledBoost.current * 0.42, ledPump),
          1 + flick * sx * -0.08,
          1.06 + flick * sx * -0.08,
        )
        dummy.updateMatrix()
        il.setMatrixAt(k, dummy.matrix)

        k++
      }
    }
    ir.instanceMatrix.needsUpdate = true
    il.instanceMatrix.needsUpdate = true

    ledMat.opacity = THREE.MathUtils.clamp(
      0.45 + scr * 0.34 + flick * 0.14 + ledBoost.current * 0.36,
      0.31,
      0.93,
    )
    rackMat.opacity = THREE.MathUtils.clamp(0.93 + flick * 0.015 - ledBoost.current * 0.02, 0.82, 0.97)
  })

  return (
    <group ref={grpRef} renderOrder={1}>
      <instancedMesh ref={rackRef} args={[rackGeo, rackMat, SERVER_PAIR]} />
      <instancedMesh ref={ledStripRef} args={[ledGeo, ledMat, SERVER_PAIR]} />
    </group>
  )
}

/**
 * ┌──────────────────────────────────────────────────────────────────────────┐
 * │  SCENE PRESETS  –  edit ACTIVE_SCENE_PRESET to switch the whole look     │
 * ├──────────────────┬───────────────────────────────────────────────────────┤
 * │  ORIGINAL 8                                                              │
 * │  'ocean'         │  Dark stormy ocean  · glowing ICE-BLUE sphere         │
 * │  'nebula'        │  Deep-space nebula  · PURPLE / MAGENTA particles      │
 * │  'aurora'        │  Aurora borealis    · TEAL / GREEN curtain shimmer    │
 * │  'crimson'       │  Volcanic void      · RED / ORANGE molten sphere      │
 * │  'gold'          │  Luxury dark gold   · AMBER / GOLD horizon glow       │
 * │  'matrix'        │  Hacker terminal    · BRIGHT-GREEN data rain          │
 * │  'ice'           │  Arctic crystal     · PLATINUM / ICY-WHITE sphere     │
 * │  'midnight'      │  Indigo galaxy      · DEEP-BLUE / SILVER comet        │
 * ├──────────────────┼───────────────────────────────────────────────────────┤
 * │  NEW 10                                                                  │
 * │  'cyber'         │  Cyberpunk city     · NEON CYAN + HOT PINK contrast   │
 * │  'solar'         │  Solar corona       · BLAZING WHITE-YELLOW flare      │
 * │  'void'          │  Absolute void      · NEAR-BLACK / ghost SILVER       │
 * │  'rose'          │  Blossom neon       · DEEP ROSE / cherry pink         │
 * │  'toxic'         │  Radioactive        · ACID LIME / neon yellow-green   │
 * │  'copper'        │  Steampunk forge    · WARM COPPER / bronze            │
 * │  'sapphire'      │  Electric royal     · VIVID COBALT / electric blue    │
 * │  'sunset'        │  Desert sunset      · ORANGE + VIOLET dusk blend      │
 * │  'neon'          │  Pure neon night    · FUCHSIA / electric magenta      │
 * │  'steel'         │  Cold industrial    · GUNMETAL / cool STEEL BLUE      │
 * └──────────────────┴───────────────────────────────────────────────────────┘
 *
 * Particle formations also change per page section:
 *   §0 Hero        → glowing sphere / crystal gem
 *   §1 Philosophy  → DNA double helix
 *   §2 Capabilities→ circuit grid panel
 *   §3 Work        → rising vortex column
 *   §4 Team        → scattered debris cloud
 *   §5 Contact     → V-chevron formation
 */

export type ScenePreset =
  | 'ocean'    | 'nebula'   | 'aurora'  | 'crimson'
  | 'gold'     | 'matrix'   | 'ice'     | 'midnight'
  | 'cyber'    | 'solar'    | 'void'    | 'rose'
  | 'toxic'    | 'copper'   | 'sapphire'| 'sunset'
  | 'neon'     | 'steel'

// ─── ↓ CHANGE THIS ONE LINE to switch the whole background ↓ ───────────────
export const ACTIVE_SCENE_PRESET: ScenePreset = 'crimson'
// ────────────────────────────────────────────────────────────────────────────

export type PresetConfig = {
  label:         string
  /** WebGL context clear colour */
  bgColor:       string
  /** Fog colour (matches bgColor for depth fade) */
  fogColor:      string
  fogNear:       number
  fogFar:        number
  /**
   * Sky-texture canvas gradient stops top→bottom.
   * 8 values [ y0_colour, y1_colour, … ] with y values 0→1.
   */
  skyGradient:   Array<{ y: number; color: string }>
  /** Horizon radial glow (inner, outer alpha). Used in canvas & shader. */
  glowInner:     string
  glowOuter:     string
  /** Shader uniforms (normalised 0–1 RGB) */
  horizonGlow:   [number, number, number]   // large soft glow band
  centreBloom:   [number, number, number]   // tight central bloom
  waveColor:     [number, number, number]   // ocean crest / wave overlay
  skyWisp:       [number, number, number]   // cloud / wisp overlay
  rippleColor:   [number, number, number]   // click ripple ring
  /** Particle colour per section [r, g, b] 0–1 */
  particleColor: [number, number, number][]
  hasOcean:      boolean
  hasStars:      boolean
  hasGrid:       boolean
}

export const SCENE_PRESETS: Record<ScenePreset, PresetConfig> = {

  /* ─── 1. OCEAN ──────────────────────────────────────────────────────────── */
  ocean: {
    label:   'Dark stormy ocean  (hashgraphvc-style ice-blue)',
    bgColor: '#010c22',
    fogColor:'#010c22',
    fogNear: 12, fogFar: 32,
    skyGradient: [
      { y: 0.00, color: '#010820' },
      { y: 0.20, color: '#021540' },
      { y: 0.42, color: '#042060' },
      { y: 0.54, color: '#082e88' },
      { y: 0.60, color: '#1040a8' },
      { y: 0.65, color: '#062050' },
      { y: 0.78, color: '#031530' },
      { y: 1.00, color: '#010c1e' },
    ],
    glowInner:   'rgba(30, 90, 220, 0.70)',
    glowOuter:   'rgba(0, 0, 0, 0.00)',
    horizonGlow: [0.10, 0.32, 0.82],
    centreBloom: [0.18, 0.48, 1.00],
    waveColor:   [0.08, 0.26, 0.62],
    skyWisp:     [0.025, 0.072, 0.22],
    rippleColor: [0.15, 0.45, 1.00],
    particleColor: [
      [0.55, 0.82, 1.00],
      [0.65, 0.88, 1.00],
      [0.40, 0.72, 0.98],
      [0.50, 0.78, 1.00],
      [0.72, 0.90, 1.00],
      [0.60, 0.85, 1.00],
    ],
    hasOcean: true, hasStars: false, hasGrid: false,
  },

  /* ─── 2. NEBULA ─────────────────────────────────────────────────────────── */
  nebula: {
    label:   'Deep-space nebula  (purple / magenta particles)',
    bgColor: '#06010f',
    fogColor:'#06010f',
    fogNear: 14, fogFar: 38,
    skyGradient: [
      { y: 0.00, color: '#04000c' },
      { y: 0.18, color: '#0a0220' },
      { y: 0.38, color: '#150540' },
      { y: 0.52, color: '#22086a' },
      { y: 0.60, color: '#320e90' },
      { y: 0.65, color: '#180450' },
      { y: 0.80, color: '#0a0228' },
      { y: 1.00, color: '#04000e' },
    ],
    glowInner:   'rgba(100, 30, 220, 0.65)',
    glowOuter:   'rgba(0, 0, 0, 0.00)',
    horizonGlow: [0.38, 0.08, 0.88],
    centreBloom: [0.65, 0.18, 1.00],
    waveColor:   [0.28, 0.06, 0.65],
    skyWisp:     [0.15, 0.04, 0.35],
    rippleColor: [0.70, 0.20, 1.00],
    particleColor: [
      [0.80, 0.40, 1.00],
      [0.90, 0.25, 0.95],
      [0.60, 0.50, 1.00],
      [1.00, 0.35, 0.90],
      [0.70, 0.55, 1.00],
      [0.85, 0.30, 0.98],
    ],
    hasOcean: false, hasStars: true, hasGrid: false,
  },

  /* ─── 3. AURORA ─────────────────────────────────────────────────────────── */
  aurora: {
    label:   'Aurora borealis  (teal / green shimmer)',
    bgColor: '#010f10',
    fogColor:'#010f10',
    fogNear: 12, fogFar: 30,
    skyGradient: [
      { y: 0.00, color: '#010c0e' },
      { y: 0.15, color: '#021a1c' },
      { y: 0.35, color: '#032a2a' },
      { y: 0.50, color: '#034040' },
      { y: 0.58, color: '#065858' },
      { y: 0.64, color: '#023030' },
      { y: 0.80, color: '#011a1a' },
      { y: 1.00, color: '#010c0c' },
    ],
    glowInner:   'rgba(10, 200, 180, 0.55)',
    glowOuter:   'rgba(0, 0, 0, 0.00)',
    horizonGlow: [0.04, 0.78, 0.65],
    centreBloom: [0.10, 1.00, 0.82],
    waveColor:   [0.03, 0.55, 0.48],
    skyWisp:     [0.02, 0.25, 0.22],
    rippleColor: [0.08, 0.90, 0.75],
    particleColor: [
      [0.20, 0.95, 0.75],
      [0.10, 1.00, 0.60],
      [0.30, 0.88, 0.80],
      [0.15, 0.92, 0.70],
      [0.25, 0.98, 0.85],
      [0.18, 0.95, 0.72],
    ],
    hasOcean: true, hasStars: false, hasGrid: false,
  },

  /* ─── 4. CRIMSON ────────────────────────────────────────────────────────── */
  crimson: {
    label:   'Volcanic void  (red / orange molten sphere)',
    bgColor: '#0f0202',
    fogColor:'#0f0202',
    fogNear: 10, fogFar: 28,
    skyGradient: [
      { y: 0.00, color: '#0c0101' },
      { y: 0.18, color: '#1a0404' },
      { y: 0.38, color: '#280a04' },
      { y: 0.52, color: '#3d0e06' },
      { y: 0.60, color: '#5a1208' },
      { y: 0.65, color: '#300805' },
      { y: 0.80, color: '#1a0402' },
      { y: 1.00, color: '#0c0101' },
    ],
    glowInner:   'rgba(200, 50, 10, 0.65)',
    glowOuter:   'rgba(0, 0, 0, 0.00)',
    horizonGlow: [0.82, 0.18, 0.04],
    centreBloom: [1.00, 0.35, 0.08],
    waveColor:   [0.60, 0.12, 0.04],
    skyWisp:     [0.28, 0.06, 0.02],
    rippleColor: [1.00, 0.40, 0.10],
    particleColor: [
      [1.00, 0.42, 0.10],
      [1.00, 0.28, 0.05],
      [1.00, 0.55, 0.15],
      [0.95, 0.35, 0.08],
      [1.00, 0.48, 0.12],
      [0.90, 0.30, 0.06],
    ],
    hasOcean: true, hasStars: false, hasGrid: false,
  },

  /* ─── 5. GOLD ───────────────────────────────────────────────────────────── */
  gold: {
    label:   'Luxury dark gold  (amber / champagne horizon glow)',
    bgColor: '#0c0800',
    fogColor:'#0c0800',
    fogNear: 14, fogFar: 36,
    skyGradient: [
      { y: 0.00, color: '#0a0600' },
      { y: 0.18, color: '#160e00' },
      { y: 0.38, color: '#221500' },
      { y: 0.52, color: '#341e00' },
      { y: 0.60, color: '#4a2a00' },
      { y: 0.65, color: '#281600' },
      { y: 0.80, color: '#140c00' },
      { y: 1.00, color: '#0a0600' },
    ],
    glowInner:   'rgba(200, 130, 10, 0.60)',
    glowOuter:   'rgba(0, 0, 0, 0.00)',
    horizonGlow: [0.78, 0.50, 0.05],
    centreBloom: [1.00, 0.72, 0.12],
    waveColor:   [0.55, 0.35, 0.02],
    skyWisp:     [0.25, 0.16, 0.01],
    rippleColor: [1.00, 0.75, 0.20],
    particleColor: [
      [1.00, 0.82, 0.28],
      [1.00, 0.72, 0.18],
      [1.00, 0.88, 0.35],
      [0.95, 0.78, 0.22],
      [1.00, 0.85, 0.30],
      [0.98, 0.75, 0.20],
    ],
    hasOcean: false, hasStars: false, hasGrid: false,
  },

  /* ─── 6. MATRIX ─────────────────────────────────────────────────────────── */
  matrix: {
    label:   'Hacker terminal  (bright-green data stream)',
    bgColor: '#000902',
    fogColor:'#000902',
    fogNear: 10, fogFar: 26,
    skyGradient: [
      { y: 0.00, color: '#000800' },
      { y: 0.18, color: '#001200' },
      { y: 0.38, color: '#001a00' },
      { y: 0.52, color: '#002500' },
      { y: 0.60, color: '#003200' },
      { y: 0.65, color: '#001c00' },
      { y: 0.80, color: '#001000' },
      { y: 1.00, color: '#000800' },
    ],
    glowInner:   'rgba(0, 200, 60, 0.60)',
    glowOuter:   'rgba(0, 0, 0, 0.00)',
    horizonGlow: [0.02, 0.75, 0.12],
    centreBloom: [0.05, 1.00, 0.20],
    waveColor:   [0.01, 0.52, 0.08],
    skyWisp:     [0.01, 0.22, 0.04],
    rippleColor: [0.08, 1.00, 0.22],
    particleColor: [
      [0.20, 1.00, 0.35],
      [0.12, 0.95, 0.28],
      [0.28, 1.00, 0.45],
      [0.15, 0.92, 0.32],
      [0.22, 0.98, 0.38],
      [0.18, 1.00, 0.30],
    ],
    hasOcean: false, hasStars: false, hasGrid: true,
  },

  /* ─── 7. ICE ────────────────────────────────────────────────────────────── */
  ice: {
    label:   'Arctic crystal  (platinum / icy-white sphere)',
    bgColor: '#020c18',
    fogColor:'#020c18',
    fogNear: 16, fogFar: 40,
    skyGradient: [
      { y: 0.00, color: '#020c18' },
      { y: 0.18, color: '#051828' },
      { y: 0.38, color: '#082438' },
      { y: 0.52, color: '#0d3252' },
      { y: 0.60, color: '#124068' },
      { y: 0.65, color: '#0a2848' },
      { y: 0.80, color: '#051830' },
      { y: 1.00, color: '#020c18' },
    ],
    glowInner:   'rgba(160, 210, 255, 0.55)',
    glowOuter:   'rgba(0, 0, 0, 0.00)',
    horizonGlow: [0.62, 0.82, 1.00],
    centreBloom: [0.80, 0.92, 1.00],
    waveColor:   [0.42, 0.62, 0.88],
    skyWisp:     [0.18, 0.30, 0.50],
    rippleColor: [0.75, 0.90, 1.00],
    particleColor: [
      [0.90, 0.96, 1.00],
      [0.82, 0.92, 0.98],
      [0.88, 0.95, 1.00],
      [0.85, 0.93, 0.99],
      [0.92, 0.97, 1.00],
      [0.88, 0.94, 1.00],
    ],
    hasOcean: true, hasStars: false, hasGrid: false,
  },

  /* ─── 8. MIDNIGHT ───────────────────────────────────────────────────────── */
  midnight: {
    label:   'Indigo galaxy  (deep-blue / silver star comet)',
    bgColor: '#020412',
    fogColor:'#020412',
    fogNear: 18, fogFar: 44,
    skyGradient: [
      { y: 0.00, color: '#020412' },
      { y: 0.15, color: '#04081e' },
      { y: 0.32, color: '#060c28' },
      { y: 0.50, color: '#08123a' },
      { y: 0.58, color: '#0a1850' },
      { y: 0.65, color: '#060e38' },
      { y: 0.80, color: '#040824' },
      { y: 1.00, color: '#020412' },
    ],
    glowInner:   'rgba(60, 80, 200, 0.50)',
    glowOuter:   'rgba(0, 0, 0, 0.00)',
    horizonGlow: [0.22, 0.30, 0.80],
    centreBloom: [0.40, 0.52, 1.00],
    waveColor:   [0.15, 0.22, 0.60],
    skyWisp:     [0.06, 0.10, 0.28],
    rippleColor: [0.45, 0.60, 1.00],
    particleColor: [
      [0.80, 0.88, 1.00],
      [0.72, 0.82, 0.98],
      [0.88, 0.92, 1.00],
      [0.65, 0.80, 0.96],
      [0.85, 0.90, 1.00],
      [0.75, 0.85, 0.98],
    ],
    hasOcean: false, hasStars: true, hasGrid: false,
  },

  /* ─── 9. CYBER ──────────────────────────────────────────────────────────── */
  /* Cyberpunk city night — electric cyan horizon, hot-pink particle accents   */
  cyber: {
    label:   'Cyberpunk city  (neon CYAN + HOT PINK contrast)',
    bgColor: '#00060f',
    fogColor:'#00060f',
    fogNear: 10, fogFar: 28,
    skyGradient: [
      { y: 0.00, color: '#000509' },
      { y: 0.18, color: '#000e18' },
      { y: 0.36, color: '#001a28' },
      { y: 0.50, color: '#002838' },
      { y: 0.58, color: '#003848' },
      { y: 0.64, color: '#001e2e' },
      { y: 0.80, color: '#000e1a' },
      { y: 1.00, color: '#000508' },
    ],
    glowInner:   'rgba(0, 220, 240, 0.68)',
    glowOuter:   'rgba(0, 0, 0, 0.00)',
    horizonGlow: [0.02, 0.85, 0.95],
    centreBloom: [0.02, 1.00, 1.00],
    waveColor:   [0.01, 0.55, 0.65],
    skyWisp:     [0.01, 0.22, 0.28],
    rippleColor: [1.00, 0.15, 0.68],
    particleColor: [
      [0.05, 0.95, 1.00],
      [1.00, 0.12, 0.62],
      [0.05, 1.00, 0.88],
      [0.98, 0.18, 0.72],
      [0.08, 0.90, 1.00],
      [1.00, 0.22, 0.68],
    ],
    hasOcean: false, hasStars: false, hasGrid: true,
  },

  /* ─── 10. SOLAR ─────────────────────────────────────────────────────────── */
  /* Solar corona — blazing white-yellow core, scorched deep-orange atmosphere */
  solar: {
    label:   'Solar corona  (blazing WHITE-YELLOW flare)',
    bgColor: '#0e0400',
    fogColor:'#0e0400',
    fogNear: 10, fogFar: 28,
    skyGradient: [
      { y: 0.00, color: '#0c0300' },
      { y: 0.15, color: '#1e0800' },
      { y: 0.32, color: '#300e00' },
      { y: 0.48, color: '#501a00' },
      { y: 0.58, color: '#783000' },
      { y: 0.64, color: '#401800' },
      { y: 0.80, color: '#1e0800' },
      { y: 1.00, color: '#0c0300' },
    ],
    glowInner:   'rgba(255, 210, 60, 0.72)',
    glowOuter:   'rgba(0, 0, 0, 0.00)',
    horizonGlow: [1.00, 0.72, 0.12],
    centreBloom: [1.00, 0.95, 0.60],
    waveColor:   [0.80, 0.45, 0.02],
    skyWisp:     [0.35, 0.18, 0.01],
    rippleColor: [1.00, 0.92, 0.30],
    particleColor: [
      [1.00, 0.96, 0.65],
      [1.00, 0.85, 0.28],
      [1.00, 0.78, 0.18],
      [1.00, 0.90, 0.42],
      [1.00, 0.82, 0.22],
      [1.00, 0.94, 0.52],
    ],
    hasOcean: false, hasStars: false, hasGrid: false,
  },

  /* ─── 11. VOID ──────────────────────────────────────────────────────────── */
  /* Absolute void — near-black abyss with ghostly silver particles            */
  void: {
    label:   'Absolute void  (near-BLACK / ghost SILVER)',
    bgColor: '#000000',
    fogColor:'#000000',
    fogNear: 8, fogFar: 22,
    skyGradient: [
      { y: 0.00, color: '#000000' },
      { y: 0.20, color: '#020204' },
      { y: 0.40, color: '#040408' },
      { y: 0.54, color: '#060610' },
      { y: 0.62, color: '#080818' },
      { y: 0.68, color: '#04040c' },
      { y: 0.82, color: '#020206' },
      { y: 1.00, color: '#000000' },
    ],
    glowInner:   'rgba(50, 52, 70, 0.35)',
    glowOuter:   'rgba(0, 0, 0, 0.00)',
    horizonGlow: [0.16, 0.16, 0.22],
    centreBloom: [0.28, 0.28, 0.38],
    waveColor:   [0.08, 0.08, 0.12],
    skyWisp:     [0.04, 0.04, 0.06],
    rippleColor: [0.55, 0.58, 0.72],
    particleColor: [
      [0.68, 0.70, 0.78],
      [0.52, 0.54, 0.62],
      [0.78, 0.80, 0.88],
      [0.58, 0.60, 0.70],
      [0.72, 0.74, 0.82],
      [0.62, 0.64, 0.74],
    ],
    hasOcean: false, hasStars: true, hasGrid: false,
  },

  /* ─── 12. ROSE ──────────────────────────────────────────────────────────── */
  /* Blossom neon — dark wine base, deep rose/cherry pink horizon & particles  */
  rose: {
    label:   'Blossom neon  (DEEP ROSE / cherry pink)',
    bgColor: '#0e0109',
    fogColor:'#0e0109',
    fogNear: 10, fogFar: 28,
    skyGradient: [
      { y: 0.00, color: '#0c0108' },
      { y: 0.18, color: '#180210' },
      { y: 0.36, color: '#260418' },
      { y: 0.50, color: '#380625' },
      { y: 0.58, color: '#500835' },
      { y: 0.64, color: '#300520' },
      { y: 0.80, color: '#180210' },
      { y: 1.00, color: '#0c0108' },
    ],
    glowInner:   'rgba(220, 38, 105, 0.62)',
    glowOuter:   'rgba(0, 0, 0, 0.00)',
    horizonGlow: [0.88, 0.08, 0.38],
    centreBloom: [1.00, 0.18, 0.55],
    waveColor:   [0.62, 0.05, 0.28],
    skyWisp:     [0.26, 0.02, 0.12],
    rippleColor: [1.00, 0.30, 0.65],
    particleColor: [
      [1.00, 0.35, 0.65],
      [1.00, 0.20, 0.50],
      [0.98, 0.48, 0.75],
      [1.00, 0.28, 0.58],
      [0.95, 0.42, 0.70],
      [1.00, 0.32, 0.62],
    ],
    hasOcean: true, hasStars: false, hasGrid: false,
  },

  /* ─── 13. TOXIC ─────────────────────────────────────────────────────────── */
  /* Radioactive — acid lime / neon yellow-green.  Totally different from the  */
  /* soft hacker green of 'matrix'.                                            */
  toxic: {
    label:   'Radioactive  (ACID LIME / neon yellow-green)',
    bgColor: '#030800',
    fogColor:'#030800',
    fogNear: 10, fogFar: 26,
    skyGradient: [
      { y: 0.00, color: '#020600' },
      { y: 0.18, color: '#041000' },
      { y: 0.36, color: '#081800' },
      { y: 0.50, color: '#0e2200' },
      { y: 0.58, color: '#183000' },
      { y: 0.64, color: '#0c1e00' },
      { y: 0.80, color: '#060e00' },
      { y: 1.00, color: '#020600' },
    ],
    glowInner:   'rgba(148, 230, 0, 0.68)',
    glowOuter:   'rgba(0, 0, 0, 0.00)',
    horizonGlow: [0.55, 0.90, 0.00],
    centreBloom: [0.72, 1.00, 0.02],
    waveColor:   [0.32, 0.58, 0.00],
    skyWisp:     [0.14, 0.25, 0.00],
    rippleColor: [0.82, 1.00, 0.05],
    particleColor: [
      [0.75, 1.00, 0.05],
      [0.62, 0.96, 0.00],
      [0.85, 1.00, 0.10],
      [0.68, 0.92, 0.02],
      [0.80, 1.00, 0.08],
      [0.70, 0.98, 0.03],
    ],
    hasOcean: false, hasStars: false, hasGrid: true,
  },

  /* ─── 14. COPPER ────────────────────────────────────────────────────────── */
  /* Steampunk forge — rich warm copper/bronze glow, dark brown depths         */
  copper: {
    label:   'Steampunk forge  (warm COPPER / bronze)',
    bgColor: '#0a0400',
    fogColor:'#0a0400',
    fogNear: 12, fogFar: 30,
    skyGradient: [
      { y: 0.00, color: '#080300' },
      { y: 0.18, color: '#140700' },
      { y: 0.36, color: '#200c00' },
      { y: 0.50, color: '#301400' },
      { y: 0.58, color: '#441e00' },
      { y: 0.64, color: '#281000' },
      { y: 0.80, color: '#140700' },
      { y: 1.00, color: '#080300' },
    ],
    glowInner:   'rgba(185, 95, 22, 0.65)',
    glowOuter:   'rgba(0, 0, 0, 0.00)',
    horizonGlow: [0.72, 0.36, 0.08],
    centreBloom: [0.92, 0.52, 0.16],
    waveColor:   [0.50, 0.22, 0.04],
    skyWisp:     [0.22, 0.10, 0.02],
    rippleColor: [1.00, 0.62, 0.20],
    particleColor: [
      [0.95, 0.55, 0.20],
      [0.85, 0.42, 0.12],
      [1.00, 0.64, 0.25],
      [0.88, 0.48, 0.15],
      [0.92, 0.58, 0.22],
      [0.80, 0.40, 0.10],
    ],
    hasOcean: false, hasStars: false, hasGrid: false,
  },

  /* ─── 15. SAPPHIRE ──────────────────────────────────────────────────────── */
  /* Electric royal blue — punchier and more vivid than 'ocean' or 'midnight'  */
  sapphire: {
    label:   'Electric royal  (vivid COBALT / electric blue)',
    bgColor: '#000318',
    fogColor:'#000318',
    fogNear: 14, fogFar: 36,
    skyGradient: [
      { y: 0.00, color: '#000212' },
      { y: 0.15, color: '#000520' },
      { y: 0.32, color: '#000a35' },
      { y: 0.50, color: '#00104e' },
      { y: 0.58, color: '#001868' },
      { y: 0.64, color: '#000c48' },
      { y: 0.80, color: '#000628' },
      { y: 1.00, color: '#000212' },
    ],
    glowInner:   'rgba(28, 60, 255, 0.72)',
    glowOuter:   'rgba(0, 0, 0, 0.00)',
    horizonGlow: [0.06, 0.22, 1.00],
    centreBloom: [0.12, 0.38, 1.00],
    waveColor:   [0.04, 0.16, 0.72],
    skyWisp:     [0.02, 0.08, 0.32],
    rippleColor: [0.28, 0.58, 1.00],
    particleColor: [
      [0.25, 0.55, 1.00],
      [0.15, 0.45, 1.00],
      [0.38, 0.68, 1.00],
      [0.20, 0.50, 1.00],
      [0.32, 0.62, 1.00],
      [0.18, 0.48, 0.98],
    ],
    hasOcean: false, hasStars: true, hasGrid: false,
  },

  /* ─── 16. SUNSET ────────────────────────────────────────────────────────── */
  /* Desert dusk — orange-red core bleeding into deep violet edges             */
  sunset: {
    label:   'Desert sunset  (ORANGE + VIOLET dusk blend)',
    bgColor: '#0e0408',
    fogColor:'#0e0408',
    fogNear: 12, fogFar: 32,
    skyGradient: [
      { y: 0.00, color: '#0c0308' },
      { y: 0.15, color: '#1a0610' },
      { y: 0.32, color: '#280c18' },
      { y: 0.48, color: '#481020' },
      { y: 0.58, color: '#701c0a' },
      { y: 0.64, color: '#381008' },
      { y: 0.80, color: '#180606' },
      { y: 1.00, color: '#0c0308' },
    ],
    glowInner:   'rgba(220, 100, 28, 0.65)',
    glowOuter:   'rgba(0, 0, 0, 0.00)',
    horizonGlow: [0.88, 0.38, 0.08],
    centreBloom: [1.00, 0.55, 0.14],
    waveColor:   [0.62, 0.20, 0.08],
    skyWisp:     [0.28, 0.08, 0.12],
    rippleColor: [1.00, 0.60, 0.18],
    particleColor: [
      [1.00, 0.55, 0.15],
      [0.92, 0.35, 0.50],
      [1.00, 0.65, 0.20],
      [0.85, 0.28, 0.45],
      [0.95, 0.50, 0.18],
      [0.80, 0.32, 0.48],
    ],
    hasOcean: true, hasStars: false, hasGrid: false,
  },

  /* ─── 17. NEON ──────────────────────────────────────────────────────────── */
  /* Pure neon night — electric fuchsia/magenta on jet black                   */
  neon: {
    label:   'Pure neon night  (FUCHSIA / electric magenta)',
    bgColor: '#080008',
    fogColor:'#080008',
    fogNear: 10, fogFar: 26,
    skyGradient: [
      { y: 0.00, color: '#060006' },
      { y: 0.18, color: '#0e000e' },
      { y: 0.36, color: '#180018' },
      { y: 0.50, color: '#280028' },
      { y: 0.58, color: '#3c003c' },
      { y: 0.64, color: '#200020' },
      { y: 0.80, color: '#0e000e' },
      { y: 1.00, color: '#060006' },
    ],
    glowInner:   'rgba(255, 0, 185, 0.72)',
    glowOuter:   'rgba(0, 0, 0, 0.00)',
    horizonGlow: [1.00, 0.02, 0.72],
    centreBloom: [1.00, 0.05, 0.88],
    waveColor:   [0.65, 0.01, 0.48],
    skyWisp:     [0.28, 0.00, 0.20],
    rippleColor: [1.00, 0.08, 0.80],
    particleColor: [
      [1.00, 0.08, 0.75],
      [1.00, 0.02, 0.60],
      [1.00, 0.16, 0.85],
      [0.95, 0.05, 0.68],
      [1.00, 0.10, 0.78],
      [0.98, 0.04, 0.65],
    ],
    hasOcean: false, hasStars: true, hasGrid: false,
  },

  /* ─── 18. STEEL ─────────────────────────────────────────────────────────── */
  /* Cold industrial — gunmetal charcoal, cool steel-blue horizon, minimal     */
  steel: {
    label:   'Cold industrial  (GUNMETAL / cool STEEL BLUE)',
    bgColor: '#060810',
    fogColor:'#060810',
    fogNear: 16, fogFar: 42,
    skyGradient: [
      { y: 0.00, color: '#05070e' },
      { y: 0.18, color: '#080c18' },
      { y: 0.36, color: '#0c1220' },
      { y: 0.50, color: '#101830' },
      { y: 0.58, color: '#142040' },
      { y: 0.64, color: '#0e1630' },
      { y: 0.80, color: '#080c1a' },
      { y: 1.00, color: '#05070e' },
    ],
    glowInner:   'rgba(98, 122, 168, 0.50)',
    glowOuter:   'rgba(0, 0, 0, 0.00)',
    horizonGlow: [0.38, 0.46, 0.65],
    centreBloom: [0.55, 0.65, 0.88],
    waveColor:   [0.24, 0.30, 0.46],
    skyWisp:     [0.10, 0.13, 0.20],
    rippleColor: [0.65, 0.78, 1.00],
    particleColor: [
      [0.72, 0.80, 0.96],
      [0.58, 0.68, 0.85],
      [0.80, 0.88, 1.00],
      [0.62, 0.72, 0.90],
      [0.76, 0.84, 0.98],
      [0.60, 0.70, 0.88],
    ],
    hasOcean: false, hasStars: true, hasGrid: false,
  },
}

export const activePreset = SCENE_PRESETS[ACTIVE_SCENE_PRESET]

// ─────────────────────────────────────────────────────────────────────────────
//  FORMATION SETS
//  Each set defines exactly 6 shape names (one per page section).
//  Section order:  §0 Hero  §1 Philosophy  §2 Capabilities  §3 Work  §4 Team  §5 Contact
//
//  Available shape names:
//    sphere   helix    grid     vortex   debris   chevron
//    torus    galaxy   crystal  infinity atom     tornado
//    star     wave     pyramid  comet    ribbon
// ─────────────────────────────────────────────────────────────────────────────

export type FormationName =
  | 'sphere' | 'helix'  | 'grid'    | 'vortex'   | 'debris'  | 'chevron'
  | 'torus'  | 'galaxy' | 'crystal' | 'infinity'  | 'atom'    | 'tornado'
  | 'star'   | 'wave'   | 'pyramid' | 'comet'     | 'ribbon'
  | 'humanBody' | 'pyramidScene' | 'cityscape' | 'rocket'
  | 'tree'      | 'mountains'   | 'dragon'    | 'ship'

export type FormationSet = [
  FormationName, FormationName, FormationName,
  FormationName, FormationName, FormationName,
]

/**
 * ┌─────────────────┬────────────────────────────────────────────────────────────┐
 * │ Set             │ Shapes (§0 → §5)                                           │
 * ├─────────────────┼────────────────────────────────────────────────────────────┤
 * │ 'tech'          │ sphere  → helix    → grid      → vortex → debris → chevron │
 * │ 'cosmic'        │ galaxy  → torus    → comet     → atom   → star   → crystal │
 * │ 'geometric'     │ crystal → pyramid  → star      → infinity→wave   → ribbon  │
 * │ 'plasma'        │ sphere  → tornado  → vortex    → torus  → debris → comet   │
 * │ 'elegant'       │ ribbon  → infinity → torus     → helix  → wave   → sphere  │
 * │ 'scenery'       │ humanBody→pyramidScene→cityscape→rocket → tree  →mountains │
 * │ 'adventure'     │ dragon  → ship     → mountains → rocket →cityscape→humanBody│
 * │ 'nature'        │ tree    → mountains→ wave      → torus  → galaxy → comet   │
 * │ 'architecture'  │ pyramidScene→cityscape→crystal → grid   →chevron → ribbon  │
 * └─────────────────┴────────────────────────────────────────────────────────────┘
 */
export type FormationSetName =
  | 'tech' | 'cosmic' | 'geometric' | 'plasma' | 'elegant'
  | 'scenery' | 'adventure' | 'nature' | 'architecture'

// ← CHANGE THIS to switch the particle shape set
export const ACTIVE_FORMATION_SET: FormationSetName = 'tech'

export const FORMATION_SETS: Record<FormationSetName, FormationSet> = {
  tech:         ['sphere',       'helix',        'grid',      'vortex',   'debris',    'chevron'   ],
  cosmic:       ['galaxy',       'torus',        'comet',     'atom',     'star',      'crystal'   ],
  geometric:    ['crystal',      'pyramid',      'star',      'infinity', 'wave',      'ribbon'    ],
  plasma:       ['sphere',       'tornado',      'vortex',    'torus',    'debris',    'comet'     ],
  elegant:      ['ribbon',       'infinity',     'torus',     'helix',    'wave',      'sphere'    ],
  scenery:      ['humanBody',    'pyramidScene', 'cityscape', 'rocket',   'tree',      'mountains' ],
  adventure:    ['dragon',       'ship',         'mountains', 'rocket',   'cityscape', 'humanBody' ],
  nature:       ['tree',         'mountains',    'wave',      'torus',    'galaxy',    'comet'     ],
  architecture: ['pyramidScene', 'cityscape',    'crystal',   'grid',     'chevron',   'ribbon'    ],
}

// StoryScrollField imports these names and looks them up in its own FORMATION_MAP.
export const activeFormationNames: FormationSet = FORMATION_SETS[ACTIVE_FORMATION_SET]

// ─────────────────────────────────────────────────────────────────────────────
// ANIMATION ENGINE SWITCHER
// ─────────────────────────────────────────────────────────────────────────────
/**
 * ┌──────────────────────────────────────────────────────────────────────────┐
 * │  ANIMATION ENGINE  –  each option is a completely different renderer     │
 * ├──────────────────┬───────────────────────────────────────────────────────┤
 * │  'particles'     │  Glowing dot-cloud morphing between 3-D shapes        │
 * │                  │  (original engine — uses ACTIVE_FORMATION_SET)       │
 * ├──────────────────┼───────────────────────────────────────────────────────┤
 * │  'wireframe'     │  Rotating glowing 3-D wire-frame polyhedra            │
 * │                  │  Shape changes per section (icosahedron→torus knot…) │
 * ├──────────────────┼───────────────────────────────────────────────────────┤
 * │  'matrix'        │  Full-screen falling digital-code columns             │
 * │                  │  Speed accelerates per section — replaces ocean BG   │
 * ├──────────────────┼───────────────────────────────────────────────────────┤
 * │  'dna'           │  Spinning glowing DNA double-helix + base pairs       │
 * │                  │  Smooth TubeGeometry — NOT dot particles              │
 * ├──────────────────┼───────────────────────────────────────────────────────┤
 * │  'hyperspace'    │  Warp-speed star-field rushing at the viewer          │
 * │                  │  Ramps from slow drift → full warp across sections   │
 * ├──────────────────┼───────────────────────────────────────────────────────┤
 * │  'lightning'     │  Electric plasma-ball with branching arcs             │
 * │                  │  Bolt count grows per section, live crackle           │
 * ├──────────────────┼───────────────────────────────────────────────────────┤
 * │  NEW — IMAGE-TYPE & ADVANCED ENGINES                                    │
 * ├──────────────────┼───────────────────────────────────────────────────────┤
 * │  'terrain'       │  Animated wireframe landscape / mountain scene        │
 * │                  │  Flat plains → dramatic peaks across 6 sections      │
 * ├──────────────────┼───────────────────────────────────────────────────────┤
 * │  'fluid'         │  Organic morphing lava-blob / liquid-metal sphere     │
 * │                  │  Iridescent fresnel shader, speed grows per section  │
 * ├──────────────────┼───────────────────────────────────────────────────────┤
 * │  'crystals'      │  Floating gem / crystal octahedron shards             │
 * │                  │  8 shards → 22 shards as you scroll                  │
 * ├──────────────────┼───────────────────────────────────────────────────────┤
 * │  'ribbons'       │  Layered flowing silk / aurora ribbon strips          │
 * │                  │  Wave frequency climbs per section (awwwards-style)  │
 * ├──────────────────┼───────────────────────────────────────────────────────┤
 * │  'fractal'       │  Full-screen animated Julia-set fractal               │
 * │                  │  6 different fractal shapes, one per section          │
 * │                  │  Smoothly morphs between shapes — replaces ocean BG  │
 * ├──────────────────┼────────────────────────────────────────────────────────┤
 * │  Inspired by curated WebGL portfolios on                             │
 * │   https://www.awwwards.com/  (premium motion · shaders · typography) │
 * │  'chromabloom'   │  Cinematic fullscreen soft blobs + chromatic fringe   │
 * ├──────────────────┼────────────────────────────────────────────────────────┤
 * │  'flowfield'     │  Generative particle art — curl‑field flows           │
 * ├──────────────────┼────────────────────────────────────────────────────────┤
 * │  'metropolis'    │  Procedural glowing instanced skyline blocks          │
 * ├──────────────────┼────────────────────────────────────────────────────────┤
 * │  'voronoiglass'  │  Animated Voronoi / frost‑glass fullscreen shader      │
 * ├──────────────────┼────────────────────────────────────────────────────────┤
 * │  'kaleido'       │  Kaleidoscopic mirror tunnel + ring shimmer           │
 * └──────────────────┴────────────────────────────────────────────────────────┘
 *
 * ← CHANGE THIS ONE LINE to switch the entire background visual engine
 */
/**
 * ── Animation Engine Selector ─────────────────────────────────────────────
 *
 * ORIGINAL ENGINES (batch 1)
 *   'particles'    → morphing glowing particle formations (sphere/helix/grid…)
 *   'wireframe'    → rotating 3-D wireframe polyhedra (Icosahedron/Torus Knot…)
 *   'matrix'       → falling digital-rain columns (fullscreen GLSL)
 *   'dna'          → spinning double-helix tube pair
 *   'hyperspace'   → warp-speed star-field tunnel
 *   'lightning'    → plasma-ball electric arcs
 *   'terrain'      → animated wireframe noise landscape
 *   'fluid'        → organic iridescent morphing blob (Fresnel shader)
 *   'crystals'     → floating octahedron crystal shards
 *   'ribbons'      → layered flowing silk/aurora ribbons
 *   'fractal'      → animated Julia-set fractal (fullscreen GLSL)
 *
 * AWWWARDS BATCH 1 (premium WebGL aesthetics)
 *   'chromabloom'  → drifting soft-light orbs + chromatic aberration & grain
 *   'flowfield'    → curl-noise advected particle cloud (generative art)
 *   'metropolis'   → instanced "data city" skyline with additive glow boxes
 *   'voronoiglass' → animated crystalline Voronoi / frosted-glass pattern
 *   'kaleido'      → mirrored radial kaleidoscope + tunnel-noise (optic showcase)
 *
 * AWWWARDS BATCH 2 (10 new unique styles)
 *   'wormhole'     → spinning portal tunnel — concentric spiral rings fly toward camera
 *   'aurora'       → northern-lights curtains — fBm colour bands drifting across sky
 *   'glitch'       → cyberpunk RGB-glitch art — scanlines, block-displace, channel-sep
 *   'nebula'       → deep-space nebula cloud — layered fBm gas + emission glow + stars
 *   'circuit'      → PCB circuit-board — animated glowing traces with signal pulses
 *   'plasma'       → classic plasma — superimposed sin/cos waves create living colour
 *   'geometrix'    → Flower-of-Life / Metatron's-Cube SDF pattern — rotates & breathes
 *   'blackhole'    → gravitational lensing + swirling accretion disk + event horizon
 *   'pixelgrid'    → animated cellular pixel grid — wave propagates from centre
 *   'hologram'     → holographic Newton's-rings + rotating spokes + scan-lines
 *
 * DOMAIN / BUILDING / SCROLL-ART (fixed palettes, smooth growth — no preset colour jumps)
 *   'storyatlas'   → six procedural IT-themed “slides” in one atlas; cross-pattern blend
 *                    driven smoothly by page scroll (hashgraph-style chapter imagery)
 *   'architect'    → 3‑D extruded tower cluster — heights grow smoothly with scroll
 *   'serverhall'   → datacenter aisle — rack rows + LEDs, depth & scale follow scroll
 */
export type AnimationEngine =
  | 'particles'  | 'wireframe'  | 'matrix'      | 'dna'
  | 'hyperspace' | 'lightning'  | 'terrain'     | 'fluid'
  | 'crystals'   | 'ribbons'    | 'fractal'     | 'chromabloom'
  | 'flowfield'  | 'metropolis' | 'voronoiglass'| 'kaleido'
  | 'wormhole'   | 'aurora'     | 'glitch'      | 'nebula'
  | 'circuit'    | 'plasma'     | 'geometrix'   | 'blackhole'
  | 'pixelgrid'  | 'hologram'
  | 'storyatlas' | 'architect'  | 'serverhall'

export const ACTIVE_ANIMATION_ENGINE: AnimationEngine = 'nebula'

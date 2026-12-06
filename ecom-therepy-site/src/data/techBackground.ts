/**
 * Story backdrop — re-exports active theme from `techThemes.ts`.
 *
 * **Switch image / theme:** `src/data/techThemes.ts` → `ACTIVE_TECH_THEME_ID`
 * **Switch HUD motion (grid, scan, dots):** `src/components/three/StoryScrollField.tsx`
 */
export {
  ACTIVE_TECH_THEME_ID,
  TECH_THEME_OPTIONS,
  TECH_BACKDROP_IMAGE,
  TECH_BACKDROP_CREDIT,
  TECH_THEME_MOTION,
  type TechThemeId,
  type TechThemeDef,
} from './techThemes'

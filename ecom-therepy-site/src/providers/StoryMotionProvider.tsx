import { useReducedMotion } from 'framer-motion'
import { createContext, useCallback, useContext, useMemo, useState } from 'react'

type StoryMotionContextValue = {
  /** True when user toggled motion off or system prefers reduced motion */
  effectiveReduced: boolean
  userDisabled: boolean
  setUserDisabled: (v: boolean) => void
  toggleUser: () => void
}

const StoryMotionContext = createContext<StoryMotionContextValue | null>(null)

export function StoryMotionProvider({ children }: { children: React.ReactNode }) {
  const systemReduced = useReducedMotion() === true
  const [userDisabled, setUserDisabled] = useState(false)
  const effectiveReduced = systemReduced || userDisabled

  const toggleUser = useCallback(() => setUserDisabled((v) => !v), [])

  const value = useMemo(
    () => ({
      effectiveReduced,
      userDisabled,
      setUserDisabled,
      toggleUser,
    }),
    [effectiveReduced, userDisabled, toggleUser]
  )

  return <StoryMotionContext.Provider value={value}>{children}</StoryMotionContext.Provider>
}

export function useStoryMotion() {
  const ctx = useContext(StoryMotionContext)
  if (!ctx) throw new Error('useStoryMotion must be used within StoryMotionProvider')
  return ctx
}

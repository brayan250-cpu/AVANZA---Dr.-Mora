import { createContext, useContext, useMemo } from 'react'

const DeviceTierContext = createContext('MEDIUM')

function detectTier() {
  if (typeof window === 'undefined') return 'LOW'
  const memory  = navigator.deviceMemory       || 4
  const cores   = navigator.hardwareConcurrency || 4
  const dpr     = window.devicePixelRatio       || 1
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const mobile  = /Mobi|Android/i.test(navigator.userAgent)
  if (reduced) return 'LOW'
  if (mobile && memory < 4) return 'LOW'
  if (memory >= 6 && cores >= 8 && !mobile) return 'HIGH'
  if (memory >= 3 && cores >= 4) return 'MEDIUM'
  return 'LOW'
}

export function DeviceTierProvider({ children }) {
  const tier = useMemo(() => detectTier(), [])
  return (
    <DeviceTierContext.Provider value={tier}>
      {children}
    </DeviceTierContext.Provider>
  )
}

export const useTier = () => useContext(DeviceTierContext)

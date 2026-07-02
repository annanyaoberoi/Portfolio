import { useSyncExternalStore } from 'react'

function subscribeTo(query) {
  return (callback) => {
    const mql = window.matchMedia(query)
    mql.addEventListener('change', callback)
    return () => mql.removeEventListener('change', callback)
  }
}

const REDUCED = '(prefers-reduced-motion: reduce)'
const MOBILE = '(max-width: 767px)'
const COARSE = '(pointer: coarse)'

export function useReducedMotion() {
  return useSyncExternalStore(subscribeTo(REDUCED), () => window.matchMedia(REDUCED).matches)
}

export function useIsMobile() {
  return useSyncExternalStore(subscribeTo(MOBILE), () => window.matchMedia(MOBILE).matches)
}

export function useIsTouch() {
  return useSyncExternalStore(subscribeTo(COARSE), () => window.matchMedia(COARSE).matches)
}

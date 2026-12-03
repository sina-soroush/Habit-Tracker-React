import { useSyncExternalStore } from 'react'
import { flushSync } from 'react-dom'

/*
 * Light / dark theme.
 * Follows the OS setting until the user picks one with the toggle. Picking the
 * theme the OS already uses goes back to "follow the OS", so the toggle never
 * leaves the app stuck out of step with the system.
 * index.html runs the same logic inline before first paint, so there is no flash.
 */
const STORAGE_KEY = 'habitTracker_theme'
const THEME_COLOR = { light: '#e4ebf5', dark: '#262a37' }

const darkQuery = window.matchMedia('(prefers-color-scheme: dark)')
const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
const listeners = new Set()

const readPreference = () => {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    return stored === 'light' || stored === 'dark' ? stored : 'system'
  } catch {
    return 'system'
  }
}

const systemTheme = () => (darkQuery.matches ? 'dark' : 'light')

let preference = readPreference()
let theme = preference === 'system' ? systemTheme() : preference

function applyTheme() {
  theme = preference === 'system' ? systemTheme() : preference
  const root = document.documentElement
  root.dataset.theme = theme
  root.style.colorScheme = theme
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLOR[theme])
  listeners.forEach(listener => listener())
}

/**
 * Swap the theme with motion: a circular reveal from `origin` where View
 * Transitions exist, otherwise a short colour cross-fade.
 */
function transitionTheme(origin) {
  if (reducedMotionQuery.matches) {
    applyTheme()
    return
  }

  const root = document.documentElement

  if (typeof document.startViewTransition === 'function') {
    const x = origin?.x ?? window.innerWidth / 2
    const y = origin?.y ?? 0
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y))

    // flushSync so React's re-render (toggle icon, chart colours) lands in the new snapshot
    const transition = document.startViewTransition(() => flushSync(applyTheme))
    transition.ready
      .then(() => {
        root.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          { duration: 560, easing: 'cubic-bezier(0.65, 0, 0.35, 1)', pseudoElement: '::view-transition-new(root)' }
        )
      })
      .catch(() => {})
    return
  }

  root.classList.add('theme-fade')
  applyTheme()
  window.setTimeout(() => root.classList.remove('theme-fade'), 400)
}

function setTheme(next, origin) {
  preference = next === systemTheme() ? 'system' : next
  try {
    if (preference === 'system') window.localStorage.removeItem(STORAGE_KEY)
    else window.localStorage.setItem(STORAGE_KEY, preference)
  } catch {
    // Private mode or full storage: the choice still applies for this visit.
  }
  transitionTheme(origin)
}

// The OS switched (e.g. sunset): follow it if the user has not picked a theme.
darkQuery.addEventListener('change', () => {
  if (preference === 'system') transitionTheme()
})

// Keep other open tabs in step.
window.addEventListener('storage', (event) => {
  if (event.key !== STORAGE_KEY && event.key !== null) return
  preference = readPreference()
  applyTheme()
})

applyTheme()

const subscribe = (listener) => {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

const getSnapshot = () => theme

/** Current resolved theme ('light' | 'dark') and a toggle that animates from `origin` {x, y}. */
function useTheme() {
  const current = useSyncExternalStore(subscribe, getSnapshot, () => 'light')
  const toggleTheme = (origin) => setTheme(current === 'dark' ? 'light' : 'dark', origin)
  return { theme: current, toggleTheme }
}

export default useTheme

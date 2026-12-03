import { useEffect, useRef, useState } from 'react'
import useMediaQuery from '../../hooks/useMediaQuery'

const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3)

/** Integer that counts up on mount and glides to each new value. */
function AnimatedNumber({ value, duration = 800, delay = 0 }) {
  const reduceMotion = useMediaQuery('(prefers-reduced-motion: reduce)')
  const [display, setDisplay] = useState(0)
  const shownRef = useRef(0)

  useEffect(() => {
    if (reduceMotion) return undefined

    const from = shownRef.current
    let frame = 0
    let start = 0

    const tick = (now) => {
      if (!start) start = now + delay
      const progress = Math.min(Math.max((now - start) / duration, 0), 1)
      const next = Math.round(from + (value - from) * easeOutCubic(progress))
      shownRef.current = next
      setDisplay(next)
      if (progress < 1) frame = requestAnimationFrame(tick)
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [value, duration, delay, reduceMotion])

  return <span className="tabular">{reduceMotion ? value : display}</span>
}

export default AnimatedNumber

import { useRef } from 'react'

/**
 * Horizontal swipe detection for touch screens. Returns handlers to spread on
 * an element; give that element `touch-action: pan-y` so vertical scrolling
 * still belongs to the browser. A quick flick counts even if it is short.
 */
function useSwipe({ onSwipeLeft, onSwipeRight, threshold = 60 }) {
  const start = useRef(null)

  const onTouchStart = (event) => {
    if (event.touches.length !== 1) {
      start.current = null
      return
    }
    const touch = event.touches[0]
    start.current = { x: touch.clientX, y: touch.clientY, time: event.timeStamp }
  }

  const onTouchEnd = (event) => {
    const origin = start.current
    start.current = null
    if (!origin) return

    const touch = event.changedTouches[0]
    const dx = touch.clientX - origin.x
    const dy = touch.clientY - origin.y
    const velocity = Math.abs(dx) / Math.max(event.timeStamp - origin.time, 1)

    const isHorizontal = Math.abs(dx) > Math.abs(dy) * 1.5
    const isFarOrFast = Math.abs(dx) >= threshold || (Math.abs(dx) > 24 && velocity > 0.5)
    if (!isHorizontal || !isFarOrFast) return

    if (dx < 0) onSwipeLeft?.()
    else onSwipeRight?.()
  }

  return { onTouchStart, onTouchEnd, onTouchCancel: () => (start.current = null) }
}

export default useSwipe

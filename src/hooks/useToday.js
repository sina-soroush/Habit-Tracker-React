import { useEffect, useMemo, useState } from 'react'
import { formatDateKey, parseDateKey } from '../utils/dateHelpers'

const currentKey = () => formatDateKey(new Date())

/**
 * Today's date at local midnight, refreshed when the day rolls over.
 * Phones keep the app suspended for hours; without this, reopening it the
 * next morning would still show yesterday's check-marks as "today".
 */
function useToday() {
  const [todayKey, setTodayKey] = useState(currentKey)

  useEffect(() => {
    const refresh = () => setTodayKey(currentKey())

    const now = new Date()
    const nextMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1)
    const timer = setTimeout(refresh, nextMidnight.getTime() - now.getTime() + 500)

    document.addEventListener('visibilitychange', refresh)
    window.addEventListener('focus', refresh)
    return () => {
      clearTimeout(timer)
      document.removeEventListener('visibilitychange', refresh)
      window.removeEventListener('focus', refresh)
    }
  }, [todayKey])

  return useMemo(() => parseDateKey(todayKey), [todayKey])
}

export default useToday

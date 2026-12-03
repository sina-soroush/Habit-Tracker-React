import { differenceInCalendarDays, subDays, min as earliest } from 'date-fns'
import { formatDateKey, parseDateKey } from './dateHelpers'

/** Set of "yyyy-MM-dd" keys on which the habit was completed. */
export const getCompletedKeys = (completions = []) =>
  new Set(completions.filter((c) => c.completed).map((c) => c.date))

export const isCompletedOn = (habit, dateKey) =>
  habit.completions?.some((c) => c.date === dateKey && c.completed) ?? false

export const isCompletedToday = (habit, today = new Date()) =>
  isCompletedOn(habit, formatDateKey(today))

/**
 * Consecutive completed days ending today. A streak is still alive while
 * today is unchecked, so it counts back from yesterday in that case.
 */
export const calculateStreak = (completions, today = new Date()) => {
  const done = getCompletedKeys(completions)
  if (done.size === 0) return 0

  let cursor = done.has(formatDateKey(today)) ? today : subDays(today, 1)
  let streak = 0
  while (done.has(formatDateKey(cursor))) {
    streak++
    cursor = subDays(cursor, 1)
  }
  return streak
}

export const calculateBestStreak = (completions) => {
  const keys = [...getCompletedKeys(completions)].sort()

  let best = 0
  let run = 0
  let previous = null
  for (const key of keys) {
    const date = parseDateKey(key)
    run = previous && differenceInCalendarDays(date, previous) === 1 ? run + 1 : 1
    best = Math.max(best, run)
    previous = date
  }
  return best
}

export const getTotalCompletions = (habit) => getCompletedKeys(habit.completions).size

/**
 * Share of days completed over the last `days` days. The window starts no
 * earlier than the habit itself (or its first check-in, if back-filled), so a
 * habit created two days ago and done both days reads 100%, not 7%.
 */
export const getCompletionRate = (habit, days = 30, today = new Date()) => {
  const done = getCompletedKeys(habit.completions)
  if (done.size === 0) return 0

  const starts = [...done].map(parseDateKey)
  if (habit.createdAt) starts.push(new Date(habit.createdAt))
  const age = differenceInCalendarDays(today, earliest(starts)) + 1
  const window = Math.max(1, Math.min(days, age))

  let count = 0
  for (let i = 0; i < window; i++) {
    if (done.has(formatDateKey(subDays(today, i)))) count++
  }
  return Math.round((count / window) * 100)
}

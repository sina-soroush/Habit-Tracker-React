import {
  format,
  parseISO,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  addDays,
  subDays,
} from 'date-fns'

/** Storage key for a calendar day, in local time: "2026-12-03". */
export const formatDateKey = (date) => format(date, 'yyyy-MM-dd')

/**
 * Parse a "yyyy-MM-dd" key as local midnight.
 * `new Date('2026-12-03')` would parse as UTC midnight, which is the previous
 * day anywhere west of Greenwich and silently broke streaks there.
 */
export const parseDateKey = (key) => parseISO(key)

export const formatDisplayDate = (date) => format(date, 'MMM d, yyyy')

export const formatLongDate = (date) => format(date, 'EEEE, MMMM d')

export const getMonthName = (date) => format(date, 'MMMM yyyy')

/** The `count` days ending on `end`, oldest first. */
export const getLastNDays = (count, end = new Date()) =>
  Array.from({ length: count }, (_, i) => subDays(end, count - 1 - i))

/** Every day shown on a month grid, padded to whole weeks (Sunday first). */
export const generateCalendarDays = (year, month) => {
  const startDate = startOfWeek(startOfMonth(new Date(year, month)))
  const endDate = endOfWeek(endOfMonth(new Date(year, month)))

  const days = []
  for (let day = startDate; day <= endDate; day = addDays(day, 1)) {
    days.push(day)
  }
  return days
}

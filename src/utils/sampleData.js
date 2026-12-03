import { subDays } from 'date-fns'
import { formatDateKey } from './dateHelpers'

/*
 * Example habits for a first visit, so the calendar, statistics and charts
 * have something to show straight away. History is generated relative to the
 * visit date and then saved like any other habits.
 */
const HISTORY_DAYS = 63

const SAMPLES = [
  {
    id: 'sample-water',
    name: 'Drink 8 glasses of water',
    description: 'Keep a bottle on the desk',
    color: '#3b82f6',
    rate: 0.9,
    streak: 14,
    doneToday: true
  },
  {
    id: 'sample-read',
    name: 'Read 20 pages',
    description: 'Before bed, no screens',
    color: '#6d5dfc',
    rate: 0.75,
    streak: 6,
    doneToday: false
  },
  {
    id: 'sample-run',
    name: 'Morning run',
    description: '20 minutes around the park',
    color: '#10b981',
    rate: 0.55,
    streak: 2,
    doneToday: true
  },
  {
    id: 'sample-meditate',
    name: 'Meditate',
    description: '10 minutes, first thing in the morning',
    color: '#ec4899',
    rate: 0.7,
    streak: 0,
    doneToday: false
  },
  {
    id: 'sample-spanish',
    name: 'Practice Spanish',
    description: 'One lesson in the app',
    color: '#f97316',
    rate: 0.6,
    streak: 3,
    doneToday: false
  }
]

/** Small seeded PRNG (mulberry32): the same habit gets the same natural-looking pattern. */
function random(seed) {
  let t = seed
  return () => {
    t = (t + 0x6d2b79f5) | 0
    let r = Math.imul(t ^ (t >>> 15), 1 | t)
    r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296
  }
}

function buildCompletions({ rate, streak, doneToday }, seed, today) {
  const next = random(seed)
  // Days just before today that belong to the current streak
  const streakBeforeToday = doneToday ? Math.max(streak - 1, 0) : streak
  const completions = []

  for (let daysAgo = HISTORY_DAYS - 1; daysAgo >= 0; daysAgo--) {
    let done
    if (daysAgo === 0) done = doneToday
    else if (daysAgo <= streakBeforeToday) done = true
    else if (daysAgo === streakBeforeToday + 1) done = false // where the streak began
    else {
      // Slightly better lately, like someone settling into a routine
      const progress = 1 - daysAgo / HISTORY_DAYS
      done = next() < rate * (0.8 + 0.2 * progress)
    }

    if (done) completions.push({ date: formatDateKey(subDays(today, daysAgo)), completed: true })
  }

  return completions
}

export function createSampleHabits(today = new Date()) {
  const createdAt = subDays(today, HISTORY_DAYS - 1).toISOString()

  return SAMPLES.map(({ id, name, description, color, ...pattern }, index) => ({
    id,
    name,
    description,
    color,
    goal: 'daily',
    createdAt,
    sample: true,
    completions: buildCompletions(pattern, index + 1, today)
  }))
}

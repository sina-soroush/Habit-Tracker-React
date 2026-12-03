import { useCallback, useEffect } from 'react'
import { v4 as uuidv4 } from 'uuid'
import useLocalStorage from './useLocalStorage'
import { formatDateKey } from '../utils/dateHelpers'
import { calculateStreak, isCompletedToday, getTotalCompletions } from '../utils/habitHelpers'
import { createSampleHabits } from '../utils/sampleData'
import { DEFAULT_HABIT_COLOR } from '../constants'

const STORAGE_KEY = 'habitTracker_habits'
// Set once sample habits have been offered, so clearing them never brings them back
const SAMPLES_SEEN_KEY = 'habitTracker_samplesSeen'

const toDateKey = (date) => (typeof date === 'string' ? date : formatDateKey(date))

const samplesSeen = () => {
  try {
    return window.localStorage.getItem(SAMPLES_SEEN_KEY) === '1'
  } catch {
    return true
  }
}

/** First visit (nothing saved, samples never shown): start with example habits. */
const initialHabits = (saved) => {
  if (saved?.length || samplesSeen()) return saved ?? []
  return createSampleHabits(new Date())
}

function useHabits() {
  const [habits, setHabits] = useLocalStorage(STORAGE_KEY, initialHabits)

  useEffect(() => {
    try {
      window.localStorage.setItem(SAMPLES_SEEN_KEY, '1')
    } catch {
      // Storage unavailable: samples simply show again next visit.
    }
  }, [])

  const hasSampleHabits = habits.some(habit => habit.sample)

  /** Remove the example habits (the user's own stay) and return them for Undo. */
  const clearSampleHabits = useCallback(() => {
    const samples = habits.filter(habit => habit.sample)
    setHabits(prevHabits => prevHabits.filter(habit => !habit.sample))
    return samples
  }, [habits, setHabits])

  const restoreSampleHabits = useCallback((samples) => {
    setHabits(prevHabits => [
      ...samples.filter(sample => !prevHabits.some(habit => habit.id === sample.id)),
      ...prevHabits
    ])
  }, [setHabits])

  const addHabit = useCallback((habitData) => {
    const newHabit = {
      id: uuidv4(),
      name: habitData.name.trim(),
      description: habitData.description?.trim() || '',
      color: habitData.color || DEFAULT_HABIT_COLOR,
      goal: habitData.goal || 'daily',
      createdAt: new Date().toISOString(),
      completions: []
    }

    setHabits(prevHabits => [...prevHabits, newHabit])
    return newHabit
  }, [setHabits])

  const updateHabit = useCallback((habitId, updates) => {
    setHabits(prevHabits =>
      prevHabits.map(habit =>
        habit.id === habitId ? { ...habit, ...updates } : habit
      )
    )
  }, [setHabits])

  const deleteHabit = useCallback((habitId) => {
    setHabits(prevHabits => prevHabits.filter(habit => habit.id !== habitId))
  }, [setHabits])

  /** Put a deleted habit back where it was (used by the "Undo" toast). */
  const restoreHabit = useCallback((habit, index) => {
    setHabits(prevHabits => {
      if (prevHabits.some(h => h.id === habit.id)) return prevHabits
      const next = [...prevHabits]
      next.splice(Math.min(Math.max(index, 0), next.length), 0, habit)
      return next
    })
  }, [setHabits])

  /** Toggle a habit for any day: a Date or a "yyyy-MM-dd" key. Defaults to today. */
  const toggleCompletion = useCallback((habitId, date = new Date()) => {
    const dateKey = toDateKey(date)

    setHabits(prevHabits =>
      prevHabits.map(habit => {
        if (habit.id !== habitId) return habit

        const completions = habit.completions ?? []
        const wasDone = completions.some(c => c.date === dateKey && c.completed)
        const others = completions.filter(c => c.date !== dateKey)

        return {
          ...habit,
          completions: wasDone ? others : [...others, { date: dateKey, completed: true }]
        }
      })
    )
  }, [setHabits])

  const getHabitStats = useCallback((habitId) => {
    const habit = habits.find(h => h.id === habitId)
    if (!habit) return null

    return {
      currentStreak: calculateStreak(habit.completions),
      isCompletedToday: isCompletedToday(habit),
      totalCompletions: getTotalCompletions(habit)
    }
  }, [habits])

  const clearAllHabits = useCallback(() => {
    setHabits([])
  }, [setHabits])

  return {
    habits,
    addHabit,
    updateHabit,
    deleteHabit,
    restoreHabit,
    toggleCompletion,
    getHabitStats,
    clearAllHabits,
    hasSampleHabits,
    clearSampleHabits,
    restoreSampleHabits
  }
}

export default useHabits

import { lazy, Suspense, useCallback, useEffect, useState } from 'react'
import './App.css'
import useHabits from './hooks/useHabits'
import useToday from './hooks/useToday'
import Navigation from './components/Navigation'
import HabitsView from './components/HabitsView'
import CalendarView from './components/CalendarView'
import Statistics from './components/Statistics'
import EmptyState from './components/EmptyState'
import AddHabitDialog from './components/AddHabitDialog'
import ChartsSkeleton from './components/ChartsSkeleton'
import Toast from './components/UI/Toast'
import ThemeToggle from './components/ThemeToggle'
import SampleBanner from './components/SampleBanner'
import { TABS, DEFAULT_TAB } from './constants'
import { formatLongDate } from './utils/dateHelpers'

// Chart.js is by far the heaviest dependency: keep it out of the first load.
const loadProgressChart = () => import('./components/ProgressChart')
const ProgressChart = lazy(loadProgressChart)

const EMPTY_COPY = {
  calendar: { icon: 'calendar', title: 'Nothing on the calendar yet', text: 'Create a habit and your check-ins will show up here, day by day.' },
  statistics: { icon: 'barChart', title: 'No statistics yet', text: 'Create a habit and start checking it off to see your streaks and rates.' },
  charts: { icon: 'trendingUp', title: 'No data to chart yet', text: 'Your weekly progress appears here once you start tracking.' }
}

const tabFromHash = () => {
  const id = window.location.hash.slice(1)
  return TABS.some(tab => tab.id === id) ? id : DEFAULT_TAB
}

function App() {
  const {
    habits,
    addHabit,
    toggleCompletion,
    deleteHabit,
    restoreHabit,
    hasSampleHabits,
    clearSampleHabits,
    restoreSampleHabits
  } = useHabits()
  const today = useToday()
  const [activeTab, setActiveTab] = useState(tabFromHash)
  const [isAddOpen, setIsAddOpen] = useState(false)
  const [toast, setToast] = useState({ open: false, key: 0 })

  // The tab lives in the URL hash, so reloads and shared links keep their place.
  useEffect(() => {
    const handleHashChange = () => setActiveTab(tabFromHash())
    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  // Fetch the charts chunk once the browser is idle so the tab opens instantly.
  useEffect(() => {
    const idle = window.requestIdleCallback ?? ((cb) => setTimeout(cb, 2000))
    const cancel = window.cancelIdleCallback ?? clearTimeout
    const handle = idle(() => loadProgressChart())
    return () => cancel(handle)
  }, [])

  const handleTabChange = (tabId) => {
    // Tapping the current tab scrolls back to the top, like native tab bars.
    if (tabId === activeTab) {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    setActiveTab(tabId)
    window.history.replaceState(null, '', `#${tabId}`)
    window.scrollTo({ top: 0 })
  }

  const openAddHabit = () => setIsAddOpen(true)
  const closeAddHabit = useCallback(() => setIsAddOpen(false), [])
  const closeToast = useCallback(() => setToast(current => ({ ...current, open: false })), [])

  const handleAddHabit = (habitData) => {
    addHabit(habitData)
    setIsAddOpen(false)
  }

  // Delete right away and offer Undo: faster than "tap again to confirm" and just as safe.
  const handleDeleteHabit = (habit) => {
    const index = habits.findIndex(h => h.id === habit.id)
    deleteHabit(habit.id)
    setToast(current => ({
      open: true,
      key: current.key + 1,
      message: `Deleted “${habit.name}”`,
      actionLabel: 'Undo',
      onAction: () => restoreHabit(habit, index)
    }))
  }

  const handleClearSamples = () => {
    const samples = clearSampleHabits()
    setToast(current => ({
      open: true,
      key: current.key + 1,
      message: 'Sample habits cleared',
      actionLabel: 'Undo',
      onAction: () => restoreSampleHabits(samples)
    }))
  }

  const renderContent = () => {
    if (activeTab === 'habits') {
      return (
        <HabitsView
          habits={habits}
          today={today}
          onToggle={toggleCompletion}
          onDelete={handleDeleteHabit}
          onAdd={openAddHabit}
        />
      )
    }

    if (habits.length === 0) {
      return (
        <EmptyState
          {...EMPTY_COPY[activeTab]}
          actionLabel="Create a habit"
          onAction={openAddHabit}
        />
      )
    }

    switch (activeTab) {
      case 'calendar':
        return <CalendarView habits={habits} today={today} onToggle={toggleCompletion} />
      case 'statistics':
        return <Statistics habits={habits} today={today} />
      case 'charts':
        return (
          <Suspense fallback={<ChartsSkeleton />}>
            <ProgressChart habits={habits} today={today} />
          </Suspense>
        )
      default:
        return null
    }
  }

  return (
    <div className="app">
      <header className="app-header">
        <div className="app-header__brand">
          <img
            className="app-header__logo"
            src="/icons/Habit-Tracker.png"
            alt=""
            width="48"
            height="48"
          />
          <div className="app-header__text">
            <h1 className="app-header__title">Habit Tracker</h1>
            <p className="app-header__date">{formatLongDate(today)}</p>
          </div>
        </div>
        <ThemeToggle />
      </header>

      <Navigation activeTab={activeTab} onTabChange={handleTabChange} />

      <main className="app-main">
        {hasSampleHabits && <SampleBanner onClear={handleClearSamples} />}
        <div key={activeTab} className={`view view--${activeTab}`}>
          {renderContent()}
        </div>
      </main>

      <AddHabitDialog open={isAddOpen} onClose={closeAddHabit} onAdd={handleAddHabit} />
      <Toast toast={toast} onClose={closeToast} />
    </div>
  )
}

export default App

import { useMemo, useState } from 'react'
import { addMonths, format, isAfter, isSameMonth, startOfMonth } from 'date-fns'
import Card from './UI/Card'
import Button from './UI/Button'
import CalendarDay from './CalendarDay'
import DayDetails from './DayDetails'
import useSwipe from '../hooks/useSwipe'
import { formatDateKey, generateCalendarDays, getMonthName, parseDateKey } from '../utils/dateHelpers'
import { getCompletedKeys } from '../utils/habitHelpers'
import './CalendarView.css'

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

function CalendarView({ habits, today, onToggle }) {
  const [viewMonth, setViewMonth] = useState(() => startOfMonth(today))
  const [selectedKey, setSelectedKey] = useState(() => formatDateKey(today))
  const [direction, setDirection] = useState(0)

  const todayKey = formatDateKey(today)
  const days = generateCalendarDays(viewMonth.getFullYear(), viewMonth.getMonth())
  const isViewingToday = isSameMonth(viewMonth, today) && selectedKey === todayKey

  const completedByHabit = useMemo(
    () => habits.map(habit => ({ habit, done: getCompletedKeys(habit.completions) })),
    [habits]
  )

  const changeMonth = (delta) => {
    setDirection(delta)
    setViewMonth(month => addMonths(month, delta))
  }

  const goToToday = () => {
    setDirection(viewMonth > today ? -1 : 1)
    setViewMonth(startOfMonth(today))
    setSelectedKey(todayKey)
  }

  const selectDay = (date) => {
    if (!isSameMonth(date, viewMonth)) changeMonth(date < viewMonth ? -1 : 1)
    setSelectedKey(formatDateKey(date))
  }

  const swipeHandlers = useSwipe({
    onSwipeLeft: () => changeMonth(1),
    onSwipeRight: () => changeMonth(-1)
  })

  return (
    <div className="calendar-layout">
      <Card className="calendar-card rise-in">
        <div className="calendar-header">
          <h2 className="calendar-title" aria-live="polite">
            <span className="calendar-title__long">{getMonthName(viewMonth)}</span>
            {/* Only one of these is displayed at a time, so only one is announced */}
            <span className="calendar-title__short">{format(viewMonth, 'MMM yyyy')}</span>
          </h2>
          <div className="calendar-nav">
            <Button variant="ghost" icon="chevronLeft" iconOnly onClick={() => changeMonth(-1)}>
              Previous month
            </Button>
            <Button variant="secondary" onClick={goToToday} disabled={isViewingToday}>
              Today
            </Button>
            <Button variant="ghost" icon="chevronRight" iconOnly onClick={() => changeMonth(1)}>
              Next month
            </Button>
          </div>
        </div>

        <div className="calendar-weekdays" aria-hidden="true">
          {WEEKDAYS.map(day => <span key={day}>{day}</span>)}
        </div>

        <div
          key={formatDateKey(viewMonth)}
          className="calendar-grid"
          style={{ '--direction': direction }}
          {...swipeHandlers}
        >
          {days.map((date, index) => {
            const key = formatDateKey(date)
            const completedHabits = completedByHabit
              .filter(({ done }) => done.has(key))
              .map(({ habit }) => habit)

            return (
              <CalendarDay
                key={key}
                date={date}
                wave={Math.floor(index / 7) + (index % 7)}
                isCurrentMonth={isSameMonth(date, viewMonth)}
                isToday={key === todayKey}
                isSelected={key === selectedKey}
                isFuture={isAfter(date, today)}
                completedHabits={completedHabits}
                totalHabits={habits.length}
                onSelect={selectDay}
              />
            )
          })}
        </div>

        <p className="calendar-hint">Swipe left or right to change month</p>
      </Card>

      <DayDetails
        date={parseDateKey(selectedKey)}
        isToday={selectedKey === todayKey}
        habits={habits}
        onToggle={onToggle}
      />
    </div>
  )
}

export default CalendarView

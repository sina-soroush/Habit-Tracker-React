import { useState } from 'react'
import { format } from 'date-fns'
import Card from './UI/Card'
import Button from './UI/Button'
import Icon from './UI/Icon'
import { formatDateKey, getLastNDays } from '../utils/dateHelpers'
import { calculateStreak, getCompletedKeys } from '../utils/habitHelpers'
import './HabitItem.css'

/** A short tap of haptic feedback on phones that support it (Android). */
const buzz = () => navigator.vibrate?.(12)

function HabitItem({ habit, today, onToggle, onDelete }) {
  const [celebrate, setCelebrate] = useState(false)

  const todayKey = formatDateKey(today)
  const done = getCompletedKeys(habit.completions)
  const doneToday = done.has(todayKey)
  const streak = calculateStreak(habit.completions, today)
  const week = getLastNDays(7, today)
  const nameId = `habit-${habit.id}-name`

  const toggleDay = (dateKey) => {
    if (!done.has(dateKey)) buzz()
    onToggle(habit.id, dateKey)
  }

  const toggleToday = () => {
    // Only celebrate when the user checks it off, not when the list renders.
    setCelebrate(!doneToday)
    toggleDay(todayKey)
  }

  return (
    <Card
      as="article"
      className={`habit-item ${doneToday ? 'habit-item--done' : ''}`}
      style={{ '--habit-color': habit.color }}
      aria-labelledby={nameId}
    >
      <div className="habit-item__main">
        <div className="habit-item__info">
          <h3 id={nameId} className="habit-item__name">{habit.name}</h3>
          {habit.description && <p className="habit-item__description">{habit.description}</p>}
        </div>

        <button
          type="button"
          className={`check-button ${celebrate ? 'check-button--celebrate' : ''}`}
          aria-pressed={doneToday}
          onClick={toggleToday}
          onAnimationEnd={(event) => {
            // The tick's own draw animation bubbles up here too; wait for the pop.
            if (event.target === event.currentTarget) setCelebrate(false)
          }}
        >
          <Icon name="check" size={28} strokeWidth={3} />
          <span className="sr-only">Done today</span>
        </button>
      </div>

      <ol className="week-strip" aria-label="Last 7 days">
        {week.map(date => {
          const key = formatDateKey(date)
          const isDone = done.has(key)
          const isToday = key === todayKey
          return (
            <li key={key}>
              <button
                type="button"
                className={`week-day ${isDone ? 'week-day--done' : ''} ${isToday ? 'week-day--today' : ''}`}
                aria-pressed={isDone}
                aria-label={`${format(date, 'EEEE, MMMM d')}${isToday ? ' (today)' : ''}`}
                onClick={() => toggleDay(key)}
              >
                <span className="week-day__name" aria-hidden="true">{format(date, 'EEEEE')}</span>
                <span className="week-day__dot tabular" aria-hidden="true">{date.getDate()}</span>
              </button>
            </li>
          )
        })}
      </ol>

      <div className="habit-item__footer">
        <p className="habit-item__streak">
          <img
            src={doneToday ? '/icons/streak-Today.png' : '/icons/streak-emoji.png'}
            alt=""
            width="24"
            height="24"
            decoding="async"
          />
          {streak > 0 ? (
            <span>
              <strong>{streak}</strong> day streak
            </span>
          ) : (
            <span>No streak yet</span>
          )}
        </p>

        <Button
          variant="ghost"
          icon="trash"
          iconOnly
          className="habit-item__delete"
          onClick={() => onDelete(habit)}
        >
          Delete {habit.name}
        </Button>
      </div>
    </Card>
  )
}

export default HabitItem

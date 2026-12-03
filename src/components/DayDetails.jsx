import Card from './UI/Card'
import Icon from './UI/Icon'
import { formatDateKey, formatLongDate } from '../utils/dateHelpers'
import { isCompletedOn } from '../utils/habitHelpers'
import './DayDetails.css'

/** Habits for the selected calendar day; each row toggles that day's check-in. */
function DayDetails({ date, isToday, habits, onToggle }) {
  const dateKey = formatDateKey(date)
  const doneCount = habits.filter(habit => isCompletedOn(habit, dateKey)).length

  return (
    <Card
      as="section"
      className="day-details rise-in"
      style={{ '--i': 1 }}
      aria-labelledby="day-details-title"
    >
      {/* Keyed by day so picking another date cross-fades the content */}
      <header key={dateKey} className="day-details__header">
        <h3 id="day-details-title" className="day-details__title">
          {isToday ? 'Today' : formatLongDate(date)}
        </h3>
        <p className="day-details__count">
          {doneCount} of {habits.length} done
        </p>
      </header>

      <ul key={`${dateKey}-list`} className="day-details__list">
        {habits.map((habit, index) => {
          const done = isCompletedOn(habit, dateKey)
          return (
            <li key={habit.id} style={{ '--i': index }}>
              <button
                type="button"
                className="day-habit"
                style={{ '--habit-color': habit.color }}
                aria-pressed={done}
                onClick={() => onToggle(habit.id, dateKey)}
              >
                <span className="day-habit__color" aria-hidden="true" />
                <span className="day-habit__name">{habit.name}</span>
                <span className="day-habit__check" aria-hidden="true">
                  <Icon name="check" size={18} strokeWidth={3} />
                </span>
              </button>
            </li>
          )
        })}
      </ul>
    </Card>
  )
}

export default DayDetails

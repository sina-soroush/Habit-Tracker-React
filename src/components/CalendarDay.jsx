import { format } from 'date-fns'
import './CalendarDay.css'

const MAX_DOTS = 3

function CalendarDay({
  date,
  wave = 0,
  isCurrentMonth,
  isToday,
  isSelected,
  isFuture,
  completedHabits,
  totalHabits,
  onSelect
}) {
  const count = completedHabits.length
  const ratio = totalHabits > 0 ? count / totalHabits : 0

  const classes = [
    'calendar-day',
    !isCurrentMonth && 'calendar-day--other-month',
    isToday && 'calendar-day--today',
    isSelected && 'calendar-day--selected',
    count > 0 && 'calendar-day--has-progress'
  ]
    .filter(Boolean)
    .join(' ')

  const status = isFuture ? 'upcoming' : `${count} of ${totalHabits} habits done`

  return (
    <button
      type="button"
      className={classes}
      // Background tint grows with the share of habits done that day;
      // --wave (row + column) staggers the cells in a diagonal sweep
      style={{ '--fill': `${Math.round(ratio * 38)}%`, '--wave': wave }}
      aria-label={`${format(date, 'EEEE, MMMM d')}${isToday ? ' (today)' : ''}: ${status}`}
      aria-pressed={isSelected}
      aria-current={isToday ? 'date' : undefined}
      disabled={isFuture}
      onClick={() => onSelect(date)}
    >
      <span className="calendar-day__number tabular" aria-hidden="true">
        {date.getDate()}
      </span>
      <span className="calendar-day__dots" aria-hidden="true">
        {completedHabits.slice(0, MAX_DOTS).map(habit => (
          <span
            key={habit.id}
            className="calendar-day__dot"
            style={{ backgroundColor: habit.color }}
          />
        ))}
        {count > MAX_DOTS && <span className="calendar-day__more">+{count - MAX_DOTS}</span>}
      </span>
    </button>
  )
}

export default CalendarDay

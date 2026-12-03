import { useState } from 'react'
import HabitItem from './HabitItem'
import EmptyState from './EmptyState'
import './HabitList.css'

function HabitList({ habits, today, onToggle, onDelete, onAdd }) {
  // Habits shown on first render rise in one after another; ones added later
  // animate straight away instead of waiting for their place in the queue.
  const [initialIds] = useState(() => new Set(habits.map(habit => habit.id)))

  if (habits.length === 0) {
    return (
      <EmptyState
        icon="clipboard"
        title="No habits yet"
        text="Start building better habits by creating your first one."
        actionLabel="Create your first habit"
        onAction={onAdd}
      />
    )
  }

  return (
    <ul className="habit-list">
      {habits.map((habit, index) => (
        <li
          key={habit.id}
          className="habit-list__item rise-in"
          style={{ '--i': initialIds.has(habit.id) ? index + 1 : 0 }}
        >
          <HabitItem habit={habit} today={today} onToggle={onToggle} onDelete={onDelete} />
        </li>
      ))}
    </ul>
  )
}

export default HabitList

import { calculateStreak, calculateBestStreak, getTotalCompletions } from '../utils/habitHelpers'
import AnimatedNumber from './UI/AnimatedNumber'
import Icon from './UI/Icon'
import './StreakCounter.css'

function StreakCounter({ habit, today }) {
  const stats = [
    { icon: 'flame', color: '#f97316', value: calculateStreak(habit.completions, today), label: 'Current streak' },
    { icon: 'trophy', color: '#e0a325', value: calculateBestStreak(habit.completions), label: 'Best streak' },
    { icon: 'sparkles', color: '#8b5cf6', value: getTotalCompletions(habit), label: 'Total days' }
  ]

  return (
    <dl className="streak-counter">
      {stats.map(stat => (
        <div key={stat.label} className="streak-stat" style={{ '--chip-color': stat.color }}>
          <dt className="streak-stat__label">
            <Icon name={stat.icon} size={14} strokeWidth={2.25} className="streak-stat__icon" />
            {stat.label}
          </dt>
          <dd className="streak-stat__value">
            <AnimatedNumber value={stat.value} delay={300} />
          </dd>
        </div>
      ))}
    </dl>
  )
}

export default StreakCounter

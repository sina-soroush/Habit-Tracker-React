import Card from './UI/Card'
import StreakCounter from './StreakCounter'
import AnimatedNumber from './UI/AnimatedNumber'
import Icon from './UI/Icon'
import { isCompletedToday, getCompletionRate } from '../utils/habitHelpers'
import './Statistics.css'

function Statistics({ habits, today }) {
  const rates = habits.map(habit => ({ habit, rate: getCompletionRate(habit, 30, today) }))
  const totalHabits = habits.length
  const completedToday = habits.filter(habit => isCompletedToday(habit, today)).length
  const todayPercentage = totalHabits > 0 ? Math.round((completedToday / totalHabits) * 100) : 0
  const averageRate = totalHabits > 0
    ? Math.round(rates.reduce((sum, { rate }) => sum + rate, 0) / totalHabits)
    : 0
  const mostConsistent = rates.reduce((best, entry) => (!best || entry.rate > best.rate ? entry : best), null)

  const overview = [
    { icon: 'listChecks', color: '#6d5dfc', value: <AnimatedNumber value={totalHabits} />, label: 'Total habits' },
    { icon: 'circleCheck', color: '#10b981', value: <><AnimatedNumber value={completedToday} />/{totalHabits}</>, label: 'Done today' },
    { icon: 'target', color: '#f97316', value: <><AnimatedNumber value={todayPercentage} />%</>, label: "Today's progress" },
    { icon: 'trendingUp', color: '#3b82f6', value: <><AnimatedNumber value={averageRate} />%</>, label: '30-day average' }
  ]

  return (
    <div className="statistics">
      <Card as="section" className="statistics-overview rise-in" aria-labelledby="stats-overview-title">
        <h2 id="stats-overview-title" className="statistics-title">Overview</h2>

        <dl className="statistics-grid">
          {overview.map((stat, index) => (
            <div key={stat.label} className="stat-box" style={{ '--i': index }}>
              <dt className="stat-box__label">{stat.label}</dt>
              <dd className="stat-box__value">
                <span className="stat-box__icon icon-chip" style={{ '--chip-color': stat.color }}>
                  <Icon name={stat.icon} size={24} />
                </span>
                <span>{stat.value}</span>
              </dd>
            </div>
          ))}
        </dl>

        {mostConsistent && (
          <div className="most-consistent">
            <h3 className="most-consistent__title">
              <Icon name="star" size={18} filled className="most-consistent__star" />
              Most consistent habit
            </h3>
            <div className="most-consistent__habit">
              <span
                className="most-consistent__color"
                style={{ backgroundColor: mostConsistent.habit.color }}
                aria-hidden="true"
              />
              <span className="most-consistent__name">{mostConsistent.habit.name}</span>
              <span className="most-consistent__rate">{mostConsistent.rate}% completion</span>
            </div>
          </div>
        )}
      </Card>

      <Card
        as="section"
        className="individual-stats rise-in"
        style={{ '--i': 1 }}
        aria-labelledby="stats-details-title"
      >
        <h2 id="stats-details-title" className="statistics-title">Habit details</h2>
        <ul className="habit-details">
          {rates.map(({ habit, rate }, index) => (
            <li
              key={habit.id}
              className="habit-detail"
              style={{ '--habit-color': habit.color, '--i': index }}
            >
              <div className="habit-detail__header">
                <span className="habit-detail__color" aria-hidden="true" />
                <h3 className="habit-detail__name">{habit.name}</h3>
              </div>

              <StreakCounter habit={habit} today={today} />

              <div className="habit-detail__rate">
                <div
                  className="progress-bar"
                  role="progressbar"
                  aria-label={`${habit.name}: completion over the last 30 days`}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={rate}
                >
                  <div className="progress-bar__fill" style={{ transform: `scaleX(${rate / 100})` }} />
                </div>
                <p className="progress-text">
                  <strong><AnimatedNumber value={rate} />%</strong> completed in the last 30 days
                </p>
              </div>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  )
}

export default Statistics

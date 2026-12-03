import Card from './UI/Card'
import Button from './UI/Button'
import Icon from './UI/Icon'
import HabitList from './HabitList'
import { isCompletedToday } from '../utils/habitHelpers'
import './HabitsView.css'

function HabitsView({ habits, today, onToggle, onDelete, onAdd }) {
  const total = habits.length
  const done = habits.filter(habit => isCompletedToday(habit, today)).length
  const progress = total > 0 ? done / total : 0
  const allDone = total > 0 && done === total

  return (
    <section className="habits-view" aria-labelledby="habits-heading">
      {total > 0 && (
        <Card className={`today-summary rise-in ${allDone ? 'today-summary--complete' : ''}`}>
          <div className="today-summary__row">
            <div>
              <h2 id="habits-heading" className="today-summary__title">
                {allDone ? 'All done for today' : 'Today'}
                {allDone && <Icon name="party" size={20} className="today-summary__party" />}
              </h2>
              <p className="today-summary__count">
                <strong>{done}</strong> of {total} {total === 1 ? 'habit' : 'habits'} done
              </p>
            </div>
            <Button
              variant="primary"
              icon="plus"
              className="today-summary__add"
              aria-label="New habit"
              onClick={onAdd}
            >
              <span className="today-summary__add-label">New habit</span>
            </Button>
          </div>
          <div
            className="today-summary__track"
            role="progressbar"
            aria-label="Today's progress"
            aria-valuemin={0}
            aria-valuemax={total}
            aria-valuenow={done}
          >
            <div className="today-summary__fill" style={{ transform: `scaleX(${progress})` }} />
          </div>
        </Card>
      )}

      {total === 0 && <h2 id="habits-heading" className="sr-only">Your habits</h2>}

      <HabitList
        habits={habits}
        today={today}
        onToggle={onToggle}
        onDelete={onDelete}
        onAdd={onAdd}
      />
    </section>
  )
}

export default HabitsView

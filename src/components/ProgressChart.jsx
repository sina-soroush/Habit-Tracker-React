import { useMemo } from 'react'
import { Line } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip
} from 'chart.js'
import { format } from 'date-fns'
import Card from './UI/Card'
import AnimatedNumber from './UI/AnimatedNumber'
import Icon from './UI/Icon'
import useMediaQuery from '../hooks/useMediaQuery'
import useTheme from '../hooks/useTheme'
import { formatDateKey, getLastNDays } from '../utils/dateHelpers'
import { getCompletedKeys, getCompletionRate } from '../utils/habitHelpers'
import './ProgressChart.css'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Filler, Tooltip)
ChartJS.defaults.font.family = "'Poppins', system-ui, sans-serif"

// Series colour validated (dataviz validate_palette.js) against each surface: >= 3:1.
const THEME = {
  light: {
    line: '#6d5dfc',
    area: 'rgba(109, 93, 252, 0.10)',
    surface: '#e4ebf5',
    grid: '#cfd7ea',
    tick: '#5b6588',
    tooltipBg: '#2f3550',
    tooltipTitle: '#c9cee3',
    tooltipBody: '#f2f4fb'
  },
  dark: {
    line: '#8a7dff',
    area: 'rgba(138, 125, 255, 0.12)',
    surface: '#262a37',
    grid: '#353a4c',
    tick: '#a9b1cf',
    tooltipBg: '#e8eaf6',
    tooltipTitle: '#4a5070',
    tooltipBody: '#262a37'
  }
}

/** Vertical hairline at the active day, so a tap anywhere in a column reads it. */
const crosshairPlugin = {
  id: 'crosshair',
  beforeDatasetsDraw(chart, _args, options) {
    const active = chart.tooltip?.getActiveElements?.() ?? []
    if (active.length === 0) return
    const { ctx, chartArea } = chart
    const x = active[0].element.x
    ctx.save()
    ctx.strokeStyle = options.color
    ctx.lineWidth = 1
    ctx.beginPath()
    ctx.moveTo(x, chartArea.top)
    ctx.lineTo(x, chartArea.bottom)
    ctx.stroke()
    ctx.restore()
  }
}

function ProgressChart({ habits, today }) {
  const isCompact = useMediaQuery('(max-width: 640px)')
  const isDark = useTheme().theme === 'dark'
  const reduceMotion = useMediaQuery('(prefers-reduced-motion: reduce)')
  const theme = isDark ? THEME.dark : THEME.light

  const doneSets = useMemo(() => habits.map(habit => getCompletedKeys(habit.completions)), [habits])
  const total = habits.length
  const todayKey = formatDateKey(today)

  // Today: one ratio against a limit -> hero figure + meter (not a 2-slice donut)
  const doneTodayHabits = habits.filter((_, i) => doneSets[i].has(todayKey))
  const remainingHabits = habits.filter((_, i) => !doneSets[i].has(todayKey))
  const todayPercent = Math.round((doneTodayHabits.length / total) * 100)

  // Last 7 days: trend over time -> single-series line
  const week = getLastNDays(7, today).map(date => {
    const key = formatDateKey(date)
    return { date, count: doneSets.filter(done => done.has(key)).length }
  })

  // 30 days: one ratio per habit -> ranked meter list
  const ranked = habits
    .map(habit => ({ habit, rate: getCompletionRate(habit, 30, today) }))
    .sort((a, b) => b.rate - a.rate)

  const lineData = {
    labels: week.map(({ date }) => format(date, isCompact ? 'EEE' : 'EEE d')),
    datasets: [
      {
        label: 'Habits done',
        data: week.map(({ count }) => count),
        borderColor: theme.line,
        backgroundColor: theme.area,
        fill: true,
        cubicInterpolationMode: 'monotone',
        borderWidth: 2,
        borderCapStyle: 'round',
        borderJoinStyle: 'round',
        pointRadius: 4,
        pointHoverRadius: 6,
        pointBackgroundColor: theme.line,
        pointBorderColor: theme.surface,
        pointBorderWidth: 2,
        pointHoverBorderWidth: 2,
        pointHitRadius: 24
      }
    ]
  }

  const lineOptions = {
    responsive: true,
    maintainAspectRatio: false,
    // Long enough for the line to visibly draw in, as the card rises into place
    animation: reduceMotion ? false : { duration: 900, easing: 'easeOutQuart' },
    interaction: { mode: 'index', intersect: false },
    layout: { padding: { top: 8, right: 8, left: 0, bottom: 0 } },
    plugins: {
      legend: { display: false },
      crosshair: { color: theme.grid },
      tooltip: {
        backgroundColor: theme.tooltipBg,
        titleColor: theme.tooltipTitle,
        bodyColor: theme.tooltipBody,
        titleFont: { size: 12, weight: '500' },
        bodyFont: { size: 15, weight: '600' },
        padding: 12,
        cornerRadius: 10,
        displayColors: false,
        caretSize: 6,
        callbacks: {
          title: (items) => format(week[items[0].dataIndex].date, 'EEEE, MMM d'),
          label: (item) => `${item.parsed.y} of ${total} done`
        }
      }
    },
    scales: {
      y: {
        min: 0,
        max: total,
        border: { display: false },
        grid: { color: theme.grid, drawTicks: false },
        ticks: { color: theme.tick, precision: 0, maxTicksLimit: 6, padding: 8, font: { size: 12 } }
      },
      x: {
        border: { color: theme.grid },
        grid: { display: false },
        ticks: { color: theme.tick, maxRotation: 0, autoSkip: false, padding: 6, font: { size: 12 } }
      }
    }
  }

  const weekSummary = week
    .map(({ date, count }) => `${format(date, 'EEEE')} ${count}`)
    .join(', ')

  return (
    <div className="progress-charts">
      <Card as="section" className="chart-card chart-card--today rise-in" aria-labelledby="chart-today-title">
        <h2 id="chart-today-title" className="chart-title">Today</h2>
        <p className="hero-figure">
          <AnimatedNumber value={todayPercent} duration={1000} />
          <span className="hero-figure__unit">%</span>
        </p>
        <p className="hero-caption">
          {doneTodayHabits.length} of {total} {total === 1 ? 'habit' : 'habits'} done
        </p>
        <div className="meter" aria-hidden="true">
          <div className="meter__fill" style={{ transform: `scaleX(${todayPercent / 100})` }} />
        </div>
        {remainingHabits.length === 0 ? (
          <p className="today-remaining today-remaining--done">
            <Icon name="party" size={18} />
            Everything is done for today.
          </p>
        ) : (
          <p className="today-remaining">
            Still to do: {remainingHabits.map(habit => habit.name).join(', ')}
          </p>
        )}
      </Card>

      <Card
        as="section"
        className="chart-card chart-card--week rise-in"
        style={{ '--i': 1 }}
        aria-labelledby="chart-week-title"
      >
        <h2 id="chart-week-title" className="chart-title">Last 7 days</h2>
        <p className="chart-subtitle">Habits completed per day</p>
        <div className="chart-container">
          <Line
            data={lineData}
            options={lineOptions}
            plugins={[crosshairPlugin]}
            role="img"
            aria-label={`Line chart of habits completed per day. ${weekSummary}.`}
          />
        </div>
        <details className="chart-table">
          <summary>View as table</summary>
          <table>
            <thead>
              <tr>
                <th scope="col">Day</th>
                <th scope="col">Habits done</th>
              </tr>
            </thead>
            <tbody>
              {week.map(({ date, count }) => (
                <tr key={formatDateKey(date)}>
                  <th scope="row">{format(date, 'EEEE, MMM d')}</th>
                  <td className="tabular">{count} of {total}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </details>
      </Card>

      <Card
        as="section"
        className="chart-card chart-card--wide rise-in"
        style={{ '--i': 2 }}
        aria-labelledby="chart-rank-title"
      >
        <h2 id="chart-rank-title" className="chart-title">30-day completion</h2>
        <p className="chart-subtitle">Share of days each habit was done, best first</p>
        <ul className="meter-list">
          {ranked.map(({ habit, rate }, index) => (
            <li key={habit.id} className="meter-row" style={{ '--habit-color': habit.color, '--i': index }}>
              <span className="meter-row__name">
                <span className="meter-row__swatch" aria-hidden="true" />
                {habit.name}
              </span>
              <span className="meter-row__bar" aria-hidden="true">
                <span className="meter-row__fill" style={{ transform: `scaleX(${rate / 100})` }} />
              </span>
              <span className="meter-row__value">
                <AnimatedNumber value={rate} delay={300} />%
              </span>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  )
}

export default ProgressChart

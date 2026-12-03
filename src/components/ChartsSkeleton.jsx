import Card from './UI/Card'
import './ChartsSkeleton.css'

/** Placeholder with the charts' real proportions while the chart code loads. */
function ChartsSkeleton() {
  return (
    <div className="progress-charts charts-skeleton" aria-busy="true" aria-label="Loading charts">
      <Card className="chart-card">
        <div className="skeleton skeleton--title" />
        <div className="skeleton skeleton--hero" />
        <div className="skeleton skeleton--line" />
      </Card>
      <Card className="chart-card">
        <div className="skeleton skeleton--title" />
        <div className="skeleton skeleton--plot" />
      </Card>
    </div>
  )
}

export default ChartsSkeleton

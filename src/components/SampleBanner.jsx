import Button from './UI/Button'
import Icon from './UI/Icon'
import './SampleBanner.css'

/** Shown while the example habits from a first visit are still in the list. */
function SampleBanner({ onClear }) {
  return (
    <aside className="sample-banner" aria-label="Sample data">
      <span className="sample-banner__icon icon-chip">
        <Icon name="sparkles" size={20} />
      </span>
      <p className="sample-banner__text">
        <strong>These are sample habits</strong>
        <span>Look around, tick a few off, then start your own.</span>
      </p>
      <Button variant="secondary" className="sample-banner__action" onClick={onClear}>
        Start fresh
      </Button>
    </aside>
  )
}

export default SampleBanner

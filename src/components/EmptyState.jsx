import Button from './UI/Button'
import Icon from './UI/Icon'
import './EmptyState.css'

/** `icon` is an Icon name, e.g. "calendar". */
function EmptyState({ icon, title, text, actionLabel, onAction }) {
  return (
    <div className="empty-state">
      {icon && (
        <span className="empty-state__icon icon-chip">
          <Icon name={icon} size={36} strokeWidth={1.75} />
        </span>
      )}
      <h2 className="empty-state__title">{title}</h2>
      {text && <p className="empty-state__text">{text}</p>}
      {actionLabel && (
        <Button variant="primary" size="lg" icon="plus" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </div>
  )
}

export default EmptyState

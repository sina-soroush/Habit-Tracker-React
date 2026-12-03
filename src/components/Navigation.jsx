import { TABS } from '../constants'
import './Navigation.css'

function Navigation({ activeTab, onTabChange }) {
  return (
    <nav className="nav" aria-label="Main">
      <ul className="tabs">
        {TABS.map(tab => {
          const isActive = tab.id === activeTab
          return (
            <li key={tab.id} className="tabs__item">
              <button
                type="button"
                className={`tab ${isActive ? 'tab--active' : ''}`}
                aria-current={isActive ? 'page' : undefined}
                style={{ '--tab-color': tab.color }}
                onClick={() => onTabChange(tab.id)}
              >
                <span className="tab__icon-wrap">
                  <img
                    src={tab.icon}
                    alt=""
                    width="24"
                    height="24"
                    className="tab__icon"
                    decoding="async"
                  />
                </span>
                <span className="tab__label">{tab.name}</span>
              </button>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

export default Navigation

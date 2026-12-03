import useTheme from '../hooks/useTheme'
import Icon from './UI/Icon'
import './ThemeToggle.css'

/** Sun / moon switch: the outgoing icon spins away as the other spins in. */
function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'

  const handleClick = (event) => {
    const rect = event.currentTarget.getBoundingClientRect()
    toggleTheme({ x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 })
  }

  return (
    <button
      type="button"
      className={`theme-toggle ${isDark ? 'theme-toggle--dark' : ''}`}
      aria-pressed={isDark}
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      onClick={handleClick}
    >
      <Icon name="sun" size={22} className="theme-toggle__sun" />
      <Icon name="moon" size={22} filled className="theme-toggle__moon" />
      <span className="sr-only">Dark mode</span>
    </button>
  )
}

export default ThemeToggle

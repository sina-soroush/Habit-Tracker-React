import Icon from './Icon'
import './Button.css'

/**
 * variant: 'primary' | 'secondary' | 'ghost' | 'danger'
 * size:    'md' | 'lg'
 * iconOnly renders `children` as a screen-reader label next to the icon.
 */
function Button({
  children,
  variant = 'secondary',
  size = 'md',
  icon,
  iconOnly = false,
  block = false,
  type = 'button',
  className = '',
  ...rest
}) {
  const classes = [
    'button',
    `button--${variant}`,
    size !== 'md' && `button--${size}`,
    iconOnly && 'button--icon',
    block && 'button--block',
    className
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <button type={type} className={classes} {...rest}>
      {icon && <Icon name={icon} size={iconOnly ? 22 : 18} />}
      {iconOnly ? <span className="sr-only">{children}</span> : children}
    </button>
  )
}

export default Button

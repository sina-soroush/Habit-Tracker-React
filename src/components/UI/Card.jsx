import './Card.css'

function Card({ children, className = '', as = 'div', ...rest }) {
  const Tag = as
  return (
    <Tag className={`card ${className}`} {...rest}>
      {children}
    </Tag>
  )
}

export default Card

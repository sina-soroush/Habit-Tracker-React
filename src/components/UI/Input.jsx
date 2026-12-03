import './Input.css'

/** Text input; every prop (id, ref, maxLength, aria-*, …) goes to the <input>. */
function Input({ type = 'text', className = '', ...rest }) {
  return <input type={type} className={`input ${className}`} {...rest} />
}

export default Input

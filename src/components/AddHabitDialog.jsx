import { useEffect, useId, useRef, useState } from 'react'
import Button from './UI/Button'
import Input from './UI/Input'
import Icon from './UI/Icon'
import { COLOR_OPTIONS, DEFAULT_HABIT_COLOR, GOAL_OPTIONS } from '../constants'
import './AddHabitDialog.css'

const EMPTY_FORM = { name: '', description: '', color: DEFAULT_HABIT_COLOR, goal: 'daily' }

/**
 * Native <dialog>: a bottom sheet on phones, a centred modal on larger
 * screens. It brings focus trapping, Esc-to-close and a backdrop for free.
 * A draft survives an accidental dismiss; it only resets after "Create".
 */
function AddHabitDialog({ open, onClose, onAdd }) {
  const dialogRef = useRef(null)
  const nameRef = useRef(null)
  const [form, setForm] = useState(EMPTY_FORM)
  const [showError, setShowError] = useState(false)

  const titleId = useId()
  const nameId = useId()
  const descriptionId = useId()
  const errorId = useId()

  useEffect(() => {
    const dialog = dialogRef.current
    if (open && !dialog.open) {
      dialog.showModal()
      nameRef.current?.focus()
    } else if (!open && dialog.open) {
      dialog.close()
    }
  }, [open])

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm(prev => ({ ...prev, [name]: value }))
    if (name === 'name' && value.trim()) setShowError(false)
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!form.name.trim()) {
      setShowError(true)
      nameRef.current?.focus()
      return
    }
    onAdd(form)
    setForm(EMPTY_FORM)
    setShowError(false)
  }

  // A press that starts and ends on the <dialog> itself (not its content) is a
  // backdrop tap. Checking both ends ignores drags that began inside the sheet.
  const pressStartedOnBackdrop = useRef(false)
  const handlePointerDown = (event) => {
    pressStartedOnBackdrop.current = event.target === dialogRef.current
  }
  const handleBackdropClick = (event) => {
    if (pressStartedOnBackdrop.current && event.target === dialogRef.current) onClose()
    pressStartedOnBackdrop.current = false
  }

  return (
    <dialog
      ref={dialogRef}
      className="sheet"
      aria-labelledby={titleId}
      onClose={onClose}
      onPointerDown={handlePointerDown}
      onClick={handleBackdropClick}
    >
      <form className="sheet__body" onSubmit={handleSubmit} noValidate>
        <div className="sheet__handle" aria-hidden="true" />

        <header className="sheet__header">
          <h2 id={titleId} className="sheet__title">New habit</h2>
          <Button variant="ghost" icon="close" iconOnly onClick={onClose}>
            Close
          </Button>
        </header>

        <div className="field">
          <label htmlFor={nameId} className="field__label">Name</label>
          <Input
            ref={nameRef}
            id={nameId}
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="e.g. Morning run"
            maxLength={60}
            autoComplete="off"
            autoCapitalize="sentences"
            enterKeyHint="done"
            required
            aria-invalid={showError}
            aria-describedby={showError ? errorId : undefined}
          />
          {showError && (
            <p id={errorId} className="field__error" role="alert">
              Give your habit a name to continue.
            </p>
          )}
        </div>

        <div className="field">
          <label htmlFor={descriptionId} className="field__label">
            Description <span className="field__optional">(optional)</span>
          </label>
          <Input
            id={descriptionId}
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="e.g. 20 minutes around the park"
            maxLength={120}
            autoComplete="off"
            autoCapitalize="sentences"
            enterKeyHint="done"
          />
        </div>

        <fieldset className="field">
          <legend className="field__label">Color</legend>
          <div className="swatches">
            {COLOR_OPTIONS.map(color => (
              <label key={color.value} className="swatch" style={{ '--swatch': color.value }}>
                <input
                  type="radio"
                  name="color"
                  value={color.value}
                  checked={form.color === color.value}
                  onChange={handleChange}
                  className="sr-only"
                />
                <span className="swatch__dot">
                  <Icon name="check" size={20} strokeWidth={3} />
                </span>
                <span className="sr-only">{color.name}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="field">
          <legend className="field__label">Goal</legend>
          <div className="segmented">
            {GOAL_OPTIONS.map(goal => (
              <label key={goal.value} className="segmented__option">
                <input
                  type="radio"
                  name="goal"
                  value={goal.value}
                  checked={form.goal === goal.value}
                  onChange={handleChange}
                  className="sr-only"
                />
                <span className="segmented__label">{goal.label}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className="sheet__actions">
          <Button variant="secondary" size="lg" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" size="lg">
            Create habit
          </Button>
        </div>
      </form>
    </dialog>
  )
}

export default AddHabitDialog

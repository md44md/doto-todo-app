import { useState } from "react"
import { AlertTriangle, CalendarDays, Check, Flag, Pencil, Trash2, X } from "lucide-react"
import { formatDate, formatTime, isTodoOverdue, todoDueSuffix } from "../../lib/itemStatus"

const PRIORITY_LABELS = { high: 'High priority', medium: 'Medium priority', low: 'Low priority' }

export default function TodoItem({ todo, onToggle, onUpdate, onDelete, errors, clearErrors }) {
  const [isEditing, setIsEditing] = useState(false)
  const [editTitle, setEditTitle] = useState(todo.title)
  const [editNote, setEditNote] = useState(todo.note || '')
  const [editPriority, setEditPriority] = useState(todo.priority)
  const [editDueDate, setEditDueDate] = useState(todo.dueDate || '')
  const [editDueTime, setEditDueTime] = useState(todo.dueTime || '')

  async function handleSave() {
    const success = await onUpdate(todo.id, { title: editTitle, note: editNote, priority: editPriority, dueDate: editDueDate, dueTime: editDueTime })

    if (success){
      setIsEditing(false)
    }
  }

  function startEditing() {
    setIsEditing(true)
    clearErrors()
  }

  function handleCancel() {
    setEditTitle(todo.title)
    setEditNote(todo.note || '')
    setEditPriority(todo.priority)
    setEditDueDate(todo.dueDate || '')
    setEditDueTime(todo.dueTime || '')

    setIsEditing(false)
    clearErrors()
  }

  if (isEditing) {
    return (
      <div className="card card-editing">
        <div className="form edit-form">
          <div className="form-field">
            <input
              className="form-input"
              aria-label="Task title"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
            />
          </div>

          <div className="form-field">
            <textarea
              className="form-textarea"
              aria-label="Note"
              value={editNote}
              onChange={(e) => setEditNote(e.target.value)}
            />
          </div>

          <div className="form-field">
            <select className="form-select" aria-label="Priority" value={editPriority} onChange={(e) => setEditPriority(e.target.value)}>
              <option value="normal">Normal</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
          </div>

          <div className="form-row">
            <input
              className="form-input"
              type="date"
              aria-label="Due date"
              value={editDueDate}
              onChange={(e) => setEditDueDate(e.target.value)}
            />
            {editDueDate && (
              <button
                type="button"
                className="btn-clear"
                onClick={() => setEditDueDate('')}
                aria-label='Clear due date'>
                <X size={16} />
              </button>
            )}

            <input
              className="form-input"
              type="time"
              aria-label="Due time"
              value={editDueTime}
              onChange={(e) => setEditDueTime(e.target.value)}
            />
            {editDueTime && (
              <button
                type="button"
                className="btn-clear"
                onClick={() => setEditDueTime('')}
                aria-label='Clear due time'>
                <X size={16} />
              </button>
            )}
          </div>

          {errors.title && <p className="form-error">{errors.title}</p>}
          <div className="form-actions">
            <button className="btn-primary" onClick={handleSave}>Save</button>
            <button className="btn-secondary" onClick={handleCancel}>Cancel</button>
          </div>
        </div>
      </div>
    )
  }

  const overdue = !todo.completed && isTodoOverdue(todo)
  const hasPriority = todo.priority && todo.priority !== 'normal'

  // The left edge colour tells you what needs attention: overdue first, then priority
  const barClass = todo.completed ? '' : overdue ? 'bar-overdue' : hasPriority ? `bar-${todo.priority}` : ''

  const dueText = todo.dueDate
    ? `Due: ${formatDate(todo.dueDate)}${todo.dueTime ? `, ${formatTime(todo.dueDate, todo.dueTime)}` : ''}${todo.completed ? '' : ` • ${todoDueSuffix(todo)}`}`
    : null

  return (
    <article className={`card task-card ${barClass} ${todo.completed ? 'is-done' : ''}`}>
      <label className="check">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id, todo.completed)}
          aria-label={`Mark "${todo.title}" as ${todo.completed ? 'not done' : 'done'}`}
        />
        <span className="check-box"><Check size={16} strokeWidth={3} aria-hidden="true" /></span>
      </label>

      <div className="card-body">
        <h3 className="card-title">{todo.title}</h3>
        {todo.note && <p className="card-note">{todo.note}</p>}

        {(dueText || hasPriority) && (
          <div className="chip-row">
            {dueText && (
              <span className={`chip ${overdue ? 'chip-danger' : ''}`}>
                {overdue ? <AlertTriangle size={16} aria-hidden="true" /> : <CalendarDays size={16} aria-hidden="true" />}
                {dueText}
              </span>
            )}
            {hasPriority && (
              <span className={`chip chip-${todo.priority}`}>
                <Flag size={15} aria-hidden="true" />
                {PRIORITY_LABELS[todo.priority]}
              </span>
            )}
          </div>
        )}
      </div>

      <div className="card-actions">
        <button className="icon-btn" onClick={startEditing} aria-label={`Edit "${todo.title}"`}>
          <Pencil size={18} />
        </button>
        <button className="icon-btn icon-btn-danger" onClick={() => onDelete(todo.id)} aria-label={`Delete "${todo.title}"`}>
          <Trash2 size={18} />
        </button>
      </div>
    </article>
  )
}

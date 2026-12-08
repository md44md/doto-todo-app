import { useState } from "react"
import { AlarmClock, CalendarDays, Pencil, Repeat, Timer, Trash2, X } from "lucide-react"
import { countdownLabel, displayDate, formatTime, isDatePast } from "../../lib/itemStatus"

export default function DateItem({ date, isNext, onToggle, onUpdate, onDelete, errors, clearErrors }) {
  const [isEditing, setIsEditing] = useState(false)
  const [editTitle, setEditTitle] = useState(date.title)
  const [editNote, setEditNote] = useState(date.note || '')
  const [editDate, setEditDate] = useState(date.date)
  const [editTime, setEditTime] = useState(date.time || '')
  const [editRepeat, setEditRepeat] = useState(date.repeat)

  async function handleSave() {
    const success = await onUpdate(date.id, { title: editTitle, note: editNote, date: editDate, time: editTime, repeat: editRepeat })
    if (success){
      setIsEditing(false)
    }
  }

  function startEditing() {
    setIsEditing(true)
    clearErrors()
  }


  function handleCancel() {
    setEditTitle(date.title)
    setEditNote(date.note || '')
    setEditDate(date.date)
    setEditTime(date.time || '')
    setEditRepeat(date.repeat)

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
              aria-label="Date title"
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

          <div className="form-row">
            <input
              className="form-input"
              type="date"
              aria-label="Date"
              value={editDate}
              onChange={(e) => setEditDate(e.target.value)}
            />
            {editDate && (
              <button
                type="button"
                className="btn-clear"
                onClick={() => setEditDate('')}
                aria-label='Clear date'>
                <X size={16} />
              </button>
            )}

            <input
              className="form-input"
              type="time"
              aria-label="Time"
              value={editTime}
              onChange={(e) => setEditTime(e.target.value)}
            />
            {editTime && (
              <button
                type="button"
                className="btn-clear"
                onClick={() => setEditTime('')}
                aria-label='Clear time'>
                <X size={16} />
              </button>
            )}
          </div>

          <div className="form-field">
              <select className="form-select" aria-label="Repeat" value={editRepeat} onChange={(e) => setEditRepeat(e.target.value)}>
                  <option value="none">Does not repeat</option>
                  <option value="yearly">Repeats yearly</option>
              </select>
          </div>

          {errors.title && <p className="form-error">{errors.title}</p>}
          {errors.date && <p className="form-error">{errors.date}</p>}
          <div className="form-actions">
            <button className="btn-primary" onClick={handleSave}>Save</button>
            <button className="btn-secondary" onClick={handleCancel}>Cancel</button>
          </div>
        </div>
      </div>
    )
  }

  const past = isDatePast(date)

  return (
    <article className={`card date-card ${past ? 'is-past' : ''}`}>
      <div className="card-body">
        <h3 className="card-title">{date.title}</h3>
        {date.note && <p className="card-note">{date.note}</p>}

        {date.date && (
          <div className="meta-row">
            {isNext ? (
              <span className="chip chip-blue">
                <CalendarDays size={16} aria-hidden="true" /> {displayDate(date)}
              </span>
            ) : (
              <span className="meta-item">
                <CalendarDays size={16} aria-hidden="true" /> {displayDate(date)}
              </span>
            )}
            {date.time && (
              <span className="meta-item">
                <AlarmClock size={16} aria-hidden="true" /> {formatTime(date.date, date.time)}
              </span>
            )}
          </div>
        )}

        <div className="chip-row">
          {date.repeat === 'yearly' && (
            <span className="chip chip-violet">
              <Repeat size={16} aria-hidden="true" /> Repeats yearly
            </span>
          )}
          {date.date && (
            <span className="chip">
              <Timer size={16} aria-hidden="true" /> {countdownLabel(date)}
            </span>
          )}
        </div>
      </div>

      <div className="card-actions">
        <button className="icon-btn" onClick={startEditing} aria-label={`Edit "${date.title}"`}>
          <Pencil size={18} />
        </button>
        <button className="icon-btn icon-btn-danger" onClick={() => onDelete(date.id)} aria-label={`Delete "${date.title}"`}>
          <Trash2 size={18} />
        </button>
      </div>
    </article>
  )
}
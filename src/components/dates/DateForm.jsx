import { useState } from 'react'
import { X } from 'lucide-react'

export default function DateForm({ onAdd, errors, onSuccess, onCancel }) {
    const [title, setTitle] = useState('')
    const [note, setNote] = useState('')
    const [date, setDate] = useState('')
    const [time, setTime] = useState('')
    const [repeat, setRepeat] = useState('none')

    async function handleSubmit() { 
        const success = await onAdd({ title, note, date, time, repeat })
        
        if (success) {
            setTitle('')
            setNote('')
            setDate('')
            setTime('')
            setRepeat('none')
            onSuccess?.() 
        }
    }
    return (
        <div className="form">
            <div className="form-field">
                <input
                    className="form-input"
                    type="text"
                    placeholder="Date title"
                    aria-label="Date title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />
            </div>

            <div  className="form-field">
                <textarea
                    className="form-textarea"
                    placeholder="Note (optional)"
                    aria-label="Note"
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                />
            </div> 

            <div className="form-row">
                <input
                    className="form-input"
                    type="date"
                    aria-label="Date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                />
                {date && (
                    <button 
                        type="button"
                        className="btn-clear"
                        onClick={() => setDate('')}
                        aria-label='Clear date'>
                        <X size={16} />
                    </button>
                )}
                
                <input
                    className="form-input"
                    type="time"
                    aria-label="Time"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                />
                {time && (
                    <button 
                        type="button"
                        className="btn-clear"
                        onClick={() => setTime('')}
                        aria-label='Clear time'>
                        <X size={16} />
                    </button>
                )}
            </div>

            <div className="form-field">
                <select className="form-select" value={repeat} onChange={(e) => setRepeat(e.target.value)}>
                    <option value="none">Does not repeat</option>
                    <option value="yearly">Repeats yearly</option>
                </select>
            </div>

            {errors.title && <p className="form-error">{errors.title}</p>}
            {errors.date && <p className="form-error">{errors.date}</p>}
            <div className="form-actions">
                <button className="btn-primary" onClick={handleSubmit}>Add date</button>
                <button className="btn-secondary" onClick={onCancel}>Cancel</button>
            </div>
        </div>
    )
}
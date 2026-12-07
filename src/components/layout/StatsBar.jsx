import { CalendarDays, AlertTriangle } from 'lucide-react'
import { isTodoOverdue, isDatePast, nextOccurrence, parseDate } from '../../lib/itemStatus'

function findFocus(todos, dates) {
  const candidates = [
    ...todos
      .filter(t => !t.completed && t.dueDate && !isTodoOverdue(t))
      .map(t => ({ title: t.title, at: parseDate(t.dueDate, t.dueTime) })),
    ...dates
      .filter(d => !d.completed && !isDatePast(d))
      .map(d => ({ title: d.title, at: nextOccurrence(d) })),
  ].sort((a, b) => a.at - b.at)

  if (candidates.length > 0) return `Next up: ${candidates[0].title}`

  const overdue = todos.find(t => !t.completed && isTodoOverdue(t))
  if (overdue) return `Catch up on: ${overdue.title}`

  return "You're all caught up"
}

export default function StatsBar({ todos, dates }) {
  const upcomingDates = dates.filter(d => !d.completed && !isDatePast(d)).length
  const overdueTasks = todos.filter(t => !t.completed && isTodoOverdue(t)).length
  const completed = todos.filter(t => t.completed).length
  const total = todos.length
  const percent = total === 0 ? 0 : Math.round((completed / total) * 100)

  return (
    <section className="stats-bar" aria-label="Summary">
      <div className="stat">
        <span className="stat-icon stat-icon-blue"><CalendarDays size={24} /></span>
        <div>
          <p className="stat-value">{upcomingDates}</p>
          <p className="stat-label">Upcoming Dates</p>
        </div>
      </div>

      <div className="stat">
        <span className="stat-icon stat-icon-red"><AlertTriangle size={24} /></span>
        <div>
          <p className="stat-value">{overdueTasks}</p>
          <p className="stat-label">Overdue Tasks</p>
        </div>
      </div>

      <div className="stat-block stat-progress">
        <p className="stat-block-title">Task Progress: {completed}/{total} completed ({percent}%)</p>
        <div
          className="progress-track"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={percent}
          aria-label="Task progress"
        >
          <div className="progress-fill" style={{ width: `${percent}%` }} />
        </div>
      </div>

      <div className="stat-block stat-focus">
        <p className="stat-block-title">Today's Focus</p>
        <p className="stat-block-text" title={findFocus(todos, dates)}>{findFocus(todos, dates)}</p>
      </div>
    </section>
  )
}

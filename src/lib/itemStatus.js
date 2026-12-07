// Shared date helpers for tasks and dates.
// Dates are stored as "YYYY-MM-DD" strings, so we parse them as local time
// (new Date("YYYY-MM-DD") would be read as UTC and can show the wrong day).

export function parseDate(dateStr, timeStr) {
  if (!dateStr) return null
  const [y, m, d] = dateStr.split('-').map(Number)
  const result = new Date(y, m - 1, d)
  if (timeStr) {
    const [hours, minutes] = timeStr.split(':').map(Number)
    result.setHours(hours, minutes, 0, 0)
  }
  return result
}

export function startOfDay(date) {
  const copy = new Date(date)
  copy.setHours(0, 0, 0, 0)
  return copy
}

// Whole calendar days from today until `date` (negative = in the past)
export function daysFromToday(date) {
  return Math.round((startOfDay(date) - startOfDay(new Date())) / 86400000)
}

export function formatDate(dateStr) {
  return parseDate(dateStr).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
}

// The date to show on a card: yearly items show their next occurrence
export function displayDate(item) {
  return nextOccurrence(item).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
}

export function formatTime(dateStr, timeStr) {
  return parseDate(dateStr, timeStr).toLocaleTimeString('en-GB', { hour12: true, hour: 'numeric', minute: '2-digit' })
}

// ---- Tasks ----

export function isTodoOverdue(todo) {
  if (!todo.dueDate) return false
  const due = parseDate(todo.dueDate, todo.dueTime)
  return todo.dueTime ? due < new Date() : due < startOfDay(new Date())
}

// "9d overdue", "today", "tomorrow", "in 3d"
export function todoDueSuffix(todo) {
  const days = daysFromToday(parseDate(todo.dueDate))
  if (isTodoOverdue(todo)) return days < 0 ? `${-days}d overdue` : 'overdue'
  if (days === 0) return 'today'
  if (days === 1) return 'tomorrow'
  return `in ${days}d`
}

// ---- Dates ----

// The date this item next lands on (yearly items roll forward to this/next year)
export function nextOccurrence(item) {
  const next = parseDate(item.date, item.time)
  if (item.repeat === 'yearly') {
    const today = startOfDay(new Date())
    next.setFullYear(today.getFullYear())
    if (startOfDay(next) < today) next.setFullYear(today.getFullYear() + 1)
  }
  return next
}

export function isDatePast(item) {
  if (!item.date) return false
  const next = nextOccurrence(item)
  return item.time ? next < new Date() : startOfDay(next) < startOfDay(new Date())
}

// "Today", "Tomorrow", "in 52 days", "Yesterday", "5 days ago"
export function countdownLabel(item) {
  const days = daysFromToday(nextOccurrence(item))
  if (days === 0) return 'Today'
  if (days === 1) return 'Tomorrow'
  if (days === -1) return 'Yesterday'
  return days > 0 ? `in ${days} days` : `${-days} days ago`
}

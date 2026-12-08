import { useState } from 'react'
import { CheckCircle2, ChevronsUpDown } from 'lucide-react'
import TodoItem from './TodoItem'
import SegmentedControl from '../layout/SegmentedControl'
import { isTodoOverdue } from '../../lib/itemStatus'

const PRIORITY_ORDER = { high: 1, medium: 2, low: 3, normal: 4 }

// A task that was just added has no server timestamp yet, so treat it as newest
function createdMs(todo) {
  return todo.createdAt?.toMillis?.() ?? Number.MAX_SAFE_INTEGER
}

// `list` already arrives sorted by due date (see useTodos), so that's the default
function sortTodos(list, sortBy) {
  if (sortBy === 'priority') {
    return [...list].sort((a, b) => (PRIORITY_ORDER[a.priority] ?? 4) - (PRIORITY_ORDER[b.priority] ?? 4))
  }
  if (sortBy === 'newest') {
    return [...list].sort((a, b) => createdMs(b) - createdMs(a))
  }
  return list
}

const EMPTY_MESSAGES = {
  all: { title: 'No tasks yet', hint: 'Tap the + button to add your first one.' },
  overdue: { title: 'Nothing overdue', hint: "You're on track." },
  completed: { title: 'No completed tasks yet', hint: 'Tick a task off and it will show up here.' },
}

export default function TodoList({ todos, loading, errors, onToggle, onUpdate, onDelete, clearErrors }) {
  const [filter, setFilter] = useState('all')
  const [sortBy, setSortBy] = useState('due')

  const open = todos.filter(todo => !todo.completed)
  const overdue = open.filter(isTodoOverdue)
  const completed = todos.filter(todo => todo.completed)

  let visible
  if (filter === 'overdue') visible = sortTodos(overdue, sortBy)
  else if (filter === 'completed') visible = sortTodos(completed, sortBy)
  else visible = [...sortTodos(open, sortBy), ...sortTodos(completed, sortBy)]

  const filters = [
    { id: 'all', label: `All (${todos.length})` },
    { id: 'overdue', label: `Overdue (${overdue.length})`, tone: 'danger' },
    { id: 'completed', label: 'Completed' },
  ]

  return (
    <section className="panel todo-items-col" aria-labelledby="tasks-heading">
      <h2 className="panel-title" id="tasks-heading">
        <CheckCircle2 size={26} aria-hidden="true" /> My Tasks
      </h2>

      <div className="toolbar">
        <SegmentedControl label="Filter tasks" options={filters} value={filter} onChange={setFilter} />

        <label className="select-wrap">
          <span className="visually-hidden">Sort tasks by</span>
          <select className="sort-select" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="due">Due Date</option>
            <option value="priority">Priority</option>
            <option value="newest">Newest</option>
          </select>
          <ChevronsUpDown size={16} aria-hidden="true" />
        </label>
      </div>

      {loading ? (
        <p className="empty-text">Loading…</p>
      ) : visible.length === 0 ? (
        <div className="empty">
          <p className="empty-title">{EMPTY_MESSAGES[filter].title}</p>
          <p className="empty-hint">{EMPTY_MESSAGES[filter].hint}</p>
        </div>
      ) : (
        <div className="card-list">
          {visible.map(todo => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={onToggle}
              onUpdate={onUpdate}
              onDelete={onDelete}
              errors={errors}
              clearErrors={clearErrors}
            />
          ))}
        </div>
      )}
    </section>
  )
}
import { useState, useMemo } from 'react'
import { useAuth } from '../lib/AuthContext'
import { useTodos } from '../hooks/useTodos'
import { useDates } from '../hooks/useDates'
import { signOut } from 'firebase/auth'
import { auth } from '../lib/firebase'
import { useNotifications } from '../hooks/useNotifications'

import TodoList from '../components/todos/TodoList'
import TodoForm from '../components/todos/TodoForm'
import DateList from '../components/dates/DateList'
import DateForm from '../components/dates/DateForm'
import StatsBar from '../components/layout/StatsBar'
import { CalendarPlus, ListPlus, LogOut, Plus, User } from 'lucide-react'
import logo from '../styles/doto.png'

export default function HomePage() {
  const { user } = useAuth()
  const { dates, loading: datesLoading, errors: datesErrors, addDate, toggleDate, updateDate, deleteDate, clearErrors: clearDateErrors } = useDates(user.uid)
  const { todos, loading: todosLoading, errors: todosErrors, addTodo, toggleTodo, updateTodo, deleteTodo, clearErrors: clearTodoErrors } = useTodos(user.uid)

  const [modalOpen, setModalOpen] = useState(false)
  const [formType, setFormType] = useState(null)

  function openModal(type) {
    setFormType(type)
    setModalOpen(true)
    clearTodoErrors()
    clearDateErrors()
  }

  function closeModal() {
    setModalOpen(false)
    setFormType(null)
    clearTodoErrors()
    clearDateErrors()
  }

  const notificationGroups = useMemo(
    () => [
        { items: todos.map(todo => ({ ...todo, date: todo.dueDate, time: todo.dueTime })),
      updateItem: updateTodo, },
        { items: dates, updateItem: updateDate },
    ],
    [todos, dates, updateTodo, updateDate]
  );

  useNotifications(notificationGroups);

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="app-header-inner">
          <div className="app-title-container">
            <h1 className="app-title">Doto Todo App</h1>
            <img className="app-logo" src={logo} alt="Doto logo"/>
          </div>

          <div className="app-header-user">
            <p className="welcome" title={user.email}>
              <User size={18} aria-hidden="true" />
              <span className="welcome-text">Welcome, {user.email}</span>
            </p>
            <button className="btn-secondary sign-out" onClick={() => signOut(auth)}>
              <LogOut size={16} aria-hidden="true" /> Sign out
            </button>
          </div>
        </div>
      </header>

      <main className="app-main">
        <StatsBar todos={todos} dates={dates} />

        <div className="todo-list-container">
          <DateList dates={dates} errors={datesErrors} loading={datesLoading} onToggle={toggleDate} onUpdate={updateDate} onDelete={deleteDate} clearErrors={clearDateErrors} />
          <TodoList todos={todos} errors={todosErrors} loading={todosLoading} onToggle={toggleTodo} onUpdate={updateTodo} onDelete={deleteTodo} clearErrors={clearTodoErrors} />
        </div>

        <button className="add-button" onClick={() => setModalOpen(true)} aria-label="Add a task or date">
          <Plus size={28} aria-hidden="true" />
        </button>

        {modalOpen && !formType && (
          <div className="modal-overlay">
            <div className="modal-card" role="dialog" aria-modal="true" aria-labelledby="add-choice-title">
              <h2 className="modal-title" id="add-choice-title">What would you like to add?</h2>
              <div className="add-choice-buttons">
                <button className="choice-tile" onClick={() => openModal('todo')}>
                  <ListPlus size={26} aria-hidden="true" />
                  <span className="choice-name">Task</span>
                  <span className="choice-hint">Something to finish</span>
                </button>
                <button className="choice-tile" onClick={() => openModal('date')}>
                  <CalendarPlus size={26} aria-hidden="true" />
                  <span className="choice-name">Date</span>
                  <span className="choice-hint">A day to remember</span>
                </button>
              </div>
              <button className="btn-secondary choice-cancel" onClick={closeModal}>Cancel</button>
            </div>
          </div>
        )}

        {modalOpen && formType === 'todo' && (
          <div className="modal-overlay">
            <div className="modal-card" role="dialog" aria-modal="true" aria-labelledby="add-task-title">
              <h2 className="modal-title" id="add-task-title">New task</h2>
              <TodoForm onAdd={addTodo} errors={todosErrors} onSuccess={closeModal} onCancel={closeModal} />
            </div>
          </div>
        )}

        {modalOpen && formType === 'date' && (
          <div className="modal-overlay">
            <div className="modal-card" role="dialog" aria-modal="true" aria-labelledby="add-date-title">
              <h2 className="modal-title" id="add-date-title">New date</h2>
              <DateForm onAdd={addDate} errors={datesErrors} onSuccess={closeModal} onCancel={closeModal} />
            </div>
          </div>
        )}
      </main>
      <footer className="app-footer">
        <p>version 1.5.0</p>
      </footer>
    </div>
  )
}

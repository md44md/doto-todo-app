import { useState } from 'react'
import { CalendarDays } from 'lucide-react'
import DateItem from './DateItem'
import SegmentedControl from '../layout/SegmentedControl'
import { isDatePast } from '../../lib/itemStatus'

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'upcoming', label: 'Upcoming' },
]

export default function DateList({ dates, loading, errors, onToggle, onUpdate, onDelete, clearErrors }) {
  const [filter, setFilter] = useState('all')

  // Yearly dates (birthdays etc.) always roll forward, so they are never "past"
  const activeDates = dates.filter(date => !date.completed && !isDatePast(date))
  const pastDates = dates.filter(date => !date.completed && isDatePast(date))

  const showPast = filter === 'all' && pastDates.length > 0

  const renderItem = (date, isNext = false) => (
    <DateItem
      key={date.id}
      date={date}
      isNext={isNext}
      onToggle={onToggle}
      onUpdate={onUpdate}
      onDelete={onDelete}
      errors={errors}
      clearErrors={clearErrors}
    />
  )

  return (
    <section className="panel todo-date-col" aria-labelledby="dates-heading">
      <div className="panel-head">
        <h2 className="panel-title" id="dates-heading">
          <CalendarDays size={26} aria-hidden="true" /> My Dates
        </h2>
        <SegmentedControl label="Filter dates" options={FILTERS} value={filter} onChange={setFilter} />
      </div>

      {loading ? (
        <p className="empty-text">Loading…</p>
      ) : activeDates.length === 0 && !showPast ? (
        <div className="empty">
          <p className="empty-title">No dates yet</p>
          <p className="empty-hint">Tap the + button to add a birthday, deadline or event.</p>
        </div>
      ) : (
        <div className="card-list">
          {activeDates.map((date, index) => renderItem(date, index === 0))}

          {showPast && (
            <>
              <p className="list-label">Past ({pastDates.length})</p>
              {pastDates.map(date => renderItem(date))}
            </>
          )}
        </div>
      )}
    </section>
  )
}
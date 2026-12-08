// Small pill-style switcher used for the Dates and Tasks filters
export default function SegmentedControl({ options, value, onChange, label }) {
  return (
    <div className="segmented" role="group" aria-label={label}>
      {options.map(option => (
        <button
          key={option.id}
          type="button"
          className={`segmented-btn ${value === option.id ? 'is-active' : ''} ${option.tone ? `tone-${option.tone}` : ''}`}
          aria-pressed={value === option.id}
          onClick={() => onChange(option.id)}
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}

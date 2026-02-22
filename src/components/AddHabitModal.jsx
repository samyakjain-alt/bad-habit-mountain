import { useState } from 'react'
import { CATEGORIES } from '../utils/habitUtils'

const STEP_COUNT = 3

export default function AddHabitModal({ onAdd, onClose }) {
  const [step, setStep] = useState(1)
  const [name, setName] = useState('')
  const [reason, setReason] = useState('')
  const [category, setCategory] = useState('')

  function handleNext() {
    if (step === 1 && !name.trim()) return
    if (step < STEP_COUNT) {
      setStep(s => s + 1)
    } else {
      onAdd(name, reason, category || 'other')
      onClose()
    }
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleNext()
    }
    if (e.key === 'Escape') onClose()
  }

  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-label="Add new habit">
      <div className="modal-box add-habit-modal" onClick={e => e.stopPropagation()}>
        {/* Step indicator */}
        <div className="step-indicator">
          {Array.from({ length: STEP_COUNT }, (_, i) => (
            <div key={i} className={`step-dot ${i + 1 <= step ? 'active' : ''}`} />
          ))}
        </div>

        {/* Step 1: Name */}
        {step === 1 && (
          <div className="modal-step">
            <div className="modal-emoji">⛰️</div>
            <h2 className="modal-title">What habit do you want to <span className="highlight">destroy</span>?</h2>
            <input
              className="habit-name-input"
              type="text"
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="e.g. Doom scrolling, smoking…"
              maxLength={50}
              autoFocus
              onKeyDown={handleKeyDown}
            />
            <p className="modal-hint">Be specific — "Instagram after 10pm" beats "phone"</p>
          </div>
        )}

        {/* Step 2: Reason */}
        {step === 2 && (
          <div className="modal-step">
            <div className="modal-emoji">💡</div>
            <h2 className="modal-title">Why does breaking this habit <span className="highlight">matter</span> to you?</h2>
            <textarea
              className="habit-reason-input"
              value={reason}
              onChange={e => setReason(e.target.value)}
              placeholder="This is your why. Make it real."
              maxLength={200}
              rows={3}
              autoFocus
              onKeyDown={handleKeyDown}
            />
            <p className="modal-hint">Optional but powerful — you'll see this when things get tough</p>
          </div>
        )}

        {/* Step 3: Category */}
        {step === 3 && (
          <div className="modal-step">
            <div className="modal-emoji">🎯</div>
            <h2 className="modal-title">Pick a <span className="highlight">category</span></h2>
            <div className="category-grid">
              {CATEGORIES.map(cat => (
                <button
                  key={cat.id}
                  className={`category-card ${category === cat.id ? 'selected' : ''}`}
                  onClick={() => setCategory(cat.id)}
                  type="button"
                >
                  <span className="category-icon">{cat.icon}</span>
                  <span className="category-label">{cat.label}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Navigation */}
        <div className="modal-nav">
          {step > 1 ? (
            <button className="btn-secondary" onClick={() => setStep(s => s - 1)}>
              Back
            </button>
          ) : (
            <button className="btn-secondary" onClick={onClose}>
              Cancel
            </button>
          )}
          <button
            className="btn-primary"
            onClick={handleNext}
            disabled={step === 1 && !name.trim()}
          >
            {step === STEP_COUNT ? '🏔️ Build My Mountain' : 'Next →'}
          </button>
        </div>
      </div>
    </div>
  )
}

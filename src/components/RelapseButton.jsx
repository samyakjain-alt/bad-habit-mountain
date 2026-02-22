import { useState } from 'react'

export default function RelapseButton({ onRelapse, habitName, habitColor }) {
  const [step, setStep] = useState(0) // 0=hidden, 1=confirm1, 2=confirm2, 3=done
  const [typedName, setTypedName] = useState('')

  const nameMatches = typedName.trim().toLowerCase() === habitName.toLowerCase()

  function handleConfirm() {
    onRelapse()
    setStep(3)
    setTypedName('')
    setTimeout(() => setStep(0), 2000)
  }

  function handleCancel() {
    setStep(0)
    setTypedName('')
  }

  if (step === 3) {
    return <div className="relapse-done">Logged. Keep going 💪</div>
  }

  return (
    <>
      {/* Trigger link — small, muted, not prominent */}
      <button className="relapse-trigger" onClick={() => setStep(1)}>
        I slipped up…
      </button>

      {/* Modal overlay */}
      {step >= 1 && (
        <div className="modal-overlay" onClick={handleCancel} role="dialog" aria-modal="true">
          <div className="modal-box relapse-modal" onClick={e => e.stopPropagation()}>
            {step === 1 && (
              <>
                <div className="modal-emoji">😔</div>
                <h2 className="modal-title">Did you relapse?</h2>
                <p className="modal-body">
                  This will add <strong>3 days</strong> back to your mountain and reset your current streak.
                </p>
                <div className="modal-actions">
                  <button className="btn-secondary" onClick={handleCancel}>
                    Cancel
                  </button>
                  <button
                    className="btn-danger"
                    onClick={() => setStep(2)}
                  >
                    Yes, I relapsed
                  </button>
                </div>
              </>
            )}

            {step === 2 && (
              <>
                <div className="modal-emoji">⚠️</div>
                <h2 className="modal-title">One more step</h2>
                <p className="modal-body">
                  Type <strong>"{habitName}"</strong> to confirm. This can't be undone.
                </p>
                <input
                  className="relapse-name-input"
                  type="text"
                  value={typedName}
                  onChange={e => setTypedName(e.target.value)}
                  placeholder={`Type "${habitName}" here`}
                  autoFocus
                  onKeyDown={e => e.key === 'Escape' && handleCancel()}
                  style={{ '--habit-color': habitColor }}
                />
                <div className="modal-actions">
                  <button className="btn-secondary" onClick={handleCancel}>
                    Cancel
                  </button>
                  <button
                    className="btn-danger"
                    onClick={handleConfirm}
                    disabled={!nameMatches}
                  >
                    Confirm Relapse
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </>
  )
}

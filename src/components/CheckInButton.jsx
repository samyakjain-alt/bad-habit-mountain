import { useState } from 'react'

export default function CheckInButton({ onCheckIn, disabled, habitColor }) {
  const [animState, setAnimState] = useState('idle') // idle | success

  function handleClick() {
    if (disabled || animState === 'success') return
    const result = onCheckIn()
    if (result?.success !== false) {
      setAnimState('success')
      setTimeout(() => setAnimState('idle'), 2500)
    }
  }

  if (disabled) {
    return (
      <div className="checkin-done">
        <span className="checkin-done-icon">✓</span>
        <span>Done for today!</span>
        <span className="checkin-done-sub">See you tomorrow</span>
      </div>
    )
  }

  return (
    <button
      className={`checkin-btn ${animState}`}
      style={{ '--habit-color': habitColor }}
      onClick={handleClick}
      aria-label="Check in for today"
    >
      {animState === 'success' ? (
        <span className="checkin-success-inner">
          <span className="checkin-check">✓</span>
          <span>Day Conquered!</span>
        </span>
      ) : (
        <span className="checkin-idle-inner">
          <span className="checkin-icon">⚔️</span>
          <span>CHECK IN TODAY</span>
        </span>
      )}
    </button>
  )
}

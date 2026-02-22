import { useState } from 'react'
import Mountain from './Mountain'
import CheckInButton from './CheckInButton'
import RelapseButton from './RelapseButton'
import StatsPanel from './StatsPanel'

export default function HabitCard({ habit, onCheckIn, onRelapse, onDelete, canCheckIn }) {
  const [isShaking, setIsShaking] = useState(false)
  const [showStats, setShowStats] = useState(false)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)

  function handleCheckIn() {
    const result = onCheckIn(habit.id)
    return result
  }

  function handleRelapse() {
    setIsShaking(true)
    onRelapse(habit.id)
    setTimeout(() => setIsShaking(false), 600)
  }

  const streakOnFire = habit.currentStreak >= 3

  return (
    <article
      className={`habit-card ${habit.isComplete ? 'habit-complete' : ''}`}
      style={{ '--habit-color': habit.color }}
    >
      {/* Card header */}
      <div className="card-header">
        <div className="card-title-row">
          <span className="card-category-icon">
            {getCategoryIcon(habit.category)}
          </span>
          <h3 className="card-habit-name">{habit.name}</h3>
        </div>
        <div className="card-header-actions">
          <button
            className="card-icon-btn"
            onClick={() => setShowStats(true)}
            aria-label="View stats"
            title="Stats"
          >
            📊
          </button>
          <button
            className="card-icon-btn card-delete-btn"
            onClick={() => setShowDeleteConfirm(true)}
            aria-label="Delete habit"
            title="Delete"
          >
            🗑️
          </button>
        </div>
      </div>

      {/* Mountain */}
      <Mountain
        remainingDays={habit.remainingDays}
        color={habit.color}
        isShaking={isShaking}
        isComplete={habit.isComplete}
      />

      {/* Streak */}
      <div className="card-streak">
        {streakOnFire ? (
          <span className="streak-fire">
            🔥 {habit.currentStreak} day streak!
          </span>
        ) : habit.currentStreak > 0 ? (
          <span className="streak-normal">
            {habit.currentStreak} day streak
          </span>
        ) : (
          <span className="streak-start">Start your streak today</span>
        )}
      </div>

      {/* Check-in */}
      {!habit.isComplete && (
        <CheckInButton
          onCheckIn={handleCheckIn}
          disabled={!canCheckIn}
          habitColor={habit.color}
        />
      )}

      {/* Complete state */}
      {habit.isComplete && (
        <div className="card-complete-banner">
          🏆 Habit Destroyed! You won.
        </div>
      )}

      {/* Relapse (subtle, below the fold) */}
      {!habit.isComplete && (
        <div className="card-relapse-area">
          <RelapseButton
            onRelapse={handleRelapse}
            habitName={habit.name}
            habitColor={habit.color}
          />
        </div>
      )}

      {/* Stats modal */}
      {showStats && (
        <div className="modal-overlay" onClick={() => setShowStats(false)}>
          <div className="modal-box stats-modal-box" onClick={e => e.stopPropagation()}>
            <StatsPanel habit={habit} onClose={() => setShowStats(false)} />
          </div>
        </div>
      )}

      {/* Delete confirm */}
      {showDeleteConfirm && (
        <div className="modal-overlay" onClick={() => setShowDeleteConfirm(false)} role="dialog" aria-modal="true">
          <div className="modal-box" onClick={e => e.stopPropagation()}>
            <div className="modal-emoji">🗑️</div>
            <h2 className="modal-title">Delete "{habit.name}"?</h2>
            <p className="modal-body">All your progress will be lost forever.</p>
            <div className="modal-actions">
              <button className="btn-secondary" onClick={() => setShowDeleteConfirm(false)}>Keep It</button>
              <button className="btn-danger" onClick={() => { onDelete(habit.id); setShowDeleteConfirm(false) }}>Delete</button>
            </div>
          </div>
        </div>
      )}
    </article>
  )
}

function getCategoryIcon(category) {
  const icons = {
    phone: '📱', smoking: '🚬', alcohol: '🍺',
    food: '🍕', gambling: '🎰', shopping: '🛍️', other: '✨',
  }
  return icons[category] || '✨'
}

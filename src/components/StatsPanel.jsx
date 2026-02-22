import { MILESTONES, getLocalDateStr } from '../utils/habitUtils'

function MilestoneBadge({ day, reached }) {
  const labels = { 7: '7d', 14: '14d', 21: '21d', 30: '30d', 50: '50d', 66: '66d🏆' }
  return (
    <div className={`milestone-badge ${reached ? 'reached' : ''}`} title={`${day} day milestone`}>
      {labels[day]}
    </div>
  )
}

export default function StatsPanel({ habit, onClose }) {
  const today = getLocalDateStr()

  // Build 66-cell calendar
  const startDate = new Date(habit.createdAt)
  const cells = Array.from({ length: 66 }, (_, i) => {
    const d = new Date(startDate)
    d.setDate(d.getDate() + i)
    const dateStr = `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`
    const isChecked = habit.checkInHistory.includes(dateStr)
    const isPast = dateStr < today
    const isToday = dateStr === today
    return { dateStr, isChecked, isPast, isToday, index: i }
  })

  const streakOnFire = habit.currentStreak >= 3

  return (
    <div className="stats-panel" role="region" aria-label="Habit statistics">
      <div className="stats-header">
        <h2 className="stats-habit-name" style={{ color: habit.color }}>{habit.name}</h2>
        {onClose && (
          <button className="stats-close" onClick={onClose} aria-label="Close stats">✕</button>
        )}
      </div>

      {/* Reason */}
      {habit.reason && (
        <p className="stats-reason">"{habit.reason}"</p>
      )}

      {/* Key numbers */}
      <div className="stats-grid">
        <div className="stat-item">
          <div className="stat-value" style={{ color: habit.color }}>
            {streakOnFire ? '🔥' : ''}{habit.currentStreak}
            {streakOnFire && <span className="fire-label">🔥</span>}
          </div>
          <div className="stat-label">Current Streak</div>
        </div>
        <div className="stat-item">
          <div className="stat-value">{habit.longestStreak}</div>
          <div className="stat-label">Best Streak</div>
        </div>
        <div className="stat-item">
          <div className="stat-value">{habit.totalCleanDays}</div>
          <div className="stat-label">Total Clean Days</div>
        </div>
        <div className="stat-item">
          <div className="stat-value" style={{ color: habit.relapseCount > 0 ? '#ef4444' : '#10b981' }}>
            {habit.relapseCount}
          </div>
          <div className="stat-label">Relapses</div>
        </div>
      </div>

      {/* Progress bar */}
      <div className="progress-section">
        <div className="progress-label">
          <span>Mountain Progress</span>
          <span style={{ color: habit.color }}>{Math.round(((66 - habit.remainingDays) / 66) * 100)}%</span>
        </div>
        <div className="progress-track">
          <div
            className="progress-fill"
            style={{
              width: `${((66 - habit.remainingDays) / 66) * 100}%`,
              background: habit.color,
            }}
          />
        </div>
        <div className="progress-days">{habit.remainingDays} / 66 days left</div>
      </div>

      {/* Milestone badges */}
      <div className="milestones-row">
        {MILESTONES.map(m => (
          <MilestoneBadge
            key={m}
            day={m}
            reached={habit.milestonesSeen.includes(m)}
          />
        ))}
      </div>

      {/* 66-cell calendar */}
      <div className="calendar-section">
        <div className="calendar-label">66-Day Journey</div>
        <div className="calendar-grid" role="grid" aria-label="66-day check-in calendar">
          {cells.map(cell => (
            <div
              key={cell.index}
              className={`calendar-cell ${cell.isChecked ? 'checked' : ''} ${cell.isToday ? 'today' : ''} ${!cell.isPast && !cell.isToday ? 'future' : ''}`}
              style={cell.isChecked ? { background: habit.color } : {}}
              title={cell.dateStr}
              role="gridcell"
              aria-label={`Day ${cell.index + 1}: ${cell.isChecked ? 'checked in' : cell.isPast ? 'missed' : 'upcoming'}`}
            />
          ))}
        </div>
        <div className="calendar-legend">
          <span><span className="legend-dot checked-ex" style={{ background: habit.color }} /> Checked In</span>
          <span><span className="legend-dot missed-ex" /> Missed</span>
          <span><span className="legend-dot future-ex" /> Upcoming</span>
        </div>
      </div>
    </div>
  )
}

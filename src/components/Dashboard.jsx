import HabitCard from './HabitCard'
import SuggestionBox from './SuggestionBox'
import { getLocalDateStr } from '../utils/habitUtils'

export default function Dashboard({ habits, onCheckIn, onRelapse, onDelete, onAddHabit, canCheckInFn }) {
  const today = getLocalDateStr()
  const needsCheckIn = habits.filter(h => !h.isComplete && h.lastCheckInDate !== today)
  const allDoneToday = habits.length > 0 && needsCheckIn.length === 0 && habits.every(h => h.isComplete || h.lastCheckInDate === today)

  return (
    <div className="dashboard">
      {/* Header */}
      <header className="app-header">
        <div className="app-logo">⛰️</div>
        <div className="app-title-group">
          <h1 className="app-title">Bad Habit Mountain</h1>
          <p className="app-subtitle">66 days to freedom</p>
        </div>
      </header>

      {/* Today's Mission */}
      {habits.length > 0 && (
        <section className="mission-section">
          {allDoneToday ? (
            <div className="mission-complete">
              <span className="mission-complete-icon">🎉</span>
              <div>
                <p className="mission-complete-title">All done for today!</p>
                <p className="mission-complete-sub">Come back tomorrow. Keep climbing.</p>
              </div>
            </div>
          ) : (
            <div className="mission-todo">
              <span className="mission-label">TODAY'S MISSION</span>
              <div className="mission-habits">
                {needsCheckIn.map(h => (
                  <span key={h.id} className="mission-chip" style={{ borderColor: h.color, color: h.color }}>
                    {h.name}
                  </span>
                ))}
              </div>
            </div>
          )}
        </section>
      )}

      {/* Empty state */}
      {habits.length === 0 && (
        <div className="empty-state">
          <div className="empty-mountain">⛰️</div>
          <h2 className="empty-title">Your mountains await</h2>
          <p className="empty-body">Add a bad habit to start your 66-day journey to breaking it for good.</p>
          <button className="btn-primary btn-large" onClick={onAddHabit}>
            + Add Your First Habit
          </button>
        </div>
      )}

      {/* Habit grid */}
      {habits.length > 0 && (
        <div className="habit-grid">
          {habits.map(habit => (
            <HabitCard
              key={habit.id}
              habit={habit}
              onCheckIn={onCheckIn}
              onRelapse={onRelapse}
              onDelete={onDelete}
              canCheckIn={canCheckInFn(habit)}
            />
          ))}
        </div>
      )}

      {/* Add button (FAB) */}
      {habits.length > 0 && (
        <button
          className="fab"
          onClick={onAddHabit}
          aria-label="Add new habit"
          title="Add habit"
        >
          +
        </button>
      )}

      {/* Suggestion box */}
      <SuggestionBox />
    </div>
  )
}

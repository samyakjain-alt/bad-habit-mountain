import { useState, useCallback } from 'react'
import Dashboard from './components/Dashboard'
import AddHabitModal from './components/AddHabitModal'
import MilestoneCelebration from './components/MilestoneCelebration'
import { useHabits } from './hooks/useHabits'
import './styles/index.css'
import './styles/animations.css'

export default function App() {
  const { habits, addHabit, checkIn, relapse, deleteHabit, canCheckInToday } = useHabits()
  const [showAddModal, setShowAddModal] = useState(false)
  const [celebration, setCelebration] = useState(null) // { milestone, habitName, habitColor }

  const handleCheckIn = useCallback((habitId) => {
    const result = checkIn(habitId)
    if (result.success && result.newMilestones?.length > 0) {
      const habit = habits.find(h => h.id === habitId)
      const milestone = Math.max(...result.newMilestones)
      setCelebration({
        milestone,
        habitName: habit?.name || '',
        habitColor: habit?.color || '#F59E0B',
      })
    }
    return result
  }, [checkIn, habits])

  const handleRelapse = useCallback((habitId) => {
    return relapse(habitId)
  }, [relapse])

  const handleAdd = useCallback((name, reason, category) => {
    addHabit(name, reason, category)
    setShowAddModal(false)
  }, [addHabit])

  const dismissCelebration = useCallback(() => {
    setCelebration(null)
  }, [])

  return (
    <div className="app-root">
      <Dashboard
        habits={habits}
        onCheckIn={handleCheckIn}
        onRelapse={handleRelapse}
        onDelete={deleteHabit}
        onAddHabit={() => setShowAddModal(true)}
        canCheckInFn={canCheckInToday}
      />

      {showAddModal && (
        <AddHabitModal
          onAdd={handleAdd}
          onClose={() => setShowAddModal(false)}
        />
      )}

      <MilestoneCelebration
        milestone={celebration?.milestone}
        habitName={celebration?.habitName}
        habitColor={celebration?.habitColor}
        onDismiss={dismissCelebration}
      />
    </div>
  )
}

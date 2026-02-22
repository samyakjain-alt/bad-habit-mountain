import { useState, useEffect, useCallback } from 'react'
import {
  generateId,
  getLocalDateStr,
  getYesterdayStr,
  daysBetween,
  HABIT_COLORS,
  MILESTONES,
} from '../utils/habitUtils'

const STORAGE_KEY = 'bhm_habits'

function loadHabits() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function saveHabits(habits) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(habits))
}

export function useHabits() {
  const [habits, setHabits] = useState(loadHabits)

  // Persist on every change
  useEffect(() => {
    saveHabits(habits)
  }, [habits])

  const addHabit = useCallback((name, reason, category) => {
    const colorIndex = habits.length % HABIT_COLORS.length
    const newHabit = {
      id: generateId(),
      name: name.trim(),
      reason: reason.trim(),
      category,
      color: HABIT_COLORS[colorIndex],
      createdAt: new Date().toISOString(),
      lastCheckInDate: null,
      currentStreakStart: null,
      currentStreak: 0,
      longestStreak: 0,
      daysClean: 0,
      remainingDays: 66,
      relapseCount: 0,
      totalCleanDays: 0,
      milestonesSeen: [],
      isComplete: false,
      checkInHistory: [],
    }
    setHabits(prev => [...prev, newHabit])
    return newHabit
  }, [habits.length])

  const checkIn = useCallback((habitId) => {
    const today = getLocalDateStr()
    const yesterday = getYesterdayStr()
    let result = { success: false, reason: 'not_found' }

    setHabits(prev => prev.map(habit => {
      if (habit.id !== habitId) return habit

      if (habit.lastCheckInDate === today) {
        result = { success: false, reason: 'already_checked_in' }
        return habit
      }

      const streakContinues =
        habit.lastCheckInDate === yesterday || habit.lastCheckInDate === null

      const newStreakStart = streakContinues
        ? (habit.currentStreakStart || today)
        : today

      const newDaysClean = habit.daysClean + 1
      const newTotalCleanDays = habit.totalCleanDays + 1
      const newRemainingDays = Math.max(0, habit.remainingDays - 1)
      const newStreak = streakContinues ? habit.currentStreak + 1 : 1
      const newLongestStreak = Math.max(habit.longestStreak, newStreak)
      const isComplete = newRemainingDays === 0

      // Check for new milestones
      const newMilestones = MILESTONES.filter(
        m => newDaysClean >= m && !habit.milestonesSeen.includes(m)
      )

      result = { success: true, newMilestones, isComplete, streakContinues }

      return {
        ...habit,
        lastCheckInDate: today,
        currentStreakStart: newStreakStart,
        currentStreak: newStreak,
        longestStreak: newLongestStreak,
        daysClean: newDaysClean,
        totalCleanDays: newTotalCleanDays,
        remainingDays: newRemainingDays,
        isComplete,
        milestonesSeen: [...habit.milestonesSeen, ...newMilestones],
        checkInHistory: [...habit.checkInHistory, today],
      }
    }))

    return result
  }, [])

  const relapse = useCallback((habitId) => {
    let result = { success: false }

    setHabits(prev => prev.map(habit => {
      if (habit.id !== habitId) return habit

      const newRemainingDays = Math.min(66, habit.remainingDays + 3)
      result = { success: true, newRemainingDays }

      return {
        ...habit,
        relapseCount: habit.relapseCount + 1,
        remainingDays: newRemainingDays,
        daysClean: 0,
        currentStreak: 0,
        currentStreakStart: null,
        lastCheckInDate: null,
        isComplete: false,
        // Preserve: totalCleanDays, longestStreak, milestonesSeen, checkInHistory
      }
    }))

    return result
  }, [])

  const deleteHabit = useCallback((habitId) => {
    setHabits(prev => prev.filter(h => h.id !== habitId))
  }, [])

  const canCheckInToday = useCallback((habit) => {
    return habit.lastCheckInDate !== getLocalDateStr()
  }, [])

  const getMissedDays = useCallback((habit) => {
    if (!habit.lastCheckInDate) return 0
    const today = getLocalDateStr()
    if (habit.lastCheckInDate === today) return 0
    const days = daysBetween(habit.lastCheckInDate, today)
    return Math.max(0, days - 1) // -1 because today counts as "due"
  }, [])

  return {
    habits,
    addHabit,
    checkIn,
    relapse,
    deleteHabit,
    canCheckInToday,
    getMissedDays,
  }
}

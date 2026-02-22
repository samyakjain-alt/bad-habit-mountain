import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { MILESTONE_MESSAGES } from '../utils/habitUtils'

const CONFETTI_COLORS = ['#FF6B35', '#A855F7', '#06B6D4', '#F59E0B', '#EC4899', '#10B981', '#EF4444', '#3B82F6', '#ffffff']

function ConfettiPiece({ index }) {
  const left = `${Math.random() * 100}%`
  const duration = `${1.5 + Math.random() * 2}s`
  const delay = `${Math.random() * 0.8}s`
  const color = CONFETTI_COLORS[index % CONFETTI_COLORS.length]
  const size = `${6 + Math.random() * 8}px`
  const rotation = `${Math.random() * 360}deg`

  return (
    <div
      className="confetti-piece"
      aria-hidden="true"
      style={{
        '--left': left,
        '--duration': duration,
        '--delay': delay,
        '--color': color,
        '--size': size,
        '--rotation': rotation,
      }}
    />
  )
}

export default function MilestoneCelebration({ milestone, habitName, habitColor, onDismiss }) {
  const timerRef = useRef(null)

  useEffect(() => {
    if (!milestone) return
    timerRef.current = setTimeout(onDismiss, 4500)
    return () => clearTimeout(timerRef.current)
  }, [milestone, onDismiss])

  if (!milestone) return null

  const msg = MILESTONE_MESSAGES[milestone] || { title: 'Milestone!', sub: 'Keep going!', emoji: '🎉' }
  const isDestroyed = milestone === 66

  const content = (
    <div
      className={`celebration-overlay ${isDestroyed ? 'celebration-destroyed' : ''}`}
      onClick={onDismiss}
      role="dialog"
      aria-modal="true"
      aria-live="polite"
      aria-label={`Milestone reached: ${msg.title}`}
    >
      {/* Confetti */}
      {Array.from({ length: 55 }, (_, i) => (
        <ConfettiPiece key={i} index={i} />
      ))}

      <div className="celebration-box" onClick={e => e.stopPropagation()}>
        <div className="celebration-emoji">{msg.emoji}</div>
        <h1 className="celebration-title" style={{ color: habitColor || '#F59E0B' }}>
          {msg.title}
        </h1>
        <p className="celebration-sub">{msg.sub}</p>
        {habitName && (
          <p className="celebration-habit">"{habitName}"</p>
        )}
        <p className="celebration-dismiss">Tap anywhere to continue</p>
      </div>
    </div>
  )

  return createPortal(content, document.body)
}

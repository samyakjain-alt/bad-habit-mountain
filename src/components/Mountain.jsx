import { useState, useEffect, useId } from 'react'
import { getMountainColor, getMountainProgress } from '../utils/habitUtils'

// Jagged mountain SVG path — the shape is fixed, only scaleY changes
const MOUNTAIN_PATH = `
  M 0 300
  L 60 300
  L 80 260
  L 110 280
  L 140 200
  L 160 230
  L 200 40
  L 240 230
  L 260 190
  L 290 240
  L 320 180
  L 350 270
  L 370 250
  L 400 300
  Z
`

const PEAK_DETAIL_PATH = `
  M 185 85
  L 200 40
  L 215 85
  Z
`

export default function Mountain({ remainingDays, color, size = 'normal', isShaking = false, isComplete = false }) {
  const uid = useId().replace(/:/g, '')
  const progress = getMountainProgress(remainingDays)
  const heightRatio = remainingDays / 66
  const mountainColor = getMountainColor(progress)
  const gradId = `grad-${uid}`
  const snowId = `snow-${uid}`

  // Show snow cap only when mountain is large (early progress)
  const showSnow = progress < 50

  return (
    <div
      className={`mountain-wrapper ${isShaking ? 'shake' : ''} ${size === 'large' ? 'mountain-large' : ''}`}
      aria-label={`Mountain at ${Math.round(progress)}% eroded, ${remainingDays} days remaining`}
    >
      <svg
        viewBox="0 0 400 300"
        preserveAspectRatio="xMidYMax meet"
        className="mountain-svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={mountainColor} stopOpacity="0.95" />
            <stop offset="100%" stopColor={mountainColor} stopOpacity="0.6" />
          </linearGradient>
          {showSnow && (
            <linearGradient id={snowId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </linearGradient>
          )}
        </defs>

        {/* Mountain body — scales from baseline upward */}
        <g
          className="mountain-body"
          style={{
            transformOrigin: '200px 300px',
            transform: isComplete ? 'scaleY(0)' : `scaleY(${heightRatio})`,
          }}
        >
          <path d={MOUNTAIN_PATH} fill={`url(#${gradId})`} />
          {/* Highlight edge detail */}
          <path
            d={MOUNTAIN_PATH}
            fill="none"
            stroke={mountainColor}
            strokeWidth="1.5"
            strokeOpacity="0.4"
          />
          {/* Snow cap */}
          {showSnow && (
            <path d={PEAK_DETAIL_PATH} fill={`url(#${snowId})`} />
          )}
          {/* Inner shadow for depth */}
          <path
            d={`M 160 230 L 200 40 L 240 230 Z`}
            fill="rgba(0,0,0,0.15)"
          />
        </g>

        {/* Always-visible baseline */}
        <line x1="0" y1="299" x2="400" y2="299" stroke={mountainColor} strokeWidth="2" strokeOpacity="0.3" />

        {/* Completion glow */}
        {isComplete && (
          <text
            x="200"
            y="160"
            textAnchor="middle"
            fontSize="48"
            className="complete-emoji"
          >
            🎉
          </text>
        )}
      </svg>

      {/* Progress label */}
      <div className="mountain-label">
        {isComplete ? (
          <span className="mountain-complete-text">DESTROYED!</span>
        ) : (
          <span className="mountain-days-left" style={{ color: mountainColor }}>
            {remainingDays} days left
          </span>
        )}
      </div>
    </div>
  )
}

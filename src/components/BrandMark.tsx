import React from 'react'

interface BrandMarkProps {
  className?: string
}

/**
 * Vectorized transparent emblem faithful to Dr Cure Physiotherapy Centre's
 * signature teal wave & dynamic human-motion mark.
 */
export const BrandMark: React.FC<BrandMarkProps> = ({ className = 'w-11 h-11' }) => (
  <svg
    viewBox="0 0 120 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="drcure-wing" x1="16" y1="22" x2="104" y2="96" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#1E7B8E" />
        <stop offset="55%" stopColor="#2EA5B9" />
        <stop offset="100%" stopColor="#65D6E4" />
      </linearGradient>
      <linearGradient id="drcure-depth" x1="20" y1="25" x2="78" y2="92" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#0B4F5C" />
        <stop offset="100%" stopColor="#1A7D90" stopOpacity="0.85" />
      </linearGradient>
    </defs>
    {/* Outer sculpted wing/droplet shield */}
    <path
      d="M20 26C17.5 20.5 22.8 15.5 28.6 17.6C56.5 27.6 88 37.5 101.5 60.2C113.4 80.2 98.4 103.5 72.5 101.2C56.8 99.8 43.2 98.8 39.2 94.5C33.8 88.6 25.4 38 20 26Z"
      fill="url(#drcure-wing)"
    />
    {/* Subtle inner sphere shadow */}
    <circle cx="58" cy="59" r="24" fill="url(#drcure-depth)" opacity="0.28" />
    {/* Dynamic ascending human arc */}
    <path
      d="M66 13.5C47 26.5 34.5 47 36.8 68.5C39.2 91 59.5 105.5 94 105.5C68 100.2 50.8 84.5 49.8 66C48.8 47.8 60.5 33.8 78.2 38.5C63.8 38.2 53.5 46.8 52.8 57.5C52 69.2 59.8 83.2 84.5 96.8C58.2 90.8 42.5 74.8 42.2 55.2C42 38.8 51.4 24.4 66 13.5Z"
      fill="#083B45"
      opacity="0.35"
    />
    {/* White stylized figure in motion */}
    <path
      d="M68 12C49.5 25.5 37.5 45.5 40.5 66.5C43.5 87.5 62.5 102.5 97 104.5C71.5 97.8 54.5 81.5 54 63.8C53.5 48.2 65.2 39.8 79.5 37.2C64.2 34.2 51.5 41.2 48.5 51.2C47.2 36.2 55.5 22.8 68 12Z"
      fill="#FFFFFF"
    />
    {/* Head dot */}
    <circle cx="59.5" cy="34.5" r="6.8" fill="#FFFFFF" />
  </svg>
)

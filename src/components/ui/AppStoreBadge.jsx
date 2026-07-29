import { APP_STORE_URL } from '../../data/site'
import './AppStoreBadge.css'

/* ==================================================================
   APP STORE BADGE — SWAP SLOT
   ==================================================================

   👉 TO INSERT THE REAL BADGE:
      1. Download the official "Download on the App Store" lockup from
         Apple's Marketing Resources portal (developer.apple.com — App
         Store marketing guidelines).
      2. Drop the SVG at  src/assets/app-store-badge.svg
      3. Replace the <Placeholder /> element below with:
            <img src={badge} alt="Download on the App Store" />
         and add:  import badge from '../../assets/app-store-badge.svg'

   The wrapper already matches Apple's minimum badge height and clear-space
   requirements, so the swap needs no CSS changes.

   The mark below is a deliberate stand-in, NOT a redrawn Apple badge —
   shipping a lookalike would misrepresent it as the official asset and
   breaches Apple's guidelines.
   ================================================================== */

function Placeholder({ compact }) {
  return (
    <span className={`asb__ph ${compact ? 'asb__ph--compact' : ''}`}>
      <svg viewBox="0 0 24 24" width={compact ? 20 : 25} height={compact ? 20 : 25} fill="currentColor" aria-hidden="true">
        <path d="M16.36 12.72c.02 2.5 2.19 3.33 2.21 3.34-.02.06-.35 1.2-1.14 2.37-.69 1.02-1.4 2.04-2.53 2.06-1.11.02-1.46-.66-2.73-.66-1.27 0-1.66.64-2.71.68-1.09.04-1.92-1.1-2.61-2.12-1.42-2.06-2.5-5.82-1.05-8.36.72-1.26 2.01-2.06 3.41-2.08 1.07-.02 2.08.72 2.73.72.65 0 1.88-.89 3.17-.76.54.02 2.06.22 3.03 1.64-.08.05-1.81 1.06-1.79 3.17M14.3 5.36c.58-.7.97-1.67.86-2.64-.83.03-1.84.55-2.44 1.25-.53.62-1 1.61-.87 2.56.93.07 1.87-.47 2.45-1.17" />
      </svg>
      <span className="asb__text">
        <small>Download on the</small>
        <strong>App Store</strong>
      </span>
    </span>
  )
}

export default function AppStoreBadge({ compact = false, className = '' }) {
  return (
    <a
      className={`asb ${compact ? 'asb--compact' : ''} ${className}`.trim()}
      href={APP_STORE_URL}
      target="_blank"
      rel="noreferrer"
      aria-label="Download HeyPao on the App Store"
    >
      <Placeholder compact={compact} />
    </a>
  )
}

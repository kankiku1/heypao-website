import { APP_STORE_URL } from '../data/site'
import './AnnouncementBar.css'

export default function AnnouncementBar() {
  return (
    <div className="abar">
      <div className="abar__inner">
        <span className="abar__glyph" aria-hidden="true">
          <svg viewBox="0 0 34 20" width="17" height="10">
            <path
              d="M1 17 L8 9 L12 13 L20 3 L26 11 L33 5"
              fill="none"
              stroke="#EB6035"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>

        <p className="abar__text">
          Course data for every race
          <span className="abar__dot" aria-hidden="true">•</span>
          <span className="abar__hl">Pacing that reads the terrain</span>
        </p>

        <a className="abar__cta" href={APP_STORE_URL} target="_blank" rel="noreferrer">
          Get the app
        </a>
      </div>
    </div>
  )
}

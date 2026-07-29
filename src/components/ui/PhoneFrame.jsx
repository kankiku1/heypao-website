import './PhoneFrame.css'

function StatusBar({ time = '5:24', tone = 'light' }) {
  return (
    <div className={`phone__status phone__status--${tone}`}>
      <span className="phone__time">{time}</span>
      <span className="phone__status-icons">
        <svg viewBox="0 0 18 12" width="17" height="11" fill="currentColor" aria-hidden="true">
          <rect x="0" y="8" width="3" height="4" rx="1" />
          <rect x="4.5" y="6" width="3" height="6" rx="1" />
          <rect x="9" y="3" width="3" height="9" rx="1" />
          <rect x="13.5" y="0" width="3" height="12" rx="1" />
        </svg>
        <svg viewBox="0 0 16 12" width="15" height="11" fill="currentColor" aria-hidden="true">
          <path d="M8 11.2 6.1 9.1a2.9 2.9 0 0 1 3.8 0zM3.4 6.4 2 4.9a8.6 8.6 0 0 1 12 0l-1.4 1.5a6.6 6.6 0 0 0-9.2 0zm2.2 2.3-1.4-1.5a5.5 5.5 0 0 1 7.6 0l-1.4 1.5a3.5 3.5 0 0 0-4.8 0z" />
        </svg>
        <span className="phone__battery">
          <i />
        </span>
      </span>
    </div>
  )
}

/**
 * Device shell used for every product mockup on the page.
 * `tilt` reproduces the hero's angled composition.
 */
export default function PhoneFrame({
  children,
  tone = 'light',
  time = '5:24',
  showStatus = true,
  showIndicator = true,
  width = 320,
  tilt = 0,
  className = '',
  style,
}) {
  return (
    <div
      className={`phone ${className}`.trim()}
      style={{
        width,
        transform: tilt ? `rotate(${tilt}deg)` : undefined,
        ...style,
      }}
    >
      <div className="phone__frame">
        <div className={`phone__screen phone__screen--${tone}`}>
          {showStatus && <StatusBar time={time} tone={tone} />}
          <div className="phone__island" />
          <div className="phone__content">{children}</div>
          {showIndicator && <div className={`phone__home phone__home--${tone}`} />}
        </div>
      </div>
    </div>
  )
}

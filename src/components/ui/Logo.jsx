export default function Logo({ tone = 'dark', size = 22 }) {
  const color = tone === 'dark' ? 'var(--bone-text)' : 'var(--ink-text)'

  return (
    <span
      aria-label="HeyPao"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: size * 0.36,
        color,
        userSelect: 'none',
      }}
    >
      {/* App icon mark — stylised P with pace lines */}
      <svg
        viewBox="0 0 40 40"
        width={size * 1.36}
        height={size * 1.36}
        aria-hidden="true"
        style={{ overflow: 'visible' }}
      >
        <rect width="40" height="40" rx="9" fill="var(--ember)" />
        {/* Three pace lines */}
        <line x1="8" y1="11" x2="17" y2="11" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" />
        <line x1="8" y1="16" x2="15" y2="16" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" />
        <line x1="8" y1="21" x2="13" y2="21" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" />
        {/* Stylised P */}
        <path
          d="M20 10 L20 32 M20 10 C20 10, 33 10, 33 18.5 C33 27, 20 27, 20 27"
          fill="none"
          stroke="#fff"
          strokeWidth="3.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      <span
        style={{
          fontFamily: 'var(--font-display)',
          fontStretch: '88%',
          fontSize: size,
          fontWeight: 800,
          letterSpacing: '-0.02em',
          lineHeight: 1,
        }}
      >
        HeyPao
      </span>
    </span>
  )
}

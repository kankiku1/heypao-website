import './Screens.css'

/* ------------------------------------------------------------------
   In-app screens, built in CSS/SVG.

   No fabricated figures anywhere: no distances, cutoffs, elevations,
   prices, dates or counts. Segment difficulty is shown as a relative
   bar glyph, which asserts nothing numeric. Race and place names are
   full official names.
   ------------------------------------------------------------------ */

const PROFILE = [
  [0, 76], [5, 64], [10, 72], [16, 42], [22, 54], [28, 26], [34, 40], [40, 18],
  [46, 36], [52, 48], [58, 28], [64, 46], [70, 24], [76, 42], [82, 32], [88, 54],
  [94, 44], [100, 68],
]

function profilePath(w, h) {
  return PROFILE.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${(x / 100) * w} ${(y / 100) * h}`).join(' ')
}

function Bars({ level }) {
  return (
    <span className="bars" aria-hidden="true">
      {[0, 1, 2, 3].map((i) => (
        <i key={i} className={i < level ? 'is-on' : ''} />
      ))}
    </span>
  )
}

/* 1 — Course / checkpoints ---------------------------------------- */

const CHECKPOINTS = [
  { name: 'Les Houches', level: 2 },
  { name: 'Saint-Gervais-les-Bains', level: 1 },
  { name: 'Les Contamines-Montjoie', level: 3 },
  { name: 'Courmayeur', level: 4 },
  { name: 'Champex-Lac', level: 3 },
  { name: 'Trient', level: 4 },
]

export function CourseScreen() {
  const d = profilePath(258, 84)
  return (
    <div className="scr scr--course">
      <div className="scr__bar">
        <span className="scr__back" aria-hidden="true">‹</span>
        <span className="scr__bar-title">Course</span>
      </div>

      <h5 className="scr__race">Ultra-Trail du Mont-Blanc</h5>
      <span className="scr__loc">Chamonix-Mont-Blanc, France</span>

      <svg className="scr__profile" viewBox="0 0 258 84" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="scrElev" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#EB6035" stopOpacity=".34" />
            <stop offset="100%" stopColor="#EB6035" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={`${d} L 258 84 L 0 84 Z`} fill="url(#scrElev)" />
        <path d={d} fill="none" stroke="#EB6035" strokeWidth="1.7" strokeLinejoin="round" />
      </svg>

      <div className="scr__seclabel">Checkpoints</div>

      <div className="scr__cps">
        {CHECKPOINTS.map((c) => (
          <div className="cprow" key={c.name}>
            <span className="cprow__dot" />
            <span className="cprow__name">{c.name}</span>
            <Bars level={c.level} />
          </div>
        ))}
      </div>
    </div>
  )
}

/* 2 — Registration alert ------------------------------------------ */

function BrandGlyph({ w = 15 }) {
  return (
    <svg viewBox="0 0 34 20" width={w} height={w * 0.59} aria-hidden="true">
      <path
        d="M1 17 L8 9 L12 13 L20 3 L26 11 L33 5"
        fill="none"
        stroke="#EB6035"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function AlertScreen() {
  return (
    <div className="scr scr--alert">
      <div className="scr__lock">
        <BrandGlyph w={26} />
      </div>

      <div className="notif">
        <div className="notif__head">
          <span className="notif__app">
            <BrandGlyph />
            HeyPao
          </span>
          <span className="notif__time">now</span>
        </div>
        <p className="notif__title">Entries open tomorrow</p>
        <p className="notif__body">
          Hardrock Hundred Mile Endurance Run — your qualifiers are on file.
        </p>
      </div>

      <div className="notif notif--dim">
        <div className="notif__head">
          <span className="notif__app">
            <BrandGlyph />
            HeyPao
          </span>
          <span className="notif__time">earlier</span>
        </div>
        <p className="notif__title">Mandatory kit updated</p>
        <p className="notif__body">Ultra-Trail du Mont-Blanc changed its required list.</p>
      </div>

      <div className="notif notif--dim">
        <div className="notif__head">
          <span className="notif__app">
            <BrandGlyph />
            HeyPao
          </span>
          <span className="notif__time">earlier</span>
        </div>
        <p className="notif__title">Lottery results posted</p>
        <p className="notif__body">Western States Endurance Run has published the draw.</p>
      </div>
    </div>
  )
}

/* 3 — Pacing ------------------------------------------------------- */

const SEGMENTS = [
  { name: 'Les Houches', effort: 'Hold back', level: 1 },
  { name: 'Saint-Gervais-les-Bains', effort: 'Steady', level: 2 },
  { name: 'Les Contamines-Montjoie', effort: 'Climb', level: 3 },
  { name: 'Courmayeur', effort: 'Reset', level: 4 },
  { name: 'Champex-Lac', effort: 'Grind', level: 3 },
]

export function PacingScreen() {
  return (
    <div className="scr scr--pacing">
      <div className="scr__bar">
        <span className="scr__bar-title">Pace plan</span>
        <span className="scr__chipdark">Terrain-adjusted</span>
      </div>

      <div className="scr__planhero">
        <span className="scr__planlabel">Strategy</span>
        <span className="scr__planvalue">Built from the course profile</span>
      </div>

      <div className="scr__seclabel">Segments</div>

      <div className="scr__segs">
        {SEGMENTS.map((s) => (
          <div className="seg" key={s.name}>
            <div className="seg__text">
              <span className="seg__name">{s.name}</span>
              <span className="seg__effort">{s.effort}</span>
            </div>
            <Bars level={s.level} />
          </div>
        ))}
      </div>
    </div>
  )
}

/* 4 — Travel (in development) -------------------------------------- */

export function TravelScreen() {
  return (
    <div className="scr scr--travel">
      <div className="scr__bar">
        <span className="scr__bar-title">Travel</span>
        <span className="scr__chipsoon">In development</span>
      </div>

      <div className="scr__travelhero">
        <span className="scr__planlabel">Race week</span>
        <span className="scr__planvalue">Ultra-Trail du Mont-Blanc</span>
      </div>

      <div className="scr__travelcards">
        <div className="tcard">
          <span className="tcard__icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor">
              <path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z" />
            </svg>
          </span>
          <div className="tcard__text">
            <span className="tcard__title">Flights</span>
            <span className="tcard__sub">Arrive before bib pickup</span>
          </div>
        </div>

        <div className="tcard">
          <span className="tcard__icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor">
              <path d="M3 7h2v6h6V9h6a3 3 0 0 1 3 3v5h-2v-2H5v2H3zm4 1a2 2 0 1 1 0 4 2 2 0 0 1 0-4" />
            </svg>
          </span>
          <div className="tcard__text">
            <span className="tcard__title">Stay</span>
            <span className="tcard__sub">Walkable to the start</span>
          </div>
        </div>

        <div className="tcard">
          <span className="tcard__icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor">
              <path d="M9 2h6v2h3a1 1 0 0 1 1 1v15a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h3zm-1 8 2.5 2.5L16 7l1.4 1.4-6.9 6.9L6.6 11.4z" />
            </svg>
          </span>
          <div className="tcard__text">
            <span className="tcard__title">Mandatory kit</span>
            <span className="tcard__sub">Checked against your pack</span>
          </div>
        </div>
      </div>
    </div>
  )
}

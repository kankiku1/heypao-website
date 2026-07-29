/* ==================================================================
   SITE CONSTANTS
   ==================================================================
   No download counts, ratings, testimonials, press mentions or race
   statistics appear anywhere on this site. Nothing here is estimated.
   Race names, where used, are full official names.
   ================================================================== */

export const APP_STORE_URL = 'https://apps.apple.com/us/app/heypao/id6777488755'

export const FOUNDERS = [
  { name: 'Justin Choi', role: 'Founder & CEO' },
  { name: 'Kan Kikuchi', role: 'Cofounder' },
]

/**
 * Feature blocks.
 *
 * ⚠ `status: 'soon'` marks capability that is NOT BUILT YET. It renders an
 * explicit "In development" tag. Do not remove the tag until the feature
 * actually ships — this page links to a live App Store listing, and a
 * shipped-looking claim for unbuilt functionality misleads people into
 * downloading for something that isn't there.
 */
export const FEATURES = [
  {
    id: 'database',
    status: 'live',
    title: ['Every checkpoint,', 'before you get there'],
    accent: 0,
    body: 'Course profiles, checkpoint splits, cutoffs, aid stations and mandatory kit — structured, searchable, and the same shape for every race.',
    screen: 'Course',
  },
  {
    id: 'alerts',
    status: 'live',
    title: ['Registration opens.', 'You hear about it'],
    accent: 1,
    body: 'Track the races you want and get told before the entry window opens, not after somebody posts that it closed.',
    screen: 'Alert',
  },
  {
    id: 'pacing',
    status: 'live',
    title: ['A pace plan that', 'reads the terrain'],
    accent: 2,
    body: 'From a first 5K to a hundred-mile finish, splits are built from the real elevation and surface underfoot rather than an even-pace calculator.',
    screen: 'Pacing',
  },
  {
    id: 'travel',
    status: 'soon',
    title: ['Flights and beds,', 'sorted around the start'],
    accent: 3,
    body: 'AI-assisted flight and hotel booking that works backwards from the start line and the night you actually need to sleep near it.',
    screen: 'Travel',
  },
]

export const TRUST = [
  'Course data checked against official race documentation.',
  'Works offline once a race is saved to your phone.',
  'Free to browse every race in the database.',
  'Built and used by two runners who race these events.',
]

export const FAQ = [
  {
    q: 'Is HeyPao only for ultras?',
    a: 'No. It runs from a first 5K up to hundred-mile races. The pacing model cares about elevation and terrain, and that matters on a hilly 10K as much as it does on a mountain hundred.',
  },
  {
    q: 'What makes this different from a race calendar?',
    a: 'A calendar tells you a race exists and links you to a PDF. We break the course itself into structured data — checkpoints, cutoffs, elevation, aid, kit — so you can plan against it instead of reading it.',
  },
  {
    q: 'Where does the course data come from?',
    a: 'Official race documentation and course materials, checked before it goes in. Where a race has not published something, we leave it out rather than guess at it.',
  },
  {
    q: 'How does the pacing strategy work?',
    a: 'It builds splits from the real elevation profile and terrain of the course you picked, then adjusts them to your recent running. Not a finish time divided by distance.',
  },
  {
    q: 'Can I use it during the race?',
    a: 'Yes. Save a race and the course, splits and checkpoint detail stay on your phone, which matters when you are somewhere with no signal.',
  },
  {
    q: 'Okay, so what does it cost me?',
    a: 'Browsing races and course data is free. The planning and race-lifecycle features sit in a paid tier — details in the app.',
  },
  {
    q: 'Is there an Android version?',
    a: 'Not yet. HeyPao is on iOS today.',
  },
  {
    q: 'How do I get started?',
    a: 'Download it, search for a race you are thinking about, and open the course. That part costs nothing.',
  },
]

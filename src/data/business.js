// Single source of truth for business details. Update here, not in components.
import decemberFlyer from '../assets/images/december-show.webp'
import februaryFlyer from '../assets/images/february-show.webp'
import februaryFlyerThumb from '../assets/images/february-show-thumb.webp'
export const business = {
  name: 'The Brooklyn Card Show',
  shortName: 'Brooklyn Card Show',
  siteUrl: 'https://brooklyn-card-show.netlify.app',
  description: 'A card show in Bay Ridge, Brooklyn where collectors and vendors buy, sell, and trade sports cards, trading card games, and memorabilia.',
  phone: '+17187090007',
  phoneDisplay: '718-709-0007',
  venue: "St. Patrick's Academy",
  address: {
    street: '401 97th Street',
    city: 'Brooklyn',
    region: 'NY',
    postalCode: '11209',
    country: 'US',
  },
  neighborhood: 'Bay Ridge',
  hours: [
    { label: 'Show days (Saturday)', value: '10 AM - 4 PM' },
  ],
  admission: [
    { label: 'General admission', value: '$5' },
    { label: 'Kids under 12', value: 'Free' },
    { label: 'First responders', value: 'Free' },
  ],
  categories: ['Sports cards', 'Trading card games', 'Memorabilia'],
  organizer: 'Chris Pohore',
  partner: 'Big Slab Daddy',
  social: {
    instagram: { url: 'https://www.instagram.com/thebrooklyncardshow/', handle: '@thebrooklyncardshow' },
    tiktok: { url: 'https://www.tiktok.com/@bigslabdaddy', handle: '@bigslabdaddy' },
  },
  vendorRegistration: 'https://docs.google.com/forms/d/e/1FAIpQLSc3e8WPuVGA7bTMUaiOdnnrhD5gxaeswppKGKcFxye3c2Ottw/viewform',
  // Add the Google review link once the Google Business Profile is confirmed.
  googleReviewUrl: null,
}

// Show dates. Add the next date here when it is announced; past dates show as "Last show".
// flyer: enlarged view. thumb: card image. width/height: the flyer's pixel size.
export const events = [
  { date: '2026-12-05', start: '10:00', end: '16:00', label: 'Holiday Show', flyer: decemberFlyer, thumb: decemberFlyer, width: 447, height: 447, highlights: [] },
  { date: '2027-02-27', start: '10:00', end: '16:00', label: 'February Show', flyer: februaryFlyer, thumb: februaryFlyerThumb, width: 647, height: 602, highlights: ['100 vendor tables', 'Zion showcases available to rent'] },
]

export const fullAddress = `${business.address.street}, ${business.address.city}, ${business.address.region} ${business.address.postalCode}`
const mapQuery = encodeURIComponent(`${business.venue}, ${fullAddress}`)

export const maps = {
  embed: `https://www.google.com/maps?q=${mapQuery}&output=embed`,
  google: `https://www.google.com/maps/dir/?api=1&destination=${mapQuery}`,
  apple: `https://maps.apple.com/?daddr=${mapQuery}`,
}

export const telHref = `tel:${business.phone}`

// A show counts as upcoming through the end of its day in New York.
export function getShowStatus(now = new Date()) {
  const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York' }).format(now)
  const sorted = [...events].sort((a, b) => a.date.localeCompare(b.date))
  const upcoming = sorted.find((event) => event.date >= today)
  const last = [...sorted].reverse().find((event) => event.date < today)
  return { upcoming, last }
}

export function formatEventDate(event) {
  const date = new Date(`${event.date}T12:00:00Z`)
  const options = { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' }
  return {
    long: date.toLocaleDateString('en-US', { weekday: 'long', ...options }),
    short: date.toLocaleDateString('en-US', options),
  }
}

export function formatTime(time) {
  const [h, m] = time.split(':').map(Number)
  const suffix = h >= 12 ? 'PM' : 'AM'
  const hour = h % 12 || 12
  return m ? `${hour}:${String(m).padStart(2, '0')} ${suffix}` : `${hour} ${suffix}`
}

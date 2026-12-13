import { business } from './business.js'

// Per-page title and description. Used by the prerender script and the client.
export const pages = {
  '/': {
    title: `${business.name} | Card Show in Bay Ridge, Brooklyn`,
    description: business.description,
  },
  '/events': {
    title: `Show Info and Admission | ${business.name}`,
    description: 'Show dates, admission, what to expect, and vendor table registration for The Brooklyn Card Show in Bay Ridge.',
  },
  '/gallery': {
    title: `Gallery | ${business.name}`,
    description: 'Photos and video from The Brooklyn Card Show floor in Bay Ridge, Brooklyn.',
  },
  '/contact': {
    title: `Contact | ${business.name}`,
    description: `Text or call ${business.phoneDisplay} about admission or vendor tables, and get directions to St. Patrick's Academy in Bay Ridge.`,
  },
  '/privacy': {
    title: `Privacy Policy | ${business.name}`,
    description: 'How The Brooklyn Card Show website handles your information.',
  },
  '/terms': {
    title: `Terms of Service | ${business.name}`,
    description: 'Terms for using The Brooklyn Card Show website.',
  },
}

export const notFound = {
  title: `Page Not Found | ${business.name}`,
  description: 'This page could not be found.',
}

export function getPageMeta(pathname) {
  const path = pathname.length > 1 ? pathname.replace(/\/$/, '') : pathname
  return pages[path] ? { ...pages[path], path } : { ...notFound, path: null }
}

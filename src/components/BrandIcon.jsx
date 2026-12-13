import React from 'react'
import { siApple, siGooglemaps, siInstagram, siTiktok } from 'simple-icons'

const icons = { instagram: siInstagram, tiktok: siTiktok, googlemaps: siGooglemaps, apple: siApple }

// Brand logos come from Simple Icons; interface icons come from Lucide.
export default function BrandIcon({ name, size = 20, className }) {
  const icon = icons[name]
  return <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d={icon.path} /></svg>
}

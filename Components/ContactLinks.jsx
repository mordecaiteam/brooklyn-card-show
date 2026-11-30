import React from 'react'
import { Instagram, Music2, Phone } from 'lucide-react'
import { instagram, phone, tiktok } from './siteLinks'

export default function ContactLinks() {
  return <ul className="contact-links">
    <li><a href={instagram}><Instagram size={19} aria-hidden="true" /> <span>Instagram <strong>@thebrooklyncardshow</strong></span></a></li>
    <li><a href={`tel:${phone}`}><Phone size={19} aria-hidden="true" /> <span>Phone <strong>718-709-0007</strong></span></a></li>
    <li><a href={tiktok}><Music2 size={19} aria-hidden="true" /> <span>TikTok <strong>@bigslabdaddy</strong></span></a></li>
  </ul>
}

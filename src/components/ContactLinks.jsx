import React from 'react'
import { Phone } from 'lucide-react'
import BrandIcon from './BrandIcon'
import { business, telHref } from '../data/business'

export default function ContactLinks({ className = '' }) {
  const { instagram, tiktok } = business.social
  return <ul className={`contact-links ${className}`}>
    <li><a href={telHref}><Phone size={20} aria-hidden="true" /><span>Call or text <strong>{business.phoneDisplay}</strong></span></a></li>
    <li><a href={instagram.url} target="_blank" rel="noopener noreferrer"><BrandIcon name="instagram" /><span>Instagram <strong>{instagram.handle}</strong></span></a></li>
    <li><a href={tiktok.url} target="_blank" rel="noopener noreferrer"><BrandIcon name="tiktok" /><span>TikTok <strong>{tiktok.handle}</strong></span></a></li>
  </ul>
}

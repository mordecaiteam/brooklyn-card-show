import React from 'react'
import { Phone } from 'lucide-react'
import { business, telHref } from '../data/business'

export default function MobileCallButton() {
  return <a className="mobile-call" href={telHref} aria-label={`Call ${business.phoneDisplay}`}><Phone size={22} aria-hidden="true" /><span>Call</span></a>
}

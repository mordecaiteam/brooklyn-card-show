import React from 'react'
import { Link } from 'react-router'
import logo from '../assets/logos/brooklyn-card-show-logo.webp'
import { business } from '../data/business'

export default function Brand({ onNavigate }) {
  return <Link className="wordmark" to="/" onClick={onNavigate} aria-label={`${business.name} home`}>
    <img src={logo} width="48" height="48" alt="" />
    <span>The Brooklyn<br />Card Show</span>
  </Link>
}

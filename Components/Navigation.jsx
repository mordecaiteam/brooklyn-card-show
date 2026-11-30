import React from 'react'
import logo from '../assets/logos/brooklyn-card-show-logo.webp'

const links = [['Home', '#home'], ['About Us', '#about'], ['Events', '#show'], ['Contact Us', '#contact']]

export function Brand() {
  return <a className="wordmark flex items-center gap-3" href="#home"><img src={logo} width="52" height="52" alt="" /><span>The Brooklyn<br />Card Show</span></a>
}

export function Navigation({ id, label, className, onNavigate }) {
  return <nav id={id} aria-label={label} className={className}>
    {links.map(([name, href]) => <a href={href} key={href} onClick={onNavigate}>{name}</a>)}
    <a className="button primary" href="#show" onClick={onNavigate}>Get Tickets</a>
  </nav>
}

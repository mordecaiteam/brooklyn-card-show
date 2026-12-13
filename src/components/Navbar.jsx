import React, { useEffect, useRef, useState } from 'react'
import { NavLink, useLocation } from 'react-router'
import { CalendarDays, Menu, X } from 'lucide-react'
import Brand from './Brand'
import { navLinks } from './navLinks'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const toggle = useRef(null)
  const { pathname } = useLocation()

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    if (!open) return
    function onKey(event) {
      if (event.key === 'Escape') {
        setOpen(false)
        toggle.current?.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  const close = () => setOpen(false)

  return <header className="site-header">
    <div className="wrap header-inner">
      <Brand onNavigate={close} />
      <button ref={toggle} type="button" className="menu-toggle" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="main-navigation" onClick={() => setOpen(!open)}>
        {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
      </button>
      <nav id="main-navigation" aria-label="Main navigation" className="main-nav" data-open={open}>
        {navLinks.filter((link) => link.to !== '/events').map((link) => <NavLink key={link.to} to={link.to} end onClick={close}>{link.label}</NavLink>)}
        <NavLink className="button primary nav-cta" to="/events" onClick={close}><CalendarDays size={18} aria-hidden="true" />Events</NavLink>
      </nav>
    </div>
    {open && <button type="button" className="menu-scrim" aria-label="Close menu" tabIndex={-1} onClick={close} />}
  </header>
}

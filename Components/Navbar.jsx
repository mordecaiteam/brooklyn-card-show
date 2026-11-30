import React, { useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Brand, Navigation } from './Navigation'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const toggle = useRef(null)
  function handleEscape(event) {
    if (event.key === 'Escape' && open) {
      setOpen(false)
      toggle.current?.focus()
    }
  }
  return <header className="site-header" onKeyDown={handleEscape}>
    <div className="wrap header-inner">
      <Brand />
      <button ref={toggle} type="button" className="menu-toggle" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="main-navigation" onClick={() => setOpen(!open)}>
        {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
      </button>
      <Navigation id="main-navigation" label="Main navigation" className={open ? 'main-nav is-open' : 'main-nav'} onNavigate={() => setOpen(false)} />
    </div>
  </header>
}

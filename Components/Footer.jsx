import React from 'react'
import { Brand, Navigation } from './Navigation'
import ContactLinks from './ContactLinks'

export default function Footer() {
  return <footer className="site-footer">
    <div className="wrap footer-grid" data-reveal>
      <div className="footer-left"><Brand /><Navigation label="Footer navigation" className="footer-nav" /></div>
      <div className="footer-contact" aria-label="Contact information"><ContactLinks /></div>
    </div>
  </footer>
}

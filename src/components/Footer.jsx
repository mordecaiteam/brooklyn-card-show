import React from 'react'
import { Link } from 'react-router'
import { Phone } from 'lucide-react'
import Brand from './Brand'
import SocialButtons from './SocialButtons'
import { navLinks } from './navLinks'
import { business, telHref } from '../data/business'

export default function Footer() {
  const { street, city, region, postalCode } = business.address
  return <footer className="site-footer">
    <div className="wrap footer-inner">
      <div className="footer-brand">
        <Brand />
        <SocialButtons />
      </div>
      <nav aria-label="Quick links" className="footer-col">
        <h2 className="footer-title">Quick Links</h2>
        <ul className="footer-nav">{navLinks.map((link) => <li key={link.to}><Link to={link.to}>{link.label}</Link></li>)}</ul>
      </nav>
      <div className="footer-col">
        <h2 className="footer-title">Visit Us</h2>
        <p>{business.venue}<br />{street}, {city}, {region} {postalCode}</p>
        <a className="footer-phone" href={telHref}><Phone size={16} aria-hidden="true" />{business.phoneDisplay}</a>
      </div>
    </div>
    <div className="wrap legal-row">
      <p>&copy; {new Date().getFullYear()} {business.name}</p>
      <p className="legal-links"><Link to="/privacy">Privacy Policy</Link><Link to="/terms">Terms of Service</Link></p>
    </div>
  </footer>
}

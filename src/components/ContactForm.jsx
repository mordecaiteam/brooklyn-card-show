import React from 'react'
import { business } from '../data/business'

// No data is sent to a server: submitting opens the visitor's messaging app with the text filled in.
export default function ContactForm() {
  function openMessage(event) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const name = String(data.get('name')).trim()
    const message = String(data.get('message')).trim()
    if (!name || !message) return
    const separator = /iPad|iPhone|iPod|Macintosh/.test(navigator.userAgent) ? '&' : '?'
    window.location.href = `sms:${business.phone}${separator}body=${encodeURIComponent(`${name}: ${message}`)}`
  }

  return <form className="contact-form" onSubmit={openMessage}>
    <label>Your name<input name="name" autoComplete="name" maxLength={80} required /></label>
    <label>Message<textarea name="message" rows={4} maxLength={500} required /></label>
    <button className="button primary" type="submit">Text Us</button>
    <p className="small-print">Opens your messaging app to text {business.phoneDisplay}. Nothing is stored on this website.</p>
  </form>
}

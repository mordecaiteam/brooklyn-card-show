import React from 'react'
import ContactLinks from './ContactLinks'
import { phone } from './siteLinks'

function ContactForm() {
  function prepareMessage(event) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const name = data.get('name').trim()
    const message = data.get('message').trim()
    if (!name || !message) return
    const separator = /iPad|iPhone|iPod/.test(navigator.userAgent) ? '&' : '?'
    window.location.href = `sms:${phone}${separator}body=${encodeURIComponent(name + ': ' + message)}`
  }

  return <form className="contact-form" onSubmit={prepareMessage}>
    <label>Your name<input name="name" autoComplete="name" maxLength={80} required /></label>
    <label>Message<textarea name="message" rows={3} maxLength={500} required /></label>
    <button className="button primary" type="submit">Send Message</button>
    <p className="form-note">Opens your messaging app to text <span className="phone-number">718-709-0007</span>.</p>
  </form>
}

export default function ContactUs() {
  return <section id="contact" className="section patterned" aria-labelledby="contact-title">
    <div className="wrap contact" data-reveal>
      <div className="contact-copy">
        <h2 id="contact-title">Contact Us</h2>
        <p>Want tickets, looking to set up as a vendor, or just have a question? Shoot us a text.</p>
        <ContactLinks />
      </div>
      <ContactForm />
    </div>
  </section>
}

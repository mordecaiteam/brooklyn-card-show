import React from 'react'
import { Link } from 'react-router'
import PageHeader from '../components/PageHeader'

export default function NotFound() {
  return <>
    <PageHeader title="Page Not Found">The page you're looking for doesn't exist or has moved.</PageHeader>
    <section className="section">
      <div className="wrap actions">
        <Link className="button primary" to="/">Back to Home</Link>
        <Link className="button secondary" to="/events">Join Event</Link>
      </div>
    </section>
  </>
}

import React from 'react'
import { Link } from 'react-router'
import { gallery } from '../data/gallery'
import LazyPhoto from './LazyPhoto'
import InViewVideo from './InViewVideo'

function Row({ items, reverse }) {
  const tiles = (hidden) => items.map((item, index) => <li key={`${hidden}-${index}`} aria-hidden={hidden || undefined}>
    {item.type === 'video'
      ? <InViewVideo className="marquee-tile" src={item.preview} poster={item.thumb} label={item.alt} />
      : <LazyPhoto className="marquee-tile" src={item.thumb} alt={hidden ? '' : item.alt} width={item.width} height={item.height} />}
  </li>)
  return <div className="marquee" data-reverse={reverse || undefined}>
    <ul className="marquee-track">{tiles(false)}{tiles(true)}</ul>
  </div>
}

export default function GalleryMarquee() {
  const half = Math.ceil(gallery.length / 2)
  return <section className="section" aria-labelledby="gallery-title">
    <div className="wrap section-head" data-reveal>
      <h2 id="gallery-title">From the Show Floor</h2>
      <Link className="button secondary" to="/gallery">View Gallery</Link>
    </div>
    <div className="marquee-rows" data-reveal>
      <Row items={gallery.slice(0, half)} />
      <Row items={gallery.slice(half)} reverse />
    </div>
  </section>
}

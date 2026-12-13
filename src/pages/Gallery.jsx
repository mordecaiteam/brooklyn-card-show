import React, { useState } from 'react'
import { Play } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import LazyPhoto from '../components/LazyPhoto'
import Lightbox from '../components/Lightbox'
import { gallery } from '../data/gallery'

export default function Gallery() {
  const [active, setActive] = useState(null)
  return <>
    <PageHeader title="Gallery">Photos and video from the show floor. Tap any tile to enlarge it.</PageHeader>
    <section className="section" aria-label="Photos and video">
      <ul className="wrap masonry" data-reveal>
        {gallery.map((item) => <li key={item.full}>
          <button type="button" className="masonry-tile" onClick={() => setActive(item)} aria-label={`Enlarge: ${item.alt}`}>
            <LazyPhoto src={item.thumb} alt="" width={item.width} height={item.height} />
            {item.type === 'video' && <span className="play-badge" aria-hidden="true"><Play size={22} fill="currentColor" /></span>}
          </button>
        </li>)}
      </ul>
    </section>
    <Lightbox item={active} onClose={() => setActive(null)} />
  </>
}

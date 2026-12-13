import React from 'react'
import BrandIcon from './BrandIcon'
import { business } from '../data/business'

const networks = [
  { key: 'instagram', name: 'Instagram' },
  { key: 'tiktok', name: 'TikTok' },
]

export default function SocialButtons() {
  return <ul className="social-buttons">
    {networks.map(({ key, name }) => {
      const { url, handle } = business.social[key]
      return <li key={key}>
        <a href={url} target="_blank" rel="noopener noreferrer" aria-label={`${name} ${handle} (opens in a new tab)`} title={`${name} ${handle}`}>
          <BrandIcon name={key} size={20} />
        </a>
      </li>
    })}
  </ul>
}

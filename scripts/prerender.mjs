// Renders every route to static HTML with its own title, description, and canonical link,
// then writes sitemap.xml, robots.txt, and llms.txt.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')
const ssrDir = path.join(root, 'dist-ssr')

const { render } = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href)
const { pages, notFound } = await import(pathToFileURL(path.join(ssrDir, 'seo-data.js')).href)
const { business, fullAddress, events } = await import(pathToFileURL(path.join(ssrDir, 'business-data.js')).href)

const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
const escape = (value) => String(value).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const urlFor = (route) => business.siteUrl + (route === '/' ? '/' : route)

const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York' }).format(new Date())
const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: business.name,
  description: business.description,
  url: business.siteUrl + '/',
  telephone: business.phone,
  image: business.siteUrl + '/og-image.jpg',
  logo: business.siteUrl + '/icon-512.png',
  address: {
    '@type': 'PostalAddress',
    streetAddress: business.address.street,
    addressLocality: business.address.city,
    addressRegion: business.address.region,
    postalCode: business.address.postalCode,
    addressCountry: business.address.country,
  },
  sameAs: Object.values(business.social).map((s) => s.url),
  event: events.filter((e) => e.date >= today).map((e) => ({
    '@type': 'Event',
    name: `${business.name} ${e.label}`,
    startDate: `${e.date}T${e.start}`,
    endDate: `${e.date}T${e.end}`,
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    location: { '@type': 'Place', name: business.venue, address: fullAddress },
  })),
}
if (!structuredData.event.length) delete structuredData.event

function page(route, meta, html) {
  const canonical = route ? urlFor(route) : null
  let out = template
    .replace(/<title>.*?<\/title>/, `<title>${escape(meta.title)}</title>`)
    .replace(/<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${escape(meta.description)}" />`)
    .replace(/<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${escape(meta.title)}" />`)
    .replace(/<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${escape(meta.description)}" />`)
    .replace('<!--app-head-->', `<script type="application/ld+json">${JSON.stringify(structuredData).replace(/</g, '\\u003c')}</script>`)
    .replace('<!--app-html-->', html)
  if (canonical) {
    out = out.replace(/<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${canonical}" />`)
      .replace(/<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${canonical}" />`)
  } else {
    out = out.replace(/\s*<link rel="canonical" href="[^"]*" \/>/, '').replace(/\s*<meta property="og:url" content="[^"]*" \/>/, '')
  }
  return out
}

for (const [route, meta] of Object.entries(pages)) {
  const file = route === '/' ? path.join(dist, 'index.html') : path.join(dist, route.slice(1), 'index.html')
  fs.mkdirSync(path.dirname(file), { recursive: true })
  fs.writeFileSync(file, page(route, meta, render(route)))
}
fs.writeFileSync(path.join(dist, '404.html'), page(null, notFound, render('/404')))

const lastmod = new Date().toISOString().slice(0, 10)
fs.writeFileSync(path.join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${Object.keys(pages).map((route) => `  <url><loc>${urlFor(route)}</loc><lastmod>${lastmod}</lastmod></url>`).join('\n')}
</urlset>
`)
fs.writeFileSync(path.join(dist, 'robots.txt'), `User-agent: *
Allow: /

Sitemap: ${business.siteUrl}/sitemap.xml
`)
fs.writeFileSync(path.join(dist, 'llms.txt'), `# ${business.name}

> ${business.description}

- Venue: ${business.venue}, ${fullAddress} (${business.neighborhood})
- Show hours: ${business.hours.map((h) => `${h.label}: ${h.value}`).join('; ')}
- Admission: ${business.admission.map((a) => `${a.label} ${a.value}`).join('; ')}
- Phone: ${business.phoneDisplay}
- Instagram: ${business.social.instagram.url}

## Pages

${Object.entries(pages).map(([route, meta]) => `- [${meta.title}](${urlFor(route)}): ${meta.description}`).join('\n')}
`)

fs.rmSync(ssrDir, { recursive: true, force: true })
console.log(`Prerendered ${Object.keys(pages).length} pages and 404.html`)

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { page, brand, school, acts, courses, filled, settings } from './src/content.js'

const escape = (s) =>
  String(s).replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')
const safeJson = (obj) => JSON.stringify(obj).replaceAll('<', '\\u003c')
export default defineConfig({
  base: './',
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'school-html',
      transformIndexHtml: {
        order: 'pre',
        handler(html) {
          const published = filled(school.name) && filled(school.url)
          const schema = {
            '@context': 'https://schema.org',
            '@type': ['LocalBusiness', 'EducationalOrganization'],
            name: brand,
            description: page.description,
            address: { '@type': 'PostalAddress', addressCountry: school.country },
          }
          for (const [key, val] of Object.entries({
            telephone: school.phone,
            email: school.email,
            url: school.url,
            openingHours: school.hours,
          }))
            if (filled(val)) schema[key] = val
          for (const [key, val] of Object.entries({
            streetAddress: school.address,
            addressLocality: school.city,
            addressRegion: school.region,
            postalCode: school.postcode,
          }))
            if (filled(val)) schema.address[key] = val
          const meta = published
            ? `<link rel="canonical" href="${escape(school.url)}"><meta property="og:url" content="${escape(school.url)}"><meta property="og:image" content="${escape(new URL(acts[0].poster, school.url))}"><script type="application/ld+json">${safeJson(schema)}</script>`
            : '<meta name="robots" content="noindex">'
          const fallback = `<h1>${escape(brand)}</h1><img width="450" style="max-width:100%" src="${acts[0].poster}" alt="${escape(acts[0].alt)}"><p>${escape(page.description)}</p>${courses.map((c) => '<h2>' + escape(c.name) + '</h2><p>' + escape(c.copy + ' ' + c.price) + '</p>').join('')}<p>${escape(school.address)} · ${escape(school.phone)} · ${escape(school.email)}</p>`
          const values = {
            meta,
            title: escape(page.title),
            description: escape(page.description),
            loading: escape(page.loading),
            settings: safeJson(settings),
            fallback,
          }
          return html.replace(/__([a-z]+)__/g, (_, k) => values[k] ?? _)
        },
      },
    },
  ],
})

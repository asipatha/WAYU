import { build } from 'esbuild'
import { compile } from 'tailwindcss'
import fs from 'node:fs'
import path from 'node:path'
import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)
// STATIC=1 builds a ready-to-upload site (GitHub Pages "Deploy from a branch")
const isStatic = process.env.STATIC === '1'
const out = isStatic ? '../wayu-static' : 'dist'
fs.rmSync(out, { recursive: true, force: true })
fs.cpSync('public', out, { recursive: true })
fs.mkdirSync(out + '/admin', { recursive: true })

await build({
  entryPoints: { app: 'src/main.jsx', admin: 'src/admin.jsx' },
  outdir: out + '/assets', bundle: true, minify: true, jsx: 'automatic',
  define: { 'process.env.NODE_ENV': '"production"', __ROOT__: JSON.stringify(isStatic ? '' : 'public/') },
})

// Tailwind: compile with every class-like token found in the sources
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) =>
  e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)])
const tokens = walk('src').filter((f) => f.endsWith('.jsx'))
  .flatMap((f) => fs.readFileSync(f, 'utf8').split(/[\s"'`{}]+/))
const compiler = await compile(fs.readFileSync('src/styles.css', 'utf8'), {
  base: process.cwd(),
  loadStylesheet: async (id, base) => {
    const file = require.resolve(id === 'tailwindcss' ? 'tailwindcss/index.css' : id)
    return { path: file, base: path.dirname(file), content: fs.readFileSync(file, 'utf8') }
  },
})
fs.writeFileSync(out + '/assets/style.css', compiler.build([...new Set(tokens)]))

// SEO-friendly HTML generated from content.json
const c = JSON.parse(fs.readFileSync('public/content.json', 'utf8'))
const esc = (s) => String(s).replace(/[&<>"]/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[m])
const page = (root, title, script, extra = '') => `<!doctype html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>${extra}
<link rel="icon" href="${root}favicon.svg">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&family=Noto+Sans+Sinhala:wght@400;500;600;700&display=swap">
<link rel="stylesheet" href="${root}assets/style.css">
</head><body><div id="root"></div><script src="${root}assets/${script}.js" defer></script></body></html>`
const desc = esc(c.seo.description)
const ld = JSON.stringify({ '@context': 'https://schema.org', '@type': 'TravelAgency', name: c.brand.name, description: c.seo.description, areaServed: 'Sri Lanka' }).replace(/</g, '\\u003c')
fs.writeFileSync(out + '/index.html', page('./', c.seo.title, 'app',
  `<meta name="description" content="${desc}"><meta property="og:title" content="${esc(c.seo.title)}"><meta property="og:description" content="${desc}"><meta property="og:type" content="website"><script type="application/ld+json">${ld}</script>`)
  .replace('<div id="root"></div>', `<div id="root"><h1>${esc(c.hero.line1)} ${esc(c.hero.line2)}</h1><p>${esc(c.hero.text)}</p></div>`))
fs.writeFileSync(out + '/admin/index.html', page('../', c.brand.name + ' Admin', 'admin', '<meta name="robots" content="noindex">'))
if (isStatic) fs.writeFileSync(out + '/.nojekyll', '')
console.log('Built ' + out)

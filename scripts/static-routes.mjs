// GitHub Pages has no SPA fallback: 404.html renders the app but answers with HTTP 404,
// which link checkers and preview bots treat as a dead link. Give every project route its
// own index.html (served with 200) and a per-project <title>/description.
import { readFileSync, writeFileSync, mkdirSync, readdirSync } from 'node:fs'

const html = readFileSync('dist/index.html', 'utf8')
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const pick = (src, key) => src.match(new RegExp(`\\n  ${key}: '((?:[^'\\\\]|\\\\.)+)'`))?.[1]?.replace(/\\'/g, "'")

for (const f of readdirSync('src/content/projects')) {
  const src = readFileSync(`src/content/projects/${f}`, 'utf8')
  const id = pick(src, 'id'), name = pick(src, 'name'), tagline = pick(src, 'tagline')
  if (!id || !name) continue
  const page = html
    .replace(/<title>.*?<\/title>/, `<title>${esc(name)} | Kellie Chung</title>`)
    .replace(/(<meta name="description" content=")[^"]*/, `$1${esc(tagline ?? name)}`)
  mkdirSync(`dist/project/${id}`, { recursive: true })
  writeFileSync(`dist/project/${id}/index.html`, page)
  console.log('route', id)
}

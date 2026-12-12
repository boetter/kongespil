import { createHash } from 'node:crypto'
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'

const hash = (data) => createHash('sha256').update(data).digest('base64')
const excluded = new Set(['sw.js', '_headers', '_redirects', 'netlify.toml'])

function files(dir = '') {
  return readdirSync('dist/' + dir, { withFileTypes: true }).flatMap((entry) => {
    const path = dir + entry.name
    if (entry.name.startsWith('.') || excluded.has(path)) return []
    if (entry.isDirectory()) return files(path + '/')
    return entry.isFile() ? [path] : []
  })
}

const paths = files().sort()
if (!paths.includes('index.html')) throw new Error('Byg først spillet i dist/')
const manifest = paths.map((path) => {
  // Netlify kan omdirigere index.html til mappens URL.
  const url = path === 'index.html' ? './' : './' + path.split('/').map(encodeURIComponent).join('/')
  return [url, 'sha256-' + hash(readFileSync('dist/' + path))]
})

// Denne funktion kopieres direkte ind i den færdige service worker.
function worker(revision, entries) {
  const scope = self.registration.scope
  const prefix = 'kongeraekken:' + encodeURIComponent(scope) + ':'
  const name = prefix + revision
  const index = new URL('index.html', scope).href
  const assets = new Map(entries.map(([path, integrity]) => [new URL(path, scope).href, integrity]))
  const request = (url) =>
    new Request(url, { mode: 'same-origin', cache: 'reload', integrity: assets.get(url) })

  self.addEventListener('install', (event) => {
    // addAll skriver kun, hvis samtlige filer kan hentes og deres SHA-256 stemmer.
    // Ingen skipWaiting. Igangværende spil beholder deres egen udgave, til de lukkes.
    event.waitUntil(caches.open(name).then((cache) => cache.addAll([...assets.keys()].map(request))))
  })

  self.addEventListener('activate', (event) => {
    event.waitUntil(
      (async () => {
        const old = (await caches.keys()).filter((key) => key.startsWith(prefix) && key !== name)
        await Promise.all(old.map((key) => caches.delete(key)))
        await self.clients.claim()
      })()
    )
  })

  self.addEventListener('fetch', (event) => {
    if (event.request.method !== 'GET') return
    const url = new URL(event.request.url)
    url.search = ''
    url.hash = ''
    const key = url.href === index ? scope : url.href
    if (!assets.has(key)) return
    event.respondWith(
      (async () => {
        const cache = await caches.open(name)
        const held = await cache.match(key, { ignoreVary: true })
        if (held) return held
        // Ved pladsrydning i browseren hentes kun den fil, der hører til denne udgave.
        const response = await fetch(request(key))
        if (response.ok) await cache.put(key, response.clone()).catch(() => {})
        return response
      })()
    )
  })
}

const data = JSON.stringify(manifest)
const revision = hash(worker.toString() + data)
writeFileSync('dist/sw.js', `(${worker.toString()})(${JSON.stringify(revision)}, ${data});\n`)
console.log(`Offlineversion ${revision.slice(0, 10)} med ${paths.length} filer.`)

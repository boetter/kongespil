import '@fontsource/noto-sans-runic/runic-400.css'
import React from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/cormorant-garamond/latin-600.css'
import '@fontsource/cormorant-garamond/latin-700.css'
import '@fontsource/cormorant-garamond/latin-600-italic.css'
import '@fontsource/source-sans-3/latin-400.css'
import '@fontsource/source-sans-3/latin-600.css'
import './base.css'
import App from './App'
createRoot(document.getElementById('root')).render(<App />)
if (
  import.meta.env.PROD &&
  !window.__royalArt &&
  'serviceWorker' in navigator &&
  location.protocol !== 'file:'
) {
  window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(() => {}))
}

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Analytics } from '@vercel/analytics/react'
import './index.css'
import App from './App.jsx'
import Home from './Home.jsx'
import Privacy from './Privacy.jsx'
import { findProject } from './projects/index.js'

const root = document.documentElement
const pageId = root.dataset.page
const site = findProject(pageId)

let page
if (pageId === 'home') {
  page = <Home />
} else if (pageId === 'privacy') {
  page = <Privacy />
} else if (site?.status === 'open') {
  for (const [name, value] of Object.entries(site.theme || {})) {
    root.style.setProperty(name, value)
  }
  page = <App site={site} />
} else {
  page = <Home endedName={site?.name} isNotice />
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {page}
    <Analytics />
  </StrictMode>,
)

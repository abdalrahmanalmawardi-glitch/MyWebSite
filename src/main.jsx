import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import { initObserver } from './scroll-animate.js'
import App from './App.jsx'

const root = createRoot(document.getElementById('root'))

root.render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
)

// Initialize the scroll observer after React has rendered the app
setTimeout(() => {
  try { initObserver() } catch (e) { console.warn('initObserver failed', e) }
}, 50)

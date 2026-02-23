import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx' // This is the line you are missing!

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

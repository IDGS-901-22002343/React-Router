import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import RouterApp from './pages/index.jsx'
import 'bootstrap/dist/css/bootstrap.min.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterApp />
  </StrictMode>,
)
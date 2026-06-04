import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { DeviceTierProvider } from '@/context/DeviceTierContext'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <DeviceTierProvider>
      <App />
    </DeviceTierProvider>
  </StrictMode>
)

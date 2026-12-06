import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import './index.css'
import { LenisProvider } from './providers/LenisProvider'
import { StoryMotionProvider } from './providers/StoryMotionProvider'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LenisProvider>
      <StoryMotionProvider>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </StoryMotionProvider>
    </LenisProvider>
  </StrictMode>
)

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './index.css'
import { IntroProvider } from './intro/IntroProvider'
import { startQualityWatch } from './lib/quality'
import { startPressSounds, unlockSoundOnFirstPress } from './lib/sound'
import { ThemeProvider } from './theme/ThemeProvider'

startQualityWatch()
unlockSoundOnFirstPress()
startPressSounds()

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider>
      <IntroProvider>
        <App />
      </IntroProvider>
    </ThemeProvider>
  </StrictMode>,
)

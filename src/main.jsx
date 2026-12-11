import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './index.css'
import { IntroProvider } from './intro/IntroProvider'
import { ThemeProvider } from './theme/ThemeProvider'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider>
      <IntroProvider>
        <App />
      </IntroProvider>
    </ThemeProvider>
  </StrictMode>,
)

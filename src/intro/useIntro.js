import { use } from 'react'
import { IntroContext } from './IntroContext'

export function useIntro() {
  const context = use(IntroContext)
  if (!context) {
    throw new Error('useIntro must be used within an IntroProvider')
  }
  return context
}

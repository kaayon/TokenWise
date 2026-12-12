import { useContext } from 'react'
import { PreferencesContext } from '../context/contextObjects'

export function usePreferences() {
  const ctx = useContext(PreferencesContext)
  if (!ctx) {
    throw new Error('usePreferences must be used within PreferencesProvider')
  }
  return ctx
}

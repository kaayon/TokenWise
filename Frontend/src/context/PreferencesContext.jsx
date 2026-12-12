import { useEffect, useState } from 'react'
import { readStorage, writeStorage } from '../utils/storage'
import { PreferencesContext } from './contextObjects'

const DEFAULT_PREFERENCES = {
  currency: 'USD',
  compactNumbers: false,
  showMethodologyNotes: true,
  showSamplePricingBadge: true,
}

export function PreferencesProvider({ children }) {
  const [preferences, setPreferences] = useState(() =>
    readStorage('preferences', DEFAULT_PREFERENCES),
  )

  useEffect(() => {
    writeStorage('preferences', preferences)
  }, [preferences])

  const updatePreference = (key, value) => {
    setPreferences((prev) => ({ ...prev, [key]: value }))
  }

  const resetPreferences = () => {
    setPreferences(DEFAULT_PREFERENCES)
  }

  return (
    <PreferencesContext.Provider
      value={{
        preferences,
        updatePreference,
        resetPreferences,
      }}
    >
      {children}
    </PreferencesContext.Provider>
  )
}

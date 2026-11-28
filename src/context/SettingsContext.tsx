import { createContext, useContext, useState, useEffect, ReactNode } from 'react'

interface Settings { phone: string; whatsapp: string; email: string; location: string; instagram: string; maps_embed: string }
const SettingsContext = createContext<Settings>({ phone: '', whatsapp: '', email: '', location: '', instagram: '', maps_embed: '' })

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<Settings>({ phone: '', whatsapp: '', email: '', location: '', instagram: '', maps_embed: '' })

  useEffect(() => {
    fetch('/api/settings').then(r => r.json()).then(setSettings).catch(() => {})
  }, [])

  return <SettingsContext.Provider value={settings}>{children}</SettingsContext.Provider>
}

export const useSettings = () => useContext(SettingsContext)

import React, { createContext, useContext, useState } from 'react'

export interface DemoOrder {
  plan: 'standard'
  cycle: 'monthly' | 'annual'
  tools: string[]
  p2p: boolean
}

interface AppStateContextValue {
  contactOpen: boolean
  openContact: () => void
  closeContact: () => void
  waitlistOpen: boolean
  openWaitlist: () => void
  closeWaitlist: () => void
  demoUser: string | null
  signInDemo: (email: string) => void
  signOutDemo: () => void
  lastOrder: DemoOrder | null
  setLastOrder: (order: DemoOrder) => void
}

const AppStateContext = createContext<AppStateContextValue | null>(null)

export function AppStateProvider({ children }: { children: React.ReactNode }) {
  const [contactOpen, setContactOpen] = useState(false)
  const [waitlistOpen, setWaitlistOpen] = useState(false)
  const [demoUser, setDemoUser] = useState<string | null>(null)
  const [lastOrder, setLastOrder] = useState<DemoOrder | null>(null)

  return (
    <AppStateContext.Provider
      value={{
        contactOpen,
        openContact: () => setContactOpen(true),
        closeContact: () => setContactOpen(false),
        waitlistOpen,
        openWaitlist: () => setWaitlistOpen(true),
        closeWaitlist: () => setWaitlistOpen(false),
        demoUser,
        signInDemo: (email: string) => setDemoUser(email || 'demo@macintokyo.jp'),
        signOutDemo: () => setDemoUser(null),
        lastOrder,
        setLastOrder,
      }}
    >
      {children}
    </AppStateContext.Provider>
  )
}

export function useAppState() {
  const ctx = useContext(AppStateContext)
  if (!ctx) throw new Error('useAppState must be used inside AppStateProvider')
  return ctx
}

import React, { createContext, useContext, useEffect, useState } from 'react'
import type { Locale, TranslationSchema } from './types'
import { zh } from './zh'
import { en } from './en'
import { ja } from './ja'

const dictionaries: Record<Locale, TranslationSchema> = { zh, en, ja }

interface LanguageContextValue {
  locale: Locale
  setLocale: (locale: Locale) => void
  t: TranslationSchema
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

const STORAGE_KEY = 'macintokyo_locale'

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved === 'zh' || saved === 'en' || saved === 'ja') return saved
    } catch {
      // ignore
    }
    return 'zh'
  })

  const setLocale = (next: Locale) => {
    setLocaleState(next)
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // ignore
    }
  }

  const t = dictionaries[locale]

  useEffect(() => {
    document.title = t.meta.title
    document.documentElement.lang = locale === 'zh' ? 'zh-CN' : locale === 'ja' ? 'ja' : 'en'
  }, [locale, t.meta.title])

  return (
    <LanguageContext.Provider value={{ locale, setLocale, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useI18n() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useI18n must be used inside LanguageProvider')
  return ctx
}

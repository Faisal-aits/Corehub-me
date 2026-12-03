import { createContext, useContext, useEffect, useState } from 'react'
import { copy } from './content'

const LangContext = createContext(null)

function getInitialLang() {
  try {
    const saved = localStorage.getItem('lang')
    if (saved === 'ar' || saved === 'en') return saved
  } catch {}
  return document.documentElement.lang === 'ar' || document.documentElement.dir === 'rtl' ? 'ar' : 'en'
}

export function LangProvider({ children }) {
  const [lang, setLang] = useState(getInitialLang)
  const isAr = lang === 'ar'

  useEffect(() => {
    document.documentElement.dir = isAr ? 'rtl' : 'ltr'
    document.documentElement.lang = lang
    try {
      localStorage.setItem('lang', lang)
    } catch {}
  }, [lang, isAr])

  return (
    <LangContext.Provider value={{ lang, isAr, setLang, t: copy[lang] }}>
      {children}
    </LangContext.Provider>
  )
}

export function useLang() {
  const ctx = useContext(LangContext)
  if (!ctx) throw new Error('useLang must be used inside LangProvider')
  return ctx
}

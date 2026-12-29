import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ChevronDown, Menu, X, ArrowUpRight, Monitor } from 'lucide-react'
import { BrandMark } from './BrandMark'
import { useI18n } from '../i18n/LanguageContext'
import { useAppState } from '../context/AppStateContext'
import type { Locale } from '../i18n/types'

const LOCALES: { code: Locale; short: string; label: string }[] = [
  { code: 'zh', short: '中', label: '简体中文' },
  { code: 'en', short: 'EN', label: 'English' },
  { code: 'ja', short: '日', label: '日本語' },
]

export function Header() {
  const { locale, setLocale, t } = useI18n()
  const { demoUser } = useAppState()
  const location = useLocation()
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setDropdownOpen(false)
    setMobileOpen(false)
  }, [location.pathname])

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false)
      }
    }
    document.addEventListener('mousedown', onClickOutside)
    return () => document.removeEventListener('mousedown', onClickOutside)
  }, [])

  const isActive = (path: string) =>
    path === '/' ? location.pathname === '/' : location.pathname.startsWith(path)

  return (
    <header className="sticky top-0 z-40 border-b border-ink/[0.08] bg-canvas/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between gap-4 px-5 sm:px-8">
        {/* Brand */}
        <Link to="/" className="group flex items-center gap-2.5 shrink-0">
          <BrandMark size={30} />
          <div className="flex flex-col leading-none">
            <span className="font-display text-[15px] font-bold tracking-tight text-ink">
              MacInTokyo
            </span>
            <span className="mt-0.5 font-mono text-[9px] font-medium tracking-[0.2em] text-subtle">
              {t.common.brandSub}
            </span>
          </div>
        </Link>

        {/* Desktop Nav (zero-wrap across 1024px+ in ZH / EN / JA) */}
        <nav aria-label="Main" className="hidden lg:flex items-center gap-0.5 xl:gap-1">
          <Link
            to="/"
            className={`whitespace-nowrap rounded-full px-2.5 xl:px-3.5 py-1.5 text-[13px] xl:text-[13.5px] font-medium transition-colors ${
              isActive('/')
                ? 'bg-ink/[0.07] text-ink'
                : 'text-muted hover:bg-ink/[0.04] hover:text-ink'
            }`}
          >
            {t.nav.product}
          </Link>
          <Link
            to="/residential-ip"
            className={`whitespace-nowrap rounded-full px-2.5 xl:px-3.5 py-1.5 text-[13px] xl:text-[13.5px] font-medium transition-colors flex items-center gap-1.5 ${
              isActive('/residential-ip')
                ? 'bg-vermilion-soft text-vermilion'
                : 'text-muted hover:bg-ink/[0.04] hover:text-ink'
            }`}
          >
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-vermilion" />
            {t.nav.residentialIp}
          </Link>

          {/* Use cases dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setDropdownOpen((v) => !v)}
              aria-expanded={dropdownOpen}
              className={`whitespace-nowrap inline-flex items-center gap-1 rounded-full px-2.5 xl:px-3.5 py-1.5 text-[13px] xl:text-[13.5px] font-medium transition-colors ${
                isActive('/use-cases') || dropdownOpen
                  ? 'bg-ink/[0.07] text-ink'
                  : 'text-muted hover:bg-ink/[0.04] hover:text-ink'
              }`}
            >
              {t.nav.useCases}
              <ChevronDown
                className={`h-3.5 w-3.5 shrink-0 transition-transform duration-200 ${
                  dropdownOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {dropdownOpen && (
              <div className="absolute left-1/2 top-full mt-3 w-[540px] -translate-x-1/2 rounded-3xl border border-ink/10 bg-ivory p-4 shadow-editorial-lg">
                <div className="grid grid-cols-2 gap-2.5">
                  {t.useCases.map((uc) => (
                    <Link
                      key={uc.slug}
                      to={`/use-cases/${uc.slug}`}
                      className="group rounded-2xl border border-transparent bg-canvas/60 p-3.5 transition-all hover:border-ink/10 hover:bg-canvas"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[10px] font-medium tracking-widest text-vermilion">
                          {uc.index}
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-subtle transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink" />
                      </div>
                      <div className="mt-1.5 text-sm font-semibold text-ink">
                        {uc.shortTitle}
                      </div>
                      <div className="mt-1 line-clamp-1 text-xs text-muted">
                        {uc.subtitle}
                      </div>
                    </Link>
                  ))}
                </div>
                <div className="mt-3 border-t border-ink/[0.07] pt-2.5 text-center text-xs text-subtle">
                  {t.nav.useCasesFooter}
                </div>
              </div>
            )}
          </div>

          <Link
            to="/pricing"
            className={`whitespace-nowrap rounded-full px-2.5 xl:px-3.5 py-1.5 text-[13px] xl:text-[13.5px] font-medium transition-colors ${
              isActive('/pricing')
                ? 'bg-ink/[0.07] text-ink'
                : 'text-muted hover:bg-ink/[0.04] hover:text-ink'
            }`}
          >
            {t.nav.pricing}
          </Link>
          <Link
            to="/faq"
            className={`whitespace-nowrap rounded-full px-2.5 xl:px-3.5 py-1.5 text-[13px] xl:text-[13.5px] font-medium transition-colors ${
              isActive('/faq')
                ? 'bg-ink/[0.07] text-ink'
                : 'text-muted hover:bg-ink/[0.04] hover:text-ink'
            }`}
          >
            {t.nav.faq}
          </Link>
          <Link
            to="/help"
            className={`whitespace-nowrap rounded-full px-2.5 xl:px-3.5 py-1.5 text-[13px] xl:text-[13.5px] font-medium transition-colors ${
              isActive('/help')
                ? 'bg-ink/[0.07] text-ink'
                : 'text-muted hover:bg-ink/[0.04] hover:text-ink'
            }`}
          >
            {t.nav.help}
          </Link>
        </nav>

        {/* Right Utility & Auth CTAs */}
        <div className="hidden lg:flex items-center gap-2 xl:gap-3 shrink-0">
          {/* Trilingual Segmented Switcher */}
          <div
            role="group"
            aria-label="Language switcher"
            className="inline-flex items-center rounded-full border border-ink/10 bg-ivory p-0.5"
          >
            {LOCALES.map((item) => (
              <button
                key={item.code}
                type="button"
                onClick={() => setLocale(item.code)}
                title={item.label}
                className={`whitespace-nowrap rounded-full px-2 xl:px-2.5 py-1 font-mono text-[11px] font-medium transition-all ${
                  locale === item.code
                    ? 'bg-ink text-ivory shadow-xs'
                    : 'text-muted hover:text-ink'
                }`}
              >
                {item.short}
              </button>
            ))}
          </div>

          {demoUser ? (
            <Link
              to="/dashboard"
              className="whitespace-nowrap inline-flex items-center gap-1.5 rounded-full border border-ink/15 bg-ivory px-3 py-1.5 text-[13px] font-medium text-ink hover:border-ink/35"
            >
              <Monitor className="h-3.5 w-3.5 shrink-0 text-jade" />
              {t.nav.dashboard}
            </Link>
          ) : (
            <Link
              to="/login"
              className="whitespace-nowrap rounded-full px-2.5 py-1.5 text-[13px] font-medium text-muted transition-colors hover:text-ink"
            >
              {t.common.signIn}
            </Link>
          )}

          <Link
            to="/order"
            className="whitespace-nowrap inline-flex items-center gap-1.5 rounded-full bg-ink px-3.5 xl:px-4 py-2 text-[13px] font-medium text-ivory transition-all hover:bg-vermilion active:scale-[0.98]"
          >
            {t.common.getStarted}
          </Link>
        </div>

        {/* Tablet & Mobile Controls */}
        <div className="flex lg:hidden items-center gap-2">
          <div className="inline-flex items-center rounded-full border border-ink/10 bg-ivory p-0.5">
            {LOCALES.map((item) => (
              <button
                key={item.code}
                type="button"
                onClick={() => setLocale(item.code)}
                className={`rounded-full px-2 py-0.5 font-mono text-[10px] font-medium ${
                  locale === item.code ? 'bg-ink text-ivory' : 'text-muted'
                }`}
              >
                {item.short}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-ink/12 bg-ivory text-ink"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Drawer */}
      {mobileOpen && (
        <div className="border-t border-ink/[0.08] bg-ivory px-5 pb-6 pt-4 lg:hidden shadow-editorial-lg">
          <div className="flex flex-col gap-1">
            <Link to="/" className="rounded-xl px-3 py-2.5 text-sm font-medium text-ink hover:bg-canvas">
              {t.nav.product}
            </Link>
            <Link
              to="/residential-ip"
              className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-medium text-vermilion hover:bg-vermilion-soft/60"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-vermilion" />
              {t.nav.residentialIp}
            </Link>
            <div className="mt-1 mb-1 rounded-2xl bg-canvas/80 p-3">
              <div className="px-1 pb-2 font-mono text-[10px] uppercase tracking-widest text-subtle">
                {t.nav.useCases}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                {t.useCases.map((uc) => (
                  <Link
                    key={uc.slug}
                    to={`/use-cases/${uc.slug}`}
                    className="rounded-xl px-2.5 py-2 text-xs font-medium text-ink hover:bg-ivory"
                  >
                    <span className="mr-1.5 font-mono text-vermilion">{uc.index}</span>
                    {uc.shortTitle}
                  </Link>
                ))}
              </div>
            </div>
            <Link to="/pricing" className="rounded-xl px-3 py-2.5 text-sm font-medium text-ink hover:bg-canvas">
              {t.nav.pricing}
            </Link>
            <Link to="/faq" className="rounded-xl px-3 py-2.5 text-sm font-medium text-ink hover:bg-canvas">
              {t.nav.faq}
            </Link>
            <Link to="/help" className="rounded-xl px-3 py-2.5 text-sm font-medium text-ink hover:bg-canvas">
              {t.nav.help}
            </Link>
          </div>
          <div className="mt-4 flex flex-col sm:flex-row gap-2.5 border-t border-ink/[0.08] pt-4">
            <Link to={demoUser ? '/dashboard' : '/login'} className="btn-secondary w-full text-center">
              {demoUser ? t.nav.dashboard : t.common.signIn}
            </Link>
            <Link to="/order" className="btn-primary w-full text-center">
              {t.common.getStarted}
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}

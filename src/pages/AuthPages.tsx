import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { useI18n } from '../i18n/LanguageContext'
import { useAppState } from '../context/AppStateContext'
import { BrandMark } from '../components/BrandMark'

function AuthShell({ mode }: { mode: 'login' | 'register' }) {
  const { t } = useI18n()
  const { signInDemo } = useAppState()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const isLogin = mode === 'login'

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    signInDemo(email.trim() || 'member@macintokyo.jp')
    navigate('/dashboard')
  }

  return (
    <div className="py-16 sm:py-24">
      <div className="mx-auto max-w-md px-5">
        <div className="rounded-[32px] border border-ink/10 bg-ivory p-7 sm:p-9 shadow-editorial-lg">
          <div className="flex items-center gap-2.5">
            <BrandMark size={30} />
            <span className="font-display text-base font-bold text-ink">MacInTokyo</span>
          </div>

          <h1 className="mt-6 font-display text-2xl sm:text-3xl font-bold tracking-tight text-ink">
            {isLogin ? t.auth.loginTitle : t.auth.registerTitle}
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            {isLogin ? t.auth.loginSubtitle : t.auth.registerSubtitle}
          </p>

          <button
            type="button"
            onClick={() => {
              signInDemo('google-user@macintokyo.jp')
              navigate('/dashboard')
            }}
            className="btn-secondary mt-6 w-full py-3"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="#4285F4"
                d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"
              />
              <path
                fill="#34A853"
                d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24z"
              />
              <path
                fill="#FBBC05"
                d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14z"
              />
              <path
                fill="#EA4335"
                d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96z"
              />
            </svg>
            {t.auth.googleBtn}
          </button>

          <div className="my-5 flex items-center gap-3">
            <div className="h-px flex-1 bg-ink/10" />
            <span className="text-xs text-subtle">{t.auth.orDivider}</span>
            <div className="h-px flex-1 bg-ink/10" />
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-ink">{t.auth.emailLabel}</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="mt-1.5 w-full rounded-2xl border border-ink/15 bg-canvas px-4 py-3 text-sm text-ink placeholder:text-subtle focus:border-ink focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-ink">{t.auth.passwordLabel}</label>
              <input
                type="password"
                required
                minLength={isLogin ? 4 : 10}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="mt-1.5 w-full rounded-2xl border border-ink/15 bg-canvas px-4 py-3 text-sm text-ink placeholder:text-subtle focus:border-ink focus:outline-none"
              />
              {!isLogin && <p className="mt-1.5 text-[11px] text-subtle">{t.auth.passwordHint}</p>}
            </div>

            <button type="submit" className="btn-primary w-full py-3.5">
              {isLogin ? t.auth.loginBtn : t.auth.registerBtn}
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          <div className="mt-6 text-center text-xs text-muted">
            {isLogin ? t.auth.noAccount : t.auth.hasAccount}{' '}
            <Link
              to={isLogin ? '/register' : '/login'}
              className="font-semibold text-vermilion hover:underline"
            >
              {isLogin ? t.common.signUp : t.common.signIn}
            </Link>
          </div>
        </div>

        <div className="mt-4 rounded-2xl border border-dashed border-ink/20 bg-ivory/75 p-4 text-center">
          <p className="text-xs text-muted">{t.auth.demoBanner}</p>
          <button
            type="button"
            onClick={() => {
              signInDemo('demo@macintokyo.jp')
              navigate('/dashboard')
            }}
            className="mt-2.5 font-mono text-xs font-semibold text-vermilion hover:underline"
          >
            {t.auth.demoQuickBtn} →
          </button>
        </div>
      </div>
    </div>
  )
}

export function LoginPage() {
  return <AuthShell mode="login" />
}

export function RegisterPage() {
  return <AuthShell mode="register" />
}

import { Link, useNavigate } from 'react-router-dom'
import { LogOut, Plus, HelpCircle, MessageSquare, Wifi } from 'lucide-react'
import { useI18n } from '../i18n/LanguageContext'
import { useAppState } from '../context/AppStateContext'
import { MachineControlMockup } from '../components/EditorialVisuals'

export function DashboardPage() {
  const { locale, t } = useI18n()
  const { demoUser, signOutDemo, lastOrder, openContact } = useAppState()
  const navigate = useNavigate()

  const ui = {
    zh: {
      signOut: '退出登录',
      lineTitle: '日本东京真实住宅 · 1:1 独立 IP',
      cleanBadge: '● 非机房 · 住宅网络正常',
      monthlyPlan: '¥599 / 月 · Apple M4 (16GB / 256GB)',
      annualPlan: '¥5,888 / 年 · Apple M4 (16GB / 256GB)',
    },
    en: {
      signOut: 'Sign out',
      lineTitle: 'Tokyo Genuine Residential · 1:1 Dedicated IP',
      cleanBadge: '● NON-DATACENTER · CLEAN',
      monthlyPlan: '¥599 / month · Apple M4 (16 GB / 256 GB)',
      annualPlan: '¥5,888 / year · Apple M4 (16 GB / 256 GB)',
    },
    ja: {
      signOut: 'ログアウト',
      lineTitle: '東京リアル住宅回線 · 1:1 独立IP',
      cleanBadge: '● 非データセンター · 正常稼働',
      monthlyPlan: '¥599 / 月 · Apple M4 (16GB / 256GB)',
      annualPlan: '¥5,888 / 年 · Apple M4 (16GB / 256GB)',
    },
  }[locale]

  const handleLogout = () => {
    signOutDemo()
    navigate('/')
  }

  return (
    <div className="py-14 sm:py-20">
      <div className="mx-auto max-w-[1100px] px-5 sm:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="section-kicker">CONSOLE // MY MAC</span>
            <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-ink">
              {t.nav.dashboard}
            </h1>
            <p className="mt-1 font-mono text-xs text-subtle">
              {demoUser || 'demo@macintokyo.jp'} · {t.common.samplePreviewBadge}
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <Link to="/order" className="btn-primary text-xs">
              <Plus className="h-3.5 w-3.5" />
              {t.common.configureNow}
            </Link>
            <button type="button" onClick={handleLogout} className="btn-secondary text-xs">
              <LogOut className="h-3.5 w-3.5" />
              {ui.signOut}
            </button>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 items-start gap-7 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <MachineControlMockup />
          </div>

          <div className="space-y-4 lg:col-span-4">
            <div className="editorial-card p-6">
              <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-widest text-vermilion">
                <Wifi className="h-4 w-4" />
                TOKYO RESIDENTIAL IP
              </div>
              <div className="mt-3 text-sm font-bold text-ink">{ui.lineTitle}</div>
              <p className="mt-1.5 text-xs leading-relaxed text-muted">
                {lastOrder?.cycle === 'monthly' ? ui.monthlyPlan : ui.annualPlan}
              </p>
              <div className="mt-4 rounded-xl bg-jade-soft px-3 py-2 font-mono text-[11px] font-semibold text-jade">
                {ui.cleanBadge}
              </div>
            </div>

            <div className="editorial-card p-6 space-y-3">
              <Link
                to="/help#download"
                className="flex items-center justify-between rounded-xl border border-ink/10 bg-canvas px-4 py-3 text-xs font-semibold text-ink hover:border-ink/30"
              >
                <span className="inline-flex items-center gap-2">
                  <HelpCircle className="h-4 w-4 text-vermilion" />
                  {t.remote.downloadLink}
                </span>
                <span>→</span>
              </Link>
              <button
                type="button"
                onClick={openContact}
                className="flex w-full items-center justify-between rounded-xl border border-ink/10 bg-canvas px-4 py-3 text-xs font-semibold text-ink hover:border-ink/30"
              >
                <span className="inline-flex items-center gap-2">
                  <MessageSquare className="h-4 w-4 text-vermilion" />
                  {t.common.customAccountNote}
                </span>
                <span>→</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

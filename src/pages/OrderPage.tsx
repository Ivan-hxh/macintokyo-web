import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Check, ShieldCheck, ArrowRight, MessageSquare, CheckCircle2, Cpu } from 'lucide-react'
import { useI18n } from '../i18n/LanguageContext'
import { useAppState } from '../context/AppStateContext'
import { siteConfig } from '../config/siteConfig'

export function OrderPage() {
  const { t } = useI18n()
  const { openContact, openWaitlist, signInDemo, setLastOrder } = useAppState()
  const [searchParams] = useSearchParams()

  const initialCycle = searchParams.get('cycle') === 'monthly' ? 'monthly' : 'annual'
  const initialTools = searchParams.get('tools')
    ? searchParams
        .get('tools')!
        .split(',')
        .filter((x) => siteConfig.preinstallTools.some((tool) => tool.id === x))
    : ['homebrew', 'xcode-clt']

  const [cycle, setCycle] = useState<'monthly' | 'annual'>(initialCycle)
  const [p2p, setP2p] = useState(true)
  const [selectedTools, setSelectedTools] = useState<string[]>(initialTools)
  const [submitted, setSubmitted] = useState(false)

  const std = siteConfig.pricing.standard
  const price = cycle === 'monthly' ? std.monthly.price : std.annual.price
  const origPrice = cycle === 'monthly' ? std.monthly.originalPrice : std.annual.originalPrice

  const toggleTool = (id: string) => {
    setSelectedTools((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  const handleCheckout = () => {
    setLastOrder({
      plan: 'standard',
      cycle,
      tools: selectedTools,
      p2p,
    })
    signInDemo('member@macintokyo.jp')
    setSubmitted(true)
  }

  return (
    <div className="py-14 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="max-w-2xl">
          <span className="section-kicker">{t.orderPage.kicker}</span>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">
            {t.orderPage.title}
          </h1>
          <p className="mt-3 text-base text-muted">{t.orderPage.subtitle}</p>
        </div>

        <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-8">
            <div className="editorial-card p-6 sm:p-7">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-subtle">
                {t.orderPage.step1Title}
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border-2 border-ink bg-canvas p-5">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-jade">
                      <span className="h-2 w-2 rounded-full bg-jade" />
                      {t.common.availableNow}
                    </span>
                    <Cpu className="h-4 w-4 text-vermilion" />
                  </div>
                  <div className="mt-2 font-display text-xl font-bold text-ink">
                    Mac mini M4 · {t.pricing.standard.name}
                  </div>
                  <div className="mt-1 font-mono text-xs text-muted">
                    {std.chip} · {std.memory} · {std.storage}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={openWaitlist}
                  className="rounded-2xl border border-dashed border-ink/20 bg-sand/40 p-5 text-left transition-colors hover:border-vermilion/40"
                >
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-vermilion-soft px-2.5 py-0.5 text-[11px] font-semibold text-vermilion">
                      {t.common.soldOut}
                    </span>
                    <span className="font-mono text-[11px] text-vermilion">
                      {t.common.joinWaitlist} →
                    </span>
                  </div>
                  <div className="mt-2 font-display text-xl font-bold text-ink/75">
                    Mac mini M4 Pro · {t.pricing.pro.name}
                  </div>
                  <div className="mt-1 font-mono text-xs text-subtle">
                    Apple M4 Pro · 48 GB · 1 TB SSD
                  </div>
                </button>
              </div>
            </div>

            <div className="editorial-card p-6 sm:p-7">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-subtle">
                {t.orderPage.step2Title}
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => setCycle('monthly')}
                  className={`rounded-2xl border p-5 text-left transition-all ${
                    cycle === 'monthly'
                      ? 'border-2 border-ink bg-canvas shadow-editorial'
                      : 'border-ink/12 bg-ivory hover:border-ink/30'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-ink">{t.pricing.monthlyLabel}</span>
                    <span className="rounded-full bg-sand px-2.5 py-0.5 text-[11px] font-medium text-ink">
                      {t.pricing.monthlySaveBadge}
                    </span>
                  </div>
                  <div className="mt-3 flex items-baseline gap-1.5">
                    <span className="font-display text-3xl font-bold text-ink tabular-nums-clean">
                      ¥{std.monthly.price}
                    </span>
                    <span className="text-xs text-muted">{t.pricing.perMonth}</span>
                    <span className="ml-2 font-mono text-xs text-subtle line-through">
                      ¥{std.monthly.originalPrice}
                    </span>
                  </div>
                  <div className="mt-2 text-xs text-muted">{t.pricing.flexNote}</div>
                </button>

                <button
                  type="button"
                  onClick={() => setCycle('annual')}
                  className={`rounded-2xl border p-5 text-left transition-all ${
                    cycle === 'annual'
                      ? 'border-2 border-ink bg-canvas shadow-editorial'
                      : 'border-ink/12 bg-ivory hover:border-ink/30'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-ink">{t.pricing.annualLabel}</span>
                    <span className="rounded-full bg-vermilion px-2.5 py-0.5 text-[11px] font-semibold text-ivory">
                      {t.pricing.annualSaveBadge}
                    </span>
                  </div>
                  <div className="mt-3 flex items-baseline gap-1.5">
                    <span className="font-display text-3xl font-bold text-ink tabular-nums-clean">
                      ¥{std.annual.price.toLocaleString()}
                    </span>
                    <span className="text-xs text-muted">{t.pricing.perYear}</span>
                    <span className="ml-2 font-mono text-xs text-subtle line-through">
                      ¥{std.annual.originalPrice.toLocaleString()}
                    </span>
                  </div>
                  <div className="mt-2 font-mono text-xs font-medium text-vermilion">
                    {t.pricing.approxMonthlyPrefix}
                    {std.annual.perMonthApprox}
                    {t.pricing.approxMonthlySuffix}
                  </div>
                </button>
              </div>
            </div>

            <div className="editorial-card p-6 sm:p-7 space-y-4">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-subtle">
                {t.orderPage.step3Title}
              </h2>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border border-vermilion/25 bg-vermilion-soft/45 p-4">
                <div className="flex items-start gap-3">
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-vermilion" />
                  <div>
                    <div className="text-sm font-bold text-ink">{t.orderPage.dedicatedIpTitle}</div>
                    <p className="mt-1 text-xs leading-relaxed text-muted">
                      {t.orderPage.dedicatedIpDesc}
                    </p>
                  </div>
                </div>
                <span className="shrink-0 self-start rounded-full bg-jade-soft px-3 py-1 text-xs font-semibold text-jade">
                  {t.orderPage.dedicatedIpIncluded}
                </span>
              </div>

              <label className="flex cursor-pointer items-start justify-between gap-4 rounded-2xl border border-ink/10 bg-canvas/70 p-4">
                <div>
                  <div className="text-sm font-semibold text-ink">{t.orderPage.p2pToggleTitle}</div>
                  <div className="mt-1 text-xs leading-relaxed text-muted">
                    {t.orderPage.p2pToggleDesc}
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={p2p}
                  onChange={(e) => setP2p(e.target.checked)}
                  className="mt-1 h-4 w-4 accent-ink"
                />
              </label>
            </div>

            <div className="editorial-card p-6 sm:p-7">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-subtle">
                {t.orderPage.step4Title}
              </h2>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {siteConfig.preinstallTools.map((tool) => {
                  const active = selectedTools.includes(tool.id)
                  return (
                    <button
                      key={tool.id}
                      type="button"
                      onClick={() => toggleTool(tool.id)}
                      className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition-all ${
                        active
                          ? 'border-ink bg-ink text-ivory'
                          : 'border-ink/12 bg-canvas text-ink hover:border-ink/35'
                      }`}
                    >
                      <span
                        className={`flex h-4 w-4 items-center justify-center rounded-full ${
                          active ? 'bg-vermilion text-ivory' : 'bg-sand text-subtle'
                        }`}
                      >
                        <Check className="h-2.5 w-2.5" />
                      </span>
                      {tool.name}
                    </button>
                  )
                })}
              </div>
            </div>
          </div>

          <aside className="lg:sticky lg:top-24 lg:col-span-4 space-y-4">
            <div className="rounded-[28px] border-2 border-ink bg-ivory p-6 sm:p-7 shadow-editorial-lg">
              <h2 className="font-display text-xl font-bold text-ink">{t.orderPage.summaryTitle}</h2>

              <dl className="mt-5 space-y-3 border-b border-ink/[0.08] pb-5 text-sm">
                <div className="flex justify-between gap-3">
                  <dt className="text-subtle">{t.orderPage.summaryMachine}</dt>
                  <dd className="font-medium text-ink text-right">Mac mini M4 (16G / 256G)</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-subtle">{t.orderPage.summaryIp}</dt>
                  <dd className="font-semibold text-vermilion text-right">{t.operations.networkValue}</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-subtle">{t.orderPage.summaryCycle}</dt>
                  <dd className="font-medium text-ink text-right">
                    {cycle === 'monthly' ? t.pricing.monthlyLabel : t.pricing.annualLabel}
                  </dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-subtle">{t.orderPage.summaryTools}</dt>
                  <dd className="text-xs font-medium text-ink text-right">
                    {selectedTools.length > 0
                      ? selectedTools
                          .map((id) => siteConfig.preinstallTools.find((x) => x.id === id)?.name)
                          .join(', ')
                      : t.orderPage.summaryToolsNone}
                  </dd>
                </div>
              </dl>

              <div className="mt-5 flex items-baseline justify-between">
                <span className="text-sm font-medium text-muted">{t.orderPage.summaryTotal}</span>
                <div className="text-right">
                  <span className="mr-2 font-mono text-xs text-subtle line-through">
                    ¥{origPrice.toLocaleString()}
                  </span>
                  <span className="font-display text-3xl font-bold text-ink tabular-nums-clean">
                    ¥{price.toLocaleString()}
                  </span>
                </div>
              </div>

              {submitted ? (
                <div className="mt-6 rounded-2xl border border-jade/25 bg-jade-soft p-4">
                  <div className="flex items-center gap-2 text-sm font-bold text-jade">
                    <CheckCircle2 className="h-4 w-4" />
                    {t.orderPage.checkoutSuccessTitle}
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-ink/80">
                    {t.orderPage.checkoutSuccessDesc}
                  </p>
                  <Link to="/dashboard" className="btn-primary mt-4 w-full text-xs">
                    {t.orderPage.goToDashboard}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={handleCheckout}
                  className="btn-primary mt-6 w-full py-3.5 text-sm"
                >
                  {t.orderPage.checkoutBtn}
                  <ArrowRight className="h-4 w-4" />
                </button>
              )}

              <p className="mt-3 text-center text-[11px] text-subtle">{t.common.demoModeNote}</p>
            </div>

            <button
              type="button"
              onClick={openContact}
              className="flex w-full items-center justify-between gap-3 rounded-2xl border border-ink/10 bg-ivory px-4 py-3.5 text-left text-xs transition-colors hover:border-vermilion/40"
            >
              <span className="flex items-center gap-2 font-medium text-ink">
                <MessageSquare className="h-4 w-4 text-vermilion" />
                {t.orderPage.customAccountBanner}
              </span>
              <span className="font-mono text-vermilion">→</span>
            </button>
          </aside>
        </div>
      </div>
    </div>
  )
}

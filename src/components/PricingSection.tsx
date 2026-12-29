import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Check, ArrowRight, Sparkles, MessageSquare, Cpu } from 'lucide-react'
import { useI18n } from '../i18n/LanguageContext'
import { useAppState } from '../context/AppStateContext'
import { siteConfig } from '../config/siteConfig'

export function PricingSection({ showHeader = true }: { showHeader?: boolean }) {
  const { t } = useI18n()
  const { openContact, openWaitlist } = useAppState()
  const [cycle, setCycle] = useState<'monthly' | 'annual'>('annual')
  const [selectedTools, setSelectedTools] = useState<string[]>(['homebrew', 'xcode-clt'])

  const std = siteConfig.pricing.standard
  const activePrice = cycle === 'monthly' ? std.monthly.price : std.annual.price
  const origPrice = cycle === 'monthly' ? std.monthly.originalPrice : std.annual.originalPrice

  const toggleTool = (id: string) => {
    setSelectedTools((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  const orderUrl = `/order?cycle=${cycle}&tools=${encodeURIComponent(selectedTools.join(','))}`

  return (
    <section id="plans" className="scroll-mt-20">
      {showHeader && (
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <span className="section-kicker">{t.pricing.kicker}</span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              {t.pricing.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted">{t.pricing.subtitle}</p>
          </div>

          <div
            role="radiogroup"
            aria-label="Billing cycle"
            className="inline-flex self-start rounded-full border border-ink/12 bg-ivory p-1.5 shadow-editorial"
          >
            <button
              type="button"
              role="radio"
              aria-checked={cycle === 'monthly'}
              onClick={() => setCycle('monthly')}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-medium transition-all ${
                cycle === 'monthly'
                  ? 'bg-ink text-ivory shadow-sm'
                  : 'text-muted hover:text-ink'
              }`}
            >
              <span>{t.pricing.monthlyLabel}</span>
            </button>
            <button
              type="button"
              role="radio"
              aria-checked={cycle === 'annual'}
              onClick={() => setCycle('annual')}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-medium transition-all ${
                cycle === 'annual'
                  ? 'bg-ink text-ivory shadow-sm'
                  : 'text-muted hover:text-ink'
              }`}
            >
              <span>{t.pricing.annualLabel}</span>
              <span
                className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                  cycle === 'annual'
                    ? 'bg-vermilion text-ivory'
                    : 'bg-vermilion-soft text-vermilion'
                }`}
              >
                {t.pricing.annualSaveBadge}
              </span>
            </button>
          </div>
        </div>
      )}

      {!showHeader && (
        <div className="mb-8 flex justify-center">
          <div
            role="radiogroup"
            aria-label="Billing cycle"
            className="inline-flex rounded-full border border-ink/12 bg-ivory p-1.5 shadow-editorial"
          >
            <button
              type="button"
              role="radio"
              aria-checked={cycle === 'monthly'}
              onClick={() => setCycle('monthly')}
              className={`rounded-full px-6 py-2.5 text-sm font-medium transition-all ${
                cycle === 'monthly' ? 'bg-ink text-ivory shadow-sm' : 'text-muted hover:text-ink'
              }`}
            >
              {t.pricing.monthlyLabel}
            </button>
            <button
              type="button"
              role="radio"
              aria-checked={cycle === 'annual'}
              onClick={() => setCycle('annual')}
              className={`inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-medium transition-all ${
                cycle === 'annual' ? 'bg-ink text-ivory shadow-sm' : 'text-muted hover:text-ink'
              }`}
            >
              <span>{t.pricing.annualLabel}</span>
              <span
                className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                  cycle === 'annual'
                    ? 'bg-vermilion text-ivory'
                    : 'bg-vermilion-soft text-vermilion'
                }`}
              >
                {t.pricing.annualSaveBadge}
              </span>
            </button>
          </div>
        </div>
      )}

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="relative flex flex-col justify-between rounded-[30px] border-2 border-ink bg-ivory p-7 sm:p-9 shadow-editorial-lg lg:col-span-7">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-vermilion">
                {t.pricing.standard.eyebrow}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-jade-soft px-3 py-1 text-xs font-semibold text-jade">
                <span className="h-1.5 w-1.5 rounded-full bg-jade animate-pulse-soft" />
                {t.pricing.standard.badge}
              </span>
            </div>

            <div className="mt-4 flex flex-wrap items-baseline justify-between gap-4">
              <div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-ink">
                  Mac mini M4 · {t.pricing.standard.name}
                </h3>
                <p className="mt-1 text-sm text-muted">{t.pricing.standard.deliveryNote}</p>
              </div>
              <span className="rounded-full bg-vermilion-soft px-3 py-1 text-xs font-semibold text-vermilion">
                {cycle === 'monthly' ? t.pricing.monthlySaveBadge : t.pricing.annualSaveBadge}
              </span>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-xl border border-ink/10 bg-canvas px-3 py-1.5 font-mono text-xs font-semibold text-ink">
                <Cpu className="h-3.5 w-3.5 text-vermilion" />
                {std.chip} ({std.cpuGpu})
              </span>
              <span className="rounded-xl border border-ink/10 bg-canvas px-3 py-1.5 font-mono text-xs font-semibold text-ink">
                {std.memory}
              </span>
              <span className="rounded-xl border border-ink/10 bg-canvas px-3 py-1.5 font-mono text-xs font-semibold text-ink">
                {std.storage}
              </span>
            </div>

            <div className="mt-6 rounded-2xl border border-ink/[0.08] bg-canvas/85 p-5">
              <div className="flex flex-wrap items-baseline gap-2">
                <span className="font-display text-2xl font-bold text-ink">
                  {siteConfig.pricing.currencySymbol}
                </span>
                <span className="font-display text-5xl sm:text-6xl font-bold tracking-tight text-ink tabular-nums-clean">
                  {activePrice.toLocaleString()}
                </span>
                <span className="text-base font-medium text-muted">
                  {cycle === 'monthly' ? t.pricing.perMonth : t.pricing.perYear}
                </span>
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-ink/[0.08] pt-3 text-xs">
                <div className="flex items-center gap-2 text-subtle">
                  <span>{t.pricing.originalLabel}</span>
                  <span className="font-mono text-sm line-through decoration-vermilion/80">
                    ¥{origPrice.toLocaleString()}
                    {cycle === 'monthly' ? t.pricing.perMonth : t.pricing.perYear}
                  </span>
                </div>
                {cycle === 'annual' ? (
                  <span className="rounded-lg bg-vermilion-soft px-2.5 py-1 font-mono font-semibold text-vermilion">
                    {t.pricing.approxMonthlyPrefix}
                    {std.annual.perMonthApprox}
                    {t.pricing.approxMonthlySuffix}
                  </span>
                ) : (
                  <span className="text-muted">{t.pricing.flexNote}</span>
                )}
              </div>
            </div>

            <ul className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {t.pricing.standard.features.map((feat) => (
                <li key={feat} className="flex items-start gap-2.5 text-sm text-ink">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-jade-soft text-jade">
                    <Check className="h-3 w-3" />
                  </span>
                  <span className="leading-snug">{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link to={orderUrl} className="btn-primary flex-1 py-3.5 text-sm">
              {t.pricing.standard.cta}
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/pricing" className="btn-secondary py-3.5 text-sm">
              {t.pricing.standard.detailsLink}
            </Link>
          </div>
        </div>

        <div className="relative flex flex-col justify-between rounded-[30px] border border-ink/12 bg-sand/55 p-7 sm:p-9 lg:col-span-5">
          <div>
            <div className="flex items-center justify-between gap-3">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-subtle">
                {t.pricing.pro.eyebrow}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-vermilion/30 bg-vermilion-soft px-3 py-1 text-xs font-semibold text-vermilion">
                <span className="h-1.5 w-1.5 rounded-full bg-vermilion" />
                {t.pricing.pro.badge}
              </span>
            </div>

            <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-ink">
              Mac mini M4 Pro · {t.pricing.pro.name}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{t.pricing.pro.desc}</p>

            <div
              className="mt-6 rounded-2xl border border-vermilion/25 p-5"
              style={{
                background:
                  'repeating-linear-gradient(-45deg, rgba(200,75,49,0.06), rgba(200,75,49,0.06) 8px, rgba(252,251,247,0.75) 8px, rgba(252,251,247,0.75) 16px)',
              }}
            >
              <div className="flex items-baseline justify-between gap-2">
                <span className="font-display text-2xl font-bold text-vermilion">
                  {t.pricing.pro.soldOutTitle}
                </span>
                <span className="font-mono text-xs font-semibold tracking-widest text-vermilion/80">
                  SOLD OUT
                </span>
              </div>
              <div className="mt-2 font-mono text-xs text-muted">{t.pricing.pro.soldOutSub}</div>
            </div>

            <ul className="mt-6 space-y-3">
              {t.pricing.pro.features.map((feat) => (
                <li key={feat} className="flex items-start gap-2.5 text-sm text-muted">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-ink/40" />
                  <span className="leading-snug">{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8">
            <button
              type="button"
              onClick={openWaitlist}
              className="btn-secondary w-full py-3.5 text-sm border-ink/20 bg-ivory"
            >
              {t.pricing.pro.cta}
            </button>
          </div>
        </div>
      </div>

      <div className="mt-5 flex flex-col items-start justify-between gap-3 rounded-2xl border border-ink/[0.08] bg-ivory/90 px-5 py-3.5 sm:flex-row sm:items-center">
        <div className="flex items-center gap-2.5 text-xs sm:text-sm text-muted">
          <MessageSquare className="h-4 w-4 shrink-0 text-vermilion" />
          <span>
            <strong className="font-semibold text-ink">{t.pricing.customCalloutBody}</strong>
            <span className="mx-2 text-subtle">·</span>
            <span>{t.pricing.customCalloutTitle}</span>
          </span>
        </div>
        <button
          type="button"
          onClick={openContact}
          className="shrink-0 font-mono text-xs font-semibold text-vermilion hover:underline"
        >
          {t.common.contactSupport} →
        </button>
      </div>

      <div className="mt-6 rounded-[26px] border border-ink/[0.08] bg-ivory p-6 sm:p-7">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.18em] text-subtle">
              <Sparkles className="h-3.5 w-3.5 text-vermilion" />
              PRE-INSTALLED TOOLCHAIN
            </div>
            <h3 className="mt-1 font-display text-lg font-bold text-ink">{t.pricing.toolsTitle}</h3>
            <p className="mt-0.5 text-sm text-muted">{t.pricing.toolsSubtitle}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {siteConfig.preinstallTools.map((tool) => {
              const active = selectedTools.includes(tool.id)
              return (
                <button
                  key={tool.id}
                  type="button"
                  onClick={() => toggleTool(tool.id)}
                  className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-medium transition-all ${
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
    </section>
  )
}

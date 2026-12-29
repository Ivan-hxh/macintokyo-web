import { useI18n } from '../i18n/LanguageContext'
import { PricingSection } from '../components/PricingSection'

export function PricingPage() {
  const { t } = useI18n()

  return (
    <div className="py-16 sm:py-20">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="section-kicker">{t.pricing.kicker}</span>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">
            {t.pricing.title}
          </h1>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-muted">
            {t.pricing.subtitle}
          </p>
        </div>

        <div className="mt-10">
          <PricingSection showHeader={false} />
        </div>

        <div className="mt-20">
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-ink">
            {t.pricing.includedTitle}
          </h2>
          <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {t.pricing.includedItems.map((item, idx) => (
              <div key={item.title} className="editorial-card p-6">
                <div className="font-mono text-[11px] font-semibold tracking-widest text-vermilion">
                  0{idx + 1}
                </div>
                <h3 className="mt-3 font-display text-lg font-bold text-ink">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-20 rounded-[32px] border border-ink/10 bg-ivory p-7 sm:p-10 shadow-editorial">
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-ink">
            {t.pricing.billingRulesTitle}
          </h2>
          <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-2">
            {t.pricing.billingRules.map((rule) => (
              <div
                key={rule.title}
                className="rounded-2xl border border-ink/[0.07] bg-canvas/75 p-5"
              >
                <h3 className="font-display text-base font-bold text-ink">{rule.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{rule.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

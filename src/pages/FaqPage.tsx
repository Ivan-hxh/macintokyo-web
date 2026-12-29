import { useState } from 'react'
import { ChevronDown, MessageSquare } from 'lucide-react'
import { useI18n } from '../i18n/LanguageContext'
import { useAppState } from '../context/AppStateContext'
import type { FaqItem } from '../i18n/types'

type CategoryKey = 'all' | FaqItem['category']

export function FaqPage() {
  const { t } = useI18n()
  const { openContact } = useAppState()
  const [category, setCategory] = useState<CategoryKey>('all')
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const filtered =
    category === 'all' ? t.faq.items : t.faq.items.filter((i) => i.category === category)

  const cats: CategoryKey[] = ['all', 'network', 'hardware', 'billing', 'remote', 'rules']

  return (
    <div className="py-16 sm:py-20">
      <div className="mx-auto max-w-[920px] px-5 sm:px-8">
        <span className="section-kicker">{t.faq.kicker}</span>
        <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">
          {t.faq.title}
        </h1>
        <p className="mt-3 text-base sm:text-lg text-muted">{t.faq.subtitle}</p>

        <div className="mt-8 flex flex-wrap gap-2">
          {cats.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => {
                setCategory(c)
                setOpenIndex(0)
              }}
              className={`rounded-full border px-4 py-2 text-xs font-medium transition-all ${
                category === c
                  ? 'border-ink bg-ink text-ivory'
                  : 'border-ink/12 bg-ivory text-muted hover:border-ink/35 hover:text-ink'
              }`}
            >
              {t.faq.categories[c]}
            </button>
          ))}
        </div>

        <div className="mt-8 space-y-3">
          {filtered.map((item, idx) => {
            const isOpen = openIndex === idx
            return (
              <div
                key={item.q}
                className="overflow-hidden rounded-2xl border border-ink/[0.09] bg-ivory transition-colors hover:border-ink/20"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <div className="flex flex-col gap-1">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-vermilion">
                      {t.faq.categories[item.category]}
                    </span>
                    <span className="font-display text-base font-semibold text-ink">{item.q}</span>
                  </div>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-subtle transition-transform ${
                      isOpen ? 'rotate-180 text-vermilion' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-ink/[0.06] px-6 pb-5 pt-4 text-sm leading-relaxed text-muted">
                    {item.a}
                  </div>
                )}
              </div>
            )
          })}
        </div>

        <div className="mt-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 rounded-3xl border border-ink/10 bg-ivory p-6 sm:p-7">
          <div className="flex items-start gap-3">
            <MessageSquare className="mt-0.5 h-5 w-5 shrink-0 text-vermilion" />
            <div>
              <div className="text-sm font-bold text-ink">{t.common.customAccountNote}</div>
              <div className="mt-1 text-xs text-muted">{t.pricing.customCalloutTitle}</div>
            </div>
          </div>
          <button type="button" onClick={openContact} className="btn-primary shrink-0">
            {t.common.contactSupport}
          </button>
        </div>
      </div>
    </div>
  )
}

import { Link, useParams } from 'react-router-dom'
import { ArrowRight, Check, AlertCircle, ShieldCheck } from 'lucide-react'
import { useI18n } from '../i18n/LanguageContext'

export function UseCasePage() {
  const { slug } = useParams()
  const { t } = useI18n()

  const active = t.useCases.find((u) => u.slug === slug) ?? t.useCases[0]

  return (
    <div className="py-14 sm:py-20">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="flex flex-wrap gap-2">
          {t.useCases.map((uc) => (
            <Link
              key={uc.slug}
              to={`/use-cases/${uc.slug}`}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition-all ${
                uc.slug === active.slug
                  ? 'border-ink bg-ink text-ivory'
                  : 'border-ink/12 bg-ivory text-muted hover:border-ink/35 hover:text-ink'
              }`}
            >
              <span className="font-mono text-[10px] opacity-75">{uc.index}</span>
              {uc.shortTitle}
            </Link>
          ))}
        </div>

        <div className="mt-10 rounded-[34px] border border-ink/10 bg-ivory p-8 sm:p-12 shadow-editorial-lg">
          <div className="flex flex-wrap items-center gap-2">
            <span className="section-kicker">USE CASE // {active.index}</span>
            <span className="font-mono text-xs text-subtle">· {active.subtitle}</span>
          </div>
          <h1 className="mt-4 max-w-3xl font-display text-3xl font-bold tracking-tight text-ink sm:text-5xl leading-[1.12]">
            {active.heroHeadline}
          </h1>
          <p className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-muted">
            {active.heroLead}
          </p>

          <div className="mt-7 flex flex-wrap gap-2">
            {active.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-vermilion-soft px-3.5 py-1.5 text-xs font-semibold text-vermilion"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/order" className="btn-primary">
              {t.hero.ctaPrimary}
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/residential-ip" className="btn-secondary">
              {t.nav.residentialIp}
            </Link>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-[28px] border border-ink/10 bg-sand/45 p-7 sm:p-8">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-subtle">
              <AlertCircle className="h-4 w-4 text-vermilion" />
              CHALLENGES
            </div>
            <div className="mt-5 space-y-5">
              {active.painPoints.map((p) => (
                <div key={p.title} className="rounded-2xl border border-ink/[0.08] bg-ivory/80 p-5">
                  <h2 className="font-display text-lg font-bold text-ink">{p.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{p.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[28px] border border-ink bg-ivory p-7 sm:p-8 shadow-editorial">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-jade">
              <ShieldCheck className="h-4 w-4 text-jade" />
              MACINTOKYO ARCHITECTURE
            </div>
            <div className="mt-5 space-y-5">
              {active.solutions.map((s) => (
                <div key={s.title} className="rounded-2xl border border-jade/20 bg-canvas p-5">
                  <h2 className="font-display text-lg font-bold text-ink">{s.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 rounded-[28px] border border-ink/10 bg-ivory p-7 sm:p-8">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {active.checklist.map((item) => (
              <div
                key={item}
                className="flex items-start gap-3 rounded-2xl border border-ink/[0.07] bg-canvas/70 p-4 text-sm font-medium text-ink"
              >
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-jade-soft text-jade">
                  <Check className="h-3 w-3" />
                </span>
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

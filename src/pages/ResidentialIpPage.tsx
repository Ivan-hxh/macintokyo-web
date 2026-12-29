import { Link } from 'react-router-dom'
import { ArrowRight, Check } from 'lucide-react'
import { useI18n } from '../i18n/LanguageContext'
import {
  ResidentialRiskInspector,
  TokyoResidentialDiagram,
} from '../components/EditorialVisuals'

export function ResidentialIpPage() {
  const { t } = useI18n()

  return (
    <div className="py-16 sm:py-20">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="max-w-3xl">
          <span className="section-kicker">{t.residential.kicker}</span>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl leading-[1.1]">
            {t.residential.title}
          </h1>
          <p className="mt-5 text-base sm:text-lg leading-relaxed text-muted">
            {t.residential.subtitle}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link to="/order" className="btn-primary">
              {t.hero.ctaPrimary}
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/pricing" className="btn-secondary">
              {t.nav.pricing}
            </Link>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {t.residential.stats.map((stat, idx) => (
            <div key={stat.label} className="editorial-card p-6">
              <div className="font-mono text-[10px] tracking-widest text-vermilion">
                SPEC // 0{idx + 1}
              </div>
              <div className="mt-4 font-display text-3xl font-bold text-ink">{stat.value}</div>
              <div className="mt-1.5 text-sm font-semibold text-ink">{stat.label}</div>
              <p className="mt-1 text-xs leading-relaxed text-muted">{stat.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-10">
          <TokyoResidentialDiagram />
        </div>

        <div className="mt-10">
          <ResidentialRiskInspector />
        </div>

        <div className="mt-10 overflow-hidden rounded-[28px] border border-ink/10 bg-ivory shadow-editorial">
          <div className="border-b border-ink/[0.08] px-6 py-5">
            <h2 className="font-display text-xl font-bold text-ink">{t.residential.labTitle}</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-ink/[0.08] bg-canvas/70 text-xs font-semibold text-subtle">
                  <th className="px-6 py-4">{t.residential.compareCols[0]}</th>
                  <th className="bg-vermilion-soft/60 px-6 py-4 text-vermilion">
                    {t.residential.compareCols[1]}
                  </th>
                  <th className="px-6 py-4">{t.residential.compareCols[2]}</th>
                  <th className="px-6 py-4">{t.residential.compareCols[3]}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink/[0.07]">
                {t.residential.compareRows.map((row) => (
                  <tr key={row.dimension}>
                    <td className="px-6 py-4 font-semibold text-ink">{row.dimension}</td>
                    <td className="bg-vermilion-soft/25 px-6 py-4 font-medium text-ink">
                      <span className="inline-flex items-start gap-2">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-jade" />
                        <span>{row.ours}</span>
                      </span>
                    </td>
                    <td className="px-6 py-4 text-muted">{row.datacenter}</td>
                    <td className="px-6 py-4 text-muted">{row.proxy}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}

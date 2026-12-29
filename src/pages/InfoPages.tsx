import { Link } from 'react-router-dom'
import { CheckCircle2, Printer, ArrowRight, MessageSquare } from 'lucide-react'
import { useI18n } from '../i18n/LanguageContext'
import { useAppState } from '../context/AppStateContext'
import { TokyoResidentialDiagram } from '../components/EditorialVisuals'

export function AboutPage() {
  const { t } = useI18n()
  return (
    <div className="py-16 sm:py-20">
      <div className="mx-auto max-w-[1100px] px-5 sm:px-8">
        <div className="max-w-3xl">
          <span className="section-kicker">{t.aboutPage.kicker}</span>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl leading-[1.12]">
            {t.aboutPage.title}
          </h1>
          <p className="mt-5 text-base sm:text-lg leading-relaxed text-muted">
            {t.aboutPage.subtitle}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
          {t.aboutPage.principles.map((p) => (
            <div key={p.index} className="editorial-card p-7">
              <span className="font-mono text-xs font-semibold tracking-widest text-vermilion">
                {p.index}
              </span>
              <h2 className="mt-3 font-display text-xl font-bold text-ink">{p.title}</h2>
              <p className="mt-2.5 text-sm leading-relaxed text-muted">{p.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-12">
          <TokyoResidentialDiagram />
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          <Link to="/order" className="btn-primary">
            {t.hero.ctaPrimary}
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link to="/residential-ip" className="btn-secondary">
            {t.nav.residentialIp}
          </Link>
        </div>
      </div>
    </div>
  )
}

export function StatusPage() {
  const { t } = useI18n()
  const { openContact } = useAppState()

  return (
    <div className="py-16 sm:py-20">
      <div className="mx-auto max-w-[920px] px-5 sm:px-8">
        <span className="section-kicker">{t.statusPage.kicker}</span>
        <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">
          {t.statusPage.title}
        </h1>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-jade/25 bg-jade-soft p-6">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="h-6 w-6 text-jade" />
            <span className="font-display text-lg font-bold text-ink">
              {t.statusPage.allOperational}
            </span>
          </div>
          <span className="font-mono text-xs font-medium text-jade">
            {t.statusPage.updatedLabel}
          </span>
        </div>

        <div className="mt-8 space-y-3">
          {t.statusPage.nodes.map((node) => (
            <div
              key={node.name}
              className="editorial-card flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-5"
            >
              <div>
                <div className="font-display text-base font-bold text-ink">{node.name}</div>
                <div className="mt-0.5 font-mono text-xs text-subtle">{node.region}</div>
              </div>
              <div className="flex items-center gap-4">
                <span className="font-mono text-xs text-muted">{node.uptime}</span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-jade-soft px-3 py-1 text-xs font-semibold text-jade">
                  <span className="h-1.5 w-1.5 rounded-full bg-jade" />
                  {node.status}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 rounded-3xl border border-ink/10 bg-ivory p-6">
          <div className="flex items-start gap-3">
            <MessageSquare className="mt-0.5 h-5 w-5 text-vermilion shrink-0" />
            <div>
              <h2 className="font-display text-base font-bold text-ink">{t.statusPage.reportTitle}</h2>
              <p className="mt-1 text-xs leading-relaxed text-muted">{t.statusPage.reportDesc}</p>
            </div>
          </div>
          <button type="button" onClick={openContact} className="btn-secondary shrink-0">
            {t.common.contactSupport}
          </button>
        </div>
      </div>
    </div>
  )
}

function LegalDoc({ type }: { type: 'privacy' | 'terms' }) {
  const { t } = useI18n()
  const title = type === 'privacy' ? t.legal.privacyTitle : t.legal.termsTitle
  const sections = type === 'privacy' ? t.legal.privacySections : t.legal.termsSections

  return (
    <div className="py-16 sm:py-20">
      <div className="mx-auto max-w-[820px] px-5 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="section-kicker">LEGAL // MACINTOKYO</span>
            <h1 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-ink">
              {title}
            </h1>
            <p className="mt-2 font-mono text-xs text-subtle">{t.legal.updatedDate}</p>
          </div>
          <button
            type="button"
            onClick={() => window.print()}
            className="btn-secondary text-xs"
          >
            <Printer className="h-3.5 w-3.5" />
            {t.legal.printBtn}
          </button>
        </div>

        <div className="mt-10 space-y-6 rounded-[30px] border border-ink/10 bg-ivory p-7 sm:p-10 shadow-editorial">
          {sections.map((sec) => (
            <section key={sec.title}>
              <h2 className="font-display text-lg font-bold text-ink">{sec.title}</h2>
              <p className="mt-2.5 text-sm leading-relaxed text-muted">{sec.body}</p>
            </section>
          ))}
        </div>
      </div>
    </div>
  )
}

export function PrivacyPage() {
  return <LegalDoc type="privacy" />
}

export function TermsPage() {
  return <LegalDoc type="terms" />
}

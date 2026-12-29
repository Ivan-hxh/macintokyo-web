import { useMemo, useState } from 'react'
import { ExternalLink, Laptop, Smartphone, CheckCircle2, AlertTriangle } from 'lucide-react'
import { useI18n } from '../i18n/LanguageContext'

type OsKey = 'macos' | 'windows' | 'linux' | 'ios' | 'android'

function detectOs(): OsKey {
  if (typeof navigator === 'undefined') return 'macos'
  const ua = navigator.userAgent.toLowerCase()
  if (ua.includes('iphone') || ua.includes('ipad')) return 'ios'
  if (ua.includes('android')) return 'android'
  if (ua.includes('win')) return 'windows'
  if (ua.includes('linux')) return 'linux'
  return 'macos'
}

export function HelpPage() {
  const { t } = useI18n()
  const detected = useMemo(() => detectOs(), [])
  const [selectedOs, setSelectedOs] = useState<OsKey>(detected)

  const osTabs: { key: OsKey; label: string; isMobile?: boolean }[] = [
    { key: 'macos', label: 'macOS' },
    { key: 'windows', label: 'Windows' },
    { key: 'linux', label: 'Linux' },
    { key: 'ios', label: 'iOS', isMobile: true },
    { key: 'android', label: 'Android', isMobile: true },
  ]

  const uuSupported = selectedOs !== 'linux'

  return (
    <div className="py-16 sm:py-20">
      <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
        <div className="max-w-2xl">
          <span className="section-kicker">{t.helpPage.kicker}</span>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">
            {t.helpPage.title}
          </h1>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-muted">
            {t.helpPage.subtitle}
          </p>
        </div>

        <section
          id="download"
          className="mt-10 scroll-mt-24 rounded-[32px] border border-ink/10 bg-ivory p-6 sm:p-9 shadow-editorial"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-display text-2xl font-bold text-ink">
                {t.helpPage.downloadSectionTitle}
              </h2>
              <p className="mt-1 font-mono text-xs text-subtle">
                {t.helpPage.osDetected}: {detected.toUpperCase()}
              </p>
            </div>
            <div className="inline-flex flex-wrap gap-1.5 rounded-2xl border border-ink/10 bg-canvas p-1.5">
              {osTabs.map((os) => (
                <button
                  key={os.key}
                  type="button"
                  onClick={() => setSelectedOs(os.key)}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-medium transition-all ${
                    selectedOs === os.key
                      ? 'bg-ink text-ivory'
                      : 'text-muted hover:text-ink'
                  }`}
                >
                  {os.isMobile ? (
                    <Smartphone className="h-3.5 w-3.5" />
                  ) : (
                    <Laptop className="h-3.5 w-3.5" />
                  )}
                  {os.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2">
            <div className="flex flex-col justify-between rounded-2xl border border-ink/10 bg-canvas/75 p-6">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-xl font-bold text-ink">
                    {t.remote.clients[0].name}
                  </h3>
                  <span className="rounded-full bg-vermilion-soft px-2.5 py-0.5 text-[11px] font-semibold text-vermilion">
                    {t.remote.clients[0].badge}
                  </span>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">
                  {t.remote.clients[0].desc}
                </p>
                <div className="mt-4 rounded-xl border border-ink/[0.07] bg-ivory px-3.5 py-2.5 text-xs text-muted">
                  {t.remote.clients[0].tip}
                </div>
              </div>
              <div className="mt-5">
                {uuSupported ? (
                  <a
                    href="https://uuyc.163.com/"
                    target="_blank"
                    rel="noreferrer"
                    className="btn-primary w-full"
                  >
                    UU Remote ({selectedOs.toUpperCase()})
                    <ExternalLink className="h-4 w-4" />
                  </a>
                ) : (
                  <div className="rounded-full border border-ink/15 bg-sand/70 py-3 text-center text-xs font-medium text-muted">
                    Linux → RustDesk
                  </div>
                )}
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-ink/10 bg-canvas/75 p-6">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-xl font-bold text-ink">
                    {t.remote.clients[1].name}
                  </h3>
                  <span className="rounded-full bg-sand px-2.5 py-0.5 text-[11px] font-semibold text-ink">
                    {t.remote.clients[1].badge}
                  </span>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">
                  {t.remote.clients[1].desc}
                </p>
                <div className="mt-4 rounded-xl border border-ink/[0.07] bg-ivory px-3.5 py-2.5 text-xs text-muted">
                  {t.remote.clients[1].tip}
                </div>
              </div>
              <div className="mt-5">
                <a
                  href="https://rustdesk.com/download"
                  target="_blank"
                  rel="noreferrer"
                  className="btn-secondary w-full"
                >
                  RustDesk ({selectedOs.toUpperCase()})
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-14">
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-ink">
            {t.helpPage.guidesTitle}
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
            {t.helpPage.guides.map((g) => {
              const isCritical = g.id === 'no-shutdown' || g.id === 'no-filevault'
              return (
                <article
                  key={g.id}
                  className={`rounded-3xl border p-6 sm:p-7 ${
                    isCritical
                      ? 'border-vermilion/30 bg-vermilion-soft/35'
                      : 'border-ink/[0.08] bg-ivory'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    {isCritical ? (
                      <AlertTriangle className="h-4 w-4 text-vermilion" />
                    ) : (
                      <CheckCircle2 className="h-4 w-4 text-jade" />
                    )}
                    <span
                      className={`font-mono text-[10.5px] font-semibold uppercase tracking-widest ${
                        isCritical ? 'text-vermilion' : 'text-subtle'
                      }`}
                    >
                      {g.tag}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-lg font-bold text-ink">{g.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">{g.content}</p>
                </article>
              )
            })}
          </div>
        </section>
      </div>
    </div>
  )
}

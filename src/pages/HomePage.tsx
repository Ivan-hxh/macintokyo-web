import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  ShieldAlert,
  AlertTriangle,
  Info,
  MonitorSmartphone,
  Terminal,
  Cpu,
  Wifi,
  Zap,
  Lock,
  Calendar,
} from 'lucide-react'
import { useI18n } from '../i18n/LanguageContext'
import {
  HeroHardwareStage,
  ResidentialRiskInspector,
  TokyoResidentialDiagram,
  MachineControlMockup,
} from '../components/EditorialVisuals'
import { PricingSection } from '../components/PricingSection'

export function HomePage() {
  const { t } = useI18n()
  const [activeRemoteTab, setActiveRemoteTab] = useState<'uu' | 'rustdesk'>('uu')
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0)

  const bentoIcons = [Cpu, Wifi, Zap, Lock, Calendar]

  return (
    <div className="relative">
      {/* MODULE 01: SPLIT EDITORIAL HERO */}
      <section className="relative overflow-hidden border-b border-ink/[0.07] bg-editorial-grid">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-canvas/40 via-canvas/75 to-canvas"
        />
        <div className="relative mx-auto max-w-[1240px] px-5 pb-20 pt-12 sm:px-8 sm:pb-24 sm:pt-16 lg:pb-28 lg:pt-20">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-6">
              <a
                href="#plans"
                className="editorial-pill transition-colors hover:border-ink/30"
              >
                <span className="h-2 w-2 rounded-full bg-jade animate-pulse-soft" />
                <span>{t.hero.statusPill}</span>
                <ArrowRight className="h-3.5 w-3.5 text-subtle" />
              </a>

              <div className="mt-6 font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-vermilion">
                {t.hero.kicker}
              </div>

              <h1 className="mt-3 font-display text-4xl font-bold leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-[54px]">
                <span className="block">{t.hero.titleLine1}</span>
                <span className="mt-1 block text-ink">
                  {t.hero.titleLine2}
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-[1.75] text-muted sm:text-[17px]">
                {t.hero.subtitle}
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link to="/order" className="btn-primary px-7 py-3.5 text-sm">
                  {t.hero.ctaPrimary}
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a href="#residential-network" className="btn-secondary px-7 py-3.5 text-sm">
                  {t.hero.ctaSecondary}
                </a>
              </div>

              <div className="mt-9 inline-flex flex-wrap items-center gap-x-5 gap-y-2 rounded-2xl border border-ink/[0.08] bg-ivory/80 px-4 py-3 text-xs text-muted">
                <span>
                  <strong className="font-mono text-sm font-bold text-ink">¥599</strong>
                  {t.pricing.perMonth}
                </span>
                <span className="text-ink/20">|</span>
                <span>
                  <strong className="font-mono text-sm font-bold text-vermilion">¥5,888</strong>
                  {t.pricing.perYear}
                </span>
                <span className="text-ink/20">|</span>
                <span className="text-subtle">{t.common.customAccountNote}</span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <HeroHardwareStage />
            </div>
          </div>
        </div>
      </section>

      {/* MODULE 02: JAPAN RESIDENTIAL IP (NON-DATACENTER) LAB */}
      <section
        id="residential-network"
        className="scroll-mt-20 border-b border-ink/[0.07] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <span className="section-kicker">{t.residential.kicker}</span>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                {t.residential.title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted">
                {t.residential.subtitle}
              </p>
            </div>
            <Link to="/residential-ip" className="btn-secondary shrink-0 self-start lg:self-end">
              {t.residential.cta}
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {t.residential.stats.map((stat, idx) => (
              <div
                key={stat.label}
                className="editorial-card p-6 flex flex-col justify-between"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] tracking-widest text-subtle">
                    0{idx + 1}
                  </span>
                  <span
                    className={`h-2 w-2 rounded-full ${
                      idx < 2 ? 'bg-vermilion' : 'bg-ink/30'
                    }`}
                  />
                </div>
                <div className="mt-5 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                  {stat.value}
                </div>
                <div className="mt-2 text-sm font-semibold text-ink">{stat.label}</div>
                <div className="mt-1 text-xs leading-relaxed text-muted">{stat.desc}</div>
              </div>
            ))}
          </div>

          <div className="mt-8">
            <ResidentialRiskInspector />
          </div>

          <div className="mt-8 overflow-hidden rounded-[28px] border border-ink/10 bg-ivory shadow-editorial">
            <div className="border-b border-ink/[0.08] px-6 py-5">
              <h3 className="font-display text-lg font-bold text-ink">
                {t.residential.labTitle}
              </h3>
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
                    <tr key={row.dimension} className="hover:bg-canvas/40">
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
      </section>

      {/* MODULE 03: ASYMMETRIC BENTO GRID */}
      <section className="border-b border-ink/[0.07] py-20 sm:py-24">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="section-kicker">{t.bento.kicker}</span>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                {t.bento.title}
              </h2>
            </div>
            <Link
              to="/pricing"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-ink hover:text-vermilion transition-colors"
            >
              {t.bento.linkText}
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-12">
            <div className="editorial-card-hover flex flex-col justify-between p-7 sm:p-8 md:col-span-7">
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.2em] text-subtle">
                    {t.bento.cards[0].tag}
                  </span>
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-canvas border border-ink/[0.08] text-ink">
                    <Cpu className="h-5 w-5" />
                  </div>
                </div>
                <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-ink">
                  {t.bento.cards[0].title}
                </h3>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-muted">
                  {t.bento.cards[0].desc}
                </p>
              </div>
              {t.bento.cards[0].highlight && (
                <div className="mt-7 inline-flex self-start items-center gap-2 rounded-full border border-ink/10 bg-canvas px-4 py-1.5 font-mono text-xs font-semibold text-ink">
                  <span className="h-2 w-2 rounded-full bg-vermilion" />
                  {t.bento.cards[0].highlight}
                </div>
              )}
            </div>

            <div className="editorial-card-hover flex flex-col justify-between border-vermilion/25 bg-gradient-to-br from-ivory to-vermilion-soft/40 p-7 sm:p-8 md:col-span-5">
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.2em] text-vermilion">
                    {t.bento.cards[1].tag}
                  </span>
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-ivory border border-vermilion/20 text-vermilion">
                    <Wifi className="h-5 w-5" />
                  </div>
                </div>
                <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-ink">
                  {t.bento.cards[1].title}
                </h3>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-muted">
                  {t.bento.cards[1].desc}
                </p>
              </div>
              {t.bento.cards[1].highlight && (
                <div className="mt-7 inline-flex self-start items-center gap-2 rounded-full bg-vermilion px-4 py-1.5 font-mono text-xs font-semibold text-ivory">
                  {t.bento.cards[1].highlight}
                </div>
              )}
            </div>

            <div className="editorial-card-hover p-7 sm:p-8 md:col-span-5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.2em] text-subtle">
                  {t.bento.cards[2].tag}
                </span>
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-canvas border border-ink/[0.08] text-ink">
                  <Zap className="h-5 w-5" />
                </div>
              </div>
              <h3 className="mt-5 font-display text-xl font-bold text-ink">
                {t.bento.cards[2].title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted">
                {t.bento.cards[2].desc}
              </p>
              {t.bento.cards[2].steps && (
                <div className="mt-6 space-y-2">
                  {t.bento.cards[2].steps.map((s, idx) => (
                    <div
                      key={s}
                      className="flex items-center gap-3 rounded-xl border border-ink/[0.07] bg-canvas/80 px-3.5 py-2 text-xs font-medium text-ink"
                    >
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-ink font-mono text-[10px] text-ivory">
                        {idx + 1}
                      </span>
                      {s}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:col-span-7">
              {[t.bento.cards[3], t.bento.cards[4]].map((card, i) => {
                const Icon = bentoIcons[i + 3]
                return (
                  <div
                    key={card.tag}
                    className="editorial-card-hover flex flex-col justify-between p-7"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.2em] text-subtle">
                          {card.tag}
                        </span>
                        <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-canvas border border-ink/[0.08] text-ink">
                          <Icon className="h-5 w-5" />
                        </div>
                      </div>
                      <h3 className="mt-5 font-display text-xl font-bold text-ink">
                        {card.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-muted">{card.desc}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* MODULE 04: 4 HIGH-VALUE USE CASES */}
      <section className="border-b border-ink/[0.07] bg-ivory/45 py-20 sm:py-24">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <div className="max-w-2xl">
            <span className="section-kicker">{t.useCasesSection.kicker}</span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              {t.useCasesSection.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted">
              {t.useCasesSection.subtitle}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
            {t.useCases.map((uc) => (
              <Link
                key={uc.slug}
                to={`/use-cases/${uc.slug}`}
                className="group editorial-card-hover flex flex-col justify-between p-7 sm:p-8"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold tracking-widest text-vermilion">
                      {uc.index}
                    </span>
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-ink/10 bg-canvas text-ink transition-all group-hover:bg-ink group-hover:text-ivory">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-xl sm:text-2xl font-bold tracking-tight text-ink">
                    {uc.title}
                  </h3>
                  <div className="mt-1.5 font-mono text-xs text-subtle">{uc.subtitle}</div>
                  <p className="mt-4 text-sm leading-relaxed text-muted">{uc.summary}</p>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-ink/[0.07] pt-5">
                  <div className="flex flex-wrap gap-1.5">
                    {uc.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-canvas px-2.5 py-1 text-[11px] font-medium text-ink"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span className="text-xs font-semibold text-vermilion">
                    {t.useCasesSection.viewDetail} →
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <p className="mt-6 text-center text-xs text-subtle">{t.useCasesSection.allWorkNote}</p>
        </div>
      </section>

      {/* MODULE 05: HOW IT WORKS */}
      <section id="how" className="scroll-mt-20 border-b border-ink/[0.07] py-20 sm:py-24">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <div className="max-w-2xl">
            <span className="section-kicker">{t.howItWorks.kicker}</span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              {t.howItWorks.title}
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {t.howItWorks.steps.map((item) => (
              <div key={item.step} className="editorial-card relative p-7">
                <div className="font-mono text-4xl font-bold tracking-tight text-ink/15">
                  {item.step}
                </div>
                <h3 className="mt-4 font-display text-xl font-bold text-ink">{item.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MODULE 06: REMOTE ACCESS */}
      <section id="connect" className="scroll-mt-20 border-b border-ink/[0.07] py-20 sm:py-24">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <span className="section-kicker">{t.remote.kicker}</span>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                {t.remote.title}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-muted">{t.remote.subtitle}</p>
            </div>
            <Link to="/help#download" className="btn-secondary self-start lg:self-end">
              <MonitorSmartphone className="h-4 w-4" />
              {t.remote.downloadLink}
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {t.remote.clients.map((client) => {
              const selected = activeRemoteTab === client.id
              return (
                <div
                  key={client.id}
                  onClick={() => setActiveRemoteTab(client.id)}
                  className={`cursor-pointer rounded-[28px] border p-7 sm:p-8 transition-all ${
                    selected
                      ? 'border-ink bg-ivory shadow-editorial-lg'
                      : 'border-ink/10 bg-ivory/70 hover:border-ink/25'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-display text-2xl font-bold text-ink">{client.name}</span>
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        client.id === 'uu'
                          ? 'bg-vermilion-soft text-vermilion'
                          : 'bg-sand text-ink'
                      }`}
                    >
                      {client.badge}
                    </span>
                  </div>
                  <div className="mt-2 font-mono text-xs text-subtle">{client.tagline}</div>
                  <p className="mt-4 text-sm leading-relaxed text-muted">{client.desc}</p>

                  <ul className="mt-5 space-y-2">
                    {client.specs.map((spec) => (
                      <li key={spec} className="flex items-center gap-2.5 text-sm text-ink">
                        <Check className="h-4 w-4 shrink-0 text-jade" />
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 rounded-2xl border border-ink/[0.08] bg-canvas/85 px-4 py-3 text-xs leading-relaxed text-muted">
                    {client.tip}
                  </div>
                </div>
              )
            })}
          </div>

          <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-ink/[0.08] bg-ivory px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-canvas border border-ink/10 text-ink">
                <Terminal className="h-4 w-4" />
              </div>
              <div>
                <div className="text-sm font-semibold text-ink">{t.remote.bonusBannerTitle}</div>
                <div className="text-xs text-muted">{t.remote.bonusBannerDesc}</div>
              </div>
            </div>
            <Link to="/help" className="shrink-0 font-mono text-xs font-semibold text-ink hover:text-vermilion">
              {t.nav.help} →
            </Link>
          </div>
        </div>
      </section>

      {/* MODULE 07: DUAL-TIER PRICING */}
      <div className="border-b border-ink/[0.07] bg-ivory/40 py-20 sm:py-24">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <PricingSection showHeader />
        </div>
      </div>

      {/* MODULE 08: MANAGED OPERATIONS */}
      <section id="automation" className="scroll-mt-20 border-b border-ink/[0.07] py-20 sm:py-24">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <div className="max-w-2xl">
            <span className="section-kicker">{t.operations.kicker}</span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              {t.operations.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted">{t.operations.subtitle}</p>
          </div>

          <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <MachineControlMockup />
            </div>
            <div className="space-y-4 lg:col-span-5">
              {t.operations.pillars.map((p, idx) => (
                <div key={p.title} className="editorial-card p-6">
                  <div className="font-mono text-[11px] font-semibold tracking-widest text-vermilion">
                    0{idx + 1}
                  </div>
                  <h3 className="mt-2 font-display text-lg font-bold text-ink">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{p.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* MODULE 09: SECURITY & ISOLATION */}
      <section
        id="security"
        className="scroll-mt-20 border-b border-ink/[0.07] bg-ink text-ivory py-20 sm:py-24"
      >
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-vermilion">
              {t.security.kicker}
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-4xl lg:text-[42px] leading-[1.15]">
              <span className="block">{t.security.titleLine1}</span>
              <span className="mt-1 block text-ivory/70">{t.security.titleLine2}</span>
            </h2>
            <p className="mt-4 text-base text-ivory/65">{t.security.subtitle}</p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {t.security.items.map((item) => (
              <div
                key={item.index}
                className="rounded-3xl border border-ivory/10 bg-ivory/[0.04] p-7 transition-colors hover:border-ivory/25"
              >
                <span className="font-mono text-xs font-semibold tracking-widest text-vermilion">
                  {item.index}
                </span>
                <h3 className="mt-4 font-display text-lg font-bold text-ivory">{item.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ivory/70">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MODULE 10: TOKYO RESIDENTIAL ENVIRONMENT & GUIDELINES */}
      <section className="border-b border-ink/[0.07] py-20 sm:py-24">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <div className="max-w-2xl">
            <span className="section-kicker">{t.environment.kicker}</span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              {t.environment.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted">{t.environment.subtitle}</p>
          </div>

          <div className="mt-10">
            <TokyoResidentialDiagram />
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
            {t.environment.highlights.map((h) => (
              <div key={h.title} className="editorial-card p-6">
                <h3 className="font-display text-lg font-bold text-ink">{h.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{h.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 rounded-[28px] border border-ink/10 bg-ivory p-6 sm:p-8">
            <h3 className="font-display text-xl font-bold text-ink">
              {t.environment.guidelinesTitle}
            </h3>
            <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
              {t.environment.guidelines.map((g) => {
                const Icon =
                  g.level === 'danger'
                    ? ShieldAlert
                    : g.level === 'warn'
                    ? AlertTriangle
                    : Info
                const colorClass =
                  g.level === 'danger'
                    ? 'border-vermilion/30 bg-vermilion-soft/50 text-vermilion'
                    : g.level === 'warn'
                    ? 'border-amber-500/30 bg-amber-50 text-amber-800'
                    : 'border-ink/10 bg-canvas text-ink'
                return (
                  <div key={g.title} className={`rounded-2xl border p-5 ${colorClass}`}>
                    <Icon className="h-5 w-5" />
                    <div className="mt-3 text-sm font-bold text-ink">{g.title}</div>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted">{g.desc}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* MODULE 11: FAQ */}
      <section id="faq" className="scroll-mt-20 border-b border-ink/[0.07] bg-ivory/45 py-20 sm:py-24">
        <div className="mx-auto max-w-[920px] px-5 sm:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="section-kicker">{t.faq.kicker}</span>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                {t.faq.title}
              </h2>
              <p className="mt-2 text-base text-muted">{t.faq.subtitle}</p>
            </div>
            <Link
              to="/faq"
              className="shrink-0 text-sm font-semibold text-vermilion hover:underline"
            >
              {t.faq.viewAll} →
            </Link>
          </div>

          <div className="mt-9 space-y-3">
            {t.faq.items.slice(0, 8).map((item, idx) => {
              const isOpen = openFaqIdx === idx
              return (
                <div
                  key={item.q}
                  className="overflow-hidden rounded-2xl border border-ink/[0.08] bg-ivory transition-colors hover:border-ink/20"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span className="font-display text-base font-semibold text-ink">{item.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-subtle transition-transform duration-200 ${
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
        </div>
      </section>

      {/* MODULE 12: FINAL EDITORIAL CTA */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <div className="relative overflow-hidden rounded-[36px] border border-ink/12 bg-ivory px-7 py-14 text-center sm:px-14 sm:py-20 shadow-editorial-lg bg-editorial-grid">
            <div className="relative mx-auto max-w-2xl">
              <span className="section-kicker">{t.finalCta.kicker}</span>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-ink sm:text-5xl leading-[1.12]">
                {t.finalCta.title}
              </h2>
              <p className="mt-4 text-base text-muted sm:text-lg">{t.finalCta.subtitle}</p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <Link to="/order" className="btn-primary px-8 py-3.5 text-sm">
                  {t.finalCta.primary}
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link to="/pricing" className="btn-secondary px-8 py-3.5 text-sm">
                  {t.finalCta.secondary}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

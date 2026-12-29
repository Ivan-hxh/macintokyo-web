import { useState } from 'react'
import {
  ShieldCheck,
  AlertTriangle,
  Wifi,
  RefreshCw,
  KeyRound,
  Sparkles,
  Eye,
  EyeOff,
  Check,
  Copy,
  Radio,
  Cpu,
} from 'lucide-react'
import { useI18n } from '../i18n/LanguageContext'
import { siteConfig } from '../config/siteConfig'
import { BrandMark } from './BrandMark'

function MacMiniStudioPlate() {
  return (
    <svg
      viewBox="0 0 800 550"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Apple Mac mini M4 physical bare-metal hardware on Tokyo travertine plinth"
      className="aspect-[16/11] w-full block"
    >
      <defs>
        <linearGradient id="studioBg" x1="0" y1="0" x2="800" y2="550" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#EFEBE2" />
          <stop offset="52%" stopColor="#E6E0D4" />
          <stop offset="100%" stopColor="#DDD6C7" />
        </linearGradient>

        <linearGradient id="sunBeam" x1="120" y1="0" x2="640" y2="480" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FCFBF7" stopOpacity="0.82" />
          <stop offset="55%" stopColor="#FCFBF7" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#FCFBF7" stopOpacity="0" />
        </linearGradient>

        <linearGradient id="plinthTop" x1="160" y1="300" x2="640" y2="430" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2A2A27" />
          <stop offset="50%" stopColor="#1C1C1A" />
          <stop offset="100%" stopColor="#141412" />
        </linearGradient>
        <linearGradient id="plinthFront" x1="150" y1="410" x2="650" y2="410" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#151513" />
          <stop offset="35%" stopColor="#262623" />
          <stop offset="70%" stopColor="#191917" />
          <stop offset="100%" stopColor="#111110" />
        </linearGradient>

        <linearGradient id="macTop" x1="215" y1="155" x2="585" y2="275" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F5F5F4" />
          <stop offset="32%" stopColor="#E5E5E3" />
          <stop offset="72%" stopColor="#D4D4D1" />
          <stop offset="100%" stopColor="#C4C4C0" />
        </linearGradient>

        <linearGradient id="macFront" x1="196" y1="275" x2="604" y2="275" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#B8B8B4" />
          <stop offset="10%" stopColor="#DFDFDC" />
          <stop offset="28%" stopColor="#F4F4F2" />
          <stop offset="52%" stopColor="#D8D8D5" />
          <stop offset="78%" stopColor="#EBEBE8" />
          <stop offset="92%" stopColor="#C7C7C3" />
          <stop offset="100%" stopColor="#A9A9A5" />
        </linearGradient>

        <linearGradient id="macRim" x1="196" y1="230" x2="604" y2="230" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.35" />
          <stop offset="25%" stopColor="#FFFFFF" stopOpacity="0.95" />
          <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.55" />
          <stop offset="80%" stopColor="#FFFFFF" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.3" />
        </linearGradient>

        <radialGradient id="plinthShadow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#161614" stopOpacity="0.34" />
          <stop offset="65%" stopColor="#161614" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#161614" stopOpacity="0" />
        </radialGradient>

        <radialGradient id="ledGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
          <stop offset="40%" stopColor="#E6F4EB" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#15803D" stopOpacity="0" />
        </radialGradient>

        <filter id="softBlur" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="8" />
        </filter>
      </defs>

      <rect width="800" height="550" fill="url(#studioBg)" />

      <g stroke="#161614" strokeOpacity="0.045" strokeWidth="1">
        <line x1="160" y1="0" x2="160" y2="550" />
        <line x1="320" y1="0" x2="320" y2="550" />
        <line x1="480" y1="0" x2="480" y2="550" />
        <line x1="640" y1="0" x2="640" y2="550" />
        <line x1="0" y1="138" x2="800" y2="138" />
        <line x1="0" y1="275" x2="800" y2="275" />
        <line x1="0" y1="412" x2="800" y2="412" />
      </g>

      <polygon points="80,0 360,0 640,550 320,550" fill="url(#sunBeam)" />
      <polygon points="410,0 520,0 780,550 670,550" fill="url(#sunBeam)" opacity="0.55" />

      <path
        d="M555 245 C 625 245, 650 282, 705 282 L 805 282"
        stroke="#272724"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <path
        d="M555 245 C 625 245, 650 282, 705 282 L 805 282"
        stroke="#57534C"
        strokeWidth="1.5"
        strokeDasharray="4 4"
        strokeLinecap="round"
      />
      <rect x="652" y="274" width="22" height="16" rx="4" fill="#C84B31" />
      <rect x="654" y="276" width="18" height="3.5" rx="1.5" fill="#FCFBF7" fillOpacity="0.35" />

      <ellipse cx="400" cy="442" rx="285" ry="38" fill="url(#plinthShadow)" />

      <g>
        <path
          d="M172 340 C172 332 180 326 190 326 L610 326 C620 326 628 332 628 340 L656 394 C658 400 653 406 645 406 L155 406 C147 406 142 400 144 394 Z"
          fill="url(#plinthTop)"
          stroke="#FCFBF7"
          strokeOpacity="0.1"
          strokeWidth="1"
        />
        <path
          d="M144 398 L656 398 L656 420 C656 426 651 430 644 430 L156 430 C149 430 144 426 144 420 Z"
          fill="url(#plinthFront)"
        />
        <line x1="154" y1="398" x2="646" y2="398" stroke="#FCFBF7" strokeOpacity="0.18" strokeWidth="1" />
      </g>

      <ellipse cx="400" cy="364" rx="194" ry="26" fill="#090908" opacity="0.65" filter="url(#softBlur)" />
      <rect x="242" y="346" width="316" height="22" rx="11" fill="#171715" />
      <g stroke="#2F2F2B" strokeWidth="2">
        <line x1="272" y1="357" x2="528" y2="357" strokeDasharray="3 5" />
      </g>

      <g>
        <path
          d="M196 232 L604 232 L604 334 C604 348 592 356 574 356 L226 356 C208 356 196 348 196 334 Z"
          fill="url(#macFront)"
        />

        <path
          d="M234 176 C242 170 255 168 268 168 L532 168 C545 168 558 170 566 176 L601 224 C605 230 601 238 590 238 L210 238 C199 238 195 230 199 224 Z"
          fill="url(#macTop)"
          stroke="url(#macRim)"
          strokeWidth="1.5"
        />

        <ellipse cx="400" cy="202" rx="22" ry="9" fill="#161614" fillOpacity="0.16" />
        <ellipse cx="400" cy="201" rx="20" ry="7.5" fill="#161614" fillOpacity="0.08" />

        <path
          d="M206 344 Q400 354 594 344"
          stroke="#161614"
          strokeOpacity="0.14"
          strokeWidth="2"
          fill="none"
        />

        <g transform="translate(0, 6)">
          <rect x="330" y="302" width="24" height="10" rx="5" fill="#1C1C1A" />
          <rect x="333" y="305.5" width="18" height="3" rx="1.5" fill="#44443F" />
          <rect x="330" y="302" width="24" height="10" rx="5" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="0.75" />

          <rect x="366" y="302" width="24" height="10" rx="5" fill="#1C1C1A" />
          <rect x="369" y="305.5" width="18" height="3" rx="1.5" fill="#44443F" />
          <rect x="366" y="302" width="24" height="10" rx="5" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="0.75" />

          <circle cx="410" cy="307" r="5" fill="#1C1C1A" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="0.75" />
          <circle cx="410" cy="307" r="2.2" fill="#0B0B0A" />
        </g>

        <circle cx="556" cy="313" r="11" fill="url(#ledGlow)" />
        <circle cx="556" cy="313" r="2.6" fill="#FFFFFF" />
      </g>

      <g stroke="#161614" strokeOpacity="0.22" strokeWidth="1" fontFamily="monospace">
        <line x1="196" y1="458" x2="604" y2="458" />
        <line x1="196" y1="452" x2="196" y2="464" />
        <line x1="604" y1="452" x2="604" y2="464" />
      </g>
      <rect x="352" y="447" width="96" height="22" rx="11" fill="#FCFBF7" stroke="#161614" strokeOpacity="0.12" />
      <text
        x="400"
        y="462"
        textAnchor="middle"
        fill="#161614"
        fontSize="10.5"
        fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
        fontWeight="600"
        letterSpacing="1.2"
      >
        127 MM · M4
      </text>
    </svg>
  )
}

export function HeroHardwareStage() {
  const { t } = useI18n()

  return (
    <div className="relative">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 rounded-[40px] bg-gradient-to-br from-vermilion/[0.06] via-transparent to-ink/[0.04] blur-2xl"
      />

      <div className="relative rounded-[32px] border border-ink/10 bg-ivory p-4 sm:p-5 shadow-editorial-lg">
        <div className="mb-3.5 flex items-center justify-between px-1 font-mono text-[10.5px] tracking-[0.18em] text-subtle">
          <span className="inline-flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-vermilion animate-pulse-soft" />
            35.6762° N · 139.6503° E · TOKYO
          </span>
          <span className="hidden sm:inline">RESIDENTIAL NODE // M4</span>
        </div>

        <div className="relative overflow-hidden rounded-[22px] border border-ink/10 bg-sand/70">
          <span className="pointer-events-none absolute left-3 top-3 z-10 h-3 w-3 border-l border-t border-ink/35" />
          <span className="pointer-events-none absolute right-3 top-3 z-10 h-3 w-3 border-r border-t border-ink/35" />
          <span className="pointer-events-none absolute bottom-3 left-3 z-10 h-3 w-3 border-b border-l border-ink/35" />
          <span className="pointer-events-none absolute bottom-3 right-3 z-10 h-3 w-3 border-b border-r border-ink/35" />

          {siteConfig.heroImageUrl ? (
            <img
              src={siteConfig.heroImageUrl}
              alt="Apple Mac mini M4 physical bare-metal hardware"
              className="aspect-[16/11] w-full object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
            />
          ) : (
            <MacMiniStudioPlate />
          )}

          <div className="absolute left-4 top-4 z-10 flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-ink/12 bg-ivory/90 px-3 py-1 font-mono text-[10px] font-semibold tracking-wider text-ink backdrop-blur-md shadow-xs">
              <Cpu className="h-3 w-3 text-vermilion" />
              APPLE M4 · 16GB · 256GB
            </span>
          </div>

          <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between px-4 pb-3 pt-6 font-mono text-[9.5px] font-medium tracking-[0.14em] text-muted">
            <span>{t.hero.hardwareCaptionLeft}</span>
            <span className="hidden sm:inline">{t.hero.hardwareCaptionRight}</span>
          </div>
        </div>

        <div className="mt-4 rounded-2xl border border-ink/[0.08] bg-canvas/90 p-4 sm:p-5">
          <div className="flex items-center justify-between gap-3 border-b border-ink/[0.08] pb-3">
            <div className="flex items-center gap-2 font-mono text-[10.5px] font-semibold tracking-[0.16em] text-ink">
              <Radio className="h-3.5 w-3.5 text-vermilion" />
              {t.hero.diagHeader}
            </div>
            <span className="shrink-0 whitespace-nowrap inline-flex items-center gap-1.5 rounded-full bg-jade-soft px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-jade">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-jade" />
              {t.hero.diagCleanBadge}
            </span>
          </div>

          <dl className="mt-3 space-y-2.5">
            {t.hero.diagRows.map((row) => (
              <div
                key={row.label}
                className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-0.5 sm:gap-4 text-xs"
              >
                <dt className="text-subtle shrink-0">{row.label}</dt>
                <dd
                  className={`font-medium sm:text-right ${
                    row.accent === 'vermilion'
                      ? 'text-vermilion font-semibold'
                      : row.accent === 'jade'
                      ? 'text-jade font-semibold'
                      : 'text-ink'
                  }`}
                >
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="mt-3.5 flex flex-wrap gap-2">
          {t.hero.floatBadges.map((badge, i) => (
            <span
              key={badge}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11.5px] font-medium ${
                i === 0
                  ? 'bg-vermilion-soft text-vermilion border border-vermilion/20'
                  : 'bg-sand/80 text-ink border border-ink/[0.06]'
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  i === 0 ? 'bg-vermilion' : 'bg-ink/50'
                }`}
              />
              {badge}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

export function ResidentialRiskInspector() {
  const { t } = useI18n()
  const [profile, setProfile] = useState<'residential' | 'datacenter' | 'proxy'>('residential')

  const data = t.residential.inspector.metrics[profile]
  const labels = t.residential.inspector.fieldLabels

  const purityScore = profile === 'residential' ? 98 : profile === 'proxy' ? 42 : 19
  const barColor =
    profile === 'residential'
      ? 'bg-jade'
      : profile === 'proxy'
      ? 'bg-amber-500'
      : 'bg-vermilion'
  const badgeStyle =
    profile === 'residential'
      ? 'bg-jade-soft text-jade border-jade/25'
      : profile === 'proxy'
      ? 'bg-amber-100/80 text-amber-800 border-amber-300/60'
      : 'bg-vermilion-soft text-vermilion border-vermilion/25'

  return (
    <div className="editorial-card overflow-hidden p-5 sm:p-7">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <span className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-subtle">
            {t.residential.inspector.switchLabel}
          </span>
          <h3 className="mt-1 font-display text-xl font-bold text-ink">
            {t.residential.inspector.title}
          </h3>
          <p className="mt-1 text-sm text-muted">{t.residential.inspector.subtitle}</p>
        </div>

        <div className="inline-flex flex-wrap gap-1.5 rounded-2xl border border-ink/10 bg-canvas p-1.5">
          {(['residential', 'datacenter', 'proxy'] as const).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setProfile(key)}
              className={`rounded-xl px-3.5 py-2 text-xs font-medium transition-all ${
                profile === key
                  ? key === 'residential'
                    ? 'bg-ink text-ivory shadow-sm'
                    : 'bg-vermilion text-ivory shadow-sm'
                  : 'text-muted hover:text-ink'
              }`}
            >
              {t.residential.tabLabels[key]}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="flex flex-col justify-between rounded-2xl border border-ink/[0.08] bg-canvas p-5 lg:col-span-4">
          <div>
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-widest text-subtle">
                TRUST INDEX
              </span>
              {profile === 'residential' ? (
                <ShieldCheck className="h-5 w-5 text-jade" />
              ) : (
                <AlertTriangle className="h-5 w-5 text-vermilion" />
              )}
            </div>
            <div className="mt-4 flex items-baseline gap-2">
              <span className="font-display text-5xl font-bold tracking-tight text-ink tabular-nums-clean">
                {purityScore}
              </span>
              <span className="font-mono text-sm text-subtle">/ 100</span>
            </div>
            <div className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-sand">
              <div
                className={`h-full rounded-full transition-all duration-500 ${barColor}`}
                style={{ width: `${purityScore}%` }}
              />
            </div>
          </div>

          <div className={`mt-6 rounded-xl border px-3.5 py-2.5 text-xs font-semibold ${badgeStyle}`}>
            {data.verdict}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-8">
          {(
            [
              ['ipType', data.ipType],
              ['asnClass', data.asnClass],
              ['datacenterFlag', data.datacenterFlag],
              ['riskScore', data.riskScore],
              ['isolation', data.isolation],
              ['hardware', data.hardware],
            ] as const
          ).map(([fieldKey, val]) => (
            <div
              key={fieldKey}
              className="rounded-2xl border border-ink/[0.07] bg-canvas/70 px-4 py-3.5"
            >
              <div className="font-mono text-[10.5px] uppercase tracking-wider text-subtle">
                {labels[fieldKey]}
              </div>
              <div className="mt-1.5 text-sm font-medium leading-snug text-ink">{val}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export function TokyoResidentialDiagram() {
  const { locale } = useI18n()

  const copy = {
    zh: {
      topTag: 'TOKYO RESIDENTIAL TOPOLOGY // 非机房实景拓扑',
      fiber: '日本本土家庭光纤',
      fiberSub: 'Residential Fiber ISP',
      ip: '1:1 独立住宅 IP',
      ipSub: '非 IDC · 绝不共享',
      fw: '独立防火墙隔离',
      fwSub: '防同网段互扫',
      mac: 'Apple Mac mini M4',
      macSub: '一客一机物理裸机',
      remote: 'UU 远程 / RustDesk',
      remoteSub: '加密直连 · 跨端操控',
    },
    en: {
      topTag: 'TOKYO RESIDENTIAL TOPOLOGY // NON-DATACENTER',
      fiber: 'Tokyo Home Fiber',
      fiberSub: 'Residential Fiber ISP',
      ip: '1:1 Dedicated IP',
      ipSub: 'Non-IDC · Exclusive',
      fw: 'Isolated Firewall',
      fwSub: 'Zero lateral visibility',
      mac: 'Apple Mac mini M4',
      macSub: 'Dedicated bare-metal',
      remote: 'UU Remote / RustDesk',
      remoteSub: 'Encrypted multi-OS',
    },
    ja: {
      topTag: 'TOKYO RESIDENTIAL TOPOLOGY // 非データセンター構成',
      fiber: '東京リアル住宅光回線',
      fiberSub: 'Residential Fiber ISP',
      ip: '1:1 独立住宅IP',
      ipSub: '非IDC · 完全専有',
      fw: '独立ファイアウォール',
      fwSub: '同一LAN相互隔離',
      mac: 'Apple Mac mini M4',
      macSub: '1顧客1台 物理実機',
      remote: 'UU Remote / RustDesk',
      remoteSub: '暗号化・全OS快適接続',
    },
  }[locale]

  const nodes = [
    { step: '01', title: copy.fiber, sub: copy.fiberSub, accent: true },
    { step: '02', title: copy.ip, sub: copy.ipSub, accent: true },
    { step: '03', title: copy.fw, sub: copy.fwSub, accent: false },
    { step: '04', title: copy.mac, sub: copy.macSub, accent: false },
    { step: '05', title: copy.remote, sub: copy.remoteSub, accent: false },
  ]

  return (
    <div className="relative overflow-hidden rounded-[26px] border border-ink/10 bg-canvas p-5 sm:p-7 bg-dot-matrix">
      <div className="mb-6 flex items-center justify-between">
        <span className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-ivory px-3 py-1 font-mono text-[10px] font-medium tracking-[0.16em] text-ink">
          <Wifi className="h-3 w-3 text-vermilion" />
          {copy.topTag}
        </span>
        <span className="font-mono text-[10px] text-jade font-semibold">● 1 : 1 ISOLATED</span>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-5">
        {nodes.map((node, idx) => (
          <div key={node.step} className="relative flex flex-col">
            <div
              className={`flex-1 rounded-2xl border p-4 transition-all ${
                node.accent
                  ? 'border-vermilion/30 bg-ivory shadow-editorial'
                  : 'border-ink/10 bg-ivory/95'
              }`}
            >
              <div className="flex items-center justify-between">
                <span
                  className={`font-mono text-[10px] font-semibold ${
                    node.accent ? 'text-vermilion' : 'text-subtle'
                  }`}
                >
                  {node.step}
                </span>
                <span
                  className={`h-2 w-2 rounded-full ${
                    node.accent ? 'bg-vermilion' : 'bg-jade'
                  }`}
                />
              </div>
              <div className="mt-3 text-sm font-bold leading-snug text-ink">{node.title}</div>
              <div className="mt-1 font-mono text-[10.5px] text-subtle">{node.sub}</div>
            </div>
            {idx < nodes.length - 1 && (
              <div
                aria-hidden="true"
                className="hidden sm:flex absolute -right-2.5 top-1/2 z-10 h-5 w-5 -translate-y-1/2 items-center justify-center rounded-full border border-ink/15 bg-canvas font-mono text-[10px] text-vermilion"
              >
                →
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export function MachineControlMockup({ compact = false }: { compact?: boolean }) {
  const { t } = useI18n()
  const [showPwd, setShowPwd] = useState(false)
  const [pwd, setPwd] = useState('Tk9#m4Res!82Qx')
  const [copiedCode, setCopiedCode] = useState(false)
  const [busyAction, setBusyAction] = useState<string | null>(null)
  const [lastActionId, setLastActionId] = useState<string | null>(null)

  const feedback = lastActionId
    ? t.operations.actions.find((a) => a.id === lastActionId)?.feedback ?? null
    : null

  const handleAction = (id: string) => {
    setBusyAction(id)
    setLastActionId(null)
    setTimeout(() => {
      if (id === 'reset-pwd') {
        const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789!#@'
        let next = ''
        for (let i = 0; i < 14; i++) {
          next += chars[Math.floor(Math.random() * chars.length)]
        }
        setPwd(next)
        setShowPwd(true)
      }
      setBusyAction(null)
      setLastActionId(id)
    }, 650)
  }

  const copyDeviceCode = () => {
    navigator.clipboard?.writeText('482 910 374')
    setCopiedCode(true)
    setTimeout(() => setCopiedCode(false), 1600)
  }

  const icons = [RefreshCw, Wifi, KeyRound, Sparkles]

  return (
    <div className="rounded-[28px] border border-ink/12 bg-ivory shadow-editorial-lg overflow-hidden">
      <div className="flex items-center justify-between border-b border-ink/[0.08] bg-sand/55 px-5 py-3">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-ink/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-ink/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-ink/20" />
          <span className="ml-2 font-mono text-[11px] text-muted">
            {t.operations.panelHeader}
          </span>
        </div>
        <span className="rounded-full border border-ink/10 bg-ivory px-2.5 py-0.5 font-mono text-[10px] text-subtle">
          {t.common.samplePreviewBadge}
        </span>
      </div>

      <div className={compact ? 'p-4 sm:p-5 space-y-4' : 'p-5 sm:p-6 space-y-4'}>
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-ink/[0.08] bg-canvas p-4">
          <div className="flex items-center gap-3">
            <BrandMark size={34} />
            <div>
              <div className="text-sm font-bold text-ink">Mac mini M4 · Standard</div>
              <div className="mt-0.5 font-mono text-[11px] text-vermilion">
                {t.operations.panelSub}
              </div>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-jade-soft px-3 py-1 text-xs font-semibold text-jade">
            <span className="h-2 w-2 rounded-full bg-jade animate-pulse-soft" />
            {t.operations.panelStatus}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="rounded-2xl border border-ink/[0.08] bg-canvas/80 px-4 py-3">
            <div className="flex items-center justify-between">
              <span className="text-[11px] text-subtle">{t.operations.deviceCodeLabel}</span>
              <button
                type="button"
                onClick={copyDeviceCode}
                className="inline-flex items-center gap-1 text-[11px] font-medium text-muted hover:text-ink"
              >
                {copiedCode ? <Check className="h-3 w-3 text-jade" /> : <Copy className="h-3 w-3" />}
                {copiedCode ? t.common.copied : t.common.copy}
              </button>
            </div>
            <div className="mt-1 font-mono text-sm font-semibold tracking-widest text-ink">
              482 910 374
            </div>
          </div>

          <div className="rounded-2xl border border-ink/[0.08] bg-canvas/80 px-4 py-3">
            <div className="flex items-center justify-between">
              <span className="text-[11px] text-subtle">{t.operations.passwordLabel}</span>
              <button
                type="button"
                onClick={() => setShowPwd((v) => !v)}
                className="text-muted hover:text-ink"
                aria-label="Toggle password visibility"
              >
                {showPwd ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
              </button>
            </div>
            <div className="mt-1 font-mono text-sm font-semibold tracking-wider text-ink">
              {showPwd ? pwd : '••••••••••••••'}
            </div>
          </div>
        </div>

        {feedback && (
          <div className="rounded-2xl border border-jade/25 bg-jade-soft px-4 py-2.5 text-xs font-medium text-jade">
            ✓ {feedback}
          </div>
        )}

        <div className="space-y-2.5">
          {t.operations.actions.map((act, idx) => {
            const Icon = icons[idx] || RefreshCw
            const isBusy = busyAction === act.id
            return (
              <div
                key={act.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border border-ink/[0.07] bg-canvas/65 px-4 py-3 transition-colors hover:border-ink/15 hover:bg-canvas"
              >
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-ivory border border-ink/[0.08] text-ink">
                    <Icon className={`h-4 w-4 ${isBusy ? 'animate-spin text-vermilion' : ''}`} />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-ink">{act.title}</div>
                    <div className="text-xs text-muted">{act.desc}</div>
                  </div>
                </div>
                <button
                  type="button"
                  disabled={isBusy}
                  onClick={() => handleAction(act.id)}
                  className={`shrink-0 whitespace-nowrap rounded-full px-4 py-1.5 text-xs font-medium transition-all ${
                    idx === 0
                      ? 'bg-ink text-ivory hover:bg-vermilion'
                      : 'border border-ink/15 bg-ivory text-ink hover:border-ink/40'
                  }`}
                >
                  {isBusy ? '...' : act.btn}
                </button>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

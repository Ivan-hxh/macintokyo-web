export type Locale = 'zh' | 'en' | 'ja'

export interface UseCaseDetail {
  slug: 'ecommerce' | 'social-media' | 'ai-always-on' | 'app-development'
  index: string
  shortTitle: string
  title: string
  subtitle: string
  tags: string[]
  summary: string
  heroHeadline: string
  heroLead: string
  painPoints: { title: string; desc: string }[]
  solutions: { title: string; desc: string }[]
  checklist: string[]
}

export interface FaqItem {
  category: 'hardware' | 'network' | 'billing' | 'remote' | 'rules'
  q: string
  a: string
}

export interface TranslationSchema {
  meta: {
    title: string
    langLabel: string
  }
  common: {
    brandSub: string
    availableNow: string
    soldOut: string
    comingSoon: string
    placeholderPending: string
    contactSupport: string
    customAccountNote: string
    getStarted: string
    configureNow: string
    signIn: string
    signUp: string
    learnMore: string
    comparePlans: string
    joinWaitlist: string
    copied: string
    copy: string
    backHome: string
    samplePreviewBadge: string
    demoModeNote: string
  }
  nav: {
    product: string
    residentialIp: string
    useCases: string
    pricing: string
    faq: string
    help: string
    useCasesFooter: string
    dashboard: string
  }
  hero: {
    statusPill: string
    kicker: string
    titleLine1: string
    titleLine2: string
    subtitle: string
    ctaPrimary: string
    ctaSecondary: string
    floatBadges: [string, string, string]
    diagHeader: string
    diagCleanBadge: string
    diagRows: { label: string; value: string; accent?: 'vermilion' | 'jade' }[]
    hardwareCaptionLeft: string
    hardwareCaptionRight: string
  }
  residential: {
    kicker: string
    title: string
    subtitle: string
    cta: string
    stats: { value: string; label: string; desc: string }[]
    labTitle: string
    labSubtitle: string
    tabLabels: {
      residential: string
      datacenter: string
      proxy: string
    }
    compareCols: [string, string, string, string]
    compareRows: {
      dimension: string
      ours: string
      datacenter: string
      proxy: string
    }[]
    inspector: {
      title: string
      subtitle: string
      switchLabel: string
      metrics: {
        residential: {
          ipType: string
          asnClass: string
          datacenterFlag: string
          riskScore: string
          isolation: string
          hardware: string
          verdict: string
        }
        datacenter: {
          ipType: string
          asnClass: string
          datacenterFlag: string
          riskScore: string
          isolation: string
          hardware: string
          verdict: string
        }
        proxy: {
          ipType: string
          asnClass: string
          datacenterFlag: string
          riskScore: string
          isolation: string
          hardware: string
          verdict: string
        }
      }
      fieldLabels: {
        ipType: string
        asnClass: string
        datacenterFlag: string
        riskScore: string
        isolation: string
        hardware: string
        verdict: string
      }
    }
  }
  bento: {
    kicker: string
    title: string
    linkText: string
    cards: {
      tag: string
      title: string
      desc: string
      highlight?: string
      steps?: [string, string, string]
    }[]
  }
  useCasesSection: {
    kicker: string
    title: string
    subtitle: string
    allWorkNote: string
    viewDetail: string
  }
  useCases: UseCaseDetail[]
  howItWorks: {
    kicker: string
    title: string
    steps: {
      step: string
      title: string
      desc: string
    }[]
  }
  remote: {
    kicker: string
    title: string
    subtitle: string
    downloadLink: string
    clients: {
      id: 'uu' | 'rustdesk'
      name: string
      badge: string
      tagline: string
      desc: string
      specs: string[]
      platforms: string
      tip: string
    }[]
    bonusBannerTitle: string
    bonusBannerDesc: string
  }
  pricing: {
    kicker: string
    title: string
    subtitle: string
    monthlyLabel: string
    annualLabel: string
    annualSaveBadge: string
    monthlySaveBadge: string
    perMonth: string
    perYear: string
    originalLabel: string
    approxMonthlyPrefix: string
    approxMonthlySuffix: string
    flexNote: string
    standard: {
      eyebrow: string
      name: string
      badge: string
      deliveryNote: string
      features: string[]
      cta: string
      detailsLink: string
    }
    pro: {
      eyebrow: string
      name: string
      badge: string
      soldOutTitle: string
      soldOutSub: string
      desc: string
      features: string[]
      cta: string
    }
    customCalloutTitle: string
    customCalloutBody: string
    toolsTitle: string
    toolsSubtitle: string
    includedTitle: string
    includedItems: { title: string; desc: string }[]
    billingRulesTitle: string
    billingRules: { title: string; desc: string }[]
  }
  operations: {
    kicker: string
    title: string
    subtitle: string
    panelHeader: string
    panelSub: string
    panelStatus: string
    deviceCodeLabel: string
    passwordLabel: string
    networkLabel: string
    networkValue: string
    actions: {
      id: string
      title: string
      desc: string
      btn: string
      feedback: string
    }[]
    pillars: { title: string; desc: string }[]
  }
  security: {
    kicker: string
    titleLine1: string
    titleLine2: string
    subtitle: string
    items: { index: string; title: string; desc: string }[]
  }
  environment: {
    kicker: string
    title: string
    subtitle: string
    cards: {
      eyebrow: string
      title: string
      caption: string
    }[]
    highlights: { title: string; desc: string }[]
    guidelinesTitle: string
    guidelines: {
      level: 'danger' | 'warn' | 'info'
      title: string
      desc: string
    }[]
  }
  faq: {
    kicker: string
    title: string
    subtitle: string
    viewAll: string
    categories: {
      all: string
      hardware: string
      network: string
      billing: string
      remote: string
      rules: string
    }
    items: FaqItem[]
  }
  finalCta: {
    kicker: string
    title: string
    subtitle: string
    primary: string
    secondary: string
  }
  footer: {
    blurb: string
    colProduct: string
    colUseCases: string
    colSupport: string
    colContact: string
    links: {
      overview: string
      residentialIp: string
      pricing: string
      faq: string
      help: string
      downloadClient: string
      status: string
      about: string
      privacy: string
      terms: string
    }
    contactSlots: {
      wechat: string
      email: string
      hours: string
      qrPlaceholder: string
      qrPlaceholderSub: string
    }
    disclaimer: string
  }
  orderPage: {
    kicker: string
    title: string
    subtitle: string
    step1Title: string
    step2Title: string
    step3Title: string
    step4Title: string
    dedicatedIpTitle: string
    dedicatedIpDesc: string
    dedicatedIpIncluded: string
    p2pToggleTitle: string
    p2pToggleDesc: string
    summaryTitle: string
    summaryMachine: string
    summaryIp: string
    summaryCycle: string
    summaryTools: string
    summaryTotal: string
    summaryToolsNone: string
    checkoutBtn: string
    checkoutSuccessTitle: string
    checkoutSuccessDesc: string
    goToDashboard: string
    customAccountBanner: string
  }
  auth: {
    loginTitle: string
    loginSubtitle: string
    registerTitle: string
    registerSubtitle: string
    emailLabel: string
    passwordLabel: string
    passwordHint: string
    googleBtn: string
    orDivider: string
    loginBtn: string
    registerBtn: string
    noAccount: string
    hasAccount: string
    demoBanner: string
    demoQuickBtn: string
  }
  helpPage: {
    kicker: string
    title: string
    subtitle: string
    osDetected: string
    downloadSectionTitle: string
    guidesTitle: string
    guides: { id: string; tag: string; title: string; content: string }[]
  }
  statusPage: {
    kicker: string
    title: string
    allOperational: string
    updatedLabel: string
    nodes: { name: string; region: string; status: string; uptime: string }[]
    reportTitle: string
    reportDesc: string
  }
  aboutPage: {
    kicker: string
    title: string
    subtitle: string
    principles: { index: string; title: string; desc: string }[]
  }
  legal: {
    privacyTitle: string
    termsTitle: string
    updatedDate: string
    printBtn: string
    privacySections: { title: string; body: string }[]
    termsSections: { title: string; body: string }[]
  }
  modals: {
    contactTitle: string
    contactSubtitle: string
    waitlistTitle: string
    waitlistSubtitle: string
    waitlistEmailPlaceholder: string
    waitlistNotePlaceholder: string
    waitlistSubmit: string
    waitlistDone: string
    close: string
  }
}

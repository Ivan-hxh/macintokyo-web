/**
 * MacInTokyo 全局配置中心
 * 后续补充联系方式、二维码、支付说明、客服时段时，仅需修改此文件即可全站同步生效。
 */
export const siteConfig = {
  brandName: 'MacInTokyo',
  domain: 'macintokyo.jp',
  copyrightYear: 2026,

  // 可选：如需替换为自定义实拍主图（例如上传到 public/images/hero.jpg），填入相对路径即可；留空则显示内置高精度工业风 Mac mini M4 展台
  heroImageUrl: '',

  // 联系方式预留槽位（留白后补，填入字符串后页面会自动切换为可点击/可复制状态）
  contact: {
    wechatId: '', // 示例：'your_wechat_id'
    wechatQrImageUrl: '', // 示例：'/images/wechat-qr.png'
    email: '', // 示例：'support@macintokyo.jp'
    telegram: '', // 示例：'@macintokyo_support'
    supportHours: '', // 示例：'09:30 – 22:30 (UTC+8)'
    paymentNote: '', // 示例：'支持微信 / 支付宝 / Stripe 银行卡'
  },

  // 核心定价配置
  pricing: {
    currencySymbol: '¥',
    standard: {
      id: 'standard',
      chip: 'Apple M4',
      cpuGpu: '10C CPU · 10C GPU',
      memory: '16 GB',
      storage: '256 GB SSD',
      available: true,
      monthly: {
        price: 599,
        originalPrice: 699,
        save: 100,
      },
      annual: {
        price: 5888,
        originalPrice: 6888,
        save: 1000,
        perMonthApprox: 491,
      },
    },
    pro: {
      id: 'pro',
      chip: 'Apple M4 Pro',
      cpuGpu: '12C CPU · 16C GPU',
      memory: '48 GB',
      storage: '1 TB SSD',
      available: false, // 当前满租
    },
  },

  // 预装软件选项
  preinstallTools: [
    { id: 'xcode-clt', name: 'Xcode Command Line Tools', tag: 'Dev' },
    { id: 'homebrew', name: 'Homebrew', tag: 'Pkg' },
    { id: 'docker', name: 'Docker Desktop', tag: 'Container' },
    { id: 'chrome', name: 'Google Chrome', tag: 'Browser' },
    { id: 'vscode', name: 'Visual Studio Code', tag: 'IDE' },
  ],
} as const

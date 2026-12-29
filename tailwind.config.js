/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#F6F3EC',
        ivory: '#FCFBF7',
        sand: '#ECE8DF',
        stone: '#E2DDD2',
        ink: '#161614',
        muted: '#57534C',
        subtle: '#8C857B',
        vermilion: {
          DEFAULT: '#C84B31',
          dark: '#A93A23',
          soft: '#F7E7E2',
        },
        jade: {
          DEFAULT: '#15803D',
          soft: '#E6F4EB',
        },
      },
      fontFamily: {
        sans: [
          '"PingFang SC"',
          '"Hiragino Sans"',
          '"SF Pro Display"',
          '"SF Pro Text"',
          '"Segoe UI"',
          '"Microsoft YaHei"',
          '"Noto Sans CJK SC"',
          '"Noto Sans CJK JP"',
          '-apple-system',
          'BlinkMacSystemFont',
          'sans-serif',
        ],
        display: [
          '"SF Pro Display"',
          '"PingFang SC"',
          '"Hiragino Kaku Gothic ProN"',
          '"Microsoft YaHei"',
          '"Segoe UI"',
          '-apple-system',
          'BlinkMacSystemFont',
          'sans-serif',
        ],
        mono: [
          '"SF Mono"',
          '"Cascadia Mono"',
          'ui-monospace',
          'SFMono-Regular',
          'Menlo',
          'Consolas',
          'monospace',
        ],
      },
      boxShadow: {
        editorial: '0 1px 2px rgba(22, 22, 20, 0.04), 0 12px 32px -12px rgba(22, 22, 20, 0.08)',
        'editorial-lg': '0 2px 6px rgba(22, 22, 20, 0.04), 0 24px 56px -18px rgba(22, 22, 20, 0.13)',
      },
    },
  },
  plugins: [],
}

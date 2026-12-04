/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './friction/index.html', './coulomb/index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // 沿用 shared/theme.css 的配色，改成变量是为了后面能整体换主题
        bg: 'var(--gw-bg)',
        ink: 'var(--gw-ink)',
        sub: 'var(--gw-sub)',
        line: 'var(--gw-line)',
        accent: 'var(--gw-accent)',
        'accent-weak': 'var(--gw-accent-weak)',
      },
      fontFamily: {
        sans: [
          '-apple-system',
          'PingFang SC',
          'Helvetica Neue',
          'Microsoft YaHei',
          'sans-serif',
        ],
        serif: ['Georgia', 'Songti SC', 'serif'],
      },
      maxWidth: {
        reader: '760px',
      },
    },
  },
  plugins: [],
}

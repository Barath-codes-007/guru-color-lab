/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#0a0a0b',
          soft: '#121213',
          panel: '#17161a',
          line: '#2a282e'
        },
        gold: {
          DEFAULT: '#c9a24b',
          bright: '#e8cc7d',
          deep: '#8a6a2c',
          dim: '#5c4a26'
        },
        paper: {
          DEFAULT: '#f4efe3',
          dim: '#d8d2c3'
        },
        slate: {
          studio: '#2a2a2e'
        }
      },
      fontFamily: {
        display: ['"Fraunces"', 'ui-serif', 'Georgia', 'serif'],
        body: ['"Manrope"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
        tamil: ['"Noto Sans Tamil"', '"Manrope"', 'sans-serif']
      },
      backgroundImage: {
        'gold-sweep': 'linear-gradient(115deg, transparent 20%, #e8cc7d 45%, #c9a24b 52%, transparent 70%)',
        'film-grain': "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.05'/%3E%3C/svg%3E\")"
      },
      boxShadow: {
        gold: '0 0 40px -10px rgba(201,162,75,0.45)',
        card: '0 20px 60px -20px rgba(0,0,0,0.6)'
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' }
        },
        leak: {
          '0%,100%': { transform: 'translateX(-30%) rotate(8deg)', opacity: 0.35 },
          '50%': { transform: 'translateX(30%) rotate(8deg)', opacity: 0.6 }
        },
        blink: {
          '0%,100%': { opacity: 1 },
          '50%': { opacity: 0.2 }
        },
        rise: {
          '0%': { transform: 'translateY(24px)', opacity: 0 },
          '100%': { transform: 'translateY(0)', opacity: 1 }
        },
        scrollY: {
          '0%': { transform: 'translateY(0)' },
          '100%': { transform: 'translateY(-50%)' }
        }
      },
      animation: {
        marquee: 'marquee 28s linear infinite',
        leak: 'leak 14s ease-in-out infinite',
        blink: 'blink 1.6s ease-in-out infinite',
        rise: 'rise 0.8s cubic-bezier(.22,1,.36,1) forwards',
        'scroll-y': 'scrollY 34s linear infinite'
      }
    }
  },
  plugins: []
}

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: { DEFAULT: '#6366F1', light: '#818CF8', dark: '#4F46E5' },
        accent:  { DEFAULT: '#06B6D4' },
        success: { DEFAULT: '#10B981' },
        warning: { DEFAULT: '#F59E0B' },
        danger:  { DEFAULT: '#EF4444' },
        dark: {
          bg:   '#0F172A',
          card: '#1E293B',
          card2:'#243044',
          bg3:  '#162032',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif']
      },
      animation: {
        'fade-in':    'fadeIn 0.3s ease',
        'slide-up':   'slideUp 0.3s ease',
        'slide-down': 'slideDown 0.3s ease',
        'scale-in':   'scaleIn 0.2s ease',
        'bounce-in':  'bounceIn 0.4s ease',
        'count-up':   'countUp 1s ease',
      },
      keyframes: {
        fadeIn:   { from:{ opacity:'0' },          to:{ opacity:'1' } },
        slideUp:  { from:{ opacity:'0', transform:'translateY(16px)' }, to:{ opacity:'1', transform:'translateY(0)' } },
        slideDown:{ from:{ opacity:'0', transform:'translateY(-16px)' },to:{ opacity:'1', transform:'translateY(0)' } },
        scaleIn:  { from:{ opacity:'0', transform:'scale(0.95)' },      to:{ opacity:'1', transform:'scale(1)' } },
        bounceIn: { '0%':{ transform:'scale(0.8)' },'60%':{ transform:'scale(1.05)' },'100%':{ transform:'scale(1)' } },
      },
      boxShadow: {
        card:  '0 4px 24px rgba(0,0,0,0.35)',
        glow:  '0 0 20px rgba(99,102,241,0.3)',
        modal: '0 20px 60px rgba(0,0,0,0.5)',
      }
    }
  },
  plugins: []
}

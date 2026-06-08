/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  // 支持用户手动切换 dark class，不跟随系统
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // 番茄红主色调体系
        tomato: {
          50:  '#fff5f3',
          100: '#ffe8e3',
          200: '#ffd5cc',
          300: '#ffb7a5',
          400: '#ff8e6e',
          500: '#FF6347', // 主色 - 番茄红
          600: '#ed4a2d',
          700: '#c73a22',
          800: '#a4321f',
          900: '#882e1f',
          950: '#4a140c',
        },
      },
      // 动画关键帧（在 CSS 中通过 @layer 定义）
      animation: {
        'pulse-soft': 'pulse-soft 2s ease-in-out infinite',
      },
      // 毛玻璃背景
      backdropBlur: {
        xs: '2px',
      },
      // 更圆润的圆角
      borderRadius: {
        '4xl': '2rem',
      },
      // 自定义阴影，适应深色/浅色模式
      boxShadow: {
        'glass': '0 8px 32px rgba(0, 0, 0, 0.08)',
        'glass-lg': '0 16px 48px rgba(0, 0, 0, 0.12)',
      },
    },
  },
  plugins: [],
};

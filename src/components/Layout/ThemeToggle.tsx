// ============================================================
// 🍅 番茄钟应用 - 深色/浅色模式切换按钮
// ============================================================

import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { useSettingsStore } from '../../store/useSettingsStore';

/**
 * ThemeToggle - 主题切换按钮
 *
 * 点击切换深色/浅色模式，带平滑旋转动画
 * 使用 lucide-react 图标库的太阳/月亮图标
 */
export const ThemeToggle: React.FC = () => {
  const { theme, toggleTheme } = useSettingsStore();
  const isDark = theme === 'dark';

  return (
    <button
      onClick={toggleTheme}
      title={isDark ? '切换到浅色模式' : '切换到深色模式'}
      aria-label={isDark ? '切换到浅色模式' : '切换到深色模式'}
      className="
        relative flex items-center justify-center
        w-9 h-9 rounded-full
        bg-slate-100 dark:bg-slate-700
        hover:bg-slate-200 dark:hover:bg-slate-600
        transition-colors duration-200
        focus:outline-none focus:ring-2 focus:ring-tomato-400
      "
    >
      {/* 图标切换带旋转动画 */}
      <span className="transition-transform duration-500 hover:rotate-12">
        {isDark ? (
          <Moon size={17} className="text-slate-300" />
        ) : (
          <Sun size={17} className="text-amber-500" />
        )}
      </span>
    </button>
  );
};

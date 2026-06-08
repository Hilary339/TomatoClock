// ============================================================
// 🍅 番茄钟应用 - 顶部导航栏
// ============================================================

import React from 'react';
import { Settings, Keyboard } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';

/**
 * Header 组件属性
 */
interface HeaderProps {
  onOpenSettings: () => void;
}

/**
 * Header - 顶部导航栏
 *
 * 包含：Logo + 标题、键盘快捷键提示、设置按钮、主题切换
 */
export const Header: React.FC<HeaderProps> = ({ onOpenSettings }) => {
  return (
    <header className="flex items-center justify-between px-1 py-3">
      {/* 左侧：Logo + 标题 */}
      <div className="flex items-center gap-2 select-none">
        <span className="text-2xl">🍅</span>
        <h1 className="text-xl font-bold text-slate-800 dark:text-slate-100">
          番茄钟
        </h1>
      </div>

      {/* 右侧：操作按钮组 */}
      <div className="flex items-center gap-1.5">
        {/* 快捷键提示按钮 */}
        <button
          onClick={onOpenSettings}
          title="键盘快捷键提示"
          aria-label="键盘快捷键提示"
          className="
            hidden sm:flex items-center justify-center
            w-9 h-9 rounded-full
            text-slate-400 dark:text-slate-500
            hover:text-slate-600 dark:hover:text-slate-300
            hover:bg-slate-100 dark:hover:bg-slate-700
            transition-colors duration-200
            focus:outline-none focus:ring-2 focus:ring-tomato-400
          "
        >
          <Keyboard size={17} />
        </button>

        {/* 设置按钮 */}
        <button
          onClick={onOpenSettings}
          title="设置 (S)"
          aria-label="打开设置"
          className="
            flex items-center justify-center
            w-9 h-9 rounded-full
            text-slate-500 dark:text-slate-400
            hover:text-slate-700 dark:hover:text-slate-200
            hover:bg-slate-100 dark:hover:bg-slate-700
            transition-colors duration-200
            focus:outline-none focus:ring-2 focus:ring-tomato-400
          "
        >
          <Settings size={18} />
        </button>

        {/* 主题切换 */}
        <ThemeToggle />
      </div>
    </header>
  );
};

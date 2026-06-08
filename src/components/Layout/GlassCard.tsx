// ============================================================
// 🍅 番茄钟应用 - 毛玻璃卡片容器组件
// 提供统一的毛玻璃（Glassmorphism）效果卡片
// ============================================================

import React from 'react';

/**
 * GlassCard 组件属性
 */
interface GlassCardProps {
  children: React.ReactNode;
  /** 额外的 className，用于自定义边距、宽度等 */
  className?: string;
  /** 点击事件 */
  onClick?: () => void;
}

/**
 * GlassCard - 毛玻璃效果卡片
 *
 * 特征：半透明背景 + 模糊效果 + 细边框 + 圆角
 * 支持深色/浅色模式自动适配
 */
export const GlassCard: React.FC<GlassCardProps> = ({ children, className = '', onClick }) => {
  return (
    <div
      onClick={onClick}
      className={`
        /* 毛玻璃核心效果 */
        bg-white/60 backdrop-blur-xl
        dark:bg-slate-800/60 dark:backdrop-blur-xl
        /* 细边框 */
        border border-white/40 dark:border-slate-700/50
        /* 圆角 + 阴影 */
        rounded-2xl shadow-glass
        /* 内边距 */
        p-5
        /* 过渡动画 */
        transition-all duration-300
        ${className}
      `}
    >
      {children}
    </div>
  );
};

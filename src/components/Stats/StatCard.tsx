// ============================================================
// 🍅 番茄钟应用 - 统计卡片组件
// 显示单个统计数据（今日/总计/本周 完成番茄数）
// ============================================================

import React from 'react';
import { GlassCard } from '../Layout/GlassCard';

/**
 * StatCard 组件属性
 */
interface StatCardProps {
  /** 统计标题 */
  label: string;
  /** 统计数值 */
  value: number;
  /** 图标 emoji */
  icon: string;
  /** 颜色主题（用于底部装饰条） */
  accent: 'tomato' | 'emerald' | 'blue';
}

/** 颜色映射 */
const accentStyles: Record<string, { bar: string }> = {
  tomato: { bar: 'bg-tomato-500' },
  emerald: { bar: 'bg-emerald-500' },
  blue: { bar: 'bg-blue-500' },
};

/**
 * StatCard - 统计数据卡片
 *
 * 毛玻璃卡片内展示：图标 + 数值 + 标签 + 底部彩色装饰条
 */
export const StatCard: React.FC<StatCardProps> = ({ label, value, icon, accent }) => {
  const styles = accentStyles[accent];

  return (
    <GlassCard className="relative overflow-hidden">
      {/* 顶部彩色装饰点 */}
      <div className={`absolute top-0 left-0 right-0 h-1 ${styles.bar} rounded-t-2xl`} />

      <div className="pt-1">
        {/* 图标 + 数值 */}
        <div className="flex items-baseline gap-1.5">
          <span className="text-lg">{icon}</span>
          <span className="text-2xl sm:text-3xl font-bold text-slate-800 dark:text-slate-100 tabular-nums">
            {value}
          </span>
        </div>

        {/* 标签 */}
        <span className="text-xs text-slate-500 dark:text-slate-400 mt-1 block">
          {label}
        </span>
      </div>
    </GlassCard>
  );
};

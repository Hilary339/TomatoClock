// ============================================================
// 🍅 番茄钟应用 - 中央时间数字显示
// 显示倒计时 MM:SS 和当前模式标签
// ============================================================

import React from 'react';
import { formatTime } from '../../utils/time';
import type { TimerMode, TimerStatus } from '../../types';

/**
 * TimerDisplay 组件属性
 */
interface TimerDisplayProps {
  /** 剩余秒数 */
  timeLeft: number;
  /** 当前模式：工作 / 短休息 / 长休息 */
  mode: TimerMode;
  /** 计时器状态 */
  status: TimerStatus;
}

/**
 * TimerDisplay - 时间数字 + 模式标签
 *
 * 在圆形进度条中央显示：
 * 1. 大号时间数字（MM:SS）
 * 2. 当前模式标签（专注/短休/长休）
 */
export const TimerDisplay: React.FC<TimerDisplayProps> = ({
  timeLeft,
  mode,
  status,
}) => {
  // 模式对应的中文标签和颜色
  const modeConfig: Record<TimerMode, { label: string; colorClass: string }> = {
    work: { label: '专注', colorClass: 'text-tomato-500 bg-tomato-50 dark:bg-tomato-500/10' },
    shortBreak: { label: '短休', colorClass: 'text-emerald-500 bg-emerald-50 dark:bg-emerald-500/10' },
    longBreak: { label: '长休', colorClass: 'text-blue-500 bg-blue-50 dark:bg-blue-500/10' },
  };

  const config = modeConfig[mode];

  return (
    <div className="flex flex-col items-center gap-2 select-none">
      {/* 时间数字 */}
      <span
        className={`
          text-6xl sm:text-7xl font-mono font-bold tracking-wider
          text-slate-800 dark:text-slate-100
          transition-colors duration-300
          ${status === 'paused' ? 'opacity-70' : ''}
        `}
      >
        {formatTime(timeLeft)}
      </span>

      {/* 模式标签 */}
      <span
        className={`
          inline-block px-4 py-1 rounded-full
          text-sm font-semibold tracking-wide
          ${config.colorClass}
          transition-all duration-300
        `}
      >
        {config.label}
      </span>

      {/* 暂停状态提示 */}
      {status === 'paused' && (
        <span className="text-xs text-slate-400 dark:text-slate-500 animate-pulse">
          已暂停 — 按空格键继续
        </span>
      )}
    </div>
  );
};

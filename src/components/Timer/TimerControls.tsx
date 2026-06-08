// ============================================================
// 🍅 番茄钟应用 - 计时器控制按钮组
// 包含开始/暂停/继续/重置按钮 + 模式切换
// ============================================================

import React from 'react';
import { Play, Pause, RotateCcw, Brain, Coffee, Palmtree } from 'lucide-react';
import type { TimerMode, TimerStatus } from '../../types';
import { useTimerStore } from '../../store/useTimerStore';

/**
 * TimerControls - 计时器操作按钮
 *
 * 三种状态对应不同按钮组合：
 * - idle：显示"开始"按钮
 * - running：显示"暂停"+"重置"按钮
 * - paused：显示"继续"+"重置"按钮
 *
 * 底部有模式快速切换按钮
 */
export const TimerControls: React.FC = () => {
  const { status, mode, start, pause, resume, reset, setMode } = useTimerStore();

  // 模式切换按钮配置
  const modeButtons: { mode: TimerMode; label: string; icon: React.ReactNode }[] = [
    { mode: 'work', label: '工作', icon: <Brain size={15} /> },
    { mode: 'shortBreak', label: '短休', icon: <Coffee size={15} /> },
    { mode: 'longBreak', label: '长休', icon: <Palmtree size={15} /> },
  ];

  return (
    <div className="flex flex-col items-center gap-4">
      {/* 主操作按钮组 */}
      <div className="flex items-center gap-3">
        {/* 开始 / 暂停 / 继续 按钮 */}
        {status === 'running' ? (
          // 运行中 → 显示暂停按钮
          <button
            onClick={pause}
            title="暂停 (Space)"
            aria-label="暂停计时"
            className="
              flex items-center gap-2 px-6 py-2.5
              bg-amber-500 hover:bg-amber-600
              text-white font-semibold text-sm
              rounded-full shadow-md
              transform active:scale-95
              transition-all duration-200
              focus:outline-none focus:ring-4 focus:ring-amber-300
            "
          >
            <Pause size={18} />
            暂停
          </button>
        ) : (
          // idle 或 paused → 显示开始/继续按钮
          <button
            onClick={status === 'paused' ? resume : start}
            title={status === 'paused' ? '继续 (Space)' : '开始 (Space)'}
            aria-label={status === 'paused' ? '继续计时' : '开始计时'}
            className="
              flex items-center gap-2 px-6 py-2.5
              bg-tomato-500 hover:bg-tomato-600
              text-white font-semibold text-sm
              rounded-full shadow-md
              transform active:scale-95
              transition-all duration-200
              focus:outline-none focus:ring-4 focus:ring-tomato-300
            "
          >
            <Play size={18} />
            {status === 'paused' ? '继续' : '开始'}
          </button>
        )}

        {/* 重置按钮（仅在非 idle 时显示） */}
        {status !== 'idle' && (
          <button
            onClick={reset}
            title="重置 (R)"
            aria-label="重置计时器"
            className="
              flex items-center gap-2 px-5 py-2.5
              bg-slate-200 dark:bg-slate-700
              hover:bg-slate-300 dark:hover:bg-slate-600
              text-slate-700 dark:text-slate-200
              font-semibold text-sm
              rounded-full
              transform active:scale-95
              transition-all duration-200
              focus:outline-none focus:ring-4 focus:ring-slate-300
            "
          >
            <RotateCcw size={18} />
            重置
          </button>
        )}
      </div>

      {/* 模式切换按钮组 */}
      <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-slate-800 rounded-full p-1">
        {modeButtons.map(({ mode: m, label, icon }) => (
          <button
            key={m}
            onClick={() => setMode(m)}
            title={`切换到${label}模式`}
            aria-label={`切换到${label}模式`}
            className={`
              flex items-center gap-1.5 px-3.5 py-1.5
              text-xs font-semibold rounded-full
              transition-all duration-200
              ${
                mode === m
                  ? 'bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-100 shadow-sm'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
              }
            `}
          >
            {icon}
            {/* 移动端隐藏文字，桌面端显示 */}
            <span className="hidden sm:inline">{label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

// ============================================================
// 🍅 番茄钟应用 - 主页面
// 三栏布局：计时器（左）、任务（中）、统计（右）
// 移动端自动折叠为单列布局
// ============================================================

import React, { useState, useRef, useCallback } from 'react';
import { useTimerStore } from '../store/useTimerStore';
import { useTimer } from '../hooks/useTimer';
import { useNotification } from '../hooks/useNotification';
import { useKeyboardShortcuts } from '../hooks/useKeyboardShortcuts';
import { useStats } from '../hooks/useStats';
import { calcProgress } from '../utils/time';

// 布局组件
import { Header } from '../components/Layout/Header';
import { GlassCard } from '../components/Layout/GlassCard';

// 计时器组件
import { CircularProgress } from '../components/Timer/CircularProgress';
import { TimerDisplay } from '../components/Timer/TimerDisplay';
import { TimerControls } from '../components/Timer/TimerControls';

// 任务组件
import { TaskInput, TaskInputHandle } from '../components/Task/TaskInput';
import { TaskList } from '../components/Task/TaskList';

// 统计组件
import { StatCard } from '../components/Stats/StatCard';
import { TrendChart } from '../components/Stats/TrendChart';

// 设置面板
import { SettingsPanel } from '../components/Settings/SettingsPanel';

/**
 * Home - 主页面组件
 *
 * 组装所有子组件，连接数据流
 */
export const Home: React.FC = () => {
  // 启动计时器核心逻辑（setInterval + 通知 + 标题更新）
  useTimer();

  // 请求通知权限
  useNotification();

  // 设置面板开关状态
  const [settingsOpen, setSettingsOpen] = useState(false);

  // 任务输入框 ref（供快捷键 N 调用 focus）
  const taskInputRef = useRef<TaskInputHandle>(null);

  // 打开设置面板的回调
  const handleOpenSettings = useCallback(() => {
    setSettingsOpen((prev) => !prev);
  }, []);

  // 聚焦任务输入框的回调
  const handleFocusTaskInput = useCallback(() => {
    taskInputRef.current?.focus();
  }, []);

  // 注册键盘快捷键
  useKeyboardShortcuts(handleOpenSettings, handleFocusTaskInput);

  // 计时器状态
  const { status, mode, timeLeft, totalSeconds } = useTimerStore();

  // 统计数据
  const stats = useStats();

  // 计算进度百分比
  const progress = calcProgress(timeLeft, totalSeconds);

  // 根据不同模式设置进度条颜色
  const progressColorMap: Record<string, string> = {
    work: '#FF6347',       // tomato-500
    shortBreak: '#10b981', // emerald-500
    longBreak: '#3b82f6',  // blue-500
  };
  const progressColor = progressColorMap[mode];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-rose-50 dark:from-slate-900 dark:via-slate-900 dark:to-slate-800 transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        {/* 顶部导航 */}
        <Header onOpenSettings={handleOpenSettings} />

        {/* 主内容：响应式三栏布局 */}
        <main className="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
          {/* ======== 左栏：计时器区域 ======== */}
          <section className="lg:col-span-5 flex flex-col items-center">
            <GlassCard className="w-full flex flex-col items-center py-8 px-6">
              {/* 圆形进度条 + 中央时间显示（绝对定位叠加） */}
              <div className="relative flex items-center justify-center">
                <CircularProgress
                  percentage={progress}
                  size={280}
                  color={progressColor}
                />
                {/* 中央时间显示：绝对定位在圆环中心 */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <TimerDisplay timeLeft={timeLeft} mode={mode} status={status} />
                </div>
              </div>

              {/* 控制按钮组 */}
              <div className="mt-6">
                <TimerControls />
              </div>
            </GlassCard>
          </section>

          {/* ======== 右栏：任务 + 统计（移动端堆叠，桌面端分列） ======== */}
          <section className="lg:col-span-7 flex flex-col gap-4 lg:gap-6">
            {/* 任务区域 */}
            <GlassCard>
              <TaskInput ref={taskInputRef} />
              <div className="mt-4">
                <TaskList />
              </div>
            </GlassCard>

            {/* 统计卡片：三列网格 */}
            <div className="grid grid-cols-3 gap-3">
              <StatCard label="今日完成" value={stats.today} icon="📅" accent="tomato" />
              <StatCard label="总完成" value={stats.total} icon="🏆" accent="emerald" />
              <StatCard label="本周完成" value={stats.week} icon="📈" accent="blue" />
            </div>

            {/* 趋势图 */}
            <TrendChart />
          </section>
        </main>

        {/* 设置弹窗 */}
        <SettingsPanel open={settingsOpen} onClose={() => setSettingsOpen(false)} />
      </div>
    </div>
  );
};

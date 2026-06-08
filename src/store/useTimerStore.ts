// ============================================================
// 🍅 番茄钟应用 - 计时器核心状态管理 (Zustand)
// 负责管理倒计时、模式切换、番茄完成计数等
// ============================================================

import { create } from 'zustand';
import type { TimerState, TimerMode } from '../types';
import { useSettingsStore } from './useSettingsStore';
import { minutesToSeconds } from '../utils/time';
import {
  getCompletedCount,
  incrementCompletedCount,
  recordDailyTomato,
} from '../utils/storage';

/**
 * 计时器 Store
 *
 * 核心逻辑：
 * 1. 从 settingsStore 获取当前模式对应时长作为 totalSeconds
 * 2. tick() 每秒调用一次，timeLeft 递减
 * 3. timeLeft 归零时触发完成逻辑（提示音 + 番茄+1 + 自动切换模式）
 * 4. 长期番茄计数存在 localStorage（不随页面刷新丢失）
 */
export const useTimerStore = create<TimerState>((set, get) => {
  // 初始化：默认进入工作模式
  const initialMode: TimerMode = 'work';
  const initialSeconds = minutesToSeconds(
    useSettingsStore.getState().workDuration
  );

  return {
    // --- 初始状态 ---
    status: 'idle',
    mode: initialMode,
    timeLeft: initialSeconds,
    totalSeconds: initialSeconds,
    completedPomodoros: getCompletedCount(),

    // --- 动作 ---

    /** 开始计时（从 idle 状态进入 running） */
    start: () => {
      const { mode } = get();
      const settings = useSettingsStore.getState();

      // 根据当前模式获取正确时长
      const durationMap: Record<TimerMode, number> = {
        work: settings.workDuration,
        shortBreak: settings.shortBreakDuration,
        longBreak: settings.longBreakDuration,
      };

      const totalSeconds = minutesToSeconds(durationMap[mode]);
      set({
        status: 'running',
        timeLeft: totalSeconds,
        totalSeconds,
      });
    },

    /** 暂停计时 */
    pause: () => {
      set({ status: 'paused' });
    },

    /** 从暂停状态继续 */
    resume: () => {
      set({ status: 'running' });
    },

    /** 重置：回到当前模式的初始状态 */
    reset: () => {
      const { mode } = get();
      const settings = useSettingsStore.getState();

      const durationMap: Record<TimerMode, number> = {
        work: settings.workDuration,
        shortBreak: settings.shortBreakDuration,
        longBreak: settings.longBreakDuration,
      };

      const totalSeconds = minutesToSeconds(durationMap[mode]);
      set({
        status: 'idle',
        timeLeft: totalSeconds,
        totalSeconds,
      });
    },

    /** 每秒调用一次，倒计时 -1 */
    tick: () => {
      const { timeLeft, status } = get();
      if (status !== 'running') return;

      if (timeLeft <= 1) {
        // 时间到！触发完成逻辑
        const { mode } = get();
        const settings = useSettingsStore.getState();

        if (mode === 'work') {
          // 工作轮结束：番茄完成 +1
          const newCount = incrementCompletedCount();
          recordDailyTomato();
          set({ completedPomodoros: newCount });

          // 每完成4个工作番茄后进入长休息，否则短休息
          const nextMode: TimerMode =
            newCount % 4 === 0 ? 'longBreak' : 'shortBreak';
          const nextDuration = minutesToSeconds(
            nextMode === 'longBreak'
              ? settings.longBreakDuration
              : settings.shortBreakDuration
          );

          if (settings.autoStartNext) {
            // 自动开始休息
            set({
              mode: nextMode,
              status: 'running',
              timeLeft: nextDuration,
              totalSeconds: nextDuration,
            });
          } else {
            // 等待用户手动操作
            set({
              mode: nextMode,
              status: 'idle',
              timeLeft: nextDuration,
              totalSeconds: nextDuration,
            });
          }
        } else {
          // 休息结束，自动切回工作模式
          const nextDuration = minutesToSeconds(settings.workDuration);

          if (settings.autoStartNext) {
            set({
              mode: 'work',
              status: 'running',
              timeLeft: nextDuration,
              totalSeconds: nextDuration,
            });
          } else {
            set({
              mode: 'work',
              status: 'idle',
              timeLeft: nextDuration,
              totalSeconds: nextDuration,
            });
          }
        }
      } else {
        // 正常倒计时
        set({ timeLeft: timeLeft - 1 });
      }
    },

    /** 切换模式（手动切换工作/休息） */
    setMode: (mode: TimerMode) => {
      const settings = useSettingsStore.getState();
      const durationMap: Record<TimerMode, number> = {
        work: settings.workDuration,
        shortBreak: settings.shortBreakDuration,
        longBreak: settings.longBreakDuration,
      };
      const totalSeconds = minutesToSeconds(durationMap[mode]);
      set({
        mode,
        status: 'idle',
        timeLeft: totalSeconds,
        totalSeconds,
      });
    },
  };
});

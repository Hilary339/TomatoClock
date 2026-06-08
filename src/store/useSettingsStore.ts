// ============================================================
// 🍅 番茄钟应用 - 用户设置状态管理 (Zustand)
// 负责管理主题、时长等设置，并与 localStorage 双向同步
// ============================================================

import { create } from 'zustand';
import type { SettingsState } from '../types';
import { getSettings, saveSettings } from '../utils/storage';

/**
 * 用户设置 Store
 *
 * 特点：
 * 1. 初始化时从 localStorage 读取已保存的设置
 * 2. 每次修改自动写回 localStorage
 * 3. 主题切换通过修改 <html> 的 class 实现 Tailwind darkMode
 */
export const useSettingsStore = create<SettingsState>((set, get) => {
  // 从本地存储加载已保存的设置作为初始值
  const saved = getSettings();

  // 初始化主题：设置 html 标签的 class
  const applyTheme = (theme: 'light' | 'dark') => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  };
  applyTheme(saved.theme);

  return {
    // --- 初始状态（来自 localStorage） ---
    workDuration: saved.workDuration,
    shortBreakDuration: saved.shortBreakDuration,
    longBreakDuration: saved.longBreakDuration,
    theme: saved.theme,
    autoStartNext: saved.autoStartNext,

    // --- 动作 ---

    /** 设置工作时长（分钟），1-60 之间 */
    setWorkDuration: (minutes: number) => {
      set({ workDuration: minutes });
      saveSettings({ ...get(), workDuration: minutes });
    },

    /** 设置短休息时长（分钟），1-30 之间 */
    setShortBreakDuration: (minutes: number) => {
      set({ shortBreakDuration: minutes });
      saveSettings({ ...get(), shortBreakDuration: minutes });
    },

    /** 设置长休息时长（分钟），1-60 之间 */
    setLongBreakDuration: (minutes: number) => {
      set({ longBreakDuration: minutes });
      saveSettings({ ...get(), longBreakDuration: minutes });
    },

    /** 切换深色/浅色主题 */
    toggleTheme: () => {
      const newTheme = get().theme === 'light' ? 'dark' : 'light';
      set({ theme: newTheme });
      applyTheme(newTheme);
      saveSettings({ ...get(), theme: newTheme });
    },

    /** 设置是否为自动开始下一轮 */
    setAutoStartNext: (auto: boolean) => {
      set({ autoStartNext: auto });
      saveSettings({ ...get(), autoStartNext: auto });
    },
  };
});

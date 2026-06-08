// ============================================================
// 🍅 番茄钟应用 - 任务管理状态 (Zustand)
// 负责任务的增删改查，并与 localStorage 同步
// ============================================================

import { create } from 'zustand';
import type { TaskState } from '../types';
import { getTasks, saveTasks } from '../utils/storage';

/**
 * 生成唯一任务 ID
 * 使用时间戳 + 随机数保证唯一性
 */
function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
}

/**
 * 任务 Store
 *
 * 功能：添加任务、删除任务、勾选完成/取消完成、设置当前任务
 * 所有变更自动同步到 localStorage
 */
export const useTaskStore = create<TaskState>((set, get) => ({
  // --- 初始状态（从 localStorage 加载） ---
  tasks: getTasks(),
  currentTaskId: null,

  // --- 动作 ---

  /** 添加新任务 */
  addTask: (text: string) => {
    const newTask = {
      id: generateId(),
      text: text.trim(),
      completed: false,
      createdAt: Date.now(),
    };
    const tasks = [newTask, ...get().tasks]; // 新任务置于列表顶部
    set({ tasks });
    saveTasks(tasks);
  },

  /** 删除任务（通过 ID） */
  removeTask: (id: string) => {
    const tasks = get().tasks.filter((t) => t.id !== id);
    // 如果删除的是当前任务，清除当前任务标记
    const currentTaskId =
      get().currentTaskId === id ? null : get().currentTaskId;
    set({ tasks, currentTaskId });
    saveTasks(tasks);
  },

  /** 切换任务完成状态 */
  toggleTask: (id: string) => {
    const tasks = get().tasks.map((t) =>
      t.id === id ? { ...t, completed: !t.completed } : t
    );
    set({ tasks });
    saveTasks(tasks);
  },

  /** 设置当前正在进行的任务 */
  setCurrentTask: (id: string | null) => {
    set({ currentTaskId: id });
  },
}));

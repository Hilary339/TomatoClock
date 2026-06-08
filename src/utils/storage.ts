// ============================================================
// 🍅 番茄钟应用 - localStorage 读写封装
// 负责将数据持久化到浏览器本地存储，并提供带默认值的读取
// ============================================================

import type { AppSettings, Task, DailyRecord } from '../types';

// --- 存储键名常量 ---
// 统一管理所有存储键名，避免硬编码字符串造成不一致
const KEYS = {
  SETTINGS: 'tomato_settings',
  TASKS: 'tomato_tasks',
  COMPLETED_COUNT: 'tomato_completed_count',
  DAILY_RECORDS: 'tomato_daily_records',
} as const;

// --- 设置相关 ---

/** 默认设置：工作25分钟 + 短休5分钟 + 长休15分钟 */
const DEFAULT_SETTINGS: AppSettings = {
  workDuration: 25,
  shortBreakDuration: 5,
  longBreakDuration: 15,
  theme: 'light',
  autoStartNext: false,
};

/** 从 localStorage 读取用户设置，缺失时返回默认值 */
export function getSettings(): AppSettings {
  try {
    const raw = localStorage.getItem(KEYS.SETTINGS);
    if (!raw) return { ...DEFAULT_SETTINGS };
    // 合并：确保新增字段有默认值
    return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
  } catch {
    // 解析失败时返回默认值（用户之前可能手动修改了 localStorage）
    return { ...DEFAULT_SETTINGS };
  }
}

/** 将用户设置写入 localStorage */
export function saveSettings(settings: AppSettings): void {
  try {
    localStorage.setItem(KEYS.SETTINGS, JSON.stringify(settings));
  } catch (e) {
    console.error('保存设置失败:', e);
  }
}

// --- 任务相关 ---

/** 从 localStorage 读取任务列表 */
export function getTasks(): Task[] {
  try {
    const raw = localStorage.getItem(KEYS.TASKS);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

/** 将任务列表写入 localStorage */
export function saveTasks(tasks: Task[]): void {
  try {
    localStorage.setItem(KEYS.TASKS, JSON.stringify(tasks));
  } catch (e) {
    console.error('保存任务失败:', e);
  }
}

// --- 番茄完成数相关 ---

/** 读取累计完成的番茄总数 */
export function getCompletedCount(): number {
  try {
    const raw = localStorage.getItem(KEYS.COMPLETED_COUNT);
    return raw ? parseInt(raw, 10) : 0;
  } catch {
    return 0;
  }
}

/** 递增累计完成番茄数（+1）并返回新值 */
export function incrementCompletedCount(): number {
  const current = getCompletedCount();
  const next = current + 1;
  localStorage.setItem(KEYS.COMPLETED_COUNT, String(next));
  return next;
}

// --- 每日完成记录 ---

/** 从 localStorage 读取每日番茄完成记录 */
export function getDailyRecords(): DailyRecord[] {
  try {
    const raw = localStorage.getItem(KEYS.DAILY_RECORDS);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

/**
 * 记录当日完成的一个番茄
 * - 若当天已有记录，则 +1
 * - 若当天无记录，则新增一条
 */
export function recordDailyTomato(): DailyRecord[] {
  const records = getDailyRecords();
  const today = new Date().toISOString().split('T')[0]; // "2026-06-08"

  const existing = records.find((r) => r.date === today);
  if (existing) {
    existing.count += 1;
  } else {
    records.push({ date: today, count: 1 });
  }

  // 只保留最近30天的记录，避免数据膨胀
  const trimmed = records.slice(-30);
  localStorage.setItem(KEYS.DAILY_RECORDS, JSON.stringify(trimmed));
  return trimmed;
}

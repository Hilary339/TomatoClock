// ============================================================
// 🍅 番茄钟应用 - 统计数据计算 Hook
// 从 localStorage 的原始数据计算出今日/本周/总计等统计信息
// ============================================================

import { useMemo } from 'react';
import { useTimerStore } from '../store/useTimerStore';
import { getDailyRecords } from '../utils/storage';
import { getTodayStr, getWeekStartStr, getLast7DaysLabels } from '../utils/time';
import type { Stats } from '../types';

/**
 * useStats - 计算番茄统计数据
 *
 * 响应式地计算：
 * - 今日完成番茄数
 * - 本周完成番茄数
 * - 历史总完成番茄数
 * - 过去7天每日完成数据（用于趋势图）
 *
 * 依赖 completedPomodoros 的变化自动重新计算
 */
export function useStats(): Stats {
  // 订阅计数值变化，触发重新计算
  const completedPomodoros = useTimerStore((s) => s.completedPomodoros);

  return useMemo(() => {
    const records = getDailyRecords();
    const today = getTodayStr();
    const weekStart = getWeekStartStr();
    const labels = getLast7DaysLabels();

    // 计算今日完成数
    const todayRecord = records.find((r) => r.date === today);
    const todayCount = todayRecord ? todayRecord.count : 0;

    // 计算本周完成数（周一到周日）
    const weekCount = records
      .filter((r) => r.date >= weekStart && r.date <= today)
      .reduce((sum, r) => sum + r.count, 0);

    // 计算总计（来自 persistent 计数）
    const totalCount = completedPomodoros;

    // 构建最近7天的每日记录数组（用于趋势图，缺失的填0）
    const dailyRecords = labels.map((label) => {
      // 将 "MM/DD" 格式标签转回 "YYYY-MM-DD"
      const [month, day] = label.split('/');
      const year = new Date().getFullYear();
      const dateStr = `${year}-${month}-${day}`;

      const record = records.find((r) => r.date === dateStr);
      return { date: dateStr, count: record ? record.count : 0 };
    });

    return {
      today: todayCount,
      total: totalCount,
      week: weekCount,
      dailyRecords,
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [completedPomodoros]);
}

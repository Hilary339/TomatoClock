// ============================================================
// 🍅 番茄钟应用 - 时间格式化工具函数
// ============================================================

/**
 * 将秒数格式化为 MM:SS 显示格式
 * @param seconds 总秒数
 * @returns "25:00" 格式的字符串
 *
 * @example
 * formatTime(1500) // "25:00"
 * formatTime(65)   // "01:05"
 */
export function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

/**
 * 将分钟转换为秒
 * @param minutes 分钟数
 * @returns 秒数
 */
export function minutesToSeconds(minutes: number): number {
  return minutes * 60;
}

/**
 * 计算进度百分比（0-100）
 * @param remaining 剩余秒数
 * @param total 总秒数
 * @returns 已用时间的百分比（0 = 刚开始, 100 = 已完成）
 */
export function calcProgress(remaining: number, total: number): number {
  if (total === 0) return 0;
  return Math.round(((total - remaining) / total) * 100);
}

/**
 * 获取今天日期字符串 "YYYY-MM-DD"
 */
export function getTodayStr(): string {
  return new Date().toISOString().split('T')[0];
}

/**
 * 获取本周起始日期（周一）的字符串
 */
export function getWeekStartStr(): string {
  const now = new Date();
  const day = now.getDay(); // 周日=0, 周六=6
  const diff = now.getDate() - day + (day === 0 ? -6 : 1); // 回到周一
  const monday = new Date(now.setDate(diff));
  return monday.toISOString().split('T')[0];
}

/**
 * 生成过去7天的日期标签（用于趋势图横轴）
 * @returns 日期字符串数组，如 ["06/02", "06/03", ...]
 */
export function getLast7DaysLabels(): string[] {
  const labels: string[] = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    labels.push(`${String(d.getMonth() + 1).padStart(2, '0')}/${String(d.getDate()).padStart(2, '0')}`);
  }
  return labels;
}

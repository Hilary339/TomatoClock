// ============================================================
// 🍅 番茄钟应用 - 计时器核心 Hook
// 负责驱动 setInterval 倒计时、切换模式、管理文档标题
// ============================================================

import { useEffect, useRef } from 'react';
import { useTimerStore } from '../store/useTimerStore';
import { playNotificationSound } from '../utils/sound';
import { formatTime } from '../utils/time';

/**
 * useTimer - 核心计时逻辑
 *
 * 职责：
 * 1. 每秒 tick 一次（仅 status === 'running' 时生效）
 * 2. 计时结束时播放提示音 + 发送浏览器通知
 * 3. 实时更新页面标题显示剩余时间
 * 4. 组件卸载时自动清理 interval
 */
export function useTimer() {
  const { status, mode, timeLeft, tick } = useTimerStore();
  const prevTimeLeftRef = useRef(timeLeft);

  // --- 驱动 setInterval ---
  useEffect(() => {
    // 每秒执行一次 tick
    const id = setInterval(() => {
      tick();
    }, 1000);

    return () => clearInterval(id);
  }, [tick]);

  // --- 检测计时结束：播放提示音 + 通知 ---
  useEffect(() => {
    const prev = prevTimeLeftRef.current;
    // 当剩余时间从 1 跳变到更大的值，说明新的一轮开始了
    if (prev === 1 && timeLeft > 1) {
      // 播放提示音
      playNotificationSound();

      // 发送浏览器通知
      if (Notification.permission === 'granted') {
        const titles: Record<string, string> = {
          work: '🍅 工作时间结束！休息一下吧~',
          shortBreak: '☕ 短休息结束，准备继续工作！',
          longBreak: '🌴 长休息结束，开始新的一轮！',
        };
        new Notification('番茄钟提醒', {
          body: titles[mode] || '计时结束',
          icon: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y=".9em" font-size="90">🍅</text></svg>',
        });
      }
    }
    prevTimeLeftRef.current = timeLeft;
  }, [timeLeft, mode]);

  // --- 更新页面标题：动态显示剩余时间 ---
  useEffect(() => {
    const modeLabels: Record<string, string> = {
      work: '专注',
      shortBreak: '短休',
      longBreak: '长休',
    };
    if (status === 'running') {
      document.title = `${formatTime(timeLeft)} | ${modeLabels[mode]} · 番茄钟`;
    } else if (status === 'paused') {
      document.title = `⏸ ${formatTime(timeLeft)} | ${modeLabels[mode]} · 番茄钟`;
    } else {
      document.title = '🍅 番茄钟';
    }
  }, [timeLeft, mode, status]);
}

// ============================================================
// 🍅 番茄钟应用 - 浏览器通知权限 Hook
// 负责请求通知权限和管理通知状态
// ============================================================

import { useState, useEffect, useCallback } from 'react';
import { resumeAudioContext } from '../utils/sound';

/**
 * useNotification - 管理浏览器通知权限与音频上下文
 *
 * 职责：
 * 1. 请求浏览器通知权限
 * 2. 提供权限状态供 UI 展示
 * 3. 在用户首次交互时恢复 AudioContext（绕过自动播放限制）
 */
export function useNotification() {
  const [permission, setPermission] = useState<NotificationPermission>('default');

  // 初始化：读取当前权限状态
  useEffect(() => {
    if ('Notification' in window) {
      setPermission(Notification.permission);
    }
  }, []);

  /** 请求通知权限 */
  const requestPermission = useCallback(async () => {
    if (!('Notification' in window)) {
      console.warn('当前浏览器不支持 Notification API');
      return;
    }
    const result = await Notification.requestPermission();
    setPermission(result);
    // 顺便恢复 AudioContext（用户手势后才能播放声音）
    resumeAudioContext();
  }, []);

  return { permission, requestPermission };
}

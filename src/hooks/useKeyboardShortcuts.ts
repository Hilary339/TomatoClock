// ============================================================
// 🍅 番茄钟应用 - 键盘快捷键 Hook
// 全局监听按键，触发对应操作
// ============================================================

import { useEffect } from 'react';
import { useTimerStore } from '../store/useTimerStore';
import { resumeAudioContext } from '../utils/sound';

/**
 * useKeyboardShortcuts - 注册全局键盘快捷键
 *
 * 快捷键说明：
 * - 空格键：开始 / 暂停 / 继续（不拦截输入框中的空格）
 * - R 键：重置计时器
 *
 * @param onOpenSettings 打开设置面板的回调（由 S 键触发）
 * @param onFocusTaskInput 聚焦任务输入框的回调（由 N 键触发）
 */
export function useKeyboardShortcuts(
  onOpenSettings?: () => void,
  onFocusTaskInput?: () => void
) {
  const { status, start, pause, resume, reset } = useTimerStore();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // 如果用户正在输入框中打字，不触发快捷键
      const target = e.target as HTMLElement;
      const isInputFocused =
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.isContentEditable;

      // 空格键：开始 / 暂停 / 继续（仅在非输入框时生效）
      if (e.code === 'Space' && !isInputFocused) {
        e.preventDefault(); // 阻止页面滚动
        // 恢复 AudioContext（用户手势）
        resumeAudioContext();

        if (status === 'idle') {
          start();
        } else if (status === 'running') {
          pause();
        } else if (status === 'paused') {
          resume();
        }
      }

      // R 键：重置（仅在非输入框时生效）
      if (e.code === 'KeyR' && !isInputFocused) {
        e.preventDefault();
        reset();
      }

      // S 键：打开设置面板
      if (e.code === 'KeyS' && !isInputFocused) {
        e.preventDefault();
        onOpenSettings?.();
      }

      // N 键：聚焦任务输入框
      if (e.code === 'KeyN' && !isInputFocused) {
        e.preventDefault();
        onFocusTaskInput?.();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [status, start, pause, resume, reset, onOpenSettings, onFocusTaskInput]);
}

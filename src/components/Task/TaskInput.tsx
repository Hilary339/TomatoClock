// ============================================================
// 🍅 番茄钟应用 - 添加任务输入框
// ============================================================

import React, { useState, useRef, useImperativeHandle, forwardRef } from 'react';
import { Plus } from 'lucide-react';
import { useTaskStore } from '../../store/useTaskStore';

/**
 * TaskInput 暴露给父组件的方法（通过 ref）
 */
export interface TaskInputHandle {
  focus: () => void;
}

/**
 * TaskInput - 任务添加输入框
 *
 * 功能：
 * 1. 输入任务内容，按回车或点击加号按钮添加
 * 2. 空内容不允许添加
 * 3. 支持通过 ref.focus() 被外部聚焦（配合快捷键 N）
 *
 * 使用 forwardRef 暴露 focus 方法，配合键盘快捷键
 */
export const TaskInput = forwardRef<TaskInputHandle>((_props, ref) => {
  const [value, setValue] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const addTask = useTaskStore((s) => s.addTask);

  // 暴露 focus() 给父组件
  useImperativeHandle(ref, () => ({
    focus: () => {
      inputRef.current?.focus();
    },
  }));

  /** 处理任务添加 */
  const handleAdd = () => {
    const trimmed = value.trim();
    if (!trimmed) return; // 空内容不添加
    addTask(trimmed);
    setValue('');
    inputRef.current?.focus(); // 添加后保持聚焦，方便连续添加
  };

  /** 按回车添加 */
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAdd();
    }
  };

  return (
    <div className="flex items-center gap-2">
      <input
        ref={inputRef}
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="添加任务，开始专注..."
        aria-label="添加新任务"
        className="
          flex-1 px-4 py-2.5
          bg-white/80 dark:bg-slate-900/80
          backdrop-blur-sm
          border border-slate-200 dark:border-slate-700
          rounded-xl
          text-sm text-slate-800 dark:text-slate-200
          placeholder:text-slate-400 dark:placeholder:text-slate-500
          outline-none
          transition-all duration-200
          focus:border-tomato-400 dark:focus:border-tomato-500
          focus:ring-2 focus:ring-tomato-400/20
        "
      />
      <button
        onClick={handleAdd}
        disabled={!value.trim()}
        title="添加任务 (Enter)"
        aria-label="添加任务"
        className="
          flex items-center justify-center
          w-10 h-10 rounded-xl
          bg-tomato-500 hover:bg-tomato-600
          disabled:bg-slate-300 dark:disabled:bg-slate-700
          disabled:cursor-not-allowed
          text-white
          transition-all duration-200
          transform active:scale-90
          focus:outline-none focus:ring-2 focus:ring-tomato-400
        "
      >
        <Plus size={18} />
      </button>
    </div>
  );
});

TaskInput.displayName = 'TaskInput';

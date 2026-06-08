// ============================================================
// 🍅 番茄钟应用 - 单条任务条目
// ============================================================

import React from 'react';
import { Check, Trash2, Play } from 'lucide-react';
import type { Task } from '../../types';
import { useTaskStore } from '../../store/useTaskStore';

/**
 * TaskItem 组件属性
 */
interface TaskItemProps {
  task: Task;
  /** 是否为当前正在执行的任务 */
  isCurrent: boolean;
}

/**
 * TaskItem - 单条任务展示
 *
 * 功能：
 * 1. 点击复选框切换完成状态
 * 2. 点击播放按钮设为当前任务
 * 3. 点击删除按钮移除任务
 * 4. 已完成的任务文字有删除线
 */
export const TaskItem: React.FC<TaskItemProps> = ({ task, isCurrent }) => {
  const { toggleTask, removeTask, setCurrentTask } = useTaskStore();

  return (
    <div
      className={`
        group flex items-center gap-2.5 px-3 py-2.5
        rounded-xl
        transition-all duration-200
        hover:bg-slate-50 dark:hover:bg-slate-800/50
        ${isCurrent ? 'bg-tomato-50 dark:bg-tomato-500/10 ring-1 ring-tomato-200 dark:ring-tomato-500/20' : ''}
      `}
    >
      {/* 完成状态复选框（自定义圆形 checkbox） */}
      <button
        onClick={() => toggleTask(task.id)}
        title={task.completed ? '标记为未完成' : '标记为已完成'}
        aria-label={task.completed ? '标记为未完成' : '标记为已完成'}
        className={`
          flex-shrink-0 w-5 h-5 rounded-full
          border-2 flex items-center justify-center
          transition-all duration-200
          ${
            task.completed
              ? 'bg-emerald-500 border-emerald-500'
              : 'border-slate-300 dark:border-slate-600 hover:border-tomato-400'
          }
        `}
      >
        {task.completed && <Check size={12} className="text-white" />}
      </button>

      {/* 任务文字 */}
      <span
        className={`
          flex-1 text-sm text-slate-700 dark:text-slate-300
          transition-all duration-200
          ${task.completed ? 'line-through text-slate-400 dark:text-slate-500' : ''}
        `}
      >
        {task.text}
      </span>

      {/* 操作按钮组（鼠标悬停时显示） */}
      <div className="flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
        {/* 设为首前任务按钮 */}
        {!task.completed && (
          <button
            onClick={() => setCurrentTask(isCurrent ? null : task.id)}
            title={isCurrent ? '取消当前任务' : '设为当前任务'}
            aria-label={isCurrent ? '取消当前任务' : '设为当前任务'}
            className={`
              p-1.5 rounded-lg transition-colors duration-150
              ${
                isCurrent
                  ? 'text-tomato-500 bg-tomato-100 dark:bg-tomato-500/20'
                  : 'text-slate-400 hover:text-tomato-500 hover:bg-tomato-50 dark:hover:bg-tomato-500/10'
              }
            `}
          >
            <Play size={14} />
          </button>
        )}

        {/* 删除按钮 */}
        <button
          onClick={() => removeTask(task.id)}
          title="删除任务"
          aria-label="删除任务"
          className="
            p-1.5 rounded-lg
            text-slate-400 hover:text-red-500
            hover:bg-red-50 dark:hover:bg-red-500/10
            transition-colors duration-150
          "
        >
          <Trash2 size={14} />
        </button>
      </div>
    </div>
  );
};

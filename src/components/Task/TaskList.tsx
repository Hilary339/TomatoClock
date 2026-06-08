// ============================================================
// 🍅 番茄钟应用 - 任务列表容器
// ============================================================

import React from 'react';
import { ListTodo } from 'lucide-react';
import { useTaskStore } from '../../store/useTaskStore';
import { TaskItem } from './TaskItem';

/**
 * TaskList - 任务列表容器
 *
 * 展示所有任务，按创建时间降序排列（最新的在最上面）
 * 空列表时显示引导文案
 */
export const TaskList: React.FC = () => {
  const tasks = useTaskStore((s) => s.tasks);
  const currentTaskId = useTaskStore((s) => s.currentTaskId);

  // 未完成任务在上，已完成任务在下
  const sortedTasks = [...tasks].sort((a, b) => {
    // 未完成优先
    if (a.completed !== b.completed) return a.completed ? 1 : -1;
    // 同组内按创建时间降序
    return b.createdAt - a.createdAt;
  });

  return (
    <div className="space-y-1">
      {/* 标题 */}
      <div className="flex items-center gap-2 mb-3">
        <ListTodo size={16} className="text-slate-500 dark:text-slate-400" />
        <span className="text-sm font-semibold text-slate-600 dark:text-slate-400">
          任务列表
          {tasks.length > 0 && (
            <span className="ml-1 text-xs text-slate-400">
              ({tasks.filter((t) => t.completed).length}/{tasks.length})
            </span>
          )}
        </span>
      </div>

      {/* 任务列表 */}
      {sortedTasks.length > 0 ? (
        <div className="max-h-64 overflow-y-auto space-y-0.5 scrollbar-thin">
          {sortedTasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              isCurrent={task.id === currentTaskId}
            />
          ))}
        </div>
      ) : (
        // 空状态引导
        <div className="py-8 text-center">
          <p className="text-sm text-slate-400 dark:text-slate-500">
            暂无任务，添加一个任务开始专注吧 ✨
          </p>
        </div>
      )}
    </div>
  );
};

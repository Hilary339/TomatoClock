// ============================================================
// 🍅 番茄钟应用 - 本周完成趋势柱状图
// 使用 Recharts 库绘制最近7天的完成番茄数
// ============================================================

import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import { GlassCard } from '../Layout/GlassCard';
import { getLast7DaysLabels } from '../../utils/time';
import { getDailyRecords } from '../../utils/storage';

/**
 * TrendChart - 趋势柱状图
 *
 * 展示最近7天每日完成的番茄数量
 * 当天数据使用番茄红高亮，其他天使用浅灰色
 */
export const TrendChart: React.FC = () => {
  const labels = getLast7DaysLabels();
  const records = getDailyRecords();
  const todayLabel = labels[labels.length - 1]; // 最后一个是今天

  // 将数据按标签映射
  const data = labels.map((label) => {
    const [month, day] = label.split('/');
    const year = new Date().getFullYear();
    const dateStr = `${year}-${month}-${day}`;
    const record = records.find((r) => r.date === dateStr);
    return {
      date: label,
      count: record ? record.count : 0,
      isToday: label === todayLabel,
    };
  });

  return (
    <GlassCard>
      <h3 className="text-sm font-semibold text-slate-600 dark:text-slate-400 mb-3">
        📊 近7天完成趋势
      </h3>

      <div className="w-full h-40">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 5, right: 5, bottom: 5, left: -20 }}>
            {/* X 轴：日期 */}
            <XAxis
              dataKey="date"
              tick={{ fontSize: 11, fill: '#94a3b8' }}
              tickLine={false}
              axisLine={false}
            />
            {/* Y 轴：数量（不显示，保持图面干净） */}
            <YAxis
              allowDecimals={false}
              tick={{ fontSize: 10, fill: '#94a3b8' }}
              tickLine={false}
              axisLine={false}
              width={20}
            />
            {/* 悬浮提示 */}
            <Tooltip
              cursor={{ fill: 'rgba(255, 99, 71, 0.08)' }}
              contentStyle={{
                backgroundColor: 'rgba(255,255,255,0.95)',
                border: '1px solid rgba(0,0,0,0.08)',
                borderRadius: '12px',
                fontSize: '13px',
                boxShadow: '0 4px 16px rgba(0,0,0,0.08)',
              }}
              formatter={(value: number) => [`${value} 个番茄`, '完成数']}
              labelStyle={{ fontWeight: 600, marginBottom: 4 }}
            />
            {/* 柱状图 */}
            <Bar dataKey="count" radius={[6, 6, 0, 0]} maxBarSize={32}>
              {data.map((entry, index) => (
                <Cell
                  key={index}
                  fill={entry.isToday ? '#FF6347' : '#cbd5e1'}
                  // 深色模式下的灰色
                  className={!entry.isToday ? 'dark:fill-slate-600' : ''}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* 无数据提示 */}
      {data.every((d) => d.count === 0) && (
        <p className="text-xs text-slate-400 dark:text-slate-500 text-center -mt-2">
          完成第一个番茄，开启你的统计之旅 🍅
        </p>
      )}
    </GlassCard>
  );
};

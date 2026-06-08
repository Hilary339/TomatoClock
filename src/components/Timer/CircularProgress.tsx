// ============================================================
// 🍅 番茄钟应用 - 圆形进度条（SVG 实现）
// 用环形 SVG 展示倒计时进度，支持平滑动画
// ============================================================

import React from 'react';

/**
 * CircularProgress 组件属性
 */
interface CircularProgressProps {
  /** 进度百分比 0-100 */
  percentage: number;
  /** SVG 圆环尺寸（px），默认 280 */
  size?: number;
  /** 圆环描边宽度（px），默认 6 */
  strokeWidth?: number;
  /** 圆环颜色（Tailwind CSS 颜色），默认 tomato-500 */
  color?: string;
}

/**
 * CircularProgress - SVG 圆形进度条
 *
 * 使用 SVG circle 元素绘制环形进度条
 * stroke-dasharray / stroke-dashoffset 控制进度
 * transition 实现平滑动画
 *
 * 原理：
 * - 圆的周长 = 2 * π * r
 * - dasharray = 周长
 * - dashoffset = 周长 * (1 - percentage / 100)
 * - 偏移量越大，可见弧越短
 */
export const CircularProgress: React.FC<CircularProgressProps> = ({
  percentage,
  size = 280,
  strokeWidth = 6,
  color = '#FF6347', // tomato-500
}) => {
  // 计算 SVG 参数
  const center = size / 2;
  const radius = center - strokeWidth; // 留出描边空间
  const circumference = 2 * Math.PI * radius;

  // dashoffset: 从满圆偏移量，percentage=0 时完全可见（相当于背景圈）
  // 注意：这里 percentage 表示已用时间的百分比
  const dashOffset = circumference * (1 - percentage / 100);

  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="transform -rotate-90" // 从顶部12点钟方向开始
      >
        {/* 背景圆环（灰色底圈） */}
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          className="text-slate-200 dark:text-slate-700"
        />

        {/* 进度圆环（番茄红） */}
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round" // 圆角端点，更美观
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          className="transition-[stroke-dashoffset] duration-1000 ease-linear"
        />
      </svg>

      {/* 中心内容区域（由父组件通过绝对定位填充 TimerDisplay） */}
    </div>
  );
};

// ============================================================
// 🍅 番茄钟应用 - 设置弹窗面板
// 用户可在此自定义工作和休息时长、自动开始等
// ============================================================

import React from 'react';
import { X, Clock, Keyboard as KeyboardIcon } from 'lucide-react';
import { useSettingsStore } from '../../store/useSettingsStore';

/**
 * SettingsPanel 组件属性
 */
interface SettingsPanelProps {
  /** 是否显示 */
  open: boolean;
  /** 关闭回调 */
  onClose: () => void;
}

/**
 * SettingsPanel - 设置弹窗
 *
 * 功能：
 * 1. 工作时间滑块 (1–60 分钟)
 * 2. 短休息时长滑块 (1–30 分钟)
 * 3. 长休息时长滑块 (1–60 分钟)
 * 4. 自动开始下一轮开关
 * 5. 键盘快捷键说明
 */
export const SettingsPanel: React.FC<SettingsPanelProps> = ({ open, onClose }) => {
  const {
    workDuration,
    shortBreakDuration,
    longBreakDuration,
    autoStartNext,
    setWorkDuration,
    setShortBreakDuration,
    setLongBreakDuration,
    setAutoStartNext,
  } = useSettingsStore();

  if (!open) return null;

  return (
    // 遮罩层
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4"
      onClick={onClose} // 点击遮罩关闭
    >
      {/* 弹窗卡片 - 毛玻璃效果 */}
      <div
        onClick={(e) => e.stopPropagation()} // 阻止冒泡
        className="
          w-full max-w-md
          bg-white/90 dark:bg-slate-800/90
          backdrop-blur-xl
          border border-white/40 dark:border-slate-700/50
          rounded-2xl shadow-glass-lg
          p-6
          max-h-[90vh] overflow-y-auto
          animate-in fade-in zoom-in-95
        "
      >
        {/* 头部：标题 + 关闭按钮 */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100">
            设置
          </h2>
          <button
            onClick={onClose}
            aria-label="关闭设置"
            className="
              p-1.5 rounded-lg text-slate-400
              hover:text-slate-600 hover:bg-slate-100
              dark:hover:text-slate-300 dark:hover:bg-slate-700
              transition-colors duration-150
            "
          >
            <X size={18} />
          </button>
        </div>

        {/* 工作时长 */}
        <SliderSetting
          label="⏱ 工作时间"
          value={workDuration}
          min={1}
          max={60}
          step={1}
          unit="分钟"
          onChange={setWorkDuration}
        />

        {/* 短休息时长 */}
        <SliderSetting
          label="☕ 短休息"
          value={shortBreakDuration}
          min={1}
          max={30}
          step={1}
          unit="分钟"
          onChange={setShortBreakDuration}
        />

        {/* 长休息时长 */}
        <SliderSetting
          label="🌴 长休息"
          value={longBreakDuration}
          min={1}
          max={60}
          step={1}
          unit="分钟"
          onChange={setLongBreakDuration}
        />

        {/* 分隔线 */}
        <hr className="my-5 border-slate-200 dark:border-slate-700" />

        {/* 自动开始下一轮开关 */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Clock size={16} className="text-slate-500" />
            <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
              自动开始下一轮
            </span>
          </div>
          {/* Toggle 开关 */}
          <button
            onClick={() => setAutoStartNext(!autoStartNext)}
            role="switch"
            aria-checked={autoStartNext}
            aria-label="自动开始下一轮"
            className={`
              relative w-11 h-6 rounded-full
              transition-colors duration-200
              ${autoStartNext ? 'bg-tomato-500' : 'bg-slate-300 dark:bg-slate-600'}
            `}
          >
            <span
              className={`
                absolute top-0.5 left-0.5
                w-5 h-5 rounded-full bg-white
                shadow-sm
                transition-transform duration-200
                ${autoStartNext ? 'translate-x-5' : 'translate-x-0'}
              `}
            />
          </button>
        </div>

        {/* 分隔线 */}
        <hr className="my-5 border-slate-200 dark:border-slate-700" />

        {/* 键盘快捷键说明 */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <KeyboardIcon size={16} className="text-slate-500" />
            <span className="text-sm font-semibold text-slate-600 dark:text-slate-400">
              键盘快捷键
            </span>
          </div>
          <div className="space-y-1.5 text-xs text-slate-500 dark:text-slate-400">
            <ShortcutRow keys="␣ 空格" desc="开始 / 暂停 / 继续" />
            <ShortcutRow keys="R" desc="重置计时器" />
            <ShortcutRow keys="S" desc="打开设置面板" />
            <ShortcutRow keys="N" desc="聚焦任务输入框" />
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================
// 子组件：滑块设置项
// ============================================================

interface SliderSettingProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  unit: string;
  onChange: (val: number) => void;
}

/** 单个滑块设置项 */
const SliderSetting: React.FC<SliderSettingProps> = ({
  label,
  value,
  min,
  max,
  step,
  unit,
  onChange,
}) => {
  return (
    <div className="mb-4">
      {/* 标签 + 当前值 */}
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
          {label}
        </span>
        <span className="text-sm font-bold text-tomato-500 tabular-nums">
          {value} {unit}
        </span>
      </div>

      {/* 滑块 */}
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="
          w-full h-1.5 rounded-full appearance-none
          bg-slate-200 dark:bg-slate-700
          cursor-pointer
          accent-tomato-500
          [&::-webkit-slider-thumb]:appearance-none
          [&::-webkit-slider-thumb]:w-5
          [&::-webkit-slider-thumb]:h-5
          [&::-webkit-slider-thumb]:rounded-full
          [&::-webkit-slider-thumb]:bg-tomato-500
          [&::-webkit-slider-thumb]:shadow-md
          [&::-webkit-slider-thumb]:cursor-pointer
          [&::-webkit-slider-thumb]:transition-transform
          [&::-webkit-slider-thumb]:duration-150
          [&::-webkit-slider-thumb]:hover:scale-110
        "
      />
    </div>
  );
};

// ============================================================
// 子组件：快捷键说明行
// ============================================================

interface ShortcutRowProps {
  keys: string;
  desc: string;
}

/** 单行快捷键说明 */
const ShortcutRow: React.FC<ShortcutRowProps> = ({ keys, desc }) => (
  <div className="flex items-center justify-between py-1">
    <kbd className="px-2 py-0.5 text-xs font-mono bg-slate-100 dark:bg-slate-700 rounded-md text-slate-600 dark:text-slate-300">
      {keys}
    </kbd>
    <span>{desc}</span>
  </div>
);

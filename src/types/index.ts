// ============================================================
// 🍅 番茄钟应用 - 全局类型定义
// ============================================================

// --- 计时器相关类型 ---

/** 计时器运行模式：工作 / 短休息 / 长休息 */
export type TimerMode = 'work' | 'shortBreak' | 'longBreak';

/** 计时器状态：空闲 / 运行中 / 已暂停 */
export type TimerStatus = 'idle' | 'running' | 'paused';

// --- 任务相关类型 ---

/** 单条任务的结构 */
export interface Task {
  id: string;          // 唯一标识（时间戳+随机数生成）
  text: string;        // 任务内容
  completed: boolean;  // 是否已完成
  createdAt: number;   // 创建时间戳 (ms)
}

// --- 用户设置相关类型 ---

/** 用户自定义设置 */
export interface AppSettings {
  /** 工作时间（分钟） */
  workDuration: number;
  /** 短休息时间（分钟） */
  shortBreakDuration: number;
  /** 长休息时间（分钟） */
  longBreakDuration: number;
  /** 主题模式：light | dark */
  theme: 'light' | 'dark';
  /** 每轮计时结束后是否自动开始下一轮 */
  autoStartNext: boolean;
}

// --- 统计数据相关类型 ---

/** 每日番茄完成记录（用于趋势图） */
export interface DailyRecord {
  date: string;   // ISO 日期字符串，如 "2026-06-08"
  count: number;  // 当天完成的番茄数
}

/** 完整的统计数据 */
export interface Stats {
  today: number;    // 今日完成数
  total: number;    // 历史总完成数
  week: number;     // 本周完成数
  dailyRecords: DailyRecord[]; // 最近7天的每日记录，用于趋势图
}

// --- 计时器 Store 状态 ---

/** 计时器 Store 的完整状态 */
export interface TimerState {
  status: TimerStatus;
  mode: TimerMode;
  timeLeft: number;           // 当前剩余秒数
  totalSeconds: number;       // 当前轮次的总秒数（用于计算进度百分比）
  completedPomodoros: number; // 累计完成番茄数（存在 localStorage）
  // 动作
  start: () => void;
  pause: () => void;
  resume: () => void;
  reset: () => void;
  tick: () => void;           // 每秒调用一次，减少 timeLeft
  setMode: (mode: TimerMode) => void;
}

// --- 任务 Store 状态 ---

/** 任务 Store 的完整状态 */
export interface TaskState {
  tasks: Task[];
  currentTaskId: string | null; // 当前聚焦的任务 ID
  addTask: (text: string) => void;
  removeTask: (id: string) => void;
  toggleTask: (id: string) => void;
  setCurrentTask: (id: string | null) => void;
}

// --- 设置 Store 状态 ---

/** 设置 Store 的完整状态 */
export interface SettingsState extends AppSettings {
  setWorkDuration: (minutes: number) => void;
  setShortBreakDuration: (minutes: number) => void;
  setLongBreakDuration: (minutes: number) => void;
  toggleTheme: () => void;
  setAutoStartNext: (auto: boolean) => void;
}

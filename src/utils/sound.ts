// ============================================================
// 🍅 番茄钟应用 - 音频生成与播放
// 使用 Web Audio API 合成提示音，无需外部音频文件
// ============================================================

/** 音频上下文（单例，避免重复创建） */
let audioContext: AudioContext | null = null;

/**
 * 获取或创建 AudioContext（懒初始化）
 * 浏览器要求 AudioContext 必须在用户手势后创建，这里在首次 play 时创建
 */
function getAudioContext(): AudioContext {
  if (!audioContext) {
    audioContext = new AudioContext();
  }
  return audioContext;
}

/**
 * 播放计时完成提示音
 * 使用三个简单的正弦波音符模拟"叮-叮-叮"效果
 * 听起来像厨房计时器的提示音，清脆悦耳
 */
export function playNotificationSound(): void {
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;

    // 三个音符的频率（Hz）和时间安排
    const notes = [
      { freq: 880, start: 0, duration: 0.15 },    // A5 - 第一声"叮"
      { freq: 1100, start: 0.2, duration: 0.15 },  // C#6 - 第二声"叮"
      { freq: 1320, start: 0.4, duration: 0.3 },   // E6 - 第三声"叮~"（稍长）
    ];

    notes.forEach(({ freq, start, duration }) => {
      // 创建振荡器（正弦波，声音纯净）
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + start);

      // 创建增益节点（控制音量，做出淡入淡出效果）
      const gain = ctx.createGain();
      // 音量包络：起始 → 峰值 → 淡出
      gain.gain.setValueAtTime(0, now + start);
      gain.gain.linearRampToValueAtTime(0.3, now + start + 0.02);  // 快速起音
      gain.gain.exponentialRampToValueAtTime(0.01, now + start + duration); // 渐弱

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now + start);
      osc.stop(now + start + duration + 0.05);
    });
  } catch (e) {
    // 音频播放失败不阻塞主流程（如某些浏览器限制自动播放）
    console.warn('提示音播放失败:', e);
  }
}

/**
 * 恢复被浏览器暂停的 AudioContext
 * 在用户首次点击页面时调用，解决浏览器的自动播放策略限制
 */
export function resumeAudioContext(): void {
  if (audioContext && audioContext.state === 'suspended') {
    audioContext.resume().catch(console.warn);
  }
}

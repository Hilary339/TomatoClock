// ============================================================
// 🍅 番茄钟应用 - 根组件
// 单页面应用，直接渲染 Home 页面
// ============================================================

import React from 'react';
import { Home } from './pages/Home';

/**
 * App - 应用根组件
 *
 * 当前为单页面应用，直接渲染主页
 * 后续可扩展路由（如：统计详情页、历史记录页等）
 */
const App: React.FC = () => {
  // 初始化深色模式（从 localStorage 读取）
  React.useEffect(() => {
    const settings = localStorage.getItem('tomato_settings');
    if (settings) {
      try {
        const parsed = JSON.parse(settings);
        if (parsed.theme === 'dark') {
          document.documentElement.classList.add('dark');
        }
      } catch {
        // 解析失败忽略，使用默认浅色模式
      }
    }
  }, []);

  return <Home />;
};

export default App;

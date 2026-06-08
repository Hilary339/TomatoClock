// ============================================================
// 🍅 番茄钟应用 - React 入口文件
// 挂载 App 组件到 DOM，导入全局样式
// ============================================================

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

// 创建 React 根节点并渲染
const root = document.getElementById('root');

if (!root) {
  throw new Error('找不到根节点 #root，请检查 index.html');
}

ReactDOM.createRoot(root).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

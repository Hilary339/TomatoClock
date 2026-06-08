import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // 开发服务器配置：自动打开浏览器
  server: {
    open: true,
    port: 3000,
  },
  // 生产构建配置
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
});

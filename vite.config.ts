import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@components': path.resolve(__dirname, './src/components'),
      '@services': path.resolve(__dirname, './src/services'),
      '@types': path.resolve(__dirname, './src/types'),
      '@utils': path.resolve(__dirname, './src/utils'),
      '@hooks': path.resolve(__dirname, './src/hooks'),
      '@store': path.resolve(__dirname, './src/store'),
      '@assets': path.resolve(__dirname, './src/assets'),
      '@shared': path.resolve(__dirname, './shared'),
    },
  },
  base: './', // Electron 需要相对路径
  server: {
    port: 13333,
    open: false, // Electron 模式下不自动打开浏览器
  },
  optimizeDeps: {
    // 强制在 dev 启动时预打包这些大依赖，减少首次加载抖动
    include: [
      'react',
      'react-dom',
      'react-router-dom',
      'zustand',
      'axios',
      'phaser',
      'lucide-react',
    ],
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      output: {
        // 优化 chunk 分割
        manualChunks: {
          'react-vendor': ['react', 'react-dom', 'react-router-dom'],
          'ui-vendor': ['lucide-react'],
          'game-vendor': ['phaser'],
        },
      },
    },
  },
})




/**
 * Electron Vite 构建配置
 * 用于构建 Electron 主进程和预加载脚本
 */
import { defineConfig } from 'vite';
import path from 'path';

export default defineConfig({
  build: {
    outDir: 'dist-electron',
    lib: {
      entry: {
        main: path.resolve(__dirname, 'electron/main/index.ts'),
        preload: path.resolve(__dirname, 'electron/preload/index.ts'),
      },
      formats: ['cjs'],
    },
    rollupOptions: {
      external: [
        'electron',
        'path',
        'fs',
        'url',
        'module',
        ...Object.keys(require('./package.json').dependencies || {}),
      ],
      output: {
        entryFileNames: '[name]/index.js',
      },
    },
    minify: process.env.NODE_ENV === 'production',
    sourcemap: process.env.NODE_ENV === 'development',
    emptyOutDir: true,
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
    browserField: false,
    mainFields: ['module', 'jsnext:main', 'jsnext'],
  },
});


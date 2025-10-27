/**
 * Electron Vite 构建配置
 * 用于构建 Electron 主进程和预加载脚本
 */
import { defineConfig } from 'vite';
import path from 'path';
import { readFileSync } from 'fs';

// 读取 package.json 依赖
const packageJson = JSON.parse(readFileSync(path.resolve(__dirname, 'package.json'), 'utf-8'));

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
        ...Object.keys(packageJson.dependencies || {}),
      ],
      output: {
        entryFileNames: '[name]/index.js',
        format: 'cjs',
        exports: 'auto',
      },
    },
    minify: process.env.NODE_ENV === 'production',
    sourcemap: process.env.NODE_ENV === 'development',
    emptyOutDir: false, // 不删除 dist-electron 目录，保留 package.json
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
    mainFields: ['module', 'jsnext:main', 'jsnext'],
  },
});


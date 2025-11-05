/**
 * Electron Vite 构建配置
 * 用于构建 Electron 主进程和预加载脚本
 */
import { defineConfig } from 'vite';
import path from 'path';
import { readFileSync, copyFileSync, mkdirSync, existsSync, readdirSync } from 'fs';

// 读取 package.json 依赖
const packageJson = JSON.parse(readFileSync(path.resolve(__dirname, 'package.json'), 'utf-8'));

// 自定义插件：复制 SQL 迁移文件
function copySqlFilesPlugin() {
  return {
    name: 'copy-sql-files',
    closeBundle() {
      const sqlSourceDir = path.resolve(__dirname, 'electron/database/migrations');
      const sqlTargetDir = path.resolve(__dirname, 'dist-electron/main');
      
      // 确保目标目录存在
      if (!existsSync(sqlTargetDir)) {
        mkdirSync(sqlTargetDir, { recursive: true });
      }
      
      // 复制所有 .sql 文件
      const files = readdirSync(sqlSourceDir);
      
      files.forEach((file: string) => {
        if (file.endsWith('.sql')) {
          const sourcePath = path.join(sqlSourceDir, file);
          const targetPath = path.join(sqlTargetDir, file);
          copyFileSync(sourcePath, targetPath);
          console.log(`✅ 复制 SQL 文件: ${file}`);
        }
      });
    },
  };
}

export default defineConfig({
  plugins: [copySqlFilesPlugin()],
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
        entryFileNames: '[name]/index.cjs',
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


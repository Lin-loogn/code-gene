/**
 * Electron 环境优化工具
 * 单一职责：提供Electron环境下的性能优化建议和配置
 */

/**
 * Electron 环境下的资源预加载优化建议
 */
export const electronOptimizationTips = {
  /**
   * 1. 预加载策略
   */
  preloadStrategy: {
    // 在Electron主进程中预加载资源
    mainProcess: `
      // 在主进程的 preload.js 中
      const { contextBridge, ipcRenderer } = require('electron');
      
      // 预加载关键资源
      const preloadResources = async () => {
        const resources = [
          './assets/images/bg01.jpeg',
          './assets/images/bg02.jpg',
          './assets/images/bg03.jpg',
          './assets/images/bg04.jpeg',
          './assets/images/vpet.png',
        ];
        
        for (const resource of resources) {
          try {
            await new Promise((resolve, reject) => {
              const img = new Image();
              img.onload = resolve;
              img.onerror = reject;
              img.src = resource;
            });
          } catch (error) {
            console.warn('Failed to preload resource:', resource);
          }
        }
      };
      
      // 在窗口创建前预加载
      preloadResources();
    `,
    
    // 在渲染进程中缓存资源
    rendererProcess: `
      // 在应用启动时预加载并缓存资源
      const imageCache = new Map();
      
      const preloadAndCache = async (url: string) => {
        if (imageCache.has(url)) return imageCache.get(url);
        
        const img = new Image();
        const promise = new Promise((resolve, reject) => {
          img.onload = () => resolve(img);
          img.onerror = reject;
          img.src = url;
        });
        
        imageCache.set(url, promise);
        return promise;
      };
    `,
  },

  /**
   * 2. 内存管理
   */
  memoryManagement: {
    // 限制同时加载的图片数量
    maxConcurrentLoads: 6,
    
    // 图片压缩建议
    imageCompression: `
      // 使用 WebP 格式减少文件大小
      // 在 vite.config.ts 中配置图片压缩
      export default defineConfig({
        build: {
          rollupOptions: {
            output: {
              assetFileNames: (assetInfo) => {
                if (assetInfo.name?.match(/\\.(png|jpe?g|gif|svg)$/)) {
                  return 'assets/images/[name]-[hash][extname]';
                }
                return 'assets/[name]-[hash][extname]';
              },
            },
          },
        },
      });
    `,
  },

  /**
   * 3. 缓存策略
   */
  cachingStrategy: {
    // 使用 Service Worker 缓存资源
    serviceWorker: `
      // 在 public/sw.js 中
      const CACHE_NAME = 'mascot-resources-v1';
      const urlsToCache = [
        '/assets/images/bg01.jpeg',
        '/assets/images/bg02.jpg',
        '/assets/images/bg03.jpg',
        '/assets/images/bg04.jpeg',
        '/assets/images/vpet.png',
      ];
      
      self.addEventListener('install', (event) => {
        event.waitUntil(
          caches.open(CACHE_NAME)
            .then((cache) => cache.addAll(urlsToCache))
        );
      });
    `,
    
    // 使用 IndexedDB 存储大文件
    indexedDB: `
      // 存储吉祥物动画帧
      const storeMascotFrames = async (frames) => {
        const db = await openDB('mascot-cache', 1, {
          upgrade(db) {
            db.createObjectStore('frames', { keyPath: 'id' });
          },
        });
        
        const tx = db.transaction('frames', 'readwrite');
        const store = tx.objectStore('frames');
        
        for (const frame of frames) {
          await store.put(frame);
        }
      };
    `,
  },

  /**
   * 4. 性能监控
   */
  performanceMonitoring: {
    // 监控资源加载时间
    loadTimeMonitoring: `
      const performanceObserver = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          if (entry.entryType === 'resource') {
            console.log('Resource loaded:', entry.name, entry.duration);
          }
        }
      });
      
      performanceObserver.observe({ entryTypes: ['resource'] });
    `,
    
    // 监控内存使用
    memoryMonitoring: `
      const checkMemoryUsage = () => {
        if ('memory' in performance) {
          const memory = (performance as any).memory;
          console.log('Memory usage:', {
            used: Math.round(memory.usedJSHeapSize / 1024 / 1024) + ' MB',
            total: Math.round(memory.totalJSHeapSize / 1024 / 1024) + ' MB',
            limit: Math.round(memory.jsHeapSizeLimit / 1024 / 1024) + ' MB',
          });
        }
      };
      
      setInterval(checkMemoryUsage, 30000); // 每30秒检查一次
    `,
  },
};

/**
 * 检查是否为Electron环境
 */
export const isElectron = (): boolean => {
  return typeof window !== 'undefined' && window.process && !!(window.process as any).type;
};

/**
 * 获取Electron环境下的优化配置
 */
export const getElectronOptimizationConfig = () => {
  if (!isElectron()) {
    return {
      concurrency: 4,
      enableCaching: false,
      enableCompression: false,
    };
  }

  return {
    concurrency: 8, // Electron环境下可以更高并发
    enableCaching: true,
    enableCompression: true,
    maxCacheSize: 50 * 1024 * 1024, // 50MB
  };
};

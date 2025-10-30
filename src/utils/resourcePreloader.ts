/**
 * 资源预加载工具
 * 单一职责：提供高效的资源预加载功能，优化Electron和浏览器性能
 */
import { ALL_ANIMATIONS, IDLE_ANIMATION_KEYS } from '@/components/mascot/animations';

interface PreloadOptions {
  concurrency?: number;
  priority?: string[];
  onProgress?: (loaded: number, total: number) => void;
}

export class ResourcePreloader {
  private loadedImages = new Set<string>();
  private loadingPromises = new Map<string, Promise<void>>();

  /**
   * 预加载单个图片
   */
  private preloadImage(url: string): Promise<void> {
    // 如果已经加载过，直接返回
    if (this.loadedImages.has(url)) {
      return Promise.resolve();
    }

    // 如果正在加载，返回现有的Promise
    if (this.loadingPromises.has(url)) {
      return this.loadingPromises.get(url)!;
    }

    const promise = new Promise<void>((resolve, reject) => {
      const img = new Image();
      img.onload = () => {
        this.loadedImages.add(url);
        this.loadingPromises.delete(url);
        resolve();
      };
      img.onerror = () => {
        this.loadingPromises.delete(url);
        reject(new Error(`Failed to load image: ${url}`));
      };
      img.src = url;
    });

    this.loadingPromises.set(url, promise);
    return promise;
  }

  /**
   * 批量预加载图片
   */
  private async preloadImages(urls: string[], options: PreloadOptions = {}): Promise<void> {
    const { concurrency = 6, onProgress } = options;
    let loadedCount = 0;

    for (let i = 0; i < urls.length; i += concurrency) {
      const batch = urls.slice(i, i + concurrency);
      const batchPromises = batch.map(async (url) => {
        try {
          await this.preloadImage(url);
          loadedCount++;
          onProgress?.(loadedCount, urls.length);
        } catch (error) {
          console.warn(`Failed to preload image: ${url}`, error);
        }
      });

      await Promise.allSettled(batchPromises);
    }
  }

  /**
   * 预加载吉祥物动画资源
   */
  async preloadMascotAnimations(options: PreloadOptions = {}): Promise<void> {
    const { priority = [] } = options;
    
    // 获取所有吉祥物图片资源
    const mascotImages = import.meta.glob('/src/assets/mascot/**/*.png', { eager: true, import: 'default' }) as Record<string, string>;
    
    // 收集需要预加载的图片URL
    const urlsToPreload: string[] = [];
    
    // 优先加载指定的动画
    const animationsToLoad = priority.length > 0 ? priority : [
      ...IDLE_ANIMATION_KEYS.slice(0, 3),
      'thinkHappy',
      'workWriteHappy',
      'stateSitHappy',
    ];

    animationsToLoad.forEach(animKey => {
      const animation = ALL_ANIMATIONS[animKey];
      if (animation) {
        animation.frames.forEach(frame => {
          const normalizedPath = frame.path.replace(/\\/g, '/');
          const imageKey = Object.keys(mascotImages).find(key => {
            const normalizedKey = key.replace(/\\/g, '/');
            return normalizedKey.endsWith(normalizedPath) || 
                   normalizedKey.includes(`/${normalizedPath}`) ||
                   normalizedKey.includes(normalizedPath);
          });
          
          if (imageKey && !urlsToPreload.includes(mascotImages[imageKey])) {
            urlsToPreload.push(mascotImages[imageKey]);
          }
        });
      }
    });

    await this.preloadImages(urlsToPreload, options);
  }

  /**
   * 预加载静态资源
   */
  async preloadStaticResources(options: PreloadOptions = {}): Promise<void> {
    // 使用动态导入避免路径问题
    const staticImages = [
      new URL('../../assets/images/vpet.png', import.meta.url).href,
      new URL('../../assets/images/bg01.jpeg', import.meta.url).href,
      new URL('../../assets/images/bg02.jpg', import.meta.url).href,
      new URL('../../assets/images/bg03.jpg', import.meta.url).href,
      new URL('../../assets/images/bg04.jpeg', import.meta.url).href,
    ];

    await this.preloadImages(staticImages, options);
  }

  /**
   * 预加载所有关键资源
   */
  async preloadAll(options: PreloadOptions = {}): Promise<void> {
    const { onProgress } = options;
    let totalLoaded = 0;
    let totalResources = 0;

    // 预加载静态资源
    await this.preloadStaticResources({
      ...options,
      onProgress: (loaded, total) => {
        totalLoaded += loaded;
        totalResources += total;
        onProgress?.(totalLoaded, totalResources);
      },
    });

    // 预加载吉祥物动画
    await this.preloadMascotAnimations({
      ...options,
      onProgress: (loaded, total) => {
        totalLoaded += loaded;
        totalResources += total;
        onProgress?.(totalLoaded, totalResources);
      },
    });
  }

  /**
   * 检查图片是否已加载
   */
  isImageLoaded(url: string): boolean {
    return this.loadedImages.has(url);
  }

  /**
   * 获取已加载的图片数量
   */
  getLoadedCount(): number {
    return this.loadedImages.size;
  }
}

// 创建全局预加载器实例
export const resourcePreloader = new ResourcePreloader();

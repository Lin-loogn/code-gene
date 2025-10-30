/**
 * 图片缓存系统
 * 单一职责：管理预加载的图片资源，提供全局缓存和复用
 */
class ImageCache {
  private cache = new Map<string, HTMLImageElement>();
  private loadingPromises = new Map<string, Promise<HTMLImageElement>>();

  /**
   * 预加载图片并缓存
   */
  async preloadImage(url: string): Promise<HTMLImageElement> {
    // 如果已经缓存，直接返回
    if (this.cache.has(url)) {
      return this.cache.get(url)!;
    }

    // 如果正在加载，返回现有的Promise
    if (this.loadingPromises.has(url)) {
      return this.loadingPromises.get(url)!;
    }

    // 创建新的加载Promise
    const promise = new Promise<HTMLImageElement>((resolve, reject) => {
      const img = new Image();
      img.onload = () => {
        this.cache.set(url, img);
        this.loadingPromises.delete(url);
        resolve(img);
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
   * 获取缓存的图片
   */
  getImage(url: string): HTMLImageElement | undefined {
    return this.cache.get(url);
  }

  /**
   * 检查图片是否已缓存
   */
  hasImage(url: string): boolean {
    return this.cache.has(url);
  }

  /**
   * 获取缓存大小
   */
  getCacheSize(): number {
    return this.cache.size;
  }

  /**
   * 清空缓存
   */
  clearCache(): void {
    this.cache.clear();
    this.loadingPromises.clear();
  }

  /**
   * 预加载多个图片
   */
  async preloadImages(urls: string[]): Promise<HTMLImageElement[]> {
    const promises = urls.map(url => this.preloadImage(url));
    return Promise.allSettled(promises).then(results => 
      results
        .filter((result): result is PromiseFulfilledResult<HTMLImageElement> => result.status === 'fulfilled')
        .map(result => result.value)
    );
  }
}

// 创建全局图片缓存实例
export const imageCache = new ImageCache();

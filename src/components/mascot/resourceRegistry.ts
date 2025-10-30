/**
 * 吉祥物动画资源注册表
 * 单一职责：在应用启动阶段预先建立 动画 → 帧索引 → 图片URL 的映射，
 * 供运行时组件直接读取，避免首次切换动画时出现“加载中”。
 */

export type AnimationFramesMap = Record<number, string>;

class MascotResourceRegistry {
  private animationKeyToFrames: Map<string, AnimationFramesMap> = new Map();
  private ready = false;

  setAnimationFrames(animKey: string, framesMap: AnimationFramesMap): void {
    this.animationKeyToFrames.set(animKey, framesMap);
  }

  setBulkAnimationFrames(entries: Array<[string, AnimationFramesMap]>): void {
    for (const [key, map] of entries) {
      this.animationKeyToFrames.set(key, map);
    }
  }

  getAnimationFrames(animKey: string): AnimationFramesMap | undefined {
    return this.animationKeyToFrames.get(animKey);
  }

  getAll(): Record<string, AnimationFramesMap> {
    const result: Record<string, AnimationFramesMap> = {};
    for (const [key, map] of this.animationKeyToFrames.entries()) {
      result[key] = map;
    }
    return result;
  }

  markReady(): void {
    this.ready = true;
  }

  isReady(): boolean {
    return this.ready;
  }
}

export const mascotResourceRegistry = new MascotResourceRegistry();



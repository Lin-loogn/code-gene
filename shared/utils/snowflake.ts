/**
 * 雪花算法ID生成器（共享版本）
 * 单一职责：生成全局唯一的64位ID
 * 可用于主进程和渲染进程
 */

/**
 * 简化版雪花算法
 * 格式：41位时间戳 + 10位机器ID + 12位序列号
 */
class SnowflakeIdGenerator {
  private epoch = 1609459200000; // 2021-01-01 00:00:00
  private workerIdBits = 10;
  private sequenceBits = 12;
  private maxWorkerId = -1 ^ (-1 << this.workerIdBits); // 1023
  private maxSequence = -1 ^ (-1 << this.sequenceBits); // 4095
  
  private workerId: number;
  private sequence = 0;
  private lastTimestamp = -1;
  
  constructor(workerId: number = 1) {
    if (workerId > this.maxWorkerId || workerId < 0) {
      throw new Error(`WorkerId must be between 0 and ${this.maxWorkerId}`);
    }
    this.workerId = workerId;
  }
  
  /**
   * 生成下一个ID
   */
  public nextId(): number {
    let timestamp = this.getCurrentTimestamp();
    
    // 时钟回拨检测
    if (timestamp < this.lastTimestamp) {
      throw new Error('Clock moved backwards. Refusing to generate id');
    }
    
    // 同一毫秒内，序列号自增
    if (timestamp === this.lastTimestamp) {
      this.sequence = (this.sequence + 1) & this.maxSequence;
      
      // 序列号溢出，等待下一毫秒
      if (this.sequence === 0) {
        timestamp = this.waitNextMillis(this.lastTimestamp);
      }
    } else {
      // 不同毫秒，序列号重置
      this.sequence = 0;
    }
    
    this.lastTimestamp = timestamp;
    
    // 组装ID
    const id = 
      ((timestamp - this.epoch) << (this.workerIdBits + this.sequenceBits)) |
      (this.workerId << this.sequenceBits) |
      this.sequence;
    
    return id;
  }
  
  /**
   * 获取当前时间戳
   */
  private getCurrentTimestamp(): number {
    return Date.now();
  }
  
  /**
   * 等待下一毫秒
   */
  private waitNextMillis(lastTimestamp: number): number {
    let timestamp = this.getCurrentTimestamp();
    while (timestamp <= lastTimestamp) {
      timestamp = this.getCurrentTimestamp();
    }
    return timestamp;
  }
}

// 创建默认实例（workerId=1）
const defaultGenerator = new SnowflakeIdGenerator(1);

/**
 * 生成雪花算法ID
 */
export function generateSnowflakeId(): number {
  return defaultGenerator.nextId();
}

/**
 * 生成字符串格式的雪花ID
 */
export function generateSnowflakeIdString(): string {
  return defaultGenerator.nextId().toString();
}

/**
 * 简化版：使用时间戳 + 随机数（用于前端场景）
 */
export function generateSimpleId(): number {
  return Date.now() * 1000 + Math.floor(Math.random() * 1000);
}

export default {
  generateSnowflakeId,
  generateSnowflakeIdString,
  generateSimpleId,
};








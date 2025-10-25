/**
 * 雪花算法ID生成器
 * 单一职责：生成全局唯一的64位ID
 * 
 * ID结构（64位）：
 * - 1位：符号位（始终为0）
 * - 41位：时间戳（毫秒级，可用69年）
 * - 10位：机器ID（支持1024台机器）
 * - 12位：序列号（每毫秒可生成4096个ID）
 */

class SnowflakeIdGenerator {
  // 起始时间戳（2024-01-01 00:00:00）
  private readonly epoch = 1704067200000n;
  
  // 机器ID（10位，0-1023）
  private readonly workerId: bigint;
  
  // 序列号（12位，0-4095）
  private sequence = 0n;
  
  // 上次生成ID的时间戳
  private lastTimestamp = -1n;
  
  // 位移量
  private readonly workerIdShift = 12n;
  private readonly timestampShift = 22n;
  
  // 最大值
  private readonly maxWorkerId = 1023n; // 2^10 - 1
  private readonly maxSequence = 4095n; // 2^12 - 1

  constructor(workerId?: number) {
    // 如果没有指定workerId，使用随机数
    if (workerId === undefined) {
      this.workerId = BigInt(Math.floor(Math.random() * 1024));
    } else {
      if (workerId < 0 || workerId > 1023) {
        throw new Error('workerId必须在0-1023之间');
      }
      this.workerId = BigInt(workerId);
    }
  }

  /**
   * 生成下一个ID
   */
  nextId(): string {
    let timestamp = BigInt(Date.now());

    // 时钟回拨检测
    if (timestamp < this.lastTimestamp) {
      throw new Error('时钟回拨检测：系统时钟被调整到过去的时间');
    }

    // 同一毫秒内，序列号递增
    if (timestamp === this.lastTimestamp) {
      this.sequence = (this.sequence + 1n) & this.maxSequence;
      
      // 序列号溢出，等待下一毫秒
      if (this.sequence === 0n) {
        timestamp = this.waitNextMillis(timestamp);
      }
    } else {
      // 不同毫秒，序列号重置
      this.sequence = 0n;
    }

    this.lastTimestamp = timestamp;

    // 组装ID
    const id = 
      ((timestamp - this.epoch) << this.timestampShift) |
      (this.workerId << this.workerIdShift) |
      this.sequence;

    // 返回字符串格式（避免JavaScript Number精度问题）
    return id.toString();
  }

  /**
   * 等待下一毫秒
   */
  private waitNextMillis(lastTimestamp: bigint): bigint {
    let timestamp = BigInt(Date.now());
    while (timestamp <= lastTimestamp) {
      timestamp = BigInt(Date.now());
    }
    return timestamp;
  }

  /**
   * 解析ID，获取时间戳
   */
  parseTimestamp(id: string): number {
    const bigId = BigInt(id);
    const timestamp = (bigId >> this.timestampShift) + this.epoch;
    return Number(timestamp);
  }

  /**
   * 解析ID，获取机器ID
   */
  parseWorkerId(id: string): number {
    const bigId = BigInt(id);
    const workerId = (bigId >> this.workerIdShift) & this.maxWorkerId;
    return Number(workerId);
  }

  /**
   * 解析ID，获取序列号
   */
  parseSequence(id: string): number {
    const bigId = BigInt(id);
    const sequence = bigId & this.maxSequence;
    return Number(sequence);
  }

  /**
   * 解析ID，获取完整信息
   */
  parseId(id: string): {
    timestamp: number;
    workerId: number;
    sequence: number;
    date: string;
  } {
    const timestamp = this.parseTimestamp(id);
    const workerId = this.parseWorkerId(id);
    const sequence = this.parseSequence(id);
    const date = new Date(timestamp).toISOString();

    return {
      timestamp,
      workerId,
      sequence,
      date
    };
  }
}

// 创建全局单例
let globalSnowflake: SnowflakeIdGenerator | null = null;

/**
 * 初始化雪花算法生成器
 * @param workerId 机器ID（0-1023），不传则随机生成
 */
export const initSnowflake = (workerId?: number) => {
  globalSnowflake = new SnowflakeIdGenerator(workerId);
};

/**
 * 生成雪花ID
 * @returns 雪花ID（字符串格式）
 */
export const generateSnowflakeId = (): string => {
  if (!globalSnowflake) {
    // 如果没有初始化，使用随机workerId自动初始化
    initSnowflake();
  }
  return globalSnowflake!.nextId();
};

/**
 * 解析雪花ID
 * @param id 雪花ID
 */
export const parseSnowflakeId = (id: string) => {
  if (!globalSnowflake) {
    initSnowflake();
  }
  return globalSnowflake!.parseId(id);
};

// 导出类（供高级用户自定义使用）
export { SnowflakeIdGenerator };





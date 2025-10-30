/**
 * 配置相关类型定义
 * 单一职责：定义配置流程相关的数据结构
 */

// 配置步骤类型
export type ConfigStep = 'initial' | 'gameOrientation' | 'gameType' | 'gameStyle' | 'gameControl' | 'recentGames';

// 选项类型
export interface ConfigOption {
  id: string;
  name: string;
  emoji: string;
  description?: string;
  lastEdit?: string;
}

// 问题类型
export interface ConfigQuestion {
  title: string;
  options: ConfigOption[];
}

/**
 * 日志工具
 * 单一职责：统一的日志管理
 */
import fs from 'fs';
import path from 'path';
import { app } from 'electron';

export enum LogLevel {
  DEBUG = 'DEBUG',
  INFO = 'INFO',
  WARN = 'WARN',
  ERROR = 'ERROR',
}

class Logger {
  private logFilePath: string;
  private isProduction: boolean;
  
  constructor() {
    const logsDir = path.join(app.getPath('userData'), 'logs');
    
    // 确保日志目录存在
    if (!fs.existsSync(logsDir)) {
      fs.mkdirSync(logsDir, { recursive: true });
    }
    
    // 日志文件名：app-YYYY-MM-DD.log
    const today = new Date().toISOString().split('T')[0];
    this.logFilePath = path.join(logsDir, `app-${today}.log`);
    this.isProduction = app.isPackaged;
  }
  
  /**
   * 格式化日志消息
   */
  private formatMessage(level: LogLevel, message: string, ...args: any[]): string {
    const timestamp = new Date().toISOString();
    const argsStr = args.length > 0 ? ' ' + JSON.stringify(args) : '';
    return `[${timestamp}] [${level}] ${message}${argsStr}`;
  }
  
  /**
   * 写入日志文件
   */
  private writeToFile(message: string): void {
    try {
      fs.appendFileSync(this.logFilePath, message + '\n', 'utf-8');
    } catch (error) {
      console.error('Failed to write log file:', error);
    }
  }
  
  /**
   * 记录日志
   */
  private log(level: LogLevel, message: string, ...args: any[]): void {
    const formattedMessage = this.formatMessage(level, message, ...args);
    
    // 控制台输出（开发环境）
    if (!this.isProduction || level === LogLevel.ERROR) {
      switch (level) {
        case LogLevel.DEBUG:
          console.debug(formattedMessage);
          break;
        case LogLevel.INFO:
          console.log(formattedMessage);
          break;
        case LogLevel.WARN:
          console.warn(formattedMessage);
          break;
        case LogLevel.ERROR:
          console.error(formattedMessage);
          break;
      }
    }
    
    // 写入文件（所有环境）
    this.writeToFile(formattedMessage);
  }
  
  /**
   * 调试日志
   */
  public debug(message: string, ...args: any[]): void {
    this.log(LogLevel.DEBUG, message, ...args);
  }
  
  /**
   * 信息日志
   */
  public info(message: string, ...args: any[]): void {
    this.log(LogLevel.INFO, message, ...args);
  }
  
  /**
   * 警告日志
   */
  public warn(message: string, ...args: any[]): void {
    this.log(LogLevel.WARN, message, ...args);
  }
  
  /**
   * 错误日志
   */
  public error(message: string, ...args: any[]): void {
    this.log(LogLevel.ERROR, message, ...args);
  }
  
  /**
   * 清理旧日志（保留最近30天）
   */
  public cleanOldLogs(): void {
    try {
      const logsDir = path.dirname(this.logFilePath);
      const files = fs.readdirSync(logsDir);
      const now = Date.now();
      const thirtyDaysAgo = now - 30 * 24 * 60 * 60 * 1000;
      
      files.forEach(file => {
        const filePath = path.join(logsDir, file);
        const stats = fs.statSync(filePath);
        
        if (stats.mtimeMs < thirtyDaysAgo) {
          fs.unlinkSync(filePath);
          this.info(`删除旧日志文件: ${file}`);
        }
      });
    } catch (error) {
      this.error('清理旧日志失败:', error);
    }
  }
}

// 创建单例
const logger = new Logger();

export default logger;








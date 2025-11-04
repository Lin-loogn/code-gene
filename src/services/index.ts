/**
 * Services 统一导出
 */
export * from './api';
export { default as gameApi } from './api';

// Mock API
export * from './mockApi';
export { default as mockApi } from './mockApi';

// 兼容旧的导入方式
export { default as api } from './api';


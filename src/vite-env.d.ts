/// <reference types="vite/client" />

// 扩展 Vite 的环境变量类型
interface ImportMetaEnv {
  // Vite 默认的环境变量
  readonly MODE: string
  readonly BASE_URL: string
  readonly PROD: boolean
  readonly DEV: boolean
  readonly SSR: boolean
  
  // 项目自定义的环境变量
  readonly VITE_API_BASE_URL?: string
  readonly VITE_USE_MOCK?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}




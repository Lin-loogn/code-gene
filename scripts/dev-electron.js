/**
 * Electron 开发模式启动脚本
 * 同时启动 Vite 开发服务器和 Electron
 */
import { spawn } from 'child_process';
import { createServer } from 'vite';

const VITE_PORT = 12354;
const VITE_DEV_SERVER_URL = `http://localhost:${VITE_PORT}`;

/**
 * 启动 Vite 开发服务器
 */
async function startVite() {
  const server = await createServer({
    configFile: './vite.config.ts',
    server: {
      port: VITE_PORT,
    },
  });

  await server.listen();
  console.log(`✅ Vite 开发服务器已启动: ${VITE_DEV_SERVER_URL}`);
  
  return server;
}

/**
 * 启动 Electron
 */
function startElectron() {
  console.log('🚀 正在启动 Electron...');
  
  const electronProcess = spawn(
    'electron',
    ['.'],
    {
      stdio: 'inherit',
      env: {
        ...process.env,
        NODE_ENV: 'development',
        VITE_DEV_SERVER_URL,
      },
    }
  );

  electronProcess.on('close', (code) => {
    console.log(`Electron 进程退出，代码: ${code}`);
    process.exit(code);
  });

  return electronProcess;
}

/**
 * 主函数
 */
async function main() {
  try {
    // 1. 启动 Vite 开发服务器
    const viteServer = await startVite();

    // 2. 等待一下确保服务器完全启动
    await new Promise(resolve => setTimeout(resolve, 2000));

    // 3. 启动 Electron
    const electronProcess = startElectron();

    // 4. 处理进程退出
    process.on('SIGINT', () => {
      console.log('\n正在关闭...');
      electronProcess.kill();
      viteServer.close();
      process.exit(0);
    });
  } catch (error) {
    console.error('启动失败:', error);
    process.exit(1);
  }
}

main();


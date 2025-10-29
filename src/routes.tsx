/**
 * 路由配置文件
 * 单一职责：定义应用的所有路由配置
 */
import { Navigate, RouteObject } from 'react-router-dom';
import { HomePage } from '@/pages/HomePage';
import { GameSelectePage } from '@/pages/GameSelectePage';
import { GameDevelopmentPage } from '@/pages/GameDevelopmentPage';
import { DevelopmentConfigPage } from '@/pages/DevelopmentConfigPage';
import { HelpPage } from '@/pages/HelpPage';
import { GamePlayPage } from '@/pages/GamePlayPage';
import { AnimationTestPage } from '@/pages/AnimationTestPage';

/**
 * 应用路由配置
 */
export const routes: RouteObject[] = [
  {
    path: '/',
    element: <HomePage />,
  },
  {
    path: '/home',
    element: <HomePage />,
  },
  {
    path: '/select',
    element: <GameSelectePage />,
  },
  {
    path: '/config',
    element: <DevelopmentConfigPage />,
  },
  {
    path: '/development',
    element: <GameDevelopmentPage />,
  },
  {
    path: '/play/:gameId',
    element: <GamePlayPage />,
  },
  {
    path: '/help',
    element: <HelpPage />,
  },
  {
    path: '/animation-test',
    element: <AnimationTestPage />,
  },
  {
    path: '*',
    element: <Navigate to="/" replace />,
  },
];


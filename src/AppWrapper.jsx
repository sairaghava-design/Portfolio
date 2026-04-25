import { Suspense, lazy } from 'react';
import { useTheme } from './context/ThemeContext';

// Lazy load both app versions
const AppV1 = lazy(() => import('./App'));
const AppV2 = lazy(() => import('@/src1/App'));

export default function AppWrapper() {
  const { theme } = useTheme();

  return (
    <Suspense fallback={<div className="flex items-center justify-center min-h-screen">Loading...</div>}>
      {theme === 'default' ? <AppV1 /> : <AppV2 />}
    </Suspense>
  );
}

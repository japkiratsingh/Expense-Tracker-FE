/**
 * AppLoader - Reusable Loading Component
 * Consistent loading states across the application
 */

import { Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface AppLoaderProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  text?: string;
  fullScreen?: boolean;
  className?: string;
}

const sizeClasses = {
  sm: 'h-4 w-4',
  md: 'h-6 w-6',
  lg: 'h-8 w-8',
  xl: 'h-12 w-12',
};

export function AppLoader({
  size = 'md',
  text,
  fullScreen = false,
  className,
}: AppLoaderProps) {
  const loader = (
    <div className={cn('flex flex-col items-center justify-center gap-3', className)}>
      <Loader2 className={cn('animate-spin text-primary', sizeClasses[size])} />
      {text && <p className="text-sm text-muted-foreground">{text}</p>}
    </div>
  );

  if (fullScreen) {
    return (
      <div className="flex h-screen items-center justify-center">
        {loader}
      </div>
    );
  }

  return loader;
}

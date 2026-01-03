/**
 * AppBadge - Reusable Badge Component
 * Wraps shadcn Badge with additional variants
 */

import { ReactNode } from 'react';
import { Badge, BadgeProps } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface AppBadgeProps extends Omit<BadgeProps, 'variant'> {
  variant?: 'default' | 'secondary' | 'outline' | 'destructive' | 'success' | 'warning' | 'info';
  children: ReactNode;
  className?: string;
  dot?: boolean;
}

const customVariants = {
  success: 'bg-green-500 hover:bg-green-600 text-white',
  warning: 'bg-yellow-500 hover:bg-yellow-600 text-white',
  info: 'bg-blue-500 hover:bg-blue-600 text-white',
};

export function AppBadge({ variant = 'default', children, className, dot, ...props }: AppBadgeProps) {
  const isCustomVariant = variant === 'success' || variant === 'warning' || variant === 'info';

  return (
    <Badge
      variant={isCustomVariant ? 'default' : variant}
      className={cn(
        isCustomVariant && customVariants[variant],
        className
      )}
      {...props}
    >
      {dot && <span className="mr-1 h-2 w-2 rounded-full bg-current" />}
      {children}
    </Badge>
  );
}

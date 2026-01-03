/**
 * AppEmptyState - Reusable Empty State Component
 * Display when no data is available
 */

import { ReactNode } from 'react';
import { AppText } from './app-text';
import { AppButton } from './app-button';
import { cn } from '@/lib/utils';

interface AppEmptyStateProps {
  icon?: ReactNode;
  title: string;
  description?: string;
  action?: {
    label: string;
    onClick: () => void;
  };
  className?: string;
}

export function AppEmptyState({
  icon,
  title,
  description,
  action,
  className,
}: AppEmptyStateProps) {
  return (
    <div className={cn('flex flex-col items-center justify-center py-12 text-center', className)}>
      {icon && <div className="mb-4 text-muted-foreground">{icon}</div>}
      <AppText variant="h4" className="mb-2">
        {title}
      </AppText>
      {description && (
        <AppText variant="muted" className="mb-6 max-w-md">
          {description}
        </AppText>
      )}
      {action && (
        <AppButton onClick={action.onClick}>
          {action.label}
        </AppButton>
      )}
    </div>
  );
}

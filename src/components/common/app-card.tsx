/**
 * AppCard - Reusable Card Component
 * Wraps shadcn Card with consistent styling
 */

import { ReactNode } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface AppCardProps {
  title?: string;
  description?: string;
  children: ReactNode;
  className?: string;
  headerAction?: ReactNode;
  noPadding?: boolean;
}

export function AppCard({
  title,
  description,
  children,
  className,
  headerAction,
  noPadding = false,
}: AppCardProps) {
  return (
    <Card className={cn(className)}>
      {(title || description || headerAction) && (
        <CardHeader className="flex flex-row items-center justify-between">
          <div className="space-y-1.5">
            {title && <CardTitle>{title}</CardTitle>}
            {description && <CardDescription>{description}</CardDescription>}
          </div>
          {headerAction && <div>{headerAction}</div>}
        </CardHeader>
      )}
      <CardContent className={cn(noPadding && 'p-0')}>
        {children}
      </CardContent>
    </Card>
  );
}

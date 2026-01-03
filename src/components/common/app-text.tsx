/**
 * AppText - Reusable Typography Component
 * Consistent text styling across the application
 */

import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

type TextVariant = 'h1' | 'h2' | 'h3' | 'h4' | 'body' | 'caption' | 'muted';

interface AppTextProps {
  variant?: TextVariant;
  children: ReactNode;
  className?: string;
  as?: keyof JSX.IntrinsicElements;
}

const variantClasses: Record<TextVariant, string> = {
  h1: 'text-4xl font-bold tracking-tight',
  h2: 'text-3xl font-bold tracking-tight',
  h3: 'text-2xl font-semibold',
  h4: 'text-xl font-semibold',
  body: 'text-base',
  caption: 'text-sm',
  muted: 'text-sm text-muted-foreground',
};

export function AppText({
  variant = 'body',
  children,
  className,
  as,
}: AppTextProps) {
  const Component = as || (variant.startsWith('h') ? (variant as 'h1' | 'h2' | 'h3' | 'h4') : 'p');

  return (
    <Component className={cn(variantClasses[variant], className)}>
      {children}
    </Component>
  );
}

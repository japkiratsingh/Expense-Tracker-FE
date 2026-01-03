/**
 * AppTextarea - Reusable Textarea Component
 * Wraps shadcn Textarea with consistent styling and behavior
 */

import { forwardRef, ComponentProps } from 'react';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';

interface AppTextareaProps extends ComponentProps<'textarea'> {
  label?: string;
  error?: string;
  helperText?: string;
  required?: boolean;
  maxLength?: number;
  showCharCount?: boolean;
}

export const AppTextarea = forwardRef<HTMLTextAreaElement, AppTextareaProps>(
  (
    {
      label,
      error,
      helperText,
      required,
      maxLength,
      showCharCount,
      className,
      value,
      ...props
    },
    ref
  ) => {
    const currentLength = value?.toString().length || 0;

    return (
      <div className="space-y-2">
        {label && (
          <Label htmlFor={props.id}>
            {label}
            {required && <span className="text-destructive ml-1">*</span>}
          </Label>
        )}
        <Textarea
          ref={ref}
          maxLength={maxLength}
          value={value}
          className={cn(
            error && 'border-destructive focus-visible:ring-destructive',
            className
          )}
          {...props}
        />
        <div className="flex justify-between">
          {error ? (
            <p className="text-sm text-destructive">{error}</p>
          ) : helperText ? (
            <p className="text-sm text-muted-foreground">{helperText}</p>
          ) : (
            <span />
          )}
          {showCharCount && maxLength && (
            <p className="text-sm text-muted-foreground">
              {currentLength}/{maxLength}
            </p>
          )}
        </div>
      </div>
    );
  }
);

AppTextarea.displayName = 'AppTextarea';

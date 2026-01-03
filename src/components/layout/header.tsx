'use client';

/**
 * Header Component
 * Top navigation bar with user menu
 */

import { Bell } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { UserMenu } from './user-menu';

export function Header() {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b bg-background px-6">
      <div className="flex items-center gap-4">
        <h2 className="text-lg font-semibold">Welcome back</h2>
      </div>

      <div className="flex items-center gap-4">
        {/* Notifications */}
        <Button variant="ghost" size="icon" className="relative">
          <Bell className="h-5 w-5" />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-primary" />
        </Button>

        {/* User Menu */}
        <UserMenu />
      </div>
    </header>
  );
}

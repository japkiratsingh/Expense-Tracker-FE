'use client';

/**
 * Tags Page
 */

import { useState } from 'react';
import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { TagList } from '@/components/tags/tag-list';
import { TagDialog } from '@/components/tags/tag-dialog';
import { useTags } from '@/lib/hooks/use-tags';
import { Skeleton } from '@/components/ui/skeleton';

export default function TagsPage() {
  const [dialogOpen, setDialogOpen] = useState(false);
  const { data: tags, isLoading } = useTags();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Tags</h1>
          <p className="text-muted-foreground">Label and organize your expenses with tags</p>
        </div>
        <Button onClick={() => setDialogOpen(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Add Tag
        </Button>
      </div>

      {/* List */}
      {isLoading ? (
        <Skeleton className="h-96" />
      ) : (
        <TagList tags={tags || []} />
      )}

      <TagDialog open={dialogOpen} onOpenChange={setDialogOpen} />
    </div>
  );
}

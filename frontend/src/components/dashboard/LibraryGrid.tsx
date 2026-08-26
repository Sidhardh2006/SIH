"use client";

import type { ChatSession } from "@/types/generation";
import { LibraryItemCard } from "./LibraryItemCard";

interface LibraryGridProps {
  sessions: ChatSession[];
}

export function LibraryGrid({ sessions }: LibraryGridProps) {
  if (sessions.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <p className="text-lg font-semibold text-foreground mb-2">Nothing here yet</p>
        <p className="text-sm text-muted-foreground">Generate some content to see it appear in your library.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {sessions.map((session) => (
        <LibraryItemCard key={session.id} session={session} />
      ))}
    </div>
  );
}

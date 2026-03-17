import { BookmarkItem } from './BookmarkItem';
import { SearchX } from 'lucide-react';
import type { Bookmark } from '../types';

interface Props {
  results: Bookmark[];
  query: string;
}

export function SearchResults({ results, query }: Props) {
  if (results.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-3 text-center animate-fade-in">
        <div className="flex items-center justify-center w-12 h-12 rounded-2xl bg-neutral-100 dark:bg-neutral-800">
          <SearchX size={22} className="text-neutral-400 dark:text-neutral-500" />
        </div>
        <div>
          <p className="text-sm font-medium text-neutral-700 dark:text-neutral-300">No bookmarks found</p>
          <p className="text-xs text-neutral-400 dark:text-neutral-500 mt-1">
            Try a different search term or browse by category
          </p>
        </div>
      </div>
    );
  }

  // Group results by category for display
  const grouped = new Map<string, Bookmark[]>();
  results.forEach((b) => {
    if (!grouped.has(b.category)) grouped.set(b.category, []);
    grouped.get(b.category)!.push(b);
  });

  return (
    <div className="space-y-6 animate-fade-in">
      {[...grouped.entries()].map(([category, items]) => (
        <div key={category}>
          <div className="px-3 pb-1 flex items-center gap-2">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-neutral-400 dark:text-neutral-500">
              {category}
            </h3>
            <span className="text-xs text-neutral-300 dark:text-neutral-600">·</span>
            <span className="text-xs text-neutral-400 dark:text-neutral-500">{items.length}</span>
          </div>
          <div>
            {items.map((b) => (
              <BookmarkItem key={b.id} bookmark={b} highlight={query} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

import { BookmarkItem } from './BookmarkItem';
import { SearchX, Sparkles } from 'lucide-react';
import type { Bookmark } from '../types';

interface Props {
  results: Bookmark[];
  query: string;
  relatedResults?: Bookmark[];
}

function SectionLabel({
  children,
  count,
  icon,
  dim,
}: {
  children: React.ReactNode;
  count?: number;
  icon?: React.ReactNode;
  dim?: boolean;
}) {
  return (
    <div className="flex items-center gap-2 px-3 mb-1">
      {icon && <span className={dim ? 'text-neutral-400 dark:text-neutral-500' : 'text-neutral-500 dark:text-neutral-400'}>{icon}</span>}
      <span
        className={`text-[11px] font-semibold uppercase tracking-widest ${
          dim
            ? 'text-neutral-400 dark:text-neutral-500'
            : 'text-neutral-500 dark:text-neutral-400'
        }`}
      >
        {children}
      </span>
      {count !== undefined && (
        <span className="text-[11px] text-neutral-300 dark:text-neutral-600 font-normal">
          {count}
        </span>
      )}
    </div>
  );
}

export function SearchResults({ results, query, relatedResults = [] }: Props) {
  const hasKeywordResults = results.length > 0;
  const hasRelated = relatedResults.length > 0;

  if (!hasKeywordResults && !hasRelated) {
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

  // Group keyword results by category
  const grouped = new Map<string, Bookmark[]>();
  results.forEach((b) => {
    if (!grouped.has(b.category)) grouped.set(b.category, []);
    grouped.get(b.category)!.push(b);
  });

  return (
    <div className="animate-fade-in space-y-6">

      {/* ── Keyword matches ───────────────────────────────────────────────── */}
      {hasKeywordResults && (
        <div>
          <SectionLabel count={results.length}>Matches</SectionLabel>
          <div className="space-y-4 mt-1">
            {[...grouped.entries()].map(([category, items]) => (
              <div key={category}>
                {grouped.size > 1 && (
                  <div className="px-3 py-1">
                    <span className="text-[10px] font-medium uppercase tracking-widest text-neutral-300 dark:text-neutral-600">
                      {category}
                    </span>
                  </div>
                )}
                {items.map((b) => (
                  <BookmarkItem key={b.id} bookmark={b} highlight={query} />
                ))}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── Recommended (semantic) ────────────────────────────────────────── */}
      {hasRelated && (
        <div className="animate-fade-in">
          {hasKeywordResults && (
            <div className="border-t border-neutral-100 dark:border-neutral-800 mb-5" />
          )}
          <SectionLabel
            count={relatedResults.length}
            icon={<Sparkles size={11} />}
            dim
          >
            Recommended
          </SectionLabel>
          <div className="mt-1">
            {relatedResults.map((b) => (
              <BookmarkItem key={b.id} bookmark={b} highlight="" />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

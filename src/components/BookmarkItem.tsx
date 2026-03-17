import { ExternalLink } from 'lucide-react';
import type { Bookmark } from '../types';

interface Props {
  bookmark: Bookmark;
  highlight?: string;
}

function getFaviconUrl(url: string): string {
  try {
    const hostname = new URL(url).hostname;
    return `https://www.google.com/s2/favicons?domain=${hostname}&sz=32`;
  } catch {
    return '';
  }
}

function highlightText(text: string, query: string): React.ReactNode {
  if (!query.trim()) return text;
  const regex = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
  const parts = text.split(regex);
  return parts.map((part, i) =>
    regex.test(part) ? (
      <mark
        key={i}
        className="bg-amber-200/80 dark:bg-amber-500/30 text-inherit rounded-sm px-0.5 not-italic"
      >
        {part}
      </mark>
    ) : (
      part
    )
  );
}

export function BookmarkItem({ bookmark, highlight = '' }: Props) {
  const faviconUrl = getFaviconUrl(bookmark.url);

  return (
    <a
      href={bookmark.url}
      target="_blank"
      rel="noopener noreferrer"
      className="
        group flex items-center gap-3 px-3 py-2.5 rounded-lg
        hover:bg-neutral-100 dark:hover:bg-neutral-800/60
        transition-colors duration-100
        text-neutral-700 dark:text-neutral-300
      "
    >
      {/* Favicon */}
      <div className="shrink-0 flex items-center justify-center w-5 h-5 rounded-md overflow-hidden">
        {faviconUrl ? (
          <img
            src={faviconUrl}
            alt=""
            className="w-4 h-4 object-contain"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = 'none';
            }}
          />
        ) : (
          <div className="w-4 h-4 rounded-sm bg-neutral-300 dark:bg-neutral-600" />
        )}
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-baseline gap-2">
          <span className="text-sm font-medium text-neutral-900 dark:text-white truncate group-hover:text-neutral-700 dark:group-hover:text-neutral-100 transition-colors">
            {highlightText(bookmark.title, highlight)}
          </span>
          <span className="shrink-0 text-xs text-neutral-400 dark:text-neutral-500 truncate max-w-[140px] hidden sm:block font-mono">
            {new URL(bookmark.url).hostname.replace('www.', '')}
          </span>
        </div>
        {bookmark.description && (
          <p className="text-xs text-neutral-500 dark:text-neutral-400 truncate mt-0.5 leading-relaxed">
            {highlightText(bookmark.description, highlight)}
          </p>
        )}
      </div>

      {/* External link indicator */}
      <ExternalLink
        size={13}
        className="shrink-0 opacity-0 group-hover:opacity-100 text-neutral-400 dark:text-neutral-500 transition-opacity"
      />
    </a>
  );
}

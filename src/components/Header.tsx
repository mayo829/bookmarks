import { Moon, Sun, Bookmark } from 'lucide-react';
import { SearchBar } from './SearchBar';

interface Props {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  query: string;
  onQueryChange: (v: string) => void;
  onClear: () => void;
  resultCount?: number;
  isSearching: boolean;
}

export function Header({
  theme,
  onToggleTheme,
  query,
  onQueryChange,
  onClear,
  resultCount,
  isSearching,
}: Props) {
  return (
    <header className="sticky top-0 z-40 w-full">
      <div className="bg-white/80 dark:bg-neutral-950/80 backdrop-blur-xl border-b border-neutral-200/70 dark:border-neutral-800/70">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center gap-4">
          {/* Logo */}
          <div className="flex items-center gap-2 shrink-0">
            <div className="flex items-center justify-center w-7 h-7 rounded-lg bg-neutral-900 dark:bg-white">
              <Bookmark size={14} className="text-white dark:text-neutral-900" fill="currentColor" />
            </div>
            <span className="font-semibold text-sm text-neutral-900 dark:text-white hidden sm:block tracking-tight">
              Bookmarks
            </span>
          </div>

          {/* Search */}
          <div className="flex-1 flex justify-center">
            <SearchBar
              query={query}
              onChange={onQueryChange}
              onClear={onClear}
              resultCount={resultCount}
              isSearching={isSearching}
            />
          </div>

          {/* Theme toggle */}
          <button
            onClick={onToggleTheme}
            className="
              shrink-0 flex items-center justify-center w-8 h-8 rounded-lg
              text-neutral-500 dark:text-neutral-400
              hover:bg-neutral-100 dark:hover:bg-neutral-800
              hover:text-neutral-900 dark:hover:text-white
              transition-all duration-150
            "
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>
        </div>
      </div>
    </header>
  );
}

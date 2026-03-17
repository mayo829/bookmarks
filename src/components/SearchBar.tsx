import { useRef, useEffect } from 'react';
import { Search, X } from 'lucide-react';

interface Props {
  query: string;
  onChange: (value: string) => void;
  onClear: () => void;
  resultCount?: number;
  isSearching: boolean;
}

export function SearchBar({ query, onChange, onClear, resultCount, isSearching }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        inputRef.current?.focus();
      }
      if (e.key === 'Escape' && document.activeElement === inputRef.current) {
        onClear();
        inputRef.current?.blur();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClear]);

  return (
    <div className="relative w-full max-w-2xl">
      <div className="relative flex items-center">
        <Search
          size={16}
          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400 dark:text-neutral-500 pointer-events-none"
        />
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Search bookmarks..."
          className="
            w-full h-10 pl-10 pr-20 rounded-xl text-sm
            bg-neutral-100 dark:bg-neutral-800/80
            border border-transparent
            focus:border-neutral-300 dark:focus:border-neutral-600
            focus:bg-white dark:focus:bg-neutral-800
            text-neutral-900 dark:text-neutral-100
            placeholder:text-neutral-400 dark:placeholder:text-neutral-500
            outline-none transition-all duration-150
          "
          autoComplete="off"
          spellCheck={false}
        />
        <div className="absolute right-3 flex items-center gap-1.5">
          {query ? (
            <button
              onClick={onClear}
              className="flex items-center justify-center w-5 h-5 rounded-md text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-300 transition-colors"
              aria-label="Clear search"
            >
              <X size={14} />
            </button>
          ) : (
            <kbd className="hidden sm:flex items-center gap-0.5 px-1.5 py-0.5 text-[10px] font-mono text-neutral-400 dark:text-neutral-500 bg-neutral-200 dark:bg-neutral-700 rounded-md select-none">
              <span>⌘</span>K
            </kbd>
          )}
        </div>
      </div>
      {isSearching && resultCount !== undefined && (
        <div className="absolute top-full left-0 mt-1 text-xs text-neutral-400 dark:text-neutral-500 animate-fade-in">
          {resultCount === 0 ? 'No results' : `${resultCount} result${resultCount !== 1 ? 's' : ''}`}
        </div>
      )}
    </div>
  );
}

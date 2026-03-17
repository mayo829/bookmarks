import { useMemo, useState } from 'react';
import { Plus } from 'lucide-react';
import { useTheme } from './hooks/useTheme';
import { useSearch } from './hooks/useSearch';
import { useSemanticSearch } from './hooks/useSemanticSearch';
import { bookmarks, getCategories } from './data/bookmarks';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { CategorySection } from './components/CategorySection';
import { SearchResults } from './components/SearchResults';
import { AddBookmarkModal } from './components/AddBookmarkModal';

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const {
    query,
    setQuery,
    clearQuery,
    activeCategory,
    setActiveCategory,
    filteredResults,
    isSearching,
  } = useSearch();

  const [isModalOpen, setIsModalOpen] = useState(false);

  const categories = getCategories();

  const bookmarkCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    bookmarks.forEach((b) => {
      counts[b.category] = (counts[b.category] ?? 0) + 1;
    });
    return counts;
  }, []);

  // Build category→bookmarks map for the default view
  const categoryMap = useMemo(() => {
    const map = new Map<string, typeof bookmarks>();
    const source = activeCategory
      ? categories.filter((c) => c === activeCategory)
      : categories;
    source.forEach((cat) => {
      map.set(cat, bookmarks.filter((b) => b.category === cat));
    });
    return map;
  }, [activeCategory, categories]);

  const displayResults = filteredResults ?? [];
  const isFiltered = filteredResults !== null;
  const resultCount = isFiltered ? displayResults.length : undefined;

  // IDs already shown as exact keyword matches — excluded from Related
  const excludeIds = useMemo(
    () => new Set(displayResults.map((b) => b.id)),
    [displayResults]
  );

  const { results: relatedResults } = useSemanticSearch(bookmarks, query, excludeIds);

  return (
    <div className="min-h-screen bg-white dark:bg-neutral-950 text-neutral-900 dark:text-white font-sans">
      <Header
        theme={theme}
        onToggleTheme={toggleTheme}
        query={query}
        onQueryChange={setQuery}
        onClear={clearQuery}
        resultCount={resultCount}
        isSearching={isSearching}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex gap-8">
          {/* Sidebar */}
          <aside className="w-48 shrink-0 hidden md:block">
            <div className="sticky top-20">
              <Sidebar
                activeCategory={activeCategory}
                onSelectCategory={setActiveCategory}
                bookmarkCounts={bookmarkCounts}
              />
              <div className="mt-4 pt-4 border-t border-neutral-100 dark:border-neutral-800">
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="
                    w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm
                    text-neutral-500 dark:text-neutral-400
                    hover:bg-neutral-100 dark:hover:bg-neutral-800/60
                    hover:text-neutral-900 dark:hover:text-white
                    transition-colors
                  "
                >
                  <Plus size={14} />
                  Add bookmark
                </button>
              </div>
            </div>
          </aside>

          {/* Main content */}
          <main className="flex-1 min-w-0">
            {/* Mobile add button */}
            <div className="md:hidden mb-4">
              <button
                onClick={() => setIsModalOpen(true)}
                className="flex items-center gap-2 px-3 py-2 text-sm rounded-lg bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-200 dark:hover:bg-neutral-700 transition-colors"
              >
                <Plus size={14} />
                Add bookmark
              </button>
            </div>

            {isFiltered ? (
              <SearchResults
                results={displayResults}
                query={query}
                relatedResults={relatedResults}
              />
            ) : (
              <div className="space-y-8">
                {[...categoryMap.entries()].map(([cat, items], i) => (
                  <CategorySection
                    key={cat}
                    id={cat.toLowerCase()}
                    name={cat}
                    bookmarks={items}
                    highlight=""
                    defaultOpen={i < 3}
                  />
                ))}
              </div>
            )}
          </main>
        </div>
      </div>

      <AddBookmarkModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}

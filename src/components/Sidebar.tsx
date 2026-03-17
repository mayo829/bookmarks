import { getCategories } from '../data/bookmarks';

const CATEGORY_ICONS: Record<string, string> = {
  News: '📰',
  Stocks: '📈',
  Programming: '💻',
  Learn: '🎓',
  Umich: '〽️',
  Entertainment: '🎬',
};

interface Props {
  activeCategory: string | null;
  onSelectCategory: (cat: string | null) => void;
  bookmarkCounts: Record<string, number>;
}

export function Sidebar({ activeCategory, onSelectCategory, bookmarkCounts }: Props) {
  const categories = getCategories();

  return (
    <nav className="space-y-0.5">
      <button
        onClick={() => onSelectCategory(null)}
        className={`
          w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-colors text-left
          ${
            activeCategory === null
              ? 'bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 font-medium'
              : 'text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800/60 hover:text-neutral-900 dark:hover:text-white'
          }
        `}
      >
        <span className="text-base leading-none">🔖</span>
        <span className="flex-1 truncate">All</span>
        <span
          className={`text-xs rounded-full px-1.5 py-0.5 ${
            activeCategory === null
              ? 'bg-white/20 dark:bg-black/20 text-white dark:text-neutral-900'
              : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-500 dark:text-neutral-400'
          }`}
        >
          {Object.values(bookmarkCounts).reduce((a, b) => a + b, 0)}
        </span>
      </button>

      <div className="pt-1">
        <p className="px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-neutral-400 dark:text-neutral-600">
          Categories
        </p>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => onSelectCategory(activeCategory === cat ? null : cat)}
            className={`
              w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-colors text-left
              ${
                activeCategory === cat
                  ? 'bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 font-medium'
                  : 'text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800/60 hover:text-neutral-900 dark:hover:text-white'
              }
            `}
          >
            <span className="text-base leading-none">{CATEGORY_ICONS[cat] ?? '📌'}</span>
            <span className="flex-1 truncate">{cat}</span>
            <span
              className={`text-xs rounded-full px-1.5 py-0.5 ${
                activeCategory === cat
                  ? 'bg-white/20 dark:bg-black/20 text-white dark:text-neutral-900'
                  : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-500 dark:text-neutral-400'
              }`}
            >
              {bookmarkCounts[cat] ?? 0}
            </span>
          </button>
        ))}
      </div>
    </nav>
  );
}

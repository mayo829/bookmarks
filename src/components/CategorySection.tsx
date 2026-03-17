import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { BookmarkItem } from './BookmarkItem';
import type { Bookmark } from '../types';

interface SubcategoryGroupProps {
  name: string;
  bookmarks: Bookmark[];
  highlight: string;
}

function SubcategoryGroup({ name, bookmarks, highlight }: SubcategoryGroupProps) {
  return (
    <div>
      <div className="px-3 py-1.5">
        <span className="text-[11px] font-semibold uppercase tracking-widest text-neutral-400 dark:text-neutral-500">
          {name}
        </span>
      </div>
      <div>
        {bookmarks.map((b) => (
          <BookmarkItem key={b.id} bookmark={b} highlight={highlight} />
        ))}
      </div>
    </div>
  );
}

interface CategorySectionProps {
  id: string;
  name: string;
  bookmarks: Bookmark[];
  highlight: string;
  defaultOpen?: boolean;
}

export function CategorySection({
  id,
  name,
  bookmarks,
  highlight,
  defaultOpen = true,
}: CategorySectionProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  const subcategoryMap = new Map<string, Bookmark[]>();
  bookmarks.forEach((b) => {
    const sub = b.subcategory ?? 'General';
    if (!subcategoryMap.has(sub)) subcategoryMap.set(sub, []);
    subcategoryMap.get(sub)!.push(b);
  });

  const hasMultipleSubs = subcategoryMap.size > 1;

  return (
    <section id={id} className="animate-fade-in">
      <button
        onClick={() => setIsOpen((v) => !v)}
        className="w-full flex items-center justify-between px-3 py-2 rounded-lg hover:bg-neutral-50 dark:hover:bg-neutral-800/40 transition-colors group"
      >
        <div className="flex items-center gap-2.5">
          <h2 className="text-base font-semibold text-neutral-900 dark:text-white">
            {name}
          </h2>
          <span className="text-xs font-medium text-neutral-400 dark:text-neutral-500 bg-neutral-100 dark:bg-neutral-800 rounded-full px-2 py-0.5">
            {bookmarks.length}
          </span>
        </div>
        <ChevronDown
          size={16}
          className={`text-neutral-400 dark:text-neutral-500 transition-transform duration-200 ${
            isOpen ? '' : '-rotate-90'
          }`}
        />
      </button>

      {isOpen && (
        <div className="mt-1 animate-slide-down">
          {hasMultipleSubs ? (
            <div className="space-y-2">
              {[...subcategoryMap.entries()].map(([sub, items]) => (
                <SubcategoryGroup
                  key={sub}
                  name={sub}
                  bookmarks={items}
                  highlight={highlight}
                />
              ))}
            </div>
          ) : (
            <div>
              {bookmarks.map((b) => (
                <BookmarkItem key={b.id} bookmark={b} highlight={highlight} />
              ))}
            </div>
          )}
        </div>
      )}
    </section>
  );
}

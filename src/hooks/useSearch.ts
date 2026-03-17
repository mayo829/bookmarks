import { useState, useMemo, useCallback } from 'react';
import Fuse from 'fuse.js';
import { bookmarks } from '../data/bookmarks';
import type { Bookmark } from '../types';

const fuse = new Fuse(bookmarks, {
  keys: [
    { name: 'title', weight: 0.4 },
    { name: 'description', weight: 0.3 },
    { name: 'tags', weight: 0.2 },
    { name: 'category', weight: 0.05 },
    { name: 'subcategory', weight: 0.05 },
  ],
  threshold: 0.4,
  includeScore: true,
  ignoreLocation: true,
  minMatchCharLength: 1,
});

export interface SearchResult {
  bookmark: Bookmark;
  score?: number;
}

export function useSearch() {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const clearQuery = useCallback(() => setQuery(''), []);

  const filteredResults = useMemo((): Bookmark[] | null => {
    if (!query.trim() && !activeCategory) return null;

    let results: Bookmark[] = bookmarks;

    if (activeCategory) {
      results = results.filter((b) => b.category === activeCategory);
    }

    if (query.trim()) {
      const queryLower = query.toLowerCase();
      // First try exact substring match within already-filtered results
      const exactMatches = results.filter(
        (b) =>
          b.title.toLowerCase().includes(queryLower) ||
          b.description.toLowerCase().includes(queryLower) ||
          b.tags?.some((t) => t.toLowerCase().includes(queryLower)) ||
          b.category.toLowerCase().includes(queryLower) ||
          (b.subcategory?.toLowerCase().includes(queryLower) ?? false)
      );

      if (exactMatches.length > 0) return exactMatches;

      // Fall back to fuzzy search on full dataset then filter by category
      const fuseResults = fuse.search(query);
      const fuzzyMatches = fuseResults.map((r) => r.item);
      if (activeCategory) {
        return fuzzyMatches.filter((b) => b.category === activeCategory);
      }
      return fuzzyMatches;
    }

    return results;
  }, [query, activeCategory]);

  const isSearching = query.trim().length > 0;

  return {
    query,
    setQuery,
    clearQuery,
    activeCategory,
    setActiveCategory,
    filteredResults,
    isSearching,
  };
}

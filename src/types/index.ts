export interface Bookmark {
  id: string;
  title: string;
  url: string;
  description: string;
  category: string;
  subcategory?: string;
  tags?: string[];
}

export interface Category {
  id: string;
  name: string;
  subcategories: Subcategory[];
}

export interface Subcategory {
  id: string;
  name: string;
  bookmarks: Bookmark[];
}

export type Theme = 'light' | 'dark' | 'system';
export type ViewMode = 'all' | 'category';

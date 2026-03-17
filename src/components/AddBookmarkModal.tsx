import { useState, useEffect, useRef } from 'react';
import { X, Plus, ExternalLink } from 'lucide-react';
import { getCategories } from '../data/bookmarks';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export function AddBookmarkModal({ isOpen, onClose }: Props) {
  const [title, setTitle] = useState('');
  const [url, setUrl] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [subcategory, setSubcategory] = useState('');
  const [tags, setTags] = useState('');
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const categories = getCategories();

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setTitle(''); setUrl(''); setDescription('');
      setCategory(''); setSubcategory(''); setTags('');
      setCopied(false);
    }
  }, [isOpen]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const tagList = tags.split(',').map((t) => t.trim()).filter(Boolean);

  const snippet = `  {
    id: '${title.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '')}',
    title: '${title}',
    url: '${url}',
    description: '${description}',
    category: '${category}',${subcategory ? `\n    subcategory: '${subcategory}',` : ''}${tagList.length ? `\n    tags: [${tagList.map((t) => `'${t}'`).join(', ')}],` : ''}
  },`;

  const handleCopy = async () => {
    await navigator.clipboard.writeText(snippet);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const isValid = title.trim() && url.trim() && category.trim();

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="absolute inset-0 bg-black/40 dark:bg-black/60 backdrop-blur-sm" />
      <div className="relative w-full max-w-lg bg-white dark:bg-neutral-900 rounded-2xl shadow-2xl border border-neutral-200 dark:border-neutral-800 animate-slide-down">
        <div className="flex items-center justify-between px-5 py-4 border-b border-neutral-100 dark:border-neutral-800">
          <div className="flex items-center gap-2">
            <Plus size={16} className="text-neutral-500" />
            <h2 className="text-sm font-semibold text-neutral-900 dark:text-white">Add Bookmark</h2>
          </div>
          <button
            onClick={onClose}
            className="flex items-center justify-center w-7 h-7 rounded-lg text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
          >
            <X size={15} />
          </button>
        </div>

        <div className="px-5 py-4 space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <div className="col-span-2">
              <label className="block text-xs font-medium text-neutral-500 dark:text-neutral-400 mb-1">Title *</label>
              <input
                ref={inputRef}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full h-9 px-3 text-sm rounded-lg bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 focus:border-neutral-400 dark:focus:border-neutral-500 text-neutral-900 dark:text-white outline-none transition-colors"
                placeholder="My Bookmark"
              />
            </div>
            <div className="col-span-2">
              <label className="block text-xs font-medium text-neutral-500 dark:text-neutral-400 mb-1">URL *</label>
              <input
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                className="w-full h-9 px-3 text-sm rounded-lg bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 focus:border-neutral-400 dark:focus:border-neutral-500 text-neutral-900 dark:text-white outline-none transition-colors font-mono text-xs"
                placeholder="https://example.com"
                type="url"
              />
            </div>
            <div className="col-span-2">
              <label className="block text-xs font-medium text-neutral-500 dark:text-neutral-400 mb-1">Description</label>
              <input
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full h-9 px-3 text-sm rounded-lg bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 focus:border-neutral-400 dark:focus:border-neutral-500 text-neutral-900 dark:text-white outline-none transition-colors"
                placeholder="Short description"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-neutral-500 dark:text-neutral-400 mb-1">Category *</label>
              <input
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                list="categories"
                className="w-full h-9 px-3 text-sm rounded-lg bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 focus:border-neutral-400 dark:focus:border-neutral-500 text-neutral-900 dark:text-white outline-none transition-colors"
                placeholder="News"
              />
              <datalist id="categories">
                {categories.map((c) => <option key={c} value={c} />)}
              </datalist>
            </div>
            <div>
              <label className="block text-xs font-medium text-neutral-500 dark:text-neutral-400 mb-1">Subcategory</label>
              <input
                value={subcategory}
                onChange={(e) => setSubcategory(e.target.value)}
                className="w-full h-9 px-3 text-sm rounded-lg bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 focus:border-neutral-400 dark:focus:border-neutral-500 text-neutral-900 dark:text-white outline-none transition-colors"
                placeholder="Technology"
              />
            </div>
            <div className="col-span-2">
              <label className="block text-xs font-medium text-neutral-500 dark:text-neutral-400 mb-1">Tags <span className="font-normal opacity-60">(comma separated)</span></label>
              <input
                value={tags}
                onChange={(e) => setTags(e.target.value)}
                className="w-full h-9 px-3 text-sm rounded-lg bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 focus:border-neutral-400 dark:focus:border-neutral-500 text-neutral-900 dark:text-white outline-none transition-colors"
                placeholder="news, tech, ai"
              />
            </div>
          </div>

          {isValid && (
            <div className="mt-3">
              <div className="flex items-center justify-between mb-1.5">
                <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
                  Copy this snippet into <code className="font-mono text-[10px] bg-neutral-100 dark:bg-neutral-800 px-1 rounded">src/data/bookmarks.ts</code>
                </p>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-xs text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-300 transition-colors"
                >
                  Open file <ExternalLink size={10} />
                </a>
              </div>
              <div className="relative">
                <pre className="text-[11px] font-mono p-3 rounded-lg bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300 overflow-x-auto whitespace-pre-wrap break-all leading-relaxed">
                  {snippet}
                </pre>
                <button
                  onClick={handleCopy}
                  className="absolute top-2 right-2 px-2 py-1 text-[10px] rounded-md bg-neutral-200 dark:bg-neutral-700 hover:bg-neutral-300 dark:hover:bg-neutral-600 text-neutral-600 dark:text-neutral-300 transition-colors"
                >
                  {copied ? 'Copied!' : 'Copy'}
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="px-5 py-4 border-t border-neutral-100 dark:border-neutral-800 flex items-center justify-between">
          <p className="text-xs text-neutral-400 dark:text-neutral-500">
            Add the snippet to your bookmarks data file
          </p>
          <button
            onClick={onClose}
            className="px-3 py-1.5 text-sm rounded-lg bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 dark:hover:bg-neutral-700 text-neutral-700 dark:text-neutral-300 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

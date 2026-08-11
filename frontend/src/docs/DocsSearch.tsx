import React, { useState, useEffect, useRef } from 'react';
import { searchDocs, SearchResult } from './docsData';

interface DocsSearchProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectResult: (categorySlug: string, sectionId: string) => void;
}

export const DocsSearch: React.FC<DocsSearchProps> = ({
  isOpen,
  onClose,
  onSelectResult,
}) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
      setQuery('');
      setResults([]);
      setSelectedIndex(0);
    }
  }, [isOpen]);

  useEffect(() => {
    const res = searchDocs(query);
    setResults(res);
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
        else {
          // Open signal handles via parent, but if shortcut pressed globally
        }
      }
      if (!isOpen) return;

      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (results.length > 0 ? (prev + 1) % results.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) => (results.length > 0 ? (prev - 1 + results.length) % results.length : 0));
      } else if (e.key === 'Enter' && results[selectedIndex]) {
        e.preventDefault();
        const selected = results[selectedIndex];
        onSelectResult(selected.categoryId, selected.sectionId);
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, results, selectedIndex, onClose, onSelectResult]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 md:pt-24 px-4 bg-background/80 backdrop-blur-md">
      <div
        className="fixed inset-0"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative w-full max-w-2xl bg-surface border border-outline-variant rounded-lg shadow-2xl overflow-hidden z-10 animate-fadeIn">
        {/* Search Header */}
        <div className="flex items-center px-4 py-3 border-b border-outline-variant bg-surface-container-low">
          <span className="material-symbols-outlined text-primary text-xl mr-3">search</span>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Kairos docs (commands, architecture, setup)..."
            className="w-full bg-transparent text-primary placeholder:text-on-surface-variant focus:outline-none font-sans text-sm md:text-base"
          />
          <button
            onClick={onClose}
            className="text-on-surface-variant hover:text-primary text-xs font-mono uppercase px-2 py-1 border border-outline-variant rounded"
          >
            ESC
          </button>
        </div>

        {/* Results List */}
        <div className="max-h-96 overflow-y-auto p-2">
          {query.trim() === '' ? (
            <div className="py-8 text-center text-on-surface-variant text-sm">
              Type a command name, section, or keyword to search...
            </div>
          ) : results.length === 0 ? (
            <div className="py-8 text-center text-on-surface-variant text-sm">
              No matching documentation found for &quot;<span className="text-primary">{query}</span>&quot;
            </div>
          ) : (
            <div className="space-y-1">
              {results.map((res, index) => {
                const isSelected = index === selectedIndex;
                return (
                  <button
                    key={`${res.categoryId}-${res.sectionId}`}
                    onClick={() => {
                      onSelectResult(res.categoryId, res.sectionId);
                      onClose();
                    }}
                    onMouseEnter={() => setSelectedIndex(index)}
                    className={`w-full text-left p-3 rounded transition-colors flex flex-col gap-1 border ${
                      isSelected
                        ? 'bg-surface-container-high border-primary text-primary'
                        : 'border-transparent text-on-surface-variant hover:bg-surface-container-low'
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <span className="font-semibold text-primary text-sm flex items-center gap-2">
                        <span className="text-xs uppercase tracking-wider text-primary/80 font-mono">
                          [{res.categoryTitle}]
                        </span>
                        {res.sectionTitle}
                      </span>
                      <span className="text-[11px] font-mono text-on-surface-variant">
                        #{res.sectionId}
                      </span>
                    </div>
                    <p className="text-xs text-on-surface-variant/80 line-clamp-1">
                      {res.summary}
                    </p>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Search Footer */}
        <div className="px-4 py-2 border-t border-outline-variant bg-surface-container-lowest text-[11px] font-mono text-on-surface-variant flex justify-between items-center">
          <span>Navigation: <kbd className="px-1 border border-outline-variant rounded bg-surface">↑</kbd> <kbd className="px-1 border border-outline-variant rounded bg-surface">↓</kbd></span>
          <span>Select: <kbd className="px-1 border border-outline-variant rounded bg-surface">↵</kbd></span>
          <span>Close: <kbd className="px-1 border border-outline-variant rounded bg-surface">ESC</kbd></span>
        </div>
      </div>
    </div>
  );
};

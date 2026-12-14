import React, { useEffect, useRef } from 'react';
import { Home, Menu, Search, Sun, Moon, X } from 'lucide-react';
import { AppView, ChapterFilter, ColorThemeId } from '../types';
import { CHAPTER_MAP } from '../data/curriculum';
import { containsArabic } from '../utils/arabic';
import { ThemePicker } from './ThemePicker';

interface TopBarProps {
  onOpenDrawer: () => void;
  onGoHome: () => void;
  activeView: AppView;
  selectedChapter: ChapterFilter;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onSearchFocusNavigate: () => void;
  isDark: boolean;
  onToggleTheme: () => void;
  colorTheme: ColorThemeId;
  onSelectColorTheme: (theme: ColorThemeId) => void;
}

const VIEW_LABELS: Record<AppView, string> = {
  home: 'Home',
  reader: 'Study Reader',
  flashcards: 'Flashcards',
  quiz: 'Self-Assessment',
  progress: 'Student Progress',
};

export const TopBar: React.FC<TopBarProps> = ({
  onOpenDrawer,
  onGoHome,
  activeView,
  selectedChapter,
  searchQuery,
  onSearchChange,
  onSearchFocusNavigate,
  isDark,
  onToggleTheme,
  colorTheme,
  onSelectColorTheme,
}) => {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTyping =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable);
      if (!isTyping && e.key === '/') {
        e.preventDefault();
        inputRef.current?.focus();
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const chapterLabel =
    selectedChapter === 'all'
      ? 'All Chapters'
      : CHAPTER_MAP[selectedChapter]?.englishTitle ?? 'All Chapters';

  const isArabicInput = containsArabic(searchQuery);

  return (
    <header className="sticky top-0 z-30 border-b border-[var(--border-subtle)] bg-[var(--bg-topbar)] backdrop-blur-md transition-colors duration-200">
      <div className="mx-auto flex h-16 max-w-5xl items-center gap-2.5 sm:gap-3 px-4 sm:px-6 lg:px-8">
        {/* Mobile menu button */}
        <button
          type="button"
          onClick={onOpenDrawer}
          className="lg:hidden inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
          aria-label="Open navigation menu"
        >
          <Menu className="h-4.5 w-4.5" />
        </button>

        {/* Home quick link + Breadcrumb */}
        <div className="hidden sm:flex items-center gap-2 min-w-0 shrink-0 text-sm">
          <button
            type="button"
            onClick={onGoHome}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[var(--text-muted)] hover:bg-[var(--bg-surface)] hover:text-[var(--accent-gold-text)] transition-colors cursor-pointer"
            aria-label="Return to Home page"
            title="Home"
          >
            <Home className="h-4 w-4" />
          </button>
          <span className="text-[var(--text-muted)]">/</span>
          <span className="font-semibold text-[var(--text-primary)]">
            {VIEW_LABELS[activeView]}
          </span>
          {activeView !== 'progress' && activeView !== 'home' && (
            <>
              <span className="text-[var(--text-muted)]">/</span>
              <span className="text-[var(--text-secondary)] truncate max-w-[140px]">
                {chapterLabel}
              </span>
            </>
          )}
        </div>

        {/* Smart Search Input */}
        <div className="relative flex-1 max-w-md ml-auto">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--text-muted)]"
            aria-hidden="true"
          />
          <input
            ref={inputRef}
            type="search"
            value={searchQuery}
            onChange={(e) => {
              onSearchChange(e.target.value);
              if (e.target.value.trim().length > 0) {
                onSearchFocusNavigate();
              }
            }}
            placeholder="Search Arabic term, keyword, or topic…"
            aria-label="Search questions and answers"
            dir={isArabicInput ? 'rtl' : 'ltr'}
            className={`h-9 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] pl-9 pr-12 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors focus:border-[var(--accent-gold)] focus:outline-none ${
              isArabicInput ? 'font-arabic text-base pr-9 pl-9 text-right' : ''
            }`}
          />
          {searchQuery ? (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-0.5 text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
              aria-label="Clear search"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          ) : (
            <kbd className="pointer-events-none hidden md:inline-flex absolute right-2.5 top-1/2 -translate-y-1/2 items-center rounded border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-1.5 py-0.5 text-[10px] font-medium text-[var(--text-muted)]">
              /
            </kbd>
          )}
        </div>

        {/* Color Theme Picker */}
        <ThemePicker
          colorTheme={colorTheme}
          onSelectColorTheme={onSelectColorTheme}
          isDark={isDark}
          onToggleTheme={onToggleTheme}
        />

        {/* Dark / Light Mode Toggle */}
        <button
          type="button"
          onClick={onToggleTheme}
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold-text)] transition-colors cursor-pointer"
          aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          title={isDark ? 'Light mode' : 'Dark mode'}
        >
          {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </button>
      </div>
    </header>
  );
};

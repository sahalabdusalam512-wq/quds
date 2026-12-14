import { useCallback, useEffect, useState } from 'react';
import {
  AppView,
  ChapterFilter,
  ColorThemeId,
  QuizAttempt,
  ReaderSettings,
  StatusFilter,
} from './types';
import { CHAPTERS, QA_ITEMS } from './data/curriculum';
import { isValidColorTheme } from './data/themes';
import { useLocalStorage } from './hooks/useLocalStorage';
import { HomePage } from './components/HomePage';
import { Sidebar } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import { StudyReader } from './components/StudyReader';
import { FlashcardMode } from './components/FlashcardMode';
import { QuizModule } from './components/QuizModule';
import { ProgressDashboard } from './components/ProgressDashboard';
import { JewelEmblem } from './components/Ornament';

const DEFAULT_SETTINGS: ReaderSettings = {
  showArabic: true,
  showTashkeel: true,
  showTranslation: true,
  showCommentary: true,
  arabicFontSize: 24,
};

const VALID_VIEWS: AppView[] = ['home', 'reader', 'flashcards', 'quiz', 'progress'];

function getInitialTheme(): boolean {
  try {
    const saved = window.localStorage.getItem('jawahir-theme');
    if (saved === 'dark') return true;
    if (saved === 'light') return false;
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  } catch {
    return false;
  }
}

function getInitialColorTheme(): ColorThemeId {
  try {
    const saved = window.localStorage.getItem('jawahir-color-theme');
    return isValidColorTheme(saved) ? saved : 'navy';
  } catch {
    return 'navy';
  }
}

function parseViewFromHash(): AppView {
  try {
    const raw = window.location.hash.replace(/^#\/?/, '').trim().toLowerCase();
    if ((VALID_VIEWS as string[]).includes(raw)) {
      return raw as AppView;
    }
  } catch {
    // ignore
  }
  return 'home';
}

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(getInitialTheme);
  const [colorTheme, setColorTheme] = useState<ColorThemeId>(getInitialColorTheme);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeView, setActiveView] = useState<AppView>(parseViewFromHash);
  const [selectedChapter, setSelectedChapter] = useState<ChapterFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [focusedQaId, setFocusedQaId] = useState<string | null>(null);

  // Persisted student state
  const [settings, setSettings] = useLocalStorage<ReaderSettings>(
    'jawahir-reader-settings',
    DEFAULT_SETTINGS
  );
  const [masteredIds, setMasteredIds] = useLocalStorage<string[]>(
    'jawahir-mastered-ids',
    []
  );
  const [bookmarkedIds, setBookmarkedIds] = useLocalStorage<string[]>(
    'jawahir-bookmarked-ids',
    []
  );
  const [quizAttempts, setQuizAttempts] = useLocalStorage<QuizAttempt[]>(
    'jawahir-quiz-attempts',
    []
  );

  // Sync dark mode class & storage
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem('jawahir-theme', isDark ? 'dark' : 'light');
    } catch {
      // ignore
    }
  }, [isDark]);

  // Sync color theme attribute & storage
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', colorTheme);
    try {
      window.localStorage.setItem('jawahir-color-theme', colorTheme);
    } catch {
      // ignore
    }
  }, [colorTheme]);

  // Sync browser Back/Forward with hash route
  useEffect(() => {
    const syncFromLocation = () => {
      setActiveView(parseViewFromHash());
    };
    window.addEventListener('hashchange', syncFromLocation);
    window.addEventListener('popstate', syncFromLocation);
    return () => {
      window.removeEventListener('hashchange', syncFromLocation);
      window.removeEventListener('popstate', syncFromLocation);
    };
  }, []);

  // Push hash when activeView changes
  useEffect(() => {
    try {
      const targetHash = activeView === 'home' ? '#/' : `#/${activeView}`;
      if (window.location.hash !== targetHash) {
        if (!window.location.hash && activeView === 'home') {
          window.history.replaceState(null, '', targetHash);
        } else {
          window.history.pushState(null, '', targetHash);
        }
      }
    } catch {
      // ignore in restricted environments
    }
  }, [activeView]);

  // Close mobile drawer on Escape
  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [drawerOpen]);

  const toggleBookmark = useCallback(
    (id: string) => {
      setBookmarkedIds((prev) =>
        prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
      );
    },
    [setBookmarkedIds]
  );

  const toggleMastered = useCallback(
    (id: string) => {
      setMasteredIds((prev) =>
        prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
      );
    },
    [setMasteredIds]
  );

  const setMastered = useCallback(
    (id: string, value: boolean) => {
      setMasteredIds((prev) => {
        const exists = prev.includes(id);
        if (value && !exists) return [...prev, id];
        if (!value && exists) return prev.filter((x) => x !== id);
        return prev;
      });
    },
    [setMasteredIds]
  );

  const recordAttempt = useCallback(
    (attempt: QuizAttempt) => {
      setQuizAttempts((prev) => [attempt, ...prev]);
    },
    [setQuizAttempts]
  );

  const handleSelectView = useCallback((view: AppView) => {
    setActiveView(view);
    setDrawerOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenChapter = useCallback((chapterId: ChapterFilter, view: AppView = 'reader') => {
    setSearchQuery('');
    setStatusFilter('all');
    setSelectedChapter(chapterId);
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenInReader = useCallback((qaId: string) => {
    const target = QA_ITEMS.find((q) => q.id === qaId);
    if (!target) return;
    setSearchQuery('');
    setStatusFilter('all');
    setSelectedChapter(target.chapterId);
    setFocusedQaId(qaId);
    setActiveView('reader');
  }, []);

  const handleOpenBookmarks = useCallback(() => {
    setSearchQuery('');
    setSelectedChapter('all');
    setStatusFilter('bookmarked');
    setActiveView('reader');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSearchNavigate = useCallback(() => {
    if (activeView !== 'reader') {
      setActiveView('reader');
    }
  }, [activeView]);

  const handleResetProgress = useCallback(() => {
    setMasteredIds([]);
    setBookmarkedIds([]);
    setQuizAttempts([]);
  }, [setMasteredIds, setBookmarkedIds, setQuizAttempts]);

  const clearFocusedQa = useCallback(() => setFocusedQaId(null), []);
  const toggleDark = useCallback(() => setIsDark((d) => !d), []);

  // Official full-width Home Page layout
  if (activeView === 'home') {
    return (
      <HomePage
        chapters={CHAPTERS}
        qaItems={QA_ITEMS}
        masteredIds={masteredIds}
        bookmarkedIds={bookmarkedIds}
        quizAttempts={quizAttempts}
        isDark={isDark}
        onToggleTheme={toggleDark}
        colorTheme={colorTheme}
        onSelectColorTheme={setColorTheme}
        onNavigate={handleSelectView}
        onOpenChapter={handleOpenChapter}
        onOpenQa={handleOpenInReader}
      />
    );
  }

  // Integrated Study Portal workspace shell
  return (
    <div className="min-h-screen flex bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <Sidebar
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        activeView={activeView}
        onSelectView={handleSelectView}
        selectedChapter={selectedChapter}
        onSelectChapter={(c) => {
          setSelectedChapter(c);
          setStatusFilter('all');
        }}
        chapters={CHAPTERS}
        qaItems={QA_ITEMS}
        masteredIds={masteredIds}
        bookmarkedIds={bookmarkedIds}
        quizAttempts={quizAttempts}
        onOpenBookmarks={handleOpenBookmarks}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <TopBar
          onOpenDrawer={() => setDrawerOpen(true)}
          onGoHome={() => handleSelectView('home')}
          activeView={activeView}
          selectedChapter={selectedChapter}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onSearchFocusNavigate={handleSearchNavigate}
          isDark={isDark}
          onToggleTheme={toggleDark}
          colorTheme={colorTheme}
          onSelectColorTheme={setColorTheme}
        />

        <main className="flex-1 mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          {activeView === 'reader' && (
            <StudyReader
              chapters={CHAPTERS}
              qaItems={QA_ITEMS}
              selectedChapter={selectedChapter}
              onSelectChapter={setSelectedChapter}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              statusFilter={statusFilter}
              onStatusFilterChange={setStatusFilter}
              settings={settings}
              onUpdateSettings={setSettings}
              bookmarkedIds={bookmarkedIds}
              onToggleBookmark={toggleBookmark}
              masteredIds={masteredIds}
              onToggleMastered={toggleMastered}
              focusedQaId={focusedQaId}
              onClearFocusedQa={clearFocusedQa}
              onLaunchFlashcards={() => handleSelectView('flashcards')}
              onLaunchQuiz={() => handleSelectView('quiz')}
            />
          )}

          {activeView === 'flashcards' && (
            <FlashcardMode
              chapters={CHAPTERS}
              qaItems={QA_ITEMS}
              selectedChapter={selectedChapter}
              onSelectChapter={setSelectedChapter}
              masteredIds={masteredIds}
              onToggleMastered={toggleMastered}
              onSetMastered={setMastered}
              bookmarkedIds={bookmarkedIds}
              onToggleBookmark={toggleBookmark}
              settings={settings}
              onUpdateSettings={setSettings}
              onOpenInReader={handleOpenInReader}
            />
          )}

          {activeView === 'quiz' && (
            <QuizModule
              chapters={CHAPTERS}
              selectedChapter={selectedChapter}
              onSelectChapter={setSelectedChapter}
              quizAttempts={quizAttempts}
              onRecordAttempt={recordAttempt}
              onOpenInReader={handleOpenInReader}
            />
          )}

          {activeView === 'progress' && (
            <ProgressDashboard
              chapters={CHAPTERS}
              qaItems={QA_ITEMS}
              masteredIds={masteredIds}
              bookmarkedIds={bookmarkedIds}
              quizAttempts={quizAttempts}
              onToggleBookmark={toggleBookmark}
              onOpenInReader={handleOpenInReader}
              onStudyChapter={(cid) => handleOpenChapter(cid, 'reader')}
              onQuizChapter={(cid) => handleOpenChapter(cid, 'quiz')}
              onResetProgress={handleResetProgress}
            />
          )}
        </main>

        {/* Quiet academic colophon footer */}
        <footer className="border-t border-[var(--border-subtle)] mt-8">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
            <div className="flex items-center gap-2">
              <JewelEmblem className="h-3.5 w-3.5 text-[var(--accent-gold)]" />
              <button
                type="button"
                onClick={() => handleSelectView('home')}
                className="hover:text-[var(--accent-gold-text)] transition-colors cursor-pointer"
              >
                <em>Al-Jawahir al-Kalamiyya</em> · Official Digital Study Portal
              </button>
            </div>
            <span className="font-arabic text-sm text-[var(--text-muted)]" lang="ar">
              وَاللَّهُ وَلِيُّ التَّوْفِيقِ
            </span>
          </div>
        </footer>
      </div>
    </div>
  );
}

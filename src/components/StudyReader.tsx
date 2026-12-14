import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronsDownUp,
  ChevronsUpDown,
  Info,
  Layers,
  ClipboardCheck,
  Minus,
  Plus,
  RotateCcw,
  SearchX,
  ChevronDown,
} from 'lucide-react';
import {
  Chapter,
  ChapterFilter,
  QAItem,
  ReaderSettings,
  StatusFilter,
} from '../types';
import { AUTHOR_INFO, CHAPTER_MAP } from '../data/curriculum';
import { normalizeForSearch } from '../utils/arabic';
import { QACard } from './QACard';
import { JewelEmblem } from './Ornament';

const FONT_STEPS = [20, 24, 28, 32, 36];

interface StudyReaderProps {
  chapters: Chapter[];
  qaItems: QAItem[];
  selectedChapter: ChapterFilter;
  onSelectChapter: (c: ChapterFilter) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  statusFilter: StatusFilter;
  onStatusFilterChange: (f: StatusFilter) => void;
  settings: ReaderSettings;
  onUpdateSettings: (updater: (prev: ReaderSettings) => ReaderSettings) => void;
  bookmarkedIds: string[];
  onToggleBookmark: (id: string) => void;
  masteredIds: string[];
  onToggleMastered: (id: string) => void;
  focusedQaId: string | null;
  onClearFocusedQa: () => void;
  onLaunchFlashcards: () => void;
  onLaunchQuiz: () => void;
}

interface TogglePillProps {
  label: string;
  sublabel?: string;
  checked: boolean;
  disabled?: boolean;
  onChange: () => void;
}

const TogglePill: React.FC<TogglePillProps> = ({
  label,
  sublabel,
  checked,
  disabled = false,
  onChange,
}) => (
  <button
    type="button"
    role="switch"
    aria-checked={checked}
    disabled={disabled}
    onClick={onChange}
    className={`inline-flex items-center gap-2 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors ${
      disabled
        ? 'opacity-45 cursor-not-allowed border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] text-[var(--text-muted)]'
        : checked
        ? 'cursor-pointer border-[var(--brand-secondary)] dark:border-[var(--accent-gold)]/70 bg-[var(--brand-primary)] dark:bg-[var(--accent-gold-soft)] text-white dark:text-[var(--accent-gold-text)]'
        : 'cursor-pointer border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
    }`}
  >
    <span
      className={`relative inline-flex h-3.5 w-6 shrink-0 items-center rounded-full transition-colors ${
        checked
          ? 'bg-[var(--accent-gold)]'
          : 'bg-[var(--border-strong)]'
      }`}
    >
      <span
        className={`inline-block h-2.5 w-2.5 transform rounded-full bg-white transition-transform ${
          checked ? 'translate-x-3' : 'translate-x-0.5'
        }`}
      />
    </span>
    <span>{label}</span>
    {sublabel && (
      <span className="hidden xl:inline font-arabic text-[12px] opacity-75" lang="ar">
        {sublabel}
      </span>
    )}
  </button>
);

export const StudyReader: React.FC<StudyReaderProps> = ({
  chapters,
  qaItems,
  selectedChapter,
  onSelectChapter,
  searchQuery,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
  settings,
  onUpdateSettings,
  bookmarkedIds,
  onToggleBookmark,
  masteredIds,
  onToggleMastered,
  focusedQaId,
  onClearFocusedQa,
  onLaunchFlashcards,
  onLaunchQuiz,
}) => {
  const [expandedIds, setExpandedIds] = useState<Set<string>>(() => {
    if (focusedQaId) return new Set([focusedQaId]);
    const first =
      selectedChapter === 'all'
        ? qaItems[0]
        : qaItems.find((q) => q.chapterId === selectedChapter);
    return first ? new Set([first.id]) : new Set();
  });
  const [showAbout, setShowAbout] = useState(false);

  // Filter Q&As
  const filteredItems = useMemo(() => {
    const q = normalizeForSearch(searchQuery);
    return qaItems.filter((item) => {
      if (selectedChapter !== 'all' && item.chapterId !== selectedChapter) return false;
      if (statusFilter === 'bookmarked' && !bookmarkedIds.includes(item.id)) return false;
      if (statusFilter === 'mastered' && !masteredIds.includes(item.id)) return false;
      if (statusFilter === 'unmastered' && masteredIds.includes(item.id)) return false;

      if (!q) return true;

      const chapter = CHAPTER_MAP[item.chapterId];
      const haystack = normalizeForSearch(
        [
          item.questionAr,
          item.questionEn,
          item.answerAr,
          item.answerEn,
          item.commentary,
          item.topic,
          chapter?.arabicTitle ?? '',
          chapter?.englishTitle ?? '',
          chapter?.transliteration ?? '',
          ...item.keyTerms.flatMap((t) => [t.arabic, t.transliteration, t.meaning]),
        ].join(' ')
      );
      return haystack.includes(q);
    });
  }, [qaItems, selectedChapter, statusFilter, bookmarkedIds, masteredIds, searchQuery]);

  const prevChapterRef = useRef<ChapterFilter>(selectedChapter);
  const prevQueryRef = useRef<string>(searchQuery);

  // Expand first card when switching chapters (unless jumping directly to a focused Q&A)
  useEffect(() => {
    if (prevChapterRef.current === selectedChapter) return;
    prevChapterRef.current = selectedChapter;
    if (focusedQaId) return;
    const first =
      selectedChapter === 'all'
        ? qaItems[0]
        : qaItems.find((q) => q.chapterId === selectedChapter);
    if (first) {
      setExpandedIds(new Set([first.id]));
    }
  }, [selectedChapter, qaItems, focusedQaId]);

  // Auto-expand & scroll to focused Q&A (from bookmarks or quiz review)
  useEffect(() => {
    if (!focusedQaId) return;
    setExpandedIds((prev) => {
      const next = new Set(prev);
      next.add(focusedQaId);
      return next;
    });
    const timer = window.setTimeout(() => {
      const el = document.getElementById(`qa-${focusedQaId}`);
      el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 80);
    const clearTimer = window.setTimeout(() => {
      onClearFocusedQa();
    }, 2400);
    return () => {
      window.clearTimeout(timer);
      window.clearTimeout(clearTimer);
    };
  }, [focusedQaId, onClearFocusedQa]);

  // Auto-expand matching cards when the search query changes
  useEffect(() => {
    if (prevQueryRef.current === searchQuery) return;
    prevQueryRef.current = searchQuery;
    if (searchQuery.trim().length >= 2) {
      setExpandedIds(new Set(filteredItems.map((i) => i.id)));
    }
  }, [searchQuery, filteredItems]);

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const allExpanded =
    filteredItems.length > 0 && filteredItems.every((i) => expandedIds.has(i.id));

  const toggleExpandAll = () => {
    if (allExpanded) {
      setExpandedIds(new Set());
    } else {
      setExpandedIds(new Set(filteredItems.map((i) => i.id)));
    }
  };

  const fontStepIdx = Math.max(0, FONT_STEPS.indexOf(settings.arabicFontSize));
  const adjustFont = (delta: number) => {
    const nextIdx = Math.min(FONT_STEPS.length - 1, Math.max(0, fontStepIdx + delta));
    onUpdateSettings((prev) => ({ ...prev, arabicFontSize: FONT_STEPS[nextIdx] }));
  };

  const toggleArabic = () => {
    onUpdateSettings((prev) => {
      const nextArabic = !prev.showArabic;
      return {
        ...prev,
        showArabic: nextArabic,
        showTranslation: !nextArabic && !prev.showTranslation ? true : prev.showTranslation,
      };
    });
  };

  const toggleTranslation = () => {
    onUpdateSettings((prev) => {
      const nextTrans = !prev.showTranslation;
      return {
        ...prev,
        showTranslation: nextTrans,
        showArabic: !nextTrans && !prev.showArabic ? true : prev.showArabic,
      };
    });
  };

  const activeChapter = selectedChapter !== 'all' ? CHAPTER_MAP[selectedChapter] : null;
  const activeChapterItems = activeChapter
    ? qaItems.filter((i) => i.chapterId === activeChapter.id)
    : qaItems;
  const activeChapterMastered = activeChapterItems.filter((i) =>
    masteredIds.includes(i.id)
  ).length;
  const activeChapterPct =
    activeChapterItems.length > 0
      ? Math.round((activeChapterMastered / activeChapterItems.length) * 100)
      : 0;

  const isSearching = searchQuery.trim().length > 0;

  // Group items by chapter when viewing "all"
  const grouped = useMemo(() => {
    if (selectedChapter !== 'all') {
      return [{ chapter: CHAPTER_MAP[selectedChapter], items: filteredItems }];
    }
    return chapters
      .map((chapter) => ({
        chapter,
        items: filteredItems.filter((i) => i.chapterId === chapter.id),
      }))
      .filter((g) => g.items.length > 0);
  }, [chapters, filteredItems, selectedChapter]);

  const resetFilters = () => {
    onSearchChange('');
    onStatusFilterChange('all');
    onSelectChapter('all');
  };

  return (
    <div className="animate-view space-y-6">
      {/* Header Banner */}
      {!isSearching && (
        <section className="surface-card relative overflow-hidden rounded-2xl border-t-[3px] border-t-[var(--accent-gold)] p-6 sm:p-8">
          {activeChapter ? (
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-gold-text)]">
                    <span>Section {activeChapter.numeral}</span>
                    <span className="opacity-40">·</span>
                    <span>{activeChapter.transliteration}</span>
                  </div>
                  <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
                    {activeChapter.englishTitle}
                  </h1>
                  <p className="text-sm font-medium text-[var(--text-secondary)]">
                    {activeChapter.subtitle}
                  </p>
                </div>
                <div className="sm:text-right shrink-0">
                  <p
                    className="arabic-heading text-3xl sm:text-4xl font-bold text-[var(--accent-gold-text)]"
                    lang="ar"
                  >
                    {activeChapter.arabicTitle}
                  </p>
                  <p className="mt-1 text-xs text-[var(--text-muted)] tabular-nums">
                    {activeChapterItems.length} Questions · {activeChapterMastered} Mastered
                  </p>
                </div>
              </div>

              <p className="text-sm leading-relaxed text-[var(--text-secondary)] max-w-3xl">
                {activeChapter.description}
              </p>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-[var(--border-subtle)]">
                <div className="flex items-center gap-3 flex-1 min-w-[180px] max-w-xs">
                  <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[var(--bg-surface-muted)]">
                    <div
                      className="h-full rounded-full bg-[var(--accent-gold)] transition-all duration-500"
                      style={{ width: `${activeChapterPct}%` }}
                    />
                  </div>
                  <span className="text-xs font-semibold tabular-nums text-[var(--text-secondary)]">
                    {activeChapterPct}%
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={onLaunchFlashcards}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-gold)] transition-colors cursor-pointer"
                  >
                    <Layers className="h-3.5 w-3.5 text-[var(--accent-gold-text)]" />
                    Practice Cards
                  </button>
                  <button
                    type="button"
                    onClick={onLaunchQuiz}
                    className="btn-primary inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold cursor-pointer"
                  >
                    <ClipboardCheck className="h-3.5 w-3.5" />
                    Chapter Quiz
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-5">
                <div className="space-y-2 max-w-xl">
                  <div className="inline-flex items-center gap-2 text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[var(--accent-gold-text)]">
                    <JewelEmblem className="h-4 w-4" />
                    <span>Classical Theology (ʿAqidah) · Bilingual Edition</span>
                  </div>
                  <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
                    {AUTHOR_INFO.titleEn}
                  </h1>
                  <p className="text-sm sm:text-[15px] text-[var(--text-secondary)]">
                    {AUTHOR_INFO.subtitleEn} — by{' '}
                    <span className="font-semibold text-[var(--text-primary)]">
                      {AUTHOR_INFO.authorEn}
                    </span>{' '}
                    <span className="text-[var(--text-muted)]">({AUTHOR_INFO.dates})</span>
                  </p>
                </div>
                <div className="md:text-right shrink-0">
                  <p
                    className="arabic-heading text-2xl sm:text-3xl font-bold text-[var(--text-primary)]"
                    lang="ar"
                  >
                    الجَوَاهِرُ الكَلَامِيَّةُ
                  </p>
                  <p
                    className="font-arabic text-base text-[var(--accent-gold-text)] mt-0.5"
                    lang="ar"
                  >
                    فِي إِيضَاحِ العَقِيدَةِ الإِسْلَامِيَّةِ
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[var(--border-subtle)]">
                <button
                  type="button"
                  onClick={() => setShowAbout((v) => !v)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--accent-gold-text)] transition-colors cursor-pointer"
                >
                  <Info className="h-3.5 w-3.5 text-[var(--accent-gold)]" />
                  <span>About the Author &amp; Treatise</span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform ${showAbout ? 'rotate-180' : ''}`}
                  />
                </button>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={onLaunchFlashcards}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-gold)] transition-colors cursor-pointer"
                  >
                    <Layers className="h-3.5 w-3.5 text-[var(--accent-gold-text)]" />
                    Memorize
                  </button>
                  <button
                    type="button"
                    onClick={onLaunchQuiz}
                    className="btn-primary inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold cursor-pointer"
                  >
                    <ClipboardCheck className="h-3.5 w-3.5" />
                    Take Quiz
                  </button>
                </div>
              </div>

              {showAbout && (
                <div className="rounded-lg bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)] p-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                  <p className="font-arabic text-base text-[var(--text-primary)] mb-1.5" lang="ar">
                    {AUTHOR_INFO.authorAr}
                  </p>
                  <p>{AUTHOR_INFO.bio}</p>
                </div>
              )}
            </div>
          )}
        </section>
      )}

      {/* Search banner */}
      {isSearching && (
        <div className="surface-card rounded-xl px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="text-sm text-[var(--text-secondary)]">
            Showing{' '}
            <span className="font-semibold text-[var(--text-primary)] tabular-nums">
              {filteredItems.length}
            </span>{' '}
            {filteredItems.length === 1 ? 'result' : 'results'} for{' '}
            <span className="font-semibold text-[var(--accent-gold-text)]">
              “{searchQuery.trim()}”
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            {(['all', ...chapters.map((c) => c.id)] as ChapterFilter[]).map((cid) => (
              <button
                key={cid}
                type="button"
                onClick={() => onSelectChapter(cid)}
                className={`rounded-md px-2 py-1 text-[11.5px] font-medium transition-colors cursor-pointer ${
                  selectedChapter === cid
                    ? 'btn-primary'
                    : 'bg-[var(--bg-surface-muted)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {cid === 'all' ? 'All' : CHAPTER_MAP[cid].englishTitle}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Reader Controls Toolbar */}
      <div className="surface-card rounded-xl p-3 sm:p-3.5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          {/* Display toggles */}
          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Display options">
            <TogglePill
              label="Arabic"
              sublabel="عربي"
              checked={settings.showArabic}
              onChange={toggleArabic}
            />
            <TogglePill
              label="Diacritics"
              sublabel="تشكيل"
              checked={settings.showTashkeel && settings.showArabic}
              disabled={!settings.showArabic}
              onChange={() =>
                onUpdateSettings((prev) => ({ ...prev, showTashkeel: !prev.showTashkeel }))
              }
            />
            <TogglePill
              label="Translation"
              checked={settings.showTranslation}
              onChange={toggleTranslation}
            />
            <TogglePill
              label="Commentary"
              checked={settings.showCommentary}
              onChange={() =>
                onUpdateSettings((prev) => ({ ...prev, showCommentary: !prev.showCommentary }))
              }
            />
          </div>

          {/* Arabic Font Size Adjuster */}
          <div
            className={`inline-flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-1.5 py-1 ${
              !settings.showArabic ? 'opacity-45 pointer-events-none' : ''
            }`}
            aria-label="Arabic font size"
          >
            <span className="px-1.5 text-[11px] font-medium text-[var(--text-muted)]">
              Arabic
            </span>
            <button
              type="button"
              onClick={() => adjustFont(-1)}
              disabled={fontStepIdx <= 0}
              aria-label="Decrease Arabic font size"
              className="inline-flex h-6 w-6 items-center justify-center rounded text-[var(--text-secondary)] hover:bg-[var(--bg-surface)] hover:text-[var(--text-primary)] disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
            >
              <Minus className="h-3.5 w-3.5" />
            </button>
            <span
              className="min-w-[2.4rem] text-center text-xs font-semibold tabular-nums text-[var(--text-primary)]"
              title={`Arabic font size: ${settings.arabicFontSize}px`}
            >
              {settings.arabicFontSize}px
            </span>
            <button
              type="button"
              onClick={() => adjustFont(1)}
              disabled={fontStepIdx >= FONT_STEPS.length - 1}
              aria-label="Increase Arabic font size"
              className="inline-flex h-6 w-6 items-center justify-center rounded text-[var(--text-secondary)] hover:bg-[var(--bg-surface)] hover:text-[var(--text-primary)] disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
            >
              <Plus className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Status filters & Expand/Collapse */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-2.5 border-t border-[var(--border-subtle)]">
          <div className="flex flex-wrap items-center gap-1" role="tablist" aria-label="Filter by study status">
            {(
              [
                { id: 'all', label: 'All' },
                { id: 'bookmarked', label: `Bookmarked (${bookmarkedIds.length})` },
                { id: 'mastered', label: `Mastered (${masteredIds.length})` },
                { id: 'unmastered', label: 'Unmastered' },
              ] as { id: StatusFilter; label: string }[]
            ).map((tab) => {
              const active = statusFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onStatusFilterChange(tab.id)}
                  className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                    active
                      ? 'bg-[var(--accent-gold-soft)] text-[var(--accent-gold-text)] font-semibold'
                      : 'text-[var(--text-muted)] hover:bg-[var(--bg-surface-muted)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {filteredItems.length > 0 && (
            <button
              type="button"
              onClick={toggleExpandAll}
              className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-surface-muted)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
            >
              {allExpanded ? (
                <>
                  <ChevronsDownUp className="h-3.5 w-3.5" />
                  Collapse All
                </>
              ) : (
                <>
                  <ChevronsUpDown className="h-3.5 w-3.5" />
                  Expand All
                </>
              )}
            </button>
          )}
        </div>
      </div>

      {/* Q&A List */}
      {filteredItems.length === 0 ? (
        <div className="surface-card rounded-2xl p-10 text-center space-y-3">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[var(--bg-surface-muted)] text-[var(--text-muted)]">
            <SearchX className="h-6 w-6" />
          </div>
          <h3 className="text-base font-semibold text-[var(--text-primary)]">
            No matching questions found
          </h3>
          <p className="mx-auto max-w-md text-sm text-[var(--text-secondary)]">
            {statusFilter === 'bookmarked' && !isSearching
              ? 'You have not bookmarked any questions in this section yet. Click the bookmark icon on any card to save it for review.'
              : statusFilter === 'mastered' && !isSearching
              ? 'No questions marked as mastered in this section yet. Mark items as you complete them to track your progress.'
              : 'Try a different English keyword, Arabic term (with or without diacritics), or clear your active filters.'}
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-1 inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-2 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-gold)] transition-colors cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="space-y-8">
          {grouped.map(({ chapter, items }) => (
            <section key={chapter.id} className="space-y-4">
              {selectedChapter === 'all' && (
                <div className="flex items-end justify-between gap-4 border-b border-[var(--border-subtle)] pb-2.5">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--accent-gold-text)]">
                      Section {chapter.numeral}
                    </p>
                    <h2 className="text-lg sm:text-xl font-bold text-[var(--text-primary)]">
                      {chapter.englishTitle}{' '}
                      <span className="text-sm font-normal text-[var(--text-muted)]">
                        — {chapter.subtitle}
                      </span>
                    </h2>
                  </div>
                  <span
                    className="font-arabic text-xl sm:text-2xl font-bold text-[var(--text-secondary)] shrink-0"
                    lang="ar"
                  >
                    {chapter.arabicTitle}
                  </span>
                </div>
              )}

              <div className="space-y-4">
                {items.map((item) => (
                  <QACard
                    key={item.id}
                    item={item}
                    isExpanded={expandedIds.has(item.id)}
                    onToggleExpand={() => toggleExpand(item.id)}
                    isBookmarked={bookmarkedIds.includes(item.id)}
                    onToggleBookmark={() => onToggleBookmark(item.id)}
                    isMastered={masteredIds.includes(item.id)}
                    onToggleMastered={() => onToggleMastered(item.id)}
                    settings={settings}
                    showChapterBadge={isSearching && selectedChapter === 'all'}
                    searchQuery={searchQuery}
                    onSelectTerm={(term) => onSearchChange(term)}
                    isHighlighted={focusedQaId === item.id}
                  />
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
};

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  RotateCw,
  Shuffle,
  RotateCcw,
  Eye,
  EyeOff,
  BookOpen,
} from 'lucide-react';
import { Chapter, ChapterFilter, QAItem, ReaderSettings } from '../types';
import { CHAPTER_MAP } from '../data/curriculum';
import { stripTashkeel, toArabicIndic } from '../utils/arabic';

type DeckFilter = 'all' | 'unmastered' | 'bookmarked';

interface FlashcardModeProps {
  chapters: Chapter[];
  qaItems: QAItem[];
  selectedChapter: ChapterFilter;
  onSelectChapter: (c: ChapterFilter) => void;
  masteredIds: string[];
  onToggleMastered: (id: string) => void;
  onSetMastered: (id: string, value: boolean) => void;
  bookmarkedIds: string[];
  onToggleBookmark: (id: string) => void;
  settings: ReaderSettings;
  onUpdateSettings: (updater: (prev: ReaderSettings) => ReaderSettings) => void;
  onOpenInReader: (qaId: string) => void;
}

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export const FlashcardMode: React.FC<FlashcardModeProps> = ({
  chapters,
  qaItems,
  selectedChapter,
  onSelectChapter,
  masteredIds,
  onToggleMastered,
  onSetMastered,
  bookmarkedIds,
  onToggleBookmark,
  settings,
  onUpdateSettings,
  onOpenInReader,
}) => {
  const [deckFilter, setDeckFilter] = useState<DeckFilter>('all');
  const [shuffledIds, setShuffledIds] = useState<string[] | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [showEnglishFront, setShowEnglishFront] = useState(true);

  const baseDeck = useMemo(() => {
    return qaItems.filter((item) => {
      if (selectedChapter !== 'all' && item.chapterId !== selectedChapter) return false;
      if (deckFilter === 'unmastered' && masteredIds.includes(item.id)) return false;
      if (deckFilter === 'bookmarked' && !bookmarkedIds.includes(item.id)) return false;
      return true;
    });
  }, [qaItems, selectedChapter, deckFilter, masteredIds, bookmarkedIds]);

  const deck = useMemo(() => {
    if (!shuffledIds) return baseDeck;
    const map = new Map(baseDeck.map((i) => [i.id, i]));
    const ordered = shuffledIds.map((id) => map.get(id)).filter(Boolean) as QAItem[];
    // Include any newly matching items not in shuffledIds
    const existing = new Set(ordered.map((i) => i.id));
    for (const item of baseDeck) {
      if (!existing.has(item.id)) ordered.push(item);
    }
    return ordered;
  }, [baseDeck, shuffledIds]);

  // Reset index when scope changes
  useEffect(() => {
    setCurrentIndex(0);
    setIsFlipped(false);
    setShuffledIds(null);
  }, [selectedChapter, deckFilter]);

  // Keep index valid if deck shrinks (e.g., marking mastered in unmastered mode)
  useEffect(() => {
    if (deck.length > 0 && currentIndex >= deck.length) {
      setCurrentIndex(deck.length - 1);
      setIsFlipped(false);
    }
  }, [deck.length, currentIndex]);

  const currentCard = deck[currentIndex] ?? null;

  const goNext = useCallback(() => {
    if (deck.length === 0) return;
    setIsFlipped(false);
    setCurrentIndex((i) => (i + 1) % deck.length);
  }, [deck.length]);

  const goPrev = useCallback(() => {
    if (deck.length === 0) return;
    setIsFlipped(false);
    setCurrentIndex((i) => (i - 1 + deck.length) % deck.length);
  }, [deck.length]);

  const handleShuffle = () => {
    setShuffledIds(shuffleArray(baseDeck.map((i) => i.id)));
    setCurrentIndex(0);
    setIsFlipped(false);
  };

  const handleResetOrder = () => {
    setShuffledIds(null);
    setCurrentIndex(0);
    setIsFlipped(false);
  };

  const handleRate = (mastered: boolean) => {
    if (!currentCard) return;
    onSetMastered(currentCard.id, mastered);
    setIsFlipped(false);
    // If filtering unmastered and we just mastered this card, the list shrinks automatically
    if (!(deckFilter === 'unmastered' && mastered)) {
      window.setTimeout(() => {
        setCurrentIndex((i) => (deck.length > 0 ? (i + 1) % deck.length : 0));
      }, 120);
    }
  };

  // Keyboard shortcuts
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.key === ' ' || e.key === 'Enter') {
        if (target?.tagName === 'BUTTON') return;
        e.preventDefault();
        setIsFlipped((f) => !f);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
      } else if (e.key.toLowerCase() === 'm' && currentCard) {
        onToggleMastered(currentCard.id);
      } else if (e.key.toLowerCase() === 'b' && currentCard) {
        onToggleBookmark(currentCard.id);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [goNext, goPrev, currentCard, onToggleMastered, onToggleBookmark]);

  const deckMasteredCount = deck.filter((i) => masteredIds.includes(i.id)).length;

  return (
    <div className="animate-view space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <p className="text-[11.5px] font-semibold uppercase tracking-[0.15em] text-[var(--accent-gold-text)]">
            Memorization Mode · الحفظ والمراجعة
          </p>
          <h1 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
            Flashcards
          </h1>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Test your recall of definitions and proofs. Flip each card to reveal the answer.
          </p>
        </div>
        <div className="text-xs text-[var(--text-muted)] hidden md:block">
          Shortcuts: <kbd className="rounded border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-1.5 py-0.5">Space</kbd> flip ·{' '}
          <kbd className="rounded border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-1.5 py-0.5">←</kbd>{' '}
          <kbd className="rounded border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-1.5 py-0.5">→</kbd> navigate
        </div>
      </div>

      {/* Controls Bar */}
      <div className="surface-card rounded-xl p-3.5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          {/* Chapter pills */}
          <div className="flex flex-wrap items-center gap-1.5">
            {(['all', ...chapters.map((c) => c.id)] as ChapterFilter[]).map((cid) => (
              <button
                key={cid}
                type="button"
                onClick={() => onSelectChapter(cid)}
                className={`rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                  selectedChapter === cid
                    ? 'btn-primary'
                    : 'bg-[var(--bg-surface-muted)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {cid === 'all' ? 'All Chapters' : CHAPTER_MAP[cid].englishTitle}
              </button>
            ))}
          </div>

          {/* Deck subset filter */}
          <div className="flex items-center gap-1 rounded-lg bg-[var(--bg-surface-muted)] p-0.5 border border-[var(--border-subtle)]">
            {(
              [
                { id: 'all', label: 'All' },
                { id: 'unmastered', label: 'To Review' },
                { id: 'bookmarked', label: 'Saved' },
              ] as { id: DeckFilter; label: string }[]
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setDeckFilter(f.id)}
                className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                  deckFilter === f.id
                    ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-xs'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-2.5 border-t border-[var(--border-subtle)]">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() =>
                onUpdateSettings((prev) => ({ ...prev, showTashkeel: !prev.showTashkeel }))
              }
              className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                settings.showTashkeel
                  ? 'border-[var(--accent-gold)]/50 bg-[var(--accent-gold-soft)] text-[var(--accent-gold-text)]'
                  : 'border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              Diacritics {settings.showTashkeel ? 'On' : 'Off'}
            </button>

            <button
              type="button"
              onClick={() => setShowEnglishFront((v) => !v)}
              className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                showEnglishFront
                  ? 'border-[var(--border-strong)] bg-[var(--bg-surface-muted)] text-[var(--text-primary)]'
                  : 'border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-primary)]'
              }`}
            >
              {showEnglishFront ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
              English on Front
            </button>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handleShuffle}
              disabled={deck.length < 2}
              className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-subtle)] px-2.5 py-1 text-xs font-medium text-[var(--text-secondary)] hover:border-[var(--accent-gold)] hover:text-[var(--text-primary)] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
            >
              <Shuffle className="h-3.5 w-3.5" />
              Shuffle
            </button>
            {shuffledIds && (
              <button
                type="button"
                onClick={handleResetOrder}
                className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Order
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Empty Deck */}
      {!currentCard ? (
        <div className="surface-card rounded-2xl p-12 text-center space-y-3">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[var(--accent-sage-soft)] text-[var(--accent-sage)]">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <h3 className="text-base font-semibold text-[var(--text-primary)]">
            {deckFilter === 'unmastered'
              ? 'All cards in this section are mastered!'
              : 'No cards in this selection'}
          </h3>
          <p className="mx-auto max-w-sm text-sm text-[var(--text-secondary)]">
            {deckFilter === 'unmastered'
              ? 'Switch back to “All” to keep reviewing and reinforcing your memorization.'
              : 'Bookmark questions in the Study Reader or select another chapter to populate your deck.'}
          </p>
          <button
            type="button"
            onClick={() => setDeckFilter('all')}
            className="btn-primary inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold cursor-pointer"
          >
            Show All Cards
          </button>
        </div>
      ) : (
        <div className="space-y-5">
          {/* Counter & progress strip */}
          <div className="flex items-center justify-between text-xs text-[var(--text-secondary)]">
            <span className="font-semibold tabular-nums">
              Card {currentIndex + 1} of {deck.length}
              {shuffledIds && (
                <span className="ml-2 font-normal text-[var(--accent-gold-text)]">· Shuffled</span>
              )}
            </span>
            <span className="tabular-nums text-[var(--text-muted)]">
              {deckMasteredCount} of {deck.length} mastered in deck
            </span>
          </div>

          {/* 3D Flip Card */}
          <div className="flip-scene">
            <div
              className={`flip-card-inner min-h-[390px] sm:min-h-[430px] ${
                isFlipped ? 'is-flipped' : ''
              }`}
            >
              {/* FRONT (Question) */}
              <div
                onClick={() => setIsFlipped(true)}
                role="button"
                tabIndex={isFlipped ? -1 : 0}
                aria-hidden={isFlipped}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setIsFlipped(true);
                  }
                }}
                aria-label="Flashcard front: click to reveal answer"
                className={`flip-face surface-card absolute inset-0 flex flex-col rounded-2xl p-6 sm:p-8 cursor-pointer border-t-[3px] border-t-[var(--accent-gold)] ${
                  isFlipped ? 'pointer-events-none' : ''
                }`}
              >
                {/* Inner manuscript hairline */}
                <div className="pointer-events-none absolute inset-3 rounded-xl border border-[var(--border-subtle)]/70" />

                <div className="relative z-10 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-md bg-[var(--accent-gold-soft)] border border-[var(--accent-gold)]/35 px-2.5 py-0.5 text-xs font-semibold text-[var(--accent-gold-text)]">
                      <span>Q{currentCard.number}</span>
                      <span className="opacity-40">·</span>
                      <span className="font-arabic" lang="ar">
                        س {toArabicIndic(currentCard.number)}
                      </span>
                    </span>
                    <span className="text-xs text-[var(--text-muted)]">
                      {CHAPTER_MAP[currentCard.chapterId]?.englishTitle}
                    </span>
                  </div>

                  <div className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
                    {masteredIds.includes(currentCard.id) && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[var(--accent-sage-soft)] px-2 py-0.5 text-[11px] font-medium text-[var(--accent-sage)]">
                        <CheckCircle2 className="h-3 w-3" />
                        Mastered
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => onToggleBookmark(currentCard.id)}
                      aria-label="Toggle bookmark"
                      className={`inline-flex h-8 w-8 items-center justify-center rounded-lg transition-colors cursor-pointer ${
                        bookmarkedIds.includes(currentCard.id)
                          ? 'text-[var(--accent-gold-text)] bg-[var(--accent-gold-soft)]'
                          : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      <Bookmark
                        className={`h-4 w-4 ${
                          bookmarkedIds.includes(currentCard.id) ? 'fill-current' : ''
                        }`}
                      />
                    </button>
                  </div>
                </div>

                <div className="relative z-10 my-auto flex flex-col items-center justify-center text-center py-6 px-2 space-y-5 overflow-y-auto">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--accent-gold-text)]">
                    Question · سُؤَالٌ
                  </span>
                  <p
                    className="font-arabic font-bold text-[var(--text-primary)] leading-[2.15] max-w-2xl"
                    style={{ fontSize: `${Math.min(34, Math.max(24, settings.arabicFontSize + 2))}px` }}
                    dir="rtl"
                    lang="ar"
                  >
                    {settings.showTashkeel
                      ? currentCard.questionAr
                      : stripTashkeel(currentCard.questionAr)}
                  </p>
                  {showEnglishFront && (
                    <p className="text-base sm:text-lg font-medium leading-relaxed text-[var(--text-secondary)] max-w-xl">
                      {currentCard.questionEn}
                    </p>
                  )}
                </div>

                <div className="relative z-10 flex items-center justify-center gap-1.5 text-xs font-medium text-[var(--text-muted)]">
                  <RotateCw className="h-3.5 w-3.5 text-[var(--accent-gold)]" />
                  <span>Click card to reveal answer</span>
                </div>
              </div>

              {/* BACK (Answer) */}
              <div
                onClick={() => setIsFlipped(false)}
                role="button"
                tabIndex={isFlipped ? 0 : -1}
                aria-hidden={!isFlipped}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setIsFlipped(false);
                  }
                }}
                aria-label="Flashcard back: click to return to question"
                className={`flip-face flip-face-back surface-card absolute inset-0 flex flex-col rounded-2xl p-6 sm:p-8 cursor-pointer border-t-[3px] border-t-[var(--brand-secondary)] dark:border-t-[var(--accent-gold)] bg-[var(--bg-surface-muted)] ${
                  !isFlipped ? 'pointer-events-none' : ''
                }`}
              >
                <div className="pointer-events-none absolute inset-3 rounded-xl border border-[var(--accent-gold)]/25" />

                <div className="relative z-10 flex items-center justify-between gap-2 pb-2">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--accent-gold-text)]">
                    Answer · جَوَابٌ — Q{currentCard.number}
                  </span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpenInReader(currentCard.id);
                    }}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[var(--text-muted)] hover:text-[var(--accent-gold-text)] cursor-pointer"
                  >
                    <BookOpen className="h-3.5 w-3.5" />
                    Open in Reader
                  </button>
                </div>

                <div className="relative z-10 flex-1 overflow-y-auto py-3 px-1 sm:px-3 space-y-4">
                  <p
                    className="arabic-prose text-[var(--text-primary)]"
                    style={{ fontSize: `${Math.min(28, Math.max(20, settings.arabicFontSize - 1))}px` }}
                    dir="rtl"
                    lang="ar"
                  >
                    {settings.showTashkeel
                      ? currentCard.answerAr
                      : stripTashkeel(currentCard.answerAr)}
                  </p>
                  <div className="h-px w-16 mx-auto bg-[var(--accent-gold)]/50" />
                  <p className="text-sm sm:text-[15px] leading-[1.75] text-[var(--text-secondary)]">
                    {currentCard.answerEn}
                  </p>
                  {currentCard.proofRef && (
                    <p className="text-xs italic text-[var(--text-muted)] pt-1">
                      {currentCard.proofRef}
                    </p>
                  )}
                </div>

                <div className="relative z-10 pt-2 flex items-center justify-center gap-1.5 text-xs font-medium text-[var(--text-muted)]">
                  <RotateCw className="h-3.5 w-3.5 text-[var(--accent-gold)]" />
                  <span>Click card to show question</span>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation & Self-Rating Controls */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            <div className="flex items-center justify-between sm:justify-start gap-2">
              <button
                type="button"
                onClick={goPrev}
                className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 text-sm font-medium text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" />
                Previous
              </button>
              <button
                type="button"
                onClick={() => setIsFlipped((f) => !f)}
                className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[var(--accent-gold)]/45 bg-[var(--accent-gold-soft)] px-4 text-sm font-semibold text-[var(--accent-gold-text)] hover:border-[var(--accent-gold)] transition-colors cursor-pointer"
              >
                <RotateCw className="h-4 w-4" />
                {isFlipped ? 'Question' : 'Flip'}
              </button>
              <button
                type="button"
                onClick={goNext}
                className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 text-sm font-medium text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
              >
                Next
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleRate(false)}
                className="flex-1 sm:flex-initial inline-flex h-10 items-center justify-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 text-xs sm:text-sm font-medium text-[var(--text-secondary)] hover:border-[var(--accent-gold)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Needs Review
              </button>
              <button
                type="button"
                onClick={() => handleRate(true)}
                className="flex-1 sm:flex-initial inline-flex h-10 items-center justify-center gap-1.5 rounded-lg bg-[var(--accent-sage-solid)] px-4 text-xs sm:text-sm font-semibold text-white hover:opacity-92 transition-opacity cursor-pointer"
              >
                <CheckCircle2 className="h-4 w-4" />
                Mark Mastered
              </button>
            </div>
          </div>

          {/* Dot progress strip */}
          <div className="flex flex-wrap items-center justify-center gap-1.5 pt-1">
            {deck.map((card, idx) => {
              const isCurrent = idx === currentIndex;
              const done = masteredIds.includes(card.id);
              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => {
                    setIsFlipped(false);
                    setCurrentIndex(idx);
                  }}
                  aria-label={`Jump to card ${idx + 1}: Q${card.number}`}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    isCurrent
                      ? 'w-7 bg-[var(--accent-gold)]'
                      : done
                      ? 'w-2 bg-[var(--accent-sage)]/75 hover:bg-[var(--accent-sage)]'
                      : 'w-2 bg-[var(--border-strong)] hover:bg-[var(--text-muted)]'
                  }`}
                />
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

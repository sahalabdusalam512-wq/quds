import React from 'react';
import {
  Bookmark,
  CheckCircle2,
  ChevronDown,
  BookMarked,
  Sparkles,
} from 'lucide-react';
import { QAItem, ReaderSettings } from '../types';
import { CHAPTER_MAP } from '../data/curriculum';
import { containsArabic, stripTashkeel, toArabicIndic } from '../utils/arabic';
import { HairlineDivider } from './Ornament';

interface QACardProps {
  item: QAItem;
  isExpanded: boolean;
  onToggleExpand: () => void;
  isBookmarked: boolean;
  onToggleBookmark: () => void;
  isMastered: boolean;
  onToggleMastered: () => void;
  settings: ReaderSettings;
  showChapterBadge?: boolean;
  searchQuery?: string;
  onSelectTerm?: (term: string) => void;
  isHighlighted?: boolean;
}

function renderHighlightedEnglish(text: string, query?: string): React.ReactNode {
  const q = query?.trim();
  if (!q || q.length < 2 || containsArabic(q)) return text;
  const escaped = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(`(${escaped})`, 'gi');
  const parts = text.split(regex);
  if (parts.length === 1) return text;
  return parts.map((part, idx) =>
    part.toLowerCase() === q.toLowerCase() ? (
      <mark key={idx} className="search-hit">
        {part}
      </mark>
    ) : (
      <React.Fragment key={idx}>{part}</React.Fragment>
    )
  );
}

export const QACard: React.FC<QACardProps> = ({
  item,
  isExpanded,
  onToggleExpand,
  isBookmarked,
  onToggleBookmark,
  isMastered,
  onToggleMastered,
  settings,
  showChapterBadge = false,
  searchQuery,
  onSelectTerm,
  isHighlighted = false,
}) => {
  const chapter = CHAPTER_MAP[item.chapterId];
  const arabicQuestion = settings.showTashkeel
    ? item.questionAr
    : stripTashkeel(item.questionAr);
  const arabicAnswer = settings.showTashkeel
    ? item.answerAr
    : stripTashkeel(item.answerAr);

  return (
    <article
      id={`qa-${item.id}`}
      className={`surface-card surface-card-hover relative overflow-hidden rounded-xl transition-all duration-200 ${
        isHighlighted
          ? 'ring-2 ring-[var(--accent-gold)] ring-offset-2 ring-offset-[var(--bg-canvas)]'
          : ''
      }`}
    >
      {/* Subtle left status accent bar */}
      <span
        aria-hidden="true"
        className={`absolute left-0 top-0 bottom-0 w-[3px] transition-colors duration-200 ${
          isMastered
            ? 'bg-[var(--accent-sage)]'
            : isExpanded
            ? 'bg-[var(--accent-gold)]'
            : 'bg-transparent'
        }`}
      />

      {/* Header (always visible) */}
      <div className="p-5 sm:p-6">
        {/* Top metadata & action row */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div className="flex flex-wrap items-center gap-2 min-w-0">
            <span className="inline-flex items-center gap-1.5 rounded-md border border-[var(--accent-gold)]/35 bg-[var(--accent-gold-soft)] px-2.5 py-0.5 text-xs font-semibold text-[var(--accent-gold-text)] tabular-nums">
              <span>Q{item.number}</span>
              <span className="opacity-40">·</span>
              <span className="font-arabic text-[13px] leading-none" lang="ar">
                س {toArabicIndic(item.number)}
              </span>
            </span>

            {showChapterBadge && chapter && (
              <span className="inline-flex items-center rounded-md bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)] px-2 py-0.5 text-[11px] font-medium text-[var(--text-secondary)]">
                {chapter.englishTitle}
              </span>
            )}

            <span className="text-xs font-medium text-[var(--text-muted)] truncate">
              {item.topic}
            </span>
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={onToggleBookmark}
              aria-pressed={isBookmarked}
              aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark question'}
              title={isBookmarked ? 'Bookmarked' : 'Bookmark'}
              className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border transition-colors cursor-pointer ${
                isBookmarked
                  ? 'border-[var(--accent-gold)]/50 bg-[var(--accent-gold-soft)] text-[var(--accent-gold-text)]'
                  : 'border-transparent text-[var(--text-muted)] hover:border-[var(--border-subtle)] hover:bg-[var(--bg-surface-muted)] hover:text-[var(--text-primary)]'
              }`}
            >
              <Bookmark className={`h-4 w-4 ${isBookmarked ? 'fill-current' : ''}`} />
            </button>

            <button
              type="button"
              onClick={onToggleMastered}
              aria-pressed={isMastered}
              className={`inline-flex h-8 items-center gap-1.5 rounded-lg border px-2.5 text-xs font-medium transition-colors cursor-pointer ${
                isMastered
                  ? 'border-[var(--accent-sage)]/40 bg-[var(--accent-sage-soft)] text-[var(--accent-sage)]'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--accent-sage)]/40 hover:text-[var(--accent-sage)]'
              }`}
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{isMastered ? 'Mastered' : 'Mark Mastered'}</span>
            </button>
          </div>
        </div>

        {/* Clickable Question region */}
        <button
          type="button"
          onClick={onToggleExpand}
          aria-expanded={isExpanded}
          className="group w-full text-left cursor-pointer focus:outline-none"
        >
          <div className="space-y-3">
            {settings.showArabic && (
              <div className="flex items-start justify-end gap-3" dir="rtl" lang="ar">
                <span className="mt-2 inline-flex shrink-0 items-center justify-center rounded border border-[var(--accent-gold)]/35 bg-[var(--accent-gold-soft)] px-2 py-0.5 font-arabic text-sm font-bold text-[var(--accent-gold-text)]">
                  س
                </span>
                <p
                  className="arabic-prose flex-1 font-bold text-[var(--text-primary)]"
                  style={{ fontSize: `${settings.arabicFontSize}px` }}
                >
                  {arabicQuestion}
                </p>
              </div>
            )}

            {settings.showTranslation && (
              <div className="flex items-start justify-between gap-4">
                <p className="text-[15.5px] sm:text-[16.5px] font-semibold leading-snug text-[var(--text-primary)]">
                  <span className="mr-1.5 font-bold text-[var(--accent-gold-text)]">Q.</span>
                  {renderHighlightedEnglish(item.questionEn, searchQuery)}
                </p>
              </div>
            )}
          </div>

          <div className="mt-4 flex items-center justify-between text-xs font-medium text-[var(--text-muted)] group-hover:text-[var(--accent-gold-text)] transition-colors">
            <span className="inline-flex items-center gap-1.5">
              <span>{isExpanded ? 'Hide Answer' : 'Reveal Answer'}</span>
              <span className="font-arabic text-[13px]" lang="ar">
                ({isExpanded ? 'إخفاء الجواب' : 'عرض الجواب'})
              </span>
            </span>
            <ChevronDown
              className={`h-4 w-4 transition-transform duration-250 ${
                isExpanded ? 'rotate-180' : ''
              }`}
            />
          </div>
        </button>
      </div>

      {/* Expandable Answer & Commentary */}
      <div className={`accordion-content ${isExpanded ? 'is-open' : ''}`}>
        <div className="accordion-inner">
          <div className="px-5 sm:px-6 pb-6">
            <HairlineDivider className="mb-5" />

            <div className="space-y-4">
              {settings.showArabic && (
                <div className="flex items-start justify-end gap-3" dir="rtl" lang="ar">
                  <span className="mt-2 inline-flex shrink-0 items-center justify-center rounded border border-[var(--brand-border)] bg-[var(--brand-soft)] px-2 py-0.5 font-arabic text-sm font-bold text-[var(--text-primary)]">
                    ج
                  </span>
                  <p
                    className="arabic-prose flex-1 text-[var(--text-primary)]"
                    style={{ fontSize: `${Math.max(18, settings.arabicFontSize - 1)}px` }}
                  >
                    {arabicAnswer}
                  </p>
                </div>
              )}

              {settings.showTranslation && (
                <p className="text-[15px] sm:text-[15.5px] leading-[1.75] text-[var(--text-secondary)]">
                  <span className="mr-1.5 font-semibold text-[var(--text-primary)]">A.</span>
                  {renderHighlightedEnglish(item.answerEn, searchQuery)}
                </p>
              )}

              {/* Key Terms */}
              {item.keyTerms.length > 0 && (
                <div className="pt-1 flex flex-wrap items-center gap-1.5">
                  <span className="mr-1 inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                    <Sparkles className="h-3 w-3 text-[var(--accent-gold)]" />
                    Key Terms:
                  </span>
                  {item.keyTerms.map((term) => (
                    <button
                      key={term.transliteration}
                      type="button"
                      onClick={() => onSelectTerm?.(term.transliteration)}
                      title={`${term.meaning} — click to filter`}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-2.5 py-0.5 text-[11.5px] text-[var(--text-secondary)] hover:border-[var(--accent-gold)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
                    >
                      <span className="font-arabic text-[13px] text-[var(--text-primary)]" lang="ar">
                        {settings.showTashkeel ? term.arabic : stripTashkeel(term.arabic)}
                      </span>
                      <span className="opacity-40">·</span>
                      <span>{term.transliteration}</span>
                    </button>
                  ))}
                </div>
              )}

              {/* Brief Commentary / Notes */}
              {settings.showCommentary && (
                <div className="mt-4 rounded-lg border border-[var(--border-subtle)] border-l-[3px] border-l-[var(--accent-gold)] bg-[var(--bg-surface-muted)] p-4">
                  <div className="mb-1.5 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold uppercase tracking-wider text-[var(--accent-gold-text)]">
                      <BookMarked className="h-3.5 w-3.5" />
                      Commentary &amp; Notes
                    </span>
                    <span className="font-arabic text-xs text-[var(--text-muted)]" lang="ar">
                      تعليق وإيضاح
                    </span>
                  </div>
                  <p className="text-[13.5px] sm:text-[14px] leading-[1.7] text-[var(--text-secondary)]">
                    {renderHighlightedEnglish(item.commentary, searchQuery)}
                  </p>
                  {item.proofRef && (
                    <p className="mt-2.5 pt-2.5 border-t border-[var(--border-subtle)] text-[12.5px] italic text-[var(--text-muted)]">
                      <span className="not-italic font-semibold text-[var(--text-secondary)]">
                        Evidence (Dalil):{' '}
                      </span>
                      {item.proofRef}
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
};

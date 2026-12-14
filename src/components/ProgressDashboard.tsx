import React, { useMemo, useState } from 'react';
import {
  Award,
  Bookmark,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Trash2,
  ArrowUpRight,
  X,
} from 'lucide-react';
import { Chapter, ChapterFilter, QAItem, QuizAttempt } from '../types';
import { CHAPTER_MAP } from '../data/curriculum';
import { formatDuration } from '../utils/arabic';

interface ProgressDashboardProps {
  chapters: Chapter[];
  qaItems: QAItem[];
  masteredIds: string[];
  bookmarkedIds: string[];
  quizAttempts: QuizAttempt[];
  onToggleBookmark: (id: string) => void;
  onOpenInReader: (qaId: string) => void;
  onStudyChapter: (chapterId: ChapterFilter) => void;
  onQuizChapter: (chapterId: ChapterFilter) => void;
  onResetProgress: () => void;
}

export const ProgressDashboard: React.FC<ProgressDashboardProps> = ({
  chapters,
  qaItems,
  masteredIds,
  bookmarkedIds,
  quizAttempts,
  onToggleBookmark,
  onOpenInReader,
  onStudyChapter,
  onQuizChapter,
  onResetProgress,
}) => {
  const [confirmReset, setConfirmReset] = useState(false);

  const totalCount = qaItems.length;
  const masteredCount = masteredIds.length;
  const completionPct = totalCount > 0 ? Math.round((masteredCount / totalCount) * 100) : 0;

  const avgQuizPct =
    quizAttempts.length > 0
      ? Math.round(quizAttempts.reduce((sum, a) => sum + a.percentage, 0) / quizAttempts.length)
      : null;

  const bookmarkedItems = useMemo(
    () => qaItems.filter((i) => bookmarkedIds.includes(i.id)),
    [qaItems, bookmarkedIds]
  );

  const bestByChapter = useMemo(() => {
    const map: Record<string, number> = {};
    for (const a of quizAttempts) {
      if (map[a.chapterId] === undefined || a.percentage > map[a.chapterId]) {
        map[a.chapterId] = a.percentage;
      }
    }
    return map;
  }, [quizAttempts]);

  const recentAttempts = useMemo(
    () => [...quizAttempts].sort((a, b) => b.completedAt.localeCompare(a.completedAt)).slice(0, 10),
    [quizAttempts]
  );

  const formatDate = (iso: string) => {
    try {
      return new Intl.DateTimeFormat(undefined, {
        month: 'short',
        day: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
      }).format(new Date(iso));
    } catch {
      return iso;
    }
  };

  return (
    <div className="animate-view space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <p className="text-[11.5px] font-semibold uppercase tracking-[0.15em] text-[var(--accent-gold-text)]">
            Student Dashboard · متابعة التقدم
          </p>
          <h1 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
            Study Progress
          </h1>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Your mastery, bookmarks, and quiz results are saved automatically on this device.
          </p>
        </div>

        {(masteredCount > 0 || bookmarkedIds.length > 0 || quizAttempts.length > 0) && (
          <div>
            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] px-3 py-1.5 text-xs font-medium text-[var(--text-muted)] hover:border-[var(--accent-crimson)]/40 hover:text-[var(--accent-crimson)] transition-colors cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Reset Progress
              </button>
            ) : (
              <div className="inline-flex items-center gap-2 rounded-lg border border-[var(--accent-crimson)]/40 bg-[var(--accent-crimson-soft)] px-3 py-1.5 text-xs">
                <span className="font-medium text-[var(--accent-crimson)]">Clear all data?</span>
                <button
                  type="button"
                  onClick={() => {
                    onResetProgress();
                    setConfirmReset(false);
                  }}
                  className="rounded bg-[var(--accent-crimson)] px-2 py-0.5 font-semibold text-white cursor-pointer"
                >
                  Confirm
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* KPI Summary Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <div className="surface-card rounded-xl p-4 sm:p-5">
          <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
            <span className="font-medium">Overall Completion</span>
            <CheckCircle2 className="h-4 w-4 text-[var(--accent-sage)]" />
          </div>
          <p className="mt-2 text-2xl sm:text-3xl font-bold tabular-nums text-[var(--text-primary)]">
            {completionPct}%
          </p>
          <p className="mt-1 text-xs text-[var(--text-muted)] tabular-nums">
            {masteredCount} of {totalCount} Q&amp;As mastered
          </p>
        </div>

        <div className="surface-card rounded-xl p-4 sm:p-5">
          <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
            <span className="font-medium">Bookmarked</span>
            <Bookmark className="h-4 w-4 text-[var(--accent-gold)]" />
          </div>
          <p className="mt-2 text-2xl sm:text-3xl font-bold tabular-nums text-[var(--text-primary)]">
            {bookmarkedIds.length}
          </p>
          <p className="mt-1 text-xs text-[var(--text-muted)]">Saved for review</p>
        </div>

        <div className="surface-card rounded-xl p-4 sm:p-5">
          <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
            <span className="font-medium">Quizzes Taken</span>
            <ClipboardCheck className="h-4 w-4 text-[var(--accent-gold)]" />
          </div>
          <p className="mt-2 text-2xl sm:text-3xl font-bold tabular-nums text-[var(--text-primary)]">
            {quizAttempts.length}
          </p>
          <p className="mt-1 text-xs text-[var(--text-muted)]">Completed attempts</p>
        </div>

        <div className="surface-card rounded-xl p-4 sm:p-5">
          <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
            <span className="font-medium">Average Score</span>
            <Award className="h-4 w-4 text-[var(--accent-gold)]" />
          </div>
          <p className="mt-2 text-2xl sm:text-3xl font-bold tabular-nums text-[var(--text-primary)]">
            {avgQuizPct !== null ? `${avgQuizPct}%` : '—'}
          </p>
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            {avgQuizPct !== null ? 'Across all quizzes' : 'Take a quiz to begin'}
          </p>
        </div>
      </div>

      {/* Chapter Mastery Breakdown */}
      <section className="surface-card rounded-2xl p-5 sm:p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-[var(--text-primary)]">
            Chapter Mastery
          </h2>
          <span className="font-arabic text-sm text-[var(--text-muted)]" lang="ar">
            إتقان الأبواب
          </span>
        </div>

        <div className="divide-y divide-[var(--border-subtle)]">
          {chapters.map((chapter) => {
            const items = qaItems.filter((i) => i.chapterId === chapter.id);
            const done = items.filter((i) => masteredIds.includes(i.id)).length;
            const pct = items.length > 0 ? Math.round((done / items.length) * 100) : 0;
            const best = bestByChapter[chapter.id];

            return (
              <div key={chapter.id} className="py-4 first:pt-1 last:pb-1 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded border border-[var(--accent-gold)]/40 bg-[var(--accent-gold-soft)] text-[11px] font-bold text-[var(--accent-gold-text)]">
                      {chapter.numeral}
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[var(--text-primary)] truncate">
                        {chapter.englishTitle}{' '}
                        <span className="font-arabic text-base font-normal text-[var(--text-muted)] ml-1" lang="ar">
                          {chapter.arabicTitle}
                        </span>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    {best !== undefined && (
                      <span className="rounded-full bg-[var(--accent-sage-soft)] px-2 py-0.5 text-[11px] font-semibold text-[var(--accent-sage)] tabular-nums">
                        Quiz {best}%
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => onStudyChapter(chapter.id)}
                      className="inline-flex items-center gap-1 rounded-md border border-[var(--border-subtle)] px-2.5 py-1 text-xs font-medium text-[var(--text-secondary)] hover:border-[var(--accent-gold)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
                    >
                      <BookOpen className="h-3 w-3" />
                      Study
                    </button>
                    <button
                      type="button"
                      onClick={() => onQuizChapter(chapter.id)}
                      className="inline-flex items-center gap-1 rounded-md bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)] px-2.5 py-1 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent-gold)] transition-colors cursor-pointer"
                    >
                      <ClipboardCheck className="h-3 w-3" />
                      Quiz
                    </button>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-[var(--bg-surface-muted)]">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        pct === 100 ? 'bg-[var(--accent-sage)]' : 'bg-[var(--accent-gold)]'
                      }`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <span className="w-20 text-right text-xs font-medium tabular-nums text-[var(--text-secondary)]">
                    {done}/{items.length} ({pct}%)
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Two-column: Bookmarks & Quiz History */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Bookmarked Questions */}
        <section className="surface-card rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-[var(--text-primary)]">
              Bookmarked Questions
            </h2>
            <span className="text-xs font-medium tabular-nums text-[var(--text-muted)]">
              {bookmarkedItems.length} saved
            </span>
          </div>

          {bookmarkedItems.length === 0 ? (
            <div className="rounded-xl border border-dashed border-[var(--border-strong)] p-6 text-center text-sm text-[var(--text-muted)]">
              No bookmarked questions yet. Save important definitions from the Study Reader or Flashcards to revisit them here.
            </div>
          ) : (
            <ul className="divide-y divide-[var(--border-subtle)]">
              {bookmarkedItems.map((item) => (
                <li key={item.id} className="py-3 first:pt-0 last:pb-0 flex items-start gap-2.5">
                  <button
                    type="button"
                    onClick={() => onOpenInReader(item.id)}
                    className="group flex-1 min-w-0 text-left space-y-0.5 cursor-pointer"
                  >
                    <div className="flex items-center gap-2 text-[11px] text-[var(--text-muted)]">
                      <span className="font-semibold text-[var(--accent-gold-text)]">
                        Q{item.number}
                      </span>
                      <span>·</span>
                      <span>{CHAPTER_MAP[item.chapterId]?.englishTitle}</span>
                    </div>
                    <p className="text-sm font-medium text-[var(--text-primary)] group-hover:text-[var(--accent-gold-text)] transition-colors line-clamp-2">
                      {item.questionEn}
                    </p>
                    <p
                      className="font-arabic text-sm text-[var(--text-muted)] truncate"
                      dir="rtl"
                      lang="ar"
                    >
                      {item.questionAr}
                    </p>
                  </button>
                  <div className="flex items-center gap-1 shrink-0 pt-0.5">
                    <button
                      type="button"
                      onClick={() => onOpenInReader(item.id)}
                      aria-label={`Open Q${item.number}`}
                      className="rounded-md p-1.5 text-[var(--text-muted)] hover:bg-[var(--bg-surface-muted)] hover:text-[var(--text-primary)] cursor-pointer"
                    >
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleBookmark(item.id)}
                      aria-label={`Remove bookmark for Q${item.number}`}
                      className="rounded-md p-1.5 text-[var(--text-muted)] hover:bg-[var(--accent-crimson-soft)] hover:text-[var(--accent-crimson)] cursor-pointer"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* Recent Quiz Scores */}
        <section className="surface-card rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-[var(--text-primary)]">
              Recent Quiz Scores
            </h2>
            <span className="text-xs font-medium tabular-nums text-[var(--text-muted)]">
              {quizAttempts.length} total
            </span>
          </div>

          {recentAttempts.length === 0 ? (
            <div className="rounded-xl border border-dashed border-[var(--border-strong)] p-6 text-center space-y-3">
              <p className="text-sm text-[var(--text-muted)]">
                You haven’t completed a self-assessment quiz yet.
              </p>
              <button
                type="button"
                onClick={() => onQuizChapter('all')}
                className="btn-primary inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold cursor-pointer"
              >
                <ClipboardCheck className="h-3.5 w-3.5" />
                Start First Quiz
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-[var(--border-subtle)]">
              {recentAttempts.map((att) => (
                <li
                  key={att.id}
                  className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[var(--text-primary)] truncate">
                      {att.chapterLabel}
                    </p>
                    <p className="mt-0.5 flex items-center gap-2 text-xs text-[var(--text-muted)]">
                      <span>{formatDate(att.completedAt)}</span>
                      <span>·</span>
                      <span className="inline-flex items-center gap-1 tabular-nums">
                        <Clock className="h-3 w-3" />
                        {formatDuration(att.durationSec)}
                      </span>
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <span
                      className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-bold tabular-nums ${
                        att.percentage >= 75
                          ? 'bg-[var(--accent-sage-soft)] text-[var(--accent-sage)]'
                          : att.percentage >= 50
                          ? 'bg-[var(--accent-gold-soft)] text-[var(--accent-gold-text)]'
                          : 'bg-[var(--accent-crimson-soft)] text-[var(--accent-crimson)]'
                      }`}
                    >
                      {att.percentage}%
                    </span>
                    <p className="mt-0.5 text-[11px] text-[var(--text-muted)] tabular-nums">
                      {att.score}/{att.total}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
};

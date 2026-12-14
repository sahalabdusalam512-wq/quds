import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Award,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Clock,
  Play,
  RotateCcw,
  XCircle,
  AlertCircle,
  ArrowLeft,
} from 'lucide-react';
import { Chapter, ChapterFilter, QuizAttempt, QuizQuestion } from '../types';
import { CHAPTER_MAP } from '../data/curriculum';
import { QUIZ_QUESTIONS } from '../data/quizzes';
import { formatDuration } from '../utils/arabic';

type QuizPhase = 'setup' | 'active' | 'summary';
type TimerOption = 45 | 90 | 0; // seconds per question, 0 = untimed

interface AnswerRecord {
  questionId: string;
  selectedIndex: number | null; // null if timed out
  isCorrect: boolean;
  timedOut: boolean;
}

interface QuizModuleProps {
  chapters: Chapter[];
  selectedChapter: ChapterFilter;
  onSelectChapter: (c: ChapterFilter) => void;
  quizAttempts: QuizAttempt[];
  onRecordAttempt: (attempt: QuizAttempt) => void;
  onOpenInReader: (qaId: string) => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

function getScoreTier(pct: number): { label: string; arabic: string; note: string } {
  if (pct >= 90) {
    return {
      label: 'Distinction (Mutqin)',
      arabic: 'مُتْقِنٌ',
      note: 'Excellent command of the definitions and theological distinctions.',
    };
  }
  if (pct >= 75) {
    return {
      label: 'Very Good (Jayyid Jiddan)',
      arabic: 'جَيِّدٌ جِدًّا',
      note: 'Strong grasp of the chapter. Review the brief notes on any missed items.',
    };
  }
  if (pct >= 50) {
    return {
      label: 'Satisfactory (Jayyid)',
      arabic: 'جَيِّدٌ',
      note: 'A solid foundation. Revisit the commentary and flashcards to solidify recall.',
    };
  }
  return {
    label: 'Needs Review (Murajaʿah)',
    arabic: 'يَحْتَاجُ مُرَاجَعَةً',
    note: 'Take time to re-read the Q&A cards carefully and retry when ready.',
  };
}

export const QuizModule: React.FC<QuizModuleProps> = ({
  chapters,
  selectedChapter,
  onSelectChapter,
  quizAttempts,
  onRecordAttempt,
  onOpenInReader,
}) => {
  const [phase, setPhase] = useState<QuizPhase>('setup');
  const [timerOption, setTimerOption] = useState<TimerOption>(45);
  const [activeScope, setActiveScope] = useState<ChapterFilter>(selectedChapter);
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [hasAnswered, setHasAnswered] = useState(false);
  const [timedOut, setTimedOut] = useState(false);
  const [timeLeft, setTimeLeft] = useState<number>(45);
  const [records, setRecords] = useState<AnswerRecord[]>([]);
  const [elapsedSec, setElapsedSec] = useState(0);
  const startedAtRef = useRef<number>(0);

  // Sync setup scope when user selects a chapter in the sidebar while in setup
  useEffect(() => {
    if (phase === 'setup') {
      setActiveScope(selectedChapter);
    }
  }, [selectedChapter, phase]);

  const bestScoreByScope = useMemo(() => {
    const map: Record<string, number> = {};
    for (const a of quizAttempts) {
      if (map[a.chapterId] === undefined || a.percentage > map[a.chapterId]) {
        map[a.chapterId] = a.percentage;
      }
    }
    return map;
  }, [quizAttempts]);

  const startQuiz = (scope: ChapterFilter) => {
    const pool =
      scope === 'all'
        ? [...QUIZ_QUESTIONS]
        : QUIZ_QUESTIONS.filter((q) => q.chapterId === scope);
    setActiveScope(scope);
    setQuestions(pool);
    setCurrentIndex(0);
    setSelectedOption(null);
    setHasAnswered(false);
    setTimedOut(false);
    setRecords([]);
    setTimeLeft(timerOption);
    setElapsedSec(0);
    startedAtRef.current = Date.now();
    setPhase('active');
  };

  const currentQuestion = questions[currentIndex] ?? null;

  const submitAnswer = useCallback(
    (optionIdx: number | null, wasTimeout = false) => {
      if (hasAnswered || !currentQuestion) return;
      const isCorrect = optionIdx === currentQuestion.correctIndex;
      setSelectedOption(optionIdx);
      setHasAnswered(true);
      setTimedOut(wasTimeout);
      setRecords((prev) => [
        ...prev,
        {
          questionId: currentQuestion.id,
          selectedIndex: optionIdx,
          isCorrect,
          timedOut: wasTimeout,
        },
      ]);
    },
    [hasAnswered, currentQuestion]
  );

  // Countdown timer per question
  useEffect(() => {
    if (phase !== 'active' || timerOption === 0 || hasAnswered) return;
    if (timeLeft <= 0) {
      submitAnswer(null, true);
      return;
    }
    const id = window.setInterval(() => {
      setTimeLeft((t) => t - 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [phase, timerOption, hasAnswered, timeLeft, submitAnswer]);

  const handleNext = useCallback(() => {
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((i) => i + 1);
      setSelectedOption(null);
      setHasAnswered(false);
      setTimedOut(false);
      setTimeLeft(timerOption);
    } else {
      const durationSec = Math.max(1, Math.round((Date.now() - startedAtRef.current) / 1000));
      setElapsedSec(durationSec);
      const score = records.filter((r) => r.isCorrect).length;
      const total = questions.length;
      const percentage = total > 0 ? Math.round((score / total) * 100) : 0;
      const chapterLabel =
        activeScope === 'all'
          ? 'Comprehensive (All Chapters)'
          : CHAPTER_MAP[activeScope]?.englishTitle ?? 'Chapter Quiz';

      onRecordAttempt({
        id: `att-${Date.now()}`,
        chapterId: activeScope,
        chapterLabel,
        score,
        total,
        percentage,
        durationSec,
        timed: timerOption > 0,
        completedAt: new Date().toISOString(),
      });
      setPhase('summary');
    }
  }, [currentIndex, questions.length, timerOption, records, activeScope, onRecordAttempt]);

  // Keyboard shortcuts during active quiz
  useEffect(() => {
    if (phase !== 'active') return;
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;
      if (!hasAnswered && ['1', '2', '3', '4'].includes(e.key)) {
        const idx = Number(e.key) - 1;
        if (currentQuestion && idx < currentQuestion.options.length) {
          submitAnswer(idx);
        }
      } else if (hasAnswered && e.key === 'Enter') {
        if (target?.tagName === 'BUTTON') return;
        e.preventDefault();
        handleNext();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [phase, hasAnswered, currentQuestion, submitAnswer, handleNext]);

  // ── SETUP PHASE ────────────────────────────────────────────────────────────
  if (phase === 'setup') {
    const scopeOptions: {
      id: ChapterFilter;
      title: string;
      arabic: string;
      subtitle: string;
      count: number;
    }[] = [
      {
        id: 'all',
        title: 'Comprehensive Assessment',
        arabic: 'الاختبار الشامل',
        subtitle: 'All four chapters combined',
        count: QUIZ_QUESTIONS.length,
      },
      ...chapters.map((c) => ({
        id: c.id as ChapterFilter,
        title: `${c.numeral}. ${c.englishTitle}`,
        arabic: c.arabicTitle,
        subtitle: c.subtitle,
        count: QUIZ_QUESTIONS.filter((q) => q.chapterId === c.id).length,
      })),
    ];

    return (
      <div className="animate-view space-y-6">
        <div>
          <p className="text-[11.5px] font-semibold uppercase tracking-[0.15em] text-[var(--accent-gold-text)]">
            Self-Assessment · الاختبار الذاتي
          </p>
          <h1 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
            Chapter Quizzes
          </h1>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Evaluate your comprehension with timed multiple-choice questions, instant feedback, and scholarly explanations.
          </p>
        </div>

        {/* Select Chapter Scope */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {scopeOptions.map((opt) => {
            const isSelected = activeScope === opt.id;
            const best = bestScoreByScope[opt.id];
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  setActiveScope(opt.id);
                  onSelectChapter(opt.id);
                }}
                className={`surface-card relative rounded-xl p-5 text-left transition-all cursor-pointer ${
                  opt.id === 'all' ? 'sm:col-span-2' : ''
                } ${
                  isSelected
                    ? 'border-[var(--accent-gold)] ring-1 ring-[var(--accent-gold)] bg-[var(--accent-gold-soft)]/40'
                    : 'surface-card-hover'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <h2 className="text-base font-bold text-[var(--text-primary)]">
                      {opt.title}
                    </h2>
                    <p className="text-xs text-[var(--text-secondary)]">{opt.subtitle}</p>
                  </div>
                  <span
                    className="font-arabic text-xl font-bold text-[var(--accent-gold-text)] shrink-0"
                    lang="ar"
                  >
                    {opt.arabic}
                  </span>
                </div>
                <div className="mt-4 flex items-center justify-between text-xs">
                  <span className="font-medium text-[var(--text-muted)] tabular-nums">
                    {opt.count} questions
                  </span>
                  {best !== undefined ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[var(--accent-sage-soft)] px-2.5 py-0.5 font-semibold text-[var(--accent-sage)] tabular-nums">
                      <Award className="h-3 w-3" />
                      Best: {best}%
                    </span>
                  ) : (
                    <span className="text-[var(--text-muted)]">Not attempted yet</span>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* Timer & Start Card */}
        <div className="surface-card rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-2">
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              <Clock className="h-3.5 w-3.5 text-[var(--accent-gold)]" />
              Countdown Timer (per question)
            </p>
            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  { value: 45, label: '45 sec · Standard' },
                  { value: 90, label: '90 sec · Relaxed' },
                  { value: 0, label: 'Untimed' },
                ] as { value: TimerOption; label: string }[]
              ).map((t) => (
                <button
                  key={t.value}
                  type="button"
                  onClick={() => setTimerOption(t.value)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                    timerOption === t.value
                      ? 'border-[var(--brand-secondary)] dark:border-[var(--accent-gold)] bg-[var(--brand-primary)] dark:bg-[var(--accent-gold-soft)] text-white dark:text-[var(--accent-gold-text)]'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => startQuiz(activeScope)}
            className="btn-primary inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-lg px-6 text-sm font-semibold cursor-pointer"
          >
            <Play className="h-4 w-4 fill-current" />
            Begin Assessment
          </button>
        </div>
      </div>
    );
  }

  // ── ACTIVE PHASE ───────────────────────────────────────────────────────────
  if (phase === 'active' && currentQuestion) {
    const progressPct = ((currentIndex + (hasAnswered ? 1 : 0)) / questions.length) * 100;
    const isUrgent = timerOption > 0 && timeLeft <= 10 && !hasAnswered;
    const chapter = CHAPTER_MAP[currentQuestion.chapterId];

    return (
      <div className="animate-view space-y-5">
        {/* Top bar */}
        <div className="surface-card rounded-xl p-4 space-y-3">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setPhase('setup')}
                className="inline-flex items-center gap-1 text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Exit
              </button>
              <span className="h-4 w-px bg-[var(--border-subtle)]" />
              <span className="text-xs sm:text-sm font-semibold text-[var(--text-primary)] tabular-nums">
                Question {currentIndex + 1} of {questions.length}
              </span>
            </div>

            {timerOption > 0 ? (
              <div
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1 text-xs sm:text-sm font-semibold tabular-nums transition-colors ${
                  isUrgent
                    ? 'border-[var(--accent-crimson)]/50 bg-[var(--accent-crimson-soft)] text-[var(--accent-crimson)]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] text-[var(--text-primary)]'
                }`}
                aria-live="polite"
              >
                <Clock className="h-3.5 w-3.5" />
                {formatDuration(timeLeft)}
              </div>
            ) : (
              <span className="text-xs text-[var(--text-muted)]">Untimed</span>
            )}
          </div>

          <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-surface-muted)]">
            <div
              className="h-full rounded-full bg-[var(--accent-gold)] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* Question Card */}
        <div className="surface-card rounded-2xl p-6 sm:p-8 space-y-6 border-t-[3px] border-t-[var(--accent-gold)]">
          <div className="space-y-3">
            {chapter && (
              <span className="inline-flex items-center gap-1.5 rounded-md bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--text-secondary)]">
                Section {chapter.numeral} · {chapter.englishTitle}
              </span>
            )}

            {currentQuestion.arabicCue && (
              <p
                className="font-arabic text-xl sm:text-2xl font-bold text-[var(--accent-gold-text)] text-right leading-[2]"
                dir="rtl"
                lang="ar"
              >
                {currentQuestion.arabicCue}
              </p>
            )}

            <h2 className="text-lg sm:text-xl font-semibold leading-snug text-[var(--text-primary)]">
              {currentQuestion.prompt}
            </h2>
          </div>

          {/* Options */}
          <div className="space-y-2.5" role="radiogroup" aria-label="Answer choices">
            {currentQuestion.options.map((opt, idx) => {
              const isSelected = selectedOption === idx;
              const isCorrect = idx === currentQuestion.correctIndex;

              let styleClass =
                'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent-gold)] hover:bg-[var(--bg-surface-muted)]';
              let badgeClass =
                'border-[var(--border-strong)] text-[var(--text-secondary)]';

              if (hasAnswered) {
                if (isCorrect) {
                  styleClass =
                    'border-[var(--accent-sage)] bg-[var(--accent-sage-soft)] text-[var(--text-primary)]';
                  badgeClass =
                    'border-[var(--accent-sage)] bg-[var(--accent-sage)] text-white';
                } else if (isSelected && !isCorrect) {
                  styleClass =
                    'border-[var(--accent-crimson)] bg-[var(--accent-crimson-soft)] text-[var(--text-primary)]';
                  badgeClass =
                    'border-[var(--accent-crimson)] bg-[var(--accent-crimson)] text-white';
                } else {
                  styleClass =
                    'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-muted)] opacity-65';
                }
              }

              return (
                <button
                  key={idx}
                  type="button"
                  disabled={hasAnswered}
                  onClick={() => submitAnswer(idx)}
                  className={`flex w-full items-start gap-3.5 rounded-xl border p-4 text-left text-sm sm:text-[15px] leading-relaxed transition-all ${styleClass} ${
                    hasAnswered ? 'cursor-default' : 'cursor-pointer'
                  }`}
                >
                  <span
                    className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border text-xs font-bold ${badgeClass}`}
                  >
                    {OPTION_LETTERS[idx]}
                  </span>
                  <span className="flex-1">{opt}</span>
                  {hasAnswered && isCorrect && (
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent-sage)]" />
                  )}
                  {hasAnswered && isSelected && !isCorrect && (
                    <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent-crimson)]" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Instant Feedback & Explanation */}
          {hasAnswered && (
            <div
              className={`rounded-xl border p-4 sm:p-5 space-y-2 ${
                selectedOption === currentQuestion.correctIndex
                  ? 'border-[var(--accent-sage)]/40 bg-[var(--accent-sage-soft)]'
                  : 'border-[var(--accent-crimson)]/35 bg-[var(--accent-crimson-soft)]'
              }`}
              role="status"
            >
              <div className="flex items-center gap-2 text-sm font-bold">
                {selectedOption === currentQuestion.correctIndex ? (
                  <>
                    <CheckCircle2 className="h-4.5 w-4.5 text-[var(--accent-sage)]" />
                    <span className="text-[var(--accent-sage)]">Correct · أحسنت</span>
                  </>
                ) : timedOut ? (
                  <>
                    <AlertCircle className="h-4.5 w-4.5 text-[var(--accent-crimson)]" />
                    <span className="text-[var(--accent-crimson)]">Time expired</span>
                  </>
                ) : (
                  <>
                    <XCircle className="h-4.5 w-4.5 text-[var(--accent-crimson)]" />
                    <span className="text-[var(--accent-crimson)]">Not quite</span>
                  </>
                )}
              </div>
              <p className="text-sm leading-relaxed text-[var(--text-primary)]">
                {currentQuestion.explanation}
              </p>
            </div>
          )}

          {/* Next button */}
          {hasAnswered && (
            <div className="flex justify-end pt-1">
              <button
                type="button"
                onClick={handleNext}
                className="btn-primary inline-flex h-10 items-center gap-1.5 rounded-lg px-5 text-sm font-semibold cursor-pointer"
              >
                {currentIndex + 1 < questions.length ? 'Next Question' : 'View Score Summary'}
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  // ── SUMMARY PHASE ──────────────────────────────────────────────────────────
  const score = records.filter((r) => r.isCorrect).length;
  const total = questions.length;
  const percentage = total > 0 ? Math.round((score / total) * 100) : 0;
  const tier = getScoreTier(percentage);
  const scopeLabel =
    activeScope === 'all'
      ? 'Comprehensive Assessment'
      : CHAPTER_MAP[activeScope]?.englishTitle ?? 'Chapter Quiz';

  return (
    <div className="animate-view space-y-6">
      {/* Score Card */}
      <div className="surface-card rounded-2xl border-t-[3px] border-t-[var(--accent-gold)] p-6 sm:p-10 text-center space-y-4">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-gold-text)]">
          Assessment Complete · {scopeLabel}
        </p>

        <div className="mx-auto flex h-28 w-28 flex-col items-center justify-center rounded-full border-2 border-[var(--accent-gold)] bg-[var(--accent-gold-soft)]">
          <span className="text-3xl font-bold tabular-nums text-[var(--text-primary)]">
            {percentage}%
          </span>
          <span className="text-xs font-medium tabular-nums text-[var(--text-secondary)]">
            {score} / {total}
          </span>
        </div>

        <div className="space-y-1">
          <p className="font-arabic text-2xl font-bold text-[var(--accent-gold-text)]" lang="ar">
            {tier.arabic}
          </p>
          <h2 className="text-xl font-bold text-[var(--text-primary)]">{tier.label}</h2>
          <p className="mx-auto max-w-md text-sm text-[var(--text-secondary)]">{tier.note}</p>
        </div>

        <div className="flex items-center justify-center gap-6 pt-2 text-xs text-[var(--text-muted)] tabular-nums">
          <span>Correct: <strong className="text-[var(--accent-sage)]">{score}</strong></span>
          <span>Missed: <strong className="text-[var(--accent-crimson)]">{total - score}</strong></span>
          <span>Duration: <strong className="text-[var(--text-primary)]">{formatDuration(elapsedSec)}</strong></span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2.5 pt-3">
          <button
            type="button"
            onClick={() => startQuiz(activeScope)}
            className="btn-primary inline-flex h-10 items-center gap-1.5 rounded-lg px-5 text-sm font-semibold cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" />
            Retake Quiz
          </button>
          <button
            type="button"
            onClick={() => setPhase('setup')}
            className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent-gold)] transition-colors cursor-pointer"
          >
            Choose Another Chapter
          </button>
        </div>
      </div>

      {/* Answer Review */}
      <div className="space-y-3">
        <h3 className="text-base font-bold text-[var(--text-primary)]">Question Review</h3>
        {questions.map((q, idx) => {
          const rec = records[idx];
          const correct = rec?.isCorrect ?? false;
          return (
            <div key={q.id} className="surface-card rounded-xl p-5 space-y-2.5">
              <div className="flex items-start justify-between gap-3">
                <p className="text-sm font-semibold text-[var(--text-primary)]">
                  <span className="mr-1.5 text-[var(--text-muted)] tabular-nums">{idx + 1}.</span>
                  {q.prompt}
                </p>
                {correct ? (
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-[var(--accent-sage)]" />
                ) : (
                  <XCircle className="h-5 w-5 shrink-0 text-[var(--accent-crimson)]" />
                )}
              </div>

              <div className="text-xs sm:text-[13px] space-y-1">
                {!correct && (
                  <p className="text-[var(--accent-crimson)]">
                    Your answer:{' '}
                    <span className="font-medium">
                      {rec?.timedOut || rec?.selectedIndex === null || rec?.selectedIndex === undefined
                        ? 'Timed out (no selection)'
                        : q.options[rec.selectedIndex]}
                    </span>
                  </p>
                )}
                <p className="text-[var(--accent-sage)]">
                  Correct answer:{' '}
                  <span className="font-semibold">{q.options[q.correctIndex]}</span>
                </p>
              </div>

              <p className="text-xs sm:text-[13px] leading-relaxed text-[var(--text-secondary)]">
                {q.explanation}
              </p>

              <button
                type="button"
                onClick={() => onOpenInReader(q.relatedQaId)}
                className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent-gold-text)] hover:underline cursor-pointer"
              >
                <BookOpen className="h-3.5 w-3.5" />
                Review related Q&amp;A in Reader
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

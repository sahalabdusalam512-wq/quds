import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  BarChart3,
  BookMarked,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  Compass,
  Feather,
  GraduationCap,
  Layers,
  Menu,
  Moon,
  Palette,
  Scale,
  ScrollText,
  Sparkles,
  Sun,
  X,
} from 'lucide-react';
import {
  AppView,
  Chapter,
  ChapterFilter,
  ColorThemeId,
  QAItem,
  QuizAttempt,
} from '../types';
import { AUTHOR_INFO, CHAPTER_MAP } from '../data/curriculum';
import { QUIZ_QUESTIONS } from '../data/quizzes';
import { COLOR_THEMES } from '../data/themes';
import { stripTashkeel, toArabicIndic } from '../utils/arabic';
import { HairlineDivider, JewelEmblem } from './Ornament';
import { ThemePicker } from './ThemePicker';

interface HomePageProps {
  chapters: Chapter[];
  qaItems: QAItem[];
  masteredIds: string[];
  bookmarkedIds: string[];
  quizAttempts: QuizAttempt[];
  isDark: boolean;
  onToggleTheme: () => void;
  colorTheme: ColorThemeId;
  onSelectColorTheme: (theme: ColorThemeId) => void;
  onNavigate: (view: AppView) => void;
  onOpenChapter: (chapterId: ChapterFilter, view?: AppView) => void;
  onOpenQa: (qaId: string) => void;
}

const FEATURED_QA_IDS = ['q1', 'q4', 'q10'];

export const HomePage: React.FC<HomePageProps> = ({
  chapters,
  qaItems,
  masteredIds,
  bookmarkedIds,
  quizAttempts,
  isDark,
  onToggleTheme,
  colorTheme,
  onSelectColorTheme,
  onNavigate,
  onOpenChapter,
  onOpenQa,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [heroAnswerOpen, setHeroAnswerOpen] = useState(false);
  const [previewQaId, setPreviewQaId] = useState<string>('q4');
  const [previewTashkeel, setPreviewTashkeel] = useState(true);
  const [previewTranslation, setPreviewTranslation] = useState(true);
  const [previewCommentary, setPreviewCommentary] = useState(false);

  const totalCount = qaItems.length;
  const masteredCount = masteredIds.length;
  const completionPct = totalCount > 0 ? Math.round((masteredCount / totalCount) * 100) : 0;
  const hasProgress = masteredCount > 0 || bookmarkedIds.length > 0 || quizAttempts.length > 0;

  const heroQa = qaItems[0];
  const featuredItems = useMemo(
    () => FEATURED_QA_IDS.map((id) => qaItems.find((q) => q.id === id)).filter(Boolean) as QAItem[],
    [qaItems]
  );
  const activePreviewQa = featuredItems.find((q) => q.id === previewQaId) ?? featuredItems[0] ?? heroQa;

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleGo = (view: AppView) => {
    setMobileMenuOpen(false);
    onNavigate(view);
  };

  const platformFeatures = [
    {
      num: '01',
      title: 'Interactive Study Reader',
      arabic: 'قارئ المتن',
      description:
        'Read each Question (سؤال) and Answer (جواب) in clean expandable cards with toggles for Arabic, full Tashkeel diacritics, English translation, commentary, and adjustable Arabic font sizing.',
      icon: BookOpen,
      view: 'reader' as AppView,
      cta: 'Open Reader',
    },
    {
      num: '02',
      title: 'Memorization Flashcards',
      arabic: 'بطاقات الحفظ',
      description:
        'Reinforce definitions and proofs using 3D flip-cards with chapter filtering, shuffle mode, optional English on front, self-rating, and full keyboard navigation.',
      icon: Layers,
      view: 'flashcards' as AppView,
      cta: 'Practice Cards',
    },
    {
      num: '03',
      title: 'Self-Assessment Quizzes',
      arabic: 'الاختبار الذاتي',
      description:
        'Test your comprehension with chapter-wise or comprehensive multiple-choice exams featuring configurable countdown timers, instant feedback, and detailed explanations.',
      icon: ClipboardCheck,
      view: 'quiz' as AppView,
      cta: 'Start a Quiz',
    },
    {
      num: '04',
      title: 'Progress Dashboard',
      arabic: 'متابعة التقدم',
      description:
        'Track overall completion, per-chapter mastery, bookmarked questions, and quiz history—saved privately in your browser with no account required.',
      icon: BarChart3,
      view: 'progress' as AppView,
      cta: 'View Progress',
    },
  ];

  const methodologyPillars = [
    {
      icon: ScrollText,
      title: 'Classical Q&A Pedagogy',
      description:
        'Structured as concise questions and answers (suʾal wa jawab) so students can memorize core theological formulas accurately and effortlessly.',
    },
    {
      icon: Compass,
      title: 'Hadith of Jibril Framework',
      description:
        'Organized directly around the six foundational articles of Iman—belief in Allah, His angels, books, messengers, the Last Day, and divine decree.',
    },
    {
      icon: Scale,
      title: 'Reason & Revelation in Harmony',
      description:
        'Pairs authoritative Qurʾanic and Prophetic proofs (dalil naqli) with lucid rational arguments (dalil ʿaqli), free of needless sectarian polemics.',
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)] animate-view">
      {/* ── Official Top Utility Strip ────────────────────────────────────── */}
      <div className="bg-[var(--brand-deep)] text-white/75 border-b border-white/10 text-[11.5px]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4">
          <p className="truncate flex items-center gap-2">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--accent-gold-bright)]" aria-hidden="true" />
            <span>Official Digital Study Edition</span>
            <span className="hidden sm:inline text-white/35">·</span>
            <span className="hidden sm:inline text-white/60">
              Classical Sunni Theology (ʿAqidah) Curriculum
            </span>
          </p>
          <p className="font-arabic text-[13px] text-[var(--accent-gold-bright)] shrink-0" lang="ar">
            النسخة الدراسية الرقمية
          </p>
        </div>
      </div>

      {/* ── Sticky Official Navigation Bar ────────────────────────────────── */}
      <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--bg-topbar)] backdrop-blur-md transition-colors duration-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 sm:h-[70px] flex items-center justify-between gap-4">
          {/* Brand */}
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-3 text-left group cursor-pointer shrink-0"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--accent-gold)]/45 bg-[var(--brand-primary)] text-[var(--accent-gold-bright)] transition-colors group-hover:border-[var(--accent-gold)]">
              <JewelEmblem className="h-6 w-6" />
            </span>
            <span className="min-w-0">
              <span className="block text-[14.5px] font-bold tracking-tight text-[var(--text-primary)] leading-tight">
                Al-Jawahir al-Kalamiyya
              </span>
              <span className="block font-arabic text-[13px] text-[var(--accent-gold-text)] leading-tight" lang="ar">
                الجواهر الكلامية · طاهر الجزائري
              </span>
            </span>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Primary website navigation">
            <button
              type="button"
              onClick={() => scrollToSection('curriculum')}
              className="rounded-lg px-3 py-2 text-[13.5px] font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-surface-muted)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
            >
              Curriculum
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('preview')}
              className="rounded-lg px-3 py-2 text-[13.5px] font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-surface-muted)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
            >
              Preview
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('about')}
              className="rounded-lg px-3 py-2 text-[13.5px] font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-surface-muted)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
            >
              About
            </button>
            <span className="mx-1.5 h-4 w-px bg-[var(--border-subtle)]" aria-hidden="true" />
            <button
              type="button"
              onClick={() => handleGo('reader')}
              className="rounded-lg px-3 py-2 text-[13.5px] font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-surface-muted)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
            >
              Reader
            </button>
            <button
              type="button"
              onClick={() => handleGo('flashcards')}
              className="rounded-lg px-3 py-2 text-[13.5px] font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-surface-muted)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
            >
              Flashcards
            </button>
            <button
              type="button"
              onClick={() => handleGo('quiz')}
              className="rounded-lg px-3 py-2 text-[13.5px] font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-surface-muted)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
            >
              Quizzes
            </button>
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-2 shrink-0">
            <ThemePicker
              colorTheme={colorTheme}
              onSelectColorTheme={onSelectColorTheme}
              isDark={isDark}
              onToggleTheme={onToggleTheme}
              showLabel
            />
            <button
              type="button"
              onClick={onToggleTheme}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold-text)] transition-colors cursor-pointer"
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              title={isDark ? 'Light mode' : 'Dark mode'}
            >
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <button
              type="button"
              onClick={() => handleGo('reader')}
              className="hidden sm:inline-flex btn-primary h-9 items-center gap-1.5 rounded-lg px-4 text-xs font-semibold cursor-pointer"
            >
              {hasProgress ? `Continue · ${completionPct}%` : 'Start Studying'}
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="lg:hidden inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] cursor-pointer"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-4 space-y-3 shadow-lg">
            <div className="grid grid-cols-2 gap-1.5">
              <button
                type="button"
                onClick={() => scrollToSection('curriculum')}
                className="rounded-lg border border-[var(--border-subtle)] px-3 py-2 text-left text-sm font-medium text-[var(--text-primary)] hover:bg-[var(--bg-surface-muted)] cursor-pointer"
              >
                Curriculum
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('preview')}
                className="rounded-lg border border-[var(--border-subtle)] px-3 py-2 text-left text-sm font-medium text-[var(--text-primary)] hover:bg-[var(--bg-surface-muted)] cursor-pointer"
              >
                Live Preview
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('features')}
                className="rounded-lg border border-[var(--border-subtle)] px-3 py-2 text-left text-sm font-medium text-[var(--text-primary)] hover:bg-[var(--bg-surface-muted)] cursor-pointer"
              >
                Study Tools
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('about')}
                className="rounded-lg border border-[var(--border-subtle)] px-3 py-2 text-left text-sm font-medium text-[var(--text-primary)] hover:bg-[var(--bg-surface-muted)] cursor-pointer"
              >
                About Author
              </button>
            </div>
            <div className="pt-2 border-t border-[var(--border-subtle)] grid grid-cols-2 gap-1.5">
              <button
                type="button"
                onClick={() => handleGo('reader')}
                className="inline-flex items-center gap-2 rounded-lg bg-[var(--bg-surface-muted)] px-3 py-2 text-sm font-medium text-[var(--text-primary)] cursor-pointer"
              >
                <BookOpen className="h-4 w-4 text-[var(--accent-gold-text)]" />
                Reader
              </button>
              <button
                type="button"
                onClick={() => handleGo('flashcards')}
                className="inline-flex items-center gap-2 rounded-lg bg-[var(--bg-surface-muted)] px-3 py-2 text-sm font-medium text-[var(--text-primary)] cursor-pointer"
              >
                <Layers className="h-4 w-4 text-[var(--accent-gold-text)]" />
                Flashcards
              </button>
              <button
                type="button"
                onClick={() => handleGo('quiz')}
                className="inline-flex items-center gap-2 rounded-lg bg-[var(--bg-surface-muted)] px-3 py-2 text-sm font-medium text-[var(--text-primary)] cursor-pointer"
              >
                <ClipboardCheck className="h-4 w-4 text-[var(--accent-gold-text)]" />
                Quizzes
              </button>
              <button
                type="button"
                onClick={() => handleGo('progress')}
                className="inline-flex items-center gap-2 rounded-lg bg-[var(--bg-surface-muted)] px-3 py-2 text-sm font-medium text-[var(--text-primary)] cursor-pointer"
              >
                <BarChart3 className="h-4 w-4 text-[var(--accent-gold-text)]" />
                Progress
              </button>
            </div>
            <button
              type="button"
              onClick={() => handleGo('reader')}
              className="btn-primary w-full inline-flex h-10 items-center justify-center gap-2 rounded-lg text-sm font-semibold cursor-pointer"
            >
              {hasProgress ? `Continue Studying (${completionPct}%)` : 'Enter Study Portal'}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </header>

      <main className="flex-1">
        {/* ── Official Hero Section ───────────────────────────────────────── */}
        <section className="hero-surface relative overflow-hidden border-b-2 border-[var(--accent-gold)]/50">
          <div className="hero-lattice pointer-events-none absolute inset-0" aria-hidden="true" />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left Editorial Column */}
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-2 rounded-full border border-[var(--accent-gold-bright)]/40 bg-white/[0.06] px-3.5 py-1 text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[var(--accent-gold-bright)]">
                  <JewelEmblem className="h-3.5 w-3.5" />
                  <span>Bilingual Academic Edition · ʿAqidah</span>
                </div>

                <div className="space-y-3">
                  <p
                    className="font-arabic inline-block text-3xl sm:text-4xl lg:text-[46px] font-bold leading-[1.55] text-[var(--accent-gold-bright)]"
                    dir="rtl"
                    lang="ar"
                  >
                    الجَوَاهِرُ الكَلَامِيَّةُ
                  </p>
                  <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-bold tracking-tight text-white leading-[1.1]">
                    {AUTHOR_INFO.titleEn}
                  </h1>
                  <p className="text-base sm:text-lg font-medium text-white/80">
                    {AUTHOR_INFO.subtitleEn}
                  </p>
                </div>

                <p className="text-[15px] sm:text-base leading-relaxed text-white/72 max-w-2xl">
                  An interactive, distraction-free study portal for the celebrated classical theology primer by{' '}
                  <span className="font-semibold text-white">{AUTHOR_INFO.authorEn}</span>{' '}
                  <span className="text-white/60">({AUTHOR_INFO.dates})</span>. Read the fully voweled Arabic text alongside clear English translation, scholarly commentary, flashcards, and timed chapter assessments.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => onNavigate('reader')}
                    className="inline-flex h-11 items-center gap-2 rounded-lg bg-[var(--accent-gold)] px-6 text-sm font-bold text-[var(--accent-on)] hover:bg-[var(--accent-gold-hover)] transition-colors cursor-pointer shadow-sm"
                  >
                    <BookOpen className="h-4 w-4" />
                    {hasProgress ? `Continue Studying (${completionPct}%)` : 'Begin Reading'}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollToSection('curriculum')}
                    className="inline-flex h-11 items-center gap-2 rounded-lg border border-white/25 bg-white/[0.06] px-5 text-sm font-semibold text-white hover:bg-white/[0.12] hover:border-white/40 transition-colors cursor-pointer"
                  >
                    Explore Curriculum
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('quiz')}
                    className="inline-flex h-11 items-center gap-1.5 rounded-lg px-3.5 text-sm font-medium text-white/80 hover:text-[var(--accent-gold-bright)] transition-colors cursor-pointer"
                  >
                    <ClipboardCheck className="h-4 w-4" />
                    Take Quiz
                  </button>
                </div>

                {/* Author Line */}
                <div className="pt-4 border-t border-white/12 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-white/65">
                  <span className="inline-flex items-center gap-1.5">
                    <Feather className="h-3.5 w-3.5 text-[var(--accent-gold-bright)]" />
                    Authored in Damascus
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <GraduationCap className="h-3.5 w-3.5 text-[var(--accent-gold-bright)]" />
                    Structured for Students &amp; Study Circles
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[var(--accent-gold-bright)]" />
                    Free &amp; Open-Access
                  </span>
                </div>
              </div>

              {/* Right Manuscript Folio Preview */}
              {heroQa && (
                <div className="lg:col-span-5">
                  <div className="relative rounded-2xl border border-[var(--accent-gold-bright)]/40 bg-[var(--bg-surface)] text-[var(--text-primary)] p-6 sm:p-7 shadow-2xl">
                    {/* Inner manuscript hairline frame */}
                    <div
                      className="pointer-events-none absolute inset-2.5 rounded-xl border border-[var(--accent-gold)]/25"
                      aria-hidden="true"
                    />

                    <div className="relative z-10 space-y-4">
                      <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--accent-gold-text)]">
                        <span>Folio I · Opening</span>
                        <span className="font-arabic text-sm normal-case tracking-normal" lang="ar">
                          المُقَدِّمَةُ
                        </span>
                      </div>

                      <p
                        className="font-arabic text-center text-lg sm:text-xl text-[var(--text-muted)]"
                        lang="ar"
                      >
                        بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
                      </p>

                      <HairlineDivider />

                      <div className="space-y-2.5">
                        <div className="flex items-start justify-end gap-2.5" dir="rtl" lang="ar">
                          <span className="mt-1.5 inline-flex shrink-0 items-center justify-center rounded border border-[var(--accent-gold)]/40 bg-[var(--accent-gold-soft)] px-1.5 py-0.5 font-arabic text-xs font-bold text-[var(--accent-gold-text)]">
                            س {toArabicIndic(heroQa.number)}
                          </span>
                          <p className="arabic-prose text-[22px] sm:text-[24px] font-bold text-[var(--text-primary)]">
                            {heroQa.questionAr}
                          </p>
                        </div>
                        <p className="text-sm font-semibold text-[var(--text-primary)]">
                          <span className="text-[var(--accent-gold-text)] mr-1">Q1.</span>
                          {heroQa.questionEn}
                        </p>
                      </div>

                      <div className={`accordion-content ${heroAnswerOpen ? 'is-open' : ''}`}>
                        <div className="accordion-inner">
                          <div className="pt-3 border-t border-[var(--border-subtle)] space-y-2.5">
                            <p
                              className="arabic-prose text-[19px] text-[var(--text-primary)]"
                              dir="rtl"
                              lang="ar"
                            >
                              {heroQa.answerAr}
                            </p>
                            <p className="text-[13px] leading-relaxed text-[var(--text-secondary)]">
                              <span className="font-semibold text-[var(--text-primary)] mr-1">A.</span>
                              {heroQa.answerEn}
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="pt-2 flex items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => setHeroAnswerOpen((v) => !v)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--accent-gold)]/40 bg-[var(--accent-gold-soft)] px-3 py-1.5 text-xs font-semibold text-[var(--accent-gold-text)] hover:border-[var(--accent-gold)] transition-colors cursor-pointer"
                        >
                          <span>{heroAnswerOpen ? 'Hide Answer' : 'Reveal Answer'}</span>
                          <ChevronDown
                            className={`h-3.5 w-3.5 transition-transform ${heroAnswerOpen ? 'rotate-180' : ''}`}
                          />
                        </button>
                        <button
                          type="button"
                          onClick={() => onOpenQa(heroQa.id)}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--accent-gold-text)] transition-colors cursor-pointer"
                        >
                          Open in Reader
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* ── Official Edition Metrics Strip ──────────────────────────────── */}
        <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-5 lg:gap-y-0">
              {[
                { value: String(chapters.length), label: 'Classical Sections', sub: 'الأبواب الرئيسية' },
                { value: String(qaItems.length), label: 'Bilingual Q&A Entries', sub: 'سؤال وجواب مُشكَّل' },
                { value: String(QUIZ_QUESTIONS.length), label: 'Assessment Questions', sub: 'أسئلة تقويمية' },
                { value: String(COLOR_THEMES.length), label: 'Scholarly Color Themes', sub: 'مع الوضع الليلي' },
              ].map((stat, idx) => (
                <div
                  key={stat.label}
                  className={`flex items-center justify-center text-center px-3 sm:px-6 py-1 ${
                    idx % 2 === 1 ? 'border-l border-[var(--border-subtle)]' : ''
                  } ${idx === 2 ? 'lg:border-l lg:border-[var(--border-subtle)]' : ''}`}
                >
                  <div className="lg:text-center">
                    <p className="text-2xl sm:text-3xl font-bold tabular-nums text-[var(--text-primary)]">
                      {stat.value}
                    </p>
                    <p className="text-xs font-semibold text-[var(--text-secondary)] mt-0.5">
                      {stat.label}
                    </p>
                    <p className="font-arabic text-xs text-[var(--text-muted)]" lang="ar">
                      {stat.sub}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Structured Curriculum Section ───────────────────────────────── */}
        <section id="curriculum" className="scroll-mt-20 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="space-y-2 max-w-2xl">
              <p className="text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[var(--accent-gold-text)]">
                Structured Syllabus · المنهج الدراسي
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
                Four Traditional Divisions of ʿAqidah
              </h2>
              <p className="text-sm sm:text-[15px] text-[var(--text-secondary)] leading-relaxed">
                Progress systematically from foundational definitions of faith to Divine Attributes, Prophethood, and the revealed realities of the unseen.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenChapter('all', 'reader')}
              className="inline-flex items-center gap-1.5 self-start md:self-auto text-sm font-semibold text-[var(--accent-gold-text)] hover:underline cursor-pointer"
            >
              Browse Complete Text
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {chapters.map((chapter) => {
              const items = qaItems.filter((q) => q.chapterId === chapter.id);
              const done = items.filter((q) => masteredIds.includes(q.id)).length;
              const pct = items.length > 0 ? Math.round((done / items.length) * 100) : 0;

              return (
                <article
                  key={chapter.id}
                  className="surface-card surface-card-hover group relative flex flex-col rounded-2xl p-6 sm:p-7 border-t-[3px] border-t-[var(--accent-gold)]"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3.5">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--accent-gold)]/45 bg-[var(--accent-gold-soft)] text-sm font-bold text-[var(--accent-gold-text)]">
                        {chapter.numeral}
                      </span>
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                          {chapter.transliteration}
                        </p>
                        <h3 className="text-xl font-bold text-[var(--text-primary)] mt-0.5">
                          {chapter.englishTitle}
                        </h3>
                        <p className="text-xs font-medium text-[var(--accent-gold-text)] mt-0.5">
                          {chapter.subtitle}
                        </p>
                      </div>
                    </div>
                    <span
                      className="font-arabic text-2xl sm:text-[26px] font-bold text-[var(--text-primary)]/85 shrink-0"
                      lang="ar"
                    >
                      {chapter.arabicTitle}
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {chapter.description}
                  </p>

                  {/* Topic chips */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {items.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => onOpenQa(item.id)}
                        className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-2 py-0.5 text-[11.5px] font-medium text-[var(--text-secondary)] hover:border-[var(--accent-gold)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
                      >
                        Q{item.number}: {item.topic}
                      </button>
                    ))}
                  </div>

                  {/* Progress & Actions */}
                  <div className="mt-auto pt-5">
                    <div className="mb-3 flex items-center gap-3">
                      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[var(--bg-surface-muted)]">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${
                            pct === 100 ? 'bg-[var(--accent-sage)]' : 'bg-[var(--accent-gold)]'
                          }`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <span className="text-[11.5px] font-semibold tabular-nums text-[var(--text-muted)]">
                        {done}/{items.length} mastered
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-3 border-t border-[var(--border-subtle)]">
                      <button
                        type="button"
                        onClick={() => onOpenChapter(chapter.id, 'reader')}
                        className="btn-primary inline-flex h-9 items-center gap-1.5 rounded-lg px-3.5 text-xs font-semibold cursor-pointer"
                      >
                        <BookOpen className="h-3.5 w-3.5" />
                        Read Section
                      </button>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => onOpenChapter(chapter.id, 'flashcards')}
                          className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-3 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent-gold)] transition-colors cursor-pointer"
                        >
                          <Layers className="h-3.5 w-3.5 text-[var(--accent-gold-text)]" />
                          Cards
                        </button>
                        <button
                          type="button"
                          onClick={() => onOpenChapter(chapter.id, 'quiz')}
                          className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-3 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent-gold)] transition-colors cursor-pointer"
                        >
                          <ClipboardCheck className="h-3.5 w-3.5 text-[var(--accent-gold-text)]" />
                          Quiz
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* ── Interactive Preview & Color Theme Showcase ───────────────────── */}
        <section
          id="preview"
          className="scroll-mt-20 border-y border-[var(--border-subtle)] bg-[var(--bg-surface-muted)]"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              {/* Left: Live Interactive Reader Preview */}
              <div className="lg:col-span-7 space-y-4">
                <div className="space-y-1.5">
                  <p className="text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[var(--accent-gold-text)]">
                    Inside the Edition · نموذج من المتن
                  </p>
                  <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
                    Experience the Bilingual Reader
                  </h2>
                </div>

                {/* Sample selector + quick toggles */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {featuredItems.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setPreviewQaId(item.id)}
                        className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                          activePreviewQa?.id === item.id
                            ? 'btn-primary'
                            : 'border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                        }`}
                      >
                        Q{item.number} · {item.topic}
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setPreviewTashkeel((v) => !v)}
                      className={`rounded-md border px-2.5 py-1 text-[11.5px] font-medium transition-colors cursor-pointer ${
                        previewTashkeel
                          ? 'border-[var(--accent-gold)]/50 bg-[var(--accent-gold-soft)] text-[var(--accent-gold-text)]'
                          : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-muted)]'
                      }`}
                    >
                      Tashkeel
                    </button>
                    <button
                      type="button"
                      onClick={() => setPreviewTranslation((v) => !v)}
                      className={`rounded-md border px-2.5 py-1 text-[11.5px] font-medium transition-colors cursor-pointer ${
                        previewTranslation
                          ? 'border-[var(--accent-gold)]/50 bg-[var(--accent-gold-soft)] text-[var(--accent-gold-text)]'
                          : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-muted)]'
                      }`}
                    >
                      English
                    </button>
                    <button
                      type="button"
                      onClick={() => setPreviewCommentary((v) => !v)}
                      className={`rounded-md border px-2.5 py-1 text-[11.5px] font-medium transition-colors cursor-pointer ${
                        previewCommentary
                          ? 'border-[var(--accent-gold)]/50 bg-[var(--accent-gold-soft)] text-[var(--accent-gold-text)]'
                          : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-muted)]'
                      }`}
                    >
                      Notes
                    </button>
                  </div>
                </div>

                {activePreviewQa && (
                  <div className="surface-card rounded-2xl p-6 sm:p-7 space-y-4 border-l-[3px] border-l-[var(--accent-gold)]">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="inline-flex items-center gap-1.5 rounded-md border border-[var(--accent-gold)]/35 bg-[var(--accent-gold-soft)] px-2.5 py-0.5 font-semibold text-[var(--accent-gold-text)]">
                        Q{activePreviewQa.number} · {CHAPTER_MAP[activePreviewQa.chapterId]?.englishTitle}
                      </span>
                      <button
                        type="button"
                        onClick={() => onOpenQa(activePreviewQa.id)}
                        className="inline-flex items-center gap-1 font-medium text-[var(--text-muted)] hover:text-[var(--accent-gold-text)] cursor-pointer"
                      >
                        Full view
                        <ArrowRight className="h-3 w-3" />
                      </button>
                    </div>

                    <div className="space-y-2">
                      <p className="arabic-prose text-[23px] font-bold text-[var(--text-primary)]" dir="rtl" lang="ar">
                        {previewTashkeel
                          ? activePreviewQa.questionAr
                          : stripTashkeel(activePreviewQa.questionAr)}
                      </p>
                      {previewTranslation && (
                        <p className="text-[15px] font-semibold text-[var(--text-primary)]">
                          <span className="text-[var(--accent-gold-text)] mr-1">Q.</span>
                          {activePreviewQa.questionEn}
                        </p>
                      )}
                    </div>

                    <HairlineDivider />

                    <div className="space-y-2.5">
                      <p className="arabic-prose text-[21px] text-[var(--text-primary)]" dir="rtl" lang="ar">
                        {previewTashkeel
                          ? activePreviewQa.answerAr
                          : stripTashkeel(activePreviewQa.answerAr)}
                      </p>
                      {previewTranslation && (
                        <p className="text-[14.5px] leading-[1.75] text-[var(--text-secondary)]">
                          <span className="font-semibold text-[var(--text-primary)] mr-1">A.</span>
                          {activePreviewQa.answerEn}
                        </p>
                      )}
                    </div>

                    {previewCommentary && (
                      <div className="rounded-lg border border-[var(--border-subtle)] border-l-[3px] border-l-[var(--accent-gold)] bg-[var(--bg-surface-muted)] p-4">
                        <p className="mb-1 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-gold-text)]">
                          <BookMarked className="h-3.5 w-3.5" />
                          Commentary
                        </p>
                        <p className="text-[13.5px] leading-relaxed text-[var(--text-secondary)]">
                          {activePreviewQa.commentary}
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Right: Live Color Theme Studio */}
              <div className="lg:col-span-5">
                <div className="surface-card rounded-2xl p-6 sm:p-7 space-y-5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1">
                      <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.15em] text-[var(--accent-gold-text)]">
                        <Palette className="h-3.5 w-3.5" />
                        Personalize Your Edition
                      </p>
                      <h3 className="text-xl font-bold text-[var(--text-primary)]">
                        Scholarly Color Themes
                      </h3>
                      <p className="text-xs sm:text-[13px] text-[var(--text-secondary)] leading-relaxed">
                        Choose a classical manuscript-inspired palette and reading mode. Your preference applies across the entire portal and saves automatically.
                      </p>
                    </div>
                  </div>

                  {/* Light / Dark Mode Switch */}
                  <div className="grid grid-cols-2 gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] p-1">
                    <button
                      type="button"
                      onClick={() => {
                        if (isDark) onToggleTheme();
                      }}
                      className={`inline-flex items-center justify-center gap-2 rounded-lg py-2 text-xs font-semibold transition-colors cursor-pointer ${
                        !isDark
                          ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-xs'
                          : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      <Sun className="h-3.5 w-3.5 text-[var(--accent-gold-text)]" />
                      Light Parchment
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (!isDark) onToggleTheme();
                      }}
                      className={`inline-flex items-center justify-center gap-2 rounded-lg py-2 text-xs font-semibold transition-colors cursor-pointer ${
                        isDark
                          ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-xs'
                          : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      <Moon className="h-3.5 w-3.5 text-[var(--accent-gold-text)]" />
                      Night Study
                    </button>
                  </div>

                  {/* 5 Theme Cards */}
                  <div className="space-y-2" role="radiogroup" aria-label="Select website color theme">
                    {COLOR_THEMES.map((theme) => {
                      const active = theme.id === colorTheme;
                      return (
                        <button
                          key={theme.id}
                          type="button"
                          role="radio"
                          aria-checked={active}
                          onClick={() => onSelectColorTheme(theme.id)}
                          className={`flex w-full items-center justify-between gap-3 rounded-xl border p-3 text-left transition-all cursor-pointer ${
                            active
                              ? 'border-[var(--accent-gold)] bg-[var(--accent-gold-soft)] ring-1 ring-[var(--accent-gold)]/40'
                              : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)]'
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <span className="flex items-center -space-x-2 shrink-0" aria-hidden="true">
                              {theme.swatches.map((hex, i) => (
                                <span
                                  key={i}
                                  className="h-6 w-6 rounded-full border-2 border-white dark:border-black/40 shadow-xs"
                                  style={{ backgroundColor: hex }}
                                />
                              ))}
                            </span>
                            <div className="min-w-0">
                              <p className="text-sm font-semibold text-[var(--text-primary)] flex items-center gap-2">
                                <span className="truncate">{theme.name}</span>
                                <span className="font-arabic text-[13px] font-normal text-[var(--text-muted)]" lang="ar">
                                  {theme.arabicName}
                                </span>
                              </p>
                              <p className="text-[11.5px] text-[var(--text-muted)] truncate">
                                {theme.description}
                              </p>
                            </div>
                          </div>
                          <span
                            className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                              active
                                ? 'border-[var(--accent-gold)] bg-[var(--accent-gold)] text-[var(--accent-on)]'
                                : 'border-[var(--border-strong)]'
                            }`}
                          >
                            {active && <Check className="h-3 w-3 stroke-[3]" />}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Study Platform Features ─────────────────────────────────────── */}
        <section id="features" className="scroll-mt-20 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="text-center max-w-2xl mx-auto space-y-2 mb-12">
            <p className="text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[var(--accent-gold-text)]">
              Integrated Study Portal · أدوات الدراسة
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
              Everything Needed for Mastery
            </h2>
            <p className="text-sm sm:text-[15px] text-[var(--text-secondary)]">
              Move seamlessly between careful reading, active recall, timed testing, and personal progress tracking.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {platformFeatures.map(({ num, title, arabic, description, icon: Icon, view, cta }) => (
              <div
                key={num}
                className="surface-card surface-card-hover flex flex-col rounded-2xl p-6"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--accent-gold-soft)] border border-[var(--accent-gold)]/30 text-[var(--accent-gold-text)]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="text-xs font-bold tabular-nums tracking-widest text-[var(--text-muted)]">
                    {num}
                  </span>
                </div>
                <p className="font-arabic text-sm text-[var(--accent-gold-text)]" lang="ar">
                  {arabic}
                </p>
                <h3 className="text-base font-bold text-[var(--text-primary)] mt-0.5">
                  {title}
                </h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-[var(--text-secondary)]">
                  {description}
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate(view)}
                  className="mt-auto pt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-gold-text)] hover:underline cursor-pointer"
                >
                  {cta}
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* ── About the Author & Treatise ─────────────────────────────────── */}
        <section
          id="about"
          className="scroll-mt-20 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              {/* Author Medallion & Fact Sheet */}
              <div className="lg:col-span-4">
                <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] p-6 space-y-5">
                  <div className="flex flex-col items-center text-center space-y-3 pb-5 border-b border-[var(--border-subtle)]">
                    <div className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-[var(--accent-gold)] bg-[var(--brand-primary)] text-[var(--accent-gold-bright)] shadow-sm">
                      <JewelEmblem className="h-10 w-10" />
                    </div>
                    <div>
                      <p className="font-arabic text-xl font-bold text-[var(--text-primary)]" lang="ar">
                        الشيخ طاهر الجزائري
                      </p>
                      <h3 className="text-base font-bold text-[var(--text-primary)] mt-0.5">
                        {AUTHOR_INFO.authorEn}
                      </h3>
                      <p className="text-xs text-[var(--accent-gold-text)] font-medium mt-0.5">
                        {AUTHOR_INFO.dates}
                      </p>
                    </div>
                  </div>

                  <dl className="space-y-3 text-xs">
                    <div className="flex justify-between gap-3">
                      <dt className="font-semibold text-[var(--text-muted)] uppercase tracking-wider">Origin</dt>
                      <dd className="text-right font-medium text-[var(--text-primary)]">Damascus, Syria</dd>
                    </div>
                    <div className="flex justify-between gap-3">
                      <dt className="font-semibold text-[var(--text-muted)] uppercase tracking-wider">Full Name</dt>
                      <dd className="text-right font-medium text-[var(--text-primary)]">Tahir ibn Salih al-Jazaʾiri</dd>
                    </div>
                    <div className="flex justify-between gap-3">
                      <dt className="font-semibold text-[var(--text-muted)] uppercase tracking-wider">Disciplines</dt>
                      <dd className="text-right font-medium text-[var(--text-primary)]">ʿAqidah, Hadith, Education</dd>
                    </div>
                    <div className="flex justify-between gap-3">
                      <dt className="font-semibold text-[var(--text-muted)] uppercase tracking-wider">Legacy</dt>
                      <dd className="text-right font-medium text-[var(--text-primary)]">Al-Zahiriyya Library</dd>
                    </div>
                    <div className="flex justify-between gap-3">
                      <dt className="font-semibold text-[var(--text-muted)] uppercase tracking-wider">Format</dt>
                      <dd className="text-right font-medium text-[var(--text-primary)]">Q&amp;A Primer (Matn)</dd>
                    </div>
                  </dl>
                </div>
              </div>

              {/* Narrative & Methodology */}
              <div className="lg:col-span-8 space-y-6">
                <div className="space-y-2">
                  <p className="text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[var(--accent-gold-text)]">
                    About the Author &amp; Work · عن المؤلف والكتاب
                  </p>
                  <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
                    A Timeless Primer in Islamic Theology
                  </h2>
                </div>

                <p className="text-[15px] leading-[1.8] text-[var(--text-secondary)]">
                  {AUTHOR_INFO.bio}
                </p>
                <p className="text-[15px] leading-[1.8] text-[var(--text-secondary)]">
                  Widely taught across traditional seminaries and modern classrooms alike, the treatise bridges classical <em>ʿilm al-kalam</em> terminology with accessible, student-friendly prose. This digital edition presents a curated selection of foundational questions from each of the four traditional divisions, fully vocalized in Arabic and paired with concise English explanations.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                  {methodologyPillars.map(({ icon: Icon, title, description }) => (
                    <div
                      key={title}
                      className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] p-4 space-y-2"
                    >
                      <Icon className="h-5 w-5 text-[var(--accent-gold-text)]" />
                      <h4 className="text-sm font-bold text-[var(--text-primary)]">{title}</h4>
                      <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                        {description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Closing Call-to-Action Band ─────────────────────────────────── */}
        <section className="hero-surface relative overflow-hidden border-t border-[var(--accent-gold)]/40">
          <div className="hero-lattice pointer-events-none absolute inset-0" aria-hidden="true" />
          <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-14 sm:py-16 text-center space-y-5">
            <Sparkles className="mx-auto h-6 w-6 text-[var(--accent-gold-bright)]" />
            <p className="font-arabic text-2xl sm:text-3xl text-[var(--accent-gold-bright)]" lang="ar">
              وَقُل رَّبِّ زِدْنِي عِلْمًا
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Begin Your Study of <em>Al-Jawahir al-Kalamiyya</em>
            </h2>
            <p className="mx-auto max-w-xl text-sm sm:text-base text-white/75">
              Start with the Introduction, save key definitions for review, and measure your mastery chapter by chapter.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onOpenChapter(hasProgress ? 'all' : 'introduction', 'reader')}
                className="inline-flex h-11 items-center gap-2 rounded-lg bg-[var(--accent-gold)] px-6 text-sm font-bold text-[var(--accent-on)] hover:bg-[var(--accent-gold-hover)] transition-colors cursor-pointer"
              >
                <BookOpen className="h-4 w-4" />
                {hasProgress ? 'Resume Reading' : 'Start with Introduction'}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('flashcards')}
                className="inline-flex h-11 items-center gap-2 rounded-lg border border-white/25 bg-white/[0.07] px-5 text-sm font-semibold text-white hover:bg-white/[0.13] transition-colors cursor-pointer"
              >
                <Layers className="h-4 w-4" />
                Open Flashcards
              </button>
              {hasProgress && (
                <button
                  type="button"
                  onClick={() => onNavigate('progress')}
                  className="inline-flex h-11 items-center gap-2 rounded-lg border border-white/20 px-4 text-sm font-medium text-white/85 hover:text-[var(--accent-gold-bright)] transition-colors cursor-pointer"
                >
                  <Award className="h-4 w-4" />
                  My Progress
                </button>
              )}
            </div>
          </div>
        </section>
      </main>

      {/* ── Official Multi-Column Footer ──────────────────────────────────── */}
      <footer className="bg-[var(--brand-deep)] text-white/75 border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10">
            {/* Brand Column */}
            <div className="lg:col-span-4 space-y-3">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--accent-gold-bright)]/40 bg-white/[0.06] text-[var(--accent-gold-bright)]">
                  <JewelEmblem className="h-6 w-6" />
                </span>
                <div>
                  <p className="font-arabic text-lg text-[var(--accent-gold-bright)] leading-tight" lang="ar">
                    الجواهر الكلامية
                  </p>
                  <p className="text-sm font-bold text-white leading-tight">
                    Al-Jawahir al-Kalamiyya
                  </p>
                </div>
              </div>
              <p className="text-xs leading-relaxed text-white/60 max-w-xs">
                An open-access digital study portal dedicated to making Shaykh Tahir al-Jazaʾiri’s classical Q&amp;A primer on Islamic theology clear, structured, and accessible to students worldwide.
              </p>
            </div>

            {/* Study Portal Links */}
            <div className="lg:col-span-2 space-y-3">
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[var(--accent-gold-bright)]">
                Study Portal
              </h3>
              <ul className="space-y-2 text-xs">
                {[
                  { label: 'Study Reader', view: 'reader' as AppView },
                  { label: 'Flashcards', view: 'flashcards' as AppView },
                  { label: 'Self-Assessment', view: 'quiz' as AppView },
                  { label: 'Progress Dashboard', view: 'progress' as AppView },
                ].map((link) => (
                  <li key={link.view}>
                    <button
                      type="button"
                      onClick={() => onNavigate(link.view)}
                      className="text-white/65 hover:text-white transition-colors cursor-pointer"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Chapters Links */}
            <div className="lg:col-span-3 space-y-3">
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[var(--accent-gold-bright)]">
                Chapters
              </h3>
              <ul className="space-y-2 text-xs">
                {chapters.map((ch) => (
                  <li key={ch.id}>
                    <button
                      type="button"
                      onClick={() => onOpenChapter(ch.id, 'reader')}
                      className="inline-flex items-center gap-2 text-white/65 hover:text-white transition-colors cursor-pointer"
                    >
                      <span className="text-[var(--accent-gold-bright)]/80 font-semibold w-4">
                        {ch.numeral}.
                      </span>
                      <span>{ch.englishTitle}</span>
                      <span className="font-arabic text-[12.5px] text-white/40" lang="ar">
                        {ch.arabicTitle}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Appearance & Edition */}
            <div className="lg:col-span-3 space-y-3">
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[var(--accent-gold-bright)]">
                Appearance
              </h3>
              <div className="flex flex-wrap items-center gap-2">
                {COLOR_THEMES.map((theme) => {
                  const active = theme.id === colorTheme;
                  return (
                    <button
                      key={theme.id}
                      type="button"
                      onClick={() => onSelectColorTheme(theme.id)}
                      title={theme.name}
                      aria-label={`Select ${theme.name} color theme`}
                      className={`h-7 w-7 rounded-full border-2 transition-transform cursor-pointer ${
                        active
                          ? 'border-[var(--accent-gold-bright)] scale-110'
                          : 'border-white/30 hover:scale-105'
                      }`}
                      style={{
                        background: `linear-gradient(135deg, ${theme.swatches[0]} 55%, ${theme.swatches[1]} 55%)`,
                      }}
                    />
                  );
                })}
              </div>
              <button
                type="button"
                onClick={onToggleTheme}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.05] px-3 py-1.5 text-xs font-medium text-white/80 hover:border-[var(--accent-gold-bright)] hover:text-white transition-colors cursor-pointer"
              >
                {isDark ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
                {isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              </button>
              <p className="text-[11px] text-white/45 leading-relaxed">
                Sample academic selection · Progress saved locally on your device.
              </p>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11.5px] text-white/50">
            <p>
              © {new Date().getFullYear()} Al-Jawahir al-Kalamiyya · Digital Study Portal
            </p>
            <p className="font-arabic text-sm text-[var(--accent-gold-bright)]/80" lang="ar">
              وَاللَّهُ وَلِيُّ التَّوْفِيقِ
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

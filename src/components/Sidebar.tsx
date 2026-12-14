import React from 'react';
import {
  Home,
  BookOpen,
  Layers,
  ClipboardCheck,
  BarChart3,
  Bookmark,
  Award,
  X,
  CheckCircle2,
} from 'lucide-react';
import { AppView, Chapter, ChapterFilter, QAItem, QuizAttempt } from '../types';
import { JewelEmblem } from './Ornament';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  activeView: AppView;
  onSelectView: (view: AppView) => void;
  selectedChapter: ChapterFilter;
  onSelectChapter: (chapter: ChapterFilter) => void;
  chapters: Chapter[];
  qaItems: QAItem[];
  masteredIds: string[];
  bookmarkedIds: string[];
  quizAttempts: QuizAttempt[];
  onOpenBookmarks: () => void;
}

const NAV_ITEMS: { id: AppView; label: string; arabic: string; icon: React.FC<{ className?: string }> }[] = [
  { id: 'home', label: 'Home Portal', arabic: 'الرئيسية', icon: Home },
  { id: 'reader', label: 'Study Reader', arabic: 'المتن', icon: BookOpen },
  { id: 'flashcards', label: 'Flashcards', arabic: 'الحفظ', icon: Layers },
  { id: 'quiz', label: 'Self-Assessment', arabic: 'الاختبار', icon: ClipboardCheck },
  { id: 'progress', label: 'Progress', arabic: 'المتابعة', icon: BarChart3 },
];

export const Sidebar: React.FC<SidebarProps> = ({
  isOpen,
  onClose,
  activeView,
  onSelectView,
  selectedChapter,
  onSelectChapter,
  chapters,
  qaItems,
  masteredIds,
  bookmarkedIds,
  quizAttempts,
  onOpenBookmarks,
}) => {
  const totalCount = qaItems.length;
  const masteredCount = masteredIds.length;
  const completionPct = totalCount > 0 ? Math.round((masteredCount / totalCount) * 100) : 0;

  const avgQuizPct =
    quizAttempts.length > 0
      ? Math.round(quizAttempts.reduce((sum, a) => sum + a.percentage, 0) / quizAttempts.length)
      : null;

  const getChapterStats = (chapterId: string) => {
    const items = qaItems.filter((q) => q.chapterId === chapterId);
    const done = items.filter((q) => masteredIds.includes(q.id)).length;
    return { total: items.length, done };
  };

  const handleNav = (view: AppView) => {
    onSelectView(view);
    onClose();
  };

  const handleChapter = (chapter: ChapterFilter) => {
    onSelectChapter(chapter);
    if (activeView === 'progress' || activeView === 'home') {
      onSelectView('reader');
    }
    onClose();
  };

  const sidebarContent = (
    <div className="flex h-full flex-col bg-[var(--bg-sidebar)] text-[var(--brand-on-muted)] select-none transition-colors duration-200">
      {/* Brand header */}
      <div className="flex items-start justify-between gap-3 px-5 pt-6 pb-5 border-b border-white/10">
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="flex items-start gap-3 text-left group cursor-pointer"
          title="Return to Home Portal"
        >
          <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--accent-gold)]/45 bg-[var(--bg-sidebar-hover)]/70 text-[var(--accent-gold-bright)] transition-colors group-hover:border-[var(--accent-gold-bright)]">
            <JewelEmblem className="h-6 w-6" />
          </div>
          <div className="min-w-0">
            <p className="font-arabic text-[19px] leading-tight text-[var(--accent-gold-bright)]" lang="ar">
              الجواهر الكلامية
            </p>
            <p className="mt-0.5 text-[13px] font-semibold tracking-tight text-white/95 truncate">
              Al-Jawahir al-Kalamiyya
            </p>
            <p className="text-[11px] text-white/55 truncate">
              Shaykh Tahir al-Jazaʾiri
            </p>
          </div>
        </button>
        <button
          type="button"
          onClick={onClose}
          className="lg:hidden rounded-md p-1.5 text-white/65 hover:bg-white/10 hover:text-white cursor-pointer"
          aria-label="Close navigation drawer"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Scrollable interior */}
      <div className="flex-1 overflow-y-auto px-3.5 py-4 space-y-6">
        {/* Compact Student Progress Card */}
        <div className="rounded-xl border border-white/10 bg-[var(--bg-sidebar-hover)]/50 p-3.5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium uppercase tracking-wider text-white/65">
              Completion
            </span>
            <span className="font-semibold tabular-nums text-[var(--accent-gold-bright)]">
              {completionPct}%
            </span>
          </div>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-[var(--accent-gold)] transition-all duration-500"
              style={{ width: `${completionPct}%` }}
            />
          </div>
          <div className="mt-3 grid grid-cols-3 gap-1.5 text-center">
            <button
              type="button"
              onClick={() => handleNav('progress')}
              className="rounded-lg bg-white/[0.04] px-1.5 py-1.5 hover:bg-white/[0.09] transition-colors cursor-pointer"
              title="View mastered questions"
            >
              <div className="flex items-center justify-center gap-1 text-[12px] font-semibold tabular-nums text-white">
                <CheckCircle2 className="h-3 w-3 text-[var(--accent-sage-bright)]" />
                {masteredCount}/{totalCount}
              </div>
              <p className="mt-0.5 text-[10px] text-white/55">Mastered</p>
            </button>
            <button
              type="button"
              onClick={() => {
                onOpenBookmarks();
                onClose();
              }}
              className="rounded-lg bg-white/[0.04] px-1.5 py-1.5 hover:bg-white/[0.09] transition-colors cursor-pointer"
              title="Filter bookmarked questions"
            >
              <div className="flex items-center justify-center gap-1 text-[12px] font-semibold tabular-nums text-white">
                <Bookmark className="h-3 w-3 text-[var(--accent-gold-bright)]" />
                {bookmarkedIds.length}
              </div>
              <p className="mt-0.5 text-[10px] text-white/55">Saved</p>
            </button>
            <button
              type="button"
              onClick={() => handleNav('progress')}
              className="rounded-lg bg-white/[0.04] px-1.5 py-1.5 hover:bg-white/[0.09] transition-colors cursor-pointer"
              title="View quiz scores"
            >
              <div className="flex items-center justify-center gap-1 text-[12px] font-semibold tabular-nums text-white">
                <Award className="h-3 w-3 text-[var(--accent-gold-bright)]" />
                {avgQuizPct !== null ? `${avgQuizPct}%` : '—'}
              </div>
              <p className="mt-0.5 text-[10px] text-white/55">Avg Quiz</p>
            </button>
          </div>
        </div>

        {/* Navigation & Study Modes */}
        <div>
          <p className="px-2.5 mb-2 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-white/45">
            Navigation
          </p>
          <nav className="space-y-0.5" aria-label="Primary study modes">
            {NAV_ITEMS.map(({ id, label, arabic, icon: Icon }) => {
              const active = activeView === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => handleNav(id)}
                  className={`group relative flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-[13.5px] font-medium transition-colors cursor-pointer ${
                    active
                      ? 'bg-[var(--bg-sidebar-hover)] text-white shadow-sm'
                      : 'text-white/75 hover:bg-white/[0.06] hover:text-white'
                  }`}
                >
                  {active && (
                    <span
                      className="absolute left-0 top-1.5 bottom-1.5 w-[3px] rounded-r bg-[var(--accent-gold)]"
                      aria-hidden="true"
                    />
                  )}
                  <span className="flex items-center gap-2.5">
                    <Icon
                      className={`h-4 w-4 shrink-0 ${
                        active ? 'text-[var(--accent-gold-bright)]' : 'text-white/50 group-hover:text-white/80'
                      }`}
                    />
                    {label}
                  </span>
                  <span
                    className={`font-arabic text-[13px] ${
                      active ? 'text-[var(--accent-gold-bright)]' : 'text-white/40 group-hover:text-white/65'
                    }`}
                    lang="ar"
                  >
                    {arabic}
                  </span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Chapter Index */}
        <div>
          <div className="px-2.5 mb-2 flex items-center justify-between">
            <p className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-white/45">
              Chapters
            </p>
            <span className="font-arabic text-xs text-white/40" lang="ar">
              الفهرس
            </span>
          </div>
          <nav className="space-y-0.5" aria-label="Chapters">
            <button
              type="button"
              onClick={() => handleChapter('all')}
              className={`flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-[13px] transition-colors cursor-pointer ${
                selectedChapter === 'all' && activeView !== 'progress'
                  ? 'bg-white/[0.11] text-white font-medium'
                  : 'text-white/70 hover:bg-white/[0.06] hover:text-white'
              }`}
            >
              <span className="truncate">All Chapters</span>
              <span className="text-[11px] tabular-nums text-white/45">
                {masteredCount}/{totalCount}
              </span>
            </button>

            {chapters.map((chapter) => {
              const { total, done } = getChapterStats(chapter.id);
              const isSelected = selectedChapter === chapter.id && activeView !== 'progress';
              const isComplete = done === total && total > 0;
              return (
                <button
                  key={chapter.id}
                  type="button"
                  onClick={() => handleChapter(chapter.id)}
                  className={`group flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-white/[0.11] text-white'
                      : 'text-white/72 hover:bg-white/[0.06] hover:text-white'
                  }`}
                >
                  <div className="min-w-0 flex items-center gap-2.5">
                    <span
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded text-[10px] font-semibold border ${
                        isSelected
                          ? 'border-[var(--accent-gold)] bg-[var(--accent-gold)]/20 text-[var(--accent-gold-bright)]'
                          : isComplete
                          ? 'border-[var(--accent-sage-bright)]/60 bg-[var(--accent-sage-bright)]/15 text-[var(--accent-sage-bright)]'
                          : 'border-white/15 text-white/55'
                      }`}
                    >
                      {chapter.numeral}
                    </span>
                    <div className="min-w-0">
                      <p className={`text-[13px] leading-tight truncate ${isSelected ? 'font-semibold' : 'font-medium'}`}>
                        {chapter.englishTitle}
                      </p>
                      <p className="font-arabic text-[12.5px] leading-snug text-white/50 truncate" lang="ar">
                        {chapter.arabicTitle}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`shrink-0 text-[11px] tabular-nums ${
                      isComplete ? 'text-[var(--accent-sage-bright)]' : 'text-white/45'
                    }`}
                  >
                    {done}/{total}
                  </span>
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Footer note */}
      <div className="border-t border-white/10 px-5 py-3 text-[11px] text-white/45 flex items-center justify-between">
        <span>Official Study Edition</span>
        <span className="font-arabic text-xs text-white/40" lang="ar">
          ١٣٣٨ هـ
        </span>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop persistent sidebar */}
      <aside className="hidden lg:block lg:w-[288px] lg:shrink-0 lg:sticky lg:top-0 lg:h-screen border-r border-black/10 dark:border-white/5">
        {sidebarContent}
      </aside>

      {/* Mobile slide-over drawer */}
      <div
        className={`fixed inset-0 z-50 lg:hidden transition-opacity duration-200 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="Chapter navigation"
      >
        <div
          className="absolute inset-0 bg-[var(--overlay-scrim)] backdrop-blur-[2px]"
          onClick={onClose}
        />
        <div
          className={`relative h-full w-[292px] max-w-[86vw] shadow-2xl transition-transform duration-250 ease-out ${
            isOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          {sidebarContent}
        </div>
      </div>
    </>
  );
};

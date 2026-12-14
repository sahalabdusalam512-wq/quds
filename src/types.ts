export type ChapterId = 'introduction' | 'ilahiyyat' | 'nubuwwat' | 'samiyyat';

export type ChapterFilter = ChapterId | 'all';

export type AppView = 'home' | 'reader' | 'flashcards' | 'quiz' | 'progress';

export type ColorThemeId = 'navy' | 'emerald' | 'burgundy' | 'slate' | 'olive';

export interface ColorThemeMeta {
  id: ColorThemeId;
  name: string;
  arabicName: string;
  description: string;
  swatches: [string, string, string]; // [primary, accent, canvas]
}

export type StatusFilter = 'all' | 'bookmarked' | 'mastered' | 'unmastered';

export interface Chapter {
  id: ChapterId;
  numeral: string;
  arabicTitle: string;
  englishTitle: string;
  transliteration: string;
  subtitle: string;
  description: string;
}

export interface KeyTerm {
  arabic: string;
  transliteration: string;
  meaning: string;
}

export interface QAItem {
  id: string;
  number: number;
  chapterId: ChapterId;
  topic: string;
  questionAr: string;
  questionEn: string;
  answerAr: string;
  answerEn: string;
  commentary: string;
  proofRef?: string;
  keyTerms: KeyTerm[];
}

export interface QuizQuestion {
  id: string;
  chapterId: ChapterId;
  relatedQaId: string;
  prompt: string;
  arabicCue?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface QuizAttempt {
  id: string;
  chapterId: ChapterFilter;
  chapterLabel: string;
  score: number;
  total: number;
  percentage: number;
  durationSec: number;
  timed: boolean;
  completedAt: string;
}

export interface ReaderSettings {
  showArabic: boolean;
  showTashkeel: boolean;
  showTranslation: boolean;
  showCommentary: boolean;
  arabicFontSize: number; // px: 20, 24, 28, 32, 36
}

import { ColorThemeId, ColorThemeMeta } from '../types';

export const COLOR_THEMES: ColorThemeMeta[] = [
  {
    id: 'navy',
    name: 'Royal Navy',
    arabicName: 'الأزرق الملكي',
    description: 'Deep navy, antique gold & warm ivory',
    swatches: ['#102B46', '#C5A15B', '#F3F0E8'],
  },
  {
    id: 'emerald',
    name: 'Emerald Manuscript',
    arabicName: 'الزمردي',
    description: 'Classical emerald, burnished brass & parchment',
    swatches: ['#0F3A2E', '#C6A355', '#F2F1E8'],
  },
  {
    id: 'burgundy',
    name: 'Cordoba Burgundy',
    arabicName: 'القرطبي',
    description: 'Deep oxblood, ochre gold & cream linen',
    swatches: ['#4A1824', '#C8A055', '#F5F0EA'],
  },
  {
    id: 'slate',
    name: 'Damascus Slate',
    arabicName: 'الدمشقي',
    description: 'Charcoal teal, copper bronze & alabaster',
    swatches: ['#1D2F38', '#C08A54', '#F3F1EC'],
  },
  {
    id: 'olive',
    name: 'Andalusian Olive',
    arabicName: 'الأندلسي',
    description: 'Deep olive, antique amber & warm sand',
    swatches: ['#2B3524', '#C1984E', '#F4EFE4'],
  },
];

export const VALID_THEME_IDS: ColorThemeId[] = COLOR_THEMES.map((t) => t.id);

export function isValidColorTheme(value: string | null): value is ColorThemeId {
  return value !== null && (VALID_THEME_IDS as string[]).includes(value);
}

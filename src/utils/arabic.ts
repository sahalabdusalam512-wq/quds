// Arabic diacritics (harakat, shadda, sukun, tanwin, superscript alif, etc.)
const TASHKEEL_REGEX = /[\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g;

/**
 * Removes Arabic diacritical marks (tashkeel) and tatweel while keeping base letters intact.
 */
export function stripTashkeel(text: string): string {
  return text.replace(TASHKEEL_REGEX, '');
}

/**
 * Normalizes Arabic text for forgiving keyword search:
 * strips tashkeel and folds common alif/ya/ta-marbuta variants.
 */
export function normalizeArabic(text: string): string {
  return stripTashkeel(text)
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/ؤ/g, 'و')
    .replace(/ئ/g, 'ي')
    .toLowerCase()
    .trim();
}

/**
 * General text normalization handling both Arabic and Latin scripts.
 */
export function normalizeForSearch(text: string): string {
  return normalizeArabic(text)
    .replace(/['’`ʿʾ]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Returns true if the query contains Arabic script characters.
 */
export function containsArabic(text: string): boolean {
  return /[\u0600-\u06FF]/.test(text);
}

/**
 * Converts standard Western digits to Eastern Arabic-Indic digits (٠١٢٣٤٥٦٧٨٩).
 */
export function toArabicIndic(num: number): string {
  const digits = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  return String(num).replace(/\d/g, (d) => digits[Number(d)]);
}

/**
 * Formats seconds as mm:ss.
 */
export function formatDuration(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

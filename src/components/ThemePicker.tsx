import React, { useEffect, useRef, useState } from 'react';
import { Check, Moon, Palette, Sun } from 'lucide-react';
import { ColorThemeId } from '../types';
import { COLOR_THEMES } from '../data/themes';

interface ThemePickerProps {
  colorTheme: ColorThemeId;
  onSelectColorTheme: (theme: ColorThemeId) => void;
  isDark: boolean;
  onToggleTheme: () => void;
  variant?: 'surface' | 'dark';
  align?: 'right' | 'left';
  showLabel?: boolean;
}

export const ThemePicker: React.FC<ThemePickerProps> = ({
  colorTheme,
  onSelectColorTheme,
  isDark,
  onToggleTheme,
  variant = 'surface',
  align = 'right',
  showLabel = false,
}) => {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const activeMeta = COLOR_THEMES.find((t) => t.id === colorTheme) ?? COLOR_THEMES[0];

  useEffect(() => {
    if (!open) return;
    const handleOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleKey);
    };
  }, [open]);

  const triggerClass =
    variant === 'dark'
      ? 'border-white/15 bg-white/[0.08] text-white/90 hover:border-[var(--accent-gold-bright)] hover:bg-white/[0.14]'
      : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold-text)]';

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-label="Choose color theme and appearance"
        title={`Theme: ${activeMeta.name}`}
        className={`inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border transition-colors cursor-pointer ${
          showLabel ? 'px-2.5 sm:px-3' : 'px-2.5'
        } ${triggerClass}`}
      >
        <Palette className="h-4 w-4 shrink-0" />
        {showLabel && (
          <span className="hidden sm:inline text-xs font-medium">Theme</span>
        )}
        <span
          className="h-2.5 w-2.5 rounded-full border border-white/40 shrink-0"
          style={{ backgroundColor: activeMeta.swatches[0] }}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div
          role="dialog"
          aria-label="Appearance and color theme"
          className={`absolute z-50 mt-2 w-[278px] rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3.5 text-[var(--text-primary)] shadow-xl ${
            align === 'right' ? 'right-0' : 'left-0'
          }`}
        >
          {/* Appearance Mode */}
          <div className="mb-3">
            <p className="mb-1.5 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
              Appearance
            </p>
            <div className="grid grid-cols-2 gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] p-0.5">
              <button
                type="button"
                onClick={() => {
                  if (isDark) onToggleTheme();
                }}
                aria-pressed={!isDark}
                className={`inline-flex items-center justify-center gap-1.5 rounded-md py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  !isDark
                    ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-xs'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                }`}
              >
                <Sun className="h-3.5 w-3.5" />
                Light
              </button>
              <button
                type="button"
                onClick={() => {
                  if (!isDark) onToggleTheme();
                }}
                aria-pressed={isDark}
                className={`inline-flex items-center justify-center gap-1.5 rounded-md py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  isDark
                    ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-xs'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                }`}
              >
                <Moon className="h-3.5 w-3.5" />
                Dark
              </button>
            </div>
          </div>

          {/* Color Palettes */}
          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <p className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                Color Theme
              </p>
              <span className="font-arabic text-xs text-[var(--text-muted)]" lang="ar">
                الألوان
              </span>
            </div>
            <div className="space-y-1" role="radiogroup" aria-label="Color palette">
              {COLOR_THEMES.map((theme) => {
                const selected = theme.id === colorTheme;
                return (
                  <button
                    key={theme.id}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => onSelectColorTheme(theme.id)}
                    className={`flex w-full items-center justify-between gap-2.5 rounded-lg border px-2.5 py-2 text-left transition-colors cursor-pointer ${
                      selected
                        ? 'border-[var(--accent-gold)] bg-[var(--accent-gold-soft)]'
                        : 'border-transparent hover:bg-[var(--bg-surface-muted)] hover:border-[var(--border-subtle)]'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="flex items-center -space-x-1.5 shrink-0" aria-hidden="true">
                        {theme.swatches.map((hex, i) => (
                          <span
                            key={i}
                            className="h-4 w-4 rounded-full border border-white/80 dark:border-black/40 shadow-2xs"
                            style={{ backgroundColor: hex }}
                          />
                        ))}
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-[var(--text-primary)] truncate">
                          {theme.name}
                        </p>
                        <p className="font-arabic text-[11.5px] leading-tight text-[var(--text-muted)] truncate" lang="ar">
                          {theme.arabicName}
                        </p>
                      </div>
                    </div>
                    {selected && (
                      <Check className="h-3.5 w-3.5 shrink-0 text-[var(--accent-gold-text)]" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

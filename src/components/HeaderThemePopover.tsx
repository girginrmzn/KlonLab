import { useEffect, useRef, useState } from 'react';
import { Check, LayoutTemplate, Palette, X } from 'lucide-react';
import type { AppLayoutId } from '../theme/layouts';
import { LAYOUT_OPTIONS } from '../theme/layouts';
import { paletteForTheme, THEME_LIST } from '../theme/themes';
import type { AppThemeId } from '../types';

interface Props {
  selectedThemeId: AppThemeId;
  selectedLayoutId: AppLayoutId;
  onSelectTheme: (themeId: AppThemeId) => void;
  onSelectLayout: (layoutId: AppLayoutId) => void;
}

export function HeaderThemePopover({
  selectedThemeId,
  selectedLayoutId,
  onSelectTheme,
  onSelectLayout,
}: Props) {
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<'theme' | 'layout'>('layout');
  const containerRef = useRef<HTMLDivElement | null>(null);

  const activeThemeId = paletteForTheme(selectedThemeId).id;

  useEffect(() => {
    if (!open) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen(o => !o)}
        aria-expanded={open}
        aria-haspopup="dialog"
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border border-[var(--kl-border)] bg-[var(--kl-frost)] text-[var(--kl-text)] hover:bg-[var(--kl-chamber)] transition-colors whitespace-nowrap shrink-0"
      >
        <Palette className="w-4 h-4 text-[var(--kl-primary)]" />
        <span>Tema</span>
      </button>

      {open && (
        <div
          role="dialog"
          aria-label="Tema ve site görünümü ayarları"
          className="absolute right-0 top-full mt-2 w-80 sm:w-[350px] rounded-xl border border-[var(--kl-border)] bg-[var(--kl-card)] shadow-2xl p-3.5 z-50 space-y-3"
        >
          <div className="flex items-center justify-between gap-2 pb-2 border-b border-[var(--kl-border)]">
            <div className="flex items-center gap-1 p-0.5 rounded-lg bg-[var(--kl-frost)] border border-[var(--kl-border)]">
              <button
                type="button"
                onClick={() => setTab('layout')}
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                  tab === 'layout'
                    ? 'bg-[var(--kl-card)] text-[var(--kl-primary)] shadow-sm'
                    : 'text-[var(--kl-text-muted)]'
                }`}
              >
                <LayoutTemplate className="w-3.5 h-3.5" />
                <span>Görünüm</span>
              </button>
              <button
                type="button"
                onClick={() => setTab('theme')}
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                  tab === 'theme'
                    ? 'bg-[var(--kl-card)] text-[var(--kl-primary)] shadow-sm'
                    : 'text-[var(--kl-text-muted)]'
                }`}
              >
                <Palette className="w-3.5 h-3.5" />
                <span>Tema (5)</span>
              </button>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Kapat"
              className="p-1 rounded-md text-[var(--kl-text-muted)] hover:bg-[var(--kl-frost)]"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {tab === 'layout' && (
            <div className="space-y-2">
              <p className="text-xs text-[var(--kl-text-muted)] px-0.5">
                Site görünümünü seç:
              </p>
              {LAYOUT_OPTIONS.map(opt => {
                const active = opt.id === selectedLayoutId;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => onSelectLayout(opt.id)}
                    className={`w-full text-left p-3 rounded-lg border transition-all flex items-start justify-between gap-2.5 ${
                      active
                        ? 'border-[var(--kl-primary)] bg-[var(--kl-primary-container)]/50 ring-1 ring-[var(--kl-primary)]'
                        : 'border-[var(--kl-border)] bg-[var(--kl-frost)]/60 hover:bg-[var(--kl-frost)]'
                    }`}
                  >
                    <div className="space-y-0.5 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-semibold text-[var(--kl-primary)]">
                          {opt.badge}
                        </span>
                        <span className="text-sm font-bold text-[var(--kl-text)]">
                          {opt.name}
                        </span>
                      </div>
                      <p className="text-xs text-[var(--kl-text-muted)] leading-snug">
                        {opt.description}
                      </p>
                    </div>
                    {active && (
                      <Check className="w-4 h-4 shrink-0 text-[var(--kl-primary)] mt-1" />
                    )}
                  </button>
                );
              })}
            </div>
          )}

          {tab === 'theme' && (
            <div className="space-y-1.5">
              {THEME_LIST.map(t => {
                const active = t.id === activeThemeId;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => onSelectTheme(t.id)}
                    className="w-full text-left px-3 py-2 rounded-lg border transition-all flex items-center justify-between gap-2.5"
                    style={{
                      backgroundColor: t.background,
                      color: t.textPrimary,
                      borderColor: active ? t.primary : t.border,
                      boxShadow: active ? `0 0 0 2px ${t.primary}` : undefined,
                    }}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className="w-4 h-4 rounded-full shrink-0 border border-black/15"
                        style={{ backgroundColor: t.primary }}
                      />
                      <div className="min-w-0">
                        <p className="text-xs font-bold truncate leading-tight">{t.displayName}</p>
                        <p className="text-[11px] opacity-80 leading-tight">
                          {t.isDark ? 'Koyu' : 'Açık'}
                        </p>
                      </div>
                    </div>
                    {active && <Check className="w-4 h-4 shrink-0" style={{ color: t.primary }} />}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

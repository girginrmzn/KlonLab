import { useState } from 'react';
import { Award, Check, Lock, Palette, RotateCcw, X } from 'lucide-react';
import {
  badgeProgress,
  GAMIFICATION_BADGES,
  rankForXp,
  rankProgressFraction,
  RESEARCHER_RANKS,
} from '../engine/gamificationEngine';
import { paletteForTheme, THEME_LIST } from '../theme/themes';
import type { AppThemeId, GamificationProfile } from '../types';
import { WERBACH_DIMENSION_LABELS } from '../types';

interface Props {
  initialTab: 'themes' | 'badges';
  profile: GamificationProfile;
  onSelectTheme: (themeId: AppThemeId) => void;
  onResetProgress: () => void;
  onClose: () => void;
}

export function ThemeAndBadgesModal({
  initialTab,
  profile,
  onSelectTheme,
  onResetProgress,
  onClose,
}: Props) {
  const [tab, setTab] = useState<'themes' | 'badges'>(initialTab);
  const [confirmReset, setConfirmReset] = useState(false);

  const rank = rankForXp(profile.totalXp);
  const rankFrac = rankProgressFraction(profile.totalXp);
  const unlockedSet = new Set(profile.unlockedBadgeIds);
  const activeThemeId = paletteForTheme(profile.selectedThemeId).id;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 backdrop-blur-sm p-4">
      <div className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl border border-[var(--kl-border)] bg-[var(--kl-card)] shadow-2xl">
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-5 py-4 border-b border-[var(--kl-border)] bg-[var(--kl-card)]">
          <div className="flex items-center gap-1 p-1 rounded-lg bg-[var(--kl-frost)] border border-[var(--kl-border)]">
            <button
              onClick={() => setTab('badges')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                tab === 'badges'
                  ? 'bg-[var(--kl-card)] text-[var(--kl-primary)] shadow-sm'
                  : 'text-[var(--kl-text-muted)]'
              }`}
            >
              <Award className="w-3.5 h-3.5" />
              <span>Rozetler & Rütbe</span>
            </button>
            <button
              onClick={() => setTab('themes')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                tab === 'themes'
                  ? 'bg-[var(--kl-card)] text-[var(--kl-primary)] shadow-sm'
                  : 'text-[var(--kl-text-muted)]'
              }`}
            >
              <Palette className="w-3.5 h-3.5" />
              <span>Temalar (5)</span>
            </button>
          </div>
          <button
            onClick={onClose}
            aria-label="Kapat"
            className="p-2 rounded-lg text-[var(--kl-text-muted)] hover:bg-[var(--kl-frost)]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5">
          {tab === 'themes' ? (
            <div className="space-y-4">
              <p className="text-sm text-[var(--kl-text-muted)]">
                3 açık ve 2 koyu olmak üzere 5 yüksek kontrastlı tema paleti cihazınızda saklanır.
              </p>
              <div className="grid sm:grid-cols-2 gap-3">
                {THEME_LIST.map(t => {
                  const active = t.id === activeThemeId;
                  return (
                    <button
                      key={t.id}
                      onClick={() => onSelectTheme(t.id)}
                      className="text-left p-4 rounded-xl border transition-all flex items-center gap-3"
                      style={{
                        backgroundColor: t.background,
                        color: t.textPrimary,
                        borderColor: active ? t.primary : t.border,
                        boxShadow: active ? `0 0 0 2px ${t.primary}` : undefined,
                      }}
                    >
                      <div className="flex flex-col gap-1 shrink-0">
                        <span className="w-8 h-3 rounded-sm" style={{ backgroundColor: t.primary }} />
                        <div className="flex gap-1">
                          <span className="w-3.5 h-3 rounded-sm" style={{ backgroundColor: t.secondary }} />
                          <span className="w-3.5 h-3 rounded-sm" style={{ backgroundColor: t.tertiary }} />
                        </div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 text-sm font-bold truncate">
                          <span>{t.displayName}</span>
                          <span className="text-[11px] font-normal opacity-75">
                            {t.isDark ? 'Koyu' : 'Açık'}
                          </span>
                        </div>
                        <p className="text-xs opacity-75 truncate">{t.subtitle}</p>
                      </div>
                      {active && <Check className="w-4 h-4 shrink-0" style={{ color: t.primary }} />}
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Rank banner */}
              <div className="rounded-xl p-4 bg-[var(--kl-frost)] border border-[var(--kl-border)] space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="text-xs text-[var(--kl-text-muted)]">Seviye {rank.level} / 5</p>
                    <h3 className="text-xl font-bold text-[var(--kl-text)]">{rank.title}</h3>
                  </div>
                  <div className="text-right font-mono-num">
                    <p className="text-xl font-bold text-[var(--kl-primary)]">{profile.totalXp} Puan</p>
                    <p className="text-xs text-[var(--kl-text-muted)]">
                      {rank.nextLevelXp !== null ? `Sonraki: ${rank.nextLevelXp} Puan` : 'Maksimum Rütbe'}
                    </p>
                  </div>
                </div>
                <div className="w-full h-2 rounded-full bg-[var(--kl-chamber)] overflow-hidden">
                  <div
                    className="h-full bg-[var(--kl-primary)] transition-all"
                    style={{ width: `${Math.round(rankFrac * 100)}%` }}
                  />
                </div>
                <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-[var(--kl-text-muted)]">
                  {RESEARCHER_RANKS.map(r => (
                    <span
                      key={r.level}
                      className={r.level <= rank.level ? 'font-semibold text-[var(--kl-text)]' : ''}
                    >
                      {r.level}. {r.title} ({r.minXp})
                    </span>
                  ))}
                </div>
              </div>

              {/* Badges grid */}
              <div className="grid sm:grid-cols-2 gap-3">
                {GAMIFICATION_BADGES.map(b => {
                  const unlocked = unlockedSet.has(b.id);
                  const [cur, target] = badgeProgress(b, profile);
                  return (
                    <div
                      key={b.id}
                      className={`p-3.5 rounded-xl border space-y-2 ${
                        unlocked
                          ? 'bg-[var(--kl-primary-container)]/40 border-[var(--kl-primary)]/40'
                          : 'bg-[var(--kl-frost)]/60 border-[var(--kl-border)]'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-[11px] text-[var(--kl-text-muted)]">
                            {WERBACH_DIMENSION_LABELS[b.dimension]} · +{b.xpReward} Puan
                          </p>
                          <h4 className="text-sm font-bold text-[var(--kl-text)]">{b.title}</h4>
                        </div>
                        {unlocked ? (
                          <Award className="w-4 h-4 text-[var(--kl-primary)] shrink-0 mt-0.5" />
                        ) : (
                          <Lock className="w-4 h-4 text-[var(--kl-text-muted)] shrink-0 mt-0.5" />
                        )}
                      </div>
                      <p className="text-xs text-[var(--kl-text-muted)] leading-snug">{b.description}</p>
                      <div className="flex items-center gap-2">
                        <div className="flex-1 h-1.5 rounded-full bg-[var(--kl-chamber)] overflow-hidden">
                          <div
                            className="h-full bg-[var(--kl-primary)]"
                            style={{ width: `${Math.min(100, Math.round((cur / target) * 100))}%` }}
                          />
                        </div>
                        <span className="text-[11px] font-mono-num text-[var(--kl-text-muted)]">
                          {cur}/{target}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Reset controls */}
              <div className="pt-3 border-t border-[var(--kl-border)] flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs text-[var(--kl-text-muted)]">
                  Tüm ilerleme tarayıcınızda (<span className="font-mono-num">klonlab_gamification_v1</span>) saklanır.
                </p>
                {confirmReset ? (
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => {
                        onResetProgress();
                        setConfirmReset(false);
                      }}
                      className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[var(--kl-alert)] text-white"
                    >
                      Evet, Sıfırla
                    </button>
                    <button
                      onClick={() => setConfirmReset(false)}
                      className="px-3 py-1.5 rounded-lg text-xs font-medium border border-[var(--kl-border)] text-[var(--kl-text)]"
                    >
                      Vazgeç
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => setConfirmReset(true)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-[var(--kl-border)] text-[var(--kl-alert)] hover:bg-[var(--kl-alert-container)]"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>İlerlemeyi Sıfırla</span>
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

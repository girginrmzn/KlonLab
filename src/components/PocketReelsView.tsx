import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  ChevronDown,
  ChevronUp,
  Heart,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { buildRankedFeed } from '../data/pocketReels';
import { VideoSceneVisual } from './VideoSceneVisual';

interface Props {
  likedReelIds: string[];
  savedReelIds: string[];
  onToggleLike: (reelId: string) => void;
  onToggleSave: (reelId: string) => void;
  onOpenLesson: (lessonId: string, sceneIndex?: number) => void;
  onBack: () => void;
}

export function PocketReelsView({
  likedReelIds,
  savedReelIds,
  onToggleLike,
  onToggleSave,
  onOpenLesson,
  onBack,
}: Props) {
  const [savedOnly, setSavedOnly] = useState(false);
  const [index, setIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isEnded, setIsEnded] = useState(false);
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [clipProgress, setClipProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const pendingSeekSecRef = useRef<number | null>(null);
  const shouldAutoPlayRef = useRef<boolean>(true);
  const activeSrcRef = useRef<string>('');

  const feed = useMemo(
    () => buildRankedFeed(likedReelIds, savedReelIds, savedOnly),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [savedOnly],
  );

  const safeIdx = feed.length > 0 ? Math.min(index, feed.length - 1) : 0;
  const active = feed[safeIdx];

  const attemptPlayAt = useCallback(
    async (el: HTMLAudioElement, startSec: number) => {
      try {
        if (Math.abs(el.currentTime - startSec) > 0.25) {
          el.currentTime = startSec;
        }
      } catch {
        // Ignore seek error before metadata loads
      }
      el.muted = isMuted;
      try {
        await el.play();
        setIsPlaying(true);
        setIsEnded(false);
        setAutoplayBlocked(false);
      } catch {
        setIsPlaying(false);
        setAutoplayBlocked(true);
      }
    },
    [isMuted],
  );

  // Cleanup audio on unmount
  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);

  // Automatically seek & play the voiceover narration whenever active reel changes
  useEffect(() => {
    setClipProgress(0);
    setIsEnded(false);
    setAutoplayBlocked(false);
    const el = audioRef.current;
    if (!el || !active || !active.lesson.audioUrl) return;

    const startSec = active.startMs / 1000;
    const nextSrc = active.lesson.audioUrl;
    const srcChanged = activeSrcRef.current !== nextSrc;
    activeSrcRef.current = nextSrc;

    if (!shouldAutoPlayRef.current) {
      el.pause();
      setIsPlaying(false);
      pendingSeekSecRef.current = startSec;
      return;
    }

    if (srcChanged || el.readyState < 1) {
      pendingSeekSecRef.current = startSec;
      setIsPlaying(false);
      // Let onLoadedMetadata perform seek + play reliably once the new MP3 metadata is ready
      el.pause();
      el.load();
    } else {
      pendingSeekSecRef.current = null;
      void attemptPlayAt(el, startSec);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [safeIdx, active?.spec.id]);

  // Keep muted state synced without re-seeking
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.muted = isMuted;
    }
  }, [isMuted]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown') {
        shouldAutoPlayRef.current = true;
        setIndex(i => Math.min(feed.length - 1, i + 1));
      }
      if (e.key === 'ArrowUp') {
        shouldAutoPlayRef.current = true;
        setIndex(i => Math.max(0, i - 1));
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [feed.length]);

  const handleLoadedMetadata = () => {
    const el = audioRef.current;
    if (!el || !active) return;
    const targetSec = pendingSeekSecRef.current ?? active.startMs / 1000;
    pendingSeekSecRef.current = null;
    try {
      el.currentTime = targetSec;
    } catch {
      // ignore
    }
    if (shouldAutoPlayRef.current) {
      void attemptPlayAt(el, targetSec);
    }
  };

  const togglePlay = async () => {
    const el = audioRef.current;
    if (!el || !active) return;
    if (isPlaying) {
      shouldAutoPlayRef.current = false;
      el.pause();
      setIsPlaying(false);
    } else {
      shouldAutoPlayRef.current = true;
      const startSec = active.startMs / 1000;
      const endSec = active.endMs / 1000;
      const target =
        isEnded || el.currentTime < startSec || el.currentTime >= endSec - 0.15
          ? startSec
          : el.currentTime;
      await attemptPlayAt(el, target);
    }
  };

  const goToPrev = () => {
    shouldAutoPlayRef.current = true;
    setIndex(i => Math.max(0, i - 1));
  };

  const goToNext = () => {
    shouldAutoPlayRef.current = true;
    setIndex(i => Math.min(feed.length - 1, i + 1));
  };

  if (!active) {
    return (
      <div className="max-w-lg mx-auto px-4 py-16 text-center space-y-4">
        <p className="text-lg font-bold text-[var(--kl-text)]">Henüz kaydedilmiş kart yok</p>
        <p className="text-sm text-[var(--kl-text-muted)]">
          Beğendiğiniz veya kaydettiğiniz Cep Bilgi kartları burada listelenir.
        </p>
        <button
          onClick={() => {
            shouldAutoPlayRef.current = true;
            setSavedOnly(false);
          }}
          className="px-4 py-2 rounded-lg text-sm font-semibold bg-[var(--kl-primary)] text-[var(--kl-on-primary)]"
        >
          Tüm 50 Kartı Göster
        </button>
      </div>
    );
  }

  const isLiked = likedReelIds.includes(active.spec.id);
  const isSaved = savedReelIds.includes(active.spec.id);
  const accent = active.spec.accentColor.startsWith('#') ? active.spec.accentColor : '#38BDF8';

  return (
    <div className="max-w-xl mx-auto px-4 py-5 space-y-4">
      {active.lesson.audioUrl && (
        <audio
          ref={audioRef}
          src={active.lesson.audioUrl}
          preload="auto"
          onLoadedMetadata={handleLoadedMetadata}
          onTimeUpdate={e => {
            const ms = e.currentTarget.currentTime * 1000;
            const span = Math.max(1000, active.endMs - active.startMs);
            setClipProgress(Math.max(0, Math.min(100, ((ms - active.startMs) / span) * 100)));
            if (ms >= active.endMs) {
              e.currentTarget.pause();
              setIsPlaying(false);
              setIsEnded(true);
              setClipProgress(100);
            }
          }}
          onEnded={() => {
            setIsPlaying(false);
            setIsEnded(true);
          }}
        />
      )}

      {/* Top controls */}
      <div className="flex items-center justify-between gap-3">
        <button
          onClick={() => {
            if (audioRef.current) audioRef.current.pause();
            onBack();
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--kl-border)] bg-[var(--kl-card)] text-xs font-semibold text-[var(--kl-text)]"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Geri</span>
        </button>
        <div className="flex items-center gap-1 p-1 rounded-lg bg-[var(--kl-frost)] border border-[var(--kl-border)]">
          <button
            onClick={() => {
              shouldAutoPlayRef.current = true;
              setSavedOnly(false);
              setIndex(0);
            }}
            className={`px-3 py-1 rounded-md text-xs font-semibold ${
              !savedOnly ? 'bg-[var(--kl-card)] text-[var(--kl-primary)] shadow-sm' : 'text-[var(--kl-text-muted)]'
            }`}
          >
            Tümü (50)
          </button>
          <button
            onClick={() => {
              shouldAutoPlayRef.current = true;
              setSavedOnly(true);
              setIndex(0);
            }}
            className={`px-3 py-1 rounded-md text-xs font-semibold ${
              savedOnly ? 'bg-[var(--kl-card)] text-[var(--kl-primary)] shadow-sm' : 'text-[var(--kl-text-muted)]'
            }`}
          >
            Kaydedilen ({savedReelIds.length})
          </button>
        </div>
        <span className="text-xs font-mono-num text-[var(--kl-text-muted)]">
          {safeIdx + 1}/{feed.length}
        </span>
      </div>

      {/* Vertical Reel Card */}
      <div className="relative rounded-2xl overflow-hidden border border-[var(--kl-border)] bg-slate-950 text-white shadow-xl">
        {/* Progress bar */}
        <div className="absolute top-0 left-0 right-0 z-20 h-1.5 bg-white/20">
          <div
            className="h-full transition-all duration-100"
            style={{ width: `${clipProgress}%`, backgroundColor: accent }}
          />
        </div>

        <div className="p-5 sm:p-6 min-h-[480px] flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between gap-2 text-xs font-semibold text-white/90 pt-1">
            <span className="truncate">{active.spec.tag} · {active.lesson.shortTitle}</span>
            <span className="font-mono-num shrink-0">{active.durationLabel}</span>
          </div>

          <div className="relative flex-1 flex flex-col justify-center">
            <VideoSceneVisual
              sceneType={active.scene.sceneType}
              photoUrl={active.scene.photoUrl ?? active.lesson.thumbnailUrl}
              title={active.spec.hookTitle}
              analogyTag={active.scene.analogyTag}
              accentColor={accent}
            />

            {/* Tap-to-start overlay only when browser blocked unmuted autoplay */}
            {autoplayBlocked && !isPlaying && (
              <div className="absolute inset-0 z-10 flex items-center justify-center rounded-xl bg-slate-950/60 backdrop-blur-[2px]">
                <button
                  onClick={togglePlay}
                  className="inline-flex items-center gap-2.5 px-5 py-3 rounded-xl font-bold text-slate-950 shadow-xl transition-transform hover:scale-[1.03]"
                  style={{ backgroundColor: accent }}
                >
                  <Volume2 className="w-5 h-5" />
                  <span>Sesli Anlatımı Başlat</span>
                </button>
              </div>
            )}
          </div>

          <div className="space-y-2">
            <h2 className="text-xl sm:text-2xl font-bold leading-tight">{active.spec.hookTitle}</h2>
            <p className="text-sm text-slate-200 leading-relaxed">
              {active.scene.narrationText || active.scene.subtitleText}
            </p>
            <p className="text-xs font-semibold" style={{ color: accent }}>
              {active.spec.takeawayChip}
            </p>
          </div>

          {/* Action bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-white/15">
            <div className="flex items-center gap-2">
              <button
                onClick={togglePlay}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold text-slate-950 transition-opacity hover:opacity-90"
                style={{ backgroundColor: accent }}
              >
                {isPlaying ? (
                  <Pause className="w-4 h-4 fill-current" />
                ) : isEnded ? (
                  <RotateCcw className="w-4 h-4" />
                ) : (
                  <Play className="w-4 h-4 fill-current" />
                )}
                <span>{isPlaying ? 'Duraklat' : isEnded ? 'Tekrar Dinle' : 'Dinle'}</span>
              </button>
              <button
                onClick={() => {
                  const next = !isMuted;
                  setIsMuted(next);
                  if (audioRef.current) audioRef.current.muted = next;
                }}
                aria-label={isMuted ? 'Sesi aç' : 'Sesi kapat'}
                className="p-2 rounded-lg bg-white/10 hover:bg-white/20"
              >
                {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </button>
              <button
                onClick={() => onToggleLike(active.spec.id)}
                aria-label="Beğen"
                className={`p-2 rounded-lg transition-colors ${
                  isLiked ? 'bg-rose-500/30 text-rose-300' : 'bg-white/10 hover:bg-white/20'
                }`}
              >
                <Heart className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
              </button>
              <button
                onClick={() => onToggleSave(active.spec.id)}
                aria-label="Kaydet"
                className={`p-2 rounded-lg transition-colors ${
                  isSaved ? 'bg-amber-500/30 text-amber-300' : 'bg-white/10 hover:bg-white/20'
                }`}
              >
                <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
              </button>
            </div>
            <button
              onClick={() => {
                if (audioRef.current) audioRef.current.pause();
                onOpenLesson(active.lesson.id, active.spec.sceneIndex);
              }}
              className="text-xs font-semibold hover:underline whitespace-nowrap"
              style={{ color: accent }}
            >
              Tam Dersi Aç
            </button>
          </div>
        </div>
      </div>

      {/* Prev / Next Navigation */}
      <div className="flex items-center justify-center gap-3">
        <button
          onClick={goToPrev}
          disabled={safeIdx === 0}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[var(--kl-border)] bg-[var(--kl-card)] text-sm font-medium text-[var(--kl-text)] disabled:opacity-40"
        >
          <ChevronUp className="w-4 h-4" />
          <span>Önceki Kart</span>
        </button>
        <button
          onClick={goToNext}
          disabled={safeIdx >= feed.length - 1}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--kl-primary)] text-[var(--kl-on-primary)] text-sm font-semibold disabled:opacity-40"
        >
          <span>Sonraki Kart</span>
          <ChevronDown className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

import { useEffect, useRef, useState } from 'react';
import { CheckCircle2, ChevronLeft, ChevronRight, Pause, Play, Volume2, VolumeX, X } from 'lucide-react';
import type { VideoLesson } from '../types';
import { VIDEO_CATEGORY_LABELS } from '../types';
import { formatTimeMs } from '../utils/topicMeta';
import { VideoSceneVisual } from './VideoSceneVisual';

interface Props {
  lesson: VideoLesson;
  initialSceneIndex?: number;
  isWatched: boolean;
  onMarkWatched: (lessonId: string) => void;
  onClose: () => void;
}

const SPEEDS = [1, 1.25, 1.5];

export function VideoPlayerModal({
  lesson,
  initialSceneIndex = 0,
  isWatched,
  onMarkWatched,
  onClose,
}: Props) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [posMs, setPosMs] = useState(() => lesson.scenes[initialSceneIndex]?.startMs ?? 0);
  const [durationMs, setDurationMs] = useState(lesson.totalDurationMs || 30000);
  const [markedDone, setMarkedDone] = useState(isWatched);

  const activeSceneIndex = (() => {
    let idx = 0;
    for (let i = 0; i < lesson.scenes.length; i++) {
      if (posMs >= (lesson.scenes[i].startMs ?? 0)) idx = i;
    }
    return idx;
  })();

  const activeScene = lesson.scenes[activeSceneIndex] ?? lesson.scenes[0];

  useEffect(() => {
    const el = audioRef.current;
    if (!el) return;
    el.playbackRate = speed;
  }, [speed]);

  useEffect(() => {
    const el = audioRef.current;
    if (!el) return;
    const startSec = (lesson.scenes[initialSceneIndex]?.startMs ?? 0) / 1000;
    el.currentTime = startSec;
    setPosMs(startSec * 1000);
    return () => {
      el.pause();
    };
  }, [lesson, initialSceneIndex]);

  const markWatchedOnce = () => {
    if (!markedDone) {
      setMarkedDone(true);
      onMarkWatched(lesson.id);
    }
  };

  const togglePlay = async () => {
    const el = audioRef.current;
    if (!el) return;
    if (isPlaying) {
      el.pause();
      setIsPlaying(false);
    } else {
      try {
        el.playbackRate = speed;
        el.muted = isMuted;
        await el.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    }
  };

  const jumpToScene = (idx: number) => {
    const clamped = Math.max(0, Math.min(lesson.scenes.length - 1, idx));
    const targetMs = lesson.scenes[clamped]?.startMs ?? 0;
    setPosMs(targetMs);
    if (audioRef.current) {
      audioRef.current.currentTime = targetMs / 1000;
    }
  };

  const onSeekBar = (pct: number) => {
    const nextMs = (pct / 100) * durationMs;
    setPosMs(nextMs);
    if (audioRef.current) {
      audioRef.current.currentTime = nextMs / 1000;
    }
  };

  const progressPct = Math.min(100, (posMs / Math.max(1, durationMs)) * 100);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4">
      <div className="w-full max-w-3xl max-h-[92vh] overflow-y-auto rounded-2xl border border-[var(--kl-border)] bg-[var(--kl-card)] shadow-2xl">
        {lesson.audioUrl && (
          <audio
            ref={audioRef}
            src={lesson.audioUrl}
            preload="metadata"
            onLoadedMetadata={e => {
              const d = e.currentTarget.duration;
              if (Number.isFinite(d) && d > 0) setDurationMs(d * 1000);
              const startSec = (lesson.scenes[initialSceneIndex]?.startMs ?? 0) / 1000;
              if (startSec > 0) e.currentTarget.currentTime = startSec;
            }}
            onTimeUpdate={e => {
              const ms = e.currentTarget.currentTime * 1000;
              setPosMs(ms);
              if (durationMs > 0 && ms / durationMs >= 0.85) {
                markWatchedOnce();
              }
            }}
            onEnded={() => {
              setIsPlaying(false);
              markWatchedOnce();
            }}
          />
        )}

        {/* Header */}
        <div className="flex items-start justify-between gap-4 px-5 py-4 border-b border-[var(--kl-border)]">
          <div>
            <div className="flex items-center gap-2 text-xs text-[var(--kl-text-muted)]">
              <span>{VIDEO_CATEGORY_LABELS[lesson.category]}</span>
              <span aria-hidden="true">·</span>
              <span>{lesson.levelLabel}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono-num">{lesson.durationLabel}</span>
              {markedDone && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 text-[var(--kl-success)] font-semibold">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    İzlendi
                  </span>
                </>
              )}
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-[var(--kl-text)] mt-0.5">{lesson.title}</h2>
          </div>
          <button
            onClick={onClose}
            aria-label="Kapat"
            className="p-2 rounded-lg text-[var(--kl-text-muted)] hover:bg-[var(--kl-frost)]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Visual stage */}
        <div className="p-5 space-y-4">
          <div className="h-60 sm:h-72">
            <VideoSceneVisual
              sceneType={activeScene.sceneType}
              photoUrl={activeScene.photoUrl ?? lesson.thumbnailUrl}
              title={activeScene.title}
              analogyTag={activeScene.analogyTag}
            />
          </div>

          {/* Subtitle / Narration */}
          <div className="rounded-xl bg-[var(--kl-frost)] border border-[var(--kl-border)] p-4 space-y-1.5">
            <div className="flex items-center justify-between text-xs text-[var(--kl-text-muted)]">
              <span className="font-semibold text-[var(--kl-primary)]">
                Sahne {activeSceneIndex + 1}/{lesson.scenes.length} · {activeScene.title}
              </span>
              <span>{activeScene.visualBadge}</span>
            </div>
            <p className="text-sm sm:text-base font-medium text-[var(--kl-text)] leading-relaxed">
              {activeScene.subtitleText}
            </p>
            <p className="text-xs text-[var(--kl-text-muted)] leading-relaxed pt-1">
              {activeScene.narrationText}
            </p>
          </div>

          {/* Scrubber & Controls */}
          <div className="space-y-2.5">
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono-num text-[var(--kl-text-muted)] w-10">
                {formatTimeMs(posMs)}
              </span>
              <input
                type="range"
                min={0}
                max={100}
                step={0.5}
                value={progressPct}
                onChange={e => onSeekBar(Number(e.target.value))}
                aria-label="Ses konumu"
                className="flex-1 accent-[var(--kl-primary)] cursor-pointer"
              />
              <span className="text-xs font-mono-num text-[var(--kl-text-muted)] w-10 text-right">
                {formatTimeMs(durationMs)}
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => jumpToScene(activeSceneIndex - 1)}
                  disabled={activeSceneIndex === 0}
                  aria-label="Önceki sahne"
                  className="p-2 rounded-lg border border-[var(--kl-border)] text-[var(--kl-text)] disabled:opacity-40"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={togglePlay}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold bg-[var(--kl-primary)] text-[var(--kl-on-primary)] hover:opacity-90"
                >
                  {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  <span>{isPlaying ? 'Duraklat' : 'Oynat'}</span>
                </button>
                <button
                  onClick={() => jumpToScene(activeSceneIndex + 1)}
                  disabled={activeSceneIndex >= lesson.scenes.length - 1}
                  aria-label="Sonraki sahne"
                  className="p-2 rounded-lg border border-[var(--kl-border)] text-[var(--kl-text)] disabled:opacity-40"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => {
                    const next = !isMuted;
                    setIsMuted(next);
                    if (audioRef.current) audioRef.current.muted = next;
                  }}
                  aria-label="Sesi aç/kapat"
                  className="p-2 rounded-lg border border-[var(--kl-border)] text-[var(--kl-text)]"
                >
                  {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                </button>
              </div>

              <div className="flex items-center gap-1 p-1 rounded-lg bg-[var(--kl-frost)] border border-[var(--kl-border)]">
                {SPEEDS.map(sp => (
                  <button
                    key={sp}
                    onClick={() => setSpeed(sp)}
                    className={`px-2.5 py-1 rounded-md text-xs font-mono-num font-semibold transition-colors ${
                      speed === sp
                        ? 'bg-[var(--kl-card)] text-[var(--kl-primary)] shadow-sm'
                        : 'text-[var(--kl-text-muted)] hover:text-[var(--kl-text)]'
                    }`}
                  >
                    {sp}x
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Scene list chips */}
          <div className="flex flex-wrap gap-1.5 pt-2 border-t border-[var(--kl-border)]">
            {lesson.scenes.map((sc, idx) => (
              <button
                key={sc.id}
                onClick={() => jumpToScene(idx)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                  idx === activeSceneIndex
                    ? 'bg-[var(--kl-primary-container)] text-[var(--kl-primary)] border border-[var(--kl-primary)]/40'
                    : 'bg-[var(--kl-frost)] text-[var(--kl-text-muted)] hover:text-[var(--kl-text)]'
                }`}
              >
                {idx + 1}. {sc.title}
              </button>
            ))}
          </div>

          {!markedDone && (
            <div className="flex justify-end">
              <button
                onClick={markWatchedOnce}
                className="text-xs font-semibold text-[var(--kl-primary)] hover:underline"
              >
                İzlendi olarak işaretle
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

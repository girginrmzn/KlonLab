import { useEffect, useRef, useState } from 'react';
import { Award, Dna, Pause, Play, Sparkles, Volume2, VolumeX, X } from 'lucide-react';

interface IntroScene {
  id: string;
  startMs: number;
  badge: string;
  title: string;
  subtitle: string;
  bullets: string[];
  accentHex: string;
  showHeroPhoto?: boolean;
}

const INTRO_TOTAL_MS = 44500;
const INTRO_SCENES: IntroScene[] = [
  {
    id: 'intro_welcome',
    startMs: 0,
    badge: 'KLONLAB • TANITIM',
    title: 'Klonlamayı Oynayarak Öğren!',
    subtitle: 'Dolly’nin hikâyesinden 4 aşamalı laboratuvar deneyine hoş geldin.',
    bullets: ['5 bilgi sorusu', '4 laboratuvar aşaması', 'Anında geri bildirim'],
    accentHex: '#2563EB',
    showHeroPhoto: true,
  },
  {
    id: 'intro_videos',
    startMs: 8100,
    badge: 'ADIM 1 • ÖĞREN',
    title: '14 Türkçe Sesli Kısa Video',
    subtitle: 'İstediğin hızda izle (1x / 1.25x / 1.5x), izlediklerini takip et.',
    bullets: ['Hız ayarı: 1x • 1.25x • 1.5x', 'Otomatik izlenme takibi', '14 videoya Bilgin Rozeti'],
    accentHex: '#0EA5E9',
  },
  {
    id: 'intro_reels',
    startMs: 17550,
    badge: 'YENİ • CEP BİLGİ',
    title: 'Kaydırmalık Cep Bilgi Reels',
    subtitle: 'Yukarı kaydır, 10–20 saniyede en kritik sınav tüyolarını yakala.',
    bullets: ['50 kısa dikey reel', 'Beğen & Kaydet listesi', 'Tek dokunuşla tam video'],
    accentHex: '#F59E0B',
  },
  {
    id: 'intro_games',
    startMs: 25680,
    badge: 'ADIM 2 • OYNA & SINAV',
    title: 'Eşleştir, Tekrar Et, Denemeye Gir',
    subtitle: 'A/B/C koyun eşleştirme, Zayıf Noktalarım ve 3 dakikalık deneme karnesi.',
    bullets: ['A / B / C Koyun Eşleştirme', 'Zayıf Noktalarım (+15 Puan)', '10 soru • 3 dk deneme'],
    accentHex: '#10B981',
  },
  {
    id: 'intro_customize',
    startMs: 34450,
    badge: 'ADIM 3 • İLERLEME',
    title: 'Rozetler, 5 Tema & PWA',
    subtitle: 'Günlük serini koru, 12 rozeti topla ve kendi temanı seç.',
    bullets: ['12 özel rozet & seri', '5 yüksek kontrastlı tema', 'Kurulabilir PWA desteği'],
    accentHex: '#8B5CF6',
  },
];

interface Props {
  onClose: () => void;
  onOpenReels: () => void;
}

export function IntroWalkthroughModal({ onClose, onOpenReels }: Props) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [hasStarted, setHasStarted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [posMs, setPosMs] = useState(0);
  const [durationMs, setDurationMs] = useState(INTRO_TOTAL_MS);

  const sceneIndex = (() => {
    let idx = 0;
    for (let i = 0; i < INTRO_SCENES.length; i++) {
      if (posMs >= INTRO_SCENES[i].startMs) idx = i;
    }
    return idx;
  })();

  const scene = INTRO_SCENES[sceneIndex];

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);

  const startAudio = async () => {
    const el = audioRef.current;
    if (!el) return;
    setHasStarted(true);
    try {
      el.muted = isMuted;
      await el.play();
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
    }
  };

  const togglePlay = async () => {
    const el = audioRef.current;
    if (!el) return;
    if (isPlaying) {
      el.pause();
      setIsPlaying(false);
    } else {
      await startAudio();
    }
  };

  const toggleMute = () => {
    const next = !isMuted;
    setIsMuted(next);
    if (audioRef.current) audioRef.current.muted = next;
  };

  const seekToScene = (idx: number) => {
    const target = INTRO_SCENES[idx];
    if (!target || !audioRef.current) return;
    audioRef.current.currentTime = target.startMs / 1000;
    setPosMs(target.startMs);
    if (hasStarted) {
      audioRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
    }
  };

  const progressPct = Math.min(100, (posMs / Math.max(1, durationMs)) * 100);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4">
      <div className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-[var(--kl-border)] bg-[var(--kl-card)] shadow-2xl">
        <audio
          ref={audioRef}
          src="/audio/audio_intro_walkthrough.mp3"
          preload="metadata"
          onLoadedMetadata={e => {
            const d = e.currentTarget.duration;
            if (Number.isFinite(d) && d > 0) setDurationMs(d * 1000);
          }}
          onTimeUpdate={e => setPosMs(e.currentTarget.currentTime * 1000)}
          onEnded={() => setIsPlaying(false)}
        />

        {/* Header */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-[var(--kl-border)]">
          <div className="flex items-center gap-2 text-xs font-semibold text-[var(--kl-text-muted)]">
            <Dna className="w-4 h-4 text-[var(--kl-primary)]" />
            <span>{scene.badge}</span>
          </div>
          <button
            onClick={onClose}
            aria-label="Kapat"
            className="p-1.5 rounded-lg text-[var(--kl-text-muted)] hover:bg-[var(--kl-frost)] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Visual stage */}
        <div className="relative min-h-[270px] flex flex-col justify-end p-6 text-white bg-slate-950">
          {scene.showHeroPhoto && (
            <img
              src="/images/img_lab_hero_1797085290481.jpg"
              alt="KlonLab Laboratuvarı"
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover opacity-50"
            />
          )}
          <div
            className="absolute inset-0"
            style={{
              background: scene.showHeroPhoto
                ? 'linear-gradient(180deg, rgba(10,20,38,0.35) 0%, rgba(10,20,38,0.92) 100%)'
                : `radial-gradient(circle at 30% 25%, ${scene.accentHex}55 0%, #0B1220 72%)`,
            }}
          />

          <div className="relative z-10 space-y-3">
            <h2 className="text-2xl sm:text-3xl font-bold leading-tight">{scene.title}</h2>
            <p className="text-sm sm:text-base text-slate-200 max-w-xl">{scene.subtitle}</p>
            <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs font-medium text-sky-200 pt-1">
              {scene.bullets.map(b => (
                <span key={b} className="inline-flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" style={{ color: scene.accentHex }} />
                  {b}
                </span>
              ))}
            </div>
          </div>

          {!hasStarted && (
            <div className="absolute inset-0 z-20 flex items-center justify-center bg-slate-950/55 backdrop-blur-[2px]">
              <button
                onClick={startAudio}
                className="flex items-center gap-3 px-6 py-3.5 rounded-xl font-semibold text-white shadow-xl transition-transform hover:scale-[1.03] active:scale-[0.98]"
                style={{ backgroundColor: scene.accentHex }}
              >
                <Play className="w-5 h-5 fill-current" />
                <span>Sesli Tanıtımı Başlat (45 sn)</span>
              </button>
            </div>
          )}
        </div>

        {/* Progress + Scene selectors */}
        <div className="p-5 space-y-4">
          <div className="w-full h-1.5 rounded-full bg-[var(--kl-chamber)] overflow-hidden">
            <div
              className="h-full transition-all duration-150"
              style={{ width: `${progressPct}%`, backgroundColor: scene.accentHex }}
            />
          </div>

          <div className="flex flex-wrap gap-1.5">
            {INTRO_SCENES.map((s, idx) => (
              <button
                key={s.id}
                onClick={() => seekToScene(idx)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                  idx === sceneIndex
                    ? 'bg-[var(--kl-primary)] text-[var(--kl-on-primary)]'
                    : 'bg-[var(--kl-frost)] text-[var(--kl-text-muted)] hover:text-[var(--kl-text)]'
                }`}
              >
                {idx + 1}. {s.title.split(':')[0].split(' ')[0]}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[var(--kl-border)]">
            <div className="flex items-center gap-2">
              <button
                onClick={togglePlay}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold bg-[var(--kl-primary)] text-[var(--kl-on-primary)] hover:opacity-90 transition-opacity"
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                <span>{isPlaying ? 'Duraklat' : hasStarted ? 'Devam Et' : 'Sesli Başlat'}</span>
              </button>
              <button
                onClick={toggleMute}
                aria-label={isMuted ? 'Sesi aç' : 'Sesi kapat'}
                className="p-2 rounded-lg border border-[var(--kl-border)] text-[var(--kl-text)] hover:bg-[var(--kl-frost)]"
              >
                {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </button>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  onClose();
                  onOpenReels();
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold border border-[var(--kl-border)] text-[var(--kl-text)] hover:bg-[var(--kl-frost)]"
              >
                <Award className="w-3.5 h-3.5 text-[var(--kl-secondary)]" />
                <span>Cep Bilgi Reels</span>
              </button>
              <button
                onClick={onClose}
                className="px-4 py-2 rounded-lg text-sm font-medium text-[var(--kl-text-muted)] hover:text-[var(--kl-text)]"
              >
                Laboratuvara Geç
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

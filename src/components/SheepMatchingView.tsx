import { useState } from 'react';
import { ArrowLeft, CheckCircle2, RefreshCw, XCircle } from 'lucide-react';
import {
  buildShuffledRound,
  SHEEP_ROLE_META,
  type SheepMatchItem,
  type SheepRoleTarget,
} from '../data/sheepMatching';

interface Props {
  onComplete: (correctCount: number, totalCount: number) => void;
  onBack: () => void;
}

const TARGETS: SheepRoleTarget[] = ['SHEEP_A', 'SHEEP_B', 'SHEEP_C'];

export function SheepMatchingView({ onComplete, onBack }: Props) {
  const [round, setRound] = useState<SheepMatchItem[]>(() => buildShuffledRound(8));
  const [idx, setIdx] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [feedback, setFeedback] = useState<{ picked: SheepRoleTarget; ok: boolean } | null>(null);
  const [finished, setFinished] = useState(false);

  const current = round[idx];

  const handlePick = (target: SheepRoleTarget) => {
    if (feedback || finished || !current) return;
    const ok = current.target === target;
    if (ok) setCorrectCount(c => c + 1);
    setFeedback({ picked: target, ok });
  };

  const handleNext = () => {
    if (idx + 1 >= round.length) {
      setFinished(true);
      onComplete(correctCount, round.length);
    } else {
      setIdx(i => i + 1);
      setFeedback(null);
    }
  };

  const restart = () => {
    setRound(buildShuffledRound(8));
    setIdx(0);
    setCorrectCount(0);
    setFeedback(null);
    setFinished(false);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      <div className="flex items-center justify-between gap-3">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[var(--kl-border)] bg-[var(--kl-card)] text-sm font-medium text-[var(--kl-text)]"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Ana Sayfa</span>
        </button>
        <div className="text-right font-mono-num text-xs text-[var(--kl-text-muted)]">
          <span>Soru {Math.min(idx + 1, round.length)}/{round.length}</span>
          <span className="mx-1.5">·</span>
          <span className="font-bold text-[var(--kl-primary)]">Doğru: {correctCount}</span>
        </div>
      </div>

      {finished ? (
        <div className="rounded-2xl border border-[var(--kl-border)] bg-[var(--kl-card)] p-8 text-center space-y-4">
          <h2 className="text-2xl font-bold text-[var(--kl-text)]">Tur Tamamlandı!</h2>
          <p className="text-4xl font-bold font-mono-num text-[var(--kl-primary)]">
            {correctCount} / {round.length}
          </p>
          <p className="text-sm text-[var(--kl-text-muted)] max-w-md mx-auto">
            {correctCount === round.length
              ? 'Harika! 8 kavramın tamamını doğru eşleştirerek A/B/C Koyun Eşleştirme Ustası rozetine hak kazandın.'
              : 'İyi iş! 8/8 yaparak özel eşleştirme rozetini açabilirsin.'}
          </p>
          <div className="flex justify-center gap-3 pt-2">
            <button
              onClick={restart}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-sm font-semibold bg-[var(--kl-primary)] text-[var(--kl-on-primary)]"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Yeni Tur Oyna</span>
            </button>
            <button
              onClick={onBack}
              className="px-4 py-2.5 rounded-lg text-sm font-medium border border-[var(--kl-border)] text-[var(--kl-text)]"
            >
              Ana Sayfaya Dön
            </button>
          </div>
        </div>
      ) : (
        current && (
          <div className="space-y-5">
            <div className="rounded-2xl border border-[var(--kl-border)] bg-[var(--kl-card)] p-6 text-center space-y-2">
              <p className="text-xs font-semibold text-[var(--kl-text-muted)]">
                Aşağıdaki kavram hangi koyuna aittir?
              </p>
              <h2 className="text-2xl font-bold text-[var(--kl-text)]">{current.conceptTitle}</h2>
              <p className="text-sm text-[var(--kl-text-muted)] max-w-lg mx-auto">{current.clue}</p>
            </div>

            <div className="grid sm:grid-cols-3 gap-3">
              {TARGETS.map(t => {
                const meta = SHEEP_ROLE_META[t];
                const isPicked = feedback?.picked === t;
                const isActual = current.target === t;
                let borderCls = 'border-[var(--kl-border)] bg-[var(--kl-card)] hover:bg-[var(--kl-frost)]';
                if (feedback) {
                  if (isActual) {
                    borderCls = 'border-[var(--kl-success)] bg-[var(--kl-primary-container)]/50';
                  } else if (isPicked && !feedback.ok) {
                    borderCls = 'border-[var(--kl-alert)] bg-[var(--kl-alert-container)]/50';
                  }
                }
                return (
                  <button
                    key={t}
                    onClick={() => handlePick(t)}
                    disabled={!!feedback}
                    className={`p-5 rounded-xl border text-center space-y-1.5 transition-all ${borderCls}`}
                  >
                    <div className="w-10 h-10 mx-auto rounded-full bg-[var(--kl-chamber)] text-[var(--kl-primary)] flex items-center justify-center font-display font-bold text-lg">
                      {meta.badge}
                    </div>
                    <p className="text-sm font-bold text-[var(--kl-text)]">{meta.title}</p>
                    <p className="text-xs text-[var(--kl-text-muted)]">{meta.shortSubtitle}</p>
                    <p className="text-[11px] font-medium text-[var(--kl-primary)]">{meta.analogyHint}</p>
                  </button>
                );
              })}
            </div>

            {feedback && (
              <div className="rounded-xl border border-[var(--kl-border)] bg-[var(--kl-frost)] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-start gap-2.5">
                  {feedback.ok ? (
                    <CheckCircle2 className="w-5 h-5 text-[var(--kl-success)] shrink-0 mt-0.5" />
                  ) : (
                    <XCircle className="w-5 h-5 text-[var(--kl-alert)] shrink-0 mt-0.5" />
                  )}
                  <p className="text-sm text-[var(--kl-text)]">{current.explanation}</p>
                </div>
                <button
                  onClick={handleNext}
                  className="px-4 py-2 rounded-lg text-sm font-semibold bg-[var(--kl-primary)] text-[var(--kl-on-primary)] shrink-0"
                >
                  {idx + 1 >= round.length ? 'Sonucu Gör' : 'Sonraki Kavram'}
                </button>
              </div>
            )}
          </div>
        )
      )}
    </div>
  );
}

import { useEffect, useState } from 'react';
import { ArrowLeft, CheckCircle2, Clock, Play, RefreshCw, XCircle } from 'lucide-react';
import { ALL_QUESTION_TERMS } from '../data/questionBank';
import { shuffleArray } from '../engine/cloningEngine';
import type { BiologyTerm, MockExamSummary, MockExamTopicResult } from '../types';
import { topicMetaFor } from '../utils/topicMeta';
import { BiologicalDiagram } from './BiologicalDiagram';
import type { CustomExamConfig } from './CustomExamBuilder';

const DEFAULT_MOCK_DURATION_SEC = 180; // 3 minutes

interface MockProps {
  config?: CustomExamConfig | null;
  onComplete: (summary: MockExamSummary) => void;
  onOpenLesson: (lessonId: string) => void;
  onBack: () => void;
}

export function MockExamView({ config, onComplete, onOpenLesson, onBack }: MockProps) {
  const isTimed = config ? config.isTimed : true;
  const maxDurationSec = config ? config.durationSeconds : DEFAULT_MOCK_DURATION_SEC;
  const examTitle = config ? config.title : 'Süreli Deneme Sınavı';
  const examSubtitle = config ? config.subtitle : '10 soru · 3 dk';

  const [terms, setTerms] = useState<BiologyTerm[]>(() =>
    config ? shuffleArray(config.terms) : shuffleArray(ALL_QUESTION_TERMS).slice(0, 10),
  );
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [elapsedSec, setElapsedSec] = useState(0);
  const [summary, setSummary] = useState<MockExamSummary | null>(null);

  const finalize = (finalAnswers: Record<string, string>, finalSec: number, timedOut: boolean) => {
    let correctCount = 0;
    const wrongQuestionIds: string[] = [];
    const topicBuckets = new Map<string, { correct: number; total: number; suggestedVideoId: string }>();

    for (const term of terms) {
      const meta = topicMetaFor(term.remediation.diagramType);
      const bucket = topicBuckets.get(meta.topicName) ?? {
        correct: 0,
        total: 0,
        suggestedVideoId: meta.suggestedVideoId,
      };
      bucket.total += 1;
      const chosenId = finalAnswers[term.id];
      const isRight = term.options.some(o => o.id === chosenId && o.isCorrect);
      if (isRight) {
        correctCount += 1;
        bucket.correct += 1;
      } else {
        wrongQuestionIds.push(term.id);
      }
      topicBuckets.set(meta.topicName, bucket);
    }

    const topicResults: MockExamTopicResult[] = Array.from(topicBuckets.entries()).map(
      ([topicName, b]) => ({
        topicName,
        correct: b.correct,
        total: b.total,
        suggestedVideoId: b.suggestedVideoId,
      }),
    );

    const xpEarned = correctCount * 15;
    const out: MockExamSummary = {
      totalQuestions: terms.length,
      correctCount,
      elapsedSeconds: finalSec,
      xpEarned,
      timedOut,
      topicResults,
      wrongQuestionIds,
    };
    setSummary(out);
    onComplete(out);
  };

  useEffect(() => {
    if (summary) return;
    const timer = window.setInterval(() => {
      setElapsedSec(prev => (isTimed && prev >= maxDurationSec ? prev : prev + 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [summary, isTimed, maxDurationSec]);

  useEffect(() => {
    if (isTimed && !summary && elapsedSec >= maxDurationSec) {
      finalize(answers, maxDurationSec, true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [elapsedSec, summary, isTimed, maxDurationSec]);

  const remainingSec = Math.max(0, maxDurationSec - elapsedSec);
  const displaySec = isTimed ? remainingSec : elapsedSec;
  const mm = Math.floor(displaySec / 60);
  const ss = String(displaySec % 60).padStart(2, '0');

  if (summary) {
    const pctTotal = Math.round((summary.correctCount / Math.max(1, summary.totalQuestions)) * 100);
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6 space-y-6">
        <div className="rounded-2xl border border-[var(--kl-border)] bg-[var(--kl-card)] p-6 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[var(--kl-border)]">
            <div>
              <p className="text-xs font-semibold text-[var(--kl-primary)]">
                {summary.timedOut ? 'Süre Doldu · Sınav Karnesi' : `${examTitle} · Sınav Karnesi`}
              </p>
              <h2 className="text-2xl font-bold text-[var(--kl-text)] mt-0.5">
                {summary.correctCount} / {summary.totalQuestions} Doğru (%{pctTotal})
              </h2>
              {summary.wrongQuestionIds.length > 0 && (
                <p className="text-xs text-[var(--kl-alert)] mt-1">
                  Yanlış yaptığın {summary.wrongQuestionIds.length} soru Zayıf Noktalarım listene eklendi.
                </p>
              )}
            </div>
            <div className="text-right font-mono-num">
              <p className="text-xl font-bold text-[var(--kl-primary)]">+{summary.xpEarned} Puan</p>
              <p className="text-xs text-[var(--kl-text-muted)]">Süre: {summary.elapsedSeconds} sn</p>
            </div>
          </div>

          <div className="space-y-2.5">
            <h3 className="text-sm font-bold text-[var(--kl-text)]">Konu Bazlı Analiz</h3>
            {summary.topicResults.map(tr => {
              const pct = Math.round((tr.correct / Math.max(1, tr.total)) * 100);
              return (
                <div
                  key={tr.topicName}
                  className="p-3.5 rounded-xl bg-[var(--kl-frost)] border border-[var(--kl-border)] flex flex-wrap items-center justify-between gap-3"
                >
                  <div className="flex-1 min-w-[160px] space-y-1">
                    <p className="text-sm font-semibold text-[var(--kl-text)]">{tr.topicName}</p>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 max-w-[180px] h-1.5 rounded-full bg-[var(--kl-chamber)] overflow-hidden">
                        <div
                          className={`h-full ${tr.correct === tr.total ? 'bg-[var(--kl-success)]' : 'bg-[var(--kl-alert)]'}`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <p className="text-xs font-mono-num text-[var(--kl-text-muted)]">
                        {tr.correct}/{tr.total} doğru (%{pct})
                      </p>
                    </div>
                  </div>
                  {tr.correct < tr.total && (
                    <button
                      onClick={() => onOpenLesson(tr.suggestedVideoId)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[var(--kl-primary)] text-[var(--kl-on-primary)]"
                    >
                      <Play className="w-3.5 h-3.5" />
                      <span>Konuyu İzle</span>
                    </button>
                  )}
                </div>
              );
            })}
          </div>

          {/* Question-by-question answer review */}
          <div className="space-y-3 pt-2 border-t border-[var(--kl-border)]">
            <h3 className="text-sm font-bold text-[var(--kl-text)]">Soru Bazlı Çözüm İncelemesi</h3>
            <div className="space-y-2.5">
              {terms.map((t, i) => {
                const chosenId = answers[t.id];
                const chosenOpt = t.options.find(o => o.id === chosenId);
                const correctOpt = t.options.find(o => o.isCorrect);
                const ok = !!chosenOpt?.isCorrect;
                const meta = topicMetaFor(t.remediation.diagramType);
                return (
                  <div
                    key={t.id}
                    className={`rounded-xl border p-4 space-y-2 ${
                      ok
                        ? 'border-[var(--kl-success)]/35 bg-[var(--kl-frost)]/60'
                        : 'border-[var(--kl-alert)]/40 bg-[var(--kl-frost)]'
                    }`}
                  >
                    <div className="flex items-start gap-2.5">
                      {ok ? (
                        <CheckCircle2 className="w-4 h-4 text-[var(--kl-success)] shrink-0 mt-0.5" />
                      ) : (
                        <XCircle className="w-4 h-4 text-[var(--kl-alert)] shrink-0 mt-0.5" />
                      )}
                      <div className="space-y-1 flex-1">
                        <p className="text-[11px] text-[var(--kl-text-muted)]">
                          Soru {i + 1} · {meta.topicName}
                        </p>
                        <p className="text-sm font-semibold text-[var(--kl-text)]">{t.question}</p>
                        {!ok && (
                          <p className="text-xs text-[var(--kl-alert)]">
                            Senin cevabın: {chosenOpt?.label ?? 'Boş bırakıldı'}
                          </p>
                        )}
                        <p className="text-xs font-semibold text-[var(--kl-success)]">
                          Doğru cevap: {correctOpt?.label}
                        </p>
                        <p className="text-xs text-[var(--kl-text-muted)] leading-relaxed">
                          {t.remediation.summary}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap justify-between gap-3 pt-2 border-t border-[var(--kl-border)]">
            <button
              onClick={onBack}
              className="px-4 py-2 rounded-lg text-sm font-medium border border-[var(--kl-border)] text-[var(--kl-text)]"
            >
              Ana Sayfaya Dön
            </button>
            <button
              onClick={() => {
                setTerms(
                  config
                    ? shuffleArray(config.terms)
                    : shuffleArray(ALL_QUESTION_TERMS).slice(0, 10),
                );
                setIdx(0);
                setAnswers({});
                setElapsedSec(0);
                setSummary(null);
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold bg-[var(--kl-primary)] text-[var(--kl-on-primary)]"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Aynı Ayarla Tekrar Çöz</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  const term = terms[idx];
  const currentMeta = topicMetaFor(term.remediation.diagramType);
  const handleSelect = (optId: string) => {
    const nextAnswers = { ...answers, [term.id]: optId };
    setAnswers(nextAnswers);
    if (idx + 1 >= terms.length) {
      finalize(nextAnswers, elapsedSec, false);
    } else {
      setIdx(i => i + 1);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[var(--kl-border)] bg-[var(--kl-card)] text-xs font-semibold text-[var(--kl-text)]"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Çıkış</span>
        </button>
        <div className="flex items-center gap-3 text-xs font-mono-num">
          <span className="text-[var(--kl-text-muted)]">
            {examSubtitle} · Soru {idx + 1}/{terms.length}
          </span>
          <span
            className={`inline-flex items-center gap-1 font-bold ${
              isTimed && remainingSec <= 30 ? 'text-[var(--kl-alert)]' : 'text-[var(--kl-primary)]'
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            {mm}:{ss}
          </span>
        </div>
      </div>

      <div className="w-full h-2 rounded-full bg-[var(--kl-chamber)] overflow-hidden">
        <div
          className="h-full bg-[var(--kl-primary)] transition-all"
          style={{ width: `${((idx + 1) / terms.length) * 100}%` }}
        />
      </div>

      <div className="rounded-2xl border border-[var(--kl-border)] bg-[var(--kl-card)] p-5 sm:p-6 space-y-5">
        <div className="space-y-1">
          <p className="text-xs font-semibold text-[var(--kl-primary)]">
            {currentMeta.topicName} · {term.subtitle}
          </p>
          <h2 className="text-lg sm:text-xl font-bold text-[var(--kl-text)] leading-snug">
            {term.question}
          </h2>
        </div>
        <BiologicalDiagram diagramType={term.remediation.diagramType} height={150} />
        <div className="space-y-2.5">
          {term.options.map((opt, i) => (
            <button
              key={opt.id}
              onClick={() => handleSelect(opt.id)}
              className="w-full text-left p-4 rounded-xl border border-[var(--kl-border)] bg-[var(--kl-frost)]/60 hover:bg-[var(--kl-frost)] text-sm font-medium text-[var(--kl-text)] flex items-start gap-3 transition-colors"
            >
              <span className="w-6 h-6 rounded-md bg-[var(--kl-card)] border border-[var(--kl-border)] text-xs font-bold flex items-center justify-center shrink-0">
                {['A', 'B', 'C', 'D', 'E'][i] ?? i + 1}
              </span>
              <span>{opt.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

interface WeakProps {
  weakQuestionIds: string[];
  filterTopicName?: string | null;
  onCleared: (questionId: string) => void;
  onOpenLesson?: (lessonId: string) => void;
  onBack: () => void;
}

export function WeakSpotsQuizView({
  weakQuestionIds,
  filterTopicName = null,
  onCleared,
  onOpenLesson,
  onBack,
}: WeakProps) {
  const [pool] = useState<BiologyTerm[]>(() =>
    ALL_QUESTION_TERMS.filter(t => {
      if (!weakQuestionIds.includes(t.id)) return false;
      if (filterTopicName && topicMetaFor(t.remediation.diagramType).topicName !== filterTopicName) {
        return false;
      }
      return true;
    }),
  );
  const [idx, setIdx] = useState(0);
  const [cleared, setCleared] = useState(0);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  if (pool.length === 0 || idx >= pool.length) {
    return (
      <div className="max-w-lg mx-auto px-4 py-16 text-center space-y-4">
        <CheckCircle2 className="w-10 h-10 mx-auto text-[var(--kl-success)]" />
        <h2 className="text-2xl font-bold text-[var(--kl-text)]">
          {pool.length === 0 ? 'Zayıf Nokta Listen Tertemiz!' : 'Tekrar Tamamlandı!'}
        </h2>
        <p className="text-sm text-[var(--kl-text-muted)]">
          {pool.length === 0
            ? filterTopicName
              ? `"${filterTopicName}" konusunda tekrar bekleyen soru yok.`
              : 'Yanlış yaptığınız sorular burada toplanır. Şu an tekrar edilecek soru yok.'
            : `${cleared} soruyu düzelterek toplam +${cleared * 15} Puan kazandın.`}
        </p>
        <button
          onClick={onBack}
          className="px-5 py-2.5 rounded-lg text-sm font-semibold bg-[var(--kl-primary)] text-[var(--kl-on-primary)]"
        >
          Ana Sayfaya Dön
        </button>
      </div>
    );
  }

  const term = pool[idx];
  const meta = topicMetaFor(term.remediation.diagramType);

  const handleAnswer = (optId: string) => {
    if (feedback) return;
    const opt = term.options.find(o => o.id === optId);
    if (!opt) return;
    if (opt.isCorrect) {
      setCleared(c => c + 1);
      onCleared(term.id);
    }
    setFeedback({ ok: opt.isCorrect, text: opt.quickFeedback });
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[var(--kl-border)] bg-[var(--kl-card)] text-xs font-semibold text-[var(--kl-text)]"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Ana Sayfa</span>
        </button>
        <span className="text-xs font-mono-num text-[var(--kl-text-muted)]">
          {filterTopicName ? `${filterTopicName} · ` : ''}Zayıf Nokta {idx + 1}/{pool.length} · Temizlenen: {cleared}
        </span>
      </div>

      <div className="rounded-2xl border border-[var(--kl-border)] bg-[var(--kl-card)] p-5 sm:p-6 space-y-5">
        <div className="space-y-1">
          <p className="text-xs font-semibold text-[var(--kl-primary)]">{meta.topicName}</p>
          <h2 className="text-lg sm:text-xl font-bold text-[var(--kl-text)]">{term.question}</h2>
        </div>
        <BiologicalDiagram diagramType={term.remediation.diagramType} height={150} />
        <div className="space-y-2.5">
          {term.options.map((opt, i) => (
            <button
              key={opt.id}
              onClick={() => handleAnswer(opt.id)}
              disabled={!!feedback}
              className="w-full text-left p-4 rounded-xl border border-[var(--kl-border)] bg-[var(--kl-frost)]/60 hover:bg-[var(--kl-frost)] text-sm font-medium text-[var(--kl-text)] flex items-start gap-3"
            >
              <span className="w-6 h-6 rounded-md bg-[var(--kl-card)] border border-[var(--kl-border)] text-xs font-bold flex items-center justify-center shrink-0">
                {['A', 'B', 'C', 'D', 'E'][i] ?? i + 1}
              </span>
              <span>{opt.label}</span>
            </button>
          ))}
        </div>

        {feedback && (
          <div className="rounded-xl p-4 bg-[var(--kl-frost)] border border-[var(--kl-border)] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start gap-2.5">
              {feedback.ok ? (
                <CheckCircle2 className="w-5 h-5 text-[var(--kl-success)] shrink-0 mt-0.5" />
              ) : (
                <XCircle className="w-5 h-5 text-[var(--kl-alert)] shrink-0 mt-0.5" />
              )}
              <div className="space-y-1">
                <p className="text-sm text-[var(--kl-text)]">
                  {feedback.ok ? `Doğru! +15 Puan · ${feedback.text}` : feedback.text}
                </p>
                {!feedback.ok && onOpenLesson && (
                  <button
                    onClick={() => onOpenLesson(meta.suggestedVideoId)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--kl-primary)] hover:underline"
                  >
                    <Play className="w-3 h-3" />
                    <span>{meta.topicName} dersini izle</span>
                  </button>
                )}
              </div>
            </div>
            <button
              onClick={() => {
                setFeedback(null);
                setIdx(i => i + 1);
              }}
              className="px-4 py-2 rounded-lg text-sm font-semibold bg-[var(--kl-primary)] text-[var(--kl-on-primary)] shrink-0"
            >
              {idx + 1 >= pool.length ? 'Bitir' : 'Sonraki'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

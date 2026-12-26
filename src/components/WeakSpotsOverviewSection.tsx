import { useMemo } from 'react';
import { CheckCircle2, Play, Target } from 'lucide-react';
import { ALL_QUESTION_TERMS } from '../data/questionBank';
import { topicMetaFor } from '../utils/topicMeta';

interface WeakTopicGroup {
  topicName: string;
  mainTopicLabel: string;
  suggestedVideoId: string;
  questionIds: string[];
  totalInBank: number;
}

interface Props {
  weakQuestionIds: string[];
  onPracticeAll: () => void;
  onPracticeTopic: (topicName: string) => void;
  onOpenLesson: (lessonId: string) => void;
  onStartCustomExam: () => void;
}

export function WeakSpotsOverviewSection({
  weakQuestionIds,
  onPracticeAll,
  onPracticeTopic,
  onOpenLesson,
  onStartCustomExam,
}: Props) {
  const { groups, totalWeak } = useMemo(() => {
    const bankCounts = new Map<string, number>();
    for (const term of ALL_QUESTION_TERMS) {
      const name = topicMetaFor(term.remediation.diagramType).topicName;
      bankCounts.set(name, (bankCounts.get(name) ?? 0) + 1);
    }

    const weakSet = new Set(weakQuestionIds);
    const map = new Map<string, WeakTopicGroup>();
    let count = 0;

    for (const term of ALL_QUESTION_TERMS) {
      if (!weakSet.has(term.id)) continue;
      count += 1;
      const meta = topicMetaFor(term.remediation.diagramType);
      const existing = map.get(meta.topicName);
      if (existing) {
        existing.questionIds.push(term.id);
      } else {
        map.set(meta.topicName, {
          topicName: meta.topicName,
          mainTopicLabel: meta.mainTopicLabel,
          suggestedVideoId: meta.suggestedVideoId,
          questionIds: [term.id],
          totalInBank: bankCounts.get(meta.topicName) ?? 1,
        });
      }
    }

    const sorted = Array.from(map.values()).sort(
      (a, b) => b.questionIds.length - a.questionIds.length,
    );
    return { groups: sorted, totalWeak: count };
  }, [weakQuestionIds]);

  return (
    <section id="zayif-noktalar" className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-2xl font-bold text-[var(--kl-text)]">Zayıf Noktalarım & Eksik Konular</h2>
          <p className="text-sm text-[var(--kl-text-muted)]">
            Sınavlarda ve simülasyonda yanlış yaptığın sorular konu bazında burada toplanır; her doğru tekrar +15 Puan kazandırır.
          </p>
        </div>
        {totalWeak > 0 && (
          <button
            type="button"
            onClick={onPracticeAll}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-[var(--kl-primary)] text-[var(--kl-on-primary)] hover:opacity-90 transition-opacity whitespace-nowrap"
          >
            <Target className="w-4 h-4" />
            <span>Tüm Eksikleri Tekrar Et ({totalWeak})</span>
          </button>
        )}
      </div>

      {totalWeak === 0 ? (
        <div className="rounded-2xl border border-[var(--kl-border)] bg-[var(--kl-card)] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-xl bg-[var(--kl-primary-container)] text-[var(--kl-success)] flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <h3 className="text-lg font-bold text-[var(--kl-text)]">
                Şu an eksik konun bulunmuyor
              </h3>
              <p className="text-sm text-[var(--kl-text-muted)] max-w-xl">
                Özel sınav, süreli deneme veya klonlama simülasyonu çözdüğünde yanlış yaptığın sorular konularına göre burada otomatik listelenir.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onStartCustomExam}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold border border-[var(--kl-border)] bg-[var(--kl-frost)] text-[var(--kl-text)] hover:opacity-90 whitespace-nowrap shrink-0"
          >
            <Target className="w-4 h-4 text-[var(--kl-primary)]" />
            <span>Sınav Hazırla ve Kendini Ölç</span>
          </button>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {groups.map(g => {
            const pct = Math.min(100, Math.round((g.questionIds.length / Math.max(1, g.totalInBank)) * 100));
            return (
              <div
                key={g.topicName}
                className="rounded-2xl border border-[var(--kl-alert)]/35 bg-[var(--kl-card)] p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-0.5 min-w-0">
                      <p className="text-[11px] font-medium text-[var(--kl-text-muted)]">
                        {g.mainTopicLabel}
                      </p>
                      <h3 className="text-base font-bold text-[var(--kl-text)] truncate">
                        {g.topicName}
                      </h3>
                    </div>
                    <span className="text-xs font-mono-num font-bold text-[var(--kl-alert)] whitespace-nowrap shrink-0">
                      {g.questionIds.length} eksik soru
                    </span>
                  </div>

                  <div className="space-y-1">
                    <div className="w-full h-2 rounded-full bg-[var(--kl-chamber)] overflow-hidden">
                      <div
                        className="h-full bg-[var(--kl-alert)] transition-all"
                        style={{ width: `${Math.max(8, pct)}%` }}
                      />
                    </div>
                    <p className="text-[11px] text-[var(--kl-text-muted)] font-mono-num">
                      Bu konudaki {g.totalInBank} sorudan {g.questionIds.length} tanesi tekrar bekliyor
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[var(--kl-border)]">
                  <button
                    type="button"
                    onClick={() => onPracticeTopic(g.topicName)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-[var(--kl-primary)] text-[var(--kl-on-primary)] hover:opacity-90 whitespace-nowrap"
                  >
                    <Target className="w-3.5 h-3.5" />
                    <span>Soruları Çöz</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenLesson(g.suggestedVideoId)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold border border-[var(--kl-border)] bg-[var(--kl-frost)] text-[var(--kl-text)] hover:opacity-90 whitespace-nowrap"
                  >
                    <Play className="w-3.5 h-3.5 text-[var(--kl-primary)]" />
                    <span>Dersi İzle</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}

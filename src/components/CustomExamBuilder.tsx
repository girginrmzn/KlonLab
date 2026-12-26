import { useMemo, useState } from 'react';
import { Clock, Play, Shuffle, SlidersHorizontal } from 'lucide-react';
import { ALL_QUESTION_TERMS } from '../data/questionBank';
import { shuffleArray } from '../engine/cloningEngine';
import type { BiologyTerm, QuestionDifficulty } from '../types';
import type { MainTopicId } from '../utils/topicMeta';
import { MAIN_TOPICS, SUB_TOPICS, topicMetaFor } from '../utils/topicMeta';

export type DifficultyChoice = 'ALL' | QuestionDifficulty;

export interface CustomExamConfig {
  title: string;
  subtitle: string;
  terms: BiologyTerm[];
  isTimed: boolean;
  durationSeconds: number;
}

interface Props {
  onStartExam: (config: CustomExamConfig) => void;
}

const DIFFICULTY_CHOICES: {
  key: DifficultyChoice;
  label: string;
  hint: string;
}[] = [
  { key: 'ALL', label: 'Karma', hint: 'Tüm seviyeler' },
  { key: 'EASY', label: 'Kolay', hint: 'Temel kavramlar' },
  { key: 'MEDIUM', label: 'Orta', hint: 'Süreç & mantık' },
  { key: 'HARD', label: 'Zor', hint: 'Senaryo & analiz' },
  { key: 'TRUE_FALSE', label: 'Doğru / Yanlış', hint: 'Hızlı kontrol' },
];

const COUNT_CHOICES = [5, 10, 15, 20, -1] as const; // -1 = Tümü

export function CustomExamBuilder({ onStartExam }: Props) {
  const [mainTopic, setMainTopic] = useState<'ALL' | MainTopicId>('ALL');
  const [subTopic, setSubTopic] = useState<'ALL' | string>('ALL');
  const [difficulty, setDifficulty] = useState<DifficultyChoice>('ALL');
  const [questionCount, setQuestionCount] = useState<number>(10);
  const [isTimed, setIsTimed] = useState<boolean>(true);

  const enrichedTerms = useMemo(
    () =>
      ALL_QUESTION_TERMS.map(term => ({
        term,
        meta: topicMetaFor(term.remediation.diagramType),
      })),
    [],
  );

  const visibleSubTopics = useMemo(() => {
    if (mainTopic === 'ALL') return SUB_TOPICS;
    return SUB_TOPICS.filter(st => st.mainTopicId === mainTopic);
  }, [mainTopic]);

  const handleSelectMainTopic = (next: 'ALL' | MainTopicId) => {
    setMainTopic(next);
    setSubTopic('ALL');
  };

  // Pool filtered by topic only (for showing live counts on each of the 5 difficulty options)
  const topicFiltered = useMemo(() => {
    return enrichedTerms.filter(({ meta }) => {
      if (mainTopic !== 'ALL' && meta.mainTopicId !== mainTopic) return false;
      if (subTopic !== 'ALL' && meta.topicName !== subTopic) return false;
      return true;
    });
  }, [enrichedTerms, mainTopic, subTopic]);

  const difficultyCounts = useMemo(() => {
    const counts: Record<DifficultyChoice, number> = {
      ALL: topicFiltered.length,
      EASY: 0,
      MEDIUM: 0,
      HARD: 0,
      TRUE_FALSE: 0,
    };
    for (const item of topicFiltered) {
      counts[item.term.difficulty] += 1;
    }
    return counts;
  }, [topicFiltered]);

  const matchingPool = useMemo(() => {
    return topicFiltered
      .filter(({ term }) => difficulty === 'ALL' || term.difficulty === difficulty)
      .map(({ term }) => term);
  }, [topicFiltered, difficulty]);

  const effectiveCount =
    questionCount === -1 ? matchingPool.length : Math.min(questionCount, matchingPool.length);

  const selectedTopicLabel =
    subTopic !== 'ALL'
      ? subTopic
      : mainTopic !== 'ALL'
        ? MAIN_TOPICS.find(m => m.id === mainTopic)?.label ?? 'Seçili Konu'
        : 'Tüm Konular';

  const selectedDiffLabel =
    DIFFICULTY_CHOICES.find(d => d.key === difficulty)?.label ?? 'Karma';

  const handleBuildAndStart = () => {
    if (matchingPool.length === 0) return;
    const picked = shuffleArray(matchingPool).slice(0, effectiveCount);
    const durationSeconds = Math.max(60, picked.length * 20);
    onStartExam({
      title: `Özel Sınav · ${selectedTopicLabel}`,
      subtitle: `${selectedDiffLabel} · ${picked.length} soru${isTimed ? ` · ${Math.ceil(durationSeconds / 60)} dk` : ' · Süresiz'}`,
      terms: picked,
      isTimed,
      durationSeconds,
    });
  };

  return (
    <section id="soru-bankasi" className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-2xl font-bold text-[var(--kl-text)]">Kişisel Sınav Hazırlayıcı</h2>
          <p className="text-sm text-[var(--kl-text-muted)]">
            60 soruluk havuzdan ana konu, alt konu ve 5 zorluk seçeneğiyle sana özel sınav oluştur.
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 text-xs font-mono-num text-[var(--kl-text-muted)]">
          <SlidersHorizontal className="w-3.5 h-3.5 text-[var(--kl-primary)]" />
          Uygun soru: <strong className="text-[var(--kl-text)]">{matchingPool.length}</strong> / {ALL_QUESTION_TERMS.length}
        </span>
      </div>

      <div className="rounded-2xl border border-[var(--kl-border)] bg-[var(--kl-card)] p-5 sm:p-6 space-y-6">
        {/* Step 1: Main Topic */}
        <div className="space-y-2.5">
          <p className="text-xs font-semibold text-[var(--kl-text-muted)]">
            1. Ana Konu Seç
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            <button
              type="button"
              onClick={() => handleSelectMainTopic('ALL')}
              className={`text-left p-3.5 rounded-xl border transition-all ${
                mainTopic === 'ALL'
                  ? 'border-[var(--kl-primary)] bg-[var(--kl-primary-container)]/50'
                  : 'border-[var(--kl-border)] bg-[var(--kl-frost)]/60 hover:bg-[var(--kl-frost)]'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-bold text-[var(--kl-text)]">Tüm Ana Konular</span>
                <span className="text-xs font-mono-num text-[var(--kl-primary)] font-semibold">
                  {ALL_QUESTION_TERMS.length}
                </span>
              </div>
              <p className="text-[11px] text-[var(--kl-text-muted)] mt-0.5">
                Genel tekrar ve karma deneme
              </p>
            </button>
            {MAIN_TOPICS.map(mt => {
              const count = enrichedTerms.filter(e => e.meta.mainTopicId === mt.id).length;
              const active = mainTopic === mt.id;
              return (
                <button
                  key={mt.id}
                  type="button"
                  onClick={() => handleSelectMainTopic(mt.id)}
                  className={`text-left p-3.5 rounded-xl border transition-all ${
                    active
                      ? 'border-[var(--kl-primary)] bg-[var(--kl-primary-container)]/50'
                      : 'border-[var(--kl-border)] bg-[var(--kl-frost)]/60 hover:bg-[var(--kl-frost)]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-bold text-[var(--kl-text)] truncate">{mt.label}</span>
                    <span className="text-xs font-mono-num text-[var(--kl-primary)] font-semibold shrink-0">
                      {count}
                    </span>
                  </div>
                  <p className="text-[11px] text-[var(--kl-text-muted)] mt-0.5 line-clamp-1">
                    {mt.description}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 2: Sub Topic */}
        <div className="space-y-2.5">
          <p className="text-xs font-semibold text-[var(--kl-text-muted)]">
            2. Konu / Alt Konu Daralt
          </p>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSubTopic('ALL')}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap ${
                subTopic === 'ALL'
                  ? 'border-[var(--kl-primary)] bg-[var(--kl-primary)] text-[var(--kl-on-primary)]'
                  : 'border-[var(--kl-border)] bg-[var(--kl-frost)] text-[var(--kl-text)] hover:opacity-90'
              }`}
            >
              Tümü ({enrichedTerms.filter(e => mainTopic === 'ALL' || e.meta.mainTopicId === mainTopic).length})
            </button>
            {visibleSubTopics.map(st => {
              const count = enrichedTerms.filter(e => e.meta.topicName === st.topicName).length;
              const active = subTopic === st.topicName;
              return (
                <button
                  key={st.topicName}
                  type="button"
                  onClick={() => setSubTopic(st.topicName)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap ${
                    active
                      ? 'border-[var(--kl-primary)] bg-[var(--kl-primary)] text-[var(--kl-on-primary)]'
                      : 'border-[var(--kl-border)] bg-[var(--kl-frost)] text-[var(--kl-text)] hover:opacity-90'
                  }`}
                >
                  {st.topicName} ({count})
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 3: 5-Option Difficulty */}
        <div className="space-y-2.5">
          <p className="text-xs font-semibold text-[var(--kl-text-muted)]">
            3. Zorluk Seviyesi (5 Seçenek)
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
            {DIFFICULTY_CHOICES.map(dc => {
              const count = difficultyCounts[dc.key];
              const active = difficulty === dc.key;
              const disabled = count === 0;
              return (
                <button
                  key={dc.key}
                  type="button"
                  disabled={disabled}
                  onClick={() => setDifficulty(dc.key)}
                  className={`text-left p-3 rounded-xl border transition-all disabled:opacity-40 ${
                    active
                      ? 'border-[var(--kl-primary)] bg-[var(--kl-primary-container)]/60 ring-1 ring-[var(--kl-primary)]'
                      : 'border-[var(--kl-border)] bg-[var(--kl-frost)]/60 hover:bg-[var(--kl-frost)]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1.5">
                    <span className="text-xs sm:text-sm font-bold text-[var(--kl-text)]">
                      {dc.label}
                    </span>
                    <span className="text-xs font-mono-num font-bold text-[var(--kl-primary)]">
                      {count}
                    </span>
                  </div>
                  <p className="text-[11px] text-[var(--kl-text-muted)] mt-0.5">{dc.hint}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 4: Count + Timer + Launch */}
        <div className="pt-4 border-t border-[var(--kl-border)] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-[var(--kl-text-muted)]">Soru Sayısı:</span>
              <div className="flex items-center gap-1 p-1 rounded-lg bg-[var(--kl-frost)] border border-[var(--kl-border)]">
                {COUNT_CHOICES.map(cnt => {
                  const active = questionCount === cnt;
                  const label = cnt === -1 ? 'Tümü' : String(cnt);
                  const unavailable = cnt !== -1 && matchingPool.length < cnt && matchingPool.length > 0;
                  return (
                    <button
                      key={cnt}
                      type="button"
                      onClick={() => setQuestionCount(cnt)}
                      className={`px-2.5 py-1 rounded-md text-xs font-mono-num font-semibold transition-colors whitespace-nowrap ${
                        active
                          ? 'bg-[var(--kl-card)] text-[var(--kl-primary)] shadow-sm'
                          : unavailable
                            ? 'text-[var(--kl-text-muted)]/60'
                            : 'text-[var(--kl-text-muted)] hover:text-[var(--kl-text)]'
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsTimed(prev => !prev)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap ${
                isTimed
                  ? 'border-[var(--kl-primary)]/50 bg-[var(--kl-primary-container)]/40 text-[var(--kl-primary)]'
                  : 'border-[var(--kl-border)] bg-[var(--kl-frost)] text-[var(--kl-text-muted)]'
              }`}
            >
              <Clock className="w-3.5 h-3.5" />
              <span>{isTimed ? `Süreli (${Math.max(1, Math.ceil((effectiveCount * 20) / 60))} dk)` : 'Süresiz'}</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="text-xs text-[var(--kl-text-muted)]">
              <strong className="text-[var(--kl-text)]">{selectedTopicLabel}</strong> · {selectedDiffLabel} ·{' '}
              <strong className="font-mono-num text-[var(--kl-primary)]">{effectiveCount} soru</strong>
            </div>
            <button
              type="button"
              onClick={handleBuildAndStart}
              disabled={effectiveCount === 0}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold bg-[var(--kl-primary)] text-[var(--kl-on-primary)] hover:opacity-90 transition-opacity disabled:opacity-40 whitespace-nowrap"
            >
              {effectiveCount === 0 ? (
                <Shuffle className="w-4 h-4" />
              ) : (
                <Play className="w-4 h-4 fill-current" />
              )}
              <span>Sınavı Hazırla ve Başlat</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

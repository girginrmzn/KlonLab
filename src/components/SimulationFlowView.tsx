import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  FlaskConical,
  Play,
  RefreshCw,
  ShieldAlert,
  XCircle,
} from 'lucide-react';
import { simpleGuideFor } from '../data/videoLibrary';
import {
  buildRandomizedGateTerms,
  buildRandomizedStages,
  computeFinalResult,
  evaluateStage,
} from '../engine/cloningEngine';
import type {
  BiologyTerm,
  CloningStage,
  DecisionRecord,
  GamificationProfile,
  RunGamificationReward,
  SimulationResult,
  StageChoiceOption,
  StageOutcome,
} from '../types';
import {
  CLONING_OUTCOME_META,
  QUESTION_DIFFICULTY_LABELS,
  QUESTION_FORMAT_LABELS,
} from '../types';
import { BiologicalDiagram } from './BiologicalDiagram';

type SimSubPhase =
  | { kind: 'TermQuestion'; index: number }
  | { kind: 'TermRemediation'; index: number }
  | { kind: 'StageHub' }
  | { kind: 'StagePlay'; stageIdx: number; stepIdx: number }
  | { kind: 'StageResolution'; stageIdx: number }
  | { kind: 'GestationWait' }
  | { kind: 'FinalReport' };

interface Props {
  profile: GamificationProfile;
  skipGateInitially?: boolean;
  onRecordWrongQuestion: (questionId: string) => void;
  onFinishRun: (
    result: SimulationResult,
    firstTryCorrectCount: number,
    remediatedCount: number,
    askedQuestionIds: string[],
  ) => RunGamificationReward;
  onOpenLessonForDiagram: (diagramType: BiologyTerm['remediation']['diagramType']) => void;
  onExit: () => void;
}

export function SimulationFlowView({
  profile,
  skipGateInitially = false,
  onRecordWrongQuestion,
  onFinishRun,
  onOpenLessonForDiagram,
  onExit,
}: Props) {
  const [gateTerms, setGateTerms] = useState<BiologyTerm[]>(() =>
    buildRandomizedGateTerms(
      new Set(profile.seenQuestionIdsToday),
      new Set(profile.lastRunQuestionIds),
    ),
  );
  const [stages, setStages] = useState<CloningStage[]>(() => buildRandomizedStages());
  const [subPhase, setSubPhase] = useState<SimSubPhase>(
    skipGateInitially ? { kind: 'StageHub' } : { kind: 'TermQuestion', index: 0 },
  );

  // Knowledge gate state
  const [knowledgeScore, setKnowledgeScore] = useState(skipGateInitially ? 375 : 0);
  const [firstTryCorrect, setFirstTryCorrect] = useState(0);
  const [attempts, setAttempts] = useState<Record<string, number>>({});
  const [remediatedIds, setRemediatedIds] = useState<string[]>([]);
  const [selectedOptId, setSelectedOptId] = useState<string | null>(null);
  const [wrongNotice, setWrongNotice] = useState<string | null>(null);

  // Lab stages state
  const [currentStageSelections, setCurrentStageSelections] = useState<Record<string, StageChoiceOption>>({});
  const [stageOutcomes, setStageOutcomes] = useState<StageOutcome[]>([]);
  const [finalResult, setFinalResult] = useState<SimulationResult | null>(null);
  const [lastReward, setLastReward] = useState<RunGamificationReward | null>(null);
  const [gestationPct, setGestationPct] = useState(0);

  // Gestation transition timer (pure state updates — never call parent setState inside updater)
  useEffect(() => {
    if (subPhase.kind !== 'GestationWait') return;
    let pct = 0;
    let finished = false;
    setGestationPct(0);
    const interval = window.setInterval(() => {
      if (finished) return;
      pct = Math.min(100, pct + 4);
      setGestationPct(pct);
      if (pct >= 100) {
        finished = true;
        window.clearInterval(interval);
        const result = computeFinalResult(knowledgeScore, stageOutcomes);
        const reward = onFinishRun(
          result,
          firstTryCorrect,
          remediatedIds.length,
          gateTerms.map(t => t.id),
        );
        setFinalResult(result);
        setLastReward(reward);
        setSubPhase({ kind: 'FinalReport' });
      }
    }, 120);
    return () => {
      finished = true;
      window.clearInterval(interval);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [subPhase.kind]);

  const restartRun = (skipGate = false) => {
    setGateTerms(
      buildRandomizedGateTerms(
        new Set(profile.seenQuestionIdsToday),
        new Set(profile.lastRunQuestionIds),
      ),
    );
    setStages(buildRandomizedStages());
    setKnowledgeScore(skipGate ? 375 : 0);
    setFirstTryCorrect(0);
    setAttempts({});
    setRemediatedIds([]);
    setSelectedOptId(null);
    setWrongNotice(null);
    setCurrentStageSelections({});
    setStageOutcomes([]);
    setFinalResult(null);
    setLastReward(null);
    setSubPhase(skipGate ? { kind: 'StageHub' } : { kind: 'TermQuestion', index: 0 });
  };

  // --- TERM QUESTION ---
  if (subPhase.kind === 'TermQuestion') {
    const term = gateTerms[subPhase.index];
    const handleSubmit = () => {
      if (!selectedOptId) return;
      const opt = term.options.find(o => o.id === selectedOptId);
      if (!opt) return;
      const prevAttempts = attempts[term.id] ?? 0;
      const nextAttempts = prevAttempts + 1;
      setAttempts(a => ({ ...a, [term.id]: nextAttempts }));

      if (opt.isCorrect) {
        const isFirst = prevAttempts === 0;
        const pts = isFirst ? term.masteryPointsFirstTry : term.masteryPointsAfterLearning;
        setKnowledgeScore(s => Math.min(500, s + pts));
        if (isFirst) setFirstTryCorrect(c => c + 1);
        setSelectedOptId(null);
        setWrongNotice(null);
        if (subPhase.index + 1 < gateTerms.length) {
          setSubPhase({ kind: 'TermQuestion', index: subPhase.index + 1 });
        } else {
          setSubPhase({ kind: 'StageHub' });
        }
      } else {
        onRecordWrongQuestion(term.id);
        setWrongNotice(opt.quickFeedback);
        setRemediatedIds(ids => (ids.includes(term.id) ? ids : [...ids, term.id]));
        setSubPhase({ kind: 'TermRemediation', index: subPhase.index });
      }
    };

    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6 space-y-5">
        <div className="flex items-center justify-between gap-3">
          <button
            onClick={onExit}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[var(--kl-border)] bg-[var(--kl-card)] text-xs font-semibold text-[var(--kl-text)]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Ana Sayfa</span>
          </button>
          <div className="text-xs font-mono-num text-[var(--kl-text-muted)]">
            <span>Bilgi Kapısı {subPhase.index + 1}/{gateTerms.length}</span>
            <span className="mx-1.5">·</span>
            <span className="font-bold text-[var(--kl-primary)]">{knowledgeScore} / 500 Puan</span>
          </div>
        </div>

        {/* Progress bar */}
        <div className="w-full h-2 rounded-full bg-[var(--kl-chamber)] overflow-hidden">
          <div
            className="h-full bg-[var(--kl-primary)] transition-all"
            style={{ width: `${((subPhase.index + 1) / gateTerms.length) * 100}%` }}
          />
        </div>

        <div className="rounded-2xl border border-[var(--kl-border)] bg-[var(--kl-card)] p-5 sm:p-6 space-y-5">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--kl-text-muted)]">
              <span>{QUESTION_DIFFICULTY_LABELS[term.difficulty]}</span>
              <span aria-hidden="true">·</span>
              <span>{QUESTION_FORMAT_LABELS[term.questionFormat]}</span>
              <span aria-hidden="true">·</span>
              <span>{term.subtitle}</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-[var(--kl-text)] leading-snug">
              {term.question}
            </h2>
          </div>

          <BiologicalDiagram diagramType={term.remediation.diagramType} height={175} />

          <div className="space-y-2.5">
            {term.options.map((opt, idx) => {
              const letter = ['A', 'B', 'C', 'D', 'E'][idx] ?? String(idx + 1);
              const selected = selectedOptId === opt.id;
              return (
                <button
                  key={opt.id}
                  onClick={() => setSelectedOptId(opt.id)}
                  className={`w-full text-left p-4 rounded-xl border transition-all flex items-start gap-3 ${
                    selected
                      ? 'border-[var(--kl-primary)] bg-[var(--kl-primary-container)]/55 text-[var(--kl-text)]'
                      : 'border-[var(--kl-border)] bg-[var(--kl-frost)]/60 text-[var(--kl-text)] hover:bg-[var(--kl-frost)]'
                  }`}
                >
                  <span
                    className={`w-7 h-7 rounded-lg shrink-0 flex items-center justify-center text-xs font-bold ${
                      selected
                        ? 'bg-[var(--kl-primary)] text-[var(--kl-on-primary)]'
                        : 'bg-[var(--kl-card)] text-[var(--kl-text-muted)] border border-[var(--kl-border)]'
                    }`}
                  >
                    {letter}
                  </span>
                  <span className="text-sm font-medium leading-relaxed pt-0.5">{opt.label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between pt-2">
            <button
              onClick={() => setSubPhase({ kind: 'StageHub' })}
              className="text-xs font-medium text-[var(--kl-text-muted)] hover:text-[var(--kl-text)]"
            >
              Doğrudan Laboratuvara Geç
            </button>
            <button
              onClick={handleSubmit}
              disabled={!selectedOptId}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-[var(--kl-primary)] text-[var(--kl-on-primary)] disabled:opacity-40"
            >
              <span>Cevabı Onayla</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  // --- TERM REMEDIATION ---
  if (subPhase.kind === 'TermRemediation') {
    const term = gateTerms[subPhase.index];
    const simpleGuide = simpleGuideFor(term.remediation.diagramType);
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6 space-y-5">
        <div className="rounded-2xl border border-[var(--kl-alert)]/40 bg-[var(--kl-card)] p-6 space-y-5">
          <div className="flex items-start gap-3">
            <XCircle className="w-6 h-6 text-[var(--kl-alert)] shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="text-xs font-semibold text-[var(--kl-alert)]">Öğrenme Kartı · Tekrar Deneyebilirsin</p>
              <h2 className="text-xl font-bold text-[var(--kl-text)]">{term.remediation.title}</h2>
              {wrongNotice && <p className="text-sm text-[var(--kl-text-muted)]">{wrongNotice}</p>}
            </div>
          </div>

          <BiologicalDiagram diagramType={term.remediation.diagramType} height={180} />

          <div className="rounded-xl bg-[var(--kl-frost)] border border-[var(--kl-border)] p-4 space-y-2.5">
            <p className="text-sm text-[var(--kl-text)] leading-relaxed">{term.remediation.summary}</p>
            <ul className="space-y-1.5 text-sm text-[var(--kl-text)] list-disc pl-5">
              {term.remediation.schematicPoints.map(pt => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
            <p className="text-xs font-medium text-[var(--kl-primary)] pt-1">
              Günlük hayat benzetmesi: {term.remediation.analogy || simpleGuide.everydayAnalogy}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              onClick={() => onOpenLessonForDiagram(term.remediation.diagramType)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold border border-[var(--kl-border)] bg-[var(--kl-frost)] text-[var(--kl-text)]"
            >
              <Play className="w-3.5 h-3.5 text-[var(--kl-primary)]" />
              <span>Sesli Dersi İzle</span>
            </button>
            <button
              onClick={() => {
                setSelectedOptId(null);
                setSubPhase({ kind: 'TermQuestion', index: subPhase.index });
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-[var(--kl-primary)] text-[var(--kl-on-primary)]"
            >
              <span>Soruyu Tekrar Dene</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  // --- STAGE HUB (4 Stages / 9 Decisions) ---
  if (subPhase.kind === 'StageHub') {
    const allDone = stageOutcomes.length >= stages.length;
    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              onClick={onExit}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[var(--kl-border)] bg-[var(--kl-card)] text-xs font-semibold text-[var(--kl-text)]"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Ana Sayfa</span>
            </button>
            <div>
              <h1 className="text-2xl font-bold text-[var(--kl-text)]">4 Aşamalı Laboratuvar Merkezi</h1>
              <p className="text-xs text-[var(--kl-text-muted)]">
                Tamamlanan: <strong className="font-mono-num text-[var(--kl-text)]">{stageOutcomes.length}/{stages.length}</strong> · Bilgi Kapısı: <strong className="font-mono-num">{knowledgeScore}/500</strong> · Doğru adımlarla maksimum %99 hayatta kalma ihtimali
              </p>
            </div>
          </div>
          {allDone && (
            <button
              onClick={() => setSubPhase({ kind: 'GestationWait' })}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold bg-[var(--kl-primary)] text-[var(--kl-on-primary)]"
            >
              <span>Gebelik ve Sonucu Gör</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {stages.map((st, idx) => {
            const outcome = stageOutcomes.find(o => o.stageIndex === idx);
            const unlocked = idx === 0 || stageOutcomes.some(o => o.stageIndex === idx - 1);
            return (
              <div
                key={st.id}
                className={`rounded-2xl border overflow-hidden bg-[var(--kl-card)] flex flex-col ${
                  outcome
                    ? 'border-[var(--kl-success)]/50'
                    : unlocked
                      ? 'border-[var(--kl-primary)]/60'
                      : 'border-[var(--kl-border)] opacity-65'
                }`}
              >
                {st.illustrationUrl && (
                  <div className="h-44 w-full overflow-hidden bg-slate-900">
                    <img
                      src={st.illustrationUrl}
                      alt={st.title}
                      loading="eager"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                )}
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2 text-xs text-[var(--kl-text-muted)]">
                      <span className="font-semibold text-[var(--kl-primary)]">
                        Aşama {st.stageNumber} · {st.roleTag}
                      </span>
                      {outcome ? (
                        <span className="inline-flex items-center gap-1 font-bold text-[var(--kl-success)]">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Tamamlandı
                        </span>
                      ) : (
                        <span className="font-mono-num">{st.steps.length} karar adımı</span>
                      )}
                    </div>
                    <h2 className="text-lg font-bold text-[var(--kl-text)]">{st.title}</h2>
                    <p className="text-xs text-[var(--kl-text-muted)] leading-relaxed">{st.objective}</p>
                  </div>

                  <div className="flex items-center justify-between gap-3 pt-2 border-t border-[var(--kl-border)]">
                    {outcome ? (
                      <div className="flex flex-col gap-0.5 text-xs font-mono-num">
                        <span className="font-bold text-[var(--kl-success)]">
                          Tamamlandı · Hayatta Kalma: %{Math.min(99, Math.round(outcome.survivalProbability * 100))}
                        </span>
                        <span className="text-[var(--kl-text-muted)]">
                          Karar Kalitesi: {Math.round(outcome.stageChoiceScore)}/99 · Şans ×{outcome.luckMultiplier.toFixed(2)}
                        </span>
                      </div>
                    ) : (
                      <span className="text-xs text-[var(--kl-text-muted)]">
                        {unlocked ? 'Başlamaya hazır' : `Önce ${idx}. aşamayı tamamla`}
                      </span>
                    )}
                    <button
                      onClick={() => {
                        setCurrentStageSelections({});
                        setSubPhase({ kind: 'StagePlay', stageIdx: idx, stepIdx: 0 });
                      }}
                      disabled={!unlocked}
                      className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold disabled:opacity-40 whitespace-nowrap ${
                        outcome
                          ? 'border border-[var(--kl-border)] bg-[var(--kl-frost)] text-[var(--kl-text)] hover:opacity-90'
                          : 'bg-[var(--kl-primary)] text-[var(--kl-on-primary)]'
                      }`}
                    >
                      {outcome ? (
                        <RefreshCw className="w-3.5 h-3.5" />
                      ) : (
                        <FlaskConical className="w-3.5 h-3.5" />
                      )}
                      <span>{outcome ? 'Tekrar Oyna' : 'Başla'}</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom action bar below the 4 stage cards */}
        <div className="rounded-2xl border border-[var(--kl-border)] bg-[var(--kl-card)] p-5 flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-0.5">
            <p className="text-sm font-bold text-[var(--kl-text)]">
              {allDone
                ? 'Tüm 4 aşama tamamlandı!'
                : `İlerleme: ${stageOutcomes.length} / ${stages.length} aşama tamamlandı`}
            </p>
            <p className="text-xs text-[var(--kl-text-muted)]">
              {allDone
                ? 'Taşıyıcı gebelik izlemini başlatarak simülasyon sonucunu görebilirsin.'
                : 'Simülasyon sonucunu görmek için 4 aşamanın tamamını bitir.'}
            </p>
          </div>
          <button
            onClick={() => {
              if (allDone) {
                setSubPhase({ kind: 'GestationWait' });
              } else {
                const nextIdx = stages.findIndex((_, i) => !stageOutcomes.some(o => o.stageIndex === i));
                const target = nextIdx >= 0 ? nextIdx : 0;
                setCurrentStageSelections({});
                setSubPhase({ kind: 'StagePlay', stageIdx: target, stepIdx: 0 });
              }
            }}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold bg-[var(--kl-primary)] text-[var(--kl-on-primary)] hover:opacity-90 transition-opacity whitespace-nowrap"
          >
            <FlaskConical className="w-4 h-4" />
            <span>
              {allDone
                ? 'Gebelik Simülasyonunu Başlat'
                : `${stageOutcomes.length + 1}. Aşamayı Başlat`}
            </span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    );
  }

  // --- STAGE PLAY ---
  if (subPhase.kind === 'StagePlay') {
    const stage = stages[subPhase.stageIdx];
    const step = stage.steps[subPhase.stepIdx];
    const picked = currentStageSelections[step.id];

    const handleConfirmStep = () => {
      if (!picked) return;
      const updatedSelections = { ...currentStageSelections, [step.id]: picked };
      if (subPhase.stepIdx + 1 < stage.steps.length) {
        setSubPhase({ kind: 'StagePlay', stageIdx: subPhase.stageIdx, stepIdx: subPhase.stepIdx + 1 });
      } else {
        const records: DecisionRecord[] = stage.steps.map(st => ({
          stageId: stage.id,
          stepId: st.id,
          stepTitle: st.title,
          selectedOption: updatedSelections[st.id],
          wasCriticalBottleneck: st.isCriticalBottleneck,
        }));
        const outcome = evaluateStage(stage, subPhase.stageIdx, records, knowledgeScore);
        setStageOutcomes(prev => {
          const filtered = prev.filter(o => o.stageIndex !== subPhase.stageIdx);
          return [...filtered, outcome].sort((a, b) => a.stageIndex - b.stageIndex);
        });
        setSubPhase({ kind: 'StageHub' });
      }
    };

    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6 space-y-5">
        <div className="flex items-center justify-between gap-3">
          <button
            onClick={() => setSubPhase({ kind: 'StageHub' })}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[var(--kl-border)] bg-[var(--kl-card)] text-xs font-semibold text-[var(--kl-text)]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Aşamalar</span>
          </button>
          <span className="text-xs font-mono-num text-[var(--kl-text-muted)]">
            Aşama {stage.stageNumber} · Adım {subPhase.stepIdx + 1}/{stage.steps.length}
          </span>
        </div>

        <div className="rounded-2xl border border-[var(--kl-border)] bg-[var(--kl-card)] p-5 sm:p-6 space-y-5">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="font-semibold text-[var(--kl-primary)]">{stage.title}</span>
              {step.isCriticalBottleneck && (
                <span className="inline-flex items-center gap-1 font-semibold text-[var(--kl-alert)]">
                  <ShieldAlert className="w-3.5 h-3.5" />
                  {step.bottleneckLabel ?? 'Kritik Karar Adımı'}
                </span>
              )}
            </div>
            <h2 className="text-xl font-bold text-[var(--kl-text)]">{step.title}</h2>
            <p className="text-sm text-[var(--kl-text-muted)]">{step.prompt}</p>
          </div>

          <BiologicalDiagram diagramType={stage.diagramType} height={155} />

          <div className="space-y-2.5">
            {step.options.map(opt => {
              const isSelected = picked?.id === opt.id;
              return (
                <button
                  key={opt.id}
                  onClick={() =>
                    setCurrentStageSelections(prev => ({ ...prev, [step.id]: opt }))
                  }
                  className={`w-full text-left p-4 rounded-xl border space-y-1 transition-all ${
                    isSelected
                      ? 'border-[var(--kl-primary)] bg-[var(--kl-primary-container)]/50'
                      : 'border-[var(--kl-border)] bg-[var(--kl-frost)]/60 hover:bg-[var(--kl-frost)]'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-sm font-bold text-[var(--kl-text)]">{opt.title}</span>
                  </div>
                  <p className="text-xs text-[var(--kl-text-muted)] leading-relaxed">
                    {opt.scientificSummary}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="flex justify-end pt-2">
            <button
              onClick={handleConfirmStep}
              disabled={!picked}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-[var(--kl-primary)] text-[var(--kl-on-primary)] disabled:opacity-40"
            >
              <span>{subPhase.stepIdx + 1 < stage.steps.length ? 'Sonraki Karar' : 'Aşamayı Tamamla'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  // --- STAGE RESOLUTION ---
  if (subPhase.kind === 'StageResolution') {
    const outcome = stageOutcomes.find(o => o.stageIndex === subPhase.stageIdx);
    if (!outcome) return null;
    const pct = Math.min(99, Math.round(outcome.survivalProbability * 100));
    const isLast = subPhase.stageIdx >= stages.length - 1;

    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6 space-y-5">
        <div className="rounded-2xl border border-[var(--kl-border)] bg-[var(--kl-card)] p-6 space-y-5">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-1">
              <p className="text-xs font-semibold text-[var(--kl-primary)]">
                Aşama {outcome.stageIndex + 1} Raporu · {outcome.roleTag}
              </p>
              <h2 className="text-2xl font-bold text-[var(--kl-text)]">{outcome.stageTitle}</h2>
            </div>
            <div className="text-right font-mono-num">
              <p className="text-3xl font-bold text-[var(--kl-primary)]">%{pct}</p>
              <p className="text-xs text-[var(--kl-text-muted)]">Hayatta kalma (maks. %99)</p>
            </div>
          </div>

          <div className="grid sm:grid-cols-3 gap-3 text-center">
            <div className="p-3 rounded-xl bg-[var(--kl-frost)] border border-[var(--kl-border)]">
              <p className="text-[11px] text-[var(--kl-text-muted)]">Karar Kalitesi</p>
              <p className="text-lg font-bold font-mono-num text-[var(--kl-text)]">
                {Math.round(outcome.stageChoiceScore)} / 99
              </p>
            </div>
            <div className="p-3 rounded-xl bg-[var(--kl-frost)] border border-[var(--kl-border)]">
              <p className="text-[11px] text-[var(--kl-text-muted)]">Şans Çarpanı</p>
              <p className="text-lg font-bold font-mono-num text-[var(--kl-text)]">
                ×{outcome.luckMultiplier.toFixed(2)}
              </p>
            </div>
            <div className="p-3 rounded-xl bg-[var(--kl-frost)] border border-[var(--kl-border)]">
              <p className="text-[11px] text-[var(--kl-text-muted)]">Durum</p>
              <p
                className={`text-sm font-bold mt-1 ${
                  outcome.bottleneckTriggered
                    ? 'text-[var(--kl-alert)]'
                    : outcome.survivedStage
                      ? 'text-[var(--kl-success)]'
                      : 'text-[var(--kl-secondary)]'
                }`}
              >
                {outcome.bottleneckTriggered
                  ? 'Kritik Hata'
                  : outcome.survivedStage
                    ? 'Başarılı'
                    : 'Yüksek Risk'}
              </p>
            </div>
          </div>

          <div className="space-y-3 text-sm text-[var(--kl-text)] leading-relaxed">
            <p className="p-3.5 rounded-xl bg-[var(--kl-frost)] border border-[var(--kl-border)]">
              {outcome.chanceEventSummary}
            </p>
            <p className="p-3.5 rounded-xl bg-[var(--kl-primary-container)]/30 border border-[var(--kl-primary)]/30">
              {outcome.biologicalFeedback}
            </p>
          </div>

          <div className="flex flex-wrap justify-between gap-3 pt-2">
            <button
              onClick={() => setSubPhase({ kind: 'StageHub' })}
              className="px-4 py-2.5 rounded-lg text-sm font-medium border border-[var(--kl-border)] text-[var(--kl-text)]"
            >
              Aşamalara Dön
            </button>
            <button
              onClick={() => {
                if (isLast && stageOutcomes.length >= stages.length) {
                  setSubPhase({ kind: 'GestationWait' });
                } else {
                  setCurrentStageSelections({});
                  setSubPhase({ kind: 'StagePlay', stageIdx: Math.min(stages.length - 1, subPhase.stageIdx + 1), stepIdx: 0 });
                }
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-[var(--kl-primary)] text-[var(--kl-on-primary)]"
            >
              <span>{isLast ? 'Gebelik Sürecini Başlat' : 'Sonraki Aşamaya Geç'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  // --- GESTATION WAIT ---
  if (subPhase.kind === 'GestationWait') {
    const phaseIndex = gestationPct < 25 ? 0 : gestationPct < 50 ? 1 : gestationPct < 75 ? 2 : 3;
    const phaseLabels = [
      { title: 'Aktivasyon & Zigot', detail: 'Çekirdek yeni ortamda uyanıyor' },
      { title: 'İlk Bölünmeler', detail: '2 → 4 hücre aşaması izleniyor' },
      { title: 'Morula / Blastosist', detail: 'Çoklu hücre kümesi oluşuyor' },
      { title: 'Rahim Tutunması', detail: 'C koyunu plasenta uyumu ölçülüyor' },
    ];
    const radius = 84;
    const circumference = 2 * Math.PI * radius;
    const dashOffset = circumference * (1 - gestationPct / 100);

    return (
      <div className="max-w-2xl mx-auto px-4 py-12 text-center space-y-7">
        {/* Animated concentric circles & embryo division SVG */}
        <div className="relative w-64 h-64 mx-auto flex items-center justify-center">
          <svg viewBox="0 0 220 220" className="w-full h-full overflow-visible" role="img" aria-label="Embriyo gelişim animasyonu">
            {/* Soft outer pulse halo */}
            <circle
              cx="110"
              cy="110"
              r="98"
              fill="var(--kl-primary-container)"
              opacity="0.32"
              className="kl-pulse-ring"
              style={{ transformOrigin: '110px 110px' }}
            />
            {/* Rotating dashed outer orbit */}
            <circle
              cx="110"
              cy="110"
              r="100"
              fill="none"
              stroke="var(--kl-primary)"
              strokeWidth="1.5"
              strokeDasharray="6 10"
              opacity="0.45"
              className="kl-spin-slow"
            />
            {/* Reverse rotating inner dashed orbit */}
            <circle
              cx="110"
              cy="110"
              r="68"
              fill="none"
              stroke="var(--kl-secondary)"
              strokeWidth="1.5"
              strokeDasharray="4 8"
              opacity="0.55"
              className="kl-spin-reverse-slow"
            />
            {/* Progress ring track */}
            <circle
              cx="110"
              cy="110"
              r={radius}
              fill="none"
              stroke="var(--kl-chamber)"
              strokeWidth="9"
            />
            {/* Progress ring active arc */}
            <circle
              cx="110"
              cy="110"
              r={radius}
              fill="none"
              stroke="var(--kl-primary)"
              strokeWidth="9"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={dashOffset}
              transform="rotate(-90 110 110)"
              style={{ transition: 'stroke-dashoffset 140ms linear' }}
            />
            {/* Orbiting beacon dots */}
            <g className="kl-spin-slow">
              <circle cx="110" cy="10" r="5" fill="var(--kl-primary)" />
              <circle cx="110" cy="210" r="3.5" fill="var(--kl-tertiary)" opacity="0.7" />
            </g>
            <g className="kl-spin-reverse-slow">
              <circle cx="178" cy="110" r="4" fill="var(--kl-secondary)" />
              <circle cx="42" cy="110" r="3" fill="var(--kl-success)" />
            </g>

            {/* Central membrane circle */}
            <circle
              cx="110"
              cy="110"
              r="50"
              fill="var(--kl-card)"
              stroke="var(--kl-primary)"
              strokeWidth="2.5"
            />

            {/* Dynamic dividing embryonic cells */}
            {phaseIndex === 0 && (
              <g>
                <circle cx="110" cy="110" r="24" fill="var(--kl-primary-container)" stroke="var(--kl-primary)" strokeWidth="2.5" />
                <circle cx="110" cy="110" r="9" fill="var(--kl-primary)" />
              </g>
            )}
            {phaseIndex === 1 && (
              <g>
                <circle cx="94" cy="98" r="16" fill="var(--kl-primary-container)" stroke="var(--kl-primary)" strokeWidth="2" />
                <circle cx="94" cy="98" r="5" fill="var(--kl-primary)" />
                <circle cx="126" cy="98" r="16" fill="var(--kl-tertiary-container)" stroke="var(--kl-tertiary)" strokeWidth="2" />
                <circle cx="126" cy="98" r="5" fill="var(--kl-tertiary)" />
                <circle cx="110" cy="126" r="16" fill="var(--kl-secondary-container)" stroke="var(--kl-secondary)" strokeWidth="2" />
                <circle cx="110" cy="126" r="5" fill="var(--kl-secondary)" />
              </g>
            )}
            {phaseIndex === 2 && (
              <g>
                {[
                  [96, 94], [124, 94], [88, 114], [110, 110],
                  [132, 114], [98, 130], [122, 130],
                ].map(([cx, cy], idx) => (
                  <g key={idx}>
                    <circle
                      cx={cx}
                      cy={cy}
                      r="11"
                      fill={idx % 2 === 0 ? 'var(--kl-primary-container)' : 'var(--kl-secondary-container)'}
                      stroke={idx % 2 === 0 ? 'var(--kl-primary)' : 'var(--kl-secondary)'}
                      strokeWidth="1.8"
                    />
                    <circle cx={cx} cy={cy} r="3" fill={idx % 2 === 0 ? 'var(--kl-primary)' : 'var(--kl-secondary)'} />
                  </g>
                ))}
              </g>
            )}
            {phaseIndex === 3 && (
              <g>
                <circle cx="110" cy="110" r="37" fill="none" stroke="var(--kl-success)" strokeWidth="5" opacity="0.85" />
                {[
                  [96, 96], [110, 90], [124, 98], [98, 112], [112, 108],
                  [122, 116], [104, 126], [118, 128],
                ].map(([cx, cy], idx) => (
                  <circle
                    key={idx}
                    cx={cx}
                    cy={cy}
                    r="8"
                    fill={idx < 4 ? 'var(--kl-primary)' : 'var(--kl-secondary)'}
                    opacity="0.88"
                  />
                ))}
              </g>
            )}
          </svg>
        </div>

        <div className="space-y-2">
          <p className="text-3xl font-bold font-mono-num text-[var(--kl-primary)]">%{gestationPct}</p>
          <h2 className="text-2xl font-bold text-[var(--kl-text)]">{phaseLabels[phaseIndex].title}</h2>
          <p className="text-sm text-[var(--kl-text-muted)] max-w-md mx-auto">
            {phaseLabels[phaseIndex].detail} — C koyununun rahminde embriyo gelişimi ve plasenta uyumu izleniyor.
          </p>
        </div>

        {/* 4 Circular Milestone Indicators */}
        <div className="grid grid-cols-4 gap-2 max-w-lg mx-auto">
          {phaseLabels.map((pl, idx) => {
            const done = idx < phaseIndex;
            const current = idx === phaseIndex;
            return (
              <div key={pl.title} className="flex flex-col items-center gap-1.5">
                <div
                  className={`w-8 h-8 rounded-full border-2 flex items-center justify-center text-xs font-bold transition-colors ${
                    done
                      ? 'bg-[var(--kl-success)] border-[var(--kl-success)] text-white'
                      : current
                        ? 'bg-[var(--kl-primary-container)] border-[var(--kl-primary)] text-[var(--kl-primary)]'
                        : 'bg-[var(--kl-card)] border-[var(--kl-border)] text-[var(--kl-text-muted)]'
                  }`}
                >
                  {done ? '✓' : idx + 1}
                </div>
                <span className="text-[11px] font-medium text-[var(--kl-text-muted)] leading-tight">
                  {pl.title.split(' ')[0]}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // --- FINAL REPORT ---
  if (subPhase.kind === 'FinalReport' && finalResult) {
    const meta = CLONING_OUTCOME_META[finalResult.outcomeTier];
    const isHealthy = finalResult.outcomeTier === 'HEALTHY_CLONED_LAMB';

    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 space-y-6">
        <div className="rounded-2xl overflow-hidden border border-[var(--kl-border)] bg-[var(--kl-card)]">
          {isHealthy && (
            <div className="relative h-56 sm:h-64 w-full bg-slate-950">
              <img
                src="/images/img_clone_lamb_victory_1797085290841.jpg"
                alt="Sağlıklı klon kuzu doğumu"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/35 to-transparent" />
              <div className="absolute bottom-5 left-6 right-6 text-white">
                <p className="text-xs font-semibold text-sky-300">{meta.badge}</p>
                <h1 className="text-2xl sm:text-3xl font-bold mt-1">{meta.title}</h1>
              </div>
            </div>
          )}

          <div className="p-6 space-y-6">
            {!isHealthy && (
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-7 h-7 text-[var(--kl-alert)] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-semibold text-[var(--kl-alert)]">{meta.badge}</p>
                  <h1 className="text-2xl font-bold text-[var(--kl-text)]">{meta.title}</h1>
                </div>
              </div>
            )}

            <p className="text-sm text-[var(--kl-text-muted)] leading-relaxed">{meta.summary}</p>

            {/* Score breakdown table */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
              <div className="p-4 rounded-xl bg-[var(--kl-primary-container)]/50 border border-[var(--kl-primary)]/40">
                <p className="text-xs text-[var(--kl-text-muted)]">Bileşik Skor</p>
                <p className="text-2xl font-bold font-mono-num text-[var(--kl-primary)]">
                  %{Math.min(99, Math.round(finalResult.breakdown.compositeScore))}
                </p>
              </div>
              <div className="p-4 rounded-xl bg-[var(--kl-frost)] border border-[var(--kl-border)]">
                <p className="text-xs text-[var(--kl-text-muted)]">Bilgi Puanı</p>
                <p className="text-2xl font-bold font-mono-num text-[var(--kl-text)]">
                  {finalResult.breakdown.knowledgePoints.toFixed(1)}/25
                </p>
              </div>
              <div className="p-4 rounded-xl bg-[var(--kl-frost)] border border-[var(--kl-border)]">
                <p className="text-xs text-[var(--kl-text-muted)]">Karar Puanı</p>
                <p className="text-2xl font-bold font-mono-num text-[var(--kl-text)]">
                  {finalResult.breakdown.choicePoints.toFixed(1)}/55
                </p>
              </div>
              <div className="p-4 rounded-xl bg-[var(--kl-frost)] border border-[var(--kl-border)]">
                <p className="text-xs text-[var(--kl-text-muted)]">Şans Etkisi</p>
                <p className="text-2xl font-bold font-mono-num text-[var(--kl-text)]">
                  {finalResult.breakdown.luckPoints.toFixed(1)}/20
                </p>
              </div>
            </div>

            {lastReward && lastReward.totalXpEarned > 0 && (
              <div className="rounded-xl p-4 bg-[var(--kl-frost)] border border-[var(--kl-border)] space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 text-sm font-bold text-[var(--kl-text)]">
                    <Award className="w-4 h-4 text-[var(--kl-secondary)]" />
                    +{lastReward.totalXpEarned} Puan Kazanıldı
                  </span>
                  <span className="text-xs font-medium text-[var(--kl-text-muted)]">
                    {lastReward.leveledUp
                      ? `Yeni Rütbe: ${lastReward.currentRank.title}`
                      : lastReward.nextGoalHint}
                  </span>
                </div>
                {lastReward.newlyUnlockedBadges.length > 0 && (
                  <div className="flex flex-wrap gap-2 text-xs text-[var(--kl-primary)] font-semibold pt-1">
                    {lastReward.newlyUnlockedBadges.map(b => (
                      <span key={b.id} className="inline-flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        {b.title} (+{b.xpReward} Puan)
                      </span>
                    ))}
                  </div>
                )}
              </div>
            )}

            <p className="text-xs text-[var(--kl-text-muted)] leading-relaxed p-4 rounded-xl border border-[var(--kl-border)] bg-[var(--kl-frost)]/60">
              {finalResult.geneticIdentityNote}
            </p>

            <ul className="space-y-1.5 text-sm text-[var(--kl-text)] list-disc pl-5">
              {finalResult.keyLessons.map(l => (
                <li key={l}>{l}</li>
              ))}
            </ul>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[var(--kl-border)]">
              <button
                onClick={onExit}
                className="px-4 py-2.5 rounded-lg text-sm font-medium border border-[var(--kl-border)] text-[var(--kl-text)]"
              >
                Ana Sayfaya Dön
              </button>
              <button
                onClick={() => restartRun(false)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-[var(--kl-primary)] text-[var(--kl-on-primary)]"
              >
                <RefreshCw className="w-4 h-4" />
                <span>Yeni Simülasyon Başlat</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return null;
}

import { ALL_QUESTION_TERMS } from '../data/questionBank';
import { CLONING_STAGES } from '../data/stages';
import type {
  BiologyTerm,
  CloningOutcomeTier,
  CloningStage,
  DecisionRecord,
  ScoreBreakdown,
  SimulationResult,
  StageOutcome,
  TermOption,
} from '../types';

export function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

export function shuffleArray<T>(items: T[], rng: () => number = Math.random): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function placeCorrectOptionAt(
  options: TermOption[],
  targetIndex: number,
  rng: () => number = Math.random,
): TermOption[] {
  const validOptions = options.filter((o): o is TermOption => Boolean(o && o.id));
  const correct = validOptions.find(o => o.isCorrect);
  if (!correct || validOptions.length < 2) return shuffleArray(validOptions, rng);
  const distractors = shuffleArray(validOptions.filter(o => o.id !== correct.id), rng);
  const clampedIndex = clamp(targetIndex, 0, validOptions.length - 1);
  const result: TermOption[] = [];
  let cursor = 0;
  for (let i = 0; i < validOptions.length; i++) {
    if (i === clampedIndex) {
      result.push(correct);
    } else if (cursor < distractors.length) {
      result.push(distractors[cursor++]);
    }
  }
  return result;
}

export function buildRandomizedGateTerms(
  seenTodayIds: Set<string> = new Set(),
  lastRunIds: Set<string> = new Set(),
  rng: () => number = Math.random,
): BiologyTerm[] {
  const usedDiagrams = new Set<string>();
  const pickedIds = new Set<string>();

  const pickFromPool = (pool: BiologyTerm[]): BiologyTerm => {
    const available = pool.filter(t => !pickedIds.has(t.id));
    const source = available.length > 0 ? available : pool;
    const tier1 = source.filter(t => !seenTodayIds.has(t.id) && !lastRunIds.has(t.id));
    const tier2 = source.filter(t => !lastRunIds.has(t.id));
    const candidatePool = tier1.length > 0 ? tier1 : tier2.length > 0 ? tier2 : source;
    const visuallyFresh = candidatePool.filter(t => !usedDiagrams.has(t.remediation.diagramType));
    const finalPool = visuallyFresh.length > 0 ? visuallyFresh : candidatePool;
    const chosen = finalPool[Math.floor(rng() * finalPool.length)];
    pickedIds.add(chosen.id);
    usedDiagrams.add(chosen.remediation.diagramType);
    return chosen;
  };

  const easy = ALL_QUESTION_TERMS.filter(t => t.difficulty === 'EASY');
  const medium = ALL_QUESTION_TERMS.filter(t => t.difficulty === 'MEDIUM');
  const hard = ALL_QUESTION_TERMS.filter(t => t.difficulty === 'HARD');
  const tf = ALL_QUESTION_TERMS.filter(t => t.difficulty === 'TRUE_FALSE');

  const pickedTerms = shuffleArray(
    [pickFromPool(easy), pickFromPool(easy), pickFromPool(medium), pickFromPool(hard), pickFromPool(tf)],
    rng,
  );

  // Distribute correct answer positions evenly without consecutive repeats
  const chosenPositions: number[] = [];
  return pickedTerms.map(term => {
    if (term.difficulty === 'TRUE_FALSE' || term.options.length <= 2) {
      return term;
    }
    const prev = chosenPositions.length > 0 ? chosenPositions[chosenPositions.length - 1] : -1;
    const choices = shuffleArray(
      [0, 1, 2, 3].filter(i => i !== prev),
      rng,
    );
    const targetIdx = choices[0] ?? 0;
    chosenPositions.push(targetIdx);
    return {
      ...term,
      options: placeCorrectOptionAt(term.options, targetIdx, rng),
    };
  });
}

export function buildRandomizedStages(rng: () => number = Math.random): CloningStage[] {
  return CLONING_STAGES.map(stage => ({
    ...stage,
    steps: stage.steps.map(step => ({
      ...step,
      options: shuffleArray(step.options, rng),
    })),
  }));
}

export function evaluateStage(
  stage: CloningStage,
  stageIndex: number,
  decisions: DecisionRecord[],
  knowledgeScoreRaw: number,
  rng: () => number = Math.random,
): StageOutcome {
  const knowledgeCoefficient = clamp(knowledgeScoreRaw / 500, 0, 1);
  const stageChoiceScore =
    decisions.length > 0
      ? clamp(
          decisions.reduce((acc, d) => acc + d.selectedOption.choicePoints, 0) / decisions.length,
          0,
          99,
        )
      : 0;

  const avgLuckMin =
    decisions.length > 0
      ? decisions.reduce((acc, d) => acc + d.selectedOption.luckVarianceMin, 0) / decisions.length
      : 1;
  const avgLuckMax =
    decisions.length > 0
      ? decisions.reduce((acc, d) => acc + d.selectedOption.luckVarianceMax, 0) / decisions.length
      : 1;
  const luckMultiplier = avgLuckMin + rng() * (avgLuckMax - avgLuckMin);
  const luckScoreNormalized = clamp(((luckMultiplier - 0.7) / (1.18 - 0.7)) * 100, 0, 99);

  const viabilitySum = decisions.reduce((acc, d) => acc + d.selectedOption.viabilityDelta, 0);
  const bottleneckTriggered = decisions.some(d => d.selectedOption.isBottleneckError);

  const compensationBuffer =
    !bottleneckTriggered && stageChoiceScore >= 80
      ? knowledgeCoefficient * 0.08
      : knowledgeCoefficient * 0.03;

  const bottleneckPenalty = bottleneckTriggered ? 0.22 : 0;
  const luckImpact = (luckMultiplier - 1.0) * 0.85;
  const rawSurvival = 0.62 + viabilitySum + luckImpact + compensationBuffer - bottleneckPenalty;

  // Biological reality rule: never 100% certainty -> hard ceiling at 99% (0.99)
  const survivalProbability = bottleneckTriggered
    ? clamp(rawSurvival, 0.12, 0.64)
    : clamp(rawSurvival, 0.2, 0.99);

  const survivedStage = survivalProbability >= 0.48;
  const chanceEventSummary = buildChanceNarrative(
    stageIndex,
    luckMultiplier,
    bottleneckTriggered,
    survivalProbability,
  );
  const biologicalFeedback = buildBiologicalFeedback(decisions, bottleneckTriggered, survivedStage);

  return {
    stageIndex,
    stageTitle: stage.title,
    roleTag: stage.roleTag,
    stageChoiceScore,
    luckMultiplier,
    luckScoreNormalized,
    survivalProbability,
    survivedStage,
    bottleneckTriggered,
    chanceEventSummary,
    biologicalFeedback,
    decisions,
  };
}

export function computeFinalResult(
  knowledgeScoreRaw: number,
  stageOutcomes: StageOutcome[],
): SimulationResult {
  const knowledgeCoefficient = clamp(knowledgeScoreRaw / 500, 0, 1);
  const knowledgePoints = knowledgeCoefficient * 25;

  const choiceQualityAverage =
    stageOutcomes.length > 0
      ? clamp(
          stageOutcomes.reduce((acc, o) => acc + o.stageChoiceScore, 0) / stageOutcomes.length,
          0,
          99,
        )
      : 0;
  const choicePoints = (choiceQualityAverage / 100) * 55;

  const luckAverageMultiplier =
    stageOutcomes.length > 0
      ? stageOutcomes.reduce((acc, o) => acc + o.luckMultiplier, 0) / stageOutcomes.length
      : 1;
  const luckPoints = clamp(((luckAverageMultiplier - 0.72) / (1.16 - 0.72)) * 16 + 4, 2, 20);

  const bottleneckCount = stageOutcomes.filter(o => o.bottleneckTriggered).length;
  const compensationBonus =
    knowledgeCoefficient >= 0.85 && choiceQualityAverage >= 82 && bottleneckCount === 0
      ? 4.5
      : knowledgeCoefficient >= 0.75 && choiceQualityAverage >= 70
        ? 2.0
        : 0;

  // Real-world cloning accuracy is never 100% -> hard ceiling at 99
  const compositeScore = clamp(
    knowledgePoints + choicePoints + luckPoints + compensationBonus - bottleneckCount * 6.5,
    0,
    99,
  );

  const earlyStages = stageOutcomes.slice(0, 3);
  const earlyMinSurvival =
    earlyStages.length > 0 ? Math.min(...earlyStages.map(o => o.survivalProbability)) : 0;
  const earlyAvgSurvival =
    earlyStages.length > 0
      ? earlyStages.reduce((acc, o) => acc + o.survivalProbability, 0) / earlyStages.length
      : 0;
  const surrogateOutcome = stageOutcomes[3];

  let outcomeTier: CloningOutcomeTier;
  if (
    earlyMinSurvival < 0.42 ||
    earlyAvgSurvival < 0.48 ||
    (compositeScore < 46 && !surrogateOutcome?.bottleneckTriggered)
  ) {
    outcomeTier = 'EARLY_EMBRYONIC_ARREST';
  } else if (
    !surrogateOutcome ||
    surrogateOutcome.survivalProbability < 0.5 ||
    (surrogateOutcome.bottleneckTriggered && compositeScore < 68)
  ) {
    outcomeTier = 'IMPLANTATION_FAILURE';
  } else if (
    compositeScore < 72 ||
    bottleneckCount >= 1 ||
    stageOutcomes.some(o => !o.survivedStage)
  ) {
    outcomeTier = 'LATE_GESTATION_COMPLICATION';
  } else {
    outcomeTier = 'HEALTHY_CLONED_LAMB';
  }

  const breakdown: ScoreBreakdown = {
    knowledgeScoreRaw,
    knowledgeCoefficient,
    knowledgePoints,
    choiceQualityAverage,
    choicePoints,
    luckAverageMultiplier,
    luckPoints,
    bottleneckCount,
    compensationBonus,
    compositeScore,
  };

  const geneticIdentityNote =
    "Genetik Kimlik Notu: Oluşan embriyo ve kuzu, çekirdek DNA'sı bakımından maksimum %99 oranında B KOYUNUNUN genetik kopyasıdır. " +
    'Gerçek hayatta hiçbir klonlama %100 doğrulukla sonuçlanmaz; çünkü A koyununun yumurta sitoplazmasından gelen az miktardaki mitokondriyal DNA ve çevresel koşullar küçük farklılıklar yaratabilir. C koyunu ise yalnızca embriyonun gelişeceği rahim ortamını sağlar.';

  return {
    outcomeTier,
    breakdown,
    stageOutcomes,
    geneticIdentityNote,
    keyLessons: buildKeyLessons(stageOutcomes, knowledgeCoefficient, outcomeTier),
  };
}

function buildChanceNarrative(
  stageIndex: number,
  luckMultiplier: number,
  bottleneckTriggered: boolean,
  survivalProbability: number,
): string {
  const luckTag =
    luckMultiplier >= 1.07
      ? `Şans Faktörü Lehte (×${luckMultiplier.toFixed(2)})`
      : luckMultiplier >= 0.94
        ? `Biyolojik Koşullar Dengeli (×${luckMultiplier.toFixed(2)})`
        : `Zorlu Biyolojik Koşullar (×${luckMultiplier.toFixed(2)})`;

  let stageContext = '';
  if (stageIndex === 0) {
    stageContext =
      luckMultiplier >= 1.0
        ? 'Yumurta sitoplazmasının enerji rezervi güçlüydü ve işlem sırasında hücre zarı korundu.'
        : 'Mikropipet temasında hafif hücre stresi ve değişken enerji düzeyi gözlendi.';
  } else if (stageIndex === 1) {
    stageContext =
      luckMultiplier >= 1.0
        ? 'Aktarılan vücut hücresi çekirdeği embriyonik duruma sıfırlanmaya yüksek uyum sağladı.'
        : 'Çekirdeğin yeniden programlanması sırasında doğal biyolojik dirençle karşılaşıldı.';
  } else if (stageIndex === 2) {
    stageContext =
      luckMultiplier >= 1.0
        ? 'Elektrik uyarısıyla kaynaşma yüksek verimle gerçekleşti ve embriyo bölünmeleri düzenli ilerledi.'
        : 'Çok hücreli evreye geçerken erken bölünme yavaşlaması riski görüldü.';
  } else {
    stageContext =
      luckMultiplier >= 1.0
        ? 'Rahim içi damarlanma ve embriyonun tutunması biyolojik şansın desteğiyle güçlendi.'
        : 'Embriyonun rahim duvarına tutunma sürecinde hassasiyet yaşandı.';
  }

  const warning = bottleneckTriggered
    ? ` Kritik adım hatası hayatta kalma ihtimalini %${Math.min(99, Math.floor(survivalProbability * 100))} düzeyine çekti.`
    : '';
  return `${luckTag}: ${stageContext}${warning}`;
}

function buildBiologicalFeedback(
  decisions: DecisionRecord[],
  bottleneckTriggered: boolean,
  survivedStage: boolean,
): string {
  const highlights = decisions.map(d => d.selectedOption.consequenceNote).join(' ');
  if (bottleneckTriggered) return `Dikkat — Kritik Adım Etkisi: ${highlights}`;
  if (survivedStage) return `Aşama Başarıyla Geçildi: ${highlights}`;
  return `Yüksek Risk Oluştu: ${highlights}`;
}

function buildKeyLessons(
  outcomes: StageOutcome[],
  knowledgeCoefficient: number,
  tier: CloningOutcomeTier,
): string[] {
  const list: string[] = [];
  if (knowledgeCoefficient >= 0.9) {
    list.push(
      '1. Aşama (Bilgi Kapısı) puanın çok yüksek olduğu için laboratuvardaki doğal şans dalgalanmalarına karşı güçlü bir koruma sağladın.',
    );
  } else {
    list.push(
      'Ara öğrenme kartları temel kavramları pekiştirdi; 5 sorunun tamamını ilk denemede bilmek başarı katsayını yükseltir.',
    );
  }
  for (const failed of outcomes.filter(o => o.bottleneckTriggered)) {
    list.push(
      `${failed.stageTitle} aşamasında kritik biyolojik adım hatası oluştu; doğru seçenekle başarı ihtimali hızla artar.`,
    );
  }
  if (outcomes.every(o => !o.bottleneckTriggered)) {
    list.push(
      'Tüm kritik biyolojik adımları (olgun yumurta, G0 dinlenme evresi, taşıyıcı rahim uyumu) bilimsel doğrulukla geçtin.',
    );
  }
  list.push(
    'Gerçek biyolojide hiçbir klonlama %100 kesinlik ve birebir aynılık vermez; en yüksek doğruluk düzeyi %99 ile sınırlıdır.',
  );
  if (tier !== 'HEALTHY_CLONED_LAMB') {
    list.push(
      'İpucu: Tam olgun yumurta, G0 dinlenme evresi, dengeli besin ortamı ve döngüsü uyumlu taşıyıcı anne seçimi en yüksek sonucu verir.',
    );
  }
  return list;
}

export function totalStagesCount(): number {
  return CLONING_STAGES.length;
}

export function totalTermsCount(): number {
  return ALL_QUESTION_TERMS.length;
}

export type AppThemeId =
  | 'KLONLAB_COBALT'
  | 'BOTANICAL_GARDEN'
  | 'SUNSET_CORAL'
  | 'OCEAN_DEPTHS'
  | 'ARCTIC_AURORA';

export interface QuizTileTone {
  accent: string;
  container: string;
  border: string;
}

export interface KlonLabPalette {
  id: AppThemeId;
  displayName: string;
  subtitle: string;
  isDark: boolean;
  background: string;
  frostSurface: string;
  cardSurface: string;
  chamber: string;
  border: string;
  primary: string;
  onPrimary: string;
  primaryContainer: string;
  secondary: string;
  secondaryContainer: string;
  onSecondary: string;
  tertiary: string;
  tertiaryContainer: string;
  success: string;
  alert: string;
  alertContainer: string;
  textPrimary: string;
  textSecondary: string;
  scrimDark: string;
  quizTileTones: QuizTileTone[];
}

export type GamePhase =
  | { type: 'IntroGate' }
  | { type: 'TermQuestion'; termIndex: number }
  | { type: 'TermRemediation'; termIndex: number }
  | { type: 'StageHub' }
  | { type: 'StagePlay'; stageIndex: number; stepIndex: number }
  | { type: 'StageResolution'; stageIndex: number }
  | { type: 'GestationWait' }
  | { type: 'FinalReport' }
  | { type: 'SheepMatching' }
  | { type: 'WeakSpotsQuiz'; questionIndex: number }
  | { type: 'MockExamPlay'; questionIndex: number }
  | { type: 'MockExamReport' }
  | { type: 'PocketReels' }
  | { type: 'CloneWorkshop' };

export type VisualDiagramType =
  | 'CLONING_OVERVIEW'
  | 'DOLLY_MAMMARY'
  | 'DNA_NUCLEUS'
  | 'SOMATIC_VS_GERM'
  | 'ENUCLEATION'
  | 'NUCLEAR_TRANSFER'
  | 'G0_SYNCHRONIZATION'
  | 'ELECTROFUSION_ACTIVATION'
  | 'EMBRYO_DIVISION'
  | 'IDENTICAL_TWINS'
  | 'THERAPEUTIC_VS_REPRODUCTIVE'
  | 'MITOCHONDRIAL_DNA'
  | 'ENVIRONMENT_PHENOTYPE'
  | 'GENETIC_DIVERSITY_RISK'
  | 'CLONING_VS_ENGINEERING'
  | 'ETHICS_CONSERVATION'
  | 'SHEEP_A_OOCYTE'
  | 'SHEEP_B_SOMATIC'
  | 'LAB_CULTURE'
  | 'SHEEP_C_SURROGATE'
  | 'GENETIC_INHERITANCE'
  | 'TERMS_CELL_ANATOMY'
  | 'TERMS_SCNT_TOOLS'
  | 'STAGES_FUSION_TIMELINE'
  | 'STAGES_BIRTH_OUTCOME'
  | 'STAGE_BOXES_WORKFLOW';

export type QuestionFormat =
  | 'CONCEPT_DEFINITION'
  | 'TRUE_FALSE'
  | 'SCENARIO_TROUBLESHOOT'
  | 'PROCESS_SEQUENCE';

export const QUESTION_FORMAT_LABELS: Record<QuestionFormat, string> = {
  CONCEPT_DEFINITION: 'KAVRAM ANALİZİ',
  TRUE_FALSE: 'DOĞRU / YANLIŞ',
  SCENARIO_TROUBLESHOOT: 'LABORATUVAR SENARYOSU',
  PROCESS_SEQUENCE: 'SÜREÇ & MEKANİZMA',
};

export type QuestionDifficulty = 'EASY' | 'MEDIUM' | 'HARD' | 'TRUE_FALSE';

export const QUESTION_DIFFICULTY_LABELS: Record<QuestionDifficulty, string> = {
  EASY: 'KOLAY',
  MEDIUM: 'ORTA',
  HARD: 'ZOR',
  TRUE_FALSE: 'DOĞRU / YANLIŞ',
};

export interface TermOption {
  id: string;
  label: string;
  isCorrect: boolean;
  quickFeedback: string;
}

export interface RemediationCard {
  title: string;
  summary: string;
  schematicPoints: string[];
  analogy: string;
  diagramType: VisualDiagramType;
}

export interface BiologyTerm {
  id: string;
  title: string;
  subtitle: string;
  difficulty: QuestionDifficulty;
  questionFormat: QuestionFormat;
  question: string;
  options: TermOption[];
  remediation: RemediationCard;
  masteryPointsFirstTry: number;
  masteryPointsAfterLearning: number;
}

export type RiskLevel = 'LOW' | 'MODERATE' | 'HIGH';

export const RISK_LEVEL_LABELS: Record<RiskLevel, string> = {
  LOW: 'Düşük Risk',
  MODERATE: 'Orta Risk',
  HIGH: 'Yüksek Risk',
};

export interface StageChoiceOption {
  id: string;
  title: string;
  scientificSummary: string;
  riskRewardHint: string;
  riskLevel: RiskLevel;
  choicePoints: number;
  viabilityDelta: number;
  luckVarianceMin: number;
  luckVarianceMax: number;
  isBottleneckError: boolean;
  consequenceNote: string;
}

export interface StageDecisionStep {
  id: string;
  title: string;
  prompt: string;
  isCriticalBottleneck: boolean;
  bottleneckLabel: string | null;
  options: StageChoiceOption[];
}

export interface CloningStage {
  id: string;
  stageNumber: number;
  title: string;
  roleTag: string;
  objective: string;
  chanceFactorExplanation: string;
  diagramType: VisualDiagramType;
  illustrationUrl: string | null;
  steps: StageDecisionStep[];
}

export interface DecisionRecord {
  stageId: string;
  stepId: string;
  stepTitle: string;
  selectedOption: StageChoiceOption;
  wasCriticalBottleneck: boolean;
}

export interface StageOutcome {
  stageIndex: number;
  stageTitle: string;
  roleTag: string;
  stageChoiceScore: number;
  luckMultiplier: number;
  luckScoreNormalized: number;
  survivalProbability: number;
  survivedStage: boolean;
  bottleneckTriggered: boolean;
  chanceEventSummary: string;
  biologicalFeedback: string;
  decisions: DecisionRecord[];
}

export type CloningOutcomeTier =
  | 'HEALTHY_CLONED_LAMB'
  | 'LATE_GESTATION_COMPLICATION'
  | 'IMPLANTATION_FAILURE'
  | 'EARLY_EMBRYONIC_ARREST';

export const CLONING_OUTCOME_META: Record<
  CloningOutcomeTier,
  { title: string; badge: string; summary: string }
> = {
  HEALTHY_CLONED_LAMB: {
    title: 'Başarılı ve Sağlıklı Klon Kuzu Doğumu',
    badge: 'TAM BAŞARI • CANLI KLON',
    summary:
      "Tebrikler! A koyununun çekirdeksiz yumurta hücresi, B koyununun vücut hücresi DNA'sını başarıyla yeniden programladı ve C koyunu sağlıklı bir klon kuzu dünyaya getirdi.",
  },
  LATE_GESTATION_COMPLICATION: {
    title: 'Geç Gebelik / Doğum Komplikasyonu',
    badge: 'KRİTİK EŞİK • KOMPLİKASYON',
    summary:
      'Embriyo rahme tutundu ve gebelik ilerledi; ancak çekirdeğin yeniden programlanmasındaki veya plasenta gelişimindeki aksaklıklar doğum sürecini zorlaştırdı.',
  },
  IMPLANTATION_FAILURE: {
    title: 'Rahme Tutunma Başarısızlığı',
    badge: 'TUTUNMA BAŞARISIZ • AŞAMA 4',
    summary:
      'Laboratuvar ortamında embriyo gelişti ancak taşıyıcı C koyununun rahim duvarına tutunma sağlanamadı.',
  },
  EARLY_EMBRYONIC_ARREST: {
    title: 'Erken Embriyo Gelişimi Durması',
    badge: 'GELİŞİM DURDU • AŞAMA 1–3',
    summary:
      'Çekirdek aktarımı sonrası hücre bölünmeleri erken embriyo aşamasına ulaşamadan durdu.',
  },
};

export interface ScoreBreakdown {
  knowledgeScoreRaw: number;
  knowledgeCoefficient: number;
  knowledgePoints: number;
  choiceQualityAverage: number;
  choicePoints: number;
  luckAverageMultiplier: number;
  luckPoints: number;
  bottleneckCount: number;
  compensationBonus: number;
  compositeScore: number;
}

export interface SimulationResult {
  outcomeTier: CloningOutcomeTier;
  breakdown: ScoreBreakdown;
  stageOutcomes: StageOutcome[];
  geneticIdentityNote: string;
  keyLessons: string[];
}

export type WerbachDimension = 'DYNAMICS' | 'MECHANICS' | 'COMPONENTS';

export const WERBACH_DIMENSION_LABELS: Record<WerbachDimension, string> = {
  DYNAMICS: 'Dinamik • İlerleme',
  MECHANICS: 'Mekanik • Başarı',
  COMPONENTS: 'Bileşen • Rozet',
};

export interface GamificationBadge {
  id: string;
  title: string;
  description: string;
  xpReward: number;
  dimension: WerbachDimension;
  targetCount: number;
}

export interface ResearcherRank {
  level: number;
  title: string;
  minXp: number;
  nextLevelXp: number | null;
}

export interface GamificationProfile {
  totalXp: number;
  totalRuns: number;
  healthyBirthCount: number;
  currentBirthStreak: number;
  bestBirthStreak: number;
  currentDailyStreak: number;
  bestDailyStreak: number;
  lastActiveDate: string;
  perfectGateRuns: number;
  bottleneckFreeRuns: number;
  remediatedMasteryCount: number;
  bestCompositeScore: number;
  unlockedBadgeIds: string[];
  questionHistoryDate: string;
  seenQuestionIdsToday: string[];
  lastRunQuestionIds: string[];
  selectedThemeId: AppThemeId;
  watchedVideoIds: string[];
  weakQuestionIds: string[];
  matchingWins: number;
  bestMatchingScore: number;
  mockExamsCompleted: number;
  bestMockExamScore: number;
  hasSeenIntroVideo: boolean;
  likedReelIds: string[];
  savedReelIds: string[];
}

export interface RunGamificationReward {
  baseXpEarned: number;
  badgeBonusXpEarned: number;
  totalXpEarned: number;
  newlyUnlockedBadges: GamificationBadge[];
  previousRank: ResearcherRank;
  currentRank: ResearcherRank;
  leveledUp: boolean;
  nextGoalHint: string;
}

export interface MockExamTopicResult {
  topicName: string;
  correct: number;
  total: number;
  suggestedVideoId: string;
}

export interface MockExamSummary {
  totalQuestions: number;
  correctCount: number;
  elapsedSeconds: number;
  xpEarned: number;
  timedOut: boolean;
  topicResults: MockExamTopicResult[];
  wrongQuestionIds: string[];
}

export type VideoCategory = 'FEATURE_DOLLY' | 'STAGE_ROLE' | 'TERM_CONCEPT';

export const VIDEO_CATEGORY_LABELS: Record<VideoCategory, string> = {
  FEATURE_DOLLY: 'DOLLY ÖZEL DERS',
  STAGE_ROLE: 'KLONLAMA AŞAMASI',
  TERM_CONCEPT: 'TEMEL TERİM',
};

export type VideoVisualSceneType =
  | 'DOLLY_INTRO_1996'
  | 'DOLLY_THREE_SHEEP'
  | 'DOLLY_MAMMARY_G0'
  | 'DOLLY_ENUCLEATION_PIPE'
  | 'DOLLY_FUSION_SPARK'
  | 'DOLLY_FUNNEL_277_1'
  | 'DOLLY_BIRTH_IDENTITY'
  | 'DOLLY_TELOMERE_ETHICS'
  | 'SHEEP_A_KITCHEN'
  | 'SHEEP_A_EMPTY_NOTEBOOK'
  | 'SHEEP_A_BATTERY_MTDNA'
  | 'SHEEP_B_RECIPE_BOOK'
  | 'SHEEP_B_USB_CODE'
  | 'SHEEP_B_PAUSE_G0'
  | 'LAB_SWAP_CHIP'
  | 'LAB_JUMP_START'
  | 'LAB_CELL_DIVISION'
  | 'SHEEP_C_GREENHOUSE'
  | 'SHEEP_C_NO_DNA'
  | 'TERM_PHOTOCOPY'
  | 'TERM_DNA_LIBRARY'
  | 'TERM_TWINS_SPLIT'
  | 'TERM_CAR_VS_SPARE_PARTS'
  | 'TERM_EDIT_VS_COPY'
  | 'TERM_ENVIRONMENT_SEEDS';

export interface VideoScene {
  id: string;
  title: string;
  visualBadge: string;
  analogyTag: string;
  narrationText: string;
  subtitleText: string;
  durationSeconds: number;
  sceneType: VideoVisualSceneType;
  photoUrl: string | null;
  audioUrl: string | null;
  startMs: number;
}

export interface VideoLesson {
  id: string;
  title: string;
  shortTitle: string;
  durationLabel: string;
  category: VideoCategory;
  levelLabel: string;
  summary: string;
  keyTakeaway: string;
  relatedDiagrams: VisualDiagramType[];
  scenes: VideoScene[];
  thumbnailUrl: string | null;
  audioUrl: string | null;
  totalDurationMs: number;
}

export interface SimpleRemediationGuide {
  shortTitle: string;
  plainMeaning: string;
  everydayAnalogy: string;
  quickBullets: string[];
}

export function defaultGamificationProfile(themeId: AppThemeId = 'KLONLAB_COBALT'): GamificationProfile {
  return {
    totalXp: 0,
    totalRuns: 0,
    healthyBirthCount: 0,
    currentBirthStreak: 0,
    bestBirthStreak: 0,
    currentDailyStreak: 0,
    bestDailyStreak: 0,
    lastActiveDate: '',
    perfectGateRuns: 0,
    bottleneckFreeRuns: 0,
    remediatedMasteryCount: 0,
    bestCompositeScore: 0,
    unlockedBadgeIds: [],
    questionHistoryDate: '',
    seenQuestionIdsToday: [],
    lastRunQuestionIds: [],
    selectedThemeId: themeId,
    watchedVideoIds: [],
    weakQuestionIds: [],
    matchingWins: 0,
    bestMatchingScore: 0,
    mockExamsCompleted: 0,
    bestMockExamScore: 0,
    hasSeenIntroVideo: false,
    likedReelIds: [],
    savedReelIds: [],
  };
}

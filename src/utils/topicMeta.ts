import type { VisualDiagramType } from '../types';

export type MainTopicId = 'BASICS_HEREDITY' | 'SCNT_PROCESS' | 'ENVIRONMENT_ETHICS';

export interface MainTopicMeta {
  id: MainTopicId;
  label: string;
  description: string;
}

export interface SubTopicMeta {
  topicName: string;
  mainTopicId: MainTopicId;
  suggestedVideoId: string;
}

export const MAIN_TOPICS: MainTopicMeta[] = [
  {
    id: 'BASICS_HEREDITY',
    label: 'Temel Kavramlar & Kalıtım',
    description: 'Klonlama tanımı, DNA, mitokondriyal DNA ve klonlama türleri',
  },
  {
    id: 'SCNT_PROCESS',
    label: 'SCNT Laboratuvar Süreci',
    description: 'A/B/C koyunları, enükleasyon, G0 evresi ve embriyo aktarımı',
  },
  {
    id: 'ENVIRONMENT_ETHICS',
    label: 'Çevre, Çeşitlilik & Etik',
    description: 'Fenotip, çevre etkisi, genetik çeşitlilik ve biyoetik',
  },
];

export const SUB_TOPICS: SubTopicMeta[] = [
  { topicName: 'Temel Klonlama', mainTopicId: 'BASICS_HEREDITY', suggestedVideoId: 'video_cloning_basics' },
  { topicName: 'Mitokondriyal DNA', mainTopicId: 'BASICS_HEREDITY', suggestedVideoId: 'video_mtdna' },
  { topicName: 'Klonlama Türleri', mainTopicId: 'BASICS_HEREDITY', suggestedVideoId: 'video_therapeutic_vs_repro' },
  { topicName: 'Yumurta & Enükleasyon', mainTopicId: 'SCNT_PROCESS', suggestedVideoId: 'video_enucleation' },
  { topicName: 'B Koyunu & G0 Evresi', mainTopicId: 'SCNT_PROCESS', suggestedVideoId: 'video_g0_pause' },
  { topicName: 'Aktarım & Embriyo', mainTopicId: 'SCNT_PROCESS', suggestedVideoId: 'video_lab_fusion' },
  { topicName: 'Taşıyıcı Anne (C)', mainTopicId: 'SCNT_PROCESS', suggestedVideoId: 'video_sheep_c' },
  { topicName: 'Çevre & Etik', mainTopicId: 'ENVIRONMENT_ETHICS', suggestedVideoId: 'video_environment_ethics' },
];

export function topicMetaFor(diagram: VisualDiagramType): {
  topicName: string;
  mainTopicId: MainTopicId;
  mainTopicLabel: string;
  suggestedVideoId: string;
} {
  let topicName = 'Temel Klonlama';
  let suggestedVideoId = 'video_cloning_basics';
  let mainTopicId: MainTopicId = 'BASICS_HEREDITY';

  switch (diagram) {
    case 'SHEEP_A_OOCYTE':
    case 'ENUCLEATION':
    case 'TERMS_SCNT_TOOLS':
      topicName = 'Yumurta & Enükleasyon';
      suggestedVideoId = 'video_enucleation';
      mainTopicId = 'SCNT_PROCESS';
      break;
    case 'SHEEP_B_SOMATIC':
    case 'G0_SYNCHRONIZATION':
    case 'DOLLY_MAMMARY':
      topicName = 'B Koyunu & G0 Evresi';
      suggestedVideoId = 'video_g0_pause';
      mainTopicId = 'SCNT_PROCESS';
      break;
    case 'NUCLEAR_TRANSFER':
    case 'ELECTROFUSION_ACTIVATION':
    case 'LAB_CULTURE':
    case 'EMBRYO_DIVISION':
    case 'STAGES_FUSION_TIMELINE':
      topicName = 'Aktarım & Embriyo';
      suggestedVideoId = 'video_lab_fusion';
      mainTopicId = 'SCNT_PROCESS';
      break;
    case 'SHEEP_C_SURROGATE':
    case 'STAGES_BIRTH_OUTCOME':
      topicName = 'Taşıyıcı Anne (C)';
      suggestedVideoId = 'video_sheep_c';
      mainTopicId = 'SCNT_PROCESS';
      break;
    case 'MITOCHONDRIAL_DNA':
    case 'GENETIC_INHERITANCE':
      topicName = 'Mitokondriyal DNA';
      suggestedVideoId = 'video_mtdna';
      mainTopicId = 'BASICS_HEREDITY';
      break;
    case 'IDENTICAL_TWINS':
    case 'THERAPEUTIC_VS_REPRODUCTIVE':
    case 'CLONING_VS_ENGINEERING':
      topicName = 'Klonlama Türleri';
      suggestedVideoId = 'video_therapeutic_vs_repro';
      mainTopicId = 'BASICS_HEREDITY';
      break;
    case 'ENVIRONMENT_PHENOTYPE':
    case 'GENETIC_DIVERSITY_RISK':
    case 'ETHICS_CONSERVATION':
      topicName = 'Çevre & Etik';
      suggestedVideoId = 'video_environment_ethics';
      mainTopicId = 'ENVIRONMENT_ETHICS';
      break;
    default:
      topicName = 'Temel Klonlama';
      suggestedVideoId = 'video_cloning_basics';
      mainTopicId = 'BASICS_HEREDITY';
  }

  const mainTopicLabel = MAIN_TOPICS.find(m => m.id === mainTopicId)?.label ?? 'Temel Kavramlar & Kalıtım';
  return { topicName, mainTopicId, mainTopicLabel, suggestedVideoId };
}

export function formatTimeMs(ms: number): string {
  const totalSec = Math.max(0, Math.floor(ms / 1000));
  const m = Math.floor(totalSec / 60);
  const s = totalSec % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

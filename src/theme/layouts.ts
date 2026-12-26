export type AppLayoutId = 'MDN_DOCS' | 'TUBITAK_ACADEMIC';

export interface LayoutOption {
  id: AppLayoutId;
  badge: string;
  name: string;
  description: string;
}

export const LAYOUT_OPTIONS: LayoutOption[] = [
  {
    id: 'TUBITAK_ACADEMIC',
    badge: 'Görünüm 1',
    name: 'Akademik Rehber Görünümü',
    description: 'Üstte sabit numaralı menü çubuğu ve ferah tek sütunlu rehber düzeni.',
  },
  {
    id: 'MDN_DOCS',
    badge: 'Görünüm 2',
    name: 'Dokümantasyon Görünümü',
    description: 'Üstte sabit menüye ek olarak solda rehber listesi ve sağda içindekiler sütunu.',
  },
];

const LAYOUT_STORAGE_KEY = 'klonlab_layout_v1';

export function layoutOptionById(id?: string | null): LayoutOption {
  return LAYOUT_OPTIONS.find(l => l.id === id) ?? LAYOUT_OPTIONS[0];
}

export function loadSelectedLayoutId(): AppLayoutId {
  try {
    const saved = window.localStorage.getItem(LAYOUT_STORAGE_KEY);
    return layoutOptionById(saved).id;
  } catch {
    return 'TUBITAK_ACADEMIC';
  }
}

export function saveSelectedLayoutId(id: AppLayoutId): void {
  try {
    window.localStorage.setItem(LAYOUT_STORAGE_KEY, id);
  } catch {
    // ignore storage errors
  }
}

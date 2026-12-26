export type SheepRoleTarget = 'SHEEP_A' | 'SHEEP_B' | 'SHEEP_C';

export const SHEEP_ROLE_META: Record<SheepRoleTarget, { badge: string; title: string; shortSubtitle: string; analogyHint: string }> = {
  SHEEP_A: { badge: 'A', title: 'A Koyunu', shortSubtitle: 'Yumurta Vericisi', analogyHint: 'Boş mutfak' },
  SHEEP_B: { badge: 'B', title: 'B Koyunu', shortSubtitle: 'DNA Vericisi', analogyHint: 'Tarif kitabı' },
  SHEEP_C: { badge: 'C', title: 'C Koyunu', shortSubtitle: 'Taşıyıcı Anne', analogyHint: 'Sıcak sera' },
};

export interface SheepMatchItem {
  id: string;
  conceptTitle: string;
  clue: string;
  target: SheepRoleTarget;
  explanation: string;
}

export const ALL_SHEEP_MATCH_ITEMS: SheepMatchItem[] = [
  {
    "id": "m_a_cytoplasm",
    "conceptTitle": "Besleyici Sitoplazma",
    "clue": "Embriyonun ilk bölünmeleri için gerekli ortamı sağlar.",
    "target": "SHEEP_A",
    "explanation": "Sitoplazma yumurtadan gelir; yani A koyunundan sağlanır."
  },
  {
    "id": "m_a_enucleation",
    "conceptTitle": "Çekirdeği Çıkarılan Hücre",
    "clue": "Mikropipetle kendi DNA’sı boşaltılan alıcı yumurta.",
    "target": "SHEEP_A",
    "explanation": "Enükleasyon işlemi A koyunundan alınan yumurta hücresine uygulanır."
  },
  {
    "id": "m_a_mtdna",
    "conceptTitle": "Mitokondriyal DNA (mtDNA)",
    "clue": "Hücrenin enerji pillerinde kalan küçük DNA payı (~%1).",
    "target": "SHEEP_A",
    "explanation": "Çekirdek çıkarılsa da yumurta içindeki mitokondriler A koyunundan kalır."
  },
  {
    "id": "m_a_kitchen",
    "conceptTitle": "Donanımlı Boş Mutfak",
    "clue": "İçinde eski tarif çıkarılmış, yeni tarifi bekleyen ortam.",
    "target": "SHEEP_A",
    "explanation": "A koyununun çekirdeksiz yumurtası, embriyoyu başlatan boş mutfak gibidir."
  },
  {
    "id": "m_b_nuclear_dna",
    "conceptTitle": "Çekirdek DNA’sı (~%99)",
    "clue": "Doğan kuzunun kime benzeyeceğini belirleyen ana şifre.",
    "target": "SHEEP_B",
    "explanation": "Klon kuzunun genetik kopyası olduğu canlı, çekirdek DNA’sını veren B koyunudur."
  },
  {
    "id": "m_b_mammary",
    "conceptTitle": "Meme Bezi Hücresi (2n)",
    "clue": "Dolly’de kullanılan yetişkin vücut (somatik) hücresi.",
    "target": "SHEEP_B",
    "explanation": "Yetişkin beyaz yüzlü B koyunundan alınan 2n vücut hücresi kullanıldı."
  },
  {
    "id": "m_b_g0",
    "conceptTitle": "G0 Dinlenme Evresi",
    "clue": "Besin azaltılarak bölünmesi durdurulan verici hücre.",
    "target": "SHEEP_B",
    "explanation": "B koyununun vücut hücresi aktarım öncesi G0 evresine alınır."
  },
  {
    "id": "m_b_recipe",
    "conceptTitle": "Ana Tarif Kitabı",
    "clue": "Tüy rengi ve vücut planının yazılı olduğu tam plan.",
    "target": "SHEEP_B",
    "explanation": "Tam DNA planını (tarif kitabını) B koyununun çekirdeği sağlar."
  },
  {
    "id": "m_c_gestation",
    "conceptTitle": "148 Günlük Gebelik",
    "clue": "Embriyonun rahimde güvenle büyüyüp doğduğu süreç.",
    "target": "SHEEP_C",
    "explanation": "Embriyo C koyununun rahmine aktarılır ve yaklaşık 148 gün gelişir."
  },
  {
    "id": "m_c_zero_dna",
    "conceptTitle": "Sıfır DNA Katkısı",
    "clue": "Yavruyu doğurur ama genetik olarak katkısı yoktur.",
    "target": "SHEEP_C",
    "explanation": "Taşıyıcı anne olan C koyunu kuzuya çekirdek veya mtDNA vermez."
  },
  {
    "id": "m_c_uterus",
    "conceptTitle": "Rahim & Beslenme Desteği",
    "clue": "Embriyonun tutunduğu ve korunduğu güvenli ortam.",
    "target": "SHEEP_C",
    "explanation": "C koyunu embriyonun tutunup büyümesi için gebelik ortamını sağlar."
  },
  {
    "id": "m_c_greenhouse",
    "conceptTitle": "Sıcak Sera Benzetmesi",
    "clue": "Tohumu büyütür ama tohumun türünü değiştirmez.",
    "target": "SHEEP_C",
    "explanation": "Taşıyıcı C koyunu tohumun (DNA’nın) genini değiştirmeyen sıcak sera gibidir."
  }
];

export function buildShuffledRound(roundSize = 8): SheepMatchItem[] {
  const byRole: Record<SheepRoleTarget, SheepMatchItem[]> = { SHEEP_A: [], SHEEP_B: [], SHEEP_C: [] };
  for (const item of ALL_SHEEP_MATCH_ITEMS) byRole[item.target].push(item);
  const shuffle = <T,>(arr: T[]): T[] => {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  const guaranteed = [
    ...shuffle(byRole.SHEEP_A).slice(0, 2),
    ...shuffle(byRole.SHEEP_B).slice(0, 2),
    ...shuffle(byRole.SHEEP_C).slice(0, 2),
  ];
  const gIds = new Set(guaranteed.map(i => i.id));
  const rest = shuffle(ALL_SHEEP_MATCH_ITEMS.filter(i => !gIds.has(i.id)));
  return shuffle([...guaranteed, ...rest.slice(0, Math.max(0, roundSize - guaranteed.length))]);
}

import type { VideoLesson, VideoScene } from '../types';
import { findLessonById } from './videoLibrary';

export interface PocketReelSpec {
  id: string;
  lessonId: string;
  sceneIndex: number;
  tag: string;
  hookTitle: string;
  takeawayChip: string;
  accentColor: string;
}

export interface ResolvedPocketReel {
  spec: PocketReelSpec;
  lesson: VideoLesson;
  scene: VideoScene;
  startMs: number;
  endMs: number;
  durationSec: number;
  durationLabel: string;
}

export const POCKET_REEL_SPECS: PocketReelSpec[] = [
  {
    "id": "reel_dolly_1996",
    "lessonId": "video_dolly_full",
    "sceneIndex": 0,
    "tag": "DOLLY SIRRI",
    "hookTitle": "1996: İmkânsız Denilen Doğum",
    "takeawayChip": "Yetişkin hücreden ilk memeli",
    "accentColor": "#38BDF8"
  },
  {
    "id": "reel_three_sheep",
    "lessonId": "video_dolly_full",
    "sceneIndex": 1,
    "tag": "3 KOYUN MODELİ",
    "hookTitle": "Mutfak + Tarif + Fırın",
    "takeawayChip": "A yumurta • B DNA • C taşıyıcı",
    "accentColor": "#38BDF8"
  },
  {
    "id": "reel_277_to_1",
    "lessonId": "video_dolly_full",
    "sceneIndex": 5,
    "tag": "ŞAŞIRTICI GERÇEK",
    "hookTitle": "277 Denemeden Tek 1 Kuzu!",
    "takeawayChip": "Klonlama verimi çok düşüktür",
    "accentColor": "#38BDF8"
  },
  {
    "id": "reel_enucleation",
    "lessonId": "video_sheep_a",
    "sceneIndex": 1,
    "tag": "A KOYUNU",
    "hookTitle": "Eski Tarifi Çıkar: Enükleasyon",
    "takeawayChip": "Yumurtanın eski çekirdeği alınır",
    "accentColor": "#38BDF8"
  },
  {
    "id": "reel_g0_pause",
    "lessonId": "video_sheep_b",
    "sceneIndex": 2,
    "tag": "B KOYUNU",
    "hookTitle": "G0 Uykusu: Duraklat Tuşu",
    "takeawayChip": "Besin azalır, hücre sıfırlanır",
    "accentColor": "#38BDF8"
  },
  {
    "id": "reel_electric_spark",
    "lessonId": "video_lab_fusion",
    "sceneIndex": 1,
    "tag": "LABORATUVAR",
    "hookTitle": "Elektrik Kıvılcımı Ne Yapar?",
    "takeawayChip": "Hem kaynaştırır hem başlatır",
    "accentColor": "#38BDF8"
  },
  {
    "id": "reel_surrogate_dna",
    "lessonId": "video_sheep_c",
    "sceneIndex": 1,
    "tag": "SINAV TUZAĞI",
    "hookTitle": "Taşıyıcı Anne DNA Verir mi?",
    "takeawayChip": "C koyunu: %0 DNA katkısı",
    "accentColor": "#38BDF8"
  },
  {
    "id": "reel_mtdna",
    "lessonId": "video_mtdna",
    "sceneIndex": 0,
    "tag": "%1 GİZLİ DETAY",
    "hookTitle": "Hücrenin Enerji Pili: mtDNA",
    "takeawayChip": "Mitokondriler A koyunundan kalır",
    "accentColor": "#38BDF8"
  },
  {
    "id": "reel_identical_twins",
    "lessonId": "video_twins",
    "sceneIndex": 0,
    "tag": "DOĞA ÖRNEĞİ",
    "hookTitle": "Doğal Klon: Tek Yumurta İkizi",
    "takeawayChip": "Tek embriyo ikiye bölünür",
    "accentColor": "#38BDF8"
  },
  {
    "id": "reel_therapeutic",
    "lessonId": "video_therapeutic_vs_repro",
    "sceneIndex": 0,
    "tag": "KARŞILAŞTIRMA",
    "hookTitle": "Yeni Araba mı, Yedek Parça mı?",
    "takeawayChip": "Üreme vs Tedavi amaçlı klonlama",
    "accentColor": "#38BDF8"
  },
  {
    "id": "reel_copy_vs_edit",
    "lessonId": "video_cloning_vs_eng",
    "sceneIndex": 0,
    "tag": "SINAV TUZAĞI",
    "hookTitle": "Kopyala vs Düzenle!",
    "takeawayChip": "Klonlama ≠ Genetik mühendisliği",
    "accentColor": "#38BDF8"
  },
  {
    "id": "reel_environment",
    "lessonId": "video_environment_ethics",
    "sceneIndex": 0,
    "tag": "ÇEVRE & ETİK",
    "hookTitle": "İki Tohum, İki Farklı Bahçe",
    "takeawayChip": "Aynı DNA ≠ aynı davranış",
    "accentColor": "#38BDF8"
  },
  {
    "id": "reel_dolly_g0",
    "lessonId": "video_dolly_full",
    "sceneIndex": 2,
    "tag": "DOLLY • ADIM 1",
    "hookTitle": "Meme Hücresi & G0 Uykusu",
    "takeawayChip": "Bölünme durdurulup sıfırlanır",
    "accentColor": "#38BDF8"
  },
  {
    "id": "reel_dolly_enuc",
    "lessonId": "video_dolly_full",
    "sceneIndex": 3,
    "tag": "DOLLY • ADIM 2",
    "hookTitle": "Mikropipetle Çekirdek Çıkarma",
    "takeawayChip": "Sitoplazma & mitokondri korunur",
    "accentColor": "#38BDF8"
  },
  {
    "id": "reel_dolly_fusion",
    "lessonId": "video_dolly_full",
    "sceneIndex": 4,
    "tag": "DOLLY • ADIM 3",
    "hookTitle": "Birleştirme ve Kıvılcım",
    "takeawayChip": "SCNT ile bölünme başlar",
    "accentColor": "#38BDF8"
  },
  {
    "id": "reel_dolly_identity",
    "lessonId": "video_dolly_full",
    "sceneIndex": 6,
    "tag": "DOLLY • KİMLİK",
    "hookTitle": "Dolly Kime Benzedi?",
    "takeawayChip": "Ana şifre B’den, mtDNA A’dan",
    "accentColor": "#38BDF8"
  },
  {
    "id": "reel_dolly_telomere",
    "lessonId": "video_dolly_full",
    "sceneIndex": 7,
    "tag": "DOLLY • ETİK",
    "hookTitle": "Telomerler, Yaş ve Tartışmalar",
    "takeawayChip": "Aşınmış bağcık ucu benzetmesi",
    "accentColor": "#38BDF8"
  },
  {
    "id": "reel_a_why_egg",
    "lessonId": "video_sheep_a",
    "sceneIndex": 0,
    "tag": "A KOYUNU",
    "hookTitle": "Neden Yumurta Hücresi Gerekir?",
    "takeawayChip": "Donanımlı boş mutfak ortamı",
    "accentColor": "#38BDF8"
  },
  {
    "id": "reel_a_battery",
    "lessonId": "video_sheep_a",
    "sceneIndex": 2,
    "tag": "A KOYUNU • mtDNA",
    "hookTitle": "Sitoplazmadaki Gizli Pil",
    "takeawayChip": "Enerji üreten mitokondriler",
    "accentColor": "#38BDF8"
  },
  {
    "id": "reel_a_summary",
    "lessonId": "video_sheep_a",
    "sceneIndex": 3,
    "tag": "HIZLI ÖZET",
    "hookTitle": "A Koyunu Tam Olarak Ne Verir?",
    "takeawayChip": "Çekirdeksiz yumurta + mtDNA",
    "accentColor": "#38BDF8"
  },
  {
    "id": "reel_b_source",
    "lessonId": "video_sheep_b",
    "sceneIndex": 0,
    "tag": "B KOYUNU",
    "hookTitle": "Kopyalanan Bilgi Nereden Gelir?",
    "takeawayChip": "Ana yemek tarifi kitabı (DNA)",
    "accentColor": "#38BDF8"
  },
  {
    "id": "reel_b_mammary",
    "lessonId": "video_sheep_b",
    "sceneIndex": 1,
    "tag": "B KOYUNU",
    "hookTitle": "Neden Deri veya Meme Hücresi?",
    "takeawayChip": "Tüm DNA tek vücut hücresinde",
    "accentColor": "#38BDF8"
  },
  {
    "id": "reel_b_summary",
    "lessonId": "video_sheep_b",
    "sceneIndex": 3,
    "tag": "HIZLI ÖZET",
    "hookTitle": "Klon Kime Benzer?",
    "takeawayChip": "Genetik kopya = B koyunu",
    "accentColor": "#38BDF8"
  },
  {
    "id": "reel_lab_swap",
    "lessonId": "video_lab_fusion",
    "sceneIndex": 0,
    "tag": "LABORATUVAR",
    "hookTitle": "Çipi Değiştir: Çekirdek Transferi",
    "takeawayChip": "B çekirdeği boş yumurtaya",
    "accentColor": "#38BDF8"
  },
  {
    "id": "reel_lab_blastocyst",
    "lessonId": "video_lab_fusion",
    "sceneIndex": 2,
    "tag": "EMBRİYO",
    "hookTitle": "1 → 2 → 4 → Blastosist",
    "takeawayChip": "Kartopu gibi hücre bölünmesi",
    "accentColor": "#38BDF8"
  },
  {
    "id": "reel_lab_transfer",
    "lessonId": "video_lab_fusion",
    "sceneIndex": 3,
    "tag": "NAKİL",
    "hookTitle": "Taşıyıcı Anneye Nakil Zamanı",
    "takeawayChip": "Blastosist rahme yerleştirilir",
    "accentColor": "#38BDF8"
  },
  {
    "id": "reel_c_greenhouse",
    "lessonId": "video_sheep_c",
    "sceneIndex": 0,
    "tag": "C KOYUNU",
    "hookTitle": "Sıcak Sera: Embriyoyu Büyütmek",
    "takeawayChip": "Güvenli gelişim ortamı sağlar",
    "accentColor": "#38BDF8"
  },
  {
    "id": "reel_c_148_days",
    "lessonId": "video_sheep_c",
    "sceneIndex": 2,
    "tag": "DOĞUM",
    "hookTitle": "148 Gün Sonra Doğum!",
    "takeawayChip": "Gebelik tamamlanır, kuzu doğar",
    "accentColor": "#38BDF8"
  },
  {
    "id": "reel_basics_copy",
    "lessonId": "video_cloning_basics",
    "sceneIndex": 0,
    "tag": "TEMEL KAVRAM",
    "hookTitle": "Fotokopi Benzetmesi: Klonlama",
    "takeawayChip": "Aynı planın kopyasını üretmek",
    "accentColor": "#38BDF8"
  },
  {
    "id": "reel_basics_clone",
    "lessonId": "video_cloning_basics",
    "sceneIndex": 1,
    "tag": "TEMEL KAVRAM",
    "hookTitle": "Elde Edilen Canlıya Klon Denir",
    "takeawayChip": "Aynı kalıptan çıkan ikiz gibi",
    "accentColor": "#38BDF8"
  },
  {
    "id": "reel_basics_summary",
    "lessonId": "video_cloning_basics",
    "sceneIndex": 2,
    "tag": "HIZLI ÖZET",
    "hookTitle": "Klonlamada Sperm Gerekir mi?",
    "takeawayChip": "Hayır, döllenme olmadan üretilir",
    "accentColor": "#38BDF8"
  },
  {
    "id": "reel_dna_library",
    "lessonId": "video_dna_nucleus",
    "sceneIndex": 0,
    "tag": "HÜCRE • DNA",
    "hookTitle": "Hücrenin Kütüphanesi: Çekirdek",
    "takeawayChip": "Şehrin yönetim binası gibidir",
    "accentColor": "#38BDF8"
  },
  {
    "id": "reel_dna_manual",
    "lessonId": "video_dna_nucleus",
    "sceneIndex": 1,
    "tag": "HÜCRE • DNA",
    "hookTitle": "Kitapların İçindeki Yazı: DNA",
    "takeawayChip": "Canlının kullanım kılavuzu",
    "accentColor": "#38BDF8"
  },
  {
    "id": "reel_dna_2n_vs_n",
    "lessonId": "video_dna_nucleus",
    "sceneIndex": 2,
    "tag": "SINAV TUZAĞI",
    "hookTitle": "Vücut (2n) vs Üreme (n) Hücresi",
    "takeawayChip": "Tam kitap vs yarım kitap",
    "accentColor": "#38BDF8"
  },
  {
    "id": "reel_enuc_space",
    "lessonId": "video_enucleation",
    "sceneIndex": 0,
    "tag": "ENÜKLEASYON",
    "hookTitle": "Yeni Dosya Önce Yer Açar",
    "takeawayChip": "Eski çekirdek tamamen sökülür",
    "accentColor": "#38BDF8"
  },
  {
    "id": "reel_enuc_safe",
    "lessonId": "video_enucleation",
    "sceneIndex": 1,
    "tag": "ENÜKLEASYON",
    "hookTitle": "Sitoplazma Zarar Görmez",
    "takeawayChip": "Dikkatli mikropipet tekniği",
    "accentColor": "#38BDF8"
  },
  {
    "id": "reel_enuc_risk",
    "lessonId": "video_enucleation",
    "sceneIndex": 2,
    "tag": "KRİTİK RİSK",
    "hookTitle": "Çıkarılmazsa Ne Olur?",
    "takeawayChip": "İki şoförlü araba: DNA fazlası!",
    "accentColor": "#38BDF8"
  },
  {
    "id": "reel_g0_athlete",
    "lessonId": "video_g0_pause",
    "sceneIndex": 0,
    "tag": "G0 EVRESİ",
    "hookTitle": "Koşan Atleti Durdurmak",
    "takeawayChip": "Hücre bekleme/pause moduna alınır",
    "accentColor": "#38BDF8"
  },
  {
    "id": "reel_g0_starve",
    "lessonId": "video_g0_pause",
    "sceneIndex": 1,
    "tag": "G0 EVRESİ",
    "hookTitle": "Az Besin → Uyku Modu",
    "takeawayChip": "Ekranı kilitlemek gibi duraklar",
    "accentColor": "#38BDF8"
  },
  {
    "id": "reel_g0_reset",
    "lessonId": "video_g0_pause",
    "sceneIndex": 2,
    "tag": "G0 EVRESİ",
    "hookTitle": "Sıfırdan Başlangıç: Fabrika Ayarı",
    "takeawayChip": "Hücre yeniden programlanmaya hazır",
    "accentColor": "#38BDF8"
  },
  {
    "id": "reel_mtdna_origin",
    "lessonId": "video_mtdna",
    "sceneIndex": 1,
    "tag": "mtDNA",
    "hookTitle": "Mitokondri Nereden Gelir?",
    "takeawayChip": "Yumurtayı veren A koyunundan",
    "accentColor": "#38BDF8"
  },
  {
    "id": "reel_mtdna_99",
    "lessonId": "video_mtdna",
    "sceneIndex": 2,
    "tag": "YÜZDE 99!",
    "hookTitle": "Klon Neden %100 Değil ~%99?",
    "takeawayChip": "mtDNA küçük ama gerçek bir fark",
    "accentColor": "#38BDF8"
  },
  {
    "id": "reel_twins_why",
    "lessonId": "video_twins",
    "sceneIndex": 1,
    "tag": "İKİZLER",
    "hookTitle": "Neden Doğal Klon Sayılırlar?",
    "takeawayChip": "Aynı döllenmiş yumurtadan iki eşit kitap",
    "accentColor": "#38BDF8"
  },
  {
    "id": "reel_twins_life",
    "lessonId": "video_twins",
    "sceneIndex": 2,
    "tag": "İKİZLER",
    "hookTitle": "Aynı Gen, Farklı Deneyim",
    "takeawayChip": "Yaşam deneyimleri kişiliği ayırır",
    "accentColor": "#38BDF8"
  },
  {
    "id": "reel_therap_repro",
    "lessonId": "video_therapeutic_vs_repro",
    "sceneIndex": 1,
    "tag": "ÜREME AMAÇLI",
    "hookTitle": "Üreme Amaçlı Klonlama Nedir?",
    "takeawayChip": "Tam bir canlı üretmek (Dolly)",
    "accentColor": "#38BDF8"
  },
  {
    "id": "reel_therap_cells",
    "lessonId": "video_therapeutic_vs_repro",
    "sceneIndex": 2,
    "tag": "TEDAVİ AMAÇLI",
    "hookTitle": "Terapötik Klonlama Nedir?",
    "takeawayChip": "Hasarlı doku için hücre tamiri",
    "accentColor": "#38BDF8"
  },
  {
    "id": "reel_eng_combo",
    "lessonId": "video_cloning_vs_eng",
    "sceneIndex": 1,
    "tag": "BİYOTEKNOLOJİ",
    "hookTitle": "İkisi Birlikte Kullanılabilir mi?",
    "takeawayChip": "Önce geni düzenle, sonra çoğalt",
    "accentColor": "#38BDF8"
  },
  {
    "id": "reel_eng_diversity",
    "lessonId": "video_cloning_vs_eng",
    "sceneIndex": 2,
    "tag": "RİSK UYARISI",
    "hookTitle": "Genetik Çeşitlilik Neden Önemli?",
    "takeawayChip": "Tek tip canlı salgına açıktır",
    "accentColor": "#38BDF8"
  },
  {
    "id": "reel_env_behavior",
    "lessonId": "video_environment_ethics",
    "sceneIndex": 1,
    "tag": "ÇEVRE ETKİSİ",
    "hookTitle": "Davranışlar Kopyalanabilir mi?",
    "takeawayChip": "Hayır, kişilik çevreyle şekillenir",
    "accentColor": "#38BDF8"
  },
  {
    "id": "reel_env_ethics",
    "lessonId": "video_environment_ethics",
    "sceneIndex": 2,
    "tag": "ETİK KURALLAR",
    "hookTitle": "Neden Etik Kurallar Gerekir?",
    "takeawayChip": "Bilim insanları güvenlik sınırı çizer",
    "accentColor": "#38BDF8"
  }
];

export function getAllResolvedReels(): ResolvedPocketReel[] {
  const out: ResolvedPocketReel[] = [];
  for (const spec of POCKET_REEL_SPECS) {
    const lesson = findLessonById(spec.lessonId);
    if (!lesson) continue;
    const scene = lesson.scenes[spec.sceneIndex];
    if (!scene) continue;
    const startMs = scene.startMs ?? 0;
    const nextScene = lesson.scenes[spec.sceneIndex + 1];
    const endMs = nextScene ? nextScene.startMs : (lesson.totalDurationMs || startMs + scene.durationSeconds * 1000);
    const durationSec = Math.max(1, Math.round(Math.max(1000, endMs - startMs) / 1000));
    out.push({
      spec,
      lesson,
      scene,
      startMs,
      endMs,
      durationSec,
      durationLabel: `${durationSec} sn`,
    });
  }
  return out;
}

export function buildRankedFeed(likedReelIds: string[], savedReelIds: string[], filterSavedOnly = false): ResolvedPocketReel[] {
  const all = getAllResolvedReels();
  if (filterSavedOnly) {
    return all.filter(r => savedReelIds.includes(r.spec.id));
  }
  const likedLessons = new Set(all.filter(r => likedReelIds.includes(r.spec.id)).map(r => r.lesson.id));
  const scored = all.map((r, i) => ({
    r,
    score:
      (likedLessons.has(r.lesson.id) ? 1.5 : 0) +
      (savedReelIds.includes(r.spec.id) ? 1.0 : 0) +
      (i < 12 ? 2.0 : 0) +
      Math.random() * 0.8,
  }));
  scored.sort((a, b) => b.score - a.score);
  const arranged: ResolvedPocketReel[] = [];
  const pool = scored.map(s => s.r);
  while (pool.length > 0) {
    const lastLesson = arranged.length > 0 ? arranged[arranged.length - 1].lesson.id : '';
    const diffIdx = pool.findIndex(r => r.lesson.id !== lastLesson);
    const pickIdx = diffIdx >= 0 ? diffIdx : 0;
    arranged.push(pool.splice(pickIdx, 1)[0]);
  }
  return arranged;
}

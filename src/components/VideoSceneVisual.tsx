import type { VideoVisualSceneType } from '../types';

interface Props {
  sceneType: VideoVisualSceneType;
  photoUrl?: string | null;
  title: string;
  analogyTag: string;
  accentColor?: string;
}

const SCENE_EMOJI_GLYPHS: Record<VideoVisualSceneType, { badge: string; diagramLabel: string; accent: string }> = {
  DOLLY_INTRO_1996: { badge: '1996', diagramLabel: 'Roslin Enstitüsü • İlk Memeli Klon', accent: '#2563EB' },
  DOLLY_THREE_SHEEP: { badge: 'A·B·C', diagramLabel: '3 Koyunlu Klonlama Modeli', accent: '#0EA5E9' },
  DOLLY_MAMMARY_G0: { badge: 'G0', diagramLabel: 'Meme Hücresi → Dinlenme Evresi', accent: '#F59E0B' },
  DOLLY_ENUCLEATION_PIPE: { badge: 'n−', diagramLabel: 'Mikropipetle Çekirdek Çıkarma', accent: '#EF4444' },
  DOLLY_FUSION_SPARK: { badge: '⚡', diagramLabel: 'Elektrik Uyarısı & Birleşme', accent: '#8B5CF6' },
  DOLLY_FUNNEL_277_1: { badge: '277→1', diagramLabel: '277 Denemeden Tek 1 Canlı Kuzu', accent: '#F59E0B' },
  DOLLY_BIRTH_IDENTITY: { badge: '%99 B', diagramLabel: 'Dolly = B Koyununun Genetik Kopyası', accent: '#10B981' },
  DOLLY_TELOMERE_ETHICS: { badge: 'DNA', diagramLabel: 'Telomerler & Bilimsel Etik', accent: '#6366F1' },
  SHEEP_A_KITCHEN: { badge: 'A', diagramLabel: 'Boş Mutfak (Yumurta Sitoplazması)', accent: '#0EA5E9' },
  SHEEP_A_EMPTY_NOTEBOOK: { badge: '−n', diagramLabel: 'Eski Tarif Çıkarılır (Enükleasyon)', accent: '#EF4444' },
  SHEEP_A_BATTERY_MTDNA: { badge: 'mtDNA', diagramLabel: 'Sitoplazmadaki Enerji Pili (~%1)', accent: '#F59E0B' },
  SHEEP_B_RECIPE_BOOK: { badge: 'B', diagramLabel: 'Ana Tarif Kitabı (Vücut Hücresi DNA)', accent: '#2563EB' },
  SHEEP_B_USB_CODE: { badge: '2n', diagramLabel: 'Tam Genetik Şifre (USB Bellek)', accent: '#3B82F6' },
  SHEEP_B_PAUSE_G0: { badge: 'G0', diagramLabel: 'Duraklat Tuşu: Sıfırlama Evresi', accent: '#F59E0B' },
  LAB_SWAP_CHIP: { badge: 'SCNT', diagramLabel: 'Çipi Değiştir: Çekirdek Aktarımı', accent: '#8B5CF6' },
  LAB_JUMP_START: { badge: '⚡', diagramLabel: 'Elektrik Kıvılcımı (Aktivasyon)', accent: '#F59E0B' },
  LAB_CELL_DIVISION: { badge: '1→8', diagramLabel: 'Hızlı Hücre Bölünmesi & Blastosist', accent: '#10B981' },
  SHEEP_C_GREENHOUSE: { badge: 'C', diagramLabel: 'Sıcak Sera (Taşıyıcı Anne Rahmi)', accent: '#10B981' },
  SHEEP_C_NO_DNA: { badge: '%0', diagramLabel: 'Taşıyıcı Anne DNA Aktarmaz', accent: '#0EA5E9' },
  TERM_PHOTOCOPY: { badge: 'CTRL+C', diagramLabel: 'Klonlama: Genetik Fotokopi', accent: '#2563EB' },
  TERM_DNA_LIBRARY: { badge: '2n', diagramLabel: 'Çekirdekteki Dev DNA Kütüphanesi', accent: '#6366F1' },
  TERM_TWINS_SPLIT: { badge: '1→2', diagramLabel: 'Doğal Klon: Tek Yumurta İkizi', accent: '#0EA5E9' },
  TERM_CAR_VS_SPARE_PARTS: { badge: '2 TÜR', diagramLabel: 'Yeni Araba vs Yedek Parça', accent: '#10B981' },
  TERM_EDIT_VS_COPY: { badge: '≠', diagramLabel: 'Kopyalama ≠ Gen Düzenleme', accent: '#EF4444' },
  TERM_ENVIRONMENT_SEEDS: { badge: 'ÇEVRE', diagramLabel: 'Aynı Tohum, Farklı Bahçe', accent: '#22C55E' },
};

export function VideoSceneVisual({ sceneType, photoUrl, title, analogyTag, accentColor }: Props) {
  const meta = SCENE_EMOJI_GLYPHS[sceneType] ?? {
    badge: 'LAB',
    diagramLabel: title,
    accent: '#2563EB',
  };
  const accent = accentColor ?? meta.accent;

  return (
    <div className="relative w-full h-full min-h-[220px] overflow-hidden rounded-2xl border border-white/15 bg-slate-950 flex flex-col items-center justify-center p-6 text-center">
      {photoUrl && (
        <img
          src={photoUrl}
          alt={title}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover opacity-45"
        />
      )}
      <div
        className="absolute inset-0"
        style={{
          background: photoUrl
            ? 'linear-gradient(180deg, rgba(10,20,38,0.45) 0%, rgba(10,20,38,0.88) 100%)'
            : `radial-gradient(circle at 50% 35%, ${accent}38 0%, #0B1220 75%)`,
        }}
      />

      {/* Animated SVG visual motif */}
      <div className="relative z-10 flex flex-col items-center gap-3">
        <div className="relative flex items-center justify-center w-24 h-24">
          <div
            className="absolute inset-0 rounded-full kl-pulse-ring"
            style={{ border: `2px solid ${accent}` }}
          />
          <div
            className="w-20 h-20 rounded-full flex items-center justify-center font-display font-bold text-xl tracking-tight text-white shadow-lg"
            style={{
              background: `linear-gradient(135deg, ${accent}, #0F172A)`,
              border: `2px solid ${accent}`,
            }}
          >
            {meta.badge}
          </div>
        </div>

        <p className="text-xs font-semibold uppercase tracking-widest text-sky-200/90">
          {analogyTag}
        </p>
        <p className="text-sm sm:text-base font-medium text-white/95 max-w-md leading-snug">
          {meta.diagramLabel}
        </p>

        {sceneType === 'DOLLY_FUNNEL_277_1' && (
          <div className="mt-2 flex items-center gap-2 text-xs text-amber-200 font-mono-num">
            <span>277 Yumurta</span>
            <span>→</span>
            <span>29 Embriyo</span>
            <span>→</span>
            <span className="font-bold text-emerald-300">1 Dolly</span>
          </div>
        )}
        {sceneType === 'DOLLY_THREE_SHEEP' && (
          <div className="mt-2 grid grid-cols-3 gap-2 text-[11px] font-semibold">
            <span className="px-2.5 py-1 rounded-lg bg-sky-500/20 text-sky-100 border border-sky-400/30">A · Yumurta</span>
            <span className="px-2.5 py-1 rounded-lg bg-amber-500/20 text-amber-100 border border-amber-400/30">B · DNA (%99)</span>
            <span className="px-2.5 py-1 rounded-lg bg-emerald-500/20 text-emerald-100 border border-emerald-400/30">C · Rahim (%0)</span>
          </div>
        )}
      </div>
    </div>
  );
}

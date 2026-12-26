import type { VideoLesson } from '../types';

interface Props {
  lesson: VideoLesson;
  className?: string;
}

export function LessonThumbnail({ lesson, className = 'h-36 w-full' }: Props) {
  if (lesson.thumbnailUrl) {
    return (
      <div className={`relative overflow-hidden bg-slate-900 ${className}`}>
        <img
          src={lesson.thumbnailUrl}
          alt={lesson.title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
      </div>
    );
  }

  const art = LESSON_COVER_ART[lesson.id] ?? DEFAULT_ART;

  return (
    <div
      className={`relative overflow-hidden flex items-center justify-center ${className}`}
      style={{
        background: `linear-gradient(135deg, ${art.bgFrom} 0%, ${art.bgTo} 100%)`,
      }}
    >
      <svg
        viewBox="0 0 360 150"
        className="w-full h-full"
        role="img"
        aria-label={lesson.title}
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <radialGradient id={`lg_${lesson.id}`} cx="78%" cy="32%" r="60%">
            <stop offset="0%" stopColor={art.accent} stopOpacity="0.42" />
            <stop offset="100%" stopColor={art.accent} stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="360" height="150" fill={`url(#lg_${lesson.id})`} />
        {/* Subtle lab grid */}
        <g opacity="0.14" stroke="#ffffff" strokeWidth="0.7">
          <line x1="0" y1="38" x2="360" y2="38" />
          <line x1="0" y1="75" x2="360" y2="75" />
          <line x1="0" y1="112" x2="360" y2="112" />
          <line x1="90" y1="0" x2="90" y2="150" />
          <line x1="180" y1="0" x2="180" y2="150" />
          <line x1="270" y1="0" x2="270" y2="150" />
        </g>

        {renderArtMotif(lesson.id, art.accent, art.secondary)}

        {/* Crisp corner topic badge */}
        <g transform="translate(18, 18)">
          <rect width={Math.max(74, art.tag.length * 7.6 + 18)} height="22" rx="6" fill="rgba(255,255,255,0.14)" stroke="rgba(255,255,255,0.22)" />
          <text
            x="10"
            y="15"
            fill="#F8FAFC"
            fontSize="10"
            fontWeight="700"
            letterSpacing="0.06em"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            {art.tag}
          </text>
        </g>
        <text
          x="18"
          y="130"
          fill="#E2E8F0"
          fontSize="12"
          fontWeight="600"
          fontFamily="Plus Jakarta Sans, sans-serif"
          opacity="0.95"
        >
          {art.caption}
        </text>
      </svg>
    </div>
  );
}

interface CoverStyle {
  bgFrom: string;
  bgTo: string;
  accent: string;
  secondary: string;
  tag: string;
  caption: string;
}

const DEFAULT_ART: CoverStyle = {
  bgFrom: '#0F172A',
  bgTo: '#1E3A8A',
  accent: '#38BDF8',
  secondary: '#FBBF24',
  tag: 'BİYOLOJİ',
  caption: 'Sesli Laboratuvar Dersi',
};

const LESSON_COVER_ART: Record<string, CoverStyle> = {
  video_cloning_basics: {
    bgFrom: '#0B1933',
    bgTo: '#1D4ED8',
    accent: '#38BDF8',
    secondary: '#FDE047',
    tag: 'TEMEL',
    caption: 'Genetik Fotokopi · Klon Nedir?',
  },
  video_dna_nucleus: {
    bgFrom: '#17153B',
    bgTo: '#4338CA',
    accent: '#818CF8',
    secondary: '#38BDF8',
    tag: 'DNA & 2n',
    caption: 'Çekirdekteki Dev Yaşam Kütüphanesi',
  },
  video_enucleation: {
    bgFrom: '#2B1120',
    bgTo: '#991B1B',
    accent: '#FB7185',
    secondary: '#FDE68A',
    tag: 'ENÜKLEASYON',
    caption: 'Mikropipetle Eski Çekirdeği Çıkarma',
  },
  video_g0_pause: {
    bgFrom: '#2A1A06',
    bgTo: '#B45309',
    accent: '#FBBF24',
    secondary: '#38BDF8',
    tag: 'G0 EVRESİ',
    caption: 'Hücre Döngüsünü Duraklat & Sıfırla',
  },
  video_mtdna: {
    bgFrom: '#072227',
    bgTo: '#0E7490',
    accent: '#2DD4BF',
    secondary: '#FBBF24',
    tag: 'mtDNA · %1',
    caption: 'Yumurta Sitoplazmasındaki Enerji Pili',
  },
  video_twins: {
    bgFrom: '#0D2137',
    bgTo: '#0284C7',
    accent: '#7DD3FC',
    secondary: '#A7F3D0',
    tag: 'DOĞAL KLON',
    caption: 'Tek Zigottan İki Özdeş İkiz',
  },
  video_therapeutic_vs_repro: {
    bgFrom: '#062620',
    bgTo: '#047857',
    accent: '#34D399',
    secondary: '#FBBF24',
    tag: '2 YÖNTEM',
    caption: 'Üreme vs Tedavi Amaçlı Klonlama',
  },
  video_cloning_vs_eng: {
    bgFrom: '#26143D',
    bgTo: '#7E22CE',
    accent: '#C084FC',
    secondary: '#38BDF8',
    tag: 'FARK NEDİR?',
    caption: 'Kopyalama ≠ Gen Düzenleme',
  },
  video_environment_ethics: {
    bgFrom: '#102A1D',
    bgTo: '#15803D',
    accent: '#86EFAC',
    secondary: '#FDE047',
    tag: 'ÇEVRE & ETİK',
    caption: 'Aynı Tohum, Farklı Bahçe',
  },
};

function renderArtMotif(lessonId: string, accent: string, secondary: string) {
  switch (lessonId) {
    case 'video_cloning_basics':
      return (
        <g transform="translate(215, 72)">
          <circle cx="-26" cy="0" r="32" fill={accent} opacity="0.22" stroke={accent} strokeWidth="2.5" />
          <circle cx="-26" cy="0" r="12" fill={secondary} opacity="0.9" />
          <path d="M12,0 L34,0" stroke="#F8FAFC" strokeWidth="2.5" strokeDasharray="4 4" />
          <polygon points="32,-5 42,0 32,5" fill="#F8FAFC" />
          <circle cx="72" cy="0" r="32" fill={accent} opacity="0.32" stroke="#F8FAFC" strokeWidth="2.5" />
          <circle cx="72" cy="0" r="12" fill={secondary} opacity="0.9" />
        </g>
      );

    case 'video_dna_nucleus':
      return (
        <g transform="translate(250, 74)">
          <circle cx="0" cy="0" r="46" fill={accent} opacity="0.18" stroke={accent} strokeWidth="2" />
          <circle cx="0" cy="0" r="28" fill="none" stroke={secondary} strokeWidth="2" strokeDasharray="6 4" />
          <path d="M-24,-18 C-10,-32 10,32 24,18" fill="none" stroke="#F8FAFC" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M-24,18 C-10,32 10,-32 24,-18" fill="none" stroke={accent} strokeWidth="3.5" strokeLinecap="round" />
          <line x1="-12" y1="-10" x2="-12" y2="10" stroke={secondary} strokeWidth="2" />
          <line x1="0" y1="-6" x2="0" y2="6" stroke={secondary} strokeWidth="2" />
          <line x1="12" y1="-10" x2="12" y2="10" stroke={secondary} strokeWidth="2" />
        </g>
      );

    case 'video_enucleation':
      return (
        <g transform="translate(215, 72)">
          <circle cx="0" cy="0" r="38" fill={secondary} opacity="0.2" stroke="#F8FAFC" strokeWidth="2.5" />
          <rect x="-78" y="-9" width="46" height="18" rx="4" fill="rgba(255,255,255,0.22)" stroke="#F8FAFC" strokeWidth="1.5" />
          <path d="M24,-8 L112,-14 L112,14 L24,8 Z" fill="rgba(255,255,255,0.18)" stroke={accent} strokeWidth="2" />
          <circle cx="48" cy="0" r="11" fill={accent} stroke="#F8FAFC" strokeWidth="1.8" />
          <path d="M65,0 L95,0" stroke={accent} strokeWidth="2.5" />
          <polygon points="93,-5 103,0 93,5" fill={accent} />
        </g>
      );

    case 'video_g0_pause':
      return (
        <g transform="translate(250, 74)">
          <circle cx="0" cy="0" r="42" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="8" />
          <path d="M0,-42 A42,42 0 1,1 -38,18" fill="none" stroke={accent} strokeWidth="8" strokeLinecap="round" />
          <rect x="-11" y="-15" width="7" height="30" rx="2" fill="#F8FAFC" />
          <rect x="4" y="-15" width="7" height="30" rx="2" fill="#F8FAFC" />
        </g>
      );

    case 'video_mtdna':
      return (
        <g transform="translate(245, 72)">
          <ellipse cx="0" cy="0" rx="56" ry="30" fill={accent} opacity="0.24" stroke={accent} strokeWidth="3" />
          <path d="M-40,0 Q-28,-18 -18,0 T4,0 T26,0 T42,0" fill="none" stroke={secondary} strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="0" cy="-14" r="5" fill="#F8FAFC" />
          <circle cx="22" cy="12" r="4" fill="#F8FAFC" />
        </g>
      );

    case 'video_twins':
      return (
        <g transform="translate(215, 72)">
          <circle cx="-22" cy="0" r="22" fill={accent} opacity="0.26" stroke="#F8FAFC" strokeWidth="2" />
          <path d="M2,-6 L36,-22 M2,6 L36,22" stroke="#F8FAFC" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="62" cy="-24" r="20" fill={secondary} opacity="0.35" stroke={secondary} strokeWidth="2.5" />
          <circle cx="62" cy="24" r="20" fill={secondary} opacity="0.35" stroke={secondary} strokeWidth="2.5" />
          <circle cx="62" cy="-24" r="7" fill="#F8FAFC" />
          <circle cx="62" cy="24" r="7" fill="#F8FAFC" />
        </g>
      );

    case 'video_therapeutic_vs_repro':
      return (
        <g transform="translate(245, 72)">
          <rect x="-52" y="-34" width="44" height="68" rx="10" fill="rgba(255,255,255,0.12)" stroke={accent} strokeWidth="2" />
          <circle cx="-30" cy="-4" r="11" fill={accent} opacity="0.85" />
          <rect x="8" y="-34" width="44" height="68" rx="10" fill="rgba(255,255,255,0.12)" stroke={secondary} strokeWidth="2" />
          <circle cx="24" cy="-8" r="6" fill={secondary} />
          <circle cx="36" cy="-8" r="6" fill={secondary} />
          <circle cx="30" cy="4" r="6" fill={secondary} />
        </g>
      );

    case 'video_cloning_vs_eng':
      return (
        <g transform="translate(245, 72)">
          <rect x="-56" y="-26" width="38" height="52" rx="8" fill={secondary} opacity="0.22" stroke={secondary} strokeWidth="2" />
          <line x1="-46" y1="-8" x2="-28" y2="-8" stroke="#F8FAFC" strokeWidth="2.5" />
          <line x1="-46" y1="6" x2="-28" y2="6" stroke="#F8FAFC" strokeWidth="2.5" />
          <text x="0" y="9" textAnchor="middle" fill="#F8FAFC" fontSize="24" fontWeight="700">≠</text>
          <rect x="18" y="-26" width="38" height="52" rx="8" fill={accent} opacity="0.28" stroke={accent} strokeWidth="2" />
          <line x1="28" y1="-8" x2="46" y2="-8" stroke={secondary} strokeWidth="2.5" />
          <circle cx="37" cy="8" r="5" fill="#F8FAFC" />
        </g>
      );

    default:
      return (
        <g transform="translate(245, 76)">
          <path d="M-36,24 C-36,-14 -12,-28 0,-28 C12,-28 36,-14 36,24 Z" fill={accent} opacity="0.2" stroke={accent} strokeWidth="2.5" />
          <line x1="-22" y1="22" x2="-22" y2="-8" stroke={secondary} strokeWidth="3" strokeLinecap="round" />
          <ellipse cx="-30" cy="-4" rx="10" ry="6" transform="rotate(-25 -30 -4)" fill={accent} />
          <line x1="22" y1="22" x2="22" y2="-16" stroke={secondary} strokeWidth="3" strokeLinecap="round" />
          <ellipse cx="30" cy="-14" rx="11" ry="6" transform="rotate(25 30 -14)" fill={accent} />
        </g>
      );
  }
}

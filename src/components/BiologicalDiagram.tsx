import type { VisualDiagramType } from '../types';

interface Props {
  diagramType: VisualDiagramType;
  height?: number;
  className?: string;
}

export function BiologicalDiagram({ diagramType, height = 180, className = '' }: Props) {
  return (
    <div
      className={`w-full overflow-hidden rounded-xl border border-[var(--kl-border)] bg-[var(--kl-chamber)]/60 flex items-center justify-center p-2 ${className}`}
      style={{ minHeight: height }}
    >
      <svg
        viewBox="0 0 420 180"
        className="w-full h-full"
        style={{ maxHeight: height }}
        role="img"
        aria-label={diagramType}
      >
        <defs>
          <radialGradient id="bioCellGlow" cx="45%" cy="40%" r="60%">
            <stop offset="0%" stopColor="var(--kl-primary-container)" stopOpacity="1" />
            <stop offset="100%" stopColor="var(--kl-tertiary-container)" stopOpacity="0.65" />
          </radialGradient>
          <radialGradient id="bioAmberGlow" cx="45%" cy="40%" r="60%">
            <stop offset="0%" stopColor="var(--kl-secondary-container)" stopOpacity="1" />
            <stop offset="100%" stopColor="var(--kl-chamber)" stopOpacity="0.7" />
          </radialGradient>
        </defs>

        {/* Subtle microscopy grid */}
        <g opacity="0.18" stroke="var(--kl-text-muted)" strokeWidth="0.6">
          <line x1="0" y1="45" x2="420" y2="45" />
          <line x1="0" y1="90" x2="420" y2="90" />
          <line x1="0" y1="135" x2="420" y2="135" />
          <line x1="105" y1="0" x2="105" y2="180" />
          <line x1="210" y1="0" x2="210" y2="180" />
          <line x1="315" y1="0" x2="315" y2="180" />
        </g>

        {renderDiagramContent(diagramType)}
      </svg>
    </div>
  );
}

function renderDiagramContent(type: VisualDiagramType) {
  switch (type) {
    case 'ENUCLEATION':
    case 'TERMS_SCNT_TOOLS':
      return (
        <g>
          {/* Oocyte */}
          <circle cx="210" cy="90" r="56" fill="url(#bioCellGlow)" stroke="var(--kl-primary)" strokeWidth="2.5" />
          {/* Mitochondria dots */}
          <ellipse cx="182" cy="70" rx="6" ry="3.5" fill="var(--kl-secondary)" opacity="0.85" />
          <ellipse cx="235" cy="118" rx="6" ry="3.5" fill="var(--kl-secondary)" opacity="0.85" />
          <ellipse cx="192" cy="122" rx="5" ry="3" fill="var(--kl-secondary)" opacity="0.7" />
          {/* Holding pipette left */}
          <rect x="20" y="79" width="134" height="22" rx="4" fill="var(--kl-card)" stroke="var(--kl-text-muted)" strokeWidth="2" />
          <text x="86" y="72" textAnchor="middle" fill="var(--kl-text-muted)" fontSize="11" fontWeight="600">Tutucu Pipet</text>
          {/* Extraction pipette right */}
          <path d="M250,82 L390,74 L390,106 L250,98 Z" fill="var(--kl-card)" stroke="var(--kl-alert)" strokeWidth="2" />
          <circle cx="272" cy="90" r="13" fill="var(--kl-alert-container)" stroke="var(--kl-alert)" strokeWidth="2" />
          <text x="272" y="94" textAnchor="middle" fill="var(--kl-alert)" fontSize="9" fontWeight="700">n</text>
          <path d="M292,90 L355,90" stroke="var(--kl-alert)" strokeWidth="2" strokeDasharray="5 4" />
          <polygon points="355,84 368,90 355,96" fill="var(--kl-alert)" />
          <text x="210" y="166" textAnchor="middle" fill="var(--kl-text)" fontSize="12" fontWeight="600">
            Enükleasyon: Eski çekirdek çıkarılır, sitoplazma kalır
          </text>
        </g>
      );

    case 'G0_SYNCHRONIZATION':
    case 'DOLLY_MAMMARY':
    case 'SHEEP_B_SOMATIC':
      return (
        <g>
          {/* Cell cycle ring */}
          <circle cx="155" cy="90" r="52" fill="none" stroke="var(--kl-border)" strokeWidth="8" />
          <path d="M155,38 A52,52 0 0,1 207,90" fill="none" stroke="var(--kl-primary)" strokeWidth="8" strokeLinecap="round" />
          <path d="M207,90 A52,52 0 0,1 155,142" fill="none" stroke="var(--kl-tertiary)" strokeWidth="8" strokeLinecap="round" />
          <text x="155" y="95" textAnchor="middle" fill="var(--kl-text)" fontSize="13" fontWeight="700">G1 · S · G2</text>
          {/* G0 Exit arrow */}
          <path d="M207,90 L270,90" stroke="var(--kl-secondary)" strokeWidth="3" />
          <polygon points="268,83 282,90 268,97" fill="var(--kl-secondary)" />
          {/* G0 Paused Cell */}
          <circle cx="332" cy="90" r="42" fill="url(#bioAmberGlow)" stroke="var(--kl-secondary)" strokeWidth="2.5" />
          <circle cx="332" cy="90" r="19" fill="var(--kl-card)" stroke="var(--kl-secondary)" strokeWidth="2" />
          <text x="332" y="88" textAnchor="middle" fill="var(--kl-secondary)" fontSize="12" fontWeight="700">G0 (2n)</text>
          <text x="332" y="101" textAnchor="middle" fill="var(--kl-text-muted)" fontSize="9">Duraklat</text>
          <text x="210" y="168" textAnchor="middle" fill="var(--kl-text)" fontSize="12" fontWeight="600">
            Vücut hücresi G0 evresinde dinlenmeye ve sıfırlanmaya alınır
          </text>
        </g>
      );

    case 'ELECTROFUSION_ACTIVATION':
    case 'NUCLEAR_TRANSFER':
    case 'LAB_CULTURE':
    case 'STAGES_FUSION_TIMELINE':
      return (
        <g>
          <rect x="34" y="42" width="16" height="96" rx="4" fill="var(--kl-text-muted)" />
          <rect x="370" y="42" width="16" height="96" rx="4" fill="var(--kl-text-muted)" />
          <text x="42" y="34" textAnchor="middle" fill="var(--kl-secondary)" fontSize="12" fontWeight="700">+</text>
          <text x="378" y="34" textAnchor="middle" fill="var(--kl-primary)" fontSize="12" fontWeight="700">−</text>
          {/* Fusing oocyte + somatic cell */}
          <circle cx="195" cy="90" r="48" fill="url(#bioCellGlow)" stroke="var(--kl-primary)" strokeWidth="2.5" />
          <circle cx="255" cy="90" r="22" fill="url(#bioAmberGlow)" stroke="var(--kl-secondary)" strokeWidth="2.5" />
          <circle cx="255" cy="90" r="10" fill="var(--kl-secondary)" />
          {/* Electric lightning bolt */}
          <polyline points="118,90 135,76 130,90 148,76" fill="none" stroke="var(--kl-secondary)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <polyline points="292,90 309,76 304,90 322,76" fill="none" stroke="var(--kl-secondary)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <text x="225" y="94" textAnchor="middle" fill="var(--kl-text)" fontSize="10" fontWeight="700">2n</text>
          <text x="210" y="166" textAnchor="middle" fill="var(--kl-text)" fontSize="12" fontWeight="600">
            Elektrofüzyon: Kaynaşma ve embriyo aktivasyonu başlatılır
          </text>
        </g>
      );

    case 'EMBRYO_DIVISION':
      return (
        <g>
          {/* 1 cell */}
          <circle cx="62" cy="88" r="28" fill="url(#bioCellGlow)" stroke="var(--kl-primary)" strokeWidth="2" />
          <circle cx="62" cy="88" r="10" fill="var(--kl-primary)" />
          <text x="62" y="135" textAnchor="middle" fill="var(--kl-text-muted)" fontSize="10" fontWeight="600">1 Hücre</text>
          <path d="M98,88 L120,88" stroke="var(--kl-text-muted)" strokeWidth="2" />
          <polygon points="118,83 128,88 118,93" fill="var(--kl-text-muted)" />
          {/* 2 cells */}
          <circle cx="158" cy="88" r="20" fill="url(#bioCellGlow)" stroke="var(--kl-primary)" strokeWidth="2" />
          <circle cx="184" cy="88" r="20" fill="url(#bioCellGlow)" stroke="var(--kl-primary)" strokeWidth="2" />
          <text x="171" y="135" textAnchor="middle" fill="var(--kl-text-muted)" fontSize="10" fontWeight="600">2 Hücre</text>
          <path d="M212,88 L234,88" stroke="var(--kl-text-muted)" strokeWidth="2" />
          <polygon points="232,83 242,88 232,93" fill="var(--kl-text-muted)" />
          {/* 4 cells */}
          <circle cx="268" cy="75" r="14" fill="url(#bioCellGlow)" stroke="var(--kl-tertiary)" strokeWidth="2" />
          <circle cx="292" cy="75" r="14" fill="url(#bioCellGlow)" stroke="var(--kl-tertiary)" strokeWidth="2" />
          <circle cx="268" cy="99" r="14" fill="url(#bioCellGlow)" stroke="var(--kl-tertiary)" strokeWidth="2" />
          <circle cx="292" cy="99" r="14" fill="url(#bioCellGlow)" stroke="var(--kl-tertiary)" strokeWidth="2" />
          <text x="280" y="135" textAnchor="middle" fill="var(--kl-text-muted)" fontSize="10" fontWeight="600">4–8 Hücre</text>
          <path d="M314,88 L334,88" stroke="var(--kl-text-muted)" strokeWidth="2" />
          <polygon points="332,83 342,88 332,93" fill="var(--kl-text-muted)" />
          {/* Blastocyst */}
          <circle cx="372" cy="88" r="28" fill="none" stroke="var(--kl-success)" strokeWidth="3" />
          <circle cx="364" cy="80" r="6" fill="var(--kl-secondary)" />
          <circle cx="376" cy="78" r="6" fill="var(--kl-secondary)" />
          <circle cx="370" cy="90" r="6" fill="var(--kl-secondary)" />
          <text x="372" y="135" textAnchor="middle" fill="var(--kl-success)" fontSize="10" fontWeight="700">Blastosist</text>
          <text x="210" y="166" textAnchor="middle" fill="var(--kl-text)" fontSize="12" fontWeight="600">
            Aktive embriyo düzenli bölünerek blastosiste ulaşır
          </text>
        </g>
      );

    case 'SHEEP_C_SURROGATE':
    case 'STAGES_BIRTH_OUTCOME':
      return (
        <g>
          <path d="M90,115 C90,52 190,42 210,82 C230,42 330,52 330,115 C330,136 270,142 210,142 C150,142 90,136 90,115 Z" fill="var(--kl-primary-container)" stroke="var(--kl-primary)" strokeWidth="2.5" opacity="0.85" />
          <circle cx="210" cy="98" r="24" fill="var(--kl-card)" stroke="var(--kl-secondary)" strokeWidth="2.5" />
          <text x="210" y="96" textAnchor="middle" fill="var(--kl-secondary)" fontSize="10" fontWeight="700">B %99</text>
          <text x="210" y="108" textAnchor="middle" fill="var(--kl-text-muted)" fontSize="8">Embriyo</text>
          <text x="210" y="34" textAnchor="middle" fill="var(--kl-primary)" fontSize="12" fontWeight="700">C Koyunu • Taşıyıcı Rahim (%0 DNA)</text>
          <text x="210" y="166" textAnchor="middle" fill="var(--kl-text)" fontSize="12" fontWeight="600">
            Taşıyıcı anne gebeliği sağlar, çekirdek DNA aktarımı yapmaz
          </text>
        </g>
      );

    case 'MITOCHONDRIAL_DNA':
    case 'SHEEP_A_OOCYTE':
    case 'GENETIC_INHERITANCE':
      return (
        <g>
          {/* Pie bar comparison */}
          <rect x="46" y="46" width="248" height="36" rx="8" fill="var(--kl-primary)" />
          <rect x="298" y="46" width="44" height="36" rx="8" fill="var(--kl-secondary)" />
          <rect x="346" y="46" width="28" height="36" rx="8" fill="var(--kl-card)" stroke="var(--kl-border)" strokeWidth="1.5" />
          <text x="170" y="69" textAnchor="middle" fill="var(--kl-on-primary)" fontSize="12" fontWeight="700">Çekirdek DNA • B (~%99)</text>
          <text x="320" y="68" textAnchor="middle" fill="var(--kl-on-secondary)" fontSize="10" fontWeight="700">A ~%1</text>
          <text x="360" y="68" textAnchor="middle" fill="var(--kl-text-muted)" fontSize="9">C %0</text>
          {/* Labels below */}
          <circle cx="105" cy="116" r="18" fill="var(--kl-primary-container)" stroke="var(--kl-primary)" strokeWidth="2" />
          <text x="105" y="120" textAnchor="middle" fill="var(--kl-primary)" fontSize="11" fontWeight="700">B</text>
          <text x="105" y="146" textAnchor="middle" fill="var(--kl-text-muted)" fontSize="10">Ana Plan</text>
          <ellipse cx="215" cy="116" rx="22" ry="13" fill="var(--kl-secondary-container)" stroke="var(--kl-secondary)" strokeWidth="2" />
          <text x="215" y="120" textAnchor="middle" fill="var(--kl-secondary)" fontSize="10" fontWeight="700">mtDNA</text>
          <text x="215" y="146" textAnchor="middle" fill="var(--kl-text-muted)" fontSize="10">A Sitop. Enerji</text>
          <circle cx="325" cy="116" r="18" fill="var(--kl-card)" stroke="var(--kl-border)" strokeWidth="2" />
          <text x="325" y="120" textAnchor="middle" fill="var(--kl-text-muted)" fontSize="11" fontWeight="700">C</text>
          <text x="325" y="146" textAnchor="middle" fill="var(--kl-text-muted)" fontSize="10">Rahim (%0)</text>
          <text x="210" y="168" textAnchor="middle" fill="var(--kl-text)" fontSize="12" fontWeight="600">
            Klonun kimliği maks. %99 B koyunudur; mtDNA A’dan gelir
          </text>
        </g>
      );

    case 'IDENTICAL_TWINS':
      return (
        <g>
          <circle cx="95" cy="86" r="30" fill="url(#bioCellGlow)" stroke="var(--kl-primary)" strokeWidth="2.5" />
          <text x="95" y="90" textAnchor="middle" fill="var(--kl-text)" fontSize="11" fontWeight="700">Tek Zigot</text>
          <path d="M132,78 L192,56" stroke="var(--kl-primary)" strokeWidth="2.5" />
          <path d="M132,94 L192,116" stroke="var(--kl-primary)" strokeWidth="2.5" />
          <circle cx="235" cy="56" r="24" fill="var(--kl-primary-container)" stroke="var(--kl-primary)" strokeWidth="2" />
          <text x="235" y="60" textAnchor="middle" fill="var(--kl-primary)" fontSize="11" fontWeight="700">İkiz 1</text>
          <circle cx="235" cy="116" r="24" fill="var(--kl-primary-container)" stroke="var(--kl-primary)" strokeWidth="2" />
          <text x="235" y="120" textAnchor="middle" fill="var(--kl-primary)" fontSize="11" fontWeight="700">İkiz 2</text>
          <rect x="284" y="54" width="108" height="62" rx="10" fill="var(--kl-card)" stroke="var(--kl-border)" strokeWidth="1.5" />
          <text x="338" y="81" textAnchor="middle" fill="var(--kl-text)" fontSize="11" fontWeight="700">Doğal Klon</text>
          <text x="338" y="98" textAnchor="middle" fill="var(--kl-text-muted)" fontSize="10">Aynı DNA dizisi</text>
          <text x="210" y="166" textAnchor="middle" fill="var(--kl-text)" fontSize="12" fontWeight="600">
            Tek yumurta ikizleri doğadaki doğal klonlama örneğidir
          </text>
        </g>
      );

    case 'THERAPEUTIC_VS_REPRODUCTIVE':
      return (
        <g>
          <rect x="26" y="34" width="172" height="106" rx="12" fill="var(--kl-card)" stroke="var(--kl-primary)" strokeWidth="2" />
          <text x="112" y="60" textAnchor="middle" fill="var(--kl-primary)" fontSize="12" fontWeight="700">Üreme Amaçlı</text>
          <text x="112" y="86" textAnchor="middle" fill="var(--kl-text)" fontSize="11">Taşıyıcı rahme nakil</text>
          <text x="112" y="106" textAnchor="middle" fill="var(--kl-text-muted)" fontSize="10">→ Yeni canlı oluşur</text>
          <text x="112" y="124" textAnchor="middle" fill="var(--kl-secondary)" fontSize="10" fontWeight="600">(Örn: Dolly)</text>

          <rect x="222" y="34" width="172" height="106" rx="12" fill="var(--kl-card)" stroke="var(--kl-tertiary)" strokeWidth="2" />
          <text x="308" y="60" textAnchor="middle" fill="var(--kl-tertiary)" fontSize="12" fontWeight="700">Tedavi Amaçlı</text>
          <text x="308" y="86" textAnchor="middle" fill="var(--kl-text)" fontSize="11">Kök hücre / doku üretimi</text>
          <text x="308" y="106" textAnchor="middle" fill="var(--kl-text-muted)" fontSize="10">→ Canlı doğurulmaz</text>
          <text x="308" y="124" textAnchor="middle" fill="var(--kl-success)" fontSize="10" fontWeight="600">(Yedek parça benzetmesi)</text>

          <text x="210" y="166" textAnchor="middle" fill="var(--kl-text)" fontSize="12" fontWeight="600">
            İki yöntemde amaç tamamen farklıdır
          </text>
        </g>
      );

    case 'CLONING_VS_ENGINEERING':
      return (
        <g>
          <rect x="28" y="38" width="166" height="98" rx="12" fill="var(--kl-primary-container)" stroke="var(--kl-primary)" strokeWidth="2" />
          <text x="111" y="66" textAnchor="middle" fill="var(--kl-primary)" fontSize="13" fontWeight="700">Klonlama</text>
          <text x="111" y="92" textAnchor="middle" fill="var(--kl-text)" fontSize="11">Mevcut DNA’yı</text>
          <text x="111" y="110" textAnchor="middle" fill="var(--kl-text)" fontSize="11" fontWeight="700">KOPYALAR (Ctrl+C)</text>

          <text x="210" y="92" textAnchor="middle" fill="var(--kl-alert)" fontSize="22" fontWeight="700">≠</text>

          <rect x="226" y="38" width="166" height="98" rx="12" fill="var(--kl-secondary-container)" stroke="var(--kl-secondary)" strokeWidth="2" />
          <text x="309" y="66" textAnchor="middle" fill="var(--kl-secondary)" fontSize="13" fontWeight="700">Gen Mühendisliği</text>
          <text x="309" y="92" textAnchor="middle" fill="var(--kl-text)" fontSize="11">DNA’daki genleri</text>
          <text x="309" y="110" textAnchor="middle" fill="var(--kl-text)" fontSize="11" fontWeight="700">DÜZENLER (Edit)</text>
          <text x="210" y="166" textAnchor="middle" fill="var(--kl-text)" fontSize="12" fontWeight="600">
            Klonlama kopyalama işlemidir; gen düzenlemeden farklıdır
          </text>
        </g>
      );

    case 'ENVIRONMENT_PHENOTYPE':
      return (
        <g>
          <rect x="44" y="40" width="144" height="98" rx="12" fill="var(--kl-primary-container)" stroke="var(--kl-primary)" strokeWidth="2" />
          <text x="116" y="68" textAnchor="middle" fill="var(--kl-primary)" fontSize="12" fontWeight="700">Ortam 1 (Güneşli)</text>
          <text x="116" y="94" textAnchor="middle" fill="var(--kl-text)" fontSize="11">Aynı DNA + Farklı besin</text>
          <text x="116" y="116" textAnchor="middle" fill="var(--kl-text-muted)" fontSize="10">Farklı boy / davranış</text>

          <rect x="232" y="40" width="144" height="98" rx="12" fill="var(--kl-secondary-container)" stroke="var(--kl-secondary)" strokeWidth="2" />
          <text x="304" y="68" textAnchor="middle" fill="var(--kl-secondary)" fontSize="12" fontWeight="700">Ortam 2 (Gölgeli)</text>
          <text x="304" y="94" textAnchor="middle" fill="var(--kl-text)" fontSize="11">Aynı DNA + Farklı iklim</text>
          <text x="304" y="116" textAnchor="middle" fill="var(--kl-text-muted)" fontSize="10">Farklı gelişim / huy</text>
          <text x="210" y="166" textAnchor="middle" fill="var(--kl-text)" fontSize="12" fontWeight="600">
            Genotip aynı olsa bile çevre fenotipi değiştirir
          </text>
        </g>
      );

    default:
      // STAGE_BOXES_WORKFLOW, CLONING_OVERVIEW, DNA_NUCLEUS, SOMATIC_VS_GERM, GENETIC_DIVERSITY_RISK, ETHICS_CONSERVATION, TERMS_CELL_ANATOMY
      return (
        <g>
          {[
            { x: 24, label: 'A', sub: 'Yumurta', desc: 'Çekirdeksiz', color: 'var(--kl-tertiary)' },
            { x: 122, label: 'B', sub: 'DNA (2n)', desc: 'Vücut hücresi', color: 'var(--kl-secondary)' },
            { x: 220, label: 'Lab', sub: 'SCNT', desc: 'Elektrofüzyon', color: 'var(--kl-primary)' },
            { x: 318, label: 'C', sub: 'Taşıyıcı', desc: 'Rahim (%0)', color: 'var(--kl-success)' },
          ].map((b, i) => (
            <g key={b.label}>
              <rect x={b.x} y="38" width="78" height="94" rx="12" fill="var(--kl-card)" stroke={b.color} strokeWidth="2" />
              <circle cx={b.x + 39} cy="66" r="16" fill={b.color} opacity="0.16" />
              <text x={b.x + 39} y="71" textAnchor="middle" fill={b.color} fontSize="13" fontWeight="700">{b.label}</text>
              <text x={b.x + 39} y="98" textAnchor="middle" fill="var(--kl-text)" fontSize="11" fontWeight="700">{b.sub}</text>
              <text x={b.x + 39} y="116" textAnchor="middle" fill="var(--kl-text-muted)" fontSize="9">{b.desc}</text>
              {i < 3 && (
                <path d={`M${b.x + 81},85 L${b.x + 95},85`} stroke="var(--kl-text-muted)" strokeWidth="2" />
              )}
            </g>
          ))}
          <text x="210" y="164" textAnchor="middle" fill="var(--kl-text)" fontSize="12" fontWeight="600">
            SCNT Akışı: A Koyunu + B Koyunu → Laboratuvar → C Koyunu
          </text>
        </g>
      );
  }
}

import { CLONED_SPECIES, type ClonedSpeciesKey } from '../data/cloneWorkshopData';

interface Props {
  speciesKey: ClonedSpeciesKey;
  coatColor: string;
  accentCoatColor: string;
  label?: string;
  size?: number;
  failed?: boolean;
}

export function WorkshopAnimalPreview({
  speciesKey,
  coatColor,
  accentCoatColor,
  label,
  size = 120,
  failed = false,
}: Props) {
  const species = CLONED_SPECIES.find(s => s.key === speciesKey);

  return (
    <div className="flex flex-col items-center gap-2 shrink-0">
      <div
        className={`relative rounded-2xl overflow-hidden border-2 bg-slate-900 shadow-sm ${
          failed ? 'grayscale opacity-75 border-[var(--kl-alert)]' : 'border-[var(--kl-primary)]'
        }`}
        style={{ width: size, height: size }}
      >
        {species?.imagePath ? (
          <img
            src={species.imagePath}
            alt={label ?? species.displayName}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        ) : null}
        {!failed && (
          <span
            aria-hidden="true"
            className="absolute bottom-1.5 right-1.5 w-5 h-5 rounded-full border-2 border-white shadow"
            style={{
              background: `linear-gradient(135deg, ${coatColor} 50%, ${accentCoatColor} 50%)`,
            }}
            title="Kürk rengi temsili"
          />
        )}
      </div>
      {label && (
        <span className="text-xs font-semibold text-[var(--kl-text-muted)] text-center leading-tight max-w-[140px]">
          {label}
        </span>
      )}
    </div>
  );
}

import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Calendar,
  CheckCircle2,
  FlaskConical,
  Info,
  MapPin,
  Microscope,
  Play,
  RefreshCw,
  Shuffle,
  X,
  XCircle,
  Zap,
} from 'lucide-react';
import {
  buildFailureQuizOptions,
  CLONED_SPECIES,
  CYTOPLASM_POOL,
  DONOR_CELL_POOL,
  evaluateClone,
  FAILURE_QUIZ_BONUS_XP,
  LOOKALIKE_BONUS_XP,
  LOOKALIKE_GUESSES,
  lookalikeFeedbackFor,
  pickNextRandomSpecies,
  type CloneFailureReasonInfo,
  type ClonedSpeciesInfo,
  type CloneWorkshopResult,
  type CytoplasmOption,
  type DonorCellOption,
} from '../data/cloneWorkshopData';
import { WorkshopAnimalPreview } from './WorkshopAnimalPreview';

interface Props {
  onBack: () => void;
  onAwardXp: (xp: number) => void;
  onOpenLesson: (lessonId: string) => void;
}

type DragPayload =
  | { kind: 'cyto'; item: CytoplasmOption }
  | { kind: 'donor'; item: DonorCellOption };

function CytoplasmCellIcon({ isEnucleated, accentColor }: { isEnucleated: boolean; accentColor: string }) {
  return (
    <svg width="46" height="46" viewBox="0 0 48 48" className="shrink-0" aria-hidden="true">
      <circle
        cx="24"
        cy="24"
        r="20"
        fill={isEnucleated ? 'var(--kl-primary-container)' : 'var(--kl-alert-container)'}
        stroke={isEnucleated ? accentColor : '#DC2626'}
        strokeWidth="2.5"
      />
      {/* Mitochondria dots */}
      <ellipse cx="14" cy="18" rx="3" ry="1.6" transform="rotate(-25 14 18)" fill={accentColor} opacity="0.6" />
      <ellipse cx="34" cy="30" rx="3" ry="1.6" transform="rotate(20 34 30)" fill={accentColor} opacity="0.6" />
      <ellipse cx="16" cy="32" rx="2.5" ry="1.4" transform="rotate(35 16 32)" fill={accentColor} opacity="0.5" />
      {isEnucleated ? (
        <circle
          cx="24"
          cy="24"
          r="7"
          fill="none"
          stroke={accentColor}
          strokeWidth="1.8"
          strokeDasharray="3 3"
          opacity="0.7"
        />
      ) : (
        <>
          <circle cx="24" cy="24" r="8" fill="#DC2626" opacity="0.85" />
          <circle cx="22" cy="22" r="2.2" fill="#FFFFFF" opacity="0.5" />
        </>
      )}
    </svg>
  );
}

function DonorCellIcon({
  coatColor,
  accentCoatColor,
  isDiploid,
  isG0Synced,
}: {
  coatColor: string;
  accentCoatColor: string;
  isDiploid: boolean;
  isG0Synced: boolean;
}) {
  return (
    <svg width="46" height="46" viewBox="0 0 48 48" className="shrink-0" aria-hidden="true">
      <circle
        cx="24"
        cy="24"
        r="20"
        fill={coatColor}
        stroke={isDiploid ? (isG0Synced ? accentCoatColor : '#D97706') : '#DC2626'}
        strokeWidth="2.5"
      />
      {isDiploid ? (
        <>
          <path d="M18 16 Q24 24 18 32" fill="none" stroke={accentCoatColor} strokeWidth="2.6" strokeLinecap="round" />
          <path d="M30 16 Q24 24 30 32" fill="none" stroke={accentCoatColor} strokeWidth="2.6" strokeLinecap="round" />
          <circle cx="24" cy="24" r="3" fill={isG0Synced ? '#16A34A' : '#D97706'} />
        </>
      ) : (
        <path d="M24 15 Q19 24 24 33" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
      )}
    </svg>
  );
}

export function CloneWorkshopView({ onBack, onAwardXp, onOpenLesson }: Props) {
  const [selectedSpecies, setSelectedSpecies] = useState<ClonedSpeciesInfo>(CLONED_SPECIES[0]);
  const [detailSpecies, setDetailSpecies] = useState<ClonedSpeciesInfo | null>(null);
  const [selectedCyto, setSelectedCyto] = useState<CytoplasmOption | null>(null);
  const [selectedDonor, setSelectedDonor] = useState<DonorCellOption | null>(null);
  const [result, setResult] = useState<CloneWorkshopResult | null>(null);
  const [isFusing, setIsFusing] = useState(false);
  const [fusionProgress, setFusionProgress] = useState(0);
  const [fusionKey, setFusionKey] = useState(0);
  const [lookalikeGuessKey, setLookalikeGuessKey] = useState<string | null>(null);
  const [failureQuizOptions, setFailureQuizOptions] = useState<CloneFailureReasonInfo[]>([]);
  const [failureGuessKey, setFailureGuessKey] = useState<string | null>(null);

  const fusionTimerRef = useRef<number | null>(null);
  const fusionIntervalRef = useRef<number | null>(null);

  const clearFusionTimers = () => {
    if (fusionTimerRef.current !== null) {
      window.clearTimeout(fusionTimerRef.current);
      fusionTimerRef.current = null;
    }
    if (fusionIntervalRef.current !== null) {
      window.clearInterval(fusionIntervalRef.current);
      fusionIntervalRef.current = null;
    }
  };

  useEffect(() => {
    return () => clearFusionTimers();
  }, []);

  // Pointer Events drag-and-drop state (mouse + touch friendly)
  const [dragging, setDragging] = useState<DragPayload | null>(null);
  const [dragPos, setDragPos] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [overSlot, setOverSlot] = useState<'cyto' | 'donor' | null>(null);
  const cytoDropRef = useRef<HTMLDivElement | null>(null);
  const donorDropRef = useRef<HTMLDivElement | null>(null);

  // Only show cytoplasm & donor cell options belonging to the selected species
  const { cytoChoices, donorChoices } = useMemo(() => {
    return {
      cytoChoices: CYTOPLASM_POOL.filter(c => c.speciesKey === selectedSpecies.key),
      donorChoices: DONOR_CELL_POOL.filter(d => d.speciesKey === selectedSpecies.key),
    };
  }, [selectedSpecies.key]);

  const handleSelectSpecies = (sp: ClonedSpeciesInfo, openModalIfSame = false) => {
    if (openModalIfSame && sp.key === selectedSpecies.key) {
      setDetailSpecies(sp);
      return;
    }
    clearFusionTimers();
    setIsFusing(false);
    setFusionProgress(0);
    setSelectedSpecies(sp);
    setSelectedCyto(null);
    setSelectedDonor(null);
    setResult(null);
    setLookalikeGuessKey(null);
    setFailureGuessKey(null);
    setFailureQuizOptions([]);
  };

  const handlePointerStart = (payload: DragPayload, e: React.PointerEvent) => {
    if (isFusing) return;
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    setDragging(payload);
    setDragPos({ x: e.clientX, y: e.clientY });
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };

  const hitTest = (x: number, y: number, el: HTMLDivElement | null) => {
    if (!el) return false;
    const r = el.getBoundingClientRect();
    return x >= r.left && x <= r.right && y >= r.top && y <= r.bottom;
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!dragging) return;
    setDragPos({ x: e.clientX, y: e.clientY });
    if (dragging.kind === 'cyto' && hitTest(e.clientX, e.clientY, cytoDropRef.current)) {
      setOverSlot('cyto');
    } else if (dragging.kind === 'donor' && hitTest(e.clientX, e.clientY, donorDropRef.current)) {
      setOverSlot('donor');
    } else {
      setOverSlot(null);
    }
  };

  const handlePointerEnd = (e: React.PointerEvent) => {
    if (!dragging) return;
    if (dragging.kind === 'cyto' && hitTest(e.clientX, e.clientY, cytoDropRef.current)) {
      setSelectedCyto(dragging.item);
    } else if (dragging.kind === 'donor' && hitTest(e.clientX, e.clientY, donorDropRef.current)) {
      setSelectedDonor(dragging.item);
    }
    setDragging(null);
    setOverSlot(null);
  };

  const runFusion = () => {
    if (!selectedCyto || !selectedDonor || isFusing) return;
    const cytoSnap = selectedCyto;
    const donorSnap = selectedDonor;
    const speciesSnap = selectedSpecies;

    clearFusionTimers();
    setResult(null);
    setLookalikeGuessKey(null);
    setFailureGuessKey(null);
    setFailureQuizOptions([]);
    setIsFusing(true);
    setFusionProgress(8);
    setFusionKey(k => k + 1);

    const startTime = Date.now();
    const durationMs = 2200;

    fusionIntervalRef.current = window.setInterval(() => {
      const elapsed = Date.now() - startTime;
      const pct = Math.min(99, Math.round((elapsed / durationMs) * 100));
      setFusionProgress(pct);
    }, 60);

    fusionTimerRef.current = window.setTimeout(() => {
      clearFusionTimers();
      const evalRes = evaluateClone(speciesSnap, cytoSnap, donorSnap);
      setIsFusing(false);
      setFusionProgress(100);
      setResult(evalRes);
      if (!evalRes.succeeded && evalRes.primaryFailureReason) {
        setFailureQuizOptions(buildFailureQuizOptions(evalRes.primaryFailureReason));
      } else {
        setFailureQuizOptions([]);
      }
      if (evalRes.xpEarned > 0) {
        onAwardXp(evalRes.xpEarned);
      }
    }, durationMs);
  };

  const handleLookalikeGuess = (key: string) => {
    if (lookalikeGuessKey) return;
    setLookalikeGuessKey(key);
    if (key === 'DONOR_OWNER') {
      onAwardXp(LOOKALIKE_BONUS_XP);
    }
  };

  const handleFailureGuess = (key: string) => {
    if (failureGuessKey || !result?.primaryFailureReason) return;
    setFailureGuessKey(key);
    if (key === result.primaryFailureReason.key) {
      onAwardXp(FAILURE_QUIZ_BONUS_XP);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-6 select-none">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[var(--kl-border)] bg-[var(--kl-card)] text-sm font-medium text-[var(--kl-text)] hover:bg-[var(--kl-frost)]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Ana Sayfa</span>
          </button>
          <div>
            <h1 className="text-2xl font-bold text-[var(--kl-text)]">Klon Atölyesi</h1>
            <p className="text-xs text-[var(--kl-text-muted)]">
              {CLONED_SPECIES.length} tür · {CYTOPLASM_POOL.length} sitoplazma · {DONOR_CELL_POOL.length} verici hücre · Hayvana tıklayarak özelliklerini incele
            </p>
          </div>
        </div>
        <button
          onClick={() => handleSelectSpecies(pickNextRandomSpecies(selectedSpecies.key))}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold border border-[var(--kl-border)] bg-[var(--kl-card)] text-[var(--kl-text)] hover:bg-[var(--kl-frost)]"
        >
          <Shuffle className="w-3.5 h-3.5" />
          <span>Rastgele Tür</span>
        </button>
      </div>

      {/* Visual Species Grid with real animal photos */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
        {CLONED_SPECIES.map(sp => {
          const active = sp.key === selectedSpecies.key;
          return (
            <div
              key={sp.key}
              className={`group rounded-2xl border overflow-hidden transition-all flex flex-col bg-[var(--kl-card)] ${
                active
                  ? 'border-[var(--kl-primary)] ring-2 ring-[var(--kl-primary)]/40 shadow-md'
                  : 'border-[var(--kl-border)] hover:border-[var(--kl-primary)]/60 hover:shadow-sm'
              }`}
            >
              <button
                type="button"
                onClick={() => handleSelectSpecies(sp, true)}
                className="text-left flex-1 flex flex-col"
              >
                <div className="relative aspect-[4/3] w-full bg-slate-900 overflow-hidden">
                  <img
                    src={sp.imagePath}
                    alt={`${sp.displayName} (${sp.famousExample})`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <span
                    className="absolute top-2 left-2 px-2 py-0.5 rounded-md text-[11px] font-bold font-mono-num text-white shadow"
                    style={{ backgroundColor: sp.accentColor }}
                  >
                    %{sp.baseSuccessPercent}
                  </span>
                  {active && (
                    <span className="absolute top-2 right-2 w-5 h-5 rounded-full bg-[var(--kl-primary)] text-white flex items-center justify-center shadow">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    </span>
                  )}
                </div>
                <div className="p-2.5 flex-1 flex flex-col justify-between gap-1">
                  <div>
                    <p className="text-sm font-bold text-[var(--kl-text)] leading-tight truncate">
                      {sp.displayName}
                    </p>
                    <p className="text-[11px] text-[var(--kl-text-muted)] truncate mt-0.5">
                      {sp.famousExample} ({sp.year})
                    </p>
                  </div>
                  <p className="text-[11px] font-semibold" style={{ color: sp.accentColor }}>
                    {sp.difficultyLabel}
                  </p>
                </div>
              </button>
              <button
                type="button"
                onClick={() => {
                  handleSelectSpecies(sp);
                  setDetailSpecies(sp);
                }}
                className="w-full py-1.5 px-2.5 border-t border-[var(--kl-border)] bg-[var(--kl-frost)]/70 hover:bg-[var(--kl-frost)] text-[11px] font-semibold text-[var(--kl-primary)] inline-flex items-center justify-center gap-1 transition-colors"
              >
                <Info className="w-3 h-3" />
                <span>Özellikler</span>
              </button>
            </div>
          );
        })}
      </div>

      {/* Selected Species Spotlight Profile Card */}
      <div className="rounded-2xl border border-[var(--kl-border)] bg-[var(--kl-card)] overflow-hidden grid md:grid-cols-[240px_1fr]">
        <button
          type="button"
          onClick={() => setDetailSpecies(selectedSpecies)}
          className="relative h-48 md:h-full bg-slate-900 overflow-hidden group text-left"
          aria-label={`${selectedSpecies.displayName} detaylı özelliklerini aç`}
        >
          <img
            src={selectedSpecies.imagePath}
            alt={selectedSpecies.displayName}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <span className="absolute bottom-2.5 left-2.5 right-2.5 px-2.5 py-1.5 rounded-lg bg-slate-950/75 text-white text-xs font-semibold flex items-center justify-between">
            <span>Tam Profil</span>
            <Info className="w-3.5 h-3.5" />
          </span>
        </button>

        <div className="p-4 sm:p-5 space-y-3">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-xl font-bold text-[var(--kl-text)]">
                  {selectedSpecies.displayName}
                </h2>
                <span className="text-xs italic text-[var(--kl-text-muted)]">
                  ({selectedSpecies.scientificName})
                </span>
              </div>
              <p className="text-xs text-[var(--kl-text-muted)] mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="inline-flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-[var(--kl-primary)]" />
                  {selectedSpecies.famousExample} • {selectedSpecies.year}
                </span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-[var(--kl-primary)]" />
                  {selectedSpecies.originLocation}
                </span>
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs font-mono-num">
              <span
                className="px-2.5 py-1 rounded-lg font-bold text-white"
                style={{ backgroundColor: selectedSpecies.accentColor }}
              >
                Temel %{selectedSpecies.baseSuccessPercent}
              </span>
              <span className="px-2.5 py-1 rounded-lg border border-[var(--kl-border)] bg-[var(--kl-frost)] text-[var(--kl-text)]">
                {selectedSpecies.gestationLabel}
              </span>
            </div>
          </div>

          <p className="text-sm text-[var(--kl-text)] leading-relaxed">
            {selectedSpecies.scienceNote}
          </p>

          <div className="grid sm:grid-cols-2 gap-1.5 text-xs text-[var(--kl-text-muted)]">
            {selectedSpecies.keyTraits.map(trait => (
              <div key={trait} className="flex items-start gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 shrink-0 mt-0.5" style={{ color: selectedSpecies.accentColor }} />
                <span>{trait}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Drop Chamber (Central Lab Stage) */}
      <div className="rounded-2xl border border-[var(--kl-border)] bg-[var(--kl-card)] p-5 space-y-5">
        <div className="grid md:grid-cols-[1fr_auto_1fr] gap-4 items-center">
          {/* Cytoplasm Drop Zone */}
          <div
            ref={cytoDropRef}
            className={`min-h-[132px] rounded-xl border-2 border-dashed p-4 flex flex-col justify-center items-center text-center transition-colors ${
              overSlot === 'cyto'
                ? 'border-[var(--kl-tertiary)] bg-[var(--kl-tertiary-container)]'
                : selectedCyto
                  ? 'border-[var(--kl-primary)] bg-[var(--kl-primary-container)]/30'
                  : 'border-[var(--kl-border)] bg-[var(--kl-frost)]'
            }`}
          >
            <p className="text-[11px] font-semibold text-[var(--kl-text-muted)] uppercase tracking-wider">
              1. Yumurta Sitoplazması (A)
            </p>
            {selectedCyto ? (
              <div className="mt-2 flex items-center gap-3 text-left">
                <CytoplasmCellIcon
                  isEnucleated={selectedCyto.isEnucleated}
                  accentColor={
                    CLONED_SPECIES.find(s => s.key === selectedCyto.speciesKey)?.accentColor ?? '#1A56DB'
                  }
                />
                <div className="space-y-0.5">
                  <p className="text-sm font-bold text-[var(--kl-text)]">{selectedCyto.title}</p>
                  <p className="text-xs text-[var(--kl-text-muted)]">{selectedCyto.shortTrait}</p>
                  <button
                    onClick={() => {
                      setSelectedCyto(null);
                      setResult(null);
                    }}
                    disabled={isFusing}
                    className="text-[11px] font-semibold text-[var(--kl-primary)] hover:underline mt-0.5 disabled:opacity-40"
                  >
                    Değiştir
                  </button>
                </div>
              </div>
            ) : (
              <div className="mt-2 flex flex-col items-center gap-1.5">
                <Microscope className="w-6 h-6 text-[var(--kl-text-muted)]/60" />
                <p className="text-xs text-[var(--kl-text-muted)]">
                  Aşağıdan bir sitoplazmayı buraya sürükleyin veya tıklayın
                </p>
              </div>
            )}
          </div>

          {/* Fusion action button */}
          <div className="flex flex-col items-center gap-2">
            <button
              onClick={runFusion}
              disabled={!selectedCyto || !selectedDonor || isFusing}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-bold bg-[var(--kl-primary)] text-[var(--kl-on-primary)] disabled:opacity-40 hover:opacity-90 transition-opacity whitespace-nowrap"
            >
              {isFusing ? (
                <>
                  <Zap className="w-4 h-4 animate-pulse" />
                  <span>Birleştiriliyor...</span>
                </>
              ) : (
                <>
                  <FlaskConical className="w-4 h-4" />
                  <span>Birleştir (SCNT)</span>
                </>
              )}
            </button>
            <span className="text-[11px] text-[var(--kl-text-muted)]">Elektrofüzyon</span>
          </div>

          {/* Donor Drop Zone */}
          <div
            ref={donorDropRef}
            className={`min-h-[132px] rounded-xl border-2 border-dashed p-4 flex flex-col justify-center items-center text-center transition-colors ${
              overSlot === 'donor'
                ? 'border-[var(--kl-secondary)] bg-[var(--kl-secondary-container)]'
                : selectedDonor
                  ? 'border-[var(--kl-secondary)] bg-[var(--kl-secondary-container)]/35'
                  : 'border-[var(--kl-border)] bg-[var(--kl-frost)]'
            }`}
          >
            <p className="text-[11px] font-semibold text-[var(--kl-text-muted)] uppercase tracking-wider">
              2. Verici Hücre / DNA (B)
            </p>
            {selectedDonor ? (
              <div className="mt-2 flex items-center gap-3 text-left">
                <DonorCellIcon
                  coatColor={selectedDonor.coatColor}
                  accentCoatColor={selectedDonor.accentCoatColor}
                  isDiploid={selectedDonor.isDiploid}
                  isG0Synced={selectedDonor.isG0Synced}
                />
                <div className="space-y-0.5">
                  <p className="text-sm font-bold text-[var(--kl-text)]">{selectedDonor.title}</p>
                  <p className="text-xs text-[var(--kl-text-muted)]">
                    {selectedDonor.ploidyLabel} · {selectedDonor.shortTrait}
                  </p>
                  <button
                    onClick={() => {
                      setSelectedDonor(null);
                      setResult(null);
                    }}
                    disabled={isFusing}
                    className="text-[11px] font-semibold text-[var(--kl-secondary)] hover:underline mt-0.5 disabled:opacity-40"
                  >
                    Değiştir
                  </button>
                </div>
              </div>
            ) : (
              <div className="mt-2 flex flex-col items-center gap-1.5">
                <FlaskConical className="w-6 h-6 text-[var(--kl-text-muted)]/60" />
                <p className="text-xs text-[var(--kl-text-muted)]">
                  Aşağıdan bir vücut hücresini buraya sürükleyin veya tıklayın
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Electrofusion Animation Stage */}
        {isFusing && selectedCyto && selectedDonor && (
          <div
            key={fusionKey}
            role="status"
            aria-live="polite"
            className="rounded-xl border border-[var(--kl-primary)]/50 bg-[var(--kl-frost)] p-6 flex flex-col items-center gap-4 text-center"
          >
            <div className="relative w-full max-w-sm h-32 flex items-center justify-center overflow-hidden">
              {/* Background rotating orbits */}
              <svg
                className="w-32 h-32 absolute"
                viewBox="0 0 120 120"
                aria-hidden="true"
              >
                <circle
                  cx="60"
                  cy="60"
                  r="52"
                  fill="none"
                  stroke="var(--kl-primary)"
                  strokeWidth="1.5"
                  strokeDasharray="6 6"
                  opacity="0.35"
                  className="kl-spin-slow"
                />
                <circle
                  cx="60"
                  cy="60"
                  r="40"
                  fill="none"
                  stroke="var(--kl-secondary)"
                  strokeWidth="1.5"
                  strokeDasharray="4 7"
                  opacity="0.4"
                  className="kl-spin-reverse-slow"
                />
              </svg>

              {/* Gliding Cytoplasm Cell (A) */}
              <div className="absolute kl-fuse-left">
                <CytoplasmCellIcon
                  isEnucleated={selectedCyto.isEnucleated}
                  accentColor={selectedSpecies.accentColor}
                />
              </div>

              {/* Gliding Donor Cell (B) */}
              <div className="absolute kl-fuse-right">
                <DonorCellIcon
                  coatColor={selectedDonor.coatColor}
                  accentCoatColor={selectedDonor.accentCoatColor}
                  isDiploid={selectedDonor.isDiploid}
                  isG0Synced={selectedDonor.isG0Synced}
                />
              </div>

              {/* Electrofusion Flash Ring */}
              <div className="absolute kl-fuse-flash w-20 h-20 rounded-full border-4 border-[var(--kl-primary)] bg-[var(--kl-primary-container)]/60 flex items-center justify-center">
                <Zap className="w-8 h-8 text-[var(--kl-primary)]" />
              </div>

              {/* Merged Embryo Cell */}
              <div className="absolute kl-fuse-merged">
                <svg width="72" height="72" viewBox="0 0 72 72" aria-hidden="true">
                  <circle
                    cx="36"
                    cy="36"
                    r="30"
                    fill="var(--kl-primary-container)"
                    stroke={selectedSpecies.accentColor}
                    strokeWidth="3"
                  />
                  <circle cx="28" cy="30" r="10" fill={selectedDonor.coatColor} stroke={selectedDonor.accentCoatColor} strokeWidth="2" opacity="0.92" />
                  <circle cx="44" cy="40" r="10" fill={selectedDonor.coatColor} stroke={selectedDonor.accentCoatColor} strokeWidth="2" opacity="0.92" />
                  <circle cx="36" cy="36" r="4" fill={selectedSpecies.accentColor} />
                </svg>
              </div>
            </div>

            <div className="space-y-1.5 w-full max-w-md">
              <p className="text-sm font-bold text-[var(--kl-text)] flex items-center justify-center gap-2">
                <Zap className="w-4 h-4 text-[var(--kl-primary)]" />
                <span>
                  {fusionProgress < 40
                    ? 'Hücreler birleştirme haznesinde yaklaştırılıyor...'
                    : fusionProgress < 72
                      ? 'Elektrofüzyon darbesiyle çekirdek aktarılıyor...'
                      : 'İlk hücre bölünmesi ve uyum kontrol ediliyor...'}
                </span>
              </p>
              <div className="w-full h-2.5 rounded-full bg-[var(--kl-chamber)] overflow-hidden">
                <div
                  className="h-full bg-[var(--kl-primary)] transition-all duration-100 ease-linear"
                  style={{ width: `${fusionProgress}%` }}
                />
              </div>
              <p className="text-xs font-mono-num text-[var(--kl-text-muted)]">
                %{fusionProgress} · {selectedSpecies.displayName} SCNT Deneyi
              </p>
            </div>
          </div>
        )}

        {/* Result Panel */}
        {result && (
          <div
            className={`rounded-xl border p-5 space-y-4 ${
              result.succeeded
                ? 'border-[var(--kl-success)]/50 bg-[var(--kl-primary-container)]/25'
                : 'border-[var(--kl-alert)]/50 bg-[var(--kl-alert-container)]/25'
            }`}
          >
            <div className="flex flex-col sm:flex-row items-center gap-5">
              <WorkshopAnimalPreview
                speciesKey={result.species.key}
                coatColor={result.donorCell.coatColor}
                accentCoatColor={result.donorCell.accentCoatColor}
                label={result.succeeded ? `${result.species.displayName} Klonu` : 'Gelişim Durdu'}
                size={120}
                failed={!result.succeeded}
              />
              <div className="flex-1 space-y-2 text-center sm:text-left">
                <div className="inline-flex items-center gap-2 text-sm font-bold flex-wrap justify-center sm:justify-start">
                  {result.succeeded ? (
                    <CheckCircle2 className="w-5 h-5 text-[var(--kl-success)]" />
                  ) : (
                    <XCircle className="w-5 h-5 text-[var(--kl-alert)]" />
                  )}
                  <span className="text-[var(--kl-text)]">{result.title}</span>
                  {result.xpEarned > 0 && (
                    <span className="font-mono-num text-[var(--kl-primary)]">+{result.xpEarned} Puan</span>
                  )}
                </div>
                <p className="text-sm text-[var(--kl-text)]">{result.verdictSummary}</p>
                <p className="text-xs text-[var(--kl-text-muted)]">{result.phenotypeNote}</p>
                <div className="flex flex-wrap justify-center sm:justify-start gap-x-4 gap-y-1 text-xs font-mono-num pt-1">
                  <span>Başarı Şansı: %{result.successChancePercent}</span>
                  <span>Çekirdek DNA (B): %{result.nuclearDnaPercent}</span>
                  <span>mtDNA (A): %{result.mtDnaPercent}</span>
                  <span>Taşıyıcı (C): %{result.surrogateDnaPercent}</span>
                </div>
              </div>
              <button
                onClick={() => {
                  setResult(null);
                  setSelectedCyto(null);
                  setSelectedDonor(null);
                  setLookalikeGuessKey(null);
                  setFailureGuessKey(null);
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold border border-[var(--kl-border)] bg-[var(--kl-card)] text-[var(--kl-text)]"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Yeni Deneme</span>
              </button>
            </div>

            {result.warnings.length > 0 && (
              <div className="rounded-lg bg-[var(--kl-card)]/80 border border-[var(--kl-border)] p-3 space-y-1">
                {result.warnings.map(w => (
                  <p key={w} className="text-xs text-[var(--kl-alert)] flex items-start gap-1.5">
                    <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                    <span>{w}</span>
                  </p>
                ))}
              </div>
            )}

            {/* Lookalike Bonus Quiz on Success */}
            {result.succeeded && (
              <div className="pt-3 border-t border-[var(--kl-border)] space-y-2.5">
                <p className="text-sm font-bold text-[var(--kl-text)]">
                  Bonus Soru (+{LOOKALIKE_BONUS_XP} Puan): Klon yavru en çok kime benzer?
                </p>
                <div className="grid sm:grid-cols-2 gap-2">
                  {LOOKALIKE_GUESSES.map(g => {
                    const picked = lookalikeGuessKey === g.key;
                    return (
                      <button
                        key={g.key}
                        onClick={() => handleLookalikeGuess(g.key)}
                        className={`text-left px-3.5 py-2.5 rounded-lg border text-xs font-medium transition-colors ${
                          picked
                            ? g.isScientificallyAccurate
                              ? 'border-[var(--kl-success)] bg-[var(--kl-primary-container)] text-[var(--kl-text)]'
                              : 'border-[var(--kl-alert)] bg-[var(--kl-alert-container)] text-[var(--kl-text)]'
                            : 'border-[var(--kl-border)] bg-[var(--kl-card)] text-[var(--kl-text)] hover:bg-[var(--kl-frost)]'
                        }`}
                      >
                        <strong className="mr-1.5">{g.badge})</strong>
                        {g.title}
                      </button>
                    );
                  })}
                </div>
                {lookalikeGuessKey && (
                  <p className="text-xs text-[var(--kl-text)] bg-[var(--kl-card)] p-2.5 rounded-lg border border-[var(--kl-border)]">
                    {lookalikeFeedbackFor(lookalikeGuessKey, result.donorCell)}
                  </p>
                )}
              </div>
            )}

            {/* Failure Analysis Quiz on Failure */}
            {!result.succeeded && result.primaryFailureReason && failureQuizOptions.length > 0 && (
              <div className="pt-3 border-t border-[var(--kl-border)] space-y-2.5">
                <p className="text-sm font-bold text-[var(--kl-text)]">
                  Hata Analizi (+{FAILURE_QUIZ_BONUS_XP} Puan): Bu birleştirme neden başarısız oldu?
                </p>
                <div className="grid sm:grid-cols-2 gap-2">
                  {failureQuizOptions.map(opt => {
                    const picked = failureGuessKey === opt.key;
                    const isRight = opt.key === result.primaryFailureReason?.key;
                    return (
                      <button
                        key={opt.key}
                        onClick={() => handleFailureGuess(opt.key)}
                        className={`text-left px-3.5 py-2.5 rounded-lg border text-xs font-medium transition-colors ${
                          picked
                            ? isRight
                              ? 'border-[var(--kl-success)] bg-[var(--kl-primary-container)]'
                              : 'border-[var(--kl-alert)] bg-[var(--kl-alert-container)]'
                            : 'border-[var(--kl-border)] bg-[var(--kl-card)] hover:bg-[var(--kl-frost)]'
                        }`}
                      >
                        {opt.optionText}
                      </button>
                    );
                  })}
                </div>
                {failureGuessKey && (
                  <div className="flex flex-wrap items-center justify-between gap-2 bg-[var(--kl-card)] p-3 rounded-lg border border-[var(--kl-border)]">
                    <p className="text-xs text-[var(--kl-text)] flex-1">
                      {result.primaryFailureReason.shortExplanation}
                    </p>
                    <button
                      onClick={() => onOpenLesson(result.primaryFailureReason!.remediationLessonId)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[var(--kl-primary)] text-[var(--kl-on-primary)] shrink-0"
                    >
                      <Play className="w-3.5 h-3.5" />
                      <span>İlgili Dersi İzle</span>
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Visual Trays for Cytoplasm & Donor Cells */}
      <div className="grid lg:grid-cols-2 gap-5">
        <div className="space-y-2.5">
          <h2 className="text-sm font-bold text-[var(--kl-text)]">
            {selectedSpecies.displayName} — Yumurta Sitoplazması Havuzu ({cytoChoices.length})
          </h2>
          <div className="grid sm:grid-cols-2 gap-2.5">
            {cytoChoices.map(c => {
              const sp = CLONED_SPECIES.find(s => s.key === c.speciesKey);
              const isSelected = selectedCyto?.id === c.id;
              return (
                <div
                  key={c.id}
                  onPointerDown={e => handlePointerStart({ kind: 'cyto', item: c }, e)}
                  onPointerMove={handlePointerMove}
                  onPointerUp={handlePointerEnd}
                  onClick={() => {
                    if (!isFusing) setSelectedCyto(c);
                  }}
                  className={`cursor-grab active:cursor-grabbing touch-none p-3.5 rounded-xl border transition-all flex items-center gap-3 ${
                    isSelected
                      ? 'border-[var(--kl-primary)] bg-[var(--kl-primary-container)]/40 ring-1 ring-[var(--kl-primary)]'
                      : 'border-[var(--kl-border)] bg-[var(--kl-card)] hover:bg-[var(--kl-frost)]'
                  } ${isFusing ? 'opacity-60 pointer-events-none' : ''}`}
                >
                  <CytoplasmCellIcon
                    isEnucleated={c.isEnucleated}
                    accentColor={sp?.accentColor ?? '#1A56DB'}
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-1 text-[11px] font-semibold">
                      <span className="truncate" style={{ color: sp?.accentColor }}>
                        {sp?.displayName}
                      </span>
                      <span className="font-mono-num text-[var(--kl-text-muted)] shrink-0">
                        {c.isEnucleated ? 'Çekirdeksiz' : 'Çekirdekli'}
                      </span>
                    </div>
                    <p className="text-xs font-bold text-[var(--kl-text)] mt-0.5 leading-snug">
                      {c.title}
                    </p>
                    <p className="text-[11px] text-[var(--kl-text-muted)] mt-0.5 leading-snug">
                      {c.shortTrait}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="space-y-2.5">
          <h2 className="text-sm font-bold text-[var(--kl-text)]">
            {selectedSpecies.displayName} — Verici Hücre Havuzu ({donorChoices.length})
          </h2>
          <div className="grid sm:grid-cols-2 gap-2.5">
            {donorChoices.map(d => {
              const sp = CLONED_SPECIES.find(s => s.key === d.speciesKey);
              const isSelected = selectedDonor?.id === d.id;
              return (
                <div
                  key={d.id}
                  onPointerDown={e => handlePointerStart({ kind: 'donor', item: d }, e)}
                  onPointerMove={handlePointerMove}
                  onPointerUp={handlePointerEnd}
                  onClick={() => {
                    if (!isFusing) setSelectedDonor(d);
                  }}
                  className={`cursor-grab active:cursor-grabbing touch-none p-3.5 rounded-xl border transition-all flex items-center gap-3 ${
                    isSelected
                      ? 'border-[var(--kl-secondary)] bg-[var(--kl-secondary-container)]/40 ring-1 ring-[var(--kl-secondary)]'
                      : 'border-[var(--kl-border)] bg-[var(--kl-card)] hover:bg-[var(--kl-frost)]'
                  } ${isFusing ? 'opacity-60 pointer-events-none' : ''}`}
                >
                  <DonorCellIcon
                    coatColor={d.coatColor}
                    accentCoatColor={d.accentCoatColor}
                    isDiploid={d.isDiploid}
                    isG0Synced={d.isG0Synced}
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-1 text-[11px] font-semibold">
                      <span className="truncate" style={{ color: sp?.accentColor }}>
                        {sp?.displayName}
                      </span>
                      <span className="font-mono-num text-[var(--kl-text-muted)] shrink-0">
                        {d.ploidyLabel}
                      </span>
                    </div>
                    <p className="text-xs font-bold text-[var(--kl-text)] mt-0.5 leading-snug">
                      {d.title}
                    </p>
                    <p className="text-[11px] text-[var(--kl-text-muted)] mt-0.5 leading-snug">
                      {d.shortTrait}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Animal Detail Properties Modal */}
      {detailSpecies && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/65 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setDetailSpecies(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${detailSpecies.displayName} özellikleri`}
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-[var(--kl-border)] bg-[var(--kl-card)] shadow-2xl"
            onClick={e => e.stopPropagation()}
          >
            <div className="relative h-60 sm:h-72 bg-slate-900">
              <img
                src={detailSpecies.imagePath}
                alt={detailSpecies.displayName}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setDetailSpecies(null)}
                aria-label="Kapat"
                className="absolute top-3 right-3 w-9 h-9 rounded-full bg-slate-950/75 text-white flex items-center justify-center hover:bg-slate-900"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="absolute bottom-3 left-4 right-4 flex flex-wrap items-end justify-between gap-2">
                <div className="bg-slate-950/75 backdrop-blur-xs text-white px-3.5 py-2 rounded-xl">
                  <h3 className="text-xl font-bold leading-tight">{detailSpecies.displayName}</h3>
                  <p className="text-xs italic opacity-90">{detailSpecies.scientificName}</p>
                </div>
                <span
                  className="px-3 py-1.5 rounded-xl text-xs font-bold font-mono-num text-white shadow"
                  style={{ backgroundColor: detailSpecies.accentColor }}
                >
                  Temel Başarı %{detailSpecies.baseSuccessPercent}
                </span>
              </div>
            </div>

            <div className="p-5 sm:p-6 space-y-4">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                <div className="rounded-xl border border-[var(--kl-border)] bg-[var(--kl-frost)] p-3">
                  <p className="text-[var(--kl-text-muted)]">Ünlü Klon</p>
                  <p className="font-bold text-[var(--kl-text)] mt-0.5">{detailSpecies.famousExample}</p>
                </div>
                <div className="rounded-xl border border-[var(--kl-border)] bg-[var(--kl-frost)] p-3">
                  <p className="text-[var(--kl-text-muted)]">Yıl</p>
                  <p className="font-bold font-mono-num text-[var(--kl-text)] mt-0.5">{detailSpecies.year}</p>
                </div>
                <div className="rounded-xl border border-[var(--kl-border)] bg-[var(--kl-frost)] p-3">
                  <p className="text-[var(--kl-text-muted)]">Gebelik</p>
                  <p className="font-bold text-[var(--kl-text)] mt-0.5">{detailSpecies.gestationLabel}</p>
                </div>
                <div className="rounded-xl border border-[var(--kl-border)] bg-[var(--kl-frost)] p-3">
                  <p className="text-[var(--kl-text-muted)]">Zorluk</p>
                  <p className="font-bold mt-0.5" style={{ color: detailSpecies.accentColor }}>
                    {detailSpecies.difficultyLabel} ({detailSpecies.difficultyLevel}/5)
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-[var(--kl-border)] bg-[var(--kl-frost)]/60 p-3.5 text-xs space-y-1">
                <p className="text-[var(--kl-text)]">
                  <strong>Laboratuvar / Köken:</strong> {detailSpecies.originLocation}
                </p>
                <p className="text-[var(--kl-text)]">
                  <strong>Kullanılan Verici Hücre:</strong> {detailSpecies.sourceCellExample}
                </p>
              </div>

              <div className="space-y-1.5">
                <h4 className="text-sm font-bold text-[var(--kl-text)]">Tarihsel Not</h4>
                <p className="text-sm text-[var(--kl-text-muted)] leading-relaxed">
                  {detailSpecies.historicalStory}
                </p>
              </div>

              <div className="space-y-2">
                <h4 className="text-sm font-bold text-[var(--kl-text)]">Öne Çıkan Özellikler</h4>
                <ul className="grid sm:grid-cols-2 gap-2 text-xs text-[var(--kl-text)]">
                  {detailSpecies.keyTraits.map(trait => (
                    <li
                      key={trait}
                      className="flex items-start gap-2 rounded-lg border border-[var(--kl-border)] bg-[var(--kl-card)] p-2.5"
                    >
                      <CheckCircle2
                        className="w-4 h-4 shrink-0 mt-0.5"
                        style={{ color: detailSpecies.accentColor }}
                      />
                      <span>{trait}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-[var(--kl-border)]">
                <button
                  type="button"
                  onClick={() => setDetailSpecies(null)}
                  className="px-4 py-2 rounded-lg text-xs font-semibold border border-[var(--kl-border)] bg-[var(--kl-card)] text-[var(--kl-text)] hover:bg-[var(--kl-frost)]"
                >
                  Kapat
                </button>
                <button
                  type="button"
                  onClick={() => {
                    handleSelectSpecies(detailSpecies);
                    setDetailSpecies(null);
                  }}
                  className="px-4 py-2 rounded-lg text-xs font-semibold bg-[var(--kl-primary)] text-[var(--kl-on-primary)] hover:opacity-90"
                >
                  Bu Türle Atölyeye Başla
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Floating drag ghost */}
      {dragging && (
        <div
          className="fixed z-50 pointer-events-none px-3.5 py-2 rounded-xl border-2 border-[var(--kl-primary)] bg-[var(--kl-card)] shadow-2xl text-xs font-bold text-[var(--kl-text)] -translate-x-1/2 -translate-y-1/2"
          style={{ left: dragPos.x, top: dragPos.y }}
        >
          {dragging.item.title}
        </div>
      )}
    </div>
  );
}

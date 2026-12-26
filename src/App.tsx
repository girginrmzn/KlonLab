import { useEffect, useState } from 'react';
import {
  ArrowUp,
  Award,
  CheckCircle2,
  ChevronRight,
  Clock,
  Dna,
  Flame,
  FlaskConical,
  Info,
  Layers,
  Play,
  Shuffle,
  Sparkles,
  Target,
} from 'lucide-react';
import { CloneWorkshopView } from './components/CloneWorkshopView';
import type { CustomExamConfig } from './components/CustomExamBuilder';
import { CustomExamBuilder } from './components/CustomExamBuilder';
import { HeaderThemePopover } from './components/HeaderThemePopover';
import { IntroWalkthroughModal } from './components/IntroWalkthroughModal';
import { LessonThumbnail } from './components/LessonThumbnail';
import { MockExamView, WeakSpotsQuizView } from './components/MockExamAndWeakSpotsView';
import { PocketReelsView } from './components/PocketReelsView';
import { PWAInstallButton } from './components/PWAInstallButton';
import { SheepMatchingView } from './components/SheepMatchingView';
import { SimulationFlowView } from './components/SimulationFlowView';
import { ThemeAndBadgesModal } from './components/ThemeAndBadgesModal';
import { VideoPlayerModal } from './components/VideoPlayerModal';
import { WeakSpotsOverviewSection } from './components/WeakSpotsOverviewSection';
import { findLessonById, findLessonForDiagram, VIDEO_LESSONS } from './data/videoLibrary';
import {
  applyDailyStreak,
  dateKeysFor,
  evaluateRunAndApply,
  GAMIFICATION_BADGES,
  rankForXp,
  rankProgressFraction,
  unlockEligibleExtraBadges,
} from './engine/gamificationEngine';
import {
  loadGamificationProfile,
  resetGamificationProfile,
  saveGamificationProfile,
} from './engine/storage';
import {
  type AppLayoutId,
  loadSelectedLayoutId,
  saveSelectedLayoutId,
} from './theme/layouts';
import { applyThemeCssVariables, paletteForTheme } from './theme/themes';
import type {
  AppThemeId,
  GamificationProfile,
  MockExamSummary,
  RunGamificationReward,
  SimulationResult,
  VideoCategory,
  VideoLesson,
  VisualDiagramType,
} from './types';
import { VIDEO_CATEGORY_LABELS } from './types';

type ActiveView =
  | 'home'
  | 'simulation'
  | 'simulation_lab'
  | 'workshop'
  | 'matching'
  | 'reels'
  | 'mock_exam'
  | 'weak_spots';

export default function App() {
  const [profile, setProfile] = useState<GamificationProfile>(() => loadGamificationProfile());
  const [selectedLayoutId, setSelectedLayoutId] = useState<AppLayoutId>(() => loadSelectedLayoutId());
  const [view, setView] = useState<ActiveView>('home');
  const [isIntroOpen, setIsIntroOpen] = useState(false);
  const [panelModal, setPanelModal] = useState<'themes' | 'badges' | null>(null);
  const [activeLesson, setActiveLesson] = useState<{ lesson: VideoLesson; sceneIndex: number } | null>(null);
  const [videoFilter, setVideoFilter] = useState<'ALL' | VideoCategory>('ALL');
  const [customExamConfig, setCustomExamConfig] = useState<CustomExamConfig | null>(null);
  const [weakSpotTopicFilter, setWeakSpotTopicFilter] = useState<string | null>(null);
  const [activeSectionId, setActiveSectionId] = useState<string>('genel-bakis');
  const [showBackToTop, setShowBackToTop] = useState(false);

  // Apply selected theme CSS variables on load & changes
  useEffect(() => {
    const palette = paletteForTheme(profile.selectedThemeId);
    applyThemeCssVariables(palette);
  }, [profile.selectedThemeId]);

  // Persist selected layout mode
  useEffect(() => {
    saveSelectedLayoutId(selectedLayoutId);
  }, [selectedLayoutId]);

  // Scroll-spy for sticky navigation & back-to-top visibility
  useEffect(() => {
    if (view !== 'home') {
      setShowBackToTop(false);
      return;
    }
    const sectionIds = ['genel-bakis', 'ozet', 'moduller', 'dersler', 'soru-bankasi', 'zayif-noktalar'];
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 420);
      let current = sectionIds[0];
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160) current = id;
        }
      }
      setActiveSectionId(current);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [view, selectedLayoutId]);

  // Persist every profile change to localStorage (klonlab_gamification_v1)
  useEffect(() => {
    saveGamificationProfile(profile);
  }, [profile]);

  const updateProfile = (updater: (prev: GamificationProfile) => GamificationProfile) => {
    setProfile(prev => {
      const next = updater(prev);
      return unlockEligibleExtraBadges(next);
    });
  };

  const handleSelectTheme = (themeId: AppThemeId) => {
    updateProfile(prev => ({ ...prev, selectedThemeId: themeId }));
  };

  const handleMarkVideoWatched = (lessonId: string) => {
    updateProfile(prev => {
      if (prev.watchedVideoIds.includes(lessonId)) return prev;
      return {
        ...prev,
        watchedVideoIds: [...prev.watchedVideoIds, lessonId],
      };
    });
  };

  const handleOpenLesson = (lessonId: string, sceneIndex = 0) => {
    const found = findLessonById(lessonId);
    if (found) setActiveLesson({ lesson: found, sceneIndex });
  };

  const handleOpenLessonForDiagram = (diagramType: VisualDiagramType) => {
    const found = findLessonForDiagram(diagramType);
    setActiveLesson({ lesson: found, sceneIndex: 0 });
  };

  const handleToggleLikeReel = (reelId: string) => {
    updateProfile(prev => {
      const has = prev.likedReelIds.includes(reelId);
      return {
        ...prev,
        likedReelIds: has
          ? prev.likedReelIds.filter(id => id !== reelId)
          : [...prev.likedReelIds, reelId],
      };
    });
  };

  const handleToggleSaveReel = (reelId: string) => {
    updateProfile(prev => {
      const has = prev.savedReelIds.includes(reelId);
      return {
        ...prev,
        savedReelIds: has
          ? prev.savedReelIds.filter(id => id !== reelId)
          : [...prev.savedReelIds, reelId],
      };
    });
  };

  const handleRecordWrongQuestion = (questionId: string) => {
    updateProfile(prev => {
      if (prev.weakQuestionIds.includes(questionId)) return prev;
      return {
        ...prev,
        weakQuestionIds: [...prev.weakQuestionIds, questionId],
      };
    });
  };

  const handleWeakSpotCleared = (questionId: string) => {
    updateProfile(prev => ({
      ...prev,
      totalXp: prev.totalXp + 15,
      weakQuestionIds: prev.weakQuestionIds.filter(id => id !== questionId),
    }));
  };

  const handleMatchingComplete = (correctCount: number, totalCount: number) => {
    updateProfile(prev => ({
      ...prev,
      totalXp: prev.totalXp + correctCount * 10,
      matchingWins: prev.matchingWins + (totalCount >= 8 && correctCount === totalCount ? 1 : 0),
      bestMatchingScore: Math.max(prev.bestMatchingScore, correctCount),
    }));
  };

  const handleMockExamComplete = (summary: MockExamSummary) => {
    const { todayKey, yesterdayKey } = dateKeysFor();
    updateProfile(prev => {
      const qualifiesForStar = summary.totalQuestions >= 10;
      const streak = summary.correctCount > 0 ? applyDailyStreak(prev, todayKey, yesterdayKey) : prev;
      return {
        ...streak,
        totalXp: streak.totalXp + summary.xpEarned,
        mockExamsCompleted: streak.mockExamsCompleted + (summary.correctCount > 0 ? 1 : 0),
        bestMockExamScore: qualifiesForStar
          ? Math.max(streak.bestMockExamScore, summary.correctCount)
          : streak.bestMockExamScore,
        weakQuestionIds: Array.from(new Set([...streak.weakQuestionIds, ...summary.wrongQuestionIds])),
      };
    });
  };

  const handleFinishSimulationRun = (
    result: SimulationResult,
    firstTryCorrectCount: number,
    remediatedCount: number,
    askedQuestionIds: string[],
  ): RunGamificationReward => {
    const { todayKey, yesterdayKey } = dateKeysFor();
    const { profile: updated, reward } = evaluateRunAndApply(
      profile,
      result,
      firstTryCorrectCount,
      remediatedCount,
      todayKey,
      yesterdayKey,
    );
    const sameDay = updated.questionHistoryDate === todayKey;
    const seenToday = sameDay
      ? Array.from(new Set([...updated.seenQuestionIdsToday, ...askedQuestionIds]))
      : askedQuestionIds;

    setProfile({
      ...updated,
      questionHistoryDate: todayKey,
      seenQuestionIdsToday: seenToday,
      lastRunQuestionIds: askedQuestionIds,
    });
    return reward;
  };

  const handleAwardWorkshopXp = (xp: number) => {
    updateProfile(prev => ({ ...prev, totalXp: prev.totalXp + xp }));
  };

  const handleResetProgress = () => {
    const fresh = resetGamificationProfile(profile.selectedThemeId);
    setProfile(fresh);
  };

  const rank = rankForXp(profile.totalXp);
  const rankPct = Math.round(rankProgressFraction(profile.totalXp) * 100);
  const filteredLessons =
    videoFilter === 'ALL' ? VIDEO_LESSONS : VIDEO_LESSONS.filter(l => l.category === videoFilter);

  const navigateHomeSection = (sectionId: string) => {
    setActiveSectionId(sectionId);
    setView('home');
    window.setTimeout(() => {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  };

  const isAcademic = selectedLayoutId === 'TUBITAK_ACADEMIC';

  const tocItems = [
    { id: 'genel-bakis', num: '1.', label: 'Genel Bakış' },
    { id: 'ozet', num: '2.', label: 'Özet' },
    { id: 'moduller', num: '3.', label: 'Modüller' },
    { id: 'dersler', num: '4.', label: 'Sesli Dersler' },
    { id: 'soru-bankasi', num: '5.', label: 'Sınav Hazırlayıcı' },
    { id: 'zayif-noktalar', num: '6.', label: 'Zayıf Noktalarım' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[var(--kl-bg)] text-[var(--kl-text)] transition-colors duration-200">
      {/* WCAG Skip Link */}
      <a
        href="#ana-icerik"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[var(--kl-primary)] focus:text-[var(--kl-on-primary)] focus:text-sm focus:font-bold"
      >
        Ana içeriğe geç
      </a>

      {/* Top Brand Header (clean, no duplicate nav links) */}
      <header className="sticky top-0 z-40 border-b border-[var(--kl-border)] bg-[var(--kl-card)]">
        <div className="max-w-[1440px] h-16 mx-auto px-4 sm:px-6 flex items-center justify-between gap-4">
          <button
            onClick={() => {
              setView('home');
              setActiveSectionId('genel-bakis');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 text-lg font-display font-bold tracking-tight text-[var(--kl-text)] whitespace-nowrap shrink-0"
          >
            <Dna className="w-5 h-5 text-[var(--kl-primary)] shrink-0" />
            <span>Klonlama Laboratuvarı</span>
          </button>

          <div className="flex items-center gap-2 shrink-0">
            <HeaderThemePopover
              selectedThemeId={profile.selectedThemeId}
              selectedLayoutId={selectedLayoutId}
              onSelectTheme={handleSelectTheme}
              onSelectLayout={setSelectedLayoutId}
            />
            <button
              onClick={() => setView('simulation')}
              className="hidden sm:inline-flex px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-[var(--kl-primary)] text-[var(--kl-on-primary)] hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
            >
              Simülasyonu Başlat
            </button>
          </div>
        </div>
      </header>

      {/* Unified Sticky Academic Navigation Bar (always pinned while scrolling across all views) */}
      <nav
        aria-label="Ana rehber menüsü"
        className="sticky top-16 z-30 border-b border-[var(--kl-border)] bg-[var(--kl-frost)]/95 backdrop-blur-md"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 flex items-center gap-1.5 overflow-x-auto py-2">
          {tocItems.map(item => {
            const active = view === 'home' && activeSectionId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => navigateHomeSection(item.id)}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                  active
                    ? 'bg-[var(--kl-primary)] text-[var(--kl-on-primary)]'
                    : 'text-[var(--kl-text-muted)] hover:text-[var(--kl-text)] hover:bg-[var(--kl-card)]'
                }`}
              >
                <span className="font-mono-num mr-1">{item.num}</span>
                {item.label}
              </button>
            );
          })}

          <span aria-hidden="true" className="h-5 w-px bg-[var(--kl-border)] mx-1 shrink-0" />

          <button
            type="button"
            onClick={() => setView('workshop')}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
              view === 'workshop'
                ? 'bg-[var(--kl-primary)] text-[var(--kl-on-primary)]'
                : 'text-[var(--kl-text-muted)] hover:text-[var(--kl-text)] hover:bg-[var(--kl-card)]'
            }`}
          >
            Klon Atölyesi
          </button>
          <button
            type="button"
            onClick={() => setView('reels')}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
              view === 'reels'
                ? 'bg-[var(--kl-primary)] text-[var(--kl-on-primary)]'
                : 'text-[var(--kl-text-muted)] hover:text-[var(--kl-text)] hover:bg-[var(--kl-card)]'
            }`}
          >
            Cep Bilgi
          </button>
          <button
            type="button"
            onClick={() => setView('matching')}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
              view === 'matching'
                ? 'bg-[var(--kl-primary)] text-[var(--kl-on-primary)]'
                : 'text-[var(--kl-text-muted)] hover:text-[var(--kl-text)] hover:bg-[var(--kl-card)]'
            }`}
          >
            Eşleştirme
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main id="ana-icerik" className="flex-1">
        {view === 'simulation' && (
          <SimulationFlowView
            profile={profile}
            onRecordWrongQuestion={handleRecordWrongQuestion}
            onFinishRun={handleFinishSimulationRun}
            onOpenLessonForDiagram={handleOpenLessonForDiagram}
            onExit={() => setView('home')}
          />
        )}

        {view === 'simulation_lab' && (
          <SimulationFlowView
            profile={profile}
            skipGateInitially
            onRecordWrongQuestion={handleRecordWrongQuestion}
            onFinishRun={handleFinishSimulationRun}
            onOpenLessonForDiagram={handleOpenLessonForDiagram}
            onExit={() => setView('home')}
          />
        )}

        {view === 'workshop' && (
          <CloneWorkshopView
            onBack={() => setView('home')}
            onAwardXp={handleAwardWorkshopXp}
            onOpenLesson={id => handleOpenLesson(id, 0)}
          />
        )}

        {view === 'matching' && (
          <SheepMatchingView
            onComplete={handleMatchingComplete}
            onBack={() => setView('home')}
          />
        )}

        {view === 'reels' && (
          <PocketReelsView
            likedReelIds={profile.likedReelIds}
            savedReelIds={profile.savedReelIds}
            onToggleLike={handleToggleLikeReel}
            onToggleSave={handleToggleSaveReel}
            onOpenLesson={handleOpenLesson}
            onBack={() => setView('home')}
          />
        )}

        {view === 'mock_exam' && (
          <MockExamView
            config={customExamConfig}
            onComplete={handleMockExamComplete}
            onOpenLesson={id => handleOpenLesson(id, 0)}
            onBack={() => {
              setCustomExamConfig(null);
              setView('home');
            }}
          />
        )}

        {view === 'weak_spots' && (
          <WeakSpotsQuizView
            weakQuestionIds={profile.weakQuestionIds}
            filterTopicName={weakSpotTopicFilter}
            onCleared={handleWeakSpotCleared}
            onOpenLesson={id => handleOpenLesson(id, 0)}
            onBack={() => {
              setWeakSpotTopicFilter(null);
              setView('home');
            }}
          />
        )}

        {view === 'home' && (
          <>
            <div
              className={
                isAcademic
                  ? 'max-w-4xl mx-auto px-4 sm:px-6 py-8 lg:py-10'
                  : 'max-w-[1440px] mx-auto px-4 sm:px-6 py-8 lg:py-10 flex items-start gap-8'
              }
            >
              {/* Left MDN Documentation Navigation Sidebar (ALWAYS sticky while scrolling) */}
              {!isAcademic && (
                <aside
                  aria-label="Rehber menüsü"
                  className="hidden lg:block w-60 shrink-0 sticky top-32 self-start max-h-[calc(100vh-8.5rem)] overflow-y-auto space-y-6 pr-2"
                >
              <div className="space-y-2">
                <p className="text-xs font-bold uppercase tracking-wider text-[var(--kl-text-muted)] px-3">
                  Başlarken
                </p>
                <ul className="space-y-0.5 text-sm">
                  <li>
                    <button
                      onClick={() => navigateHomeSection('genel-bakis')}
                      className={`w-full text-left px-3 py-2 rounded-r-lg border-l-2 transition-colors ${
                        activeSectionId === 'genel-bakis'
                          ? 'border-[var(--kl-primary)] bg-[var(--kl-primary-container)]/45 font-semibold text-[var(--kl-primary)]'
                          : 'border-transparent text-[var(--kl-text-muted)] hover:text-[var(--kl-text)] hover:bg-[var(--kl-frost)]'
                      }`}
                    >
                      Genel Bakış
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={() => navigateHomeSection('ozet')}
                      className={`w-full text-left px-3 py-2 rounded-r-lg border-l-2 transition-colors ${
                        activeSectionId === 'ozet'
                          ? 'border-[var(--kl-primary)] bg-[var(--kl-primary-container)]/45 font-semibold text-[var(--kl-primary)]'
                          : 'border-transparent text-[var(--kl-text-muted)] hover:text-[var(--kl-text)] hover:bg-[var(--kl-frost)]'
                      }`}
                    >
                      Araştırmacı Özeti
                    </button>
                  </li>
                </ul>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-bold uppercase tracking-wider text-[var(--kl-text-muted)] px-3">
                  Uygulamalı Modüller
                </p>
                <ul className="space-y-0.5 text-sm">
                  <li>
                    <button
                      onClick={() => setView('simulation')}
                      className="w-full text-left px-3 py-2 rounded-r-lg border-l-2 border-transparent text-[var(--kl-text-muted)] hover:text-[var(--kl-text)] hover:bg-[var(--kl-frost)]"
                    >
                      Simülasyon (4 Aşama)
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={() => setView('workshop')}
                      className="w-full text-left px-3 py-2 rounded-r-lg border-l-2 border-transparent text-[var(--kl-text-muted)] hover:text-[var(--kl-text)] hover:bg-[var(--kl-frost)]"
                    >
                      Klon Atölyesi (12 Tür)
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={() => setView('matching')}
                      className="w-full text-left px-3 py-2 rounded-r-lg border-l-2 border-transparent text-[var(--kl-text-muted)] hover:text-[var(--kl-text)] hover:bg-[var(--kl-frost)]"
                    >
                      A/B/C Koyun Eşleştirme
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={() => {
                        setCustomExamConfig(null);
                        setView('mock_exam');
                      }}
                      className="w-full text-left px-3 py-2 rounded-r-lg border-l-2 border-transparent text-[var(--kl-text-muted)] hover:text-[var(--kl-text)] hover:bg-[var(--kl-frost)]"
                    >
                      Süreli Deneme (10 Soru)
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={() => setView('reels')}
                      className="w-full text-left px-3 py-2 rounded-r-lg border-l-2 border-transparent text-[var(--kl-text-muted)] hover:text-[var(--kl-text)] hover:bg-[var(--kl-frost)]"
                    >
                      Cep Bilgi Reels (50)
                    </button>
                  </li>
                </ul>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-bold uppercase tracking-wider text-[var(--kl-text-muted)] px-3">
                  Eğitim & Sınav
                </p>
                <ul className="space-y-0.5 text-sm">
                  <li>
                    <button
                      onClick={() => navigateHomeSection('dersler')}
                      className={`w-full text-left px-3 py-2 rounded-r-lg border-l-2 transition-colors ${
                        activeSectionId === 'dersler'
                          ? 'border-[var(--kl-primary)] bg-[var(--kl-primary-container)]/45 font-semibold text-[var(--kl-primary)]'
                          : 'border-transparent text-[var(--kl-text-muted)] hover:text-[var(--kl-text)] hover:bg-[var(--kl-frost)]'
                      }`}
                    >
                      14 Sesli Ders
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={() => navigateHomeSection('soru-bankasi')}
                      className={`w-full text-left px-3 py-2 rounded-r-lg border-l-2 transition-colors ${
                        activeSectionId === 'soru-bankasi'
                          ? 'border-[var(--kl-primary)] bg-[var(--kl-primary-container)]/45 font-semibold text-[var(--kl-primary)]'
                          : 'border-transparent text-[var(--kl-text-muted)] hover:text-[var(--kl-text)] hover:bg-[var(--kl-frost)]'
                      }`}
                    >
                      Sınav Hazırlayıcı
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={() => navigateHomeSection('zayif-noktalar')}
                      className={`w-full text-left px-3 py-2 rounded-r-lg border-l-2 transition-colors ${
                        activeSectionId === 'zayif-noktalar'
                          ? 'border-[var(--kl-primary)] bg-[var(--kl-primary-container)]/45 font-semibold text-[var(--kl-primary)]'
                          : 'border-transparent text-[var(--kl-text-muted)] hover:text-[var(--kl-text)] hover:bg-[var(--kl-frost)]'
                      }`}
                    >
                      Zayıf Noktalarım
                    </button>
                  </li>
                </ul>
              </div>
            </aside>
              )}

            {/* Center Editorial Article Column */}
            <article className={isAcademic ? 'w-full space-y-12' : 'min-w-0 flex-1 max-w-4xl space-y-12'}>
              {/* Hero / Article Header */}
              <section
                id="genel-bakis"
                className={
                  isAcademic
                    ? 'space-y-6 pb-8 border-b-2 border-[var(--kl-primary)]/40 rounded-2xl border border-[var(--kl-border)] bg-[var(--kl-card)] p-6 sm:p-8'
                    : 'space-y-6 pb-8 border-b border-[var(--kl-border)]'
                }
              >
                {isAcademic ? (
                  <div className="space-y-2 pb-4 border-b-2 border-[var(--kl-primary)]">
                    <p className="text-xs font-bold uppercase tracking-widest text-[var(--kl-primary)]">
                      Bölüm 1 • Klonlama Teknolojisi Eğitim Rehberi
                    </p>
                    <p className="text-sm text-[var(--kl-text-muted)]">
                      TÜBİTAK BİLGEM rehber düzeni · Etkileşimli laboratuvar modülü
                    </p>
                  </div>
                ) : (
                  /* MDN Breadcrumb */
                  <nav aria-label="Sayfa konumu" className="flex items-center gap-1.5 text-sm text-[var(--kl-text-muted)]">
                    <span>Klonlama Laboratuvarı</span>
                    <ChevronRight className="w-4 h-4" />
                    <span className="font-medium text-[var(--kl-text)]">SCNT Eğitim Rehberi</span>
                  </nav>
                )}

                <div className="space-y-4">
                  <h1 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-bold tracking-tight text-[var(--kl-text)] leading-tight">
                    Klonlama bilimini laboratuvarda deneyerek öğrenin
                  </h1>
                  <p className="text-base sm:text-lg text-[var(--kl-text-muted)] leading-relaxed">
                    Dolly’nin hikâyesinden 4 aşamalı çekirdek transferine, 12 farklı türü kapsayan Klon
                    Atölyesi’nden kişisel sınav hazırlayıcıya kadar erişilebilir, Türkçe ve sesli
                    etkileşimli biyoloji rehberi.
                  </p>
                </div>

                {/* Primary Actions */}
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    onClick={() => setView('simulation')}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold bg-[var(--kl-primary)] text-[var(--kl-on-primary)] hover:opacity-90 transition-opacity whitespace-nowrap"
                  >
                    <FlaskConical className="w-4 h-4" />
                    <span>Simülasyonu Başlat</span>
                  </button>
                  <button
                    onClick={() => setIsIntroOpen(true)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold border border-[var(--kl-border)] bg-[var(--kl-card)] text-[var(--kl-text)] hover:bg-[var(--kl-frost)] whitespace-nowrap"
                  >
                    <Play className="w-4 h-4 text-[var(--kl-primary)]" />
                    <span>Sesli Tanıtım (45 sn)</span>
                  </button>
                  <button
                    onClick={() => setView('reels')}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold border border-[var(--kl-border)] bg-[var(--kl-card)] text-[var(--kl-text)] hover:bg-[var(--kl-frost)] whitespace-nowrap"
                  >
                    <Sparkles className="w-4 h-4 text-[var(--kl-secondary)]" />
                    <span>Cep Bilgi Reels</span>
                  </button>
                </div>

                {/* MDN-style Note Callout */}
                <div className="border-l-4 border-[var(--kl-primary)] bg-[var(--kl-frost)] rounded-r-lg p-4 sm:px-5 flex items-start gap-3">
                  <Info className="w-5 h-5 text-[var(--kl-primary)] shrink-0 mt-0.5" />
                  <div className="text-sm leading-relaxed text-[var(--kl-text)]">
                    <strong>Biyolojik Gerçeklik Kuralı:</strong> Gerçek hayatta hiçbir klonlama işlemi
                    %100 kesinlik vermez; simülasyonda ulaşılabilecek en yüksek skor ve hayatta kalma
                    olasılığı <strong>%99</strong> ile sınırlıdır.
                  </div>
                </div>

                {/* Editorial Hero Image */}
                <div className="rounded-xl overflow-hidden border border-[var(--kl-border)] bg-slate-950 h-56 sm:h-72 relative">
                  <img
                    src="/images/img_lab_hero_1797085290481.jpg"
                    alt="Klonlama laboratuvarı çalışma ortamı"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
              </section>

              {/* Compact Researcher Summary (clean, uncluttered) */}
              <section id="ozet" className="space-y-5 pb-8 border-b border-[var(--kl-border)]">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="space-y-0.5">
                    <p className="text-sm text-[var(--kl-text-muted)]">
                      Araştırmacı Özeti · Seviye {rank.level}/5
                    </p>
                    <h2 className="text-2xl font-bold text-[var(--kl-text)]">
                      {isAcademic ? `2. ${rank.title}` : rank.title}
                    </h2>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      onClick={() => setPanelModal('badges')}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-semibold border border-[var(--kl-border)] bg-[var(--kl-frost)] text-[var(--kl-text)] hover:opacity-90 whitespace-nowrap"
                    >
                      <Award className="w-4 h-4 text-[var(--kl-secondary)]" />
                      <span>Rozetlerim</span>
                    </button>
                    <PWAInstallButton />
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div className="rounded-xl border border-[var(--kl-border)] bg-[var(--kl-card)] p-4">
                    <p className="text-sm text-[var(--kl-text-muted)]">Toplam Deneyim</p>
                    <p className="text-2xl font-bold font-mono-num text-[var(--kl-primary)] mt-1">
                      {profile.totalXp} Puan
                    </p>
                    <div className="w-full h-2 rounded-full bg-[var(--kl-chamber)] overflow-hidden mt-2.5">
                      <div className="h-full bg-[var(--kl-primary)]" style={{ width: `${rankPct}%` }} />
                    </div>
                  </div>
                  <div className="rounded-xl border border-[var(--kl-border)] bg-[var(--kl-card)] p-4">
                    <p className="text-sm text-[var(--kl-text-muted)]">Günlük Seri</p>
                    <p className="text-2xl font-bold font-mono-num text-[var(--kl-text)] mt-1 inline-flex items-center gap-1.5">
                      <Flame className="w-5 h-5 text-[var(--kl-secondary)]" />
                      {profile.currentDailyStreak} gün
                    </p>
                    <p className="text-xs text-[var(--kl-text-muted)] mt-1.5">
                      En iyi: {profile.bestDailyStreak} gün
                    </p>
                  </div>
                  <div className="rounded-xl border border-[var(--kl-border)] bg-[var(--kl-card)] p-4">
                    <p className="text-sm text-[var(--kl-text-muted)]">Rozetler</p>
                    <p className="text-2xl font-bold font-mono-num text-[var(--kl-text)] mt-1">
                      {profile.unlockedBadgeIds.length} / {GAMIFICATION_BADGES.length}
                    </p>
                    <p className="text-xs text-[var(--kl-text-muted)] mt-1.5">
                      Sağlıklı klon: {profile.healthyBirthCount}
                    </p>
                  </div>
                  <div className="rounded-xl border border-[var(--kl-border)] bg-[var(--kl-card)] p-4">
                    <p className="text-sm text-[var(--kl-text-muted)]">Sesli Dersler</p>
                    <p className="text-2xl font-bold font-mono-num text-[var(--kl-text)] mt-1">
                      {profile.watchedVideoIds.length} / {VIDEO_LESSONS.length}
                    </p>
                    <p className="text-xs text-[var(--kl-text-muted)] mt-1.5">
                      Eksik: {profile.weakQuestionIds.length} soru
                    </p>
                  </div>
                </div>
              </section>

              {/* Interactive Lab Modules Grid */}
              <section id="moduller" className="space-y-5 pb-8 border-b border-[var(--kl-border)]">
                <div className="space-y-1">
                  <h2 className="text-2xl font-bold text-[var(--kl-text)]">
                  {isAcademic ? '3. Uygulamalı Laboratuvar Modülleri' : 'Uygulamalı Laboratuvar Modülleri'}
                </h2>
                  <p className="text-base text-[var(--kl-text-muted)]">
                    Tüm simülasyon motorları ve etkileşimli alıştırmalar tarayıcınızda çalışır.
                  </p>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <ModuleCard
                    icon={<FlaskConical className="w-5 h-5" />}
                    kicker="4 Aşama · 9 Karar"
                    title="Klonlama Simülasyonu"
                    description="5 soruluk Bilgi Kapısı’ndan geç, A/B/C koyun kararlarını yönet ve maksimum %99 doğrulukla klon kuzu üret."
                    actionLabel="Tam Tur Başlat"
                    secondaryLabel="Hızlı Lab"
                    onAction={() => setView('simulation')}
                    onSecondary={() => setView('simulation_lab')}
                  />
                  <ModuleCard
                    icon={<Layers className="w-5 h-5" />}
                    kicker="12 Tür · 48 Sitoplazma · 48 Hücre"
                    title="Klon Atölyesi"
                    description="Fare veya dokunmatik sürükle-bırak ile sitoplazma ve verici hücreyi birleştirip sonuçları test et."
                    actionLabel="Atölyeyi Aç"
                    onAction={() => setView('workshop')}
                  />
                  <ModuleCard
                    icon={<Shuffle className="w-5 h-5" />}
                    kicker="12 Kavram · Tur Başına 8"
                    title="A / B / C Koyun Eşleştirme"
                    description="Yumurta vericisi (A), DNA vericisi (B) ve taşıyıcı anne (C) rollerini hızlı turlarda eşleştir."
                    actionLabel="Oyunu Başlat"
                    onAction={() => setView('matching')}
                  />
                  <ModuleCard
                    icon={<Clock className="w-5 h-5" />}
                    kicker="10 Soru · 3 Dakika"
                    title="Süreli Deneme Sınavı"
                    description="Gerçek sınav temposunda 10 soruyu çöz; konu bazlı karne ve önerilen dersleri anında gör."
                    actionLabel="Sınava Gir"
                    onAction={() => {
                      setCustomExamConfig(null);
                      setView('mock_exam');
                    }}
                  />
                  <ModuleCard
                    icon={<Target className="w-5 h-5" />}
                    kicker={`${profile.weakQuestionIds.length} Kayıtlı Soru`}
                    title="Zayıf Noktalarım"
                    description="Yanlış yaptığın sorular burada toplanır; her doğru tekrar +15 Puan kazandırır."
                    actionLabel="Tekrara Başla"
                    onAction={() => {
                      setWeakSpotTopicFilter(null);
                      setView('weak_spots');
                    }}
                  />
                  <ModuleCard
                    icon={<Sparkles className="w-5 h-5" />}
                    kicker="50 Kısa Sesli Kart"
                    title="Cep Bilgi Reels"
                    description="Sesli stüdyo anlatımına bağlı 50 kısa bilgi kartını otomatik dinleyerek gez, beğen ve kaydet."
                    actionLabel="Kartları Aç"
                    onAction={() => setView('reels')}
                  />
                </div>
              </section>

              {/* 14 Audio Video Lessons */}
              <section id="dersler" className="space-y-5 pb-8 border-b border-[var(--kl-border)]">
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div className="space-y-1">
                    <h2 className="text-2xl font-bold text-[var(--kl-text)]">
                    {isAcademic ? '4. 14 Türkçe Sesli Ders' : '14 Türkçe Sesli Ders'}
                  </h2>
                    <p className="text-base text-[var(--kl-text-muted)]">
                      50 senkronize sahne · 1x / 1.25x / 1.5x hız ayarı ve otomatik izlenme takibi
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-[var(--kl-frost)] border border-[var(--kl-border)]">
                    {(
                      [
                        ['ALL', 'Tümü (14)'],
                        ['FEATURE_DOLLY', 'Dolly'],
                        ['STAGE_ROLE', 'Aşamalar'],
                        ['TERM_CONCEPT', 'Terimler'],
                      ] as const
                    ).map(([key, label]) => (
                      <button
                        key={key}
                        onClick={() => setVideoFilter(key)}
                        className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                          videoFilter === key
                            ? 'bg-[var(--kl-card)] text-[var(--kl-primary)] shadow-sm'
                            : 'text-[var(--kl-text-muted)] hover:text-[var(--kl-text)]'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  {filteredLessons.map(lesson => {
                    const watched = profile.watchedVideoIds.includes(lesson.id);
                    return (
                      <button
                        key={lesson.id}
                        onClick={() => setActiveLesson({ lesson, sceneIndex: 0 })}
                        className="text-left rounded-xl border border-[var(--kl-border)] bg-[var(--kl-card)] overflow-hidden hover:border-[var(--kl-primary)]/60 transition-colors flex flex-col"
                      >
                        <LessonThumbnail lesson={lesson} className="h-40 w-full" />
                        <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                          <div className="space-y-1.5">
                            <div className="flex items-center justify-between gap-2 text-xs text-[var(--kl-text-muted)]">
                              <span>{VIDEO_CATEGORY_LABELS[lesson.category]} · {lesson.durationLabel}</span>
                              {watched && (
                                <CheckCircle2 className="w-4 h-4 text-[var(--kl-success)] shrink-0" />
                              )}
                            </div>
                            <h3 className="text-base font-bold text-[var(--kl-text)] leading-snug">
                              {lesson.title}
                            </h3>
                            <p className="text-sm text-[var(--kl-text-muted)] line-clamp-2">
                              {lesson.summary}
                            </p>
                          </div>
                          <div className="flex items-center justify-between text-sm font-semibold text-[var(--kl-primary)] pt-1">
                            <span>{lesson.scenes.length} sahne</span>
                            <span className="inline-flex items-center gap-1">
                              <Play className="w-4 h-4" />
                              Dinle
                            </span>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </section>

              {/* Interactive Custom Exam Builder (60 Questions) */}
              <div className="pb-8 border-b border-[var(--kl-border)] space-y-3">
                {isAcademic && (
                  <p className="text-xs font-bold uppercase tracking-widest text-[var(--kl-primary)]">
                    Bölüm 5 • Değerlendirme ve Sınav Hazırlayıcı
                  </p>
                )}
                <CustomExamBuilder
                  onStartExam={cfg => {
                    setCustomExamConfig(cfg);
                    setView('mock_exam');
                  }}
                />
              </div>

              {/* Topic-based Weak Spots Overview */}
              <div className="pb-6 space-y-3">
                {isAcademic && (
                  <p className="text-xs font-bold uppercase tracking-widest text-[var(--kl-primary)]">
                    Bölüm 6 • Konu Bazlı Eksik Analizi
                  </p>
                )}
                <WeakSpotsOverviewSection
                  weakQuestionIds={profile.weakQuestionIds}
                  onPracticeAll={() => {
                    setWeakSpotTopicFilter(null);
                    setView('weak_spots');
                  }}
                  onPracticeTopic={topicName => {
                    setWeakSpotTopicFilter(topicName);
                    setView('weak_spots');
                  }}
                  onOpenLesson={lessonId => handleOpenLesson(lessonId, 0)}
                  onStartCustomExam={() => navigateHomeSection('soru-bankasi')}
                />
              </div>
            </article>

            {/* Right Sticky "Bu Sayfada" TOC (MDN pattern) */}
            {!isAcademic && (
              <aside
                aria-label="Bu sayfada"
                className="hidden xl:block w-52 shrink-0 sticky top-32 self-start max-h-[calc(100vh-8.5rem)] overflow-y-auto space-y-3"
              >
                <p className="text-xs font-bold uppercase tracking-wider text-[var(--kl-text-muted)]">
                  Bu Sayfada
                </p>
                <ul className="border-l border-[var(--kl-border)] space-y-1 text-sm">
                  {tocItems.map(item => {
                    const active = activeSectionId === item.id;
                    return (
                      <li key={item.id}>
                        <button
                          onClick={() => navigateHomeSection(item.id)}
                          className={`w-full text-left pl-3 py-1.5 -ml-px border-l-2 transition-colors ${
                            active
                              ? 'border-[var(--kl-primary)] text-[var(--kl-primary)] font-semibold'
                              : 'border-transparent text-[var(--kl-text-muted)] hover:text-[var(--kl-text)]'
                          }`}
                        >
                          {item.label}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </aside>
            )}
            </div>
          </>
        )}
      </main>

      {/* Back to top quick helper button */}
      {showBackToTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Yukarı çık"
          className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-full border border-[var(--kl-border)] bg-[var(--kl-card)] text-sm font-semibold text-[var(--kl-text)] shadow-lg hover:bg-[var(--kl-frost)] transition-colors"
        >
          <ArrowUp className="w-4 h-4 text-[var(--kl-primary)]" />
          <span className="hidden sm:inline">Başa Dön</span>
        </button>
      )}

      {/* Accessible, High-Readability Footer */}
      <footer className="border-t border-[var(--kl-border)] bg-[var(--kl-card)] py-8">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 flex flex-wrap items-center justify-between gap-4 text-sm text-[var(--kl-text-muted)]">
          <div className="flex items-center gap-2 font-semibold text-[var(--kl-text)]">
            <Dna className="w-5 h-5 text-[var(--kl-primary)]" />
            <span>Klonlama Laboratuvarı</span>
          </div>
          <p className="leading-relaxed">
            60 Soru · 14 Sesli Ders · 50 Cep Bilgi Reels · 8 Türlü Atölye · 5 Tema
          </p>
        </div>
      </footer>

      {/* Modals */}
      {isIntroOpen && (
        <IntroWalkthroughModal
          onClose={() => {
            setIsIntroOpen(false);
            updateProfile(p => ({ ...p, hasSeenIntroVideo: true }));
          }}
          onOpenReels={() => setView('reels')}
        />
      )}

      {panelModal && (
        <ThemeAndBadgesModal
          initialTab={panelModal}
          profile={profile}
          onSelectTheme={handleSelectTheme}
          onResetProgress={handleResetProgress}
          onClose={() => setPanelModal(null)}
        />
      )}

      {activeLesson && (
        <VideoPlayerModal
          lesson={activeLesson.lesson}
          initialSceneIndex={activeLesson.sceneIndex}
          isWatched={profile.watchedVideoIds.includes(activeLesson.lesson.id)}
          onMarkWatched={handleMarkVideoWatched}
          onClose={() => setActiveLesson(null)}
        />
      )}
    </div>
  );
}

interface ModuleCardProps {
  icon: React.ReactNode;
  kicker: string;
  title: string;
  description: string;
  actionLabel: string;
  secondaryLabel?: string;
  onAction: () => void;
  onSecondary?: () => void;
}

function ModuleCard({
  icon,
  kicker,
  title,
  description,
  actionLabel,
  secondaryLabel,
  onAction,
  onSecondary,
}: ModuleCardProps) {
  return (
    <div className="rounded-xl border border-[var(--kl-border)] bg-[var(--kl-card)] p-5 flex flex-col justify-between gap-4">
      <div className="space-y-2.5">
        <div className="flex items-center justify-between gap-2 text-[var(--kl-primary)]">
          <div className="w-10 h-10 rounded-lg bg-[var(--kl-primary-container)] flex items-center justify-center shrink-0">
            {icon}
          </div>
          <span className="text-xs font-medium text-[var(--kl-text-muted)]">{kicker}</span>
        </div>
        <h3 className="text-lg font-bold text-[var(--kl-text)]">{title}</h3>
        <p className="text-sm text-[var(--kl-text-muted)] leading-relaxed">{description}</p>
      </div>
      <div className="flex flex-wrap items-center gap-2 pt-2">
        <button
          onClick={onAction}
          className="px-4 py-2 rounded-lg text-sm font-semibold bg-[var(--kl-primary)] text-[var(--kl-on-primary)] hover:opacity-90 transition-opacity whitespace-nowrap"
        >
          {actionLabel}
        </button>
        {secondaryLabel && onSecondary && (
          <button
            onClick={onSecondary}
            className="px-3.5 py-2 rounded-lg text-sm font-semibold border border-[var(--kl-border)] text-[var(--kl-text)] hover:bg-[var(--kl-frost)] whitespace-nowrap"
          >
            {secondaryLabel}
          </button>
        )}
      </div>
    </div>
  );
}

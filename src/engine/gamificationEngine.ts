import type {
  GamificationBadge,
  GamificationProfile,
  ResearcherRank,
  RunGamificationReward,
  SimulationResult,
} from '../types';

export const RESEARCHER_RANKS: ResearcherRank[] = [
  { level: 1, title: 'Lab Stajyeri', minXp: 0, nextLevelXp: 200 },
  { level: 2, title: 'Hücre Teknisyeni', minXp: 200, nextLevelXp: 450 },
  { level: 3, title: 'SCNT Araştırmacısı', minXp: 450, nextLevelXp: 800 },
  { level: 4, title: 'Kıdemli Embriyolog', minXp: 800, nextLevelXp: 1250 },
  { level: 5, title: 'Baş Genetik Mimarı', minXp: 1250, nextLevelXp: null },
];

export const GAMIFICATION_BADGES: GamificationBadge[] = [
  {
    id: 'badge_first_gate',
    title: 'İlk Denemede Bilgi Şampiyonu',
    description: '1. aşamadaki 5 bilgi sorusunu tek seferde hatasız tamamla.',
    xpReward: 60,
    dimension: 'MECHANICS',
    targetCount: 1,
  },
  {
    id: 'badge_micro_learner',
    title: 'Öğrenerek Pekiştiren Araştırmacı',
    description: 'Yanlış cevaptan sonra öğrenme kartıyla kavramı pekiştir.',
    xpReward: 40,
    dimension: 'DYNAMICS',
    targetCount: 1,
  },
  {
    id: 'badge_zero_bottleneck',
    title: 'Hatasız Laboratuvar Lideri',
    description: 'Kritik adımlara takılmadan 4 laboratuvar aşamasını tamamla.',
    xpReward: 80,
    dimension: 'MECHANICS',
    targetCount: 1,
  },
  {
    id: 'badge_first_lamb',
    title: 'İlk Sağlıklı Klon Üreticisi',
    description: 'İlk sağlıklı klon kuzu doğumunu başarıyla gerçekleştir.',
    xpReward: 100,
    dimension: 'COMPONENTS',
    targetCount: 1,
  },
  {
    id: 'badge_streak_two',
    title: 'Üst Üste Çifte Klon Başarısı',
    description: 'Üst üste 2 turda sağlıklı klon kuzu başarısı elde et.',
    xpReward: 120,
    dimension: 'MECHANICS',
    targetCount: 2,
  },
  {
    id: 'badge_triple_lamb',
    title: 'Üç Sağlıklı Klon Mimarı',
    description: 'Toplam 3 sağlıklı klon kuzu dünyaya getir.',
    xpReward: 160,
    dimension: 'DYNAMICS',
    targetCount: 3,
  },
  {
    id: 'badge_elite_score',
    title: 'Üstün Doğruluk Ustası (88+)',
    description: 'Tek bir simülasyon turunda 88+ bileşik puan yakala.',
    xpReward: 140,
    dimension: 'COMPONENTS',
    targetCount: 88,
  },
  {
    id: 'badge_daily_streak_3',
    title: '3 Günlük Kesintisiz Seri Sahibi',
    description: 'Üst üste 3 gün klonlama çalışması yaparak serini koru.',
    xpReward: 130,
    dimension: 'DYNAMICS',
    targetCount: 3,
  },
  {
    id: 'badge_veteran_5',
    title: '5 Turluk Kıdemli Bilim İnsanı',
    description: 'Toplam 5 klonlama simülasyonu tamamla.',
    xpReward: 150,
    dimension: 'DYNAMICS',
    targetCount: 5,
  },
  {
    id: 'badge_matching_master',
    title: 'A/B/C Koyun Eşleştirme Ustası',
    description: 'Eşleştirme mini oyununda 8 kavramın tamamını doğru eşleştir.',
    xpReward: 70,
    dimension: 'MECHANICS',
    targetCount: 8,
  },
  {
    id: 'badge_video_scholar',
    title: '14 Video İzleme Şampiyonu',
    description: 'KlonLab’daki 14 Türkçe sesli anlatım videosunun tamamını bitir.',
    xpReward: 140,
    dimension: 'DYNAMICS',
    targetCount: 14,
  },
  {
    id: 'badge_exam_star',
    title: 'Süreli Deneme Yıldızı (8+)',
    description: '10 soruluk süreli deneme sınavında en az 8 doğru yap.',
    xpReward: 120,
    dimension: 'COMPONENTS',
    targetCount: 8,
  },
];

export function dateKeysFor(timeMillis: number = Date.now()): { todayKey: string; yesterdayKey: string } {
  const fmt = (d: Date) => {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  };
  const today = new Date(timeMillis);
  const yesterday = new Date(timeMillis - 24 * 60 * 60 * 1000);
  return { todayKey: fmt(today), yesterdayKey: fmt(yesterday) };
}

export function applyDailyStreak(
  profile: GamificationProfile,
  todayKey: string,
  yesterdayKey: string,
): GamificationProfile {
  if (!todayKey) return profile;
  if (profile.lastActiveDate === todayKey) {
    const safeCurrent = Math.max(1, profile.currentDailyStreak);
    return {
      ...profile,
      currentDailyStreak: safeCurrent,
      bestDailyStreak: Math.max(profile.bestDailyStreak, safeCurrent),
    };
  }
  if (profile.lastActiveDate === yesterdayKey) {
    const nextStreak = Math.max(1, profile.currentDailyStreak) + 1;
    return {
      ...profile,
      currentDailyStreak: nextStreak,
      bestDailyStreak: Math.max(profile.bestDailyStreak, nextStreak),
      lastActiveDate: todayKey,
    };
  }
  return {
    ...profile,
    currentDailyStreak: 1,
    bestDailyStreak: Math.max(profile.bestDailyStreak, 1),
    lastActiveDate: todayKey,
  };
}

export function rankForXp(xp: number): ResearcherRank {
  let matched = RESEARCHER_RANKS[0];
  for (const r of RESEARCHER_RANKS) {
    if (xp >= r.minXp) matched = r;
  }
  return matched;
}

export function rankProgressFraction(xp: number): number {
  const rank = rankForXp(xp);
  if (rank.nextLevelXp === null) return 1;
  const span = Math.max(1, rank.nextLevelXp - rank.minXp);
  return Math.max(0, Math.min(1, (xp - rank.minXp) / span));
}

export function badgeProgress(
  badge: GamificationBadge,
  profile: GamificationProfile,
): [number, number] {
  let current = 0;
  switch (badge.id) {
    case 'badge_first_gate':
      current = Math.min(1, profile.perfectGateRuns);
      break;
    case 'badge_micro_learner':
      current = Math.min(1, profile.remediatedMasteryCount);
      break;
    case 'badge_zero_bottleneck':
      current = Math.min(1, profile.bottleneckFreeRuns);
      break;
    case 'badge_first_lamb':
      current = Math.min(1, profile.healthyBirthCount);
      break;
    case 'badge_streak_two':
      current = Math.min(2, profile.bestBirthStreak);
      break;
    case 'badge_triple_lamb':
      current = Math.min(3, profile.healthyBirthCount);
      break;
    case 'badge_elite_score':
      current = Math.min(88, profile.bestCompositeScore);
      break;
    case 'badge_daily_streak_3':
      current = Math.min(3, profile.bestDailyStreak);
      break;
    case 'badge_veteran_5':
      current = Math.min(5, profile.totalRuns);
      break;
    case 'badge_matching_master':
      current = Math.min(8, profile.bestMatchingScore);
      break;
    case 'badge_video_scholar':
      current = Math.min(14, profile.watchedVideoIds.length);
      break;
    case 'badge_exam_star':
      current = Math.min(8, profile.bestMockExamScore);
      break;
  }
  return [current, badge.targetCount];
}

export function unlockEligibleExtraBadges(profile: GamificationProfile): GamificationProfile {
  const unlockedSet = new Set(profile.unlockedBadgeIds);
  let bonusXp = 0;
  for (const badge of GAMIFICATION_BADGES) {
    if (!unlockedSet.has(badge.id)) {
      const [cur, target] = badgeProgress(badge, profile);
      if (cur >= target) {
        unlockedSet.add(badge.id);
        bonusXp += badge.xpReward;
      }
    }
  }
  if (bonusXp === 0 && unlockedSet.size === profile.unlockedBadgeIds.length) return profile;
  return {
    ...profile,
    totalXp: profile.totalXp + bonusXp,
    unlockedBadgeIds: Array.from(unlockedSet),
  };
}

export function evaluateRunAndApply(
  currentProfile: GamificationProfile,
  result: SimulationResult,
  firstTryCorrectCount: number,
  remediatedCount: number,
  todayKey = '',
  yesterdayKey = '',
): { profile: GamificationProfile; reward: RunGamificationReward } {
  const prevRank = rankForXp(currentProfile.totalXp);
  const isHealthy = result.outcomeTier === 'HEALTHY_CLONED_LAMB';

  // Strict fairness rule: developmental arrest, implantation failure, or complication
  // earns 0 Puan and unlocks 0 badges.
  if (!isHealthy) {
    const failureMessage =
      result.outcomeTier === 'EARLY_EMBRYONIC_ARREST'
        ? 'Erken embriyo gelişimi durduğu için bu turda puan ve rozet kazanılmadı. Doğru adımlarla tekrar dene!'
        : result.outcomeTier === 'IMPLANTATION_FAILURE'
          ? 'Rahme tutunma sağlanamadığı için bu turda puan ve rozet kazanılmadı. Doğru adımlarla tekrar dene!'
          : 'Sağlıklı klon doğumu gerçekleşmediği için bu turda puan ve rozet kazanılmadı.';

    const updatedOnFail: GamificationProfile = {
      ...currentProfile,
      currentBirthStreak: 0,
    };

    return {
      profile: updatedOnFail,
      reward: {
        baseXpEarned: 0,
        badgeBonusXpEarned: 0,
        totalXpEarned: 0,
        newlyUnlockedBadges: [],
        previousRank: prevRank,
        currentRank: prevRank,
        leveledUp: false,
        nextGoalHint: failureMessage,
      },
    };
  }

  // Points strictly reflect earned knowledge score (no free minimums) and healthy completion
  const gateXp = Math.max(0, Math.floor(result.breakdown.knowledgeScoreRaw / 8));
  const labXp = Math.max(0, Math.floor(result.breakdown.compositeScore * 1.1));
  const birthBonusXp = 75;
  const baseXpEarned = gateXp + labXp + birthBonusXp;

  const streakAware = todayKey
    ? applyDailyStreak(currentProfile, todayKey, yesterdayKey)
    : currentProfile;
  const newStreak = streakAware.currentBirthStreak + 1;

  const updatedStats: GamificationProfile = {
    ...streakAware,
    totalRuns: streakAware.totalRuns + 1,
    healthyBirthCount: streakAware.healthyBirthCount + 1,
    currentBirthStreak: newStreak,
    bestBirthStreak: Math.max(streakAware.bestBirthStreak, newStreak),
    perfectGateRuns: streakAware.perfectGateRuns + (firstTryCorrectCount >= 5 ? 1 : 0),
    bottleneckFreeRuns: streakAware.bottleneckFreeRuns + (result.breakdown.bottleneckCount === 0 ? 1 : 0),
    remediatedMasteryCount: streakAware.remediatedMasteryCount + Math.max(0, remediatedCount),
    bestCompositeScore: Math.max(
      streakAware.bestCompositeScore,
      Math.floor(result.breakdown.compositeScore),
    ),
  };

  const prevSet = new Set(currentProfile.unlockedBadgeIds);
  const newlyUnlocked = GAMIFICATION_BADGES.filter(b => {
    if (prevSet.has(b.id)) return false;
    const [cur, target] = badgeProgress(b, updatedStats);
    return cur >= target;
  });

  const badgeBonusXpEarned = newlyUnlocked.reduce((acc, b) => acc + b.xpReward, 0);
  const totalXpEarned = baseXpEarned + badgeBonusXpEarned;

  const finalProfile: GamificationProfile = {
    ...updatedStats,
    totalXp: streakAware.totalXp + totalXpEarned,
    unlockedBadgeIds: Array.from(new Set([...currentProfile.unlockedBadgeIds, ...newlyUnlocked.map(b => b.id)])),
  };

  const newRank = rankForXp(finalProfile.totalXp);
  const nextGoalHint = computeNextGoalHint(finalProfile, newRank);

  return {
    profile: finalProfile,
    reward: {
      baseXpEarned,
      badgeBonusXpEarned,
      totalXpEarned,
      newlyUnlockedBadges: newlyUnlocked,
      previousRank: prevRank,
      currentRank: newRank,
      leveledUp: newRank.level > prevRank.level,
      nextGoalHint,
    },
  };
}

export function computeNextGoalHint(profile: GamificationProfile, rank: ResearcherRank): string {
  const unlocked = new Set(profile.unlockedBadgeIds);
  const nextBadge = GAMIFICATION_BADGES.find(b => !unlocked.has(b.id));
  if (nextBadge) {
    const [cur, target] = badgeProgress(nextBadge, profile);
    return `Sıradaki Rozet: ${nextBadge.title} (${cur}/${target})`;
  }
  if (rank.nextLevelXp !== null) {
    const remaining = Math.max(1, rank.nextLevelXp - profile.totalXp);
    return `Sonraki Seviye için ${remaining} Puan kaldı`;
  }
  return 'Tüm rozetler ve en yüksek unvan kazanıldı!';
}

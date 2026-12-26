import { defaultGamificationProfile, type GamificationProfile } from '../types';

export const STORAGE_KEY = 'klonlab_gamification_v1';

export function loadGamificationProfile(): GamificationProfile {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultGamificationProfile();
    const parsed = JSON.parse(raw) as Partial<GamificationProfile>;
    return {
      ...defaultGamificationProfile(),
      ...parsed,
      unlockedBadgeIds: Array.isArray(parsed.unlockedBadgeIds) ? parsed.unlockedBadgeIds : [],
      seenQuestionIdsToday: Array.isArray(parsed.seenQuestionIdsToday) ? parsed.seenQuestionIdsToday : [],
      lastRunQuestionIds: Array.isArray(parsed.lastRunQuestionIds) ? parsed.lastRunQuestionIds : [],
      watchedVideoIds: Array.isArray(parsed.watchedVideoIds) ? parsed.watchedVideoIds : [],
      weakQuestionIds: Array.isArray(parsed.weakQuestionIds) ? parsed.weakQuestionIds : [],
      likedReelIds: Array.isArray(parsed.likedReelIds) ? parsed.likedReelIds : [],
      savedReelIds: Array.isArray(parsed.savedReelIds) ? parsed.savedReelIds : [],
    };
  } catch {
    return defaultGamificationProfile();
  }
}

export function saveGamificationProfile(profile: GamificationProfile): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
  } catch {
    // ignore storage quota errors gracefully
  }
}

export function resetGamificationProfile(keepThemeId: GamificationProfile['selectedThemeId']): GamificationProfile {
  const fresh = defaultGamificationProfile(keepThemeId);
  saveGamificationProfile(fresh);
  return fresh;
}

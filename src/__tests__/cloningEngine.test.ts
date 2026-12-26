import { describe, expect, it } from 'vitest';
import {
  CLONE_FAILURE_REASONS,
  CLONED_SPECIES,
  CYTOPLASM_POOL,
  DONOR_CELL_POOL,
  evaluateClone,
} from '../data/cloneWorkshopData';
import { getAllResolvedReels } from '../data/pocketReels';
import {
  ALL_QUESTION_TERMS,
  EASY_QUESTIONS,
  HARD_QUESTIONS,
  MEDIUM_QUESTIONS,
  TRUE_FALSE_QUESTIONS,
} from '../data/questionBank';
import { ALL_SHEEP_MATCH_ITEMS, buildShuffledRound } from '../data/sheepMatching';
import { CLONING_STAGES } from '../data/stages';
import { VIDEO_LESSONS } from '../data/videoLibrary';
import {
  buildRandomizedGateTerms,
  buildRandomizedStages,
  computeFinalResult,
  evaluateStage,
} from '../engine/cloningEngine';
import {
  applyDailyStreak,
  evaluateRunAndApply,
  GAMIFICATION_BADGES,
  rankForXp,
  unlockEligibleExtraBadges,
} from '../engine/gamificationEngine';
import { THEME_LIST } from '../theme/themes';
import { defaultGamificationProfile } from '../types';

describe('KlonLab Parity Tests (CloningEngineTest.kt)', () => {
  it('question bank holds all 60 questions across four difficulty pools with valid options', () => {
    expect(ALL_QUESTION_TERMS).toHaveLength(60);
    expect(EASY_QUESTIONS).toHaveLength(20);
    expect(MEDIUM_QUESTIONS).toHaveLength(20);
    expect(HARD_QUESTIONS).toHaveLength(10);
    expect(TRUE_FALSE_QUESTIONS).toHaveLength(10);
    for (const term of ALL_QUESTION_TERMS) {
      expect(term.options.length).toBeGreaterThanOrEqual(2);
      expect(term.options.filter(o => o.isCorrect)).toHaveLength(1);
      for (const opt of term.options) {
        expect(opt).toBeDefined();
        expect(opt.id.length).toBeGreaterThan(2);
        expect(opt.label.length).toBeGreaterThan(1);
      }
    }
    for (let i = 0; i < 50; i++) {
      const gate = buildRandomizedGateTerms();
      expect(gate).toHaveLength(5);
      for (const term of gate) {
        for (const opt of term.options) {
          expect(opt).toBeDefined();
          expect(opt.id.length).toBeGreaterThan(2);
        }
      }
    }
  });

  it('has 5 themes (3 light, 2 dark)', () => {
    expect(THEME_LIST).toHaveLength(5);
    expect(THEME_LIST.filter(t => !t.isDark)).toHaveLength(3);
    expect(THEME_LIST.filter(t => t.isDark)).toHaveLength(2);
  });

  it('optimal choices and high knowledge yield healthy cloned lamb capped at 99 percent', () => {
    const outcomes = CLONING_STAGES.map((stage, idx) => {
      const decisions = stage.steps.map(step => {
        const best = [...step.options].sort((a, b) => b.choicePoints - a.choicePoints)[0];
        return {
          stageId: stage.id,
          stepId: step.id,
          stepTitle: step.title,
          selectedOption: best,
          wasCriticalBottleneck: step.isCriticalBottleneck,
        };
      });
      return evaluateStage(stage, idx, decisions, 500, () => 0.99);
    });

    outcomes.forEach(o => {
      expect(o.survivalProbability).toBeLessThanOrEqual(0.99);
      expect(o.bottleneckTriggered).toBe(false);
    });

    const result = computeFinalResult(500, outcomes);
    expect(result.outcomeTier).toBe('HEALTHY_CLONED_LAMB');
    expect(result.breakdown.compositeScore).toBeLessThanOrEqual(99);
    expect(result.breakdown.compositeScore).toBeGreaterThanOrEqual(72);
  });

  it('early bottleneck errors produce arrest or failure', () => {
    const outcomes = CLONING_STAGES.map((stage, idx) => {
      const decisions = stage.steps.map(step => {
        const worst = [...step.options].sort((a, b) => a.choicePoints - b.choicePoints)[0];
        return {
          stageId: stage.id,
          stepId: step.id,
          stepTitle: step.title,
          selectedOption: worst,
          wasCriticalBottleneck: step.isCriticalBottleneck,
        };
      });
      return evaluateStage(stage, idx, decisions, 100, () => 0.05);
    });

    const result = computeFinalResult(100, outcomes);
    expect(['EARLY_EMBRYONIC_ARREST', 'IMPLANTATION_FAILURE']).toContain(result.outcomeTier);
  });

  it('every simulation stage step provides between 3 and 5 options (4 stages, 9 steps total)', () => {
    expect(CLONING_STAGES).toHaveLength(4);
    const totalSteps = CLONING_STAGES.reduce((acc, s) => acc + s.steps.length, 0);
    expect(totalSteps).toBe(9);
    for (const stage of CLONING_STAGES) {
      for (const step of stage.steps) {
        expect(step.options.length).toBeGreaterThanOrEqual(3);
        expect(step.options.length).toBeLessThanOrEqual(5);
      }
    }
  });

  it('randomized gate terms provide 5 questions and avoid immediate repeats', () => {
    const r1 = buildRandomizedGateTerms();
    expect(r1).toHaveLength(5);
    const prevIds = new Set(r1.map(t => t.id));
    const r2 = buildRandomizedGateTerms(prevIds, prevIds);
    expect(r2).toHaveLength(5);
    for (const q of r2) {
      expect(prevIds.has(q.id)).toBe(false);
    }
  });

  it('randomized stages preserve all 4 stages and 9 steps', () => {
    const s = buildRandomizedStages();
    expect(s).toHaveLength(4);
    expect(s.reduce((a, b) => a + b.steps.length, 0)).toBe(9);
  });

  it('gamification engine advances ranks and manages daily streak', () => {
    let p = defaultGamificationProfile();
    p = applyDailyStreak(p, '2026-12-20', '2026-12-19');
    expect(p.currentDailyStreak).toBe(1);
    p = applyDailyStreak(p, '2026-12-20', '2026-12-19');
    expect(p.currentDailyStreak).toBe(1);
    p = applyDailyStreak(p, '2026-12-21', '2026-12-20');
    expect(p.currentDailyStreak).toBe(2);
    p = applyDailyStreak(p, '2026-12-22', '2026-12-21');
    expect(p.currentDailyStreak).toBe(3);
    p = unlockEligibleExtraBadges(p);
    expect(p.unlockedBadgeIds).toContain('badge_daily_streak_3');
    p = applyDailyStreak(p, '2026-12-26', '2026-12-25');
    expect(p.currentDailyStreak).toBe(1);
    expect(p.bestDailyStreak).toBe(3);

    expect(GAMIFICATION_BADGES).toHaveLength(12);
    expect(rankForXp(0).level).toBe(1);
    expect(rankForXp(1300).level).toBe(5);

    const optimalOutcomes = CLONING_STAGES.map((stage, idx) =>
      evaluateStage(
        stage,
        idx,
        stage.steps.map(step => ({
          stageId: stage.id,
          stepId: step.id,
          stepTitle: step.title,
          selectedOption: [...step.options].sort((a, b) => b.choicePoints - a.choicePoints)[0],
          wasCriticalBottleneck: step.isCriticalBottleneck,
        })),
        500,
        () => 0.8,
      ),
    );
    const res = computeFinalResult(500, optimalOutcomes);
    const applied = evaluateRunAndApply(p, res, 5, 0, '2026-12-26', '2026-12-25');
    expect(applied.reward.totalXpEarned).toBeGreaterThan(0);
    expect(applied.profile.unlockedBadgeIds).toContain('badge_first_lamb');
  });

  it('video library holds 14 lessons and 50 scenes; pocket reels holds 50 clips', () => {
    expect(VIDEO_LESSONS).toHaveLength(14);
    expect(VIDEO_LESSONS.reduce((a, l) => a + l.scenes.length, 0)).toBe(50);
    expect(getAllResolvedReels()).toHaveLength(50);
  });

  it('sheep matching holds 12 concepts and builds balanced 8-card rounds', () => {
    expect(ALL_SHEEP_MATCH_ITEMS).toHaveLength(12);
    const round = buildShuffledRound(8);
    expect(round).toHaveLength(8);
    expect(round.filter(i => i.target === 'SHEEP_A').length).toBeGreaterThanOrEqual(2);
    expect(round.filter(i => i.target === 'SHEEP_B').length).toBeGreaterThanOrEqual(2);
    expect(round.filter(i => i.target === 'SHEEP_C').length).toBeGreaterThanOrEqual(2);
  });

  it('clone workshop has 12 species, 48 cytoplasm, 48 donor cells, and 5 failure reasons', () => {
    expect(CLONED_SPECIES).toHaveLength(12);
    expect(CYTOPLASM_POOL).toHaveLength(48);
    expect(DONOR_CELL_POOL).toHaveLength(48);
    expect(CLONE_FAILURE_REASONS).toHaveLength(5);

    const sheep = CLONED_SPECIES.find(s => s.key === 'SHEEP')!;
    const frog = CLONED_SPECIES.find(s => s.key === 'FROG')!;
    expect(sheep.baseSuccessPercent).toBeGreaterThan(frog.baseSuccessPercent);

    const goodCyto = CYTOPLASM_POOL.find(c => c.speciesKey === 'SHEEP' && c.isEnucleated && !c.isTrap)!;
    const goodDonor = DONOR_CELL_POOL.find(d => d.speciesKey === 'SHEEP' && d.isDiploid && d.isG0Synced && !d.isTrap)!;
    const success = evaluateClone(sheep, goodCyto, goodDonor);
    expect(success.succeeded).toBe(true);
    expect(success.successChancePercent).toBeLessThanOrEqual(99);

    const badCyto = CYTOPLASM_POOL.find(c => !c.isEnucleated)!;
    const fail = evaluateClone(sheep, badCyto, goodDonor);
    expect(fail.succeeded).toBe(false);
    expect(fail.primaryFailureReason?.key).toBe('UNENUCLEATED_EGG');
    expect(fail.xpEarned).toBe(0);
  });

  it('failed simulation runs (developmental arrest) earn 0 XP and unlock 0 badges', () => {
    const startProfile = defaultGamificationProfile();
    const worstOutcomes = CLONING_STAGES.map((stage, idx) =>
      evaluateStage(
        stage,
        idx,
        stage.steps.map(step => ({
          stageId: stage.id,
          stepId: step.id,
          stepTitle: step.title,
          selectedOption: [...step.options].sort((a, b) => a.choicePoints - b.choicePoints)[0],
          wasCriticalBottleneck: step.isCriticalBottleneck,
        })),
        100,
        () => 0.05,
      ),
    );
    const arrestRes = computeFinalResult(100, worstOutcomes);
    expect(['EARLY_EMBRYONIC_ARREST', 'IMPLANTATION_FAILURE']).toContain(arrestRes.outcomeTier);

    const applied = evaluateRunAndApply(startProfile, arrestRes, 5, 2, '2026-12-26', '2026-12-25');
    expect(applied.reward.totalXpEarned).toBe(0);
    expect(applied.reward.baseXpEarned).toBe(0);
    expect(applied.reward.badgeBonusXpEarned).toBe(0);
    expect(applied.reward.newlyUnlockedBadges).toHaveLength(0);
    expect(applied.profile.totalXp).toBe(0);
    expect(applied.profile.unlockedBadgeIds).toHaveLength(0);
    expect(applied.profile.totalRuns).toBe(0);
    expect(applied.profile.perfectGateRuns).toBe(0);
    expect(applied.profile.bottleneckFreeRuns).toBe(0);
    expect(applied.profile.remediatedMasteryCount).toBe(0);
    expect(applied.profile.bestCompositeScore).toBe(0);
  });
});

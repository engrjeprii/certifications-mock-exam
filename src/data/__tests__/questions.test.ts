import { describe, expect, it } from 'vitest';
import { VERIFIED_QUESTIONS } from '../questions';
import { DOMAINS } from '../domains';

describe('VERIFIED_QUESTIONS bank integrity', () => {
  it('contains exactly 150 verified questions', () => {
    expect(VERIFIED_QUESTIONS).toHaveLength(150);
  });

  it('matches official SAA-C03 domain counts (45 / 39 / 36 / 30)', () => {
    const counts = new Map<number, number>();
    for (const q of VERIFIED_QUESTIONS) {
      counts.set(q.domain, (counts.get(q.domain) ?? 0) + 1);
    }
    expect(counts.get(1)).toBe(45);
    expect(counts.get(2)).toBe(39);
    expect(counts.get(3)).toBe(36);
    expect(counts.get(4)).toBe(30);
    expect(DOMAINS).toHaveLength(4);
  });

  it('has unique IDs, distinct scenarios, and verified source on all built-in questions', () => {
    const ids = new Set(VERIFIED_QUESTIONS.map((q) => q.id));
    expect(ids.size).toBe(VERIFIED_QUESTIONS.length);

    const scenarioPrefixes = new Set(
      VERIFIED_QUESTIONS.map((q) => q.scenario.trim().slice(0, 60).toLowerCase()),
    );
    expect(scenarioPrefixes.size).toBe(VERIFIED_QUESTIONS.length);

    for (const q of VERIFIED_QUESTIONS) {
      expect(q.source).toBe('verified');
      expect(q.awsServices.length).toBeGreaterThanOrEqual(1);
    }
  });

  it('has valid options, correctOptionIds, and complete 4-part explanations for every question', () => {
    for (const q of VERIFIED_QUESTIONS) {
      if (q.selectCount === 1) {
        expect(q.options).toHaveLength(4);
        expect(q.correctOptionIds).toHaveLength(1);
      } else {
        expect(q.selectCount).toBe(2);
        expect(q.options).toHaveLength(5);
        expect(q.correctOptionIds).toHaveLength(2);
      }

      const optionIds = new Set(q.options.map((o) => o.id));
      expect(optionIds.size).toBe(q.options.length);

      for (const correctId of q.correctOptionIds) {
        expect(optionIds.has(correctId)).toBe(true);
      }

      for (const opt of q.options) {
        const breakdown = q.explanation.optionBreakdown[opt.id];
        expect(typeof breakdown).toBe('string');
        expect(breakdown.trim().length).toBeGreaterThan(25);
      }

      expect(q.explanation.whyCorrect.trim().length).toBeGreaterThan(80);
      expect(q.explanation.examClues.length).toBeGreaterThanOrEqual(2);
      expect(q.explanation.serviceTakeaway.trim().length).toBeGreaterThan(50);
    }
  });

  it('covers at least 55 latest AWS (2024-2026) questions and at least 28 multi-select questions', () => {
    const latestCount = VERIFIED_QUESTIONS.filter((q) => q.isLatestAws).length;
    const multiCount = VERIFIED_QUESTIONS.filter((q) => q.selectCount === 2).length;
    expect(latestCount).toBeGreaterThanOrEqual(55);
    expect(multiCount).toBeGreaterThanOrEqual(28);
  });

  it('never recommends legacy CloudFront OAI as a correct answer', () => {
    for (const q of VERIFIED_QUESTIONS) {
      for (const id of q.correctOptionIds) {
        const opt = q.options.find((o) => o.id === id);
        expect(opt?.text).not.toMatch(/Origin Access Identity|\bOAI\b/);
      }
    }
  });

  it('prevents option-length giveaway bias across the verified bank', () => {
    let longestIsCorrectCount = 0;
    let totalCorrectAvg = 0;
    let totalWrongAvg = 0;

    for (const q of VERIFIED_QUESTIONS) {
      const correctSet = new Set(q.correctOptionIds);
      const correctLengths = q.options
        .filter((o) => correctSet.has(o.id))
        .map((o) => o.text.trim().length);
      const wrongLengths = q.options
        .filter((o) => !correctSet.has(o.id))
        .map((o) => o.text.trim().length);

      const avgCorrect =
        correctLengths.reduce((sum, len) => sum + len, 0) /
        correctLengths.length;
      const avgWrong =
        wrongLengths.reduce((sum, len) => sum + len, 0) / wrongLengths.length;

      totalCorrectAvg += avgCorrect;
      totalWrongAvg += avgWrong;

      expect(avgCorrect).toBeLessThanOrEqual(avgWrong * 1.45);

      const maxLen = Math.max(...q.options.map((o) => o.text.trim().length));
      if (correctLengths.some((len) => len === maxLen)) {
        longestIsCorrectCount++;
      }
    }

    const overallCorrectAvg = totalCorrectAvg / VERIFIED_QUESTIONS.length;
    const overallWrongAvg = totalWrongAvg / VERIFIED_QUESTIONS.length;

    expect(longestIsCorrectCount / VERIFIED_QUESTIONS.length).toBeLessThanOrEqual(
      0.4,
    );
    expect(
      Math.abs(overallCorrectAvg - overallWrongAvg) / overallWrongAvg,
    ).toBeLessThanOrEqual(0.15);
  });
});

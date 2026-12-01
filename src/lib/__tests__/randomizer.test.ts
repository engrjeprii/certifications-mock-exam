import { describe, expect, it } from 'vitest';
import { VERIFIED_QUESTIONS } from '../../data/questions';
import {
  buildTimedSet,
  filterQuestions,
  gradeSelection,
  pickNextQuestion,
  shuffleOptions,
} from '../randomizer';
import { createDefaultProgress } from '../storage';

describe('randomizer', () => {
  it('shuffleOptions preserves all option ids and assigns A-E labels', () => {
    const q = VERIFIED_QUESTIONS.find((item) => item.selectCount === 2)!;
    const shuffled = shuffleOptions(q, () => 0.2);

    expect(shuffled.shuffledOptions).toHaveLength(5);
    expect(shuffled.shuffledOptions.map((o) => o.label)).toEqual(['A', 'B', 'C', 'D', 'E']);
    const originalIds = new Set(q.options.map((o) => o.id));
    const shuffledIds = new Set(shuffled.shuffledOptions.map((o) => o.id));
    expect(shuffledIds).toEqual(originalIds);
  });

  it('gradeSelection checks exact set match regardless of selection order', () => {
    const single = VERIFIED_QUESTIONS.find((q) => q.selectCount === 1)!;
    expect(gradeSelection(single, single.correctOptionIds)).toBe(true);
    expect(gradeSelection(single, [])).toBe(false);

    const multi = VERIFIED_QUESTIONS.find((q) => q.selectCount === 2)!;
    const reversed = [...multi.correctOptionIds].reverse();
    expect(gradeSelection(multi, reversed)).toBe(true);
    expect(gradeSelection(multi, [multi.correctOptionIds[0]])).toBe(false);
  });

  it('filterQuestions filters by domain and pool accurately', () => {
    const progress = createDefaultProgress();
    progress.missedIds = ['d1-01', 'd2-01'];
    progress.bookmarkedIds = ['d3-01'];

    const d1Latest = filterQuestions(
      VERIFIED_QUESTIONS,
      { domain: 1, pool: 'latest', strategy: 'exam-weighted' },
      progress,
    );
    expect(d1Latest.length).toBeGreaterThan(0);
    expect(d1Latest.every((q) => q.domain === 1 && q.isLatestAws)).toBe(true);

    const missed = filterQuestions(
      VERIFIED_QUESTIONS,
      { domain: 'all', pool: 'missed', strategy: 'exam-weighted' },
      progress,
    );
    expect(missed.map((q) => q.id)).toEqual(['d1-01', 'd2-01']);

    const bookmarked = filterQuestions(
      VERIFIED_QUESTIONS,
      { domain: 'all', pool: 'bookmarked', strategy: 'exam-weighted' },
      progress,
    );
    expect(bookmarked.map((q) => q.id)).toEqual(['d3-01']);
  });

  it('pickNextQuestion avoids seen questions until pool exhausted and excludes current question', () => {
    const progress = createDefaultProgress();
    const subset = VERIFIED_QUESTIONS.slice(0, 3);
    progress.seenIds = [subset[0].id, subset[1].id];

    const picked = pickNextQuestion(
      subset,
      { domain: 'all', pool: 'all', strategy: 'exam-weighted' },
      progress,
      subset[0].id,
      () => 0.1,
    );
    expect(picked?.id).toBe(subset[2].id);

    // Once all 3 are seen, it cycles back while still avoiding excludeId
    progress.seenIds = [subset[0].id, subset[1].id, subset[2].id];
    const cycled = pickNextQuestion(
      subset,
      { domain: 'all', pool: 'all', strategy: 'exam-weighted' },
      progress,
      subset[2].id,
      () => 0.1,
    );
    expect(cycled).not.toBeNull();
    expect(cycled?.id).not.toBe(subset[2].id);
  });

  it('pickNextQuestion prioritizes weaker domains when strategy is weakness-first', () => {
    const progress = createDefaultProgress();
    // Domain 1: 90% accuracy, Domain 4: 10% accuracy
    progress.domainStats[1] = { attempted: 10, correct: 9 };
    progress.domainStats[2] = { attempted: 10, correct: 8 };
    progress.domainStats[3] = { attempted: 10, correct: 8 };
    progress.domainStats[4] = { attempted: 10, correct: 1 };

    let d4Count = 0;
    for (let i = 0; i < 40; i++) {
      const picked = pickNextQuestion(
        VERIFIED_QUESTIONS,
        { domain: 'all', pool: 'all', strategy: 'weakness-first' },
        progress,
        undefined,
        () => (i + 0.5) / 40,
      );
      if (picked?.domain === 4) d4Count++;
    }
    expect(d4Count).toBeGreaterThan(15);
  });

  it('buildTimedSet returns requested count without duplicates', () => {
    const progress = createDefaultProgress();
    const set10 = buildTimedSet(
      VERIFIED_QUESTIONS,
      10,
      { domain: 'all', pool: 'all', strategy: 'exam-weighted' },
      false,
      progress,
    );
    expect(set10).toHaveLength(10);
    expect(new Set(set10.map((q) => q.id)).size).toBe(10);

    const set20 = buildTimedSet(
      VERIFIED_QUESTIONS,
      20,
      { domain: 'all', pool: 'all', strategy: 'exam-weighted' },
      false,
      progress,
    );
    expect(set20).toHaveLength(20);
    expect(new Set(set20.map((q) => q.id)).size).toBe(20);
  });
});

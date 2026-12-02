import { beforeEach, describe, expect, it } from 'vitest';
import { VERIFIED_QUESTIONS } from '../../data/questions';
import {
  addAiQuestions,
  clearAiQuestions,
  clearApiKey,
  createDefaultAiSettings,
  createDefaultProgress,
  deleteAiQuestion,
  loadActiveCertificationId,
  loadAiSettings,
  loadProgress,
  recordAnswer,
  recordServiceQuizAnswer,
  resetStudyProgress,
  saveActiveCertificationId,
  saveAiSettings,
  saveProgress,
  toggleBookmark,
} from '../storage';
import type { Question } from '../../types/question';

describe('storage', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('defaults AI settings to OpenAI gpt-4o-mini', () => {
    const settings = loadAiSettings();
    expect(settings).toEqual(createDefaultAiSettings());
    expect(settings.provider).toBe('openai');
    expect(settings.model).toBe('gpt-4o-mini');
    expect(settings.apiKey).toBe('');
  });

  it('handles corrupted localStorage JSON gracefully without throwing', () => {
    localStorage.setItem('saa_c03_progress_v1', '{not valid json');
    localStorage.setItem('saa_c03_ai_settings_v1', '<<broken>>');

    expect(() => loadProgress()).not.toThrow();
    expect(() => loadAiSettings()).not.toThrow();
    expect(loadProgress().totalAttempted).toBe(0);
    expect(loadAiSettings().provider).toBe('openai');
  });

  it('records answers, updates missedIds, and removes missed question once answered correctly', () => {
    const q = VERIFIED_QUESTIONS[0];
    let progress = createDefaultProgress();

    progress = recordAnswer(progress, q, false);
    expect(progress.totalAttempted).toBe(1);
    expect(progress.totalCorrect).toBe(0);
    expect(progress.domainStats[q.domain]).toEqual({ attempted: 1, correct: 0 });
    expect(progress.missedIds).toContain(q.id);
    expect(progress.seenIds).toContain(q.id);

    progress = recordAnswer(progress, q, true);
    expect(progress.totalAttempted).toBe(2);
    expect(progress.totalCorrect).toBe(1);
    expect(progress.missedIds).not.toContain(q.id);
  });

  it('toggles bookmarks and persists progress', () => {
    let progress = createDefaultProgress();
    progress = toggleBookmark(progress, 'd1-01');
    expect(progress.bookmarkedIds).toEqual(['d1-01']);

    saveProgress(progress);
    expect(loadProgress().bookmarkedIds).toEqual(['d1-01']);

    progress = toggleBookmark(progress, 'd1-01');
    expect(progress.bookmarkedIds).toEqual([]);
  });

  it('resets study progress while preserving AI questions and API key', () => {
    const aiQuestion: Question = {
      ...VERIFIED_QUESTIONS[0],
      id: 'ai-test-1',
      source: 'ai',
    };
    let progress = createDefaultProgress();
    progress = recordAnswer(progress, VERIFIED_QUESTIONS[0], false);
    progress = toggleBookmark(progress, 'd1-01');
    progress = addAiQuestions(progress, [aiQuestion]);

    const settings = {
      ...createDefaultAiSettings(),
      apiKey: 'sk-test-1234',
    };
    saveAiSettings(settings);

    const reset = resetStudyProgress(progress);
    expect(reset.totalAttempted).toBe(0);
    expect(reset.missedIds).toEqual([]);
    expect(reset.bookmarkedIds).toEqual([]);
    expect(reset.aiQuestions).toHaveLength(1);
    expect(loadAiSettings().apiKey).toBe('sk-test-1234');

    const afterDelete = deleteAiQuestion(reset, 'ai-test-1');
    expect(afterDelete.aiQuestions).toHaveLength(0);

    const afterClearAi = clearAiQuestions(reset);
    expect(afterClearAi.aiQuestions).toHaveLength(0);

    const clearedKey = clearApiKey(settings);
    expect(clearedKey.apiKey).toBe('');
  });

  it('records serviceQuiz answers, tracks streaks and missedNames, and loads legacy storage safely', () => {
    localStorage.setItem(
      'saa_c03_progress_v1',
      JSON.stringify({ totalAttempted: 3, totalCorrect: 2 }),
    );
    const legacyLoaded = loadProgress();
    expect(legacyLoaded.serviceQuiz).toEqual({
      attempted: 0,
      correct: 0,
      streak: 0,
      missedNames: [],
      seenNames: [],
    });

    let progress = createDefaultProgress();
    progress = recordServiceQuizAnswer(progress, 'Amazon S3 Tables', true);
    expect(progress.serviceQuiz.streak).toBe(1);
    expect(progress.serviceQuiz.correct).toBe(1);
    expect(progress.serviceQuiz.seenNames).toContain('Amazon S3 Tables');

    progress = recordServiceQuizAnswer(progress, 'Amazon Aurora DSQL', false);
    expect(progress.serviceQuiz.streak).toBe(0);
    expect(progress.serviceQuiz.missedNames).toEqual(['Amazon Aurora DSQL']);

    progress = recordServiceQuizAnswer(progress, 'Amazon Aurora DSQL', true);
    expect(progress.serviceQuiz.streak).toBe(1);
    expect(progress.serviceQuiz.missedNames).toEqual([]);
  });

  it('isolates progress per certification ID and migrates legacy saa_c03_progress_v1', () => {
    localStorage.setItem(
      'saa_c03_progress_v1',
      JSON.stringify({ totalAttempted: 7, totalCorrect: 5 }),
    );
    const migrated = loadProgress('aws-saa-c03');
    expect(migrated.totalAttempted).toBe(7);
    expect(migrated.totalCorrect).toBe(5);

    const otherCert = loadProgress('aws-dva-c02');
    expect(otherCert.totalAttempted).toBe(0);

    saveProgress(recordAnswer(otherCert, VERIFIED_QUESTIONS[0], true), 'aws-dva-c02');
    expect(loadProgress('aws-dva-c02').totalAttempted).toBe(1);
    expect(loadProgress('aws-saa-c03').totalAttempted).toBe(7);

    saveActiveCertificationId('aws-dva-c02');
    expect(loadActiveCertificationId()).toBe('aws-dva-c02');
  });
});

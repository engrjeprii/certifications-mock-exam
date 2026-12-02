import type {
  AiSettings,
  DomainId,
  Question,
  ServiceQuizStats,
  UserProgress,
} from '../types/question';

const PROGRESS_KEY = 'saa_c03_progress_v1';
const AI_SETTINGS_KEY = 'saa_c03_ai_settings_v1';

export function createDefaultServiceQuizStats(): ServiceQuizStats {
  return {
    attempted: 0,
    correct: 0,
    streak: 0,
    missedNames: [],
    seenNames: [],
  };
}

export function createDefaultProgress(): UserProgress {
  return {
    domainStats: {
      1: { attempted: 0, correct: 0 },
      2: { attempted: 0, correct: 0 },
      3: { attempted: 0, correct: 0 },
      4: { attempted: 0, correct: 0 },
    },
    totalAttempted: 0,
    totalCorrect: 0,
    missedIds: [],
    bookmarkedIds: [],
    seenIds: [],
    aiQuestions: [],
    serviceQuiz: createDefaultServiceQuizStats(),
  };
}

export function loadProgress(): UserProgress {
  const fallback = createDefaultProgress();
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<UserProgress>;
    const domainStats: Record<DomainId, { attempted: number; correct: number }> = {
      1: parsed.domainStats?.[1] ?? { attempted: 0, correct: 0 },
      2: parsed.domainStats?.[2] ?? { attempted: 0, correct: 0 },
      3: parsed.domainStats?.[3] ?? { attempted: 0, correct: 0 },
      4: parsed.domainStats?.[4] ?? { attempted: 0, correct: 0 },
    };
    const rawSq = parsed.serviceQuiz;
    const serviceQuiz: ServiceQuizStats = {
      attempted: typeof rawSq?.attempted === 'number' ? rawSq.attempted : 0,
      correct: typeof rawSq?.correct === 'number' ? rawSq.correct : 0,
      streak: typeof rawSq?.streak === 'number' ? rawSq.streak : 0,
      missedNames: Array.isArray(rawSq?.missedNames) ? rawSq.missedNames : [],
      seenNames: Array.isArray(rawSq?.seenNames) ? rawSq.seenNames : [],
    };
    return {
      domainStats,
      totalAttempted: typeof parsed.totalAttempted === 'number' ? parsed.totalAttempted : 0,
      totalCorrect: typeof parsed.totalCorrect === 'number' ? parsed.totalCorrect : 0,
      missedIds: Array.isArray(parsed.missedIds) ? parsed.missedIds : [],
      bookmarkedIds: Array.isArray(parsed.bookmarkedIds) ? parsed.bookmarkedIds : [],
      seenIds: Array.isArray(parsed.seenIds) ? parsed.seenIds : [],
      aiQuestions: Array.isArray(parsed.aiQuestions) ? parsed.aiQuestions : [],
      serviceQuiz,
    };
  } catch {
    return fallback;
  }
}

export function saveProgress(progress: UserProgress): void {
  try {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export function recordAnswer(
  progress: UserProgress,
  question: Question,
  isCorrect: boolean,
): UserProgress {
  const currentDomain = progress.domainStats[question.domain] ?? {
    attempted: 0,
    correct: 0,
  };
  const missedSet = new Set(progress.missedIds);
  if (isCorrect) {
    missedSet.delete(question.id);
  } else {
    missedSet.add(question.id);
  }

  const seenSet = new Set(progress.seenIds);
  seenSet.add(question.id);

  return {
    ...progress,
    domainStats: {
      ...progress.domainStats,
      [question.domain]: {
        attempted: currentDomain.attempted + 1,
        correct: currentDomain.correct + (isCorrect ? 1 : 0),
      },
    },
    totalAttempted: progress.totalAttempted + 1,
    totalCorrect: progress.totalCorrect + (isCorrect ? 1 : 0),
    missedIds: Array.from(missedSet),
    seenIds: Array.from(seenSet),
  };
}

export function recordServiceQuizAnswer(
  progress: UserProgress,
  serviceName: string,
  isCorrect: boolean,
): UserProgress {
  const current = progress.serviceQuiz ?? createDefaultServiceQuizStats();
  const missedSet = new Set(current.missedNames);
  if (isCorrect) {
    missedSet.delete(serviceName);
  } else {
    missedSet.add(serviceName);
  }
  const seenSet = new Set(current.seenNames);
  seenSet.add(serviceName);

  return {
    ...progress,
    serviceQuiz: {
      attempted: current.attempted + 1,
      correct: current.correct + (isCorrect ? 1 : 0),
      streak: isCorrect ? current.streak + 1 : 0,
      missedNames: Array.from(missedSet),
      seenNames: Array.from(seenSet),
    },
  };
}

export function toggleBookmark(
  progress: UserProgress,
  questionId: string,
): UserProgress {
  const exists = progress.bookmarkedIds.includes(questionId);
  return {
    ...progress,
    bookmarkedIds: exists
      ? progress.bookmarkedIds.filter((id) => id !== questionId)
      : [...progress.bookmarkedIds, questionId],
  };
}

export function addAiQuestions(
  progress: UserProgress,
  questions: Question[],
): UserProgress {
  const existingIds = new Set(progress.aiQuestions.map((q) => q.id));
  const merged = [...questions.filter((q) => !existingIds.has(q.id)), ...progress.aiQuestions];
  return {
    ...progress,
    aiQuestions: merged,
  };
}

export function deleteAiQuestion(
  progress: UserProgress,
  questionId: string,
): UserProgress {
  return {
    ...progress,
    aiQuestions: progress.aiQuestions.filter((q) => q.id !== questionId),
    missedIds: progress.missedIds.filter((id) => id !== questionId),
    bookmarkedIds: progress.bookmarkedIds.filter((id) => id !== questionId),
    seenIds: progress.seenIds.filter((id) => id !== questionId),
  };
}

export function resetStudyProgress(progress: UserProgress): UserProgress {
  return {
    ...createDefaultProgress(),
    aiQuestions: progress.aiQuestions,
  };
}

export function clearAiQuestions(progress: UserProgress): UserProgress {
  const aiIds = new Set(progress.aiQuestions.map((q) => q.id));
  return {
    ...progress,
    aiQuestions: [],
    missedIds: progress.missedIds.filter((id) => !aiIds.has(id)),
    bookmarkedIds: progress.bookmarkedIds.filter((id) => !aiIds.has(id)),
    seenIds: progress.seenIds.filter((id) => !aiIds.has(id)),
  };
}

export function createDefaultAiSettings(): AiSettings {
  return {
    provider: 'openai',
    apiKey: '',
    model: 'gpt-4o-mini',
    customBaseUrl: '',
  };
}

export function loadAiSettings(): AiSettings {
  const fallback = createDefaultAiSettings();
  try {
    const raw = localStorage.getItem(AI_SETTINGS_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<AiSettings>;
    const provider =
      parsed.provider === 'openai' ||
      parsed.provider === 'gemini' ||
      parsed.provider === 'custom'
        ? parsed.provider
        : 'openai';
    return {
      provider,
      apiKey: typeof parsed.apiKey === 'string' ? parsed.apiKey : '',
      model:
        typeof parsed.model === 'string' && parsed.model.trim().length > 0
          ? parsed.model
          : fallback.model,
      customBaseUrl: typeof parsed.customBaseUrl === 'string' ? parsed.customBaseUrl : '',
    };
  } catch {
    return fallback;
  }
}

export function saveAiSettings(settings: AiSettings): void {
  try {
    localStorage.setItem(AI_SETTINGS_KEY, JSON.stringify(settings));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export function clearApiKey(settings: AiSettings): AiSettings {
  return {
    ...settings,
    apiKey: '',
  };
}

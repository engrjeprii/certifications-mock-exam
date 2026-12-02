import { DOMAINS } from '../data/domains';
import type {
  AiSettings,
  DomainMeta,
  DomainStats,
  Question,
  ServiceQuizStats,
  UserProgress,
} from '../types/question';

const LEGACY_PROGRESS_KEY = 'saa_c03_progress_v1';
const PROGRESS_KEY_PREFIX = 'cert_mock_progress_v2:';
const ACTIVE_CERT_KEY = 'cert_mock_active_id_v1';
const AI_SETTINGS_KEY = 'saa_c03_ai_settings_v1';

function getProgressKey(certId: string): string {
  return `${PROGRESS_KEY_PREFIX}${certId}`;
}

export function loadActiveCertificationId(defaultId = 'aws-saa-c03'): string {
  try {
    const raw = localStorage.getItem(ACTIVE_CERT_KEY);
    return raw && raw.trim().length > 0 ? raw.trim() : defaultId;
  } catch {
    return defaultId;
  }
}

export function saveActiveCertificationId(certId: string): void {
  try {
    localStorage.setItem(ACTIVE_CERT_KEY, certId);
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export function createDefaultServiceQuizStats(): ServiceQuizStats {
  return {
    attempted: 0,
    correct: 0,
    streak: 0,
    missedNames: [],
    seenNames: [],
  };
}

export function createDefaultProgress(
  domains: DomainMeta[] = DOMAINS,
): UserProgress {
  const domainStats: Record<number, DomainStats> = {};
  for (const domain of domains) {
    domainStats[domain.id] = { attempted: 0, correct: 0 };
  }
  return {
    domainStats,
    totalAttempted: 0,
    totalCorrect: 0,
    missedIds: [],
    bookmarkedIds: [],
    seenIds: [],
    aiQuestions: [],
    serviceQuiz: createDefaultServiceQuizStats(),
  };
}

export function loadProgress(
  certId = 'aws-saa-c03',
  domains: DomainMeta[] = DOMAINS,
): UserProgress {
  const fallback = createDefaultProgress(domains);
  try {
    const raw =
      localStorage.getItem(getProgressKey(certId)) ??
      (certId === 'aws-saa-c03'
        ? localStorage.getItem(LEGACY_PROGRESS_KEY)
        : null);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<UserProgress>;
    const domainStats: Record<number, DomainStats> = {};
    for (const domain of domains) {
      const existing = parsed.domainStats?.[domain.id];
      domainStats[domain.id] =
        existing &&
        typeof existing.attempted === 'number' &&
        typeof existing.correct === 'number'
          ? { attempted: existing.attempted, correct: existing.correct }
          : { attempted: 0, correct: 0 };
    }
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

export function saveProgress(
  progress: UserProgress,
  certId = 'aws-saa-c03',
): void {
  try {
    localStorage.setItem(getProgressKey(certId), JSON.stringify(progress));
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

export function resetStudyProgress(
  progress: UserProgress,
  domains: DomainMeta[] = DOMAINS,
): UserProgress {
  return {
    ...createDefaultProgress(domains),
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

import { DOMAINS } from '../data/domains';
import type {
  DomainId,
  DomainMeta,
  OptionLabel,
  Question,
  ShuffledOption,
  ShuffledQuestion,
  StudyFilters,
  UserProgress,
} from '../types/question';

const LABELS: OptionLabel[] = ['A', 'B', 'C', 'D', 'E'];

function shuffleArray<T>(items: T[], rng: () => number): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function shuffleOptions(
  question: Question,
  rng: () => number = Math.random,
): ShuffledQuestion {
  const shuffled = shuffleArray(question.options, rng);
  const shuffledOptions: ShuffledOption[] = shuffled.map((option, idx) => ({
    ...option,
    label: LABELS[idx] ?? 'E',
  }));
  return { question, shuffledOptions };
}

export function gradeSelection(
  question: Question,
  selectedOptionIds: string[],
): boolean {
  if (selectedOptionIds.length !== question.correctOptionIds.length) {
    return false;
  }
  const expected = new Set(question.correctOptionIds);
  const uniqueSelected = new Set(selectedOptionIds);
  if (uniqueSelected.size !== expected.size) {
    return false;
  }
  for (const id of expected) {
    if (!uniqueSelected.has(id)) {
      return false;
    }
  }
  return true;
}

export function filterQuestions(
  allQuestions: Question[],
  filters: StudyFilters,
  progress: UserProgress,
): Question[] {
  const missedSet = new Set(progress.missedIds);
  const bookmarkedSet = new Set(progress.bookmarkedIds);

  return allQuestions.filter((q) => {
    if (filters.domain !== 'all' && q.domain !== filters.domain) {
      return false;
    }
    switch (filters.pool) {
      case 'latest':
        return q.isLatestAws;
      case 'missed':
        return missedSet.has(q.id);
      case 'bookmarked':
        return bookmarkedSet.has(q.id);
      case 'ai':
        return q.source === 'ai';
      case 'all':
      default:
        return true;
    }
  });
}

function getDomainWeight(
  domainId: DomainId,
  filters: StudyFilters,
  progress: UserProgress,
  domains: DomainMeta[],
): number {
  if (filters.strategy === 'exam-weighted') {
    return domains.find((d) => d.id === domainId)?.examWeight ?? 0.25;
  }
  const stats = progress.domainStats[domainId];
  if (!stats || stats.attempted === 0) {
    return 0.65;
  }
  const accuracy = stats.correct / stats.attempted;
  // Emphasize weaker domains strongly while still keeping every domain reachable
  return Math.max(0.12, 1 - accuracy + 0.15);
}

function pickWeightedCandidate(
  candidates: Question[],
  filters: StudyFilters,
  progress: UserProgress,
  rng: () => number,
  domains: DomainMeta[],
): Question | null {
  if (candidates.length === 0) return null;

  if (filters.domain !== 'all') {
    const idx = Math.floor(rng() * candidates.length);
    return candidates[idx] ?? candidates[0];
  }

  const byDomain = new Map<DomainId, Question[]>();
  for (const q of candidates) {
    const list = byDomain.get(q.domain) ?? [];
    list.push(q);
    byDomain.set(q.domain, list);
  }

  const availableDomains = domains.filter(
    (d) => (byDomain.get(d.id)?.length ?? 0) > 0,
  );
  if (availableDomains.length === 0) return null;

  const weights = availableDomains.map((d) =>
    getDomainWeight(d.id, filters, progress, domains),
  );
  const totalWeight = weights.reduce((sum, w) => sum + w, 0);
  let target = rng() * totalWeight;

  let chosenDomain = availableDomains[availableDomains.length - 1].id;
  for (let i = 0; i < availableDomains.length; i++) {
    target -= weights[i];
    if (target <= 0) {
      chosenDomain = availableDomains[i].id;
      break;
    }
  }

  const bucket = byDomain.get(chosenDomain) ?? candidates;
  const idx = Math.floor(rng() * bucket.length);
  return bucket[idx] ?? bucket[0];
}

export function pickNextQuestion(
  pool: Question[],
  filters: StudyFilters,
  progress: UserProgress,
  excludeId?: string,
  rng: () => number = Math.random,
  domains: DomainMeta[] = DOMAINS,
): Question | null {
  if (pool.length === 0) return null;
  if (pool.length === 1) return pool[0];

  const seenSet = new Set(progress.seenIds);
  const nonExcluded = pool.filter((q) => q.id !== excludeId);
  const unseenCandidates = nonExcluded.filter((q) => !seenSet.has(q.id));

  const candidates = unseenCandidates.length > 0 ? unseenCandidates : nonExcluded;
  return pickWeightedCandidate(candidates, filters, progress, rng, domains);
}

export function buildTimedSet(
  allQuestions: Question[],
  count: 10 | 20,
  filters: StudyFilters,
  useActiveFilters: boolean,
  progress: UserProgress,
  rng: () => number = Math.random,
  domains: DomainMeta[] = DOMAINS,
): Question[] {
  const effectiveFilters: StudyFilters = useActiveFilters
    ? filters
    : { domain: 'all', pool: 'all', strategy: 'exam-weighted' };

  const basePool = filterQuestions(allQuestions, effectiveFilters, progress);
  const remaining = [...basePool];
  const selected: Question[] = [];

  while (selected.length < count && remaining.length > 0) {
    const picked = pickWeightedCandidate(
      remaining,
      effectiveFilters,
      progress,
      rng,
      domains,
    );
    if (!picked) break;
    selected.push(picked);
    const idx = remaining.findIndex((q) => q.id === picked.id);
    if (idx >= 0) {
      remaining.splice(idx, 1);
    }
  }

  return selected;
}

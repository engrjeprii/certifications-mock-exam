import type { AwsServiceCategory, AwsServiceHint } from '../data/awsServices';
import type { OptionLabel, ServiceQuizStats } from '../types/question';

export type ServiceQuizDirection =
  | 'mixed'
  | 'use-case-to-service'
  | 'service-to-use-case';

export type ServiceQuizPool = 'all' | 'latest' | 'missed';

export interface ServiceQuizFilters {
  category: AwsServiceCategory | 'all';
  direction: ServiceQuizDirection;
  pool: ServiceQuizPool;
}

export interface ServiceQuizOption {
  id: string;
  label: OptionLabel;
  text: string;
  service: AwsServiceHint;
  isCorrect: boolean;
}

export interface ServiceQuizQuestion {
  id: string;
  target: AwsServiceHint;
  direction: 'use-case-to-service' | 'service-to-use-case';
  promptTitle: string;
  promptDetail: string;
  promptBestFor?: string;
  options: ServiceQuizOption[];
}

export const AWS_SERVICE_CATEGORIES: AwsServiceCategory[] = [
  'Compute',
  'Storage',
  'Database & Analytics',
  'Networking & Edge',
  'Security & Identity',
  'Integration & AI',
  'Cost & Governance',
];

const LABELS: OptionLabel[] = ['A', 'B', 'C', 'D'];

function shuffleArray<T>(items: T[], rng: () => number): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function isShortUppercaseToken(token: string): boolean {
  return /^[A-Z0-9-]{2,6}$/.test(token);
}

export function maskServiceReferences(
  text: string,
  service: AwsServiceHint,
): string {
  const rawTerms = new Set<string>();
  rawTerms.add(service.name);

  const shortName = service.name
    .replace(/^(?:Amazon|AWS)\s+/i, '')
    .replace(/\s*\([^)]+\)/g, '')
    .trim();
  if (shortName.length >= 2) {
    rawTerms.add(shortName);
  }

  const parenMatch = service.name.match(/\(([^)]+)\)/);
  if (parenMatch && parenMatch[1].trim().length >= 2) {
    rawTerms.add(parenMatch[1].trim());
  }

  for (const alias of service.aliases ?? []) {
    if (alias.trim().length >= 2) {
      rawTerms.add(alias.trim());
    }
  }

  const sortedTerms = Array.from(rawTerms)
    .filter((t) => isShortUppercaseToken(t) || t.length >= 3)
    .sort((a, b) => b.length - a.length);

  let masked = text;
  for (const term of sortedTerms) {
    const escaped = escapeRegex(term);
    const flags = isShortUppercaseToken(term) ? 'g' : 'gi';
    const regex = new RegExp(
      `(?<![A-Za-z0-9-])${escaped}(?:'?s)?(?![A-Za-z0-9-])`,
      flags,
    );
    masked = masked.replace(regex, (match, offset: number) => {
      const prefix = masked.slice(0, offset);
      const atSentenceStart =
        offset === 0 || /(?:^|[.!?]\s+|:\s+)$/.test(prefix);
      const isPlural = /s$/i.test(match) && !/s$/i.test(term);
      const phrase = isPlural ? 'this AWS service' : 'this AWS service';
      return atSentenceStart
        ? phrase.charAt(0).toUpperCase() + phrase.slice(1)
        : phrase;
    });
  }

  return masked
    .replace(/\b(this AWS service)\s+service\b/gi, '$1')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

export function filterServiceQuizPool(
  services: AwsServiceHint[],
  filters: ServiceQuizFilters,
  missedNames: string[],
): AwsServiceHint[] {
  const missedSet = new Set(missedNames);
  return services.filter((svc) => {
    if (filters.category !== 'all' && svc.category !== filters.category) {
      return false;
    }
    if (filters.pool === 'latest') {
      return Boolean(svc.isLatest);
    }
    if (filters.pool === 'missed') {
      return missedSet.has(svc.name);
    }
    return true;
  });
}

export function buildServiceQuizQuestion(
  allServices: AwsServiceHint[],
  filters: ServiceQuizFilters,
  stats: ServiceQuizStats,
  excludeName?: string,
  rng: () => number = Math.random,
): ServiceQuizQuestion | null {
  const pool = filterServiceQuizPool(allServices, filters, stats.missedNames);
  if (pool.length === 0) return null;

  const seenSet = new Set(stats.seenNames);
  const nonExcluded = pool.length > 1 ? pool.filter((s) => s.name !== excludeName) : pool;
  const unseen = nonExcluded.filter((s) => !seenSet.has(s.name));
  const candidates = unseen.length > 0 ? unseen : nonExcluded;

  const target = candidates[Math.floor(rng() * candidates.length)] ?? candidates[0];

  const sameCategoryPool = allServices.filter(
    (s) => s.name !== target.name && s.category === target.category,
  );
  const fallbackPool = allServices.filter(
    (s) => s.name !== target.name && s.category !== target.category,
  );

  const shuffledSame = shuffleArray(sameCategoryPool, rng);
  const shuffledFallback = shuffleArray(fallbackPool, rng);
  const distractors = [...shuffledSame, ...shuffledFallback].slice(0, 3);

  const direction: 'use-case-to-service' | 'service-to-use-case' =
    filters.direction === 'mixed'
      ? rng() < 0.5
        ? 'use-case-to-service'
        : 'service-to-use-case'
      : filters.direction;

  const rawOptions = shuffleArray([target, ...distractors], rng);
  const options: ServiceQuizOption[] = rawOptions.map((svc, idx) => ({
    id: `opt-${idx}`,
    label: LABELS[idx] ?? 'D',
    text:
      direction === 'use-case-to-service'
        ? svc.name
        : maskServiceReferences(svc.useHint, svc),
    service: svc,
    isCorrect: svc.name === target.name,
  }));

  if (direction === 'use-case-to-service') {
    return {
      id: `sq-${target.name}-${Math.floor(rng() * 1e6)}`,
      target,
      direction,
      promptTitle: 'Which AWS service or feature matches this functionality?',
      promptDetail: maskServiceReferences(target.useHint, target),
      promptBestFor: maskServiceReferences(target.bestFor, target),
      options,
    };
  }

  return {
    id: `sq-${target.name}-${Math.floor(rng() * 1e6)}`,
    target,
    direction,
    promptTitle: `What is the primary functionality of ${target.name}?`,
    promptDetail: 'Select the description that best matches this AWS service.',
    options,
  };
}

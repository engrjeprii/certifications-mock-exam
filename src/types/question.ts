export type DomainId = 1 | 2 | 3 | 4;

export interface DomainMeta {
  id: DomainId;
  shortName: string;
  fullName: string;
  examWeight: number;
}

export type QuestionSource = 'verified' | 'ai';

export interface QuestionOption {
  id: string;
  text: string;
}

export interface QuestionExplanation {
  whyCorrect: string;
  optionBreakdown: Record<string, string>;
  examClues: string[];
  serviceTakeaway: string;
}

export interface Question {
  id: string;
  domain: DomainId;
  selectCount: 1 | 2;
  isLatestAws: boolean;
  awsServices: string[];
  scenario: string;
  options: QuestionOption[];
  correctOptionIds: string[];
  explanation: QuestionExplanation;
  source: QuestionSource;
  createdAt?: string;
}

export type OptionLabel = 'A' | 'B' | 'C' | 'D' | 'E';

export interface ShuffledOption extends QuestionOption {
  label: OptionLabel;
}

export interface ShuffledQuestion {
  question: Question;
  shuffledOptions: ShuffledOption[];
}

export type StudyMode = 'study' | 'services' | 'timed';

export type FilterPool = 'all' | 'latest' | 'missed' | 'bookmarked' | 'ai';

export type RandomizerStrategy = 'exam-weighted' | 'weakness-first';

export interface StudyFilters {
  domain: DomainId | 'all';
  pool: FilterPool;
  strategy: RandomizerStrategy;
}

export interface DomainStats {
  attempted: number;
  correct: number;
}

export interface ServiceQuizStats {
  attempted: number;
  correct: number;
  streak: number;
  missedNames: string[];
  seenNames: string[];
}

export interface UserProgress {
  domainStats: Record<DomainId, DomainStats>;
  totalAttempted: number;
  totalCorrect: number;
  missedIds: string[];
  bookmarkedIds: string[];
  seenIds: string[];
  aiQuestions: Question[];
  serviceQuiz: ServiceQuizStats;
}

export type AiProvider = 'openai' | 'gemini' | 'custom';

export interface AiSettings {
  provider: AiProvider;
  apiKey: string;
  model: string;
  customBaseUrl: string;
}

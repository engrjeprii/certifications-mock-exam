import type { AcronymEntry } from '../data/acronyms';
import type { AwsServiceCategory, AwsServiceHint } from '../data/awsServices';
import type { DomainMeta, Question } from './question';

export interface CertificationAiContext {
  roleDescription: string;
  latestHighlights: string;
  deprecatedRules: string;
  topicSuggestions: string[];
}

export interface CertificationPack {
  id: string;
  code: string;
  vendor: string;
  title: string;
  shortTitle: string;
  description: string;
  passingScorePct: number;
  passingScoreLabel: string;
  examMinutesPerQuestion: number;
  latestFeatureLabel: string;
  domains: DomainMeta[];
  questions: Question[];
  acronyms: AcronymEntry[];
  services: AwsServiceHint[];
  serviceCategories: AwsServiceCategory[];
  aiPromptContext: CertificationAiContext;
}

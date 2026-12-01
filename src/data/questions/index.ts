import { DOMAIN_1_QUESTIONS } from './domain1Secure';
import { DOMAIN_2_QUESTIONS } from './domain2Resilient';
import { DOMAIN_3_QUESTIONS } from './domain3HighPerforming';
import { DOMAIN_4_QUESTIONS } from './domain4CostOptimized';
import type { Question } from '../../types/question';

export const VERIFIED_QUESTIONS: Question[] = [
  ...DOMAIN_1_QUESTIONS,
  ...DOMAIN_2_QUESTIONS,
  ...DOMAIN_3_QUESTIONS,
  ...DOMAIN_4_QUESTIONS,
];

import { DOMAIN_1_QUESTIONS } from './domain1Secure';
import { DOMAIN_1_EXTRA_QUESTIONS } from './domain1SecureExtra';
import { DOMAIN_2_QUESTIONS } from './domain2Resilient';
import { DOMAIN_2_EXTRA_QUESTIONS } from './domain2ResilientExtra';
import { DOMAIN_3_QUESTIONS } from './domain3HighPerforming';
import { DOMAIN_3_EXTRA_QUESTIONS } from './domain3HighPerformingExtra';
import { DOMAIN_4_QUESTIONS } from './domain4CostOptimized';
import { DOMAIN_4_EXTRA_QUESTIONS } from './domain4CostOptimizedExtra';
import type { Question } from '../../types/question';

export const VERIFIED_QUESTIONS: Question[] = [
  ...DOMAIN_1_QUESTIONS,
  ...DOMAIN_1_EXTRA_QUESTIONS,
  ...DOMAIN_2_QUESTIONS,
  ...DOMAIN_2_EXTRA_QUESTIONS,
  ...DOMAIN_3_QUESTIONS,
  ...DOMAIN_3_EXTRA_QUESTIONS,
  ...DOMAIN_4_QUESTIONS,
  ...DOMAIN_4_EXTRA_QUESTIONS,
];

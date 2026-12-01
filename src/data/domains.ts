import type { DomainId, DomainMeta } from '../types/question';

export const DOMAINS: DomainMeta[] = [
  {
    id: 1,
    shortName: 'Secure',
    fullName: 'Design Secure Architectures',
    examWeight: 0.30,
  },
  {
    id: 2,
    shortName: 'Resilient',
    fullName: 'Design Resilient Architectures',
    examWeight: 0.26,
  },
  {
    id: 3,
    shortName: 'High-Performing',
    fullName: 'Design High-Performing Architectures',
    examWeight: 0.24,
  },
  {
    id: 4,
    shortName: 'Cost-Optimized',
    fullName: 'Design Cost-Optimized Architectures',
    examWeight: 0.20,
  },
];

export const DOMAIN_BY_ID: Record<DomainId, DomainMeta> = {
  1: DOMAINS[0],
  2: DOMAINS[1],
  3: DOMAINS[2],
  4: DOMAINS[3],
};

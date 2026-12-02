import { describe, expect, it } from 'vitest';
import { AWS_SERVICES } from '../../data/awsServices';
import {
  buildServiceQuizQuestion,
  filterServiceQuizPool,
  maskServiceReferences,
} from '../serviceQuiz';
import { createDefaultServiceQuizStats } from '../storage';

describe('serviceQuiz generator & masking', () => {
  it('masks self-referencing service names and aliases cleanly across all catalog entries', () => {
    const checkNames = [
      'Amazon EMR',
      'AWS KMS',
      'Amazon MSK',
      'AWS Compute Savings Plans',
      'Amazon Aurora DSQL',
      'Amazon S3 Tables',
      'Amazon GuardDuty',
      'Amazon EventBridge Pipes',
    ];

    for (const name of checkNames) {
      const svc = AWS_SERVICES.find((s) => s.name === name)!;
      const maskedHint = maskServiceReferences(svc.useHint, svc);
      expect(maskedHint.length).toBeGreaterThan(20);
      expect(maskedHint).not.toMatch(/this AWS service service/i);
      const short = name.replace(/^(?:Amazon|AWS)\s+/i, '');
      expect(maskedHint.toLowerCase()).not.toContain(short.toLowerCase());
    }
  });

  it('builds 4 distinct options with exactly 1 correct answer from the same category', () => {
    const stats = createDefaultServiceQuizStats();
    const question = buildServiceQuizQuestion(
      AWS_SERVICES,
      { category: 'Storage', direction: 'use-case-to-service', pool: 'all' },
      stats,
      undefined,
      () => 0.25,
    );

    expect(question).not.toBeNull();
    expect(question!.options).toHaveLength(4);
    expect(question!.options.filter((o) => o.isCorrect)).toHaveLength(1);
    expect(new Set(question!.options.map((o) => o.service.name)).size).toBe(4);
    expect(question!.options.every((o) => o.service.category === 'Storage')).toBe(
      true,
    );
  });

  it('supports service-to-use-case direction and respects pool and seenNames filters', () => {
    const stats = createDefaultServiceQuizStats();
    const missedPool = filterServiceQuizPool(
      AWS_SERVICES,
      { category: 'all', direction: 'mixed', pool: 'missed' },
      [],
    );
    expect(missedPool).toHaveLength(0);
    expect(
      buildServiceQuizQuestion(
        AWS_SERVICES,
        { category: 'all', direction: 'mixed', pool: 'missed' },
        stats,
      ),
    ).toBeNull();

    const latestQuestion = buildServiceQuizQuestion(
      AWS_SERVICES,
      { category: 'all', direction: 'service-to-use-case', pool: 'latest' },
      stats,
      undefined,
      () => 0.4,
    );
    expect(latestQuestion).not.toBeNull();
    expect(latestQuestion!.target.isLatest).toBe(true);
    expect(latestQuestion!.direction).toBe('service-to-use-case');
    expect(latestQuestion!.promptTitle).toContain(latestQuestion!.target.name);
    expect(latestQuestion!.options).toHaveLength(4);
  });
});

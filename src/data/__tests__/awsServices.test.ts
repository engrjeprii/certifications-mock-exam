import { describe, expect, it } from 'vitest';
import {
  AWS_SERVICES,
  extractServicesForQuestion,
  extractServicesFromText,
  resolveHintsForQuestionServices,
} from '../awsServices';
import { VERIFIED_QUESTIONS } from '../questions';

describe('AWS service use-case hints catalog', () => {
  it('contains unique service names and non-empty hints on every entry', () => {
    const names = new Set(AWS_SERVICES.map((s) => s.name));
    expect(names.size).toBe(AWS_SERVICES.length);
    for (const svc of AWS_SERVICES) {
      expect(svc.useHint.trim().length).toBeGreaterThan(20);
      expect(svc.bestFor.trim().length).toBeGreaterThan(15);
    }
  });

  it('extracts latest 2024-2026 AWS services accurately from scenario text', () => {
    const sample =
      'Combine Amazon Aurora DSQL, S3 Tables, S3 Vectors, Bedrock AgentCore, Lambda Durable Functions, EKS Auto Mode, CloudFront VPC Origins, EventBridge Pipes, and ElastiCache for Valkey.';
    const names = extractServicesFromText(sample).map((s) => s.name);

    expect(names).toContain('Amazon Aurora DSQL');
    expect(names).toContain('Amazon S3 Tables');
    expect(names).toContain('Amazon S3 Vectors');
    expect(names).toContain('Amazon Bedrock AgentCore');
    expect(names).toContain('AWS Lambda Durable Functions');
    expect(names).toContain('Amazon EKS Auto Mode');
    expect(names).toContain('CloudFront VPC Origins');
    expect(names).toContain('Amazon EventBridge Pipes');
    expect(names).toContain('Amazon ElastiCache for Valkey');
  });

  it('never leaks explanation-only services before answer submission', () => {
    const sampleQuestion = {
      ...VERIFIED_QUESTIONS[0],
      scenario: 'An application sits behind an Application Load Balancer.',
      options: [
        { id: 'a', text: 'Option A' },
        { id: 'b', text: 'Option B' },
        { id: 'c', text: 'Option C' },
        { id: 'd', text: 'Option D' },
      ],
      awsServices: ['Amazon Bedrock Guardrails'],
      explanation: {
        ...VERIFIED_QUESTIONS[0].explanation,
        whyCorrect: 'Amazon Bedrock Guardrails filters PII.',
      },
    };

    const beforeSubmit = extractServicesForQuestion(sampleQuestion, false).map(
      (s) => s.name,
    );
    expect(beforeSubmit).toEqual(['Application Load Balancer (ALB)']);

    const afterSubmit = extractServicesForQuestion(sampleQuestion, true).map(
      (s) => s.name,
    );
    expect(afterSubmit).toContain('Amazon Bedrock Guardrails');
  });

  it('resolves at least one service hint for every verified question', () => {
    for (const q of VERIFIED_QUESTIONS) {
      const fromText = extractServicesForQuestion(q, true);
      const fromLabels = resolveHintsForQuestionServices(q.awsServices);
      expect(fromText.length).toBeGreaterThanOrEqual(1);
      expect(fromLabels.matched.length).toBeGreaterThanOrEqual(1);
    }
  });
});

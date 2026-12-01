import { describe, expect, it } from 'vitest';
import {
  ACRONYMS,
  extractAcronymsForQuestion,
  extractAcronymsFromText,
} from '../acronyms';
import { VERIFIED_QUESTIONS } from '../questions';

describe('AWS acronyms dictionary & extractor', () => {
  it('contains unique acronym keys and non-empty expansions', () => {
    const keys = new Set(ACRONYMS.map((a) => a.acronym));
    expect(keys.size).toBe(ACRONYMS.length);
    for (const entry of ACRONYMS) {
      expect(entry.expansion.trim().length).toBeGreaterThan(2);
    }
  });

  it('extracts pluralized, hyphenated, and mixed-case acronyms accurately without false positives', () => {
    const sample =
      'Multiple ALBs and VPCs use SCPs, SSE-KMS, SigV4, SaaS, NVMe, NoSQL, k-NN, and IdP over primary cost address shared.';
    const found = extractAcronymsFromText(sample).map((a) => a.acronym);

    expect(found).toEqual([
      'ALB',
      'IdP',
      'k-NN',
      'NoSQL',
      'NVMe',
      'SaaS',
      'SCP',
      'SigV4',
      'SSE-KMS',
      'VPC',
    ]);
    expect(found).not.toContain('IP');
    expect(found).not.toContain('RI');
    expect(found).not.toContain('OS');
    expect(found).not.toContain('HA');
    expect(found).not.toContain('DR');
  });

  it('never leaks explanation-only acronyms when includeExplanation is false', () => {
    const sampleQuestion = {
      ...VERIFIED_QUESTIONS[0],
      scenario: 'A company hosts a private web app behind an ALB.',
      options: [
        { id: 'a', text: 'Option one without acronym' },
        { id: 'b', text: 'Option two' },
        { id: 'c', text: 'Option three' },
        { id: 'd', text: 'Option four' },
      ],
      awsServices: ['Amazon Bedrock Guardrails', 'AWS WAF'],
      explanation: {
        ...VERIFIED_QUESTIONS[0].explanation,
        whyCorrect: 'Use WAF and GWLB.',
        serviceTakeaway: 'DDoS protection with SRT.',
      },
    };

    const beforeSubmit = extractAcronymsForQuestion(sampleQuestion, false).map(
      (a) => a.acronym,
    );
    expect(beforeSubmit).toEqual(['ALB']);

    const afterSubmit = extractAcronymsForQuestion(sampleQuestion, true).map(
      (a) => a.acronym,
    );
    expect(afterSubmit).toContain('WAF');
    expect(afterSubmit).toContain('GWLB');
    expect(afterSubmit).toContain('SRT');
  });

  it('extracts at least one acronym for every verified question', () => {
    for (const q of VERIFIED_QUESTIONS) {
      const found = extractAcronymsForQuestion(q, true);
      expect(found.length).toBeGreaterThanOrEqual(1);
    }
  });
});

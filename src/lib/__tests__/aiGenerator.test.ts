import { describe, expect, it, vi, beforeEach } from 'vitest';
import {
  generateQuestionsWithAi,
  parseJsonPayload,
  testAiConnection,
  validateGeneratedQuestions,
} from '../aiGenerator';
import { createDefaultAiSettings } from '../storage';

const SAMPLE_AI_JSON = {
  questions: [
    {
      domain: 3,
      selectCount: 1,
      isLatestAws: true,
      awsServices: ['Amazon S3 Tables', 'Amazon Athena'],
      scenario:
        'A data lake on Amazon S3 stores Apache Iceberg tables queried frequently by Amazon Athena, and small streaming commits are slowing down queries.',
      options: [
        { id: 'a', text: 'Use Amazon S3 Tables with automated table compaction and snapshot maintenance.' },
        { id: 'b', text: 'Move files to S3 Glacier Deep Archive.' },
        { id: 'c', text: 'Mount S3 via EBS gp3.' },
        { id: 'd', text: 'Use AWS Direct Connect for Athena queries.' },
      ],
      correctOptionIds: ['a'],
      explanation: {
        whyCorrect:
          'Amazon S3 Tables natively stores Apache Iceberg tables and automatically compacts small files and expires snapshots to sustain high query throughput.',
        optionBreakdown: {
          a: 'Correct. S3 Tables automates Iceberg compaction and cleanup natively.',
          b: 'Incorrect. Glacier Deep Archive is cold archive storage with 12-48h restore times.',
          c: 'Incorrect. EBS gp3 is block storage for EC2, not an Athena data lake.',
          d: 'Incorrect. Direct Connect links on-prem networks and does not compact S3 Iceberg files.',
        },
        examClues: ['Apache Iceberg tables', 'Small streaming commits slowing down Athena queries'],
        serviceTakeaway:
          'Amazon S3 Tables automates Iceberg table compaction and snapshot expiration directly inside S3.',
      },
    },
  ],
};

describe('aiGenerator', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('parseJsonPayload strips markdown fences and parses valid JSON', () => {
    const fenced = '```json\n{"questions": []}\n```';
    expect(parseJsonPayload(fenced)).toEqual({ questions: [] });
  });

  it('validateGeneratedQuestions validates schema and stamps source="ai"', () => {
    const validated = validateGeneratedQuestions(SAMPLE_AI_JSON);
    expect(validated).toHaveLength(1);
    expect(validated[0].source).toBe('ai');
    expect(validated[0].id).toMatch(/^ai-/);
    expect(validated[0].domain).toBe(3);
  });

  it('validateGeneratedQuestions rejects malformed payloads clearly', () => {
    expect(() => validateGeneratedQuestions({ questions: [] })).toThrow();
    expect(() =>
      validateGeneratedQuestions({
        questions: [
          {
            ...SAMPLE_AI_JSON.questions[0],
            correctOptionIds: ['missing'],
          },
        ],
      }),
    ).toThrow();
  });

  it('calls OpenAI Chat Completions endpoint when provider is openai', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        choices: [{ message: { content: JSON.stringify(SAMPLE_AI_JSON) } }],
      }),
    });
    vi.stubGlobal('fetch', fetchMock);

    const settings = {
      ...createDefaultAiSettings(),
      provider: 'openai' as const,
      apiKey: 'sk-openai-key',
      model: 'gpt-4o-mini',
    };

    const result = await generateQuestionsWithAi(settings, {
      domain: 3,
      topic: 'Amazon S3 Tables',
      count: 1,
      latestOnly: true,
    });

    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(fetchMock.mock.calls[0][0]).toBe('https://api.openai.com/v1/chat/completions');
    const sentBody = JSON.parse(fetchMock.mock.calls[0][1].body as string) as {
      messages: Array<{ role: string; content: string }>;
    };
    const systemMessage = sentBody.messages[0].content;
    expect(systemMessage).toMatch(/roughly equal length/i);
    expect(systemMessage).toMatch(/plausible, realistic AWS architecture/i);
    expect(result).toHaveLength(1);
    expect(result[0].source).toBe('ai');
  });

  it('maps 401 unauthorized errors to a clear invalid-key message', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: false,
        status: 401,
        text: async () => 'Incorrect API key',
      }),
    );

    const settings = {
      ...createDefaultAiSettings(),
      apiKey: 'sk-bad',
    };

    await expect(
      generateQuestionsWithAi(settings, {
        domain: 'all',
        topic: '',
        count: 1,
        latestOnly: true,
      }),
    ).rejects.toThrow(/API key/i);

    const testResult = await testAiConnection(settings);
    expect(testResult.ok).toBe(false);
    expect(testResult.message).toMatch(/API key/i);
  });
});

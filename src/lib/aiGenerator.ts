import { getDomainMap } from '../data/certifications';
import { AWS_SAA_C03_PACK } from '../data/certifications/awsSaaC03';
import type { CertificationPack } from '../types/certification';
import type { AiSettings, DomainId, Question } from '../types/question';

export const OPENAI_MODELS = ['gpt-4o-mini', 'gpt-4.1-mini', 'gpt-4.1'] as const;
export const GEMINI_MODELS = ['gemini-2.5-flash', 'gemini-2.5-pro'] as const;

export interface AiGenerationRequest {
  domain: DomainId | 'all';
  topic: string;
  count: 1 | 5;
  latestOnly: boolean;
}

export function parseJsonPayload(rawText: string): unknown {
  const trimmed = rawText.trim();
  const fencedMatch = trimmed.match(/^```(?:json)?\s*([\s\S]*?)\s*```$/i);
  const candidate = fencedMatch ? fencedMatch[1].trim() : trimmed;
  try {
    return JSON.parse(candidate);
  } catch {
    const firstBrace = candidate.indexOf('{');
    const lastBrace = candidate.lastIndexOf('}');
    if (firstBrace >= 0 && lastBrace > firstBrace) {
      return JSON.parse(candidate.slice(firstBrace, lastBrace + 1));
    }
    throw new Error('The AI response was not valid JSON. Try generating again.');
  }
}

export function validateGeneratedQuestions(
  raw: unknown,
  validDomainIds: number[] = [1, 2, 3, 4],
): Question[] {
  if (!raw || typeof raw !== 'object') {
    throw new Error('AI response is missing the top-level JSON object.');
  }

  const record = raw as { questions?: unknown };
  const list = Array.isArray(record.questions)
    ? record.questions
    : Array.isArray(raw)
      ? raw
      : null;

  if (!list || list.length === 0) {
    throw new Error('AI response returned an empty questions list.');
  }

  const now = Date.now();
  return list.map((item, idx) => {
    if (!item || typeof item !== 'object') {
      throw new Error(`Generated question #${idx + 1} is not an object.`);
    }
    const q = item as Record<string, unknown>;
    if (typeof q.domain !== 'number' || !validDomainIds.includes(q.domain)) {
      throw new Error(`Generated question #${idx + 1} has an invalid domain.`);
    }
    const selectCount = q.selectCount === 2 ? 2 : 1;
    if (typeof q.scenario !== 'string' || q.scenario.trim().length < 30) {
      throw new Error(`Generated question #${idx + 1} has an incomplete scenario.`);
    }
    if (!Array.isArray(q.options) || q.options.length < 4) {
      throw new Error(`Generated question #${idx + 1} must provide at least 4 options.`);
    }

    const options = q.options.map((opt, oIdx) => {
      if (!opt || typeof opt !== 'object') {
        throw new Error(`Question #${idx + 1} option #${oIdx + 1} is invalid.`);
      }
      const o = opt as Record<string, unknown>;
      if (typeof o.id !== 'string' || typeof o.text !== 'string' || !o.text.trim()) {
        throw new Error(`Question #${idx + 1} option #${oIdx + 1} needs id and text.`);
      }
      return { id: o.id.trim(), text: o.text.trim() };
    });

    const optionIds = new Set(options.map((o) => o.id));
    if (!Array.isArray(q.correctOptionIds) || q.correctOptionIds.length !== selectCount) {
      throw new Error(`Question #${idx + 1} correctOptionIds count does not match selectCount.`);
    }
    const correctOptionIds = q.correctOptionIds.map((id) => {
      if (typeof id !== 'string' || !optionIds.has(id)) {
        throw new Error(`Question #${idx + 1} references unknown correctOptionId.`);
      }
      return id;
    });

    const exp = q.explanation as Record<string, unknown> | undefined;
    if (!exp || typeof exp !== 'object') {
      throw new Error(`Question #${idx + 1} is missing its explanation object.`);
    }
    if (typeof exp.whyCorrect !== 'string' || !exp.whyCorrect.trim()) {
      throw new Error(`Question #${idx + 1} explanation is missing whyCorrect.`);
    }
    if (!exp.optionBreakdown || typeof exp.optionBreakdown !== 'object') {
      throw new Error(`Question #${idx + 1} explanation is missing optionBreakdown.`);
    }

    const rawBreakdown = exp.optionBreakdown as Record<string, unknown>;
    const optionBreakdown: Record<string, string> = {};
    for (const opt of options) {
      const note = rawBreakdown[opt.id];
      if (typeof note !== 'string' || !note.trim()) {
        throw new Error(`Question #${idx + 1} is missing explanation for option "${opt.id}".`);
      }
      optionBreakdown[opt.id] = note.trim();
    }

    const examClues = Array.isArray(exp.examClues)
      ? exp.examClues.filter((c): c is string => typeof c === 'string' && c.trim().length > 0)
      : [];
    const serviceTakeaway =
      typeof exp.serviceTakeaway === 'string' && exp.serviceTakeaway.trim().length > 0
        ? exp.serviceTakeaway.trim()
        : exp.whyCorrect.trim();

    const awsServices = Array.isArray(q.awsServices)
      ? q.awsServices.filter((s): s is string => typeof s === 'string' && s.trim().length > 0)
      : ['AWS Architecture'];

    return {
      id: `ai-${now}-${idx}-${Math.random().toString(36).slice(2, 6)}`,
      domain: q.domain,
      selectCount,
      isLatestAws: Boolean(q.isLatestAws),
      awsServices,
      scenario: q.scenario.trim(),
      options,
      correctOptionIds,
      explanation: {
        whyCorrect: exp.whyCorrect.trim(),
        optionBreakdown,
        examClues: examClues.length > 0 ? examClues : ['Match operational & architectural constraints'],
        serviceTakeaway,
      },
      source: 'ai',
      createdAt: new Date(now).toISOString(),
    };
  });
}

function buildSystemPrompt(certification: CertificationPack): string {
  const domainIdsSchema = certification.domains.map((d) => d.id).join('|');
  return [
    `You are an ${certification.aiPromptContext.roleDescription}.`,
    `Generate realistic scenario-based practice questions grounded in current ${certification.vendor} best practices and ${certification.aiPromptContext.latestHighlights}.`,
    certification.aiPromptContext.deprecatedRules,
    'Option balance rules (critical to avoid giveaways):',
    `- Make all 4 or 5 options use parallel phrasing and roughly equal length (~12-20 words each). Never make the correct option noticeably longer than distractors.`,
    '- State concrete configuration actions only inside options[].text; never include inline explanations, justifications, or benefit clauses ("so that...", "which eliminates...", "reducing cost by...") in any option text. Put all reasoning in explanation.',
    `- Make every distractor a plausible, realistic ${certification.vendor} architecture that fails on a specific constraint in the scenario rather than an obviously absurd anti-pattern.`,
    'Return strictly valid JSON matching this schema with a top-level "questions" array:',
    `{"questions":[{"domain":${domainIdsSchema},"selectCount":1|2,"isLatestAws":boolean,"awsServices":["..."],"scenario":"...","options":[{"id":"a","text":"..."},{"id":"b","text":"..."},{"id":"c","text":"..."},{"id":"d","text":"..."}],"correctOptionIds":["a"],"explanation":{"whyCorrect":"...","optionBreakdown":{"a":"...","b":"...","c":"...","d":"..."},"examClues":["...","..."],"serviceTakeaway":"..."}}]}`,
    'For selectCount=2 provide 5 options (a-e) and 2 correctOptionIds. Every option id must have a specific explanation in optionBreakdown.',
  ]
    .filter(Boolean)
    .join('\n');
}

function buildUserPrompt(
  req: AiGenerationRequest,
  certification: CertificationPack,
): string {
  const domainMap = getDomainMap(certification.domains);
  const weightSummary = certification.domains
    .map((d) => `${d.id}: ${d.shortName} ${Math.round(d.examWeight * 100)}%`)
    .join(', ');
  const domainLine =
    req.domain === 'all'
      ? `Distribute across ${certification.code} domains (${weightSummary}).`
      : `Focus strictly on Domain ${req.domain} (${domainMap[req.domain]?.fullName ?? ''}).`;
  const topicLine = req.topic.trim()
    ? `Center the scenario(s) on this service or topic: ${req.topic.trim()}.`
    : `Cover high-yield ${certification.code} architectural tradeoffs.`;
  const latestLine = req.latestOnly
    ? `Strongly prioritize ${certification.aiPromptContext.latestHighlights} and set isLatestAws: true.`
    : `Mix core ${certification.code} topics and recent ${certification.vendor} releases naturally.`;

  return `Generate ${req.count} ${certification.code} mock exam question(s).\n${domainLine}\n${topicLine}\n${latestLine}`;
}

function mapHttpError(status: number, body: string): Error {
  if (status === 401 || status === 403) {
    return new Error('Invalid or unauthorized API key. Check your key in AI Settings.');
  }
  if (status === 429) {
    return new Error('API rate limit or quota exceeded (429). Wait a moment or check your billing quota.');
  }
  const snippet = body.slice(0, 180).trim();
  return new Error(`AI provider returned HTTP ${status}${snippet ? `: ${snippet}` : ''}`);
}

async function callOpenAiCompatible(
  url: string,
  apiKey: string,
  model: string,
  messages: Array<{ role: 'system' | 'user'; content: string }>,
  maxTokens: number,
  useJsonFormat: boolean,
): Promise<string> {
  const payload: Record<string, unknown> = {
    model,
    messages,
    temperature: 0.7,
    max_tokens: maxTokens,
  };
  if (useJsonFormat) {
    payload.response_format = { type: 'json_object' };
  }

  let res: Response;
  try {
    res = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify(payload),
    });
  } catch (err) {
    throw new Error(
      `Network error reaching AI endpoint: ${err instanceof Error ? err.message : 'Check connection/CORS.'}`,
    );
  }

  if (!res.ok) {
    throw mapHttpError(res.status, await res.text().catch(() => ''));
  }

  const data = (await res.json()) as {
    choices?: Array<{ message?: { content?: string } }>;
  };
  const content = data.choices?.[0]?.message?.content;
  if (!content) {
    throw new Error('AI provider returned an empty completion.');
  }
  return content;
}

async function callGemini(
  apiKey: string,
  model: string,
  systemPrompt: string,
  userPrompt: string,
): Promise<string> {
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    model,
  )}:generateContent?key=${encodeURIComponent(apiKey)}`;

  let res: Response;
  try {
    res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: systemPrompt }] },
        contents: [{ role: 'user', parts: [{ text: userPrompt }] }],
        generationConfig: {
          temperature: 0.7,
          responseMimeType: 'application/json',
        },
      }),
    });
  } catch (err) {
    throw new Error(
      `Network error reaching Gemini API: ${err instanceof Error ? err.message : 'Check connection.'}`,
    );
  }

  if (!res.ok) {
    throw mapHttpError(res.status, await res.text().catch(() => ''));
  }

  const data = (await res.json()) as {
    candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
  };
  const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) {
    throw new Error('Gemini returned an empty response.');
  }
  return text;
}

function resolveOpenAiUrl(settings: AiSettings): string {
  if (settings.provider === 'openai') {
    return 'https://api.openai.com/v1/chat/completions';
  }
  const base = settings.customBaseUrl.trim().replace(/\/+$/, '');
  if (!base) {
    throw new Error('Custom endpoint URL is required in AI Settings.');
  }
  return base.endsWith('/chat/completions') ? base : `${base}/chat/completions`;
}

export async function generateQuestionsWithAi(
  settings: AiSettings,
  request: AiGenerationRequest,
  certification: CertificationPack = AWS_SAA_C03_PACK,
): Promise<Question[]> {
  const apiKey = settings.apiKey.trim();
  if (!apiKey) {
    throw new Error('Add your API key in AI Settings first.');
  }
  const model = settings.model.trim() || (settings.provider === 'gemini' ? 'gemini-2.5-flash' : 'gpt-4o-mini');
  const systemPrompt = buildSystemPrompt(certification);
  const userPrompt = buildUserPrompt(request, certification);

  const rawText =
    settings.provider === 'gemini'
      ? await callGemini(apiKey, model, systemPrompt, userPrompt)
      : await callOpenAiCompatible(
          resolveOpenAiUrl(settings),
          apiKey,
          model,
          [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: userPrompt },
          ],
          request.count === 5 ? 4096 : 1400,
          settings.provider === 'openai',
        );

  const parsed = parseJsonPayload(rawText);
  return validateGeneratedQuestions(
    parsed,
    certification.domains.map((d) => d.id),
  );
}

export async function testAiConnection(
  settings: AiSettings,
): Promise<{ ok: boolean; message: string }> {
  const apiKey = settings.apiKey.trim();
  if (!apiKey) {
    return { ok: false, message: 'Enter an API key first.' };
  }
  const model = settings.model.trim() || (settings.provider === 'gemini' ? 'gemini-2.5-flash' : 'gpt-4o-mini');

  try {
    if (settings.provider === 'gemini') {
      await callGemini(
        apiKey,
        model,
        'Respond with valid JSON: {"ok":true}',
        'Ping',
      );
    } else {
      await callOpenAiCompatible(
        resolveOpenAiUrl(settings),
        apiKey,
        model,
        [
          { role: 'system', content: 'Respond with valid JSON: {"ok":true}' },
          { role: 'user', content: 'Ping' },
        ],
        20,
        settings.provider === 'openai',
      );
    }
    return { ok: true, message: `Connected to ${model}.` };
  } catch (err) {
    return {
      ok: false,
      message: err instanceof Error ? err.message : 'Connection failed.',
    };
  }
}

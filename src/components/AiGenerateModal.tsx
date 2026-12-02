import { useState } from 'react';
import { Sparkles, X } from 'lucide-react';
import { generateQuestionsWithAi } from '../lib/aiGenerator';
import type { CertificationPack } from '../types/certification';
import type { AiSettings, DomainId, Question } from '../types/question';

interface AiGenerateModalProps {
  isOpen: boolean;
  certification: CertificationPack;
  settings: AiSettings;
  onOpenSettings: () => void;
  onGenerated: (questions: Question[]) => void;
  onClose: () => void;
}

export function AiGenerateModal({
  isOpen,
  certification,
  settings,
  onOpenSettings,
  onGenerated,
  onClose,
}: AiGenerateModalProps) {
  const [domain, setDomain] = useState<DomainId | 'all'>('all');
  const [topic, setTopic] = useState('');
  const [count, setCount] = useState<1 | 5>(1);
  const [latestOnly, setLatestOnly] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const hasKey = settings.apiKey.trim().length > 0;

  async function handleGenerate() {
    setLoading(true);
    setError('');
    try {
      const generated = await generateQuestionsWithAi(
        settings,
        {
          domain,
          topic,
          count,
          latestOnly,
        },
        certification,
      );
      onGenerated(generated);
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to generate questions.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      className="backdrop backdrop--center"
      role="dialog"
      aria-modal="true"
      aria-label="Generate AI questions"
    >
      <div className="modal-card">
        <div className="drawer-header">
          <div className="filter-group">
            <Sparkles size={17} aria-hidden="true" />
            <h2 className="section-heading">
              Generate fresh {certification.code} questions
            </h2>
          </div>
          <button
            type="button"
            className="btn icon-btn btn--ghost"
            onClick={onClose}
            aria-label="Close generator"
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>

        <div className="drawer-body">
          {!hasKey && (
            <div className="notice-box">
              <p className="explanation-prose">
                No API key configured yet. Add your OpenAI (or Gemini) API key in AI Settings to generate custom questions on demand.
              </p>
              <div style={{ marginTop: 'var(--space-xs)' }}>
                <button
                  type="button"
                  className="btn btn--primary"
                  onClick={() => {
                    onClose();
                    onOpenSettings();
                  }}
                >
                  <span>Open AI Settings</span>
                </button>
              </div>
            </div>
          )}

          <div className="field">
            <label className="control-label" htmlFor="gen-domain">
              Target domain
            </label>
            <select
              id="gen-domain"
              className="select-input"
              value={String(domain)}
              onChange={(e) => {
                const v = e.target.value;
                setDomain(v === 'all' ? 'all' : (Number(v) as DomainId));
              }}
            >
              <option value="all">All domains (exam-weighted)</option>
              {certification.domains.map((d) => (
                <option key={d.id} value={String(d.id)}>
                  Domain {d.id}: {d.fullName}
                </option>
              ))}
            </select>
          </div>

          <div className="field">
            <label className="control-label" htmlFor="gen-topic">
              Service or focus topic (optional)
            </label>
            <input
              id="gen-topic"
              type="text"
              className="text-input"
              placeholder={
                certification.aiPromptContext.topicSuggestions[0] ??
                'Enter a focus topic'
              }
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
            />
            <div className="pool-pills" style={{ marginTop: 'var(--space-2xs)' }}>
              {certification.aiPromptContext.topicSuggestions.map((item) => (
                <button
                  key={item}
                  type="button"
                  className={`pill-btn ${topic === item ? 'is-active' : ''}`}
                  onClick={() => setTopic(topic === item ? '' : item)}
                >
                  <span>{item}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="field">
            <span className="control-label">Batch size</span>
            <div className="filter-group">
              <button
                type="button"
                className={`pill-btn ${count === 1 ? 'is-active' : ''}`}
                onClick={() => setCount(1)}
              >
                <span className="measured">1</span>
                <span>question</span>
              </button>
              <button
                type="button"
                className={`pill-btn ${count === 5 ? 'is-active' : ''}`}
                onClick={() => setCount(5)}
              >
                <span className="measured">5</span>
                <span>questions</span>
              </button>
            </div>
          </div>

          <label className="filter-group" style={{ cursor: 'pointer' }}>
            <input
              type="checkbox"
              checked={latestOnly}
              onChange={(e) => setLatestOnly(e.target.checked)}
            />
            <span className="explanation-prose">
              Prioritize {certification.latestFeatureLabel} services and capabilities
            </span>
          </label>

          {loading && (
            <div className="skeleton-stack" aria-live="polite" aria-label="Generating questions">
              <div className="skeleton-line" style={{ width: '40%' }} />
              <div className="skeleton-line" style={{ width: '95%' }} />
              <div className="skeleton-line" style={{ width: '88%' }} />
              <div className="skeleton-line" style={{ width: '72%' }} />
            </div>
          )}

          {error && <div className="notice-box notice-box--error">{error}</div>}

          <div className="filter-row">
            <span className="control-label">
              Using {settings.provider === 'openai' ? 'OpenAI' : settings.provider} ({settings.model})
            </span>
            <button
              type="button"
              className="btn btn--primary"
              disabled={!hasKey || loading}
              onClick={handleGenerate}
            >
              <Sparkles size={15} aria-hidden="true" />
              <span>{loading ? 'Generating...' : `Generate ${count}`}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

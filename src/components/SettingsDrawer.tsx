import { useState } from 'react';
import { Eye, EyeOff, KeyRound, Trash2, X } from 'lucide-react';
import { GEMINI_MODELS, OPENAI_MODELS, testAiConnection } from '../lib/aiGenerator';
import type { AiProvider, AiSettings } from '../types/question';

interface SettingsDrawerProps {
  isOpen: boolean;
  settings: AiSettings;
  onSave: (next: AiSettings) => void;
  onClearKey: () => void;
  onClose: () => void;
}

export function SettingsDrawer({
  isOpen,
  settings,
  onSave,
  onClearKey,
  onClose,
}: SettingsDrawerProps) {
  const [draft, setDraft] = useState<AiSettings>(settings);
  const [showKey, setShowKey] = useState(false);
  const [testing, setTesting] = useState(false);
  const [status, setStatus] = useState<{ ok: boolean; message: string } | null>(null);

  if (!isOpen) return null;

  function handleProviderChange(provider: AiProvider) {
    const defaultModel =
      provider === 'openai'
        ? 'gpt-4o-mini'
        : provider === 'gemini'
          ? 'gemini-2.5-flash'
          : draft.model || 'gpt-4o-mini';
    setDraft({ ...draft, provider, model: defaultModel });
    setStatus(null);
  }

  async function handleTest() {
    setTesting(true);
    setStatus(null);
    const res = await testAiConnection(draft);
    setStatus(res);
    setTesting(false);
  }

  function handleSave() {
    onSave(draft);
    setStatus({ ok: true, message: 'Settings saved locally in your browser.' });
  }

  const presets =
    draft.provider === 'openai'
      ? OPENAI_MODELS
      : draft.provider === 'gemini'
        ? GEMINI_MODELS
        : [];

  return (
    <div
      className="backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="AI settings"
    >
      <div className="drawer">
        <div className="drawer-header">
          <div className="filter-group">
            <KeyRound size={17} aria-hidden="true" />
            <h2 className="section-heading">AI Generator Settings</h2>
          </div>
          <button
            type="button"
            className="btn icon-btn btn--ghost"
            onClick={onClose}
            aria-label="Close AI settings"
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>

        <div className="drawer-body">
          <div className="notice-box">
            Bring your own API key to generate unlimited custom practice questions on demand. Keys stay strictly in your browser localStorage and are sent only to your chosen provider.
          </div>

          <div className="field">
            <label className="control-label" htmlFor="ai-provider">
              Provider
            </label>
            <select
              id="ai-provider"
              className="select-input"
              value={draft.provider}
              onChange={(e) => handleProviderChange(e.target.value as AiProvider)}
            >
              <option value="openai">OpenAI (Default)</option>
              <option value="gemini">Google Gemini</option>
              <option value="custom">Custom OpenAI-compatible</option>
            </select>
          </div>

          {draft.provider === 'custom' && (
            <div className="field">
              <label className="control-label" htmlFor="ai-custom-url">
                Endpoint base URL
              </label>
              <input
                id="ai-custom-url"
                type="url"
                className="text-input"
                placeholder="https://api.example.com/v1"
                value={draft.customBaseUrl}
                onChange={(e) =>
                  setDraft({ ...draft, customBaseUrl: e.target.value })
                }
              />
            </div>
          )}

          <div className="field">
            <label className="control-label" htmlFor="ai-api-key">
              API key
            </label>
            <div className="field-row">
              <input
                id="ai-api-key"
                type={showKey ? 'text' : 'password'}
                className="text-input"
                placeholder={
                  draft.provider === 'openai'
                    ? 'sk-...'
                    : draft.provider === 'gemini'
                      ? 'AIza...'
                      : 'Bearer token'
                }
                value={draft.apiKey}
                onChange={(e) => setDraft({ ...draft, apiKey: e.target.value })}
              />
              <button
                type="button"
                className="btn icon-btn"
                onClick={() => setShowKey((prev) => !prev)}
                aria-label={showKey ? 'Hide API key' : 'Show API key'}
              >
                {showKey ? (
                  <EyeOff size={15} aria-hidden="true" />
                ) : (
                  <Eye size={15} aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          <div className="field">
            <label className="control-label" htmlFor="ai-model">
              Model
            </label>
            {presets.length > 0 && (
              <div className="pool-pills">
                {presets.map((m) => (
                  <button
                    key={m}
                    type="button"
                    className={`pill-btn ${draft.model === m ? 'is-active' : ''}`}
                    onClick={() => setDraft({ ...draft, model: m })}
                  >
                    <span>{m}</span>
                  </button>
                ))}
              </div>
            )}
            <input
              id="ai-model"
              type="text"
              className="text-input"
              value={draft.model}
              onChange={(e) => setDraft({ ...draft, model: e.target.value })}
            />
          </div>

          {status && (
            <div
              className={`notice-box ${
                status.ok ? 'notice-box--ok' : 'notice-box--error'
              }`}
            >
              {status.message}
            </div>
          )}

          <div className="filter-row">
            <button
              type="button"
              className="btn"
              disabled={testing || !draft.apiKey.trim()}
              onClick={handleTest}
            >
              <span>{testing ? 'Testing...' : 'Test key'}</span>
            </button>

            <div className="filter-group">
              {settings.apiKey && (
                <button
                  type="button"
                  className="btn btn--danger"
                  onClick={() => {
                    const cleared = { ...draft, apiKey: '' };
                    setDraft(cleared);
                    onClearKey();
                    setStatus({ ok: true, message: 'API key cleared.' });
                  }}
                >
                  <Trash2 size={15} aria-hidden="true" />
                  <span>Clear key</span>
                </button>
              )}
              <button
                type="button"
                className="btn btn--primary"
                onClick={handleSave}
              >
                <span>Save settings</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

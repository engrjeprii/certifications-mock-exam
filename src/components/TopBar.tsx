import {
  BarChart3,
  BookOpen,
  ChevronDown,
  Clock,
  Cloud,
  KeyRound,
  Layers,
} from 'lucide-react';
import type { CertificationPack } from '../types/certification';
import type { AiSettings, StudyMode, UserProgress } from '../types/question';

interface TopBarProps {
  certification: CertificationPack;
  mode: StudyMode;
  onModeChange: (mode: StudyMode) => void;
  progress: UserProgress;
  aiSettings: AiSettings;
  onOpenCertSwitcher: () => void;
  onOpenGlossary: () => void;
  onOpenProgress: () => void;
  onOpenSettings: () => void;
}

export function TopBar({
  certification,
  mode,
  onModeChange,
  progress,
  aiSettings,
  onOpenCertSwitcher,
  onOpenGlossary,
  onOpenProgress,
  onOpenSettings,
}: TopBarProps) {
  const pct =
    progress.totalAttempted > 0
      ? Math.round((progress.totalCorrect / progress.totalAttempted) * 100)
      : 0;
  const hasKey = aiSettings.apiKey.trim().length > 0;
  const providerLabel =
    aiSettings.provider === 'openai'
      ? 'OpenAI'
      : aiSettings.provider === 'gemini'
        ? 'Gemini'
        : 'Custom AI';
  const supportsServiceQuiz = certification.services.length >= 4;

  return (
    <header className="topbar">
      <div className="app-container topbar-inner">
        <div className="topbar-brand">
          <span className="wordmark">CertDrill</span>
          <button
            type="button"
            className="btn cert-switch-btn"
            onClick={onOpenCertSwitcher}
            aria-label="Switch certification"
          >
            <span className="chip chip--cool">{certification.vendor}</span>
            <span>{certification.code}</span>
            <ChevronDown size={14} aria-hidden="true" />
          </button>
        </div>

        <div className="topbar-actions">
          <nav className="segmented" aria-label="Study mode">
            <button
              type="button"
              className={`seg-btn ${mode === 'study' ? 'is-active' : ''}`}
              onClick={() => onModeChange('study')}
            >
              <Layers size={15} aria-hidden="true" />
              <span>Study</span>
            </button>
            {supportsServiceQuiz && (
              <button
                type="button"
                className={`seg-btn ${mode === 'services' ? 'is-active' : ''}`}
                onClick={() => onModeChange('services')}
              >
                <Cloud size={15} aria-hidden="true" />
                <span>Services quiz</span>
              </button>
            )}
            <button
              type="button"
              className={`seg-btn ${mode === 'timed' ? 'is-active' : ''}`}
              onClick={() => onModeChange('timed')}
            >
              <Clock size={15} aria-hidden="true" />
              <span>Timed set</span>
            </button>
          </nav>

          <div className="score-readout" aria-label="Overall accuracy">
            <span>Score</span>
            <span className="measured">
              {progress.totalCorrect}/{progress.totalAttempted} ({pct}%)
            </span>
          </div>

          <button type="button" className="btn" onClick={onOpenGlossary}>
            <BookOpen size={15} aria-hidden="true" />
            <span>Glossary</span>
          </button>

          <button type="button" className="btn" onClick={onOpenProgress}>
            <BarChart3 size={15} aria-hidden="true" />
            <span>Progress</span>
          </button>

          <button
            type="button"
            className={`btn ${hasKey ? 'btn--cool' : ''}`}
            onClick={onOpenSettings}
          >
            <KeyRound size={15} aria-hidden="true" />
            <span>{hasKey ? `${providerLabel} ready` : 'AI Settings'}</span>
          </button>
        </div>
      </div>
    </header>
  );
}

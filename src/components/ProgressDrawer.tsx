import { useState } from 'react';
import { BarChart3, RotateCcw, Trash2, X } from 'lucide-react';
import type { CertificationPack } from '../types/certification';
import type { DomainId, UserProgress } from '../types/question';

interface ProgressDrawerProps {
  isOpen: boolean;
  certification: CertificationPack;
  progress: UserProgress;
  onDrillDomain: (domain: DomainId) => void;
  onDrillMissedServices: () => void;
  onResetProgress: () => void;
  onClearAiBank: () => void;
  onClose: () => void;
}

export function ProgressDrawer({
  isOpen,
  certification,
  progress,
  onDrillDomain,
  onDrillMissedServices,
  onResetProgress,
  onClearAiBank,
  onClose,
}: ProgressDrawerProps) {
  const [confirmReset, setConfirmReset] = useState(false);

  if (!isOpen) return null;

  const overallPct =
    progress.totalAttempted > 0
      ? Math.round((progress.totalCorrect / progress.totalAttempted) * 100)
      : 0;

  return (
    <div
      className="backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Study progress"
    >
      <div className="drawer">
        <div className="drawer-header">
          <div className="filter-group">
            <BarChart3 size={17} aria-hidden="true" />
            <h2 className="section-heading">Domain readiness</h2>
          </div>
          <button
            type="button"
            className="btn icon-btn btn--ghost"
            onClick={() => {
              setConfirmReset(false);
              onClose();
            }}
            aria-label="Close progress drawer"
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>

        <div className="drawer-body">
          <div className="panel">
            <div className="panel-header">
              <span>Overall accuracy</span>
              <span className="measured">
                {progress.totalCorrect}/{progress.totalAttempted} ({overallPct}%)
              </span>
            </div>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Domain</th>
                  <th className="num">Score</th>
                  <th className="num">Acc.</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {certification.domains.map((d) => {
                  const st = progress.domainStats[d.id] ?? {
                    attempted: 0,
                    correct: 0,
                  };
                  const pct =
                    st.attempted > 0
                      ? `${Math.round((st.correct / st.attempted) * 100)}%`
                      : '0%';
                  return (
                    <tr key={d.id}>
                      <td>
                        D{d.id} {d.shortName}
                      </td>
                      <td className="num">
                        {st.correct}/{st.attempted}
                      </td>
                      <td className="num">{pct}</td>
                      <td style={{ textAlign: 'right' }}>
                        <button
                          type="button"
                          className="btn btn--ghost"
                          onClick={() => {
                            onDrillDomain(d.id);
                            onClose();
                          }}
                        >
                          Drill
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="notice-box">
            <div className="filter-row">
              <span>Missed queue</span>
              <span className="measured">{progress.missedIds.length}</span>
            </div>
            <div className="filter-row">
              <span>Bookmarked</span>
              <span className="measured">{progress.bookmarkedIds.length}</span>
            </div>
            <div className="filter-row">
              <span>Saved AI questions</span>
              <span className="measured">{progress.aiQuestions.length}</span>
            </div>
            <div className="filter-row">
              <span>Services quiz</span>
              <span className="measured">
                {progress.serviceQuiz.correct}/{progress.serviceQuiz.attempted}
              </span>
            </div>
            <div className="filter-row">
              <span>Missed services</span>
              <span className="measured">
                {progress.serviceQuiz.missedNames.length}
              </span>
            </div>
            {progress.serviceQuiz.missedNames.length > 0 && (
              <div style={{ marginTop: 'var(--space-xs)' }}>
                <button
                  type="button"
                  className="btn"
                  onClick={() => {
                    onDrillMissedServices();
                    onClose();
                  }}
                >
                  <span>Drill missed services</span>
                </button>
              </div>
            )}
          </div>

          <div className="field">
            {!confirmReset ? (
              <button
                type="button"
                className="btn"
                onClick={() => setConfirmReset(true)}
              >
                <RotateCcw size={15} aria-hidden="true" />
                <span>Reset study progress</span>
              </button>
            ) : (
              <div className="notice-box notice-box--error">
                <p className="explanation-prose">
                  Clear accuracy stats, missed queue, and bookmarks? Your API key and saved AI questions will stay intact.
                </p>
                <div className="filter-group" style={{ marginTop: 'var(--space-xs)' }}>
                  <button
                    type="button"
                    className="btn btn--danger"
                    onClick={() => {
                      onResetProgress();
                      setConfirmReset(false);
                    }}
                  >
                    <span>Confirm reset</span>
                  </button>
                  <button
                    type="button"
                    className="btn"
                    onClick={() => setConfirmReset(false)}
                  >
                    <span>Cancel</span>
                  </button>
                </div>
              </div>
            )}

            {progress.aiQuestions.length > 0 && (
              <button
                type="button"
                className="btn btn--danger"
                onClick={onClearAiBank}
              >
                <Trash2 size={15} aria-hidden="true" />
                <span>Clear saved AI questions</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

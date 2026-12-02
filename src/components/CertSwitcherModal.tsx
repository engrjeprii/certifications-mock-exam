import { Award, Check, Layers, X } from 'lucide-react';
import { loadProgress } from '../lib/storage';
import type { CertificationPack } from '../types/certification';
import type { UserProgress } from '../types/question';

interface CertSwitcherModalProps {
  isOpen: boolean;
  certifications: CertificationPack[];
  activeCertId: string;
  activeProgress: UserProgress;
  onSelectCert: (certId: string) => void;
  onClose: () => void;
}

export function CertSwitcherModal({
  isOpen,
  certifications,
  activeCertId,
  activeProgress,
  onSelectCert,
  onClose,
}: CertSwitcherModalProps) {
  if (!isOpen) return null;

  return (
    <div
      className="backdrop backdrop--center"
      role="dialog"
      aria-modal="true"
      aria-label="Select certification"
    >
      <div className="modal-card">
        <div className="drawer-header">
          <div className="filter-group">
            <Award size={17} aria-hidden="true" />
            <h2 className="section-heading">Select certification track</h2>
          </div>
          <button
            type="button"
            className="btn icon-btn btn--ghost"
            onClick={onClose}
            aria-label="Close certification switcher"
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>

        <div className="drawer-body">
          <div className="options-list">
            {certifications.map((pack) => {
              const isCurrent = pack.id === activeCertId;
              const stats = isCurrent
                ? activeProgress
                : loadProgress(pack.id, pack.domains);
              const pct =
                stats.totalAttempted > 0
                  ? Math.round((stats.totalCorrect / stats.totalAttempted) * 100)
                  : null;

              return (
                <div
                  key={pack.id}
                  className={`cert-item ${isCurrent ? 'is-active' : ''}`}
                >
                  <div className="filter-row">
                    <div className="meta-chips">
                      <span className="chip chip--cool">{pack.vendor}</span>
                      <span className="chip">{pack.code}</span>
                      <span className="measured control-label">
                        {pack.questions.length} verified
                      </span>
                    </div>
                    <button
                      type="button"
                      className={`btn ${isCurrent ? 'btn--cool' : 'btn--primary'}`}
                      onClick={() => {
                        onSelectCert(pack.id);
                        onClose();
                      }}
                    >
                      {isCurrent && <Check size={14} aria-hidden="true" />}
                      <span>{isCurrent ? 'Active' : 'Select'}</span>
                    </button>
                  </div>

                  <strong className="cert-item-title">{pack.title}</strong>
                  <p className="acronym-note">{pack.description}</p>

                  <div className="filter-row">
                    <span className="control-label">
                      {pack.domains.length} domains, pass {pack.passingScorePct}%
                    </span>
                    <span className="measured control-label">
                      {pct === null
                        ? 'Not started'
                        : `${stats.totalCorrect}/${stats.totalAttempted} (${pct}%)`}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="notice-box">
            <div className="filter-group">
              <Layers size={15} aria-hidden="true" />
              <span className="section-heading">Adding future certifications</span>
            </div>
            <p className="explanation-prose" style={{ marginTop: 'var(--space-2xs)' }}>
              Each certification lives as a self-contained pack in src/data/certifications/ with its own domains, questions, acronyms, services, and isolated localStorage progress.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

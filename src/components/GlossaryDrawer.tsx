import { useMemo, useState } from 'react';
import { BookOpen, Search, X } from 'lucide-react';
import { ACRONYMS, extractAcronymsForQuestion } from '../data/acronyms';
import type { Question } from '../types/question';

interface GlossaryDrawerProps {
  isOpen: boolean;
  currentQuestion: Question | null;
  isSubmitted: boolean;
  onClose: () => void;
}

export function GlossaryDrawer({
  isOpen,
  currentQuestion,
  isSubmitted,
  onClose,
}: GlossaryDrawerProps) {
  const [query, setQuery] = useState('');
  const [scope, setScope] = useState<'all' | 'current'>('all');

  const currentQuestionAcronyms = useMemo(() => {
    if (!currentQuestion) return [];
    return extractAcronymsForQuestion(currentQuestion, isSubmitted);
  }, [currentQuestion, isSubmitted]);

  const effectiveScope =
    scope === 'current' && currentQuestion ? 'current' : 'all';

  const filteredEntries = useMemo(() => {
    const base =
      effectiveScope === 'current' ? currentQuestionAcronyms : ACRONYMS;
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return base;
    return base.filter(
      (entry) =>
        entry.acronym.toLowerCase().includes(trimmed) ||
        entry.expansion.toLowerCase().includes(trimmed) ||
        entry.category.toLowerCase().includes(trimmed) ||
        (entry.note?.toLowerCase().includes(trimmed) ?? false),
    );
  }, [effectiveScope, currentQuestionAcronyms, query]);

  if (!isOpen) return null;

  return (
    <div
      className="backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="AWS acronym glossary"
    >
      <div className="drawer">
        <div className="drawer-header">
          <div className="filter-group">
            <BookOpen size={17} aria-hidden="true" />
            <h2 className="section-heading">AWS Acronym Glossary</h2>
          </div>
          <button
            type="button"
            className="btn icon-btn btn--ghost"
            onClick={onClose}
            aria-label="Close glossary"
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>

        <div className="drawer-body">
          <div className="field">
            <label className="control-label" htmlFor="glossary-search">
              Search acronym or meaning
            </label>
            <div className="field-row">
              <Search size={15} aria-hidden="true" />
              <input
                id="glossary-search"
                type="search"
                className="text-input"
                placeholder="Search OAC, DSQL, MRSC, VPC..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
          </div>

          <div className="pool-pills" role="group" aria-label="Glossary scope">
            <button
              type="button"
              className={`pill-btn ${effectiveScope === 'all' ? 'is-active' : ''}`}
              onClick={() => setScope('all')}
            >
              <span>All acronyms</span>
              <span className="pill-count">{ACRONYMS.length}</span>
            </button>
            {currentQuestion && (
              <button
                type="button"
                className={`pill-btn ${
                  effectiveScope === 'current' ? 'is-active' : ''
                }`}
                onClick={() => setScope('current')}
              >
                <span>In current question</span>
                <span className="pill-count">
                  {currentQuestionAcronyms.length}
                </span>
              </button>
            )}
          </div>

          {filteredEntries.length === 0 ? (
            <div className="notice-box">
              No matching acronyms found. Clear the search box to browse all{' '}
              {ACRONYMS.length} terms.
            </div>
          ) : (
            <div className="glossary-list">
              {filteredEntries.map((entry) => (
                <div key={entry.acronym} className="acronym-item">
                  <div className="filter-row">
                    <strong className="acronym-term">{entry.acronym}</strong>
                    <span className="chip">{entry.category}</span>
                  </div>
                  <p className="acronym-expansion">{entry.expansion}</p>
                  {entry.note && <p className="acronym-note">{entry.note}</p>}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

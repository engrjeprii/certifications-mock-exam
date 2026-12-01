import { useMemo, useState } from 'react';
import { BookOpen, Cloud, Search, X } from 'lucide-react';
import { ACRONYMS, extractAcronymsForQuestion } from '../data/acronyms';
import { AWS_SERVICES, extractServicesForQuestion } from '../data/awsServices';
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
  const [tab, setTab] = useState<'acronyms' | 'services'>('acronyms');
  const [query, setQuery] = useState('');
  const [scope, setScope] = useState<'all' | 'current'>('all');

  const currentQuestionAcronyms = useMemo(() => {
    if (!currentQuestion) return [];
    return extractAcronymsForQuestion(currentQuestion, isSubmitted);
  }, [currentQuestion, isSubmitted]);

  const currentQuestionServices = useMemo(() => {
    if (!currentQuestion) return [];
    return extractServicesForQuestion(currentQuestion, isSubmitted);
  }, [currentQuestion, isSubmitted]);

  const effectiveScope =
    scope === 'current' && currentQuestion ? 'current' : 'all';

  const filteredAcronyms = useMemo(() => {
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

  const filteredServices = useMemo(() => {
    const base =
      effectiveScope === 'current' ? currentQuestionServices : AWS_SERVICES;
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return base;
    return base.filter(
      (svc) =>
        svc.name.toLowerCase().includes(trimmed) ||
        svc.category.toLowerCase().includes(trimmed) ||
        svc.useHint.toLowerCase().includes(trimmed) ||
        svc.bestFor.toLowerCase().includes(trimmed) ||
        (svc.aliases?.some((a) => a.toLowerCase().includes(trimmed)) ?? false),
    );
  }, [effectiveScope, currentQuestionServices, query]);

  if (!isOpen) return null;

  const totalCount =
    tab === 'acronyms' ? ACRONYMS.length : AWS_SERVICES.length;
  const currentCount =
    tab === 'acronyms'
      ? currentQuestionAcronyms.length
      : currentQuestionServices.length;
  const shownCount =
    tab === 'acronyms' ? filteredAcronyms.length : filteredServices.length;

  return (
    <div
      className="backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Study glossary"
    >
      <div className="drawer">
        <div className="drawer-header">
          <div className="filter-group">
            <BookOpen size={17} aria-hidden="true" />
            <h2 className="section-heading">Study Glossary</h2>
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
          <div className="segmented" role="tablist" aria-label="Glossary section">
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'acronyms'}
              className={`seg-btn ${tab === 'acronyms' ? 'is-active' : ''}`}
              onClick={() => setTab('acronyms')}
            >
              <BookOpen size={14} aria-hidden="true" />
              <span>Acronyms</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'services'}
              className={`seg-btn ${tab === 'services' ? 'is-active' : ''}`}
              onClick={() => setTab('services')}
            >
              <Cloud size={14} aria-hidden="true" />
              <span>AWS Services</span>
            </button>
          </div>

          <div className="field">
            <label className="control-label" htmlFor="glossary-search">
              {tab === 'acronyms'
                ? 'Search acronym or meaning'
                : 'Search service or use case'}
            </label>
            <div className="field-row">
              <Search size={15} aria-hidden="true" />
              <input
                id="glossary-search"
                type="search"
                className="text-input"
                placeholder={
                  tab === 'acronyms'
                    ? 'Search OAC, DSQL, MRSC, VPC...'
                    : 'Search Aurora DSQL, S3 Tables, caching, DR...'
                }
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
              <span>{tab === 'acronyms' ? 'All acronyms' : 'All services'}</span>
              <span className="pill-count">{totalCount}</span>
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
                <span className="pill-count">{currentCount}</span>
              </button>
            )}
          </div>

          {shownCount === 0 ? (
            <div className="notice-box">
              No matching entries found. Clear the search box to browse all{' '}
              {totalCount} items.
            </div>
          ) : tab === 'acronyms' ? (
            <div className="glossary-list">
              {filteredAcronyms.map((entry) => (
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
          ) : (
            <div className="glossary-list">
              {filteredServices.map((svc) => (
                <div key={svc.name} className="acronym-item">
                  <div className="filter-row">
                    <strong className="acronym-term">{svc.name}</strong>
                    <div className="filter-group">
                      {svc.isLatest && (
                        <span className="chip chip--cool">Latest AWS</span>
                      )}
                      <span className="chip">{svc.category}</span>
                    </div>
                  </div>
                  <p className="acronym-expansion">{svc.useHint}</p>
                  <p className="service-bestfor">Best for: {svc.bestFor}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

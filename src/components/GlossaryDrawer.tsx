import { useMemo, useState } from 'react';
import { BookOpen, Cloud, Search, X } from 'lucide-react';
import { extractAcronymsForQuestion } from '../data/acronyms';
import { extractServicesForQuestion } from '../data/awsServices';
import type { CertificationPack } from '../types/certification';
import type { Question } from '../types/question';

interface GlossaryDrawerProps {
  isOpen: boolean;
  certification: CertificationPack;
  currentQuestion: Question | null;
  isSubmitted: boolean;
  onClose: () => void;
}

export function GlossaryDrawer({
  isOpen,
  certification,
  currentQuestion,
  isSubmitted,
  onClose,
}: GlossaryDrawerProps) {
  const [tab, setTab] = useState<'acronyms' | 'services'>('acronyms');
  const [query, setQuery] = useState('');
  const [scope, setScope] = useState<'all' | 'current'>('all');

  const hasServices = certification.services.length > 0;
  const activeTab = tab === 'services' && hasServices ? 'services' : 'acronyms';

  const currentQuestionAcronyms = useMemo(() => {
    if (!currentQuestion) return [];
    return extractAcronymsForQuestion(
      currentQuestion,
      isSubmitted,
      certification.acronyms,
    );
  }, [currentQuestion, isSubmitted, certification.acronyms]);

  const currentQuestionServices = useMemo(() => {
    if (!currentQuestion) return [];
    return extractServicesForQuestion(
      currentQuestion,
      isSubmitted,
      certification.services,
    );
  }, [currentQuestion, isSubmitted, certification.services]);

  const effectiveScope =
    scope === 'current' && currentQuestion ? 'current' : 'all';

  const filteredAcronyms = useMemo(() => {
    const base =
      effectiveScope === 'current'
        ? currentQuestionAcronyms
        : certification.acronyms;
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return base;
    return base.filter(
      (entry) =>
        entry.acronym.toLowerCase().includes(trimmed) ||
        entry.expansion.toLowerCase().includes(trimmed) ||
        entry.category.toLowerCase().includes(trimmed) ||
        (entry.note?.toLowerCase().includes(trimmed) ?? false),
    );
  }, [
    effectiveScope,
    currentQuestionAcronyms,
    certification.acronyms,
    query,
  ]);

  const filteredServices = useMemo(() => {
    const base =
      effectiveScope === 'current'
        ? currentQuestionServices
        : certification.services;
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
  }, [
    effectiveScope,
    currentQuestionServices,
    certification.services,
    query,
  ]);

  if (!isOpen) return null;

  const totalCount =
    activeTab === 'acronyms'
      ? certification.acronyms.length
      : certification.services.length;
  const currentCount =
    activeTab === 'acronyms'
      ? currentQuestionAcronyms.length
      : currentQuestionServices.length;
  const shownCount =
    activeTab === 'acronyms'
      ? filteredAcronyms.length
      : filteredServices.length;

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
          {hasServices && (
            <div
              className="segmented"
              role="tablist"
              aria-label="Glossary section"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'acronyms'}
                className={`seg-btn ${activeTab === 'acronyms' ? 'is-active' : ''}`}
                onClick={() => setTab('acronyms')}
              >
                <BookOpen size={14} aria-hidden="true" />
                <span>Acronyms</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'services'}
                className={`seg-btn ${activeTab === 'services' ? 'is-active' : ''}`}
                onClick={() => setTab('services')}
              >
                <Cloud size={14} aria-hidden="true" />
                <span>{certification.vendor} Services</span>
              </button>
            </div>
          )}

          <div className="field">
            <label className="control-label" htmlFor="glossary-search">
              {activeTab === 'acronyms'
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
                  activeTab === 'acronyms'
                    ? 'Search acronyms and meanings...'
                    : 'Search services, categories, or use cases...'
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
              <span>
                {activeTab === 'acronyms' ? 'All acronyms' : 'All services'}
              </span>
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
          ) : activeTab === 'acronyms' ? (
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
                        <span className="chip chip--cool">
                          {certification.latestFeatureLabel}
                        </span>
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

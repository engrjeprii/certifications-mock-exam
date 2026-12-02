import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  SkipForward,
  X,
  XCircle,
} from 'lucide-react';
import type { AwsServiceCategory } from '../data/awsServices';
import {
  buildServiceQuizQuestion,
  type ServiceQuizDirection,
  type ServiceQuizFilters,
  type ServiceQuizPool,
  type ServiceQuizQuestion,
} from '../lib/serviceQuiz';
import type { CertificationPack } from '../types/certification';
import type { UserProgress } from '../types/question';

interface ServiceQuizViewProps {
  certification: CertificationPack;
  progress: UserProgress;
  isModalOpen: boolean;
  initialPool?: ServiceQuizPool;
  onRecordAnswer: (serviceName: string, isCorrect: boolean) => void;
}

export function ServiceQuizView({
  certification,
  progress,
  isModalOpen,
  initialPool = 'all',
  onRecordAnswer,
}: ServiceQuizViewProps) {
  const [filters, setFilters] = useState<ServiceQuizFilters>({
    category: 'all',
    direction: 'mixed',
    pool: initialPool,
  });

  const [question, setQuestion] = useState<ServiceQuizQuestion | null>(() =>
    buildServiceQuizQuestion(
      certification.services,
      { category: 'all', direction: 'mixed', pool: initialPool },
      progress.serviceQuiz,
    ),
  );
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  const poolCounts = useMemo(() => {
    const byCat =
      filters.category === 'all'
        ? certification.services
        : certification.services.filter((s) => s.category === filters.category);
    const missedSet = new Set(progress.serviceQuiz.missedNames);
    return {
      all: byCat.length,
      latest: byCat.filter((s) => s.isLatest).length,
      missed: byCat.filter((s) => missedSet.has(s.name)).length,
    };
  }, [certification.services, filters.category, progress.serviceQuiz.missedNames]);

  const drawNext = useCallback(
    (nextFilters: ServiceQuizFilters, excludeName?: string) => {
      const next = buildServiceQuizQuestion(
        certification.services,
        nextFilters,
        progress.serviceQuiz,
        excludeName,
      );
      setQuestion(next);
      setSelectedId(null);
      setIsSubmitted(false);
      setIsCorrect(false);
    },
    [certification.services, progress.serviceQuiz],
  );

  useEffect(() => {
    if (initialPool !== filters.pool) {
      const nextFilters = { ...filters, pool: initialPool };
      setFilters(nextFilters);
      drawNext(nextFilters, question?.target.name);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialPool]);

  const handleFilterChange = useCallback(
    (nextFilters: ServiceQuizFilters) => {
      setFilters(nextFilters);
      drawNext(nextFilters, question?.target.name);
    },
    [drawNext, question?.target.name],
  );

  const handleCheck = useCallback(() => {
    if (!question || !selectedId || isSubmitted) return;
    const picked = question.options.find((o) => o.id === selectedId);
    if (!picked) return;
    const correct = picked.isCorrect;
    setIsCorrect(correct);
    setIsSubmitted(true);
    onRecordAnswer(question.target.name, correct);
  }, [question, selectedId, isSubmitted, onRecordAnswer]);

  const handleNext = useCallback(() => {
    drawNext(filters, question?.target.name);
  }, [drawNext, filters, question?.target.name]);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (isModalOpen || !question) return;
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }

      if (event.key >= '1' && event.key <= '4') {
        const option = question.options[Number(event.key) - 1];
        if (option && !isSubmitted) {
          event.preventDefault();
          setSelectedId(option.id);
        }
        return;
      }

      if (event.key === 'Enter') {
        if (isSubmitted) {
          event.preventDefault();
          handleNext();
        } else if (selectedId) {
          event.preventDefault();
          handleCheck();
        }
      }
    }

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isModalOpen, question, isSubmitted, selectedId, handleCheck, handleNext]);

  const sqStats = progress.serviceQuiz;
  const sqPct =
    sqStats.attempted > 0
      ? Math.round((sqStats.correct / sqStats.attempted) * 100)
      : 0;

  const selectedOption = question?.options.find((o) => o.id === selectedId);
  const correctOption = question?.options.find((o) => o.isCorrect);

  return (
    <>
      <section className="filter-panel" aria-label="Services quiz filters">
        <div className="filter-row">
          <div className="filter-group">
            <label className="control-label" htmlFor="svc-category-filter">
              Category
            </label>
            <select
              id="svc-category-filter"
              className="select-input"
              value={filters.category}
              onChange={(e) =>
                handleFilterChange({
                  ...filters,
                  category: e.target.value as AwsServiceCategory | 'all',
                })
              }
            >
              <option value="all">All categories</option>
              {certification.serviceCategories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>

            <label className="control-label" htmlFor="svc-direction-filter">
              Direction
            </label>
            <select
              id="svc-direction-filter"
              className="select-input"
              value={filters.direction}
              onChange={(e) =>
                handleFilterChange({
                  ...filters,
                  direction: e.target.value as ServiceQuizDirection,
                })
              }
            >
              <option value="mixed">Mixed directions</option>
              <option value="use-case-to-service">Use case to service</option>
              <option value="service-to-use-case">Service to use case</option>
            </select>
          </div>

          <div className="filter-group">
            <div className="score-readout" aria-label="Services quiz accuracy">
              <span>Services</span>
              <span className="measured">
                {sqStats.correct}/{sqStats.attempted} ({sqPct}%)
              </span>
            </div>
            <div className="score-readout" aria-label="Current streak">
              <span>Streak</span>
              <span className="measured">{sqStats.streak}</span>
            </div>
          </div>
        </div>

        <div className="pool-pills" role="group" aria-label="Services pool">
          {(
            [
              { id: 'all', label: 'All services' },
              { id: 'latest', label: certification.latestFeatureLabel },
              { id: 'missed', label: 'Missed' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              className={`pill-btn ${filters.pool === item.id ? 'is-active' : ''}`}
              onClick={() =>
                handleFilterChange({ ...filters, pool: item.id })
              }
            >
              <span>{item.label}</span>
              <span className="pill-count">{poolCounts[item.id]}</span>
            </button>
          ))}
        </div>
      </section>

      {question ? (
        <article className="panel" aria-label="AWS service functionality question">
          <div className="panel-header">
            <div className="meta-chips">
              <span className="chip">{question.target.category}</span>
              <span className="chip">
                {question.direction === 'use-case-to-service'
                  ? 'Identify service'
                  : 'Identify functionality'}
              </span>
              {question.target.isLatest && (
                <span className="chip chip--cool">
                  {certification.latestFeatureLabel}
                </span>
              )}
            </div>
          </div>

          <div className="question-body">
            <h2 className="section-heading">{question.promptTitle}</h2>
            <p className="scenario-text">{question.promptDetail}</p>
            {question.promptBestFor && (
              <p className="service-bestfor">
                Best for: {question.promptBestFor}
              </p>
            )}

            <div className="options-list" role="group" aria-label="Service choices">
              {question.options.map((option) => {
                const isSelected = selectedId === option.id;
                let stateClass = '';
                if (isSubmitted) {
                  if (option.isCorrect) stateClass = 'is-correct';
                  else if (isSelected) stateClass = 'is-wrong';
                } else if (isSelected) {
                  stateClass = 'is-selected';
                }

                return (
                  <button
                    key={option.id}
                    type="button"
                    className={`option-row ${stateClass}`}
                    disabled={isSubmitted}
                    aria-pressed={isSelected}
                    onClick={() => setSelectedId(option.id)}
                  >
                    <span className="option-key">{option.label}</span>
                    <span className="option-text">{option.text}</span>
                    <span className="option-status" aria-hidden="true">
                      {isSubmitted && option.isCorrect && <Check size={16} />}
                      {isSubmitted && !option.isCorrect && isSelected && (
                        <X size={16} />
                      )}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="question-footer">
            <div className="keyboard-hints" aria-hidden="true">
              <span>
                <kbd className="kbd">1</kbd> to <kbd className="kbd">4</kbd>{' '}
                Select
              </span>
              <span>
                <kbd className="kbd">Enter</kbd>{' '}
                {isSubmitted ? 'Next' : 'Check'}
              </span>
            </div>

            <div className="filter-group">
              {!isSubmitted ? (
                <>
                  <button
                    type="button"
                    className="btn btn--ghost"
                    onClick={handleNext}
                  >
                    <SkipForward size={15} aria-hidden="true" />
                    <span>Skip</span>
                  </button>
                  <button
                    type="button"
                    className="btn btn--primary"
                    disabled={!selectedId}
                    onClick={handleCheck}
                  >
                    <span>Check answer</span>
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  className="btn btn--primary"
                  onClick={handleNext}
                >
                  <span>Next service</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          {isSubmitted && (
            <section
              className="explanation-panel"
              aria-label="Service functionality explanation"
            >
              <div
                className={`explanation-banner ${
                  isCorrect ? 'is-correct' : 'is-incorrect'
                }`}
              >
                <div className="explanation-verdict">
                  {isCorrect ? (
                    <CheckCircle2 size={18} aria-hidden="true" />
                  ) : (
                    <XCircle size={18} aria-hidden="true" />
                  )}
                  <span>
                    {isCorrect ? 'Correct answer' : 'Incorrect answer'}
                  </span>
                </div>
                <div className="meta-chips">
                  <span className="chip">
                    Your choice:{' '}
                    <strong className="measured">
                      {selectedOption?.label ?? 'None'}
                    </strong>
                  </span>
                  <span className="chip chip--ok">
                    Correct:{' '}
                    <strong className="measured">
                      {correctOption?.label ?? ''}
                    </strong>
                  </span>
                </div>
              </div>

              <div className="explanation-sections">
                <div className="explanation-block">
                  <h3 className="section-heading">
                    {question.target.name}
                  </h3>
                  <p className="explanation-prose">{question.target.useHint}</p>
                  <p className="service-bestfor">
                    Best for: {question.target.bestFor}
                  </p>
                </div>

                <div className="explanation-block">
                  <h3 className="section-heading">Compare all 4 options</h3>
                  <div className="breakdown-list">
                    {question.options.map((opt) => {
                      const isPickedWrong =
                        opt.id === selectedId && !opt.isCorrect;
                      return (
                        <div
                          key={opt.id}
                          className={`breakdown-item ${
                            opt.isCorrect
                              ? 'is-right'
                              : isPickedWrong
                                ? 'is-picked-wrong'
                                : ''
                          }`}
                        >
                          <span className="option-key">{opt.label}</span>
                          <div>
                            <strong className="acronym-term">
                              {opt.service.name}
                            </strong>
                            <p className="explanation-prose">
                              {opt.service.useHint}
                            </p>
                            <p className="service-bestfor">
                              Best for: {opt.service.bestFor}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </section>
          )}
        </article>
      ) : (
        <section className="panel empty-state" aria-label="Empty services pool">
          <h2 className="section-heading">No services in this queue</h2>
          <p className="explanation-prose">
            {filters.pool === 'missed'
              ? 'No missed AWS services in this category. Switch back to All services or Latest AWS to keep drilling.'
              : 'No AWS services match this filter combination.'}
          </p>
          <button
            type="button"
            className="btn btn--primary"
            onClick={() =>
              handleFilterChange({
                category: 'all',
                direction: filters.direction,
                pool: 'all',
              })
            }
          >
            <span>Show all services</span>
          </button>
        </section>
      )}
    </>
  );
}

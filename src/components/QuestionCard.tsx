import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Bookmark,
  Check,
  Cloud,
  SkipForward,
  Trash2,
  X,
} from 'lucide-react';
import { extractAcronymsForQuestion } from '../data/acronyms';
import { extractServicesForQuestion } from '../data/awsServices';
import { getDomainMap } from '../data/certifications';
import type { CertificationPack } from '../types/certification';
import type { ShuffledQuestion } from '../types/question';
import { ExplanationPanel } from './ExplanationPanel';

interface QuestionCardProps {
  certification: CertificationPack;
  shuffled: ShuffledQuestion;
  selectedOptionIds: string[];
  isSubmitted: boolean;
  isCorrect: boolean;
  isBookmarked: boolean;
  onToggleOption: (optionId: string) => void;
  onCheckAnswer: () => void;
  onNextQuestion: () => void;
  onSkipQuestion: () => void;
  onToggleBookmark: () => void;
  onDeleteAiQuestion?: (questionId: string) => void;
}

export function QuestionCard({
  certification,
  shuffled,
  selectedOptionIds,
  isSubmitted,
  isCorrect,
  isBookmarked,
  onToggleOption,
  onCheckAnswer,
  onNextQuestion,
  onSkipQuestion,
  onToggleBookmark,
  onDeleteAiQuestion,
}: QuestionCardProps) {
  const { question, shuffledOptions } = shuffled;
  const domainMap = useMemo(
    () => getDomainMap(certification.domains),
    [certification.domains],
  );
  const domainMeta = domainMap[question.domain];
  const selectedSet = new Set(selectedOptionIds);
  const correctSet = new Set(question.correctOptionIds);
  const canCheck = selectedOptionIds.length === question.selectCount;

  const [activeHelper, setActiveHelper] = useState<
    'none' | 'acronyms' | 'services'
  >('none');

  useEffect(() => {
    setActiveHelper('none');
  }, [question.id]);

  const promptAcronyms = useMemo(
    () => extractAcronymsForQuestion(question, false, certification.acronyms),
    [question, certification.acronyms],
  );

  const promptServices = useMemo(
    () => extractServicesForQuestion(question, false, certification.services),
    [question, certification.services],
  );

  return (
    <article className="panel" aria-label="Practice question">
      <div className="panel-header">
        <div className="meta-chips">
          <span className="chip">
            Domain {question.domain}: {domainMeta?.shortName ?? 'General'}
          </span>
          <span className="chip">
            {question.selectCount === 2 ? 'Choose TWO' : 'Choose ONE'}
          </span>
          {question.isLatestAws && (
            <span className="chip chip--cool">
              {certification.latestFeatureLabel}
            </span>
          )}
          <span
            className={`chip ${question.source === 'ai' ? 'chip--accent' : ''}`}
          >
            {question.source === 'ai' ? 'AI-Generated' : 'Verified'}
          </span>
        </div>

        <div className="filter-group">
          {promptServices.length > 0 && (
            <button
              type="button"
              className={`btn ${activeHelper === 'services' ? 'btn--cool' : ''}`}
              onClick={() =>
                setActiveHelper((prev) =>
                  prev === 'services' ? 'none' : 'services',
                )
              }
              aria-expanded={activeHelper === 'services'}
            >
              <Cloud size={15} aria-hidden="true" />
              <span>Services</span>
              <span className="pill-count">{promptServices.length}</span>
            </button>
          )}

          {promptAcronyms.length > 0 && (
            <button
              type="button"
              className={`btn ${activeHelper === 'acronyms' ? 'btn--cool' : ''}`}
              onClick={() =>
                setActiveHelper((prev) =>
                  prev === 'acronyms' ? 'none' : 'acronyms',
                )
              }
              aria-expanded={activeHelper === 'acronyms'}
            >
              <BookOpen size={15} aria-hidden="true" />
              <span>Acronyms</span>
              <span className="pill-count">{promptAcronyms.length}</span>
            </button>
          )}

          <button
            type="button"
            className={`btn icon-btn ${isBookmarked ? 'btn--cool' : ''}`}
            onClick={onToggleBookmark}
            aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark question'}
            aria-pressed={isBookmarked}
            title={isBookmarked ? 'Bookmarked (B)' : 'Bookmark (B)'}
          >
            <Bookmark
              size={15}
              fill={isBookmarked ? 'currentColor' : 'none'}
              aria-hidden="true"
            />
          </button>

          {question.source === 'ai' && onDeleteAiQuestion && (
            <button
              type="button"
              className="btn icon-btn btn--danger"
              onClick={() => onDeleteAiQuestion(question.id)}
              aria-label="Delete AI question"
              title="Delete AI question"
            >
              <Trash2 size={15} aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      <div className="question-body">
        {activeHelper === 'services' && promptServices.length > 0 && (
          <aside
            className="acronyms-tray"
            aria-label="AWS services in this question"
          >
            <h3 className="section-heading">AWS services in this question</h3>
            <div className="acronyms-grid">
              {promptServices.map((svc) => (
                <div key={svc.name} className="acronym-item">
                  <div className="filter-row">
                    <strong className="acronym-term">{svc.name}</strong>
                    {svc.isLatest && (
                      <span className="chip chip--cool">Latest AWS</span>
                    )}
                  </div>
                  <p className="acronym-expansion">{svc.useHint}</p>
                  <p className="service-bestfor">Best for: {svc.bestFor}</p>
                </div>
              ))}
            </div>
          </aside>
        )}

        {activeHelper === 'acronyms' && promptAcronyms.length > 0 && (
          <aside className="acronyms-tray" aria-label="Acronyms in this question">
            <h3 className="section-heading">Acronyms in this question</h3>
            <div className="acronyms-grid">
              {promptAcronyms.map((entry) => (
                <div key={entry.acronym} className="acronym-item">
                  <strong className="acronym-term">{entry.acronym}</strong>
                  <p className="acronym-expansion">{entry.expansion}</p>
                </div>
              ))}
            </div>
          </aside>
        )}

        <p className="scenario-text">{question.scenario}</p>

        <p className="select-instruction">
          {question.selectCount === 2
            ? `Select two options (${selectedOptionIds.length}/2 selected)`
            : 'Select one option'}
        </p>

        <div className="options-list" role="group" aria-label="Answer choices">
          {shuffledOptions.map((option) => {
            const isSelected = selectedSet.has(option.id);
            const isRight = correctSet.has(option.id);
            let stateClass = '';
            if (isSubmitted) {
              if (isRight) stateClass = 'is-correct';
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
                onClick={() => onToggleOption(option.id)}
              >
                <span className="option-key">{option.label}</span>
                <span className="option-text">{option.text}</span>
                <span className="option-status" aria-hidden="true">
                  {isSubmitted && isRight && <Check size={16} />}
                  {isSubmitted && !isRight && isSelected && <X size={16} />}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="question-footer">
        <div className="keyboard-hints" aria-hidden="true">
          <span>
            <kbd className="kbd">1</kbd> to{' '}
            <kbd className="kbd">{shuffledOptions.length}</kbd> Select
          </span>
          <span>
            <kbd className="kbd">Enter</kbd>{' '}
            {isSubmitted ? 'Next' : 'Check'}
          </span>
          <span>
            <kbd className="kbd">B</kbd> Bookmark
          </span>
        </div>

        <div className="filter-group">
          {!isSubmitted ? (
            <>
              <button
                type="button"
                className="btn btn--ghost"
                onClick={onSkipQuestion}
              >
                <SkipForward size={15} aria-hidden="true" />
                <span>Skip</span>
              </button>
              <button
                type="button"
                className="btn btn--primary"
                disabled={!canCheck}
                onClick={onCheckAnswer}
              >
                <span>Check answer</span>
              </button>
            </>
          ) : (
            <button
              type="button"
              className="btn btn--primary"
              onClick={onNextQuestion}
            >
              <span>Next question</span>
              <ArrowRight size={15} aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {isSubmitted && (
        <ExplanationPanel
          certification={certification}
          shuffled={shuffled}
          selectedOptionIds={selectedOptionIds}
          isCorrect={isCorrect}
        />
      )}
    </article>
  );
}

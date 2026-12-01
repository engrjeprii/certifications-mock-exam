import {
  ArrowRight,
  Bookmark,
  Check,
  SkipForward,
  Trash2,
  X,
} from 'lucide-react';
import { DOMAIN_BY_ID } from '../data/domains';
import type { ShuffledQuestion } from '../types/question';
import { ExplanationPanel } from './ExplanationPanel';

interface QuestionCardProps {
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
  const domainMeta = DOMAIN_BY_ID[question.domain];
  const selectedSet = new Set(selectedOptionIds);
  const correctSet = new Set(question.correctOptionIds);
  const canCheck = selectedOptionIds.length === question.selectCount;

  return (
    <article className="panel" aria-label="Practice question">
      <div className="panel-header">
        <div className="meta-chips">
          <span className="chip">
            Domain {domainMeta.id}: {domainMeta.shortName}
          </span>
          <span className="chip">
            {question.selectCount === 2 ? 'Choose TWO' : 'Choose ONE'}
          </span>
          {question.isLatestAws && (
            <span className="chip chip--cool">Latest AWS</span>
          )}
          <span
            className={`chip ${question.source === 'ai' ? 'chip--accent' : ''}`}
          >
            {question.source === 'ai' ? 'AI-Generated' : 'Verified'}
          </span>
        </div>

        <div className="filter-group">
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
          shuffled={shuffled}
          selectedOptionIds={selectedOptionIds}
          isCorrect={isCorrect}
        />
      )}
    </article>
  );
}

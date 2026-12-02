import { useMemo } from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';
import { extractAcronymsForQuestion } from '../data/acronyms';
import {
  extractServicesForQuestion,
  resolveHintsForQuestionServices,
} from '../data/awsServices';
import type { CertificationPack } from '../types/certification';
import type { ShuffledQuestion } from '../types/question';

interface ExplanationPanelProps {
  certification: CertificationPack;
  shuffled: ShuffledQuestion;
  selectedOptionIds: string[];
  isCorrect: boolean;
}

export function ExplanationPanel({
  certification,
  shuffled,
  selectedOptionIds,
  isCorrect,
}: ExplanationPanelProps) {
  const { question, shuffledOptions } = shuffled;
  const correctSet = new Set(question.correctOptionIds);
  const selectedSet = new Set(selectedOptionIds);

  const acronymsUsed = useMemo(
    () => extractAcronymsForQuestion(question, true, certification.acronyms),
    [question, certification.acronyms],
  );

  const serviceBreakdown = useMemo(() => {
    const resolved = resolveHintsForQuestionServices(
      question.awsServices,
      certification.services,
    );
    if (resolved.matched.length > 0) return resolved;
    return {
      matched: extractServicesForQuestion(
        question,
        true,
        certification.services,
      ).slice(0, 4),
      unmatchedLabels: resolved.unmatchedLabels,
    };
  }, [question, certification.services]);

  const correctLetters = shuffledOptions
    .filter((o) => correctSet.has(o.id))
    .map((o) => o.label)
    .join(', ');

  const selectedLetters = shuffledOptions
    .filter((o) => selectedSet.has(o.id))
    .map((o) => o.label)
    .join(', ');

  return (
    <section className="explanation-panel" aria-label="Answer explanation">
      <div
        className={`explanation-banner ${isCorrect ? 'is-correct' : 'is-incorrect'}`}
      >
        <div className="explanation-verdict">
          {isCorrect ? (
            <CheckCircle2 size={18} aria-hidden="true" />
          ) : (
            <XCircle size={18} aria-hidden="true" />
          )}
          <span>{isCorrect ? 'Correct answer' : 'Incorrect answer'}</span>
        </div>
        <div className="meta-chips">
          <span className="chip">
            Your choice:{' '}
            <strong className="measured">{selectedLetters || 'None'}</strong>
          </span>
          <span className="chip chip--ok">
            Correct: <strong className="measured">{correctLetters}</strong>
          </span>
        </div>
      </div>

      <div className="explanation-sections">
        <div className="explanation-block">
          <h3 className="section-heading">Why {correctLetters} wins</h3>
          <p className="explanation-prose">{question.explanation.whyCorrect}</p>
        </div>

        <div className="explanation-block">
          <h3 className="section-heading">Option-by-option breakdown</h3>
          <div className="breakdown-list">
            {shuffledOptions.map((opt) => {
              const isRight = correctSet.has(opt.id);
              const isPickedWrong = selectedSet.has(opt.id) && !isRight;
              return (
                <div
                  key={opt.id}
                  className={`breakdown-item ${
                    isRight ? 'is-right' : isPickedWrong ? 'is-picked-wrong' : ''
                  }`}
                >
                  <span className="option-key">{opt.label}</span>
                  <p className="explanation-prose">
                    {question.explanation.optionBreakdown[opt.id]}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="explanation-block">
          <h3 className="section-heading">Key exam clues</h3>
          <ul className="clues-list">
            {question.explanation.examClues.map((clue, index) => (
              <li key={index}>{clue}</li>
            ))}
          </ul>
        </div>

        <div className="explanation-block">
          <h3 className="section-heading">Service takeaway</h3>
          <p className="explanation-prose">
            {question.explanation.serviceTakeaway}
          </p>
          {serviceBreakdown.matched.length > 0 && (
            <div className="acronyms-grid">
              {serviceBreakdown.matched.map((svc) => (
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
          )}
          {serviceBreakdown.unmatchedLabels.length > 0 && (
            <div className="meta-chips">
              {serviceBreakdown.unmatchedLabels.map((svc) => (
                <span key={svc} className="chip chip--cool">
                  {svc}
                </span>
              ))}
            </div>
          )}
        </div>

        {acronymsUsed.length > 0 && (
          <div className="explanation-block">
            <h3 className="section-heading">Acronyms used</h3>
            <div className="acronyms-grid">
              {acronymsUsed.map((entry) => (
                <div key={entry.acronym} className="acronym-item">
                  <strong className="acronym-term">{entry.acronym}</strong>
                  <p className="acronym-expansion">{entry.expansion}</p>
                  {entry.note && <p className="acronym-note">{entry.note}</p>}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

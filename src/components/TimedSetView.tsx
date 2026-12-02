import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Clock,
  Flag,
  RotateCcw,
  X,
} from 'lucide-react';
import { getDomainMap } from '../data/certifications';
import { buildTimedSet, gradeSelection, shuffleOptions } from '../lib/randomizer';
import type { CertificationPack } from '../types/certification';
import type {
  DomainId,
  Question,
  ShuffledQuestion,
  StudyFilters,
  UserProgress,
} from '../types/question';
import { ExplanationPanel } from './ExplanationPanel';

interface TimedSetViewProps {
  certification: CertificationPack;
  allQuestions: Question[];
  filters: StudyFilters;
  progress: UserProgress;
  onRecordSetAnswers: (results: Array<{ question: Question; isCorrect: boolean }>) => void;
  onExitToStudy: () => void;
}

type TimedPhase = 'setup' | 'active' | 'review';

function formatClock(totalSeconds: number): string {
  const clamped = Math.max(0, totalSeconds);
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function TimedSetView({
  certification,
  allQuestions,
  filters,
  progress,
  onRecordSetAnswers,
  onExitToStudy,
}: TimedSetViewProps) {
  const domainMap = useMemo(
    () => getDomainMap(certification.domains),
    [certification.domains],
  );
  const [phase, setPhase] = useState<TimedPhase>('setup');
  const [questionCount, setQuestionCount] = useState<10 | 20>(10);
  const [useActiveFilters, setUseActiveFilters] = useState(false);

  const [items, setItems] = useState<ShuffledQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string[]>>({});
  const [flagged, setFlagged] = useState<Record<string, boolean>>({});
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [showMissedOnly, setShowMissedOnly] = useState(false);
  const [setupError, setSetupError] = useState('');

  useEffect(() => {
    if (phase !== 'active') return;
    if (secondsLeft <= 0) {
      finishSet();
      return;
    }
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => prev - 1);
    }, 1000);
    return () => window.clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, secondsLeft]);

  function startSet() {
    const picked = buildTimedSet(
      allQuestions,
      questionCount,
      filters,
      useActiveFilters,
      progress,
      Math.random,
      certification.domains,
    );
    if (picked.length === 0) {
      setSetupError('No questions match your current active filter. Switch off active filters or adjust your filter pool.');
      return;
    }
    setSetupError('');
    setItems(picked.map((q) => shuffleOptions(q)));
    setCurrentIndex(0);
    setAnswers({});
    setFlagged({});
    setShowMissedOnly(false);
    setSecondsLeft(picked.length * certification.examMinutesPerQuestion * 60);
    setPhase('active');
  }

  function finishSet() {
    if (phase !== 'active') return;
    const results = items.map((item) => ({
      question: item.question,
      isCorrect: gradeSelection(item.question, answers[item.question.id] ?? []),
    }));
    onRecordSetAnswers(results);
    setPhase('review');
  }

  function toggleTimedOption(question: Question, optionId: string) {
    setAnswers((prev) => {
      const current = prev[question.id] ?? [];
      if (question.selectCount === 1) {
        return { ...prev, [question.id]: [optionId] };
      }
      if (current.includes(optionId)) {
        return { ...prev, [question.id]: current.filter((id) => id !== optionId) };
      }
      if (current.length >= 2) {
        return { ...prev, [question.id]: [current[1], optionId] };
      }
      return { ...prev, [question.id]: [...current, optionId] };
    });
  }

  const reviewRows = useMemo(() => {
    return items.map((item) => {
      const picked = answers[item.question.id] ?? [];
      const isCorrect = gradeSelection(item.question, picked);
      return { item, picked, isCorrect };
    });
  }, [items, answers]);

  if (phase === 'setup') {
    return (
      <section className="panel" aria-label="Timed set setup">
        <div className="panel-header">
          <h2 className="section-heading">Timed practice set</h2>
          <span className="chip">
            {certification.examMinutesPerQuestion} min per question pacing
          </span>
        </div>

        <div className="timed-setup">
          <p className="explanation-prose">
            Simulate {certification.code} exam pacing. Explanations stay hidden until you submit the set.
          </p>

          <div className="field">
            <span className="control-label">Set length</span>
            <div className="filter-group">
              <button
                type="button"
                className={`pill-btn ${questionCount === 10 ? 'is-active' : ''}`}
                onClick={() => setQuestionCount(10)}
              >
                <span className="measured">10</span>
                <span>questions</span>
                <span className="pill-count">
                  {10 * certification.examMinutesPerQuestion}m
                </span>
              </button>
              <button
                type="button"
                className={`pill-btn ${questionCount === 20 ? 'is-active' : ''}`}
                onClick={() => setQuestionCount(20)}
              >
                <span className="measured">20</span>
                <span>questions</span>
                <span className="pill-count">
                  {20 * certification.examMinutesPerQuestion}m
                </span>
              </button>
            </div>
          </div>

          <label className="filter-group" style={{ cursor: 'pointer' }}>
            <input
              type="checkbox"
              checked={useActiveFilters}
              onChange={(e) => setUseActiveFilters(e.target.checked)}
            />
            <span className="explanation-prose">
              Restrict set to my active Study filters (default uses full exam-weighted bank)
            </span>
          </label>

          {setupError && <div className="notice-box notice-box--error">{setupError}</div>}

          <div className="filter-group">
            <button type="button" className="btn btn--primary" onClick={startSet}>
              <span>Start timed set</span>
              <ArrowRight size={15} aria-hidden="true" />
            </button>
            <button type="button" className="btn" onClick={onExitToStudy}>
              <span>Back to Study</span>
            </button>
          </div>
        </div>
      </section>
    );
  }

  if (phase === 'active') {
    const current = items[currentIndex];
    const selected = answers[current.question.id] ?? [];
    const selectedSet = new Set(selected);
    const domainMeta = domainMap[current.question.domain];
    const isFlagged = Boolean(flagged[current.question.id]);
    const answeredCount = items.filter(
      (it) => (answers[it.question.id]?.length ?? 0) === it.question.selectCount,
    ).length;

    return (
      <section className="panel" aria-label="Active timed set">
        <div className="panel-header">
          <div className="meta-chips">
            <span className="chip">
              Question{' '}
              <span className="measured">
                {currentIndex + 1}/{items.length}
              </span>
            </span>
            <span className="chip">
              Domain {current.question.domain}: {domainMeta?.shortName ?? 'General'}
            </span>
            <span className="chip">
              {current.question.selectCount === 2 ? 'Choose TWO' : 'Choose ONE'}
            </span>
          </div>

          <div className="filter-group">
            <span className="score-readout">
              <Clock size={14} aria-hidden="true" />
              <span className="measured">{formatClock(secondsLeft)}</span>
            </span>

            <button
              type="button"
              className={`btn icon-btn ${isFlagged ? 'btn--primary' : ''}`}
              aria-label="Flag for review"
              aria-pressed={isFlagged}
              onClick={() =>
                setFlagged((prev) => ({
                  ...prev,
                  [current.question.id]: !prev[current.question.id],
                }))
              }
            >
              <Flag size={15} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="timed-nav-strip" role="navigation" aria-label="Question navigator">
          {items.map((it, idx) => {
            const isAns =
              (answers[it.question.id]?.length ?? 0) === it.question.selectCount;
            const isFl = Boolean(flagged[it.question.id]);
            return (
              <button
                key={it.question.id}
                type="button"
                className={`q-nav-btn ${idx === currentIndex ? 'is-current' : ''} ${
                  isFl ? 'is-flagged' : isAns ? 'is-answered' : ''
                }`}
                onClick={() => setCurrentIndex(idx)}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>

        <div className="question-body">
          <p className="scenario-text">{current.question.scenario}</p>
          <p className="select-instruction">
            {current.question.selectCount === 2
              ? `Select two options (${selected.length}/2 selected)`
              : 'Select one option'}
          </p>

          <div className="options-list" role="group" aria-label="Answer choices">
            {current.shuffledOptions.map((option) => {
              const isSelected = selectedSet.has(option.id);
              return (
                <button
                  key={option.id}
                  type="button"
                  className={`option-row ${isSelected ? 'is-selected' : ''}`}
                  aria-pressed={isSelected}
                  onClick={() => toggleTimedOption(current.question, option.id)}
                >
                  <span className="option-key">{option.label}</span>
                  <span className="option-text">{option.text}</span>
                  <span className="option-status" aria-hidden="true" />
                </button>
              );
            })}
          </div>
        </div>

        <div className="question-footer">
          <div className="filter-group">
            <button
              type="button"
              className="btn"
              disabled={currentIndex === 0}
              onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
            >
              <ArrowLeft size={15} aria-hidden="true" />
              <span>Previous</span>
            </button>
            <button
              type="button"
              className="btn"
              disabled={currentIndex === items.length - 1}
              onClick={() =>
                setCurrentIndex((i) => Math.min(items.length - 1, i + 1))
              }
            >
              <span>Next</span>
              <ArrowRight size={15} aria-hidden="true" />
            </button>
          </div>

          <div className="filter-group">
            <span className="control-label">
              Answered <span className="measured">{answeredCount}/{items.length}</span>
            </span>
            <button
              type="button"
              className="btn btn--primary"
              onClick={finishSet}
            >
              <span>Submit set</span>
            </button>
          </div>
        </div>
      </section>
    );
  }

  const totalCorrect = reviewRows.filter((r) => r.isCorrect).length;
  const pct = items.length > 0 ? Math.round((totalCorrect / items.length) * 100) : 0;
  const passed = pct >= certification.passingScorePct;

  const domainBreakdown = certification.domains.map((d) => {
    const rows = reviewRows.filter((r) => r.item.question.domain === (d.id as DomainId));
    const right = rows.filter((r) => r.isCorrect).length;
    return {
      domain: d,
      attempted: rows.length,
      correct: right,
      pct: rows.length > 0 ? Math.round((right / rows.length) * 100) : null,
    };
  });

  const visibleReviews = showMissedOnly
    ? reviewRows.filter((r) => !r.isCorrect)
    : reviewRows;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
      <section className="panel" aria-label="Timed set results">
        <div className="summary-hero">
          <div>
            <h2 className="section-heading">Timed set summary</h2>
            <p className="explanation-prose">
              Passing benchmark for {certification.code} is{' '}
              {certification.passingScoreLabel}.
            </p>
          </div>
          <div className="filter-group">
            <span className="summary-score">
              {totalCorrect}/{items.length} ({pct}%)
            </span>
            <span className={`chip ${passed ? 'chip--ok' : 'chip--bad'}`}>
              {passed ? 'Passing pace' : 'Needs review'}
            </span>
          </div>
        </div>

        <table className="data-table">
          <thead>
            <tr>
              <th>Domain</th>
              <th className="num">Exam weight</th>
              <th className="num">Score</th>
              <th className="num">Accuracy</th>
            </tr>
          </thead>
          <tbody>
            {domainBreakdown.map((row) => (
              <tr key={row.domain.id}>
                <td>
                  Domain {row.domain.id}: {row.domain.shortName}
                </td>
                <td className="num">{Math.round(row.domain.examWeight * 100)}%</td>
                <td className="num">
                  {row.correct}/{row.attempted}
                </td>
                <td className="num">{row.pct === null ? '—' : `${row.pct}%`}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="question-footer">
          <div className="filter-group">
            <button
              type="button"
              className={`pill-btn ${showMissedOnly ? 'is-active' : ''}`}
              onClick={() => setShowMissedOnly((prev) => !prev)}
            >
              <span>Missed only</span>
              <span className="pill-count">
                {reviewRows.filter((r) => !r.isCorrect).length}
              </span>
            </button>
          </div>

          <div className="filter-group">
            <button
              type="button"
              className="btn"
              onClick={() => setPhase('setup')}
            >
              <RotateCcw size={15} aria-hidden="true" />
              <span>New timed set</span>
            </button>
            <button
              type="button"
              className="btn btn--primary"
              onClick={onExitToStudy}
            >
              <span>Return to Study</span>
            </button>
          </div>
        </div>
      </section>

      {visibleReviews.map(({ item, picked, isCorrect }) => (
        <article key={item.question.id} className="panel">
          <div className="panel-header">
            <div className="meta-chips">
              <span className="chip">
                Domain {item.question.domain}:{' '}
                {domainMap[item.question.domain]?.shortName ?? 'General'}
              </span>
              <span className={`chip ${isCorrect ? 'chip--ok' : 'chip--bad'}`}>
                {isCorrect ? (
                  <>
                    <Check size={12} aria-hidden="true" /> Correct
                  </>
                ) : (
                  <>
                    <X size={12} aria-hidden="true" /> Missed
                  </>
                )}
              </span>
            </div>
          </div>
          <div className="question-body">
            <p className="scenario-text">{item.question.scenario}</p>
          </div>
          <ExplanationPanel
            certification={certification}
            shuffled={item}
            selectedOptionIds={picked}
            isCorrect={isCorrect}
          />
        </article>
      ))}
    </div>
  );
}

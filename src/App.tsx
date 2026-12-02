import { useCallback, useEffect, useMemo, useState } from 'react';
import { VERIFIED_QUESTIONS } from './data/questions';
import {
  filterQuestions,
  gradeSelection,
  pickNextQuestion,
  shuffleOptions,
} from './lib/randomizer';
import {
  addAiQuestions,
  clearAiQuestions,
  clearApiKey,
  deleteAiQuestion,
  loadAiSettings,
  loadProgress,
  recordAnswer,
  recordServiceQuizAnswer,
  resetStudyProgress,
  saveAiSettings,
  saveProgress,
  toggleBookmark,
} from './lib/storage';
import type {
  AiSettings,
  DomainId,
  Question,
  ShuffledQuestion,
  StudyFilters,
  StudyMode,
  UserProgress,
} from './types/question';
import { TopBar } from './components/TopBar';
import { FilterBar } from './components/FilterBar';
import { QuestionCard } from './components/QuestionCard';
import { ServiceQuizView } from './components/ServiceQuizView';
import { TimedSetView } from './components/TimedSetView';
import { SettingsDrawer } from './components/SettingsDrawer';
import { AiGenerateModal } from './components/AiGenerateModal';
import { ProgressDrawer } from './components/ProgressDrawer';
import { GlossaryDrawer } from './components/GlossaryDrawer';

const DEFAULT_FILTERS: StudyFilters = {
  domain: 'all',
  pool: 'all',
  strategy: 'exam-weighted',
};

export function App() {
  const [mode, setMode] = useState<StudyMode>('study');
  const [filters, setFilters] = useState<StudyFilters>(DEFAULT_FILTERS);
  const [progress, setProgress] = useState<UserProgress>(() => loadProgress());
  const [aiSettings, setAiSettings] = useState<AiSettings>(() => loadAiSettings());

  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isProgressOpen, setIsProgressOpen] = useState(false);
  const [isGenerateOpen, setIsGenerateOpen] = useState(false);
  const [isGlossaryOpen, setIsGlossaryOpen] = useState(false);
  const [servicesInitialPool, setServicesInitialPool] = useState<'all' | 'missed'>('all');

  const allQuestions = useMemo(
    () => [...progress.aiQuestions, ...VERIFIED_QUESTIONS],
    [progress.aiQuestions],
  );

  const filteredPool = useMemo(
    () => filterQuestions(allQuestions, filters, progress),
    [allQuestions, filters, progress],
  );

  const poolCounts = useMemo(() => {
    const byDomain =
      filters.domain === 'all'
        ? allQuestions
        : allQuestions.filter((q) => q.domain === filters.domain);
    const missedSet = new Set(progress.missedIds);
    const bookmarkedSet = new Set(progress.bookmarkedIds);
    return {
      all: byDomain.length,
      latest: byDomain.filter((q) => q.isLatestAws).length,
      missed: byDomain.filter((q) => missedSet.has(q.id)).length,
      bookmarked: byDomain.filter((q) => bookmarkedSet.has(q.id)).length,
      ai: byDomain.filter((q) => q.source === 'ai').length,
    };
  }, [allQuestions, filters.domain, progress.missedIds, progress.bookmarkedIds]);

  const [currentShuffled, setCurrentShuffled] = useState<ShuffledQuestion | null>(() => {
    const initialPool = filterQuestions(
      [...loadProgress().aiQuestions, ...VERIFIED_QUESTIONS],
      DEFAULT_FILTERS,
      loadProgress(),
    );
    const picked = pickNextQuestion(initialPool, DEFAULT_FILTERS, loadProgress());
    return picked ? shuffleOptions(picked) : null;
  });

  const [selectedOptionIds, setSelectedOptionIds] = useState<string[]>([]);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  useEffect(() => {
    saveAiSettings(aiSettings);
  }, [aiSettings]);

  const drawQuestion = useCallback(
    (
      pool: Question[],
      activeFilters: StudyFilters,
      activeProgress: UserProgress,
      excludeId?: string,
    ) => {
      const picked = pickNextQuestion(
        pool,
        activeFilters,
        activeProgress,
        excludeId,
      );
      setCurrentShuffled(picked ? shuffleOptions(picked) : null);
      setSelectedOptionIds([]);
      setIsSubmitted(false);
      setIsCorrect(false);
    },
    [],
  );

  const handleFiltersChange = useCallback(
    (nextFilters: StudyFilters) => {
      setFilters(nextFilters);
      const nextPool = filterQuestions(allQuestions, nextFilters, progress);
      drawQuestion(nextPool, nextFilters, progress, currentShuffled?.question.id);
    },
    [allQuestions, progress, drawQuestion, currentShuffled?.question.id],
  );

  const handleToggleOption = useCallback(
    (optionId: string) => {
      if (!currentShuffled || isSubmitted) return;
      const limit = currentShuffled.question.selectCount;
      setSelectedOptionIds((prev) => {
        if (limit === 1) return [optionId];
        if (prev.includes(optionId)) {
          return prev.filter((id) => id !== optionId);
        }
        if (prev.length >= 2) {
          return [prev[1], optionId];
        }
        return [...prev, optionId];
      });
    },
    [currentShuffled, isSubmitted],
  );

  const handleCheckAnswer = useCallback(() => {
    if (!currentShuffled || isSubmitted) return;
    if (selectedOptionIds.length !== currentShuffled.question.selectCount) return;
    const correct = gradeSelection(currentShuffled.question, selectedOptionIds);
    setIsCorrect(correct);
    setIsSubmitted(true);
    setProgress((prev) => recordAnswer(prev, currentShuffled.question, correct));
  }, [currentShuffled, isSubmitted, selectedOptionIds]);

  const handleNextQuestion = useCallback(() => {
    const nextPool = filterQuestions(allQuestions, filters, progress);
    drawQuestion(nextPool, filters, progress, currentShuffled?.question.id);
  }, [allQuestions, filters, progress, drawQuestion, currentShuffled?.question.id]);

  const handleToggleBookmark = useCallback(() => {
    if (!currentShuffled) return;
    const targetId = currentShuffled.question.id;
    setProgress((prev) => toggleBookmark(prev, targetId));
  }, [currentShuffled]);

  const handleDeleteAiQuestion = useCallback(
    (questionId: string) => {
      const nextProgress = deleteAiQuestion(progress, questionId);
      setProgress(nextProgress);
      const nextAll = [...nextProgress.aiQuestions, ...VERIFIED_QUESTIONS];
      const nextPool = filterQuestions(nextAll, filters, nextProgress);
      drawQuestion(nextPool, filters, nextProgress, questionId);
    },
    [progress, filters, drawQuestion],
  );

  const handleGeneratedQuestions = useCallback(
    (generated: Question[]) => {
      const nextProgress = addAiQuestions(progress, generated);
      setProgress(nextProgress);
      if (generated.length > 0) {
        setMode('study');
        setCurrentShuffled(shuffleOptions(generated[0]));
        setSelectedOptionIds([]);
        setIsSubmitted(false);
        setIsCorrect(false);
      }
    },
    [progress],
  );

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (mode !== 'study' || !currentShuffled) return;
      if (
        isSettingsOpen ||
        isProgressOpen ||
        isGenerateOpen ||
        isGlossaryOpen
      ) {
        return;
      }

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

      if (event.key >= '1' && event.key <= '5') {
        const index = Number(event.key) - 1;
        const option = currentShuffled.shuffledOptions[index];
        if (option && !isSubmitted) {
          event.preventDefault();
          handleToggleOption(option.id);
        }
        return;
      }

      if (event.key === 'Enter') {
        if (isSubmitted) {
          event.preventDefault();
          handleNextQuestion();
        } else if (
          selectedOptionIds.length === currentShuffled.question.selectCount
        ) {
          event.preventDefault();
          handleCheckAnswer();
        }
        return;
      }

      if (event.key === 'b' || event.key === 'B') {
        event.preventDefault();
        handleToggleBookmark();
      }
    }

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    mode,
    currentShuffled,
    isSettingsOpen,
    isProgressOpen,
    isGenerateOpen,
    isGlossaryOpen,
    isSubmitted,
    selectedOptionIds.length,
    handleToggleOption,
    handleCheckAnswer,
    handleNextQuestion,
    handleToggleBookmark,
  ]);

  const activeQuestionIsBookmarked = currentShuffled
    ? progress.bookmarkedIds.includes(currentShuffled.question.id)
    : false;

  const emptyMessage = useMemo(() => {
    if (filters.pool === 'missed') {
      return 'No missed questions in this filter. Great job—switch back to All questions or Latest AWS to keep drilling.';
    }
    if (filters.pool === 'bookmarked') {
      return 'No bookmarked questions yet. Press B or click the bookmark icon on any question to save it here.';
    }
    if (filters.pool === 'ai') {
      return 'No AI-generated questions saved yet. Click Generate with AI to create fresh scenarios with your OpenAI key.';
    }
    return 'No questions match the current domain and pool filters.';
  }, [filters.pool]);

  return (
    <div className="app-shell">
      <TopBar
        mode={mode}
        onModeChange={(nextMode) => {
          if (nextMode === 'services' && mode !== 'services') {
            setServicesInitialPool('all');
          }
          setMode(nextMode);
        }}
        progress={progress}
        aiSettings={aiSettings}
        onOpenGlossary={() => setIsGlossaryOpen(true)}
        onOpenProgress={() => setIsProgressOpen(true)}
        onOpenSettings={() => setIsSettingsOpen(true)}
      />

      <main className="app-container main-content">
        {mode === 'study' ? (
          <>
            <FilterBar
              filters={filters}
              poolCounts={poolCounts}
              onChangeFilters={handleFiltersChange}
              onOpenAiGenerate={() => setIsGenerateOpen(true)}
            />

            {currentShuffled && filteredPool.length > 0 ? (
              <QuestionCard
                shuffled={currentShuffled}
                selectedOptionIds={selectedOptionIds}
                isSubmitted={isSubmitted}
                isCorrect={isCorrect}
                isBookmarked={activeQuestionIsBookmarked}
                onToggleOption={handleToggleOption}
                onCheckAnswer={handleCheckAnswer}
                onNextQuestion={handleNextQuestion}
                onSkipQuestion={handleNextQuestion}
                onToggleBookmark={handleToggleBookmark}
                onDeleteAiQuestion={handleDeleteAiQuestion}
              />
            ) : (
              <section className="panel empty-state" aria-label="Empty question pool">
                <h2 className="section-heading">Nothing in this queue</h2>
                <p className="explanation-prose">{emptyMessage}</p>
                <div className="filter-group">
                  <button
                    type="button"
                    className="btn btn--primary"
                    onClick={() => handleFiltersChange(DEFAULT_FILTERS)}
                  >
                    <span>Show all questions</span>
                  </button>
                  {filters.pool === 'ai' && (
                    <button
                      type="button"
                      className="btn"
                      onClick={() => setIsGenerateOpen(true)}
                    >
                      <span>Generate with AI</span>
                    </button>
                  )}
                </div>
              </section>
            )}
          </>
        ) : mode === 'services' ? (
          <ServiceQuizView
            progress={progress}
            isModalOpen={
              isSettingsOpen ||
              isProgressOpen ||
              isGenerateOpen ||
              isGlossaryOpen
            }
            initialPool={servicesInitialPool}
            onRecordAnswer={(serviceName, correct) =>
              setProgress((prev) =>
                recordServiceQuizAnswer(prev, serviceName, correct),
              )
            }
          />
        ) : (
          <TimedSetView
            allQuestions={allQuestions}
            filters={filters}
            progress={progress}
            onRecordSetAnswers={(results) => {
              setProgress((prev) => {
                let next = prev;
                for (const r of results) {
                  next = recordAnswer(next, r.question, r.isCorrect);
                }
                return next;
              });
            }}
            onExitToStudy={() => setMode('study')}
          />
        )}
      </main>

      <SettingsDrawer
        isOpen={isSettingsOpen}
        settings={aiSettings}
        onSave={(next) => setAiSettings(next)}
        onClearKey={() => setAiSettings((prev) => clearApiKey(prev))}
        onClose={() => setIsSettingsOpen(false)}
      />

      <AiGenerateModal
        isOpen={isGenerateOpen}
        settings={aiSettings}
        onOpenSettings={() => setIsSettingsOpen(true)}
        onGenerated={handleGeneratedQuestions}
        onClose={() => setIsGenerateOpen(false)}
      />

      <ProgressDrawer
        isOpen={isProgressOpen}
        progress={progress}
        onDrillDomain={(domain: DomainId) => {
          setMode('study');
          handleFiltersChange({
            ...filters,
            domain,
            pool: 'all',
          });
        }}
        onDrillMissedServices={() => {
          setServicesInitialPool('missed');
          setMode('services');
        }}
        onResetProgress={() => {
          const next = resetStudyProgress(progress);
          setProgress(next);
          const nextPool = filterQuestions(
            [...next.aiQuestions, ...VERIFIED_QUESTIONS],
            DEFAULT_FILTERS,
            next,
          );
          setFilters(DEFAULT_FILTERS);
          drawQuestion(nextPool, DEFAULT_FILTERS, next);
        }}
        onClearAiBank={() => {
          const next = clearAiQuestions(progress);
          setProgress(next);
          const nextAll = [...VERIFIED_QUESTIONS];
          const nextFilters =
            filters.pool === 'ai' ? { ...filters, pool: 'all' as const } : filters;
          setFilters(nextFilters);
          drawQuestion(
            filterQuestions(nextAll, nextFilters, next),
            nextFilters,
            next,
          );
        }}
        onClose={() => setIsProgressOpen(false)}
      />

      <GlossaryDrawer
        isOpen={isGlossaryOpen}
        currentQuestion={
          mode === 'study' ? (currentShuffled?.question ?? null) : null
        }
        isSubmitted={isSubmitted}
        onClose={() => setIsGlossaryOpen(false)}
      />
    </div>
  );
}

export default App;

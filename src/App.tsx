import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  CERTIFICATION_PACKS,
  DEFAULT_CERTIFICATION_ID,
  getCertificationById,
} from './data/certifications';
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
  loadActiveCertificationId,
  loadAiSettings,
  loadProgress,
  recordAnswer,
  recordServiceQuizAnswer,
  resetStudyProgress,
  saveActiveCertificationId,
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
import { CertSwitcherModal } from './components/CertSwitcherModal';

const DEFAULT_FILTERS: StudyFilters = {
  domain: 'all',
  pool: 'all',
  strategy: 'exam-weighted',
};

export function App() {
  const [activeCertId, setActiveCertId] = useState<string>(() => {
    const saved = loadActiveCertificationId(DEFAULT_CERTIFICATION_ID);
    return getCertificationById(saved).id;
  });

  const certification = useMemo(
    () => getCertificationById(activeCertId),
    [activeCertId],
  );

  const [mode, setMode] = useState<StudyMode>('study');
  const [filters, setFilters] = useState<StudyFilters>(DEFAULT_FILTERS);
  const [progress, setProgress] = useState<UserProgress>(() => {
    const initialPack = getCertificationById(
      loadActiveCertificationId(DEFAULT_CERTIFICATION_ID),
    );
    return loadProgress(initialPack.id, initialPack.domains);
  });
  const [aiSettings, setAiSettings] = useState<AiSettings>(() => loadAiSettings());

  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isProgressOpen, setIsProgressOpen] = useState(false);
  const [isGenerateOpen, setIsGenerateOpen] = useState(false);
  const [isGlossaryOpen, setIsGlossaryOpen] = useState(false);
  const [isCertSwitcherOpen, setIsCertSwitcherOpen] = useState(false);
  const [servicesInitialPool, setServicesInitialPool] = useState<'all' | 'missed'>('all');

  const allQuestions = useMemo(
    () => [...progress.aiQuestions, ...certification.questions],
    [progress.aiQuestions, certification.questions],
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
    const initialPack = getCertificationById(
      loadActiveCertificationId(DEFAULT_CERTIFICATION_ID),
    );
    const initialProgress = loadProgress(initialPack.id, initialPack.domains);
    const initialPool = filterQuestions(
      [...initialProgress.aiQuestions, ...initialPack.questions],
      DEFAULT_FILTERS,
      initialProgress,
    );
    const picked = pickNextQuestion(
      initialPool,
      DEFAULT_FILTERS,
      initialProgress,
      undefined,
      Math.random,
      initialPack.domains,
    );
    return picked ? shuffleOptions(picked) : null;
  });

  const [selectedOptionIds, setSelectedOptionIds] = useState<string[]>([]);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  useEffect(() => {
    saveProgress(progress, activeCertId);
  }, [progress, activeCertId]);

  useEffect(() => {
    saveActiveCertificationId(activeCertId);
  }, [activeCertId]);

  useEffect(() => {
    saveAiSettings(aiSettings);
  }, [aiSettings]);

  const drawQuestion = useCallback(
    (
      pool: Question[],
      activeFilters: StudyFilters,
      activeProgress: UserProgress,
      excludeId?: string,
      domains = certification.domains,
    ) => {
      const picked = pickNextQuestion(
        pool,
        activeFilters,
        activeProgress,
        excludeId,
        Math.random,
        domains,
      );
      setCurrentShuffled(picked ? shuffleOptions(picked) : null);
      setSelectedOptionIds([]);
      setIsSubmitted(false);
      setIsCorrect(false);
    },
    [certification.domains],
  );

  const handleSelectCertification = useCallback(
    (nextCertId: string) => {
      if (nextCertId === activeCertId) return;
      const nextPack = getCertificationById(nextCertId);
      const nextProgress = loadProgress(nextPack.id, nextPack.domains);
      const nextAll = [...nextProgress.aiQuestions, ...nextPack.questions];
      const nextPool = filterQuestions(nextAll, DEFAULT_FILTERS, nextProgress);

      setActiveCertId(nextPack.id);
      setProgress(nextProgress);
      setFilters(DEFAULT_FILTERS);
      if (mode === 'services' && nextPack.services.length < 4) {
        setMode('study');
      }
      drawQuestion(
        nextPool,
        DEFAULT_FILTERS,
        nextProgress,
        undefined,
        nextPack.domains,
      );
    },
    [activeCertId, mode, drawQuestion],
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
      const nextAll = [...nextProgress.aiQuestions, ...certification.questions];
      const nextPool = filterQuestions(nextAll, filters, nextProgress);
      drawQuestion(nextPool, filters, nextProgress, questionId);
    },
    [progress, certification.questions, filters, drawQuestion],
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
        isGlossaryOpen ||
        isCertSwitcherOpen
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
    isCertSwitcherOpen,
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
      return `No missed questions in this filter. Great job: switch back to All questions or ${certification.latestFeatureLabel} to keep drilling.`;
    }
    if (filters.pool === 'bookmarked') {
      return 'No bookmarked questions yet. Press B or click the bookmark icon on any question to save it here.';
    }
    if (filters.pool === 'ai') {
      return 'No AI-generated questions saved yet. Click Generate with AI to create fresh scenarios with your API key.';
    }
    return 'No questions match the current domain and pool filters.';
  }, [filters.pool, certification.latestFeatureLabel]);

  return (
    <div className="app-shell">
      <TopBar
        certification={certification}
        mode={mode}
        onModeChange={(nextMode) => {
          if (nextMode === 'services' && mode !== 'services') {
            setServicesInitialPool('all');
          }
          setMode(nextMode);
        }}
        progress={progress}
        aiSettings={aiSettings}
        onOpenCertSwitcher={() => setIsCertSwitcherOpen(true)}
        onOpenGlossary={() => setIsGlossaryOpen(true)}
        onOpenProgress={() => setIsProgressOpen(true)}
        onOpenSettings={() => setIsSettingsOpen(true)}
      />

      <main className="app-container main-content">
        {mode === 'study' ? (
          <>
            <FilterBar
              certification={certification}
              filters={filters}
              poolCounts={poolCounts}
              onChangeFilters={handleFiltersChange}
              onOpenAiGenerate={() => setIsGenerateOpen(true)}
            />

            {currentShuffled && filteredPool.length > 0 ? (
              <QuestionCard
                certification={certification}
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
            certification={certification}
            progress={progress}
            isModalOpen={
              isSettingsOpen ||
              isProgressOpen ||
              isGenerateOpen ||
              isGlossaryOpen ||
              isCertSwitcherOpen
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
            certification={certification}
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
        certification={certification}
        settings={aiSettings}
        onOpenSettings={() => setIsSettingsOpen(true)}
        onGenerated={handleGeneratedQuestions}
        onClose={() => setIsGenerateOpen(false)}
      />

      <ProgressDrawer
        isOpen={isProgressOpen}
        certification={certification}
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
          const next = resetStudyProgress(progress, certification.domains);
          setProgress(next);
          const nextPool = filterQuestions(
            [...next.aiQuestions, ...certification.questions],
            DEFAULT_FILTERS,
            next,
          );
          setFilters(DEFAULT_FILTERS);
          drawQuestion(nextPool, DEFAULT_FILTERS, next);
        }}
        onClearAiBank={() => {
          const next = clearAiQuestions(progress);
          setProgress(next);
          const nextAll = [...certification.questions];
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
        certification={certification}
        currentQuestion={
          mode === 'study' ? (currentShuffled?.question ?? null) : null
        }
        isSubmitted={isSubmitted}
        onClose={() => setIsGlossaryOpen(false)}
      />

      <CertSwitcherModal
        isOpen={isCertSwitcherOpen}
        certifications={CERTIFICATION_PACKS}
        activeCertId={certification.id}
        activeProgress={progress}
        onSelectCert={handleSelectCertification}
        onClose={() => setIsCertSwitcherOpen(false)}
      />
    </div>
  );
}

export default App;

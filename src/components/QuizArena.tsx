import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Flame,
  Lightbulb,
  Music,
  Volume2,
  VolumeX,
  XCircle,
} from 'lucide-react';
import { AnsweredRecord, LanguageMode, ShuffledQuizQuestion } from '../types/quiz';
import { QUESTION_TIME_LIMIT } from '../data/questions';
import { getUiText } from '../i18n/translations';
import { soundEngine } from '../utils/sound';
import { LanguageSwitcher } from './LanguageSwitcher';

interface QuizArenaProps {
  nickname: string;
  questions: ShuffledQuizQuestion[];
  soundEnabled: boolean;
  onToggleSound: () => void;
  musicEnabled: boolean;
  onToggleMusic: () => void;
  languageMode: LanguageMode;
  onLanguageChange: (mode: LanguageMode) => void;
  onCompleteQuiz: (records: AnsweredRecord[], totalScore: number, bestStreak: number) => void;
}

const OPTION_THEMES = [
  {
    letter: 'A',
    bg: 'bg-gradient-to-br from-rose-600 to-pink-600',
    hover: 'hover:brightness-110',
  },
  {
    letter: 'B',
    bg: 'bg-gradient-to-br from-blue-600 to-indigo-600',
    hover: 'hover:brightness-110',
  },
  {
    letter: 'C',
    bg: 'bg-gradient-to-br from-amber-500 to-orange-600',
    hover: 'hover:brightness-110',
  },
  {
    letter: 'D',
    bg: 'bg-gradient-to-br from-emerald-600 to-teal-600',
    hover: 'hover:brightness-110',
  },
] as const;

function OptionShape({ index }: { index: number }) {
  switch (index) {
    case 0:
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current shrink-0" aria-hidden="true">
          <polygon points="12,3 22,20 2,20" />
        </svg>
      );
    case 1:
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current shrink-0" aria-hidden="true">
          <polygon points="12,2 22,12 12,22 2,12" />
        </svg>
      );
    case 2:
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current shrink-0" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current shrink-0" aria-hidden="true">
          <rect x="4" y="4" width="16" height="16" rx="2" />
        </svg>
      );
  }
}

export function QuizArena({
  nickname,
  questions,
  soundEnabled,
  onToggleSound,
  musicEnabled,
  onToggleMusic,
  languageMode,
  onLanguageChange,
  onCompleteQuiz,
}: QuizArenaProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [records, setRecords] = useState<AnsweredRecord[]>([]);
  const [currentAnswer, setCurrentAnswer] = useState<AnsweredRecord | null>(null);

  const t = getUiText(languageMode);
  const isRuPrimary = languageMode === 'ru';
  const showRuSubtitles = languageMode === 'bilingual';

  const currentQuestion = questions[currentIndex];
  const timeLimitSec = QUESTION_TIME_LIMIT[currentQuestion.difficulty];

  const [timeLeft, setTimeLeft] = useState<number>(timeLimitSec);
  const questionStartRef = useRef<number>(Date.now());
  const resolvedRef = useRef<boolean>(false);

  useEffect(() => {
    const limit = QUESTION_TIME_LIMIT[questions[currentIndex].difficulty];
    setTimeLeft(limit);
    setCurrentAnswer(null);
    resolvedRef.current = false;
    questionStartRef.current = Date.now();
  }, [currentIndex, questions]);

  // Play Komuz background melody during active game
  useEffect(() => {
    if (musicEnabled) {
      soundEngine.startKomuzMelody();
    } else {
      soundEngine.stopKomuzMelody();
    }
    return () => {
      soundEngine.stopKomuzMelody();
    };
  }, [musicEnabled]);

  const handleSelectOption = useCallback(
    (selectedIndex: number | null, timedOut = false) => {
      if (resolvedRef.current) return;
      resolvedRef.current = true;

      const elapsedSec = Math.min(
        timeLimitSec,
        Math.max(0, (Date.now() - questionStartRef.current) / 1000)
      );
      const remainingSec = timedOut ? 0 : Math.max(0, timeLimitSec - elapsedSec);

      const isCorrect = selectedIndex !== null && selectedIndex === currentQuestion.correctIndex;

      let basePoints = 0;
      let speedBonus = 0;
      let streakBonus = 0;
      let nextStreak = 0;

      if (isCorrect) {
        nextStreak = streak + 1;
        basePoints = 1000;
        speedBonus = Math.round((remainingSec / timeLimitSec) * 500);
        streakBonus = nextStreak >= 2 ? Math.min((nextStreak - 1) * 100, 400) : 0;
        soundEngine.playCorrect(nextStreak);
      } else {
        nextStreak = 0;
        if (timedOut) {
          soundEngine.playTimeout();
        } else {
          soundEngine.playWrong();
        }
      }

      const totalEarned = basePoints + speedBonus + streakBonus;

      const record: AnsweredRecord = {
        question: currentQuestion,
        selectedIndex,
        isCorrect,
        timedOut,
        timeRemainingSec: Math.round(remainingSec * 10) / 10,
        timeLimitSec,
        basePoints,
        speedBonus,
        streakBonus,
        totalEarned,
      };

      setStreak(nextStreak);
      setBestStreak((prev) => Math.max(prev, nextStreak));
      setScore((prev) => prev + totalEarned);
      setCurrentAnswer(record);
      setRecords((prev) => [...prev, record]);
    },
    [currentQuestion, streak, timeLimitSec]
  );

  useEffect(() => {
    if (currentAnswer !== null) return;

    const interval = window.setInterval(() => {
      const elapsed = (Date.now() - questionStartRef.current) / 1000;
      const next = Math.max(0, Math.ceil(timeLimitSec - elapsed));
      setTimeLeft((prev) => {
        if (next !== prev && next > 0 && next <= 5) {
          soundEngine.playTick(next <= 3);
        }
        return next;
      });

      if (elapsed >= timeLimitSec) {
        window.clearInterval(interval);
        handleSelectOption(null, true);
      }
    }, 150);

    return () => window.clearInterval(interval);
  }, [currentAnswer, timeLimitSec, handleSelectOption]);

  const handleNext = useCallback(() => {
    soundEngine.playClick();
    if (currentIndex + 1 >= questions.length) {
      soundEngine.playVictory();
      onCompleteQuiz(records, score, bestStreak);
    } else {
      setCurrentIndex((prev) => prev + 1);
    }
  }, [currentIndex, questions.length, onCompleteQuiz, records, score, bestStreak]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (currentAnswer === null) {
        const keyMap: Record<string, number> = {
          '1': 0,
          '2': 1,
          '3': 2,
          '4': 3,
          a: 0,
          b: 1,
          c: 2,
          d: 3,
        };
        const idx = keyMap[e.key.toLowerCase()];
        if (idx !== undefined) {
          e.preventDefault();
          handleSelectOption(idx, false);
        }
      } else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleNext();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [currentAnswer, handleSelectOption, handleNext]);

  const progressRatio = ((currentIndex + (currentAnswer ? 1 : 0)) / questions.length) * 100;
  const timerRatio = Math.max(0, Math.min(100, (timeLeft / timeLimitSec) * 100));
  const isUrgent = timeLeft <= 5 && currentAnswer === null;

  const difficultyLabel = t.modes[currentQuestion.difficulty].label;
  const primaryQuestionText = isRuPrimary
    ? currentQuestion.questionRu
    : currentQuestion.questionEn;
  const primaryOptions = isRuPrimary ? currentQuestion.optionsRu : currentQuestion.optionsEn;
  const primaryExplanation = isRuPrimary
    ? currentQuestion.explanationRu
    : currentQuestion.explanationEn;
  const primaryExample = isRuPrimary ? currentQuestion.exampleRu : currentQuestion.exampleEn;

  return (
    <main className="mx-auto max-w-5xl px-4 py-6 sm:px-6 lg:py-8">
      {/* Top Arena HUD */}
      <div className="rounded-2xl border border-white/12 bg-slate-950/70 p-4 backdrop-blur-md">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 text-sm">
            <span className="font-display font-bold text-white tabular-nums">
              {t.arena.questionOf(currentIndex + 1, questions.length)}
            </span>
            <span className="text-slate-500" aria-hidden="true">
              ·
            </span>
            <span className="text-slate-300 truncate max-w-[160px] sm:max-w-none">{nickname}</span>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3.5">
            {streak >= 2 && (
              <span className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-pink-300 tabular-nums">
                <Flame className="h-4 w-4 text-pink-400" aria-hidden="true" />
                {t.arena.streak(streak)}
              </span>
            )}

            <div className="text-right">
              <span className="text-xs text-slate-400">{t.arena.scoreLabel} </span>
              <span className="font-display text-lg font-extrabold text-white tabular-nums">
                {score.toLocaleString()}
              </span>
            </div>

            <LanguageSwitcher value={languageMode} onChange={onLanguageChange} compact />

            <button
              type="button"
              onClick={onToggleMusic}
              aria-pressed={musicEnabled}
              title={musicEnabled ? t.lobby.komuzOn : t.lobby.komuzOff}
              aria-label={musicEnabled ? t.lobby.komuzOn : t.lobby.komuzOff}
              className={`inline-flex items-center gap-1 rounded-lg border px-2 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                musicEnabled
                  ? 'border-pink-400/50 bg-pink-500/20 text-pink-200'
                  : 'border-white/15 bg-slate-900 text-slate-400 hover:text-white'
              }`}
            >
              <Music className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">{languageMode === 'ru' ? 'Комуз' : 'Komuz'}</span>
            </button>

            <button
              type="button"
              onClick={onToggleSound}
              aria-label={soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
              className="rounded-lg border border-white/15 bg-slate-900 p-1.5 text-slate-200 hover:text-white transition-colors cursor-pointer"
            >
              {soundEnabled ? (
                <Volume2 className="h-4 w-4" aria-hidden="true" />
              ) : (
                <VolumeX className="h-4 w-4 text-slate-400" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Quiz Progress Bar */}
        <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full origin-left rounded-full bg-gradient-to-r from-violet-500 via-blue-500 to-pink-500 transition-transform duration-300 ease-out"
            style={{ transform: `scaleX(${Math.max(0.03, progressRatio / 100)})` }}
          />
        </div>
      </div>

      {/* Question Card & Timer */}
      <AnimatePresence mode="wait">
        <motion.section
          key={currentQuestion.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.22 }}
          className="mt-5 rounded-3xl border border-white/12 bg-slate-950/75 p-6 sm:p-8 backdrop-blur-md"
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-300">
              <span className="text-pink-300 font-semibold">{currentQuestion.topic}</span>
              <span aria-hidden="true">·</span>
              <span>{difficultyLabel}</span>
            </div>

            {/* Countdown Indicator */}
            <div
              className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-1.5 text-sm font-bold tabular-nums transition-colors ${
                isUrgent
                  ? 'border-rose-400/70 bg-rose-500/20 text-rose-200'
                  : 'border-white/15 bg-slate-900/90 text-white'
              }`}
            >
              <Clock className="h-4 w-4" aria-hidden="true" />
              <span>{timeLeft}s</span>
              {isUrgent && <span className="text-xs font-semibold">{t.arena.hurry}</span>}
            </div>
          </div>

          {/* Timer Bar */}
          <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
            <div
              className={`h-full origin-left rounded-full transition-transform duration-150 linear ${
                isUrgent ? 'bg-rose-500' : 'bg-blue-400'
              }`}
              style={{ transform: `scaleX(${timerRatio / 100})` }}
            />
          </div>

          <h2 className="mt-5 font-display text-2xl font-bold leading-snug text-white sm:text-3xl [text-wrap:balance]">
            {primaryQuestionText}
          </h2>

          {showRuSubtitles && (
            <p className="mt-2.5 text-base font-medium leading-relaxed text-blue-200/90">
              {currentQuestion.questionRu}
            </p>
          )}

          {currentQuestion.codeSnippet && (
            <pre className="mt-4 overflow-x-auto rounded-2xl border border-white/10 bg-[#070614] p-4 font-mono text-xs sm:text-sm text-blue-200">
              <code>{currentQuestion.codeSnippet}</code>
            </pre>
          )}

          {/* 4 Kahoot-Inspired Answer Tiles */}
          <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            {primaryOptions.map((optText, idx) => {
              const theme = OPTION_THEMES[idx];
              const isRevealed = currentAnswer !== null;
              const isSelected = currentAnswer?.selectedIndex === idx;
              const isCorrectOption = idx === currentQuestion.correctIndex;

              let stateClasses = `${theme.bg} ${theme.hover} text-white shadow-lg`;
              if (isRevealed) {
                if (isCorrectOption) {
                  stateClasses = `${theme.bg} text-white ring-4 ring-emerald-300 shadow-xl scale-[1.01]`;
                } else if (isSelected) {
                  stateClasses = 'bg-rose-950/90 border-2 border-rose-400 text-rose-100 opacity-95';
                } else {
                  stateClasses = 'bg-slate-900/70 border border-white/10 text-slate-400 opacity-50';
                }
              }

              return (
                <motion.button
                  key={idx}
                  type="button"
                  disabled={isRevealed}
                  whileTap={!isRevealed ? { scale: 0.98 } : undefined}
                  onClick={() => handleSelectOption(idx, false)}
                  className={`group relative flex min-h-[80px] items-center justify-between gap-3 rounded-2xl p-4 sm:p-5 text-left transition-all cursor-pointer disabled:cursor-default ${stateClasses}`}
                >
                  <div className="flex items-start gap-3.5">
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-black/25 text-white">
                      <OptionShape index={idx} />
                    </span>
                    <div>
                      <span className="block text-sm sm:text-base font-bold leading-snug">
                        {optText}
                      </span>
                      {showRuSubtitles && (
                        <span className="mt-1 block text-xs sm:text-sm font-medium text-white/85">
                          {currentQuestion.optionsRu[idx]}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="shrink-0 flex items-center gap-1.5">
                    {!isRevealed && (
                      <span className="rounded-lg bg-black/20 px-2 py-0.5 font-mono text-xs font-bold text-white/90">
                        {theme.letter}
                      </span>
                    )}
                    {isRevealed && isCorrectOption && (
                      <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-950/70 px-2 py-1 text-xs font-bold text-emerald-200">
                        <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                        <span>{t.arena.correctTag}</span>
                      </span>
                    )}
                    {isRevealed && isSelected && !isCorrectOption && (
                      <span className="inline-flex items-center gap-1 rounded-lg bg-rose-900/80 px-2 py-1 text-xs font-bold text-rose-200">
                        <XCircle className="h-4 w-4" aria-hidden="true" />
                        <span>{t.arena.yourPickTag}</span>
                      </span>
                    )}
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Learning Mode Feedback Panel */}
          <AnimatePresence>
            {currentAnswer && (
              <motion.div
                initial={{ opacity: 0, y: 14, scale: 0.98 }}
                animate={{
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  x: currentAnswer.isCorrect ? 0 : [0, -6, 6, -4, 4, 0],
                }}
                transition={{
                  duration: currentAnswer.isCorrect ? 0.28 : 0.36,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`mt-6 rounded-2xl border p-5 sm:p-6 ${
                  currentAnswer.isCorrect
                    ? 'border-emerald-400/40 bg-emerald-950/35'
                    : 'border-rose-400/35 bg-slate-900/95'
                }`}
              >
                {/* Outcome Header */}
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/10">
                  <div className="flex items-center gap-3">
                    <motion.div
                      initial={{ scale: 0.6, rotate: -12 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ type: 'spring', stiffness: 360, damping: 18 }}
                      className="shrink-0"
                    >
                      {currentAnswer.isCorrect ? (
                        <CheckCircle2 className="h-7 w-7 text-emerald-400" aria-hidden="true" />
                      ) : (
                        <XCircle className="h-7 w-7 text-rose-400" aria-hidden="true" />
                      )}
                    </motion.div>
                    <div>
                      <h3 className="font-display text-lg font-bold text-white">
                        {currentAnswer.isCorrect
                          ? t.arena.correctHeading
                          : currentAnswer.timedOut
                            ? t.arena.timeoutHeading
                            : t.arena.wrongHeading}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-300 tabular-nums">
                        {currentAnswer.isCorrect ? (
                          <>
                            +{currentAnswer.totalEarned.toLocaleString()} {t.arena.pts} (
                            {t.arena.base} {currentAnswer.basePoints} + {t.arena.speed} +
                            {currentAnswer.speedBonus}
                            {currentAnswer.streakBonus > 0
                              ? ` + ${t.arena.streakWord} +${currentAnswer.streakBonus}`
                              : ''}
                            )
                          </>
                        ) : (
                          <>
                            {t.arena.correctAnswerLabel}
                            <span className="font-semibold text-emerald-300">
                              {primaryOptions[currentQuestion.correctIndex]}
                            </span>
                            {showRuSubtitles && (
                              <span className="block text-xs text-blue-200/85 mt-0.5">
                                Правильный ответ:{' '}
                                {currentQuestion.optionsRu[currentQuestion.correctIndex]}
                              </span>
                            )}
                          </>
                        )}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 via-blue-600 to-pink-600 px-5 py-2.5 text-sm font-bold text-white shadow-lg hover:brightness-110 transition-all cursor-pointer whitespace-nowrap"
                  >
                    <span>
                      {currentIndex + 1 >= questions.length
                        ? t.arena.seeResults
                        : t.arena.nextQuestion}
                    </span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                {/* Explanation + Real Project Example */}
                <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div>
                    <p className="text-xs font-semibold tracking-wide text-blue-300">
                      {t.arena.whyMatters}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-200">
                      {primaryExplanation}
                    </p>
                    {showRuSubtitles && (
                      <p className="mt-2 text-xs sm:text-sm leading-relaxed text-blue-200/85">
                        {currentQuestion.explanationRu}
                      </p>
                    )}
                  </div>

                  <div>
                    <p className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-pink-300">
                      <Lightbulb className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t.arena.realExample}</span>
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-200">
                      {primaryExample}
                    </p>
                    {showRuSubtitles && (
                      <p className="mt-2 text-xs sm:text-sm leading-relaxed text-blue-200/85">
                        {currentQuestion.exampleRu}
                      </p>
                    )}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.section>
      </AnimatePresence>
    </main>
  );
}

import { useState } from 'react';
import { motion } from 'motion/react';
import {
  Award,
  BookOpen,
  CheckCircle2,
  Flame,
  RotateCcw,
  SlidersHorizontal,
  Trophy,
  XCircle,
} from 'lucide-react';
import { AnsweredRecord, LanguageMode, LeaderboardEntry, QuizMode } from '../types/quiz';
import { getUiText } from '../i18n/translations';
import { LanguageSwitcher } from './LanguageSwitcher';

interface ResultsViewProps {
  nickname: string;
  mode: QuizMode;
  records: AnsweredRecord[];
  totalScore: number;
  bestStreak: number;
  leaderboard: LeaderboardEntry[];
  latestEntryId: string | null;
  languageMode: LanguageMode;
  onLanguageChange: (mode: LanguageMode) => void;
  onRestart: () => void;
  onBackToLobby: () => void;
  onOpenGlossary: () => void;
}

export function getAchievementInfo(accuracy: number, nickname: string) {
  if (accuracy >= 90) {
    return {
      title: 'Vibe Coding Grandmaster',
      titleRu: 'Грандмастер вайб-кодинга',
      messageEn: `Incredible work, ${nickname}! You speak fluent Vibe Coding—from Context Windows and AI Agents to Full Stack deployment.`,
      messageRu: `Невероятный результат, ${nickname}! Вы уверенно владеете языком вайб-кодинга — от контекстного окна и ИИ-агентов до деплоя.`,
      accent: 'text-pink-300',
    };
  }
  if (accuracy >= 75) {
    return {
      title: 'Prompt Architect',
      titleRu: 'Архитектор промптов',
      messageEn: `Strong run, ${nickname}! You understand the core building blocks of modern AI software creation. One more round for perfection!`,
      messageRu: `Отличная игра, ${nickname}! Вы отлично понимаете основы современной разработки с ИИ. Ещё один раунд до 100%!`,
      accent: 'text-blue-300',
    };
  }
  if (accuracy >= 55) {
    return {
      title: 'AI Builder Apprentice',
      titleRu: 'Ученик ИИ-разработчика',
      messageEn: `Nice momentum, ${nickname}! You already know half the glossary in action—review the explanations below and level up fast.`,
      messageRu: `Хороший старт, ${nickname}! Вы уже знаете большую часть терминов — посмотрите разбор ответов ниже и попробуйте снова.`,
      accent: 'text-violet-300',
    };
  }
  return {
    title: 'Curious Code Explorer',
    titleRu: 'Любознательный исследователь',
    messageEn: `Great first step, ${nickname}! Every Vibe Coder starts by learning the vocabulary. Browse the Glossary or replay Beginner mode to build confidence.`,
    messageRu: `Отличный первый шаг, ${nickname}! Каждый вайб-кодер начинает со словаря. Откройте глоссарий или сыграйте ещё раз на уровне Новичок.`,
    accent: 'text-emerald-300',
  };
}

export function ResultsView({
  nickname,
  mode,
  records,
  totalScore,
  bestStreak,
  leaderboard,
  latestEntryId,
  languageMode,
  onLanguageChange,
  onRestart,
  onBackToLobby,
  onOpenGlossary,
}: ResultsViewProps) {
  const [trophyError, setTrophyError] = useState(false);
  const [filterReview, setFilterReview] = useState<'all' | 'missed'>('all');

  const t = getUiText(languageMode);
  const isRuPrimary = languageMode === 'ru';
  const showRuSubtitles = languageMode === 'bilingual';

  const totalQuestions = records.length;
  const correctCount = records.filter((r) => r.isCorrect).length;
  const accuracy = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;
  const achievement = getAchievementInfo(accuracy, nickname);

  const displayedRecords =
    filterReview === 'missed' ? records.filter((r) => !r.isCorrect) : records;

  const topLeaderboard = leaderboard.slice(0, 8);
  const modeLabel = t.modes[mode].label;

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:py-10">
      {/* Hero Summary Card */}
      <motion.section
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.32 }}
        className="grid grid-cols-1 gap-6 rounded-3xl border border-white/12 bg-slate-950/75 p-6 sm:p-8 backdrop-blur-md lg:grid-cols-12 lg:items-center"
      >
        {/* Trophy Badge Visual */}
        <div className="flex justify-center lg:col-span-4">
          <div className="relative h-52 w-52 overflow-hidden rounded-3xl border border-white/15 bg-slate-900 shadow-2xl shadow-violet-950/50 sm:h-60 sm:w-60">
            {!trophyError ? (
              <img
                src="/src/assets/images/trophy_champion_badge_1796241132711.jpg"
                alt="Achievement trophy badge"
                referrerPolicy="no-referrer"
                onError={() => setTrophyError(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-violet-700 via-blue-700 to-pink-600">
                <Trophy className="h-20 w-20 text-white" />
              </div>
            )}
          </div>
        </div>

        {/* Score Breakdown & Motivational Message */}
        <div className="lg:col-span-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs font-medium text-slate-300">
              {t.results.finalResults} · {nickname} · {modeLabel}
            </p>
            <LanguageSwitcher value={languageMode} onChange={onLanguageChange} compact />
          </div>

          <div className="mt-2 flex flex-wrap items-center gap-2.5">
            <Award className={`h-6 w-6 ${achievement.accent}`} aria-hidden="true" />
            <h1 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              {isRuPrimary ? achievement.titleRu : achievement.title}
            </h1>
          </div>
          {showRuSubtitles && (
            <p className="mt-1 text-sm font-semibold text-blue-200">{achievement.titleRu}</p>
          )}

          <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-200">
            {isRuPrimary ? achievement.messageRu : achievement.messageEn}
          </p>
          {showRuSubtitles && (
            <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-blue-200/85">
              {achievement.messageRu}
            </p>
          )}

          {/* 4-Metric Results Row */}
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-2xl border border-white/10 bg-slate-900/80 p-4">
              <span className="block text-xs font-medium text-slate-400">
                {t.results.totalPoints}
              </span>
              <span className="mt-1 block font-display text-2xl font-extrabold text-white tabular-nums">
                {totalScore.toLocaleString()}
              </span>
            </div>

            <div className="rounded-2xl border border-white/10 bg-slate-900/80 p-4">
              <span className="block text-xs font-medium text-slate-400">
                {t.results.correctAnswers}
              </span>
              <span className="mt-1 block font-display text-2xl font-extrabold text-emerald-300 tabular-nums">
                {correctCount} / {totalQuestions}
              </span>
            </div>

            <div className="rounded-2xl border border-white/10 bg-slate-900/80 p-4">
              <span className="block text-xs font-medium text-slate-400">
                {t.results.accuracy}
              </span>
              <span className="mt-1 block font-display text-2xl font-extrabold text-blue-300 tabular-nums">
                {accuracy}%
              </span>
            </div>

            <div className="rounded-2xl border border-white/10 bg-slate-900/80 p-4">
              <span className="block text-xs font-medium text-slate-400">
                {t.results.bestStreak}
              </span>
              <span className="mt-1 inline-flex items-center gap-1 font-display text-2xl font-extrabold text-pink-300 tabular-nums">
                <Flame className="h-5 w-5" aria-hidden="true" />
                {bestStreak}x
              </span>
            </div>
          </div>

          {/* Primary Actions */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onRestart}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 via-blue-600 to-pink-600 px-5 py-3 text-sm font-bold text-white shadow-lg hover:brightness-110 transition-all cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>{t.results.playAgain}</span>
            </button>

            <button
              type="button"
              onClick={onBackToLobby}
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-slate-900 px-4 py-3 text-sm font-semibold text-white hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
              <span>{t.results.changeLevel}</span>
            </button>

            <button
              type="button"
              onClick={onOpenGlossary}
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-slate-900 px-4 py-3 text-sm font-semibold text-slate-200 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              <span>{t.results.reviewGlossary}</span>
            </button>
          </div>
        </div>
      </motion.section>

      {/* Final Leaderboard + Answer Review Split */}
      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Leaderboard Panel */}
        <section className="rounded-3xl border border-white/12 bg-slate-950/70 p-6 lg:col-span-5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Trophy className="h-5 w-5 text-amber-300" aria-hidden="true" />
              <h2 className="font-display text-xl font-bold text-white">
                {t.results.finalLeaderboard}
              </h2>
            </div>
            <span className="text-xs text-slate-400 tabular-nums">
              {t.results.topRuns(topLeaderboard.length)}
            </span>
          </div>

          <div className="mt-4 divide-y divide-white/10">
            {topLeaderboard.map((entry, idx) => {
              const isCurrent = entry.id === latestEntryId;
              return (
                <div
                  key={entry.id}
                  className={`flex items-center justify-between gap-3 py-3 px-3 rounded-xl ${
                    isCurrent ? 'bg-violet-600/20 border border-violet-400/40 my-1' : ''
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`w-6 text-center font-display text-sm font-extrabold tabular-nums ${
                        idx === 0
                          ? 'text-amber-300'
                          : idx === 1
                            ? 'text-slate-200'
                            : idx === 2
                              ? 'text-orange-300'
                              : 'text-slate-400'
                      }`}
                    >
                      #{idx + 1}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-white">
                        {entry.nickname} {isCurrent ? t.results.youSuffix : ''}
                      </p>
                      <p className="text-xs text-slate-400 tabular-nums">
                        {entry.accuracy}% · {t.modes[entry.mode].label}
                      </p>
                    </div>
                  </div>

                  <span className="font-display text-base font-extrabold text-white tabular-nums shrink-0">
                    {entry.score.toLocaleString()}
                  </span>
                </div>
              );
            })}
          </div>
        </section>

        {/* Answer Review Panel */}
        <section className="rounded-3xl border border-white/12 bg-slate-950/70 p-6 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-xl font-bold text-white">
              {t.results.answerBreakdown}
            </h2>

            <div className="flex items-center gap-1 rounded-xl border border-white/10 bg-slate-900 p-1">
              <button
                type="button"
                onClick={() => setFilterReview('all')}
                className={`rounded-lg px-3 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                  filterReview === 'all'
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {t.results.allTab(records.length)}
              </button>
              <button
                type="button"
                onClick={() => setFilterReview('missed')}
                className={`rounded-lg px-3 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                  filterReview === 'missed'
                    ? 'bg-rose-600 text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {t.results.missedTab(records.length - correctCount)}
              </button>
            </div>
          </div>

          <div className="mt-4 space-y-3">
            {displayedRecords.length === 0 ? (
              <p className="py-8 text-center text-sm text-emerald-300 font-medium">
                {t.results.perfectMsg}
              </p>
            ) : (
              displayedRecords.map((rec, idx) => (
                <div
                  key={`${rec.question.id}-${idx}`}
                  className="rounded-2xl border border-white/10 bg-slate-900/65 p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-2.5">
                      {rec.isCorrect ? (
                        <CheckCircle2
                          className="mt-0.5 h-5 w-5 text-emerald-400 shrink-0"
                          aria-hidden="true"
                        />
                      ) : (
                        <XCircle
                          className="mt-0.5 h-5 w-5 text-rose-400 shrink-0"
                          aria-hidden="true"
                        />
                      )}
                      <div>
                        <p className="text-xs font-medium text-pink-300">
                          {rec.question.topic} · {t.modes[rec.question.difficulty].label}
                        </p>
                        <p className="mt-1 text-sm font-bold text-white">
                          {isRuPrimary ? rec.question.questionRu : rec.question.questionEn}
                        </p>
                      </div>
                    </div>
                    <span className="font-mono text-xs font-semibold text-slate-300 tabular-nums shrink-0">
                      +{rec.totalEarned}
                    </span>
                  </div>

                  <p className="mt-2.5 text-xs text-emerald-300">
                    <span className="font-semibold">{t.arena.correctAnswerLabel}</span>
                    {isRuPrimary
                      ? rec.question.optionsRu[rec.question.correctIndex]
                      : rec.question.optionsEn[rec.question.correctIndex]}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                    {isRuPrimary ? rec.question.explanationRu : rec.question.explanationEn}
                  </p>
                </div>
              ))
            )}
          </div>
        </section>
      </div>
    </main>
  );
}

import { useState } from 'react';
import { Play, Trash2, Trophy } from 'lucide-react';
import { LanguageMode, LeaderboardEntry, QuizMode } from '../types/quiz';
import { getUiText } from '../i18n/translations';
import { LanguageSwitcher } from './LanguageSwitcher';

interface LeaderboardViewProps {
  entries: LeaderboardEntry[];
  languageMode: LanguageMode;
  onLanguageChange: (mode: LanguageMode) => void;
  onClearHistory: () => void;
  onStartNewGame: () => void;
}

const MODE_TABS: ('all' | QuizMode)[] = ['all', 'beginner', 'intermediate', 'advanced', 'mixed'];

export function LeaderboardView({
  entries,
  languageMode,
  onLanguageChange,
  onClearHistory,
  onStartNewGame,
}: LeaderboardViewProps) {
  const [filterMode, setFilterMode] = useState<'all' | QuizMode>('all');
  const [confirmClear, setConfirmClear] = useState(false);

  const t = getUiText(languageMode);

  const filtered =
    filterMode === 'all' ? entries : entries.filter((item) => item.mode === filterMode);

  return (
    <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:py-10">
      <section className="rounded-3xl border border-white/12 bg-slate-950/75 p-6 sm:p-8 backdrop-blur-md">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-pink-300">{t.leaderboard.kicker}</p>
            <h1 className="mt-1 font-display text-3xl font-extrabold text-white">
              {t.leaderboard.title}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <LanguageSwitcher value={languageMode} onChange={onLanguageChange} compact />

            {entries.length > 0 && !confirmClear && (
              <button
                type="button"
                onClick={() => setConfirmClear(true)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-slate-900 px-3.5 py-2 text-xs font-semibold text-slate-300 hover:text-rose-300 transition-colors cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.leaderboard.resetBoard}</span>
              </button>
            )}

            {confirmClear && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onClearHistory();
                    setConfirmClear(false);
                  }}
                  className="rounded-xl bg-rose-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-rose-500 transition-colors cursor-pointer"
                >
                  {t.leaderboard.confirmClear}
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmClear(false)}
                  className="rounded-xl border border-white/15 px-3 py-2 text-xs font-semibold text-slate-300 hover:text-white cursor-pointer"
                >
                  {t.leaderboard.cancel}
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={onStartNewGame}
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-violet-600 via-blue-600 to-pink-600 px-4 py-2 text-xs sm:text-sm font-bold text-white hover:brightness-110 transition-all cursor-pointer"
            >
              <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
              <span>{t.leaderboard.playRound}</span>
            </button>
          </div>
        </div>

        {/* Mode Filter Bar */}
        <div className="mt-6 flex flex-wrap items-center gap-1.5 rounded-2xl border border-white/10 bg-slate-900/70 p-1.5 w-fit">
          {MODE_TABS.map((tabId) => {
            const label = tabId === 'all' ? t.leaderboard.allRuns : t.modes[tabId].label;
            return (
              <button
                key={tabId}
                type="button"
                onClick={() => setFilterMode(tabId)}
                className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  filterMode === tabId
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        {/* Leaderboard Table or Empty State */}
        {filtered.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-white/10 bg-slate-900/50 px-6 py-12 text-center">
            <Trophy className="mx-auto h-10 w-10 text-amber-300/80" aria-hidden="true" />
            <h2 className="mt-3 font-display text-lg font-bold text-white">
              {t.leaderboard.emptyTitle}
            </h2>
            <p className="mt-1.5 text-sm text-slate-300">{t.leaderboard.emptyDesc}</p>
            <button
              type="button"
              onClick={onStartNewGame}
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-blue-500 transition-colors cursor-pointer"
            >
              <Play className="h-4 w-4 fill-current" aria-hidden="true" />
              <span>{t.leaderboard.startFirst}</span>
            </button>
          </div>
        ) : (
          <div className="mt-6 overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/10 text-xs font-semibold text-slate-400">
                  <th className="py-3 pr-4">{t.leaderboard.cols.rank}</th>
                  <th className="py-3 pr-4">{t.leaderboard.cols.player}</th>
                  <th className="py-3 pr-4">{t.leaderboard.cols.level}</th>
                  <th className="py-3 pr-4">{t.leaderboard.cols.accuracy}</th>
                  <th className="py-3 pr-4">{t.leaderboard.cols.streak}</th>
                  <th className="py-3 text-right">{t.leaderboard.cols.score}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-sm">
                {filtered.map((entry, idx) => (
                  <tr key={entry.id} className="hover:bg-white/[0.03]">
                    <td className="py-3.5 pr-4 font-display font-extrabold tabular-nums text-slate-200">
                      #{idx + 1}
                    </td>
                    <td className="py-3.5 pr-4">
                      <span className="block font-bold text-white">{entry.nickname}</span>
                      <span className="block text-xs text-slate-400">{entry.badgeTitle}</span>
                    </td>
                    <td className="py-3.5 pr-4 text-slate-300">{t.modes[entry.mode].label}</td>
                    <td className="py-3.5 pr-4 font-medium text-emerald-300 tabular-nums">
                      {entry.accuracy}% ({entry.correctCount}/{entry.totalQuestions})
                    </td>
                    <td className="py-3.5 pr-4 text-pink-300 tabular-nums">{entry.bestStreak}x</td>
                    <td className="py-3.5 text-right font-display font-extrabold text-white tabular-nums">
                      {entry.score.toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </main>
  );
}

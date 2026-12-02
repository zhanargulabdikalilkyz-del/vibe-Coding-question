import { useState } from 'react';
import { motion } from 'motion/react';
import { Flame, Lightbulb, Music, Play, Sparkles, Volume2, VolumeX, Zap } from 'lucide-react';
import { LanguageMode, QuizMode } from '../types/quiz';
import { QUIZ_QUESTIONS } from '../data/questions';
import { getUiText } from '../i18n/translations';
import { LanguageSwitcher } from './LanguageSwitcher';

interface LobbyViewProps {
  nickname: string;
  onNicknameChange: (value: string) => void;
  selectedMode: QuizMode;
  onModeChange: (mode: QuizMode) => void;
  questionCount: number;
  onQuestionCountChange: (count: number) => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  musicEnabled: boolean;
  onToggleMusic: () => void;
  languageMode: LanguageMode;
  onLanguageChange: (mode: LanguageMode) => void;
  onStartGame: () => void;
}

const MODE_IDS: QuizMode[] = ['beginner', 'intermediate', 'advanced', 'mixed'];

export function LobbyView({
  nickname,
  onNicknameChange,
  selectedMode,
  onModeChange,
  questionCount,
  onQuestionCountChange,
  soundEnabled,
  onToggleSound,
  musicEnabled,
  onToggleMusic,
  languageMode,
  onLanguageChange,
  onStartGame,
}: LobbyViewProps) {
  const [imageError, setImageError] = useState(false);
  const [nicknameError, setNicknameError] = useState('');

  const t = getUiText(languageMode);

  const availablePoolCount =
    selectedMode === 'mixed'
      ? QUIZ_QUESTIONS.length
      : QUIZ_QUESTIONS.filter((q) => q.difficulty === selectedMode).length;

  const countOptions = selectedMode === 'mixed' ? [10, 15, 36] : [6, 10, 12];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nickname.trim()) {
      setNicknameError(t.lobby.nicknameError);
      return;
    }
    setNicknameError('');
    onStartGame();
  };

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:py-12">
      {/* Two-Column Hero Split */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
        {/* Left: Title + Game Setup Form */}
        <motion.section
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="flex flex-col justify-between rounded-3xl border border-white/12 bg-slate-950/65 p-6 sm:p-8 backdrop-blur-md lg:col-span-7"
        >
          <div>
            <p className="text-xs font-medium tracking-wide text-pink-300">{t.lobby.kicker}</p>
            <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl [text-wrap:balance]">
              {t.lobby.headline}
            </h1>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-slate-300">
              {t.lobby.subhead}
            </p>
            {languageMode === 'bilingual' && (
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-blue-200/90">
                Отвечайте на вопросы на время, получайте бонусы за скорость и изучайте
                ключевые термины вайб-кодинга на понятных примерах.
              </p>
            )}
          </div>

          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            {/* Nickname Input */}
            <div>
              <label
                htmlFor="player-nickname"
                className="block text-sm font-semibold text-slate-200"
              >
                {t.lobby.nicknameLabel}
              </label>
              <input
                id="player-nickname"
                type="text"
                maxLength={24}
                value={nickname}
                onChange={(e) => {
                  onNicknameChange(e.target.value);
                  if (nicknameError) setNicknameError('');
                }}
                placeholder={t.lobby.nicknamePlaceholder}
                className="mt-2 w-full rounded-2xl border border-white/15 bg-slate-900/90 px-4 py-3.5 text-base font-medium text-white placeholder:text-slate-400 focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-500/40"
              />
              {nicknameError && (
                <p className="mt-1.5 text-xs font-medium text-rose-400" role="alert">
                  {nicknameError}
                </p>
              )}
            </div>

            {/* Difficulty Segmented Selector */}
            <div>
              <div className="flex items-center justify-between text-sm">
                <span className="font-semibold text-slate-200">{t.lobby.difficultyLabel}</span>
                <span className="text-xs text-slate-400 tabular-nums">
                  {t.lobby.questionsAvailable(availablePoolCount)}
                </span>
              </div>
              <div className="mt-2 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {MODE_IDS.map((modeId) => {
                  const active = selectedMode === modeId;
                  const modeCopy = t.modes[modeId];
                  return (
                    <button
                      key={modeId}
                      type="button"
                      onClick={() => onModeChange(modeId)}
                      className={`flex flex-col items-start rounded-2xl border px-3.5 py-3 text-left transition-all cursor-pointer ${
                        active
                          ? 'border-pink-400 bg-gradient-to-br from-violet-600/35 via-blue-600/25 to-pink-600/30 text-white shadow-md shadow-violet-950/40'
                          : 'border-white/10 bg-slate-900/60 text-slate-300 hover:border-white/25 hover:text-white'
                      }`}
                    >
                      <span className="text-sm font-bold whitespace-nowrap">{modeCopy.label}</span>
                      <span className="mt-0.5 text-xs text-slate-300/80 tabular-nums">
                        {modeCopy.timer}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Round Size + Language Switcher + Sound Toggle */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <div className="flex items-center gap-1.5 rounded-xl border border-white/10 bg-slate-900/70 p-1">
                {countOptions.map((cnt) => {
                  const active = questionCount === cnt;
                  return (
                    <button
                      key={cnt}
                      type="button"
                      onClick={() => onQuestionCountChange(cnt)}
                      className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer tabular-nums ${
                        active
                          ? 'bg-blue-600 text-white'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      {cnt === availablePoolCount ? t.lobby.allCount(cnt) : t.lobby.qsCount(cnt)}
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <LanguageSwitcher value={languageMode} onChange={onLanguageChange} />

                <button
                  type="button"
                  onClick={onToggleMusic}
                  aria-pressed={musicEnabled}
                  className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    musicEnabled
                      ? 'border-pink-400/50 bg-pink-500/20 text-pink-200'
                      : 'border-white/15 bg-slate-900/70 text-slate-400 hover:text-white'
                  }`}
                >
                  <Music className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{musicEnabled ? t.lobby.komuzOn : t.lobby.komuzOff}</span>
                </button>

                <button
                  type="button"
                  onClick={onToggleSound}
                  aria-pressed={soundEnabled}
                  className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    soundEnabled
                      ? 'border-violet-400/50 bg-violet-500/20 text-violet-200'
                      : 'border-white/15 bg-slate-900/70 text-slate-400 hover:text-white'
                  }`}
                >
                  {soundEnabled ? (
                    <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  <span>{soundEnabled ? t.lobby.soundOn : t.lobby.soundOff}</span>
                </button>
              </div>
            </div>

            {/* Primary Start CTA */}
            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-violet-600 via-blue-600 to-pink-600 px-6 py-4 font-display text-lg font-bold text-white shadow-xl shadow-violet-950/50 transition-transform hover:scale-[1.01] active:scale-[0.99] cursor-pointer"
            >
              <Play className="h-5 w-5 fill-current" aria-hidden="true" />
              <span>{t.lobby.startGame}</span>
            </button>
          </form>
        </motion.section>

        {/* Right: Hero Visual Frame */}
        <motion.aside
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.06 }}
          className="relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/12 bg-slate-950/65 lg:col-span-5"
        >
          <div className="relative h-64 w-full sm:h-80 lg:h-full lg:min-h-[420px]">
            {!imageError ? (
              <img
                src="/src/assets/images/vibe_coding_hero_1796241132893.jpg"
                alt="Vibe Coding Challenge workspace with glowing code brackets and geometric quiz shapes"
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-violet-900/60 via-blue-900/50 to-pink-900/50 p-8">
                <Sparkles className="h-16 w-16 text-pink-300" />
              </div>
            )}

            <div className="absolute inset-0 bg-gradient-to-t from-[#0B091E] via-[#0B091E]/35 to-transparent" />

            <div className="absolute inset-x-0 bottom-0 p-6">
              <p className="text-xs font-medium text-blue-300">{t.lobby.heroKicker}</p>
              <h2 className="mt-1 font-display text-xl font-bold text-white">
                {t.lobby.heroTitle}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                {t.lobby.heroDesc}
              </p>
            </div>
          </div>
        </motion.aside>
      </div>

      {/* 3-Column Feature Strip */}
      <section className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-white/10 bg-slate-950/55 p-5">
          <div className="flex items-center gap-2.5">
            <Zap className="h-5 w-5 text-blue-400" aria-hidden="true" />
            <h3 className="font-display text-base font-bold text-white">
              {t.lobby.cards[0].title}
            </h3>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">{t.lobby.cards[0].desc}</p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-slate-950/55 p-5">
          <div className="flex items-center gap-2.5">
            <Flame className="h-5 w-5 text-pink-400" aria-hidden="true" />
            <h3 className="font-display text-base font-bold text-white">
              {t.lobby.cards[1].title}
            </h3>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">{t.lobby.cards[1].desc}</p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-slate-950/55 p-5">
          <div className="flex items-center gap-2.5">
            <Lightbulb className="h-5 w-5 text-violet-400" aria-hidden="true" />
            <h3 className="font-display text-base font-bold text-white">
              {t.lobby.cards[2].title}
            </h3>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">{t.lobby.cards[2].desc}</p>
        </div>
      </section>
    </main>
  );
}

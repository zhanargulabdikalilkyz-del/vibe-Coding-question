import { BookOpen, Play, Trophy } from 'lucide-react';
import { AppView, LanguageMode } from '../types/quiz';
import { getUiText } from '../i18n/translations';

interface NavbarProps {
  currentView: AppView;
  languageMode: LanguageMode;
  onNavigate: (view: AppView) => void;
  onQuickStart: () => void;
}

export function Navbar({ currentView, languageMode, onNavigate, onQuickStart }: NavbarProps) {
  const isPlaying = currentView === 'playing';
  const t = getUiText(languageMode);

  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-[#0B091E]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6">
        {/* Zone 1: Single-element Brand Wordmark */}
        <button
          type="button"
          onClick={() => onNavigate('lobby')}
          className="font-display text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0 hover:text-pink-300 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400 cursor-pointer"
        >
          {t.brand}
        </button>

        {/* Zone 2: Concise single-line text navigation links */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          <button
            type="button"
            onClick={() => onNavigate('lobby')}
            className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
              currentView === 'lobby' || currentView === 'playing' || currentView === 'results'
                ? 'border-pink-400 text-white'
                : 'border-transparent text-slate-300 hover:text-white'
            }`}
          >
            {t.nav.playQuiz}
          </button>
          <button
            type="button"
            onClick={() => onNavigate('glossary')}
            className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
              currentView === 'glossary'
                ? 'border-pink-400 text-white'
                : 'border-transparent text-slate-300 hover:text-white'
            }`}
          >
            <BookOpen className="h-4 w-4" aria-hidden="true" />
            <span>{t.nav.glossary}</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('leaderboard')}
            className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
              currentView === 'leaderboard'
                ? 'border-pink-400 text-white'
                : 'border-transparent text-slate-300 hover:text-white'
            }`}
          >
            <Trophy className="h-4 w-4" aria-hidden="true" />
            <span>{t.nav.leaderboard}</span>
          </button>
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center shrink-0">
          {isPlaying ? (
            <button
              type="button"
              onClick={() => onNavigate('lobby')}
              className="rounded-xl border border-white/20 bg-white/10 px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-white/15 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t.nav.exitGame}
            </button>
          ) : (
            <button
              type="button"
              onClick={onQuickStart}
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-violet-600 via-blue-600 to-pink-600 px-4 py-2 text-xs sm:text-sm font-semibold text-white shadow-lg shadow-violet-950/40 hover:brightness-110 transition-all whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
              <span>{t.nav.startQuiz}</span>
            </button>
          )}
        </div>
      </div>

      {/* Compact mobile sub-nav */}
      {!isPlaying && (
        <div className="flex md:hidden items-center justify-around border-t border-white/10 px-4 py-2 text-xs font-medium">
          <button
            type="button"
            onClick={() => onNavigate('lobby')}
            className={`whitespace-nowrap px-2 py-1 rounded-md ${
              currentView === 'lobby' || currentView === 'results' ? 'text-pink-300 font-semibold' : 'text-slate-300'
            }`}
          >
            {t.nav.playQuiz}
          </button>
          <button
            type="button"
            onClick={() => onNavigate('glossary')}
            className={`whitespace-nowrap px-2 py-1 rounded-md ${
              currentView === 'glossary' ? 'text-pink-300 font-semibold' : 'text-slate-300'
            }`}
          >
            {t.nav.glossary}
          </button>
          <button
            type="button"
            onClick={() => onNavigate('leaderboard')}
            className={`whitespace-nowrap px-2 py-1 rounded-md ${
              currentView === 'leaderboard' ? 'text-pink-300 font-semibold' : 'text-slate-300'
            }`}
          >
            {t.nav.leaderboard}
          </button>
        </div>
      )}
    </header>
  );
}

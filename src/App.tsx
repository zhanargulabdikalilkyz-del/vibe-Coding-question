import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { LobbyView } from './components/LobbyView';
import { QuizArena } from './components/QuizArena';
import { ResultsView, getAchievementInfo } from './components/ResultsView';
import { GlossaryView } from './components/GlossaryView';
import { LeaderboardView } from './components/LeaderboardView';
import { buildShuffledRound } from './data/questions';
import { getUiText } from './i18n/translations';
import {
  AnsweredRecord,
  AppView,
  LanguageMode,
  LeaderboardEntry,
  QuizMode,
  ShuffledQuizQuestion,
} from './types/quiz';
import { soundEngine } from './utils/sound';
import {
  clearLeaderboard,
  loadLeaderboard,
  loadPrefs,
  saveLeaderboardEntry,
  savePrefs,
} from './utils/storage';

export default function App() {
  const initialPrefs = loadPrefs();

  const [view, setView] = useState<AppView>('lobby');
  const [nickname, setNickname] = useState<string>(initialPrefs.nickname);
  const [selectedMode, setSelectedMode] = useState<QuizMode>('beginner');
  const [questionCount, setQuestionCount] = useState<number>(10);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(initialPrefs.soundEnabled);
  const [musicEnabled, setMusicEnabled] = useState<boolean>(initialPrefs.musicEnabled);
  const [languageMode, setLanguageMode] = useState<LanguageMode>(initialPrefs.languageMode);

  const [roundQuestions, setRoundQuestions] = useState<ShuffledQuizQuestion[]>([]);
  const [roundId, setRoundId] = useState<number>(0);
  const [lastRecords, setLastRecords] = useState<AnsweredRecord[]>([]);
  const [lastScore, setLastScore] = useState<number>(0);
  const [lastBestStreak, setLastBestStreak] = useState<number>(0);
  const [latestEntryId, setLatestEntryId] = useState<string | null>(null);
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>(() => loadLeaderboard());

  const t = getUiText(languageMode);

  useEffect(() => {
    soundEngine.setEnabled(soundEnabled);
    soundEngine.setMusicEnabled(musicEnabled);
    savePrefs({ nickname, soundEnabled, musicEnabled, languageMode });
  }, [nickname, soundEnabled, musicEnabled, languageMode]);

  const handleModeChange = (mode: QuizMode) => {
    soundEngine.playClick();
    setSelectedMode(mode);
    setQuestionCount((prev) => {
      if (mode === 'mixed') {
        return [10, 15, 36].includes(prev) ? prev : 10;
      }
      return [6, 10, 12].includes(prev) ? prev : 10;
    });
  };

  const startQuizRound = (overrideNickname?: string) => {
    const activeNick = (overrideNickname ?? nickname).trim() || 'VibeCoder';
    if (!nickname.trim()) {
      setNickname(activeNick);
    }

    const questions = buildShuffledRound(selectedMode, questionCount);
    setRoundQuestions(questions);
    setRoundId((prev) => prev + 1);
    setLastRecords([]);
    setLastScore(0);
    setLastBestStreak(0);
    setLatestEntryId(null);
    soundEngine.playStart();
    setView('playing');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleQuickStart = () => {
    if (view === 'lobby' && !nickname.trim()) {
      const input = document.getElementById('player-nickname');
      input?.focus();
      return;
    }
    startQuizRound();
  };

  const handleCompleteQuiz = (
    records: AnsweredRecord[],
    totalScore: number,
    bestStreak: number
  ) => {
    const correctCount = records.filter((r) => r.isCorrect).length;
    const totalQuestions = records.length;
    const accuracy = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;
    const activeNick = nickname.trim() || 'VibeCoder';
    const badge = getAchievementInfo(accuracy, activeNick);

    const entry: LeaderboardEntry = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      nickname: activeNick,
      score: totalScore,
      correctCount,
      totalQuestions,
      accuracy,
      mode: selectedMode,
      bestStreak,
      badgeTitle: languageMode === 'ru' ? badge.titleRu : badge.title,
      playedAt: new Date().toISOString(),
    };

    const updatedBoard = saveLeaderboardEntry(entry);
    setLeaderboard(updatedBoard);
    setLatestEntryId(entry.id);
    setLastRecords(records);
    setLastScore(totalScore);
    setLastBestStreak(bestStreak);
    setView('results');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleSound = () => {
    setSoundEnabled((prev) => {
      const next = !prev;
      soundEngine.setEnabled(next);
      if (next) soundEngine.playClick();
      return next;
    });
  };

  const handleToggleMusic = () => {
    setMusicEnabled((prev) => {
      const next = !prev;
      soundEngine.setMusicEnabled(next);
      soundEngine.playClick();
      return next;
    });
  };

  const handleLanguageChange = (mode: LanguageMode) => {
    soundEngine.playClick();
    setLanguageMode(mode);
  };

  const handleNavigate = (target: AppView) => {
    soundEngine.stopKomuzMelody();
    soundEngine.playClick();
    setView(target);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="vibe-arena-bg min-h-screen flex flex-col text-slate-50">
      <Navbar
        currentView={view}
        languageMode={languageMode}
        onNavigate={handleNavigate}
        onQuickStart={handleQuickStart}
      />

      <div className="flex-1">
        {view === 'lobby' && (
          <LobbyView
            nickname={nickname}
            onNicknameChange={setNickname}
            selectedMode={selectedMode}
            onModeChange={handleModeChange}
            questionCount={questionCount}
            onQuestionCountChange={(cnt) => {
              soundEngine.playClick();
              setQuestionCount(cnt);
            }}
            soundEnabled={soundEnabled}
            onToggleSound={handleToggleSound}
            musicEnabled={musicEnabled}
            onToggleMusic={handleToggleMusic}
            languageMode={languageMode}
            onLanguageChange={handleLanguageChange}
            onStartGame={() => startQuizRound()}
          />
        )}

        {view === 'playing' && roundQuestions.length > 0 && (
          <QuizArena
            key={roundId}
            nickname={nickname.trim() || 'VibeCoder'}
            questions={roundQuestions}
            soundEnabled={soundEnabled}
            onToggleSound={handleToggleSound}
            musicEnabled={musicEnabled}
            onToggleMusic={handleToggleMusic}
            languageMode={languageMode}
            onLanguageChange={handleLanguageChange}
            onCompleteQuiz={handleCompleteQuiz}
          />
        )}

        {view === 'results' && (
          <ResultsView
            nickname={nickname.trim() || 'VibeCoder'}
            mode={selectedMode}
            records={lastRecords}
            totalScore={lastScore}
            bestStreak={lastBestStreak}
            leaderboard={leaderboard}
            latestEntryId={latestEntryId}
            languageMode={languageMode}
            onLanguageChange={handleLanguageChange}
            onRestart={() => startQuizRound()}
            onBackToLobby={() => handleNavigate('lobby')}
            onOpenGlossary={() => handleNavigate('glossary')}
          />
        )}

        {view === 'glossary' && (
          <GlossaryView
            languageMode={languageMode}
            onLanguageChange={handleLanguageChange}
            onStartQuiz={() => handleNavigate('lobby')}
          />
        )}

        {view === 'leaderboard' && (
          <LeaderboardView
            entries={leaderboard}
            languageMode={languageMode}
            onLanguageChange={handleLanguageChange}
            onClearHistory={() => {
              clearLeaderboard();
              setLeaderboard([]);
            }}
            onStartNewGame={() => handleNavigate('lobby')}
          />
        )}
      </div>

      <footer className="border-t border-white/10 py-5 text-center text-xs text-slate-400">
        {t.footer}
      </footer>
    </div>
  );
}

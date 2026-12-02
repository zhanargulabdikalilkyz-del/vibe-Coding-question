import { LanguageMode, LeaderboardEntry } from '../types/quiz';

const LEADERBOARD_KEY = 'vibe_coding_challenge_leaderboard_v1';
const PREFS_KEY = 'vibe_coding_challenge_prefs_v1';

export interface PlayerPrefs {
  nickname: string;
  soundEnabled: boolean;
  musicEnabled: boolean;
  languageMode: LanguageMode;
}

const DEFAULT_PREFS: PlayerPrefs = {
  nickname: '',
  soundEnabled: true,
  musicEnabled: true,
  languageMode: 'en',
};

export function loadPrefs(): PlayerPrefs {
  try {
    const raw = localStorage.getItem(PREFS_KEY);
    if (!raw) return DEFAULT_PREFS;
    const parsed = JSON.parse(raw) as Partial<PlayerPrefs> & { showRussian?: boolean };
    let languageMode: LanguageMode = 'en';
    if (
      parsed.languageMode === 'en' ||
      parsed.languageMode === 'ru' ||
      parsed.languageMode === 'bilingual'
    ) {
      languageMode = parsed.languageMode;
    } else if (parsed.showRussian === true) {
      languageMode = 'bilingual';
    }

    return {
      nickname: typeof parsed.nickname === 'string' ? parsed.nickname : '',
      soundEnabled: typeof parsed.soundEnabled === 'boolean' ? parsed.soundEnabled : true,
      musicEnabled: typeof parsed.musicEnabled === 'boolean' ? parsed.musicEnabled : true,
      languageMode,
    };
  } catch {
    return DEFAULT_PREFS;
  }
}

export function savePrefs(prefs: PlayerPrefs): void {
  try {
    localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function loadLeaderboard(): LeaderboardEntry[] {
  try {
    const raw = localStorage.getItem(LEADERBOARD_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return (parsed as LeaderboardEntry[]).sort((a, b) => b.score - a.score);
  } catch {
    return [];
  }
}

export function saveLeaderboardEntry(entry: LeaderboardEntry): LeaderboardEntry[] {
  const existing = loadLeaderboard();
  const updated = [entry, ...existing]
    .sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      return b.accuracy - a.accuracy;
    })
    .slice(0, 50);

  try {
    localStorage.setItem(LEADERBOARD_KEY, JSON.stringify(updated));
  } catch {
    // Ignore storage quota errors gracefully
  }
  return updated;
}

export function clearLeaderboard(): void {
  try {
    localStorage.removeItem(LEADERBOARD_KEY);
  } catch {
    // Ignore
  }
}

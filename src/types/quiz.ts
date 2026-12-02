export type DifficultyLevel = 'beginner' | 'intermediate' | 'advanced';

export type QuizMode = DifficultyLevel | 'mixed';

export type LanguageMode = 'en' | 'ru' | 'bilingual';

export type GlossaryTopic =
  | 'Vibe Coding'
  | 'Prompt Engineering'
  | 'AI Agent'
  | 'Large Language Model (LLM)'
  | 'API'
  | 'Frontend'
  | 'Backend'
  | 'Full Stack'
  | 'UI (User Interface)'
  | 'UX (User Experience)'
  | 'HTML'
  | 'CSS'
  | 'JavaScript'
  | 'Debugging'
  | 'Deployment'
  | 'Database'
  | 'GitHub'
  | 'Repository'
  | 'Authentication'
  | 'Hosting'
  | 'Token'
  | 'Context Window'
  | 'AI Hallucination'
  | 'No-Code'
  | 'Low-Code';

export interface QuizQuestion {
  id: string;
  topic: GlossaryTopic;
  difficulty: DifficultyLevel;
  questionEn: string;
  questionRu: string;
  optionsEn: [string, string, string, string];
  optionsRu: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanationEn: string;
  explanationRu: string;
  exampleEn: string;
  exampleRu: string;
  codeSnippet?: string;
}

export interface ShuffledQuizQuestion extends Omit<QuizQuestion, 'optionsEn' | 'optionsRu' | 'correctIndex'> {
  optionsEn: string[];
  optionsRu: string[];
  correctIndex: number;
}

export interface GlossaryEntry {
  id: number;
  term: GlossaryTopic;
  termRu: string;
  group: 'AI & Prompting' | 'Web & Interface' | 'Backend & Data' | 'Workflow & Shipping';
  definitionEn: string;
  definitionRu: string;
  vibeExampleEn: string;
  vibeExampleRu: string;
}

export interface AnsweredRecord {
  question: ShuffledQuizQuestion;
  selectedIndex: number | null;
  isCorrect: boolean;
  timedOut: boolean;
  timeRemainingSec: number;
  timeLimitSec: number;
  basePoints: number;
  speedBonus: number;
  streakBonus: number;
  totalEarned: number;
}

export interface LeaderboardEntry {
  id: string;
  nickname: string;
  score: number;
  correctCount: number;
  totalQuestions: number;
  accuracy: number;
  mode: QuizMode;
  bestStreak: number;
  badgeTitle: string;
  playedAt: string;
}

export type AppView = 'lobby' | 'playing' | 'results' | 'glossary' | 'leaderboard';

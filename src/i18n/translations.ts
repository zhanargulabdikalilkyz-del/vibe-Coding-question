import { GlossaryEntry, LanguageMode, QuizMode } from '../types/quiz';

export function getUiText(languageMode: LanguageMode) {
  const isRu = languageMode === 'ru';

  return {
    brand: 'Vibe Coding Challenge',
    nav: {
      playQuiz: isRu ? 'Викторина' : 'Play Quiz',
      glossary: isRu ? 'Глоссарий' : 'Glossary',
      leaderboard: isRu ? 'Лидеры' : 'Leaderboard',
      startQuiz: isRu ? 'Начать игру' : 'Start Quiz',
      exitGame: isRu ? 'Выйти' : 'Exit Game',
    },
    lobby: {
      kicker: isRu
        ? 'Интерактивный EdTech-квиз · 25 терминов вайб-кодинга · Режим обучения'
        : 'Interactive EdTech Quiz · 25 Vibe Coding Terms · Instant Learning Mode',
      headline: isRu
        ? 'Освойте язык вайб-кодинга в игре'
        : 'Master the Language of Vibe Coding',
      subhead: isRu
        ? 'Отвечайте на вопросы на время в стиле Kahoot, получайте бонусы за скорость и серию побед и изучайте каждый термин на понятных примерах.'
        : 'Race the clock in fast Kahoot-style rounds, earn speed and streak bonuses, and unlock clear beginner explanations with real project examples after every question.',
      nicknameLabel: isRu ? 'Никнейм игрока' : 'Player Nickname',
      nicknamePlaceholder: isRu
        ? 'Введите ваш ник (например: Alex, VibeCoder)'
        : 'Enter your nickname (e.g. Alex, VibeCoder)',
      nicknameError: isRu
        ? 'Введите никнейм, чтобы попасть в таблицу лидеров.'
        : 'Please enter a nickname to join the leaderboard.',
      difficultyLabel: isRu ? 'Уровень сложности' : 'Difficulty Level',
      questionsAvailable: (n: number) =>
        isRu ? `Доступно вопросов: ${n}` : `${n} questions available`,
      languageLabel: isRu ? 'Язык' : 'Language',
      soundOn: isRu ? 'Звук вкл' : 'Sound On',
      soundOff: isRu ? 'Без звука' : 'Muted',
      komuzOn: isRu ? 'Комуз вкл' : 'Komuz On',
      komuzOff: isRu ? 'Комуз выкл' : 'Komuz Off',
      startGame: isRu ? 'Начать игру' : 'Start Game',
      allCount: (n: number) => (isRu ? `Все ${n}` : `All ${n}`),
      qsCount: (n: number) => (isRu ? `${n} вопр.` : `${n} Qs`),
      heroKicker: isRu
        ? '25 ключевых тем · Случайный порядок'
        : '25 Essential Topics · Randomized Every Round',
      heroTitle: isRu ? 'Учитесь играя, а не зубря' : 'Learn by Playing, Not Memorizing',
      heroDesc: isRu
        ? 'ИИ-агенты, LLM, промпт-инжиниринг, контекстное окно, API, фуллстек, GitHub, деплой и другие темы.'
        : 'Covers AI Agents, LLMs, Prompt Engineering, Context Windows, APIs, Full Stack, GitHub, Deployment, and more.',
      cards: [
        {
          title: isRu ? 'Бонус за скорость' : 'Speed Bonus Scoring',
          desc: isRu
            ? 'Получайте 1 000 базовых очков за верный ответ и до +500 бонусных очков за быструю реакцию за 15–20 секунд.'
            : 'Score 1,000 base points per correct answer plus up to +500 bonus points for quick thinking within the 15–20 second timer.',
        },
        {
          title: isRu ? 'Множитель за серию' : 'Answer Streak Multipliers',
          desc: isRu
            ? 'Собирайте серию правильных ответов подряд, чтобы получать от +100 до +400 дополнительных очков.'
            : 'Chain consecutive correct answers to trigger streak bonuses (+100 to +400 pts) and climb to the top of the leaderboard.',
        },
        {
          title: isRu ? 'Мгновенное обучение' : 'Instant Learning Mode',
          desc: isRu
            ? 'После каждого ответа открывается простое объяснение и практический пример из реального проекта.'
            : 'Every round reveals the exact explanation, a practical Vibe Coding project example, and optional Russian translations.',
        },
      ],
    },
    modes: {
      beginner: {
        label: isRu ? 'Новичок' : 'Beginner',
        timer: isRu ? '20с / вопр.' : '20s / q',
      },
      intermediate: {
        label: isRu ? 'Средний' : 'Intermediate',
        timer: isRu ? '18с / вопр.' : '18s / q',
      },
      advanced: {
        label: isRu ? 'Продвинутый' : 'Advanced',
        timer: isRu ? '15с / вопр.' : '15s / q',
      },
      mixed: {
        label: isRu ? 'Все уровни' : 'All Levels',
        timer: isRu ? '15–20с' : '15–20s',
      },
    } as Record<QuizMode, { label: string; timer: string }>,
    arena: {
      questionOf: (cur: number, total: number) =>
        isRu ? `Вопрос ${cur} / ${total}` : `Question ${cur} / ${total}`,
      streak: (n: number) => (isRu ? `Серия ${n}x` : `${n}x Streak`),
      scoreLabel: isRu ? 'Очки' : 'Score',
      hurry: isRu ? 'Скорее!' : 'Hurry!',
      correctTag: isRu ? 'Верно' : 'Correct',
      yourPickTag: isRu ? 'Ваш выбор' : 'Your Pick',
      correctHeading: isRu ? 'Отлично! Правильный ответ' : 'Awesome! Correct Answer',
      timeoutHeading: isRu ? 'Время вышло!' : "Time's Up!",
      wrongHeading: isRu
        ? 'Почти! Изучите разбор и двигайтесь дальше'
        : 'Not quite — Learn & Keep Going!',
      pts: isRu ? 'очков' : 'pts',
      base: isRu ? 'База' : 'Base',
      speed: isRu ? 'Скорость' : 'Speed',
      streakWord: isRu ? 'Серия' : 'Streak',
      correctAnswerLabel: isRu ? 'Правильный ответ: ' : 'Correct answer: ',
      whyMatters: isRu ? 'Почему это важно · Объяснение' : 'Why This Matters · Explanation',
      realExample: isRu ? 'Пример из реального проекта' : 'Real Vibe Coding Example',
      nextQuestion: isRu ? 'Следующий вопрос' : 'Next Question',
      seeResults: isRu ? 'Итоги игры' : 'See Final Results',
    },
    results: {
      finalResults: isRu ? 'Итоги игры' : 'Final Results',
      totalPoints: isRu ? 'Всего очков' : 'Total Points',
      correctAnswers: isRu ? 'Верных ответов' : 'Correct Answers',
      accuracy: isRu ? 'Точность' : 'Accuracy',
      bestStreak: isRu ? 'Лучшая серия' : 'Best Streak',
      playAgain: isRu ? 'Сыграть ещё раз' : 'Play Again',
      changeLevel: isRu ? 'Сменить уровень' : 'Change Level',
      reviewGlossary: isRu ? 'Открыть глоссарий' : 'Review Glossary',
      finalLeaderboard: isRu ? 'Таблица лидеров' : 'Final Leaderboard',
      topRuns: (n: number) => (isRu ? `Топ ${n} игр` : `Top ${n} runs`),
      youSuffix: isRu ? '(Вы)' : '(You)',
      answerBreakdown: isRu ? 'Разбор ответов' : 'Answer Breakdown',
      allTab: (n: number) => (isRu ? `Все (${n})` : `All (${n})`),
      missedTab: (n: number) => (isRu ? `Ошибки (${n})` : `Missed (${n})`),
      perfectMsg: isRu
        ? 'Идеальный результат! Вы не допустили ни одной ошибки.'
        : 'Perfect score! You did not miss a single question.',
    },
    leaderboard: {
      kicker: isRu ? 'Зал славы · Сохранено на устройстве' : 'Hall of Fame · Saved Locally',
      title: isRu ? 'Таблица лидеров' : 'Vibe Coding Leaderboard',
      resetBoard: isRu ? 'Очистить' : 'Reset Board',
      confirmClear: isRu ? 'Подтвердить' : 'Confirm Clear',
      cancel: isRu ? 'Отмена' : 'Cancel',
      playRound: isRu ? 'Играть раунд' : 'Play Round',
      allRuns: isRu ? 'Все игры' : 'All Runs',
      emptyTitle: isRu ? 'Завершённых игр пока нет' : 'No completed games recorded yet',
      emptyDesc: isRu
        ? 'Пройдите раунд викторины, чтобы занять 1-е место в таблице лидеров.'
        : 'Finish a quiz round to claim the #1 spot on this device’s leaderboard.',
      startFirst: isRu ? 'Начать первый раунд' : 'Start First Round',
      cols: {
        rank: isRu ? 'Место' : 'Rank',
        player: isRu ? 'Игрок' : 'Player',
        level: isRu ? 'Уровень' : 'Level',
        accuracy: isRu ? 'Точность' : 'Accuracy',
        streak: isRu ? 'Серия' : 'Streak',
        score: isRu ? 'Очки' : 'Score',
      },
    },
    glossary: {
      kicker: isRu
        ? 'Справочник · 25 главных терминов вайб-кодинга'
        : 'Reference Study Deck · 25 Core Vibe Coding Terms',
      title: isRu ? 'Глоссарий вайб-кодинга' : 'Vibe Coding Glossary Explorer',
      subtitle: isRu
        ? 'Изучайте все термины викторины с понятными объяснениями, примерами из реальных проектов и переводом.'
        : 'Review every term tested in the quiz with beginner-friendly definitions, real project examples, and instant Russian translations.',
      testNow: isRu ? 'Проверить знания' : 'Test Yourself Now',
      searchPlaceholder: isRu
        ? 'Поиск термина (например: Токен, API)...'
        : 'Search terms (e.g. Token, API)...',
      emptySearch: (q: string) =>
        isRu ? `По запросу «${q}» ничего не найдено.` : `No glossary terms matched "${q}".`,
      projectLabel: isRu ? 'В проекте вайб-кодинга' : 'In a Vibe Coding Project',
      groups: {
        All: isRu ? 'Все 25' : 'All',
        'AI & Prompting': isRu ? 'ИИ и промпты' : 'AI & Prompting',
        'Web & Interface': isRu ? 'Веб и интерфейс' : 'Web & Interface',
        'Backend & Data': isRu ? 'Бэкенд и данные' : 'Backend & Data',
        'Workflow & Shipping': isRu ? 'Процесс и деплой' : 'Workflow & Shipping',
      } as Record<'All' | GlossaryEntry['group'], string>,
    },
    footer: isRu
      ? 'Vibe Coding Challenge · 25 ключевых терминов · Интерактивный EdTech-квиз'
      : 'Vibe Coding Challenge · 25 Core Glossary Concepts · Interactive EdTech Quiz',
  };
}

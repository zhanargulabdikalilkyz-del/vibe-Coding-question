import { GlossaryEntry } from '../types/quiz';

export const GLOSSARY_ENTRIES: GlossaryEntry[] = [
  {
    id: 1,
    term: 'Vibe Coding',
    termRu: 'Вайб-кодинг',
    group: 'AI & Prompting',
    definitionEn:
      'Building software by describing what you want in plain human language while an AI coding partner writes, updates, and refines the code.',
    definitionRu:
      'Создание программ с помощью описания задач простым человеческим языком, когда ИИ-ассистент пишет, обновляет и улучшает код за вас.',
    vibeExampleEn:
      'Typing "Make a dark-mode habit tracker with a weekly streak chart" and testing the live app right away.',
    vibeExampleRu:
      'Вы пишете: «Сделай трекер привычек в тёмной теме с графиком серии за неделю» — и сразу проверяете готовое приложение.',
  },
  {
    id: 2,
    term: 'Prompt Engineering',
    termRu: 'Промпт-инжиниринг',
    group: 'AI & Prompting',
    definitionEn:
      'The skill of writing clear, structured instructions and examples so an AI gives you the exact result or code you need.',
    definitionRu:
      'Навык составления чётких и структурированных инструкций для ИИ, чтобы получать именно тот результат или код, который вам нужен.',
    vibeExampleEn:
      'Specifying the target audience, color palette, layout sections, and error handling instead of just saying "build a website".',
    vibeExampleRu:
      'Указать целевую аудиторию, цвета, структуру разделов и обработку ошибок вместо общего запроса «сделай сайт».',
  },
  {
    id: 3,
    term: 'AI Agent',
    termRu: 'ИИ-агент',
    group: 'AI & Prompting',
    definitionEn:
      'An AI system that can plan steps, read files, run tools or tests, and fix issues on its own to finish a multi-step goal.',
    definitionRu:
      'ИИ-система, которая умеет сама планировать шаги, читать файлы, запускать инструменты или тесты и исправлять ошибки для достижения цели.',
    vibeExampleEn:
      'An assistant that reads your project files, installs a charting package, builds the dashboard, and fixes a TypeScript error automatically.',
    vibeExampleRu:
      'Ассистент, который читает файлы проекта, устанавливает библиотеку графиков, собирает дашборд и сам чинит ошибку TypeScript.',
  },
  {
    id: 4,
    term: 'Large Language Model (LLM)',
    termRu: 'Большая языковая модель (LLM)',
    group: 'AI & Prompting',
    definitionEn:
      'A powerful AI trained on huge amounts of text and code that predicts and generates human language, explanations, and software.',
    definitionRu:
      'Мощный ИИ, обученный на огромных объёмах текста и кода, который понимает запросы и генерирует ответы, идеи и программный код.',
    vibeExampleEn:
      'The intelligence engine powering your Vibe Coding editor when it understands your request and outputs working React components.',
    vibeExampleRu:
      'Интеллектуальное ядро вашего редактора, которое понимает запрос и выдаёт рабочие React-компоненты.',
  },
  {
    id: 5,
    term: 'API',
    termRu: 'API (Программный интерфейс)',
    group: 'Backend & Data',
    definitionEn:
      'A messenger and rulebook that lets two different apps or services talk to each other and exchange data safely.',
    definitionRu:
      'Посредник и набор правил, который позволяет разным приложениям или сервисам безопасно обмениваться данными.',
    vibeExampleEn:
      'Your weather app asking a weather service API for today’s forecast in Tokyo and displaying the temperature on screen.',
    vibeExampleRu:
      'Ваше приложение погоды запрашивает через API прогноз на сегодня в Токио и показывает температуру на экране.',
  },
  {
    id: 6,
    term: 'Frontend',
    termRu: 'Фронтенд (Клиентская часть)',
    group: 'Web & Interface',
    definitionEn:
      'Everything the user sees and interacts with directly in the browser or mobile app: buttons, colors, animations, and text.',
    definitionRu:
      'Всё, что пользователь видит и с чем взаимодействует в браузере или приложении: кнопки, цвета, анимации и текст.',
    vibeExampleEn:
      'The clickable quiz answer cards, countdown timer bar, and confetti score screen in a browser game.',
    vibeExampleRu:
      'Интерактивные карточки ответов, шкала таймера и экран результатов в браузерной викторине.',
  },
  {
    id: 7,
    term: 'Backend',
    termRu: 'Бэкенд (Серверная часть)',
    group: 'Backend & Data',
    definitionEn:
      'The behind-the-scenes engine running on a server that handles business logic, secret API keys, user accounts, and database storage.',
    definitionRu:
      'Скрытая от глаз часть на сервере, которая отвечает за логику работы, секретные ключи, аккаунты пользователей и работу с базой данных.',
    vibeExampleEn:
      'A server route that checks a user’s password, keeps secret keys hidden, and saves their high score to a database.',
    vibeExampleRu:
      'Серверный маршрут, который проверяет пароль, скрывает секретные ключи и сохраняет рекорд в базу данных.',
  },
  {
    id: 8,
    term: 'Full Stack',
    termRu: 'Фуллстек (Полный цикл)',
    group: 'Backend & Data',
    definitionEn:
      'Building or understanding both the visual Frontend that users touch and the Backend server and database behind it.',
    definitionRu:
      'Разработка и понимание как визуальной части (фронтенда), так и серверной логики с базой данных (бэкенда).',
    vibeExampleEn:
      'Prompting an AI to build a booking page (Frontend) connected to a real reservation server and database (Backend).',
    vibeExampleRu:
      'Создание страницы записи (фронтенд), подключённой к серверу и базе бронирований (бэкенд).',
  },
  {
    id: 9,
    term: 'UI (User Interface)',
    termRu: 'UI (Пользовательский интерфейс)',
    group: 'Web & Interface',
    definitionEn:
      'The visual layout and interactive controls of an app—typography, spacing, icons, buttons, and color contrast.',
    definitionRu:
      'Визуальное оформление и элементы управления: шрифты, отступы, иконки, кнопки и цветовые контрасты.',
    vibeExampleEn:
      'Choosing large readable fonts, crisp answer buttons, and clear icons so players immediately spot where to tap.',
    vibeExampleRu:
      'Выбор крупных читаемых шрифтов, ярких кнопок и понятных иконок, чтобы игрок сразу видел, куда нажимать.',
  },
  {
    id: 10,
    term: 'UX (User Experience)',
    termRu: 'UX (Пользовательский опыт)',
    group: 'Web & Interface',
    definitionEn:
      'How easy, smooth, intuitive, and enjoyable it feels for a real person to use your product from start to finish.',
    definitionRu:
      'То, насколько удобно, понятно и приятно человеку пользоваться продуктом от первого клика до результата.',
    vibeExampleEn:
      'Adding a 1-click nickname input, keyboard shortcuts, and instant explanations after every answer so beginners never feel lost.',
    vibeExampleRu:
      'Добавление быстрого ввода ника, мгновенных объяснений после ответа и понятной навигации, чтобы новичок не путался.',
  },
  {
    id: 11,
    term: 'HTML',
    termRu: 'HTML (Язык разметки)',
    group: 'Web & Interface',
    definitionEn:
      'The structural skeleton of a webpage that defines headings, paragraphs, buttons, images, and links.',
    definitionRu:
      'Структурный скелет веб-страницы, который задаёт заголовки, абзацы, кнопки, изображения и ссылки.',
    vibeExampleEn:
      'Asking the AI to use semantic HTML tags like <header>, <main>, and <button> so screen readers understand the page.',
    vibeExampleRu:
      'Попросить ИИ использовать семантические теги вроде <header>, <main> и <button>, чтобы страница была доступной.',
  },
  {
    id: 12,
    term: 'CSS',
    termRu: 'CSS (Каскадные таблицы стилей)',
    group: 'Web & Interface',
    definitionEn:
      'The styling language that dresses up HTML with colors, gradients, fonts, spacing, responsive grids, and smooth transitions.',
    definitionRu:
      'Язык стилей, который отвечает за внешний вид HTML: цвета, градиенты, шрифты, отступы, сетки и плавные переходы.',
    vibeExampleEn:
      'Telling the AI: "Add a 2-column grid on desktop and stack cards cleanly on mobile using Tailwind CSS."',
    vibeExampleRu:
      'Сказать ИИ: «Сделай сетку в 2 колонки на компьютере и аккуратную стопку карточек на телефоне с помощью Tailwind CSS».',
  },
  {
    id: 13,
    term: 'JavaScript',
    termRu: 'JavaScript (Язык программирования)',
    group: 'Web & Interface',
    definitionEn:
      'The programming language of the web that makes pages interactive—handling clicks, timers, scores, and live data updates.',
    definitionRu:
      'Язык программирования веба, который делает страницы живыми: обрабатывает клики, таймеры, подсчёт очков и обновление данных.',
    vibeExampleEn:
      'Running a countdown timer every second and calculating speed bonus points as soon as a player clicks an answer.',
    vibeExampleRu:
      'Запуск секундного таймера и автоматический расчёт бонусных очков за скорость сразу после нажатия на ответ.',
  },
  {
    id: 14,
    term: 'Debugging',
    termRu: 'Отладка (Дебаггинг)',
    group: 'Workflow & Shipping',
    definitionEn:
      'Finding out why something in your app is broken or behaving strangely, and fixing the root cause.',
    definitionRu:
      'Поиск причины, по которой в приложении что-то сломалось или работает неправильно, и исправление этой ошибки.',
    vibeExampleEn:
      'Pasting a console error message into your AI assistant and saying "The timer keeps running after the quiz ends—fix this bug."',
    vibeExampleRu:
      'Вставить текст ошибки из консоли в чат с ИИ и написать: «Таймер продолжает идти после конца игры — исправь этот баг».',
  },
  {
    id: 15,
    term: 'Deployment',
    termRu: 'Деплой (Публикация)',
    group: 'Workflow & Shipping',
    definitionEn:
      'The process of packaging your finished app and pushing it live to the internet so anyone with a link can use it.',
    definitionRu:
      'Процесс сборки и публикации готового приложения в интернет, чтобы им мог пользоваться любой человек по ссылке.',
    vibeExampleEn:
      'Clicking "Deploy" after testing your Vibe Coded portfolio so you can share the live URL with friends or employers.',
    vibeExampleRu:
      'Нажатие кнопки «Deploy» после проверки проекта, чтобы отправить рабочую ссылку друзьям или заказчикам.',
  },
  {
    id: 16,
    term: 'Database',
    termRu: 'База данных',
    group: 'Backend & Data',
    definitionEn:
      'An organized digital vault that permanently stores app data—like user profiles, quiz scores, orders, or messages—even after refresh.',
    definitionRu:
      'Организованное цифровое хранилище, где данные (профили, рекорды, заказы, сообщения) сохраняются надолго и не пропадают после обновления страницы.',
    vibeExampleEn:
      'Saving every player’s quiz scores in a cloud database so the global leaderboard stays intact across different devices.',
    vibeExampleRu:
      'Сохранение результатов всех игроков в облачной базе данных, чтобы таблица лидеров работала на разных устройствах.',
  },
  {
    id: 17,
    term: 'GitHub',
    termRu: 'GitHub',
    group: 'Workflow & Shipping',
    definitionEn:
      'A popular cloud platform where developers store code, track every version change, and collaborate safely on software projects.',
    definitionRu:
      'Популярная облачная платформа для хранения кода, отслеживания истории изменений и совместной работы над проектами.',
    vibeExampleEn:
      'Connecting your Vibe Coding workspace to GitHub so you have a backup of every working version before trying a risky new feature.',
    vibeExampleRu:
      'Подключение проекта к GitHub, чтобы сохранять резервную копию рабочей версии перед экспериментами с новой функцией.',
  },
  {
    id: 18,
    term: 'Repository',
    termRu: 'Репозиторий',
    group: 'Workflow & Shipping',
    definitionEn:
      'A project’s master folder (often called a "repo") containing all its code files, images, settings, and change history.',
    definitionRu:
      'Главная папка проекта (часто называют «репо»), где хранятся все файлы кода, картинки, настройки и история изменений.',
    vibeExampleEn:
      'Cloning a starter repository from GitHub so your AI editor already has the project structure ready to customize.',
    vibeExampleRu:
      'Копирование стартового репозитория с GitHub, чтобы у вашего ИИ-редактора сразу была готовая основа проекта.',
  },
  {
    id: 19,
    term: 'Authentication',
    termRu: 'Аутентификация',
    group: 'Backend & Data',
    definitionEn:
      'Verifying who a user is—usually via email, password, or Google Sign-In—so they can access their own private data.',
    definitionRu:
      'Проверка личности пользователя (через почту, пароль или вход через Google), чтобы открыть доступ к его личным данным.',
    vibeExampleEn:
      'Adding "Sign in with Google" to a note-taking app so each user only sees their own private notes.',
    vibeExampleRu:
      'Добавление кнопки «Войти через Google» в приложение для заметок, чтобы каждый видел только свои записи.',
  },
  {
    id: 20,
    term: 'Hosting',
    termRu: 'Хостинг',
    group: 'Workflow & Shipping',
    definitionEn:
      'Renting space on always-on computers (servers) connected to the internet so your website stays online 24/7.',
    definitionRu:
      'Аренда места на постоянно работающих серверах в интернете, чтобы ваш сайт был доступен круглосуточно.',
    vibeExampleEn:
      'Using a cloud hosting platform like Vercel, Netlify, or Cloud Run to keep your deployed app fast and reachable worldwide.',
    vibeExampleRu:
      'Использование облачного хостинга вроде Vercel, Netlify или Cloud Run, чтобы опубликованный сайт быстро открывался по всему миру.',
  },
  {
    id: 21,
    term: 'Token',
    termRu: 'Токен',
    group: 'AI & Prompting',
    definitionEn:
      'The small text chunks (roughly 3–4 characters or part of a word) that an LLM reads and writes to measure length and cost.',
    definitionRu:
      'Небольшие фрагменты текста (примерно 3–4 символа или часть слова), которыми языковая модель измеряет объём ввода и ответа.',
    vibeExampleEn:
      'Realizing that pasting a 10,000-line log file uses thousands of tokens, so you share just the 20 relevant error lines instead.',
    vibeExampleRu:
      'Понимание, что лог на 10 000 строк тратит тысячи токенов, поэтому вы отправляете ИИ только 20 нужных строк с ошибкой.',
  },
  {
    id: 22,
    term: 'Context Window',
    termRu: 'Контекстное окно',
    group: 'AI & Prompting',
    definitionEn:
      'The AI’s short-term working memory—the maximum number of tokens (your chat + code files) it can pay attention to at once.',
    definitionRu:
      'Кратковременная рабочая память ИИ — максимальное количество токенов (переписка и файлы кода), которое он видит одновременно.',
    vibeExampleEn:
      'Starting a fresh chat thread when switching to a new feature so old conversations don’t crowd out the AI’s context window.',
    vibeExampleRu:
      'Создание нового чата при переходе к новой задаче, чтобы старые сообщения не переполняли контекстное окно ИИ.',
  },
  {
    id: 23,
    term: 'AI Hallucination',
    termRu: 'Галлюцинация ИИ',
    group: 'AI & Prompting',
    definitionEn:
      'When an AI confidently invents something false—like a fake library name, nonexistent function, or made-up fact.',
    definitionRu:
      'Ситуация, когда ИИ уверенно придумывает несуществующую информацию: вымышленную библиотеку, метод или неверный факт.',
    vibeExampleEn:
      'The AI suggests importing a package method that doesn’t exist, and you catch it by running the build and testing the app.',
    vibeExampleRu:
      'ИИ предлагает импортировать несуществующую функцию пакета, а вы замечаете это при сборке и проверке приложения.',
  },
  {
    id: 24,
    term: 'No-Code',
    termRu: 'Ноу-код (Без кода)',
    group: 'Workflow & Shipping',
    definitionEn:
      'Building websites, forms, or automations using purely visual drag-and-drop tools without writing any programming code.',
    definitionRu:
      'Создание сайтов, форм и автоматизаций с помощью визуальных конструкторов (перетаскиванием блоков) без написания кода.',
    vibeExampleEn:
      'Using Webflow, Framer, or Zapier to launch a landing page and collect email signups in an afternoon without touching code.',
    vibeExampleRu:
      'Использование Webflow, Framer или Zapier для запуска лендинга и сбора заявок за один вечер без единой строчки кода.',
  },
  {
    id: 25,
    term: 'Low-Code',
    termRu: 'Лоу-код (Минимум кода)',
    group: 'Workflow & Shipping',
    definitionEn:
      'Platforms that combine visual building blocks with small snippets of custom code for extra flexibility and logic.',
    definitionRu:
      'Платформы, сочетающие готовые визуальные блоки с возможностью дописывать небольшие фрагменты кода для сложной логики.',
    vibeExampleEn:
      'Using a visual dashboard builder to drag in tables and charts, then adding a short JavaScript formula to calculate custom discounts.',
    vibeExampleRu:
      'Собрать таблицы и графики в визуальном конструкторе, а затем дописать короткую формулу на JavaScript для расчёта скидки.',
  },
];

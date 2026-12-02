import { DifficultyLevel, QuizMode, QuizQuestion, ShuffledQuizQuestion } from '../types/quiz';

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  // ==================== BEGINNER (12 Questions) ====================
  {
    id: 'beg-1',
    topic: 'Vibe Coding',
    difficulty: 'beginner',
    questionEn: 'What best describes "Vibe Coding"?',
    questionRu: 'Что лучше всего описывает «вайб-кодинг» (Vibe Coding)?',
    optionsEn: [
      'Describing what you want in plain language so an AI builds and updates the code',
      'Writing machine binary code using only zeros and ones',
      'Designing a physical computer chip from scratch',
      'Typing code as fast as possible with your eyes closed',
    ],
    optionsRu: [
      'Описание задачи простым языком, чтобы ИИ создал и обновил код',
      'Написание машинного кода вручную из нулей и единиц',
      'Проектирование физического компьютерного процессора с нуля',
      'Максимально быстрый набор кода с закрытыми глазами',
    ],
    correctIndex: 0,
    explanationEn:
      'Vibe Coding lets you act like a creative director: you explain features in natural language, test the result, and guide the AI step by step.',
    explanationRu:
      'Вайб-кодинг позволяет выступать в роли арт-директора: вы объясняете идеи простым языком, проверяете результат и направляете ИИ.',
    exampleEn:
      'Asking an AI builder: "Create a Pomodoro study timer with a pastel progress ring and gentle chime."',
    exampleRu:
      'Запрос к ИИ: «Создай таймер Помодоро с кольцом прогресса и мягким звуковым сигналом».',
  },
  {
    id: 'beg-2',
    topic: 'Frontend',
    difficulty: 'beginner',
    questionEn: 'Which part of a website or app is called the "Frontend"?',
    questionRu: 'Какую часть сайта или приложения называют «фронтендом» (Frontend)?',
    optionsEn: [
      'Everything users see and click on screen, like buttons, text, and layouts',
      'The underground internet cables connecting data centers',
      'The hidden server computer that verifies credit card numbers',
      'The backup hard drive stored in a company office',
    ],
    optionsRu: [
      'Всё, что пользователь видит и нажимает на экране: кнопки, текст и дизайн',
      'Подземные интернет-кабели между дата-центрами',
      'Скрытый сервер, который проверяет банковские карты',
      'Резервный жёсткий диск в офисе компании',
    ],
    correctIndex: 0,
    explanationEn:
      'Frontend is the "front of the shop"—everything rendered in the browser that a person sees, reads, taps, and scrolls.',
    explanationRu:
      'Фронтенд — это «витрина» приложения: всё, что открывается в браузере и с чем взаимодействует пользователь.',
    exampleEn:
      'In this quiz game, the colorful answer tiles, timer bar, and score counter are all part of the Frontend.',
    exampleRu:
      'В этой викторине яркие карточки ответов, шкала таймера и счётчик очков — это фронтенд.',
  },
  {
    id: 'beg-3',
    topic: 'Backend',
    difficulty: 'beginner',
    questionEn: 'What is the main job of the "Backend" in an app?',
    questionRu: 'Какая главная задача у «бэкенда» (Backend) в приложении?',
    optionsEn: [
      'Running behind-the-scenes logic, protecting secrets, and talking to databases',
      'Choosing pretty fonts and button shadows on the screen',
      'Drawing animations on a mobile phone touchscreen',
      'Translating website menus into larger font sizes',
    ],
    optionsRu: [
      'Выполнение скрытой логики, защита секретов и работа с базами данных',
      'Подбор красивых шрифтов и теней для кнопок на экране',
      'Отрисовка анимаций на сенсорном экране смартфона',
      'Увеличение размера шрифта в меню сайта',
    ],
    correctIndex: 0,
    explanationEn:
      'The Backend lives on a server out of public view. It handles sensitive rules, logins, payments, and permanent data storage.',
    explanationRu:
      'Бэкенд работает на сервере, скрытом от глаз пользователя. Он отвечает за правила, входы, оплату и сохранение данных.',
    exampleEn:
      'When you submit a login form, the Backend checks if your password matches what is stored in the database.',
    exampleRu:
      'Когда вы вводите логин и пароль, именно бэкенд проверяет их совпадение с данными в базе.',
  },
  {
    id: 'beg-4',
    topic: 'HTML',
    difficulty: 'beginner',
    questionEn: 'If a webpage were a house, what role does HTML play?',
    questionRu: 'Если представить веб-страницу как дом, какую роль играет HTML?',
    optionsEn: [
      'The structural frame and walls (headings, paragraphs, buttons, images)',
      'The wall paint, lighting, and interior decoration',
      'The electricity that turns lights on when you flip a switch',
      'The mailbox outside on the street',
    ],
    optionsRu: [
      'Несущий каркас и стены (заголовки, абзацы, кнопки, изображения)',
      'Краска на стенах, освещение и декор интерьера',
      'Электричество, которое включает свет по щелчку выключателя',
      'Почтовый ящик на улице',
    ],
    correctIndex: 0,
    explanationEn:
      'HTML (HyperText Markup Language) creates the building blocks and structure of every webpage.',
    explanationRu:
      'HTML (язык гипертекстовой разметки) создаёт базовую структуру и блоки любой веб-страницы.',
    exampleEn:
      'Using <h1> for your main headline and <button> for your "Start Game" button.',
    exampleRu:
      'Использование <h1> для главного заголовка и <button> для кнопки «Начать игру».',
    codeSnippet: '<h1>Vibe Coding Challenge</h1>\n<button>Start Game</button>',
  },
  {
    id: 'beg-5',
    topic: 'CSS',
    difficulty: 'beginner',
    questionEn: 'What does CSS control on a website?',
    questionRu: 'За что отвечает CSS на веб-сайте?',
    optionsEn: [
      'Visual styling such as colors, fonts, spacing, and responsive layouts',
      'Storing user passwords safely in the cloud',
      'Training a Large Language Model on new books',
      'Registering a .com website domain name',
    ],
    optionsRu: [
      'Внешний вид: цвета, шрифты, отступы и адаптивное расположение блоков',
      'Безопасное хранение паролей пользователей в облаке',
      'Обучение большой языковой модели на новых книгах',
      'Регистрация доменного имени .com',
    ],
    correctIndex: 0,
    explanationEn:
      'CSS (Cascading Style Sheets) turns plain HTML skeletons into polished, colorful, mobile-friendly interfaces.',
    explanationRu:
      'CSS (каскадные таблицы стилей) превращает простой скелет HTML в красивый, цветной и удобный интерфейс.',
    exampleEn:
      'Telling your AI: "Style the quiz buttons with rounded corners, bold white text, and a hover lift effect."',
    exampleRu:
      'Попросить ИИ: «Сделай кнопкам скруглённые углы, жирный белый текст и лёгкое приподнимание при наведении».',
  },
  {
    id: 'beg-6',
    topic: 'JavaScript',
    difficulty: 'beginner',
    questionEn: 'Why do web apps need JavaScript?',
    questionRu: 'Зачем веб-приложениям нужен JavaScript?',
    optionsEn: [
      'To add interactivity like timers, score calculations, and click responses',
      'To take photos with the user’s webcam automatically without permission',
      'To replace the computer’s physical keyboard',
      'To print paper receipts from a browser tab',
    ],
    optionsRu: [
      'Чтобы добавить интерактивность: таймеры, подсчёт очков и реакцию на клики',
      'Чтобы автоматически делать фото с веб-камеры без разрешения',
      'Чтобы заменить физическую клавиатуру компьютера',
      'Чтобы печатать бумажные чеки прямо из вкладки браузера',
    ],
    correctIndex: 0,
    explanationEn:
      'JavaScript brings static HTML and CSS to life by reacting to user clicks, updating scores, and fetching live data.',
    explanationRu:
      'JavaScript оживляет статичные HTML и CSS: реагирует на клики, обновляет счёт и загружает данные.',
    exampleEn:
      'Shuffling quiz questions randomly each round and adding +1,250 points when you answer quickly.',
    exampleRu:
      'Случайное перемешивание вопросов перед каждым раундом и начисление +1 250 очков за быстрый ответ.',
  },
  {
    id: 'beg-7',
    topic: 'Database',
    difficulty: 'beginner',
    questionEn: 'What happens if an app has NO Database (and no saved storage) when you refresh the page?',
    questionRu: 'Что произойдёт, если у приложения нет базы данных (и сохранения), и вы обновите страницу?',
    optionsEn: [
      'New data like user posts or scores disappears and resets',
      'The browser automatically buys a domain name',
      'The screen turns permanently black',
      'All CSS colors turn into grayscale',
    ],
    optionsRu: [
      'Новые данные (посты, очки, записи) исчезнут и сбросятся',
      'Браузер автоматически купит доменное имя',
      'Экран навсегда станет чёрным',
      'Все цвета CSS станут чёрно-белыми',
    ],
    correctIndex: 0,
    explanationEn:
      'A Database keeps information saved permanently in organized tables or collections, even when you close the tab or switch devices.',
    explanationRu:
      'База данных надёжно хранит информацию в таблицах или коллекциях, даже если вы закроете вкладку или зайдёте с другого устройства.',
    exampleEn:
      'A recipe app saving your favorite dishes in a database so they are still there tomorrow.',
    exampleRu:
      'Приложение с рецептами сохраняет ваши избранные блюда в базу, чтобы вы нашли их и завтра.',
  },
  {
    id: 'beg-8',
    topic: 'Debugging',
    difficulty: 'beginner',
    questionEn: 'In software development, what does "Debugging" mean?',
    questionRu: 'Что означает термин «отладка» (Debugging) в разработке?',
    optionsEn: [
      'Finding and fixing errors or unexpected behavior in your app',
      'Deleting your entire project folder and starting over',
      'Adding animated insects to a game background',
      'Translating an app into ten languages',
    ],
    optionsRu: [
      'Поиск и исправление ошибок или странного поведения в приложении',
      'Удаление всей папки проекта и начало работы с нуля',
      'Добавление анимированных жуков на фон игры',
      'Перевод приложения на десять языков',
    ],
    correctIndex: 0,
    explanationEn:
      'Every developer—and every Vibe Coder—debugs! It simply means investigating why something did not work and fixing it.',
    explanationRu:
      'Отладкой занимается каждый разработчик и вайб-кодер: это поиск причины сбоя и его устранение.',
    exampleEn:
      'Copying a red error message from your screen and asking the AI: "Why is this button not saving? Fix it."',
    exampleRu:
      'Скопировать красное сообщение об ошибке и спросить ИИ: «Почему кнопка не сохраняет? Исправь это».',
  },
  {
    id: 'beg-9',
    topic: 'No-Code',
    difficulty: 'beginner',
    questionEn: 'How does a "No-Code" tool let beginners create apps?',
    questionRu: 'Как инструменты «No-Code» позволяют новичкам создавать приложения?',
    optionsEn: [
      'By dragging and dropping visual blocks without writing programming code',
      'By forcing users to memorize 500 JavaScript commands first',
      'By only working inside a Linux command terminal',
      'By automatically writing C++ code on paper',
    ],
    optionsRu: [
      'С помощью визуального перетаскивания готовых блоков без написания кода',
      'Заставляя сначала выучить 500 команд JavaScript',
      'Работая только внутри командной строки Linux',
      'Автоматически распечатывая код на C++ на бумаге',
    ],
    correctIndex: 0,
    explanationEn:
      'No-Code tools use visual editors so non-programmers can assemble websites, forms, and workflows quickly.',
    explanationRu:
      'No-Code-сервисы используют визуальные конструкторы, позволяя собирать сайты и процессы без программирования.',
    exampleEn:
      'Building a waitlist landing page with drag-and-drop sections in Framer or Webflow.',
    exampleRu:
      'Сборка страницы предзаказа из готовых визуальных блоков в Framer или Webflow.',
  },
  {
    id: 'beg-10',
    topic: 'GitHub',
    difficulty: 'beginner',
    questionEn: 'Why do Vibe Coders connect their projects to GitHub?',
    questionRu: 'Зачем вайб-кодеры подключают свои проекты к GitHub?',
    optionsEn: [
      'To safely store code, track version history, and collaborate with others',
      'To increase their Wi-Fi download speed',
      'To design 3D logos and edit podcast audio',
      'To replace their computer’s web browser',
    ],
    optionsRu: [
      'Чтобы надёжно хранить код, отслеживать историю версий и работать в команде',
      'Чтобы увеличить скорость скачивания по Wi-Fi',
      'Чтобы рисовать 3D-логотипы и монтировать подкасты',
      'Чтобы заменить веб-браузер на компьютере',
    ],
    correctIndex: 0,
    explanationEn:
      'GitHub acts like a time machine and cloud vault for your code—if an AI edit breaks something, you can always roll back.',
    explanationRu:
      'GitHub работает как машина времени и облачный сейф для кода: если правка ИИ что-то сломала, можно легко откатиться назад.',
    exampleEn:
      'Saving a working "v1" snapshot on GitHub before asking your AI agent to redesign the whole homepage.',
    exampleRu:
      'Сохранение рабочей версии «v1» на GitHub перед тем, как попросить ИИ-агента переделать весь главный экран.',
  },
  {
    id: 'beg-11',
    topic: 'UI (User Interface)',
    difficulty: 'beginner',
    questionEn: 'What does "UI" stand for in app design?',
    questionRu: 'Что означает аббревиатура «UI» в дизайне приложений?',
    optionsEn: [
      'User Interface — the visual screens, buttons, icons, and typography',
      'Universal Internet — a satellite Wi-Fi network',
      'Unified Input — a special USB cable for laptops',
      'Ultra Index — a tool for sorting database rows',
    ],
    optionsRu: [
      'User Interface — визуальные экраны, кнопки, иконки и шрифты',
      'Universal Internet — спутниковая сеть Wi-Fi',
      'Unified Input — специальный USB-кабель для ноутбуков',
      'Ultra Index — инструмент для сортировки строк в базе данных',
    ],
    correctIndex: 0,
    explanationEn:
      'UI is everything visual you look at and tap on an app—its colors, layout, cards, and interactive controls.',
    explanationRu:
      'UI (пользовательский интерфейс) — это всё визуальное, на что вы смотрите и нажимаете: цвета, карточки, шрифты и кнопки.',
    exampleEn:
      'Making answer buttons large, colorful, and clearly labeled A, B, C, D with distinct shapes.',
    exampleRu:
      'Сделать кнопки ответов крупными, яркими и чётко подписанными буквами A, B, C, D с разными фигурами.',
  },
  {
    id: 'beg-12',
    topic: 'Large Language Model (LLM)',
    difficulty: 'beginner',
    questionEn: 'What is a Large Language Model (LLM) in Vibe Coding?',
    questionRu: 'Что такое большая языковая модель (LLM) в вайб-кодинге?',
    optionsEn: [
      'The AI brain trained on text and code that understands prompts and writes software',
      'A gigantic monitor used only by senior software engineers',
      'A dictionary website for looking up spelling mistakes',
      'A physical cable inside a laptop battery',
    ],
    optionsRu: [
      'ИИ-ядро, обученное на текстах и коде, которое понимает запросы и пишет программы',
      'Гигантский монитор только для старших программистов',
      'Сайт-словарь для проверки орфографии',
      'Физический провод внутри батареи ноутбука',
    ],
    correctIndex: 0,
    explanationEn:
      'An LLM is the underlying AI model that reads your instructions and generates human-like explanations and working code.',
    explanationRu:
      'LLM — это базовая модель ИИ, которая читает ваши инструкции и генерирует понятные ответы и рабочий код.',
    exampleEn:
      'Using an LLM inside a coding studio to convert your product idea into React and Tailwind files.',
    exampleRu:
      'Использование LLM внутри среды разработки для превращения вашей идеи в файлы React и Tailwind.',
  },

  // ==================== INTERMEDIATE (12 Questions) ====================
  {
    id: 'int-1',
    topic: 'Prompt Engineering',
    difficulty: 'intermediate',
    questionEn: 'Which prompt is the best example of effective Prompt Engineering for building a feature?',
    questionRu: 'Какой запрос — лучший пример эффективного промпт-инжиниринга для создания функции?',
    optionsEn: [
      '"Build a 4-option quiz card with a 20-second timer, speed bonus, and clear error states"',
      '"Make something cool with AI please"',
      '"Code app now fast"',
      '"Fix everything and make it viral"',
    ],
    optionsRu: [
      '«Сделай карточку викторины с 4 вариантами, таймером на 20 секунд, бонусом за скорость и обработкой ошибок»',
      '«Сделай что-нибудь классное с ИИ, пожалуйста»',
      '«Быстро напиши код приложения»',
      '«Исправь всё и сделай его вирусным»',
    ],
    correctIndex: 0,
    explanationEn:
      'Good Prompt Engineering gives specific requirements, constraints, and desired behavior so the AI does not have to guess.',
    explanationRu:
      'Хороший промпт-инжиниринг задаёт конкретные требования, ограничения и поведение, чтобы ИИ не приходилось угадывать.',
    exampleEn:
      'Listing exact fields (nickname, difficulty, score) and edge cases ("handle timer reaching zero") in one clear prompt.',
    exampleRu:
      'Перечисление точных полей (ник, сложность, очки) и особых случаев («что делать, если таймер дошёл до нуля») в одном чётком запросе.',
  },
  {
    id: 'int-2',
    topic: 'API',
    difficulty: 'intermediate',
    questionEn: 'How does an API work between your Frontend app and a weather service?',
    questionRu: 'Как работает API между вашим фронтенд-приложением и сервисом погоды?',
    optionsEn: [
      'Your app sends a structured request to the API and gets clean weather data back',
      'The weather service mails a USB stick to every user’s house',
      'Your app guesses the weather by reading the user’s CSS colors',
      'The user has to manually copy-paste temperatures from TV news',
    ],
    optionsRu: [
      'Приложение отправляет структурированный запрос к API и получает готовые данные о погоде',
      'Сервис погоды отправляет флешку почтой каждому пользователю',
      'Приложение угадывает погоду по цветам CSS на экране',
      'Пользователь вручную переписывает температуру из теленовостей',
    ],
    correctIndex: 0,
    explanationEn:
      'An API acts like a waiter in a restaurant: your app (the customer) places an order, and the API brings back the exact data from the kitchen (server).',
    explanationRu:
      'API работает как официант в ресторане: ваше приложение делает заказ, а API приносит нужные данные с «кухни» (сервера).',
    exampleEn:
      'Calling fetch("/api/forecast?city=London") to receive JSON with temperature and humidity.',
    exampleRu:
      'Запрос к /api/forecast?city=London, который возвращает аккуратный JSON с температурой и влажностью.',
    codeSnippet: 'const res = await fetch("/api/forecast?city=London");\nconst data = await res.json();',
  },
  {
    id: 'int-3',
    topic: 'UX (User Experience)',
    difficulty: 'intermediate',
    questionEn: 'What is the key difference between UI and UX?',
    questionRu: 'В чём главное отличие между UI и UX?',
    optionsEn: [
      'UI is how the product looks; UX is how smooth and intuitive it feels to use',
      'UI is only for mobile phones; UX is only for desktop monitors',
      'UI means databases; UX means server hosting',
      'There is no difference—they are two words for HTML',
    ],
    optionsRu: [
      'UI — это как продукт выглядит; UX — насколько удобно и логично им пользоваться',
      'UI — только для смартфонов; UX — только для больших мониторов',
      'UI означает базы данных; UX — серверный хостинг',
      'Разницы нет — это два синонима для HTML',
    ],
    correctIndex: 0,
    explanationEn:
      'A screen can have gorgeous UI colors yet terrible UX if buttons are confusing or users get stuck. Great products nail both.',
    explanationRu:
      'Интерфейс может быть красивым (хороший UI), но неудобным (плохой UX), если кнопки запутывают. Лучшие продукты объединяют оба качества.',
    exampleEn:
      'Automatically advancing focus to the nickname box and offering a sound mute toggle right where players expect it.',
    exampleRu:
      'Удобный фокус на поле ника и кнопка выключения звука прямо там, где её ожидает найти игрок.',
  },
  {
    id: 'int-4',
    topic: 'Full Stack',
    difficulty: 'intermediate',
    questionEn: 'What does it mean when someone builds a "Full Stack" Vibe Coding project?',
    questionRu: 'Что значит создать «фуллстек» (Full Stack) проект в вайб-кодинге?',
    optionsEn: [
      'The project includes both the user-facing Frontend and the Backend server/database',
      'The developer stacked five monitors on top of one desk',
      'The website uses only CSS animations with zero logic',
      'The app can only run offline without an internet connection',
    ],
    optionsRu: [
      'Проект включает и видимый фронтенд, и серверную часть с базой данных (бэкенд)',
      'Разработчик поставил пять мониторов друг на друга на одном столе',
      'Сайт использует только CSS-анимации без логики',
      'Приложение работает исключительно без интернета',
    ],
    correctIndex: 0,
    explanationEn:
      'Full Stack combines Frontend (what users see) + Backend (APIs, auth, database) into one complete working application.',
    explanationRu:
      'Фуллстек объединяет фронтенд (экран) и бэкенд (API, вход, базу данных) в единое полноценное приложение.',
    exampleEn:
      'A flashcard study app with a React UI, an Express API server, and a database storing every user’s progress.',
    exampleRu:
      'Приложение для карточек слов с интерфейсом на React, сервером API на Express и базой для сохранения прогресса.',
  },
  {
    id: 'int-5',
    topic: 'AI Agent',
    difficulty: 'intermediate',
    questionEn: 'How is an "AI Agent" different from a simple single-reply chatbot?',
    questionRu: 'Чем «ИИ-агент» (AI Agent) отличается от обычного чат-бота, отвечающего одним текстом?',
    optionsEn: [
      'An AI Agent can plan steps, inspect files, run tools/commands, and verify its own work',
      'An AI Agent only replies with one-word answers',
      'An AI Agent requires no instructions and reads your mind',
      'An AI Agent only works for editing photos',
    ],
    optionsRu: [
      'ИИ-агент умеет планировать шаги, читать файлы, запускать инструменты и проверять свой результат',
      'ИИ-агент отвечает только одним словом',
      'ИИ-агент не требует инструкций и читает мысли',
      'ИИ-агент работает только для редактирования фотографий',
    ],
    correctIndex: 0,
    explanationEn:
      'Unlike a basic chat window where you copy-paste snippets, an AI Agent acts autonomously inside your workspace using tools.',
    explanationRu:
      'В отличие от простого чата, откуда код приходится копировать вручную, ИИ-агент сам работает с файлами и инструментами проекта.',
    exampleEn:
      'Telling your coding agent to add dark mode, and watching it edit 4 files, run the compiler, and fix a typo automatically.',
    exampleRu:
      'Вы просите агента добавить тёмную тему, а он сам правит 4 файла, запускает сборку и исправляет опечатку.',
  },
  {
    id: 'int-6',
    topic: 'Repository',
    difficulty: 'intermediate',
    questionEn: 'What is stored inside a project’s "Repository" (often called a repo)?',
    questionRu: 'Что хранится внутри «репозитория» проекта (часто называют repo)?',
    optionsEn: [
      'All source code files, assets, configuration files, and the full history of edits',
      'Only the final screenshot of the homepage',
      'A list of every visitor’s home address',
      'Only the HTML file without CSS or JavaScript',
    ],
    optionsRu: [
      'Все файлы исходного кода, ресурсы, настройки и полная история изменений',
      'Только финальный скриншот главной страницы',
      'Список домашних адресов всех посетителей',
      'Только один HTML-файл без CSS и JavaScript',
    ],
    correctIndex: 0,
    explanationEn:
      'A Repository is the complete home of a software project—every file plus a timeline of every commit ever saved.',
    explanationRu:
      'Репозиторий — это полный дом проекта: все его файлы плюс хронология каждого сохранённого изменения.',
    exampleEn:
      'Opening a GitHub repository to inspect src/App.tsx, package.json, and yesterday’s bug-fix commit.',
    exampleRu:
      'Открытие репозитория на GitHub, чтобы посмотреть src/App.tsx, package.json и вчерашнее исправление ошибки.',
  },
  {
    id: 'int-7',
    topic: 'Deployment',
    difficulty: 'intermediate',
    questionEn: 'Your app works great on localhost:3000 on your laptop. What step lets your friend open it on their phone?',
    questionRu: 'Приложение отлично работает у вас на localhost:3000. Какой шаг позволит другу открыть его со своего телефона?',
    optionsEn: [
      'Deployment — building and publishing the app to a public web URL',
      'Debugging — renaming all CSS variables',
      'Tokenization — counting words in the README',
      'Localhost sharing — emailing your laptop battery',
    ],
    optionsRu: [
      'Деплой (Deployment) — сборка и публикация приложения по публичному веб-адресу',
      'Отладка — переименование всех CSS-переменных',
      'Токенизация — подсчёт слов в файле README',
      'Отправка батареи ноутбука по почте',
    ],
    correctIndex: 0,
    explanationEn:
      'Localhost only runs on your own machine. Deployment compiles your app and puts it online at a shareable HTTPS link.',
    explanationRu:
      'Localhost работает только на вашем компьютере. Деплой собирает проект и выкладывает его в сеть по общей ссылке HTTPS.',
    exampleEn:
      'Deploying your Vibe Coding quiz so classmates can open https://your-quiz.app on their phones.',
    exampleRu:
      'Деплой вашей викторины, чтобы одногруппники могли открыть её по ссылке на своих смартфонах.',
  },
  {
    id: 'int-8',
    topic: 'Hosting',
    difficulty: 'intermediate',
    questionEn: 'What does a "Hosting" provider give your deployed application?',
    questionRu: 'Что именно даёт вашему опубликованному приложению «хостинг» (Hosting)?',
    optionsEn: [
      'Always-on internet servers and bandwidth so your app stays online 24/7',
      'Free coffee and snacks for your coding team',
      'Automatic 100% score in every online quiz',
      'A personal graphic designer who draws logos by hand',
    ],
    optionsRu: [
      'Постоянно работающие интернет-серверы и канал связи для доступа 24/7',
      'Бесплатный кофе и перекусы для команды разработчиков',
      'Автоматический результат 100% в любой онлайн-викторине',
      'Личного дизайнера, рисующего логотипы от руки',
    ],
    correctIndex: 0,
    explanationEn:
      'Hosting is the rented cloud server infrastructure that serves your app’s files and APIs whenever anyone visits.',
    explanationRu:
      'Хостинг — это арендованная серверная инфраструктура в облаке, которая отдаёт файлы и API вашего сайта каждому посетителю.',
    exampleEn:
      'Hosting a Vite + Express app on Cloud Run or Vercel so it stays live even after you turn off your laptop.',
    exampleRu:
      'Размещение приложения на Cloud Run или Vercel, чтобы оно продолжало работать, даже когда ваш ноутбук выключен.',
  },
  {
    id: 'int-9',
    topic: 'Authentication',
    difficulty: 'intermediate',
    questionEn: 'When should you add "Authentication" to a Vibe Coding app?',
    questionRu: 'Когда в вайб-кодинг проект стоит добавлять «аутентификацию» (Authentication)?',
    optionsEn: [
      'When users need personal accounts, private saved data, or role-based access',
      'Only when you want to change the background color from blue to pink',
      'When building a simple static poster with zero user data',
      'Every time you write a single CSS class',
    ],
    optionsRu: [
      'Когда пользователям нужны личные аккаунты, приватные данные или разные права доступа',
      'Только когда нужно поменять цвет фона с синего на розовый',
      'При создании простой статичной афиши без пользовательских данных',
      'Каждый раз при добавлении одного класса CSS',
    ],
    correctIndex: 0,
    explanationEn:
      'Authentication confirms who someone is (Sign In / Sign Up) so personal dashboards, notes, or admin panels stay protected.',
    explanationRu:
      'Аутентификация подтверждает личность пользователя (вход/регистрация), чтобы защитить личные кабинеты, заметки и админку.',
    exampleEn:
      'Requiring Google Sign-In in a fitness tracker so only you can view and edit your workout history.',
    exampleRu:
      'Добавление входа через Google в фитнес-трекер, чтобы только вы видели и редактировали историю тренировок.',
  },
  {
    id: 'int-10',
    topic: 'Token',
    difficulty: 'intermediate',
    questionEn: 'In AI and LLMs, what is a "Token"?',
    questionRu: 'Что такое «токен» (Token) в контексте ИИ и языковых моделей?',
    optionsEn: [
      'A small chunk of text (a word or part of a word) that the AI reads and generates',
      'A plastic coin used in retro arcade cabinets',
      'A type of Wi-Fi password router',
      'A bug that freezes your browser tab',
    ],
    optionsRu: [
      'Небольшой фрагмент текста (слово или часть слова), который читает и создаёт ИИ',
      'Пластиковый жетон для старых игровых автоматов',
      'Тип роутера для паролей Wi-Fi',
      'Ошибка, которая замораживает вкладку браузера',
    ],
    correctIndex: 0,
    explanationEn:
      'LLMs do not read letter by letter—they split text and code into tokens. Roughly 100 tokens equal about 75 English words.',
    explanationRu:
      'LLM читают текст не по буквам, а по токенам (около 75 английских слов ≈ 100 токенов). От токенов зависят лимиты и стоимость.',
    exampleEn:
      'Writing concise prompts and sharing only relevant files to save tokens and get faster AI responses.',
    exampleRu:
      'Короткие точные промпты и отправка только нужных файлов экономят токены и ускоряют ответы ИИ.',
  },
  {
    id: 'int-11',
    topic: 'Low-Code',
    difficulty: 'intermediate',
    questionEn: 'How does "Low-Code" differ from "No-Code"?',
    questionRu: 'Чем «Low-Code» отличается от «No-Code»?',
    optionsEn: [
      'Low-Code mixes visual builders with small pieces of custom code for extra control',
      'Low-Code means writing 100% of the app in assembly language',
      'Low-Code tools never allow any visual drag-and-drop components',
      'Low-Code means typing in lowercase letters only',
    ],
    optionsRu: [
      'Low-Code сочетает визуальные блоки с небольшими вставками своего кода для гибкости',
      'Low-Code означает написание 100% приложения на языке ассемблера',
      'В Low-Code вообще нет визуальных перетаскиваемых элементов',
      'Low-Code означает ввод текста только строчными буквами',
    ],
    correctIndex: 0,
    explanationEn:
      'Low-Code speeds up 80% of the UI/data wiring visually, while still letting you write custom JavaScript or SQL where needed.',
    explanationRu:
      'Low-Code позволяет визуально собрать основу, но при этом даёт дописать фрагменты на JavaScript или SQL для нестандартных задач.',
    exampleEn:
      'Dragging a table onto an internal admin tool in Retool, then writing a 5-line JavaScript filter for VIP customers.',
    exampleRu:
      'Перетащить таблицу в админ-панель в Retool и дописать 5 строк JavaScript для фильтрации VIP-клиентов.',
  },
  {
    id: 'int-12',
    topic: 'AI Hallucination',
    difficulty: 'intermediate',
    questionEn: 'What is an "AI Hallucination" when coding with an LLM?',
    questionRu: 'Что такое «галлюцинация ИИ» (AI Hallucination) при программировании с LLM?',
    optionsEn: [
      'When the AI confidently invents a fake library, command, or fact that does not exist',
      'When your monitor brightness automatically increases at night',
      'When a website plays relaxing ambient music',
      'When CSS gradients animate smoothly at 60 frames per second',
    ],
    optionsRu: [
      'Когда ИИ уверенно придумывает несуществующую библиотеку, команду или факт',
      'Когда яркость монитора автоматически повышается ночью',
      'Когда сайт проигрывает расслабляющую фоновую музыку',
      'Когда градиенты CSS плавно анимируются со скоростью 60 кадров в секунду',
    ],
    correctIndex: 0,
    explanationEn:
      'LLMs predict plausible-sounding text, so they can sometimes fabricate a package name or API method with total confidence.',
    explanationRu:
      'Модели предсказывают правдоподобный текст, поэтому иногда могут уверенно выдумать название пакета или метода API.',
    exampleEn:
      'Always running your app and checking build errors instead of blindly assuming every AI suggestion works.',
    exampleRu:
      'Всегда запускать сборку и тестировать приложение, а не верить каждому предложению ИИ на слово.',
  },

  // ==================== ADVANCED (12 Questions) ====================
  {
    id: 'adv-1',
    topic: 'Context Window',
    difficulty: 'advanced',
    questionEn: 'After 40 messages in one long chat, your AI starts forgetting early design rules. What limit are you hitting?',
    questionRu: 'После 40 сообщений в одном длинном чате ИИ начинает забывать первые правила дизайна. Во что вы упёрлись?',
    optionsEn: [
      'The Context Window limit — older tokens are getting crowded out of working memory',
      'The CSS Box Model limit — screens cannot hold more than 40 styles',
      'The GitHub Repository limit — files expire after 40 minutes',
      'The HTML Tag limit — browsers stop reading after 40 elements',
    ],
    optionsRu: [
      'В лимит контекстного окна (Context Window) — старые токены вытесняются из памяти',
      'В лимит блочной модели CSS — на экране не может быть больше 40 стилей',
      'В лимит репозитория GitHub — файлы удаляются через 40 минут',
      'В лимит HTML-тегов — браузер перестаёт читать страницу после 40 элементов',
    ],
    correctIndex: 0,
    explanationEn:
      'A Context Window is the AI’s active memory budget. Once full, earlier instructions fade or get truncated, hurting output quality.',
    explanationRu:
      'Контекстное окно — это объём рабочей памяти ИИ. Когда оно переполняется, ранние инструкции теряются, и качество ответов падает.',
    exampleEn:
      'Starting a fresh focused session with a concise summary ("We have X, now build Y") keeps the Context Window sharp.',
    exampleRu:
      'Запуск нового чата с кратким резюме («У нас уже есть X, теперь сделай Y») сохраняет фокус контекстного окна.',
  },
  {
    id: 'adv-2',
    topic: 'API',
    difficulty: 'advanced',
    questionEn: 'You are Vibe Coding an app that calls a paid AI API. Where MUST your secret API key live?',
    questionRu: 'Вы создаёте приложение, которое обращается к платному AI API. Где ОБЯЗАТЕЛЬНО должен храниться секретный ключ?',
    optionsEn: [
      'On the Backend server inside environment variables (.env), never in Frontend browser code',
      'Hardcoded inside a visible Frontend button’s click handler',
      'Inside the HTML <title> tag so Google Search can index it',
      'Uploaded publicly inside the GitHub README file',
    ],
    optionsRu: [
      'На сервере (бэкенде) в переменных окружения (.env), но не в клиентском коде браузера',
      'Вшитым прямо в обработчик клика кнопки на фронтенде',
      'Внутри тега HTML <title>, чтобы его проиндексировал Google',
      'Опубликованным в открытом файле README на GitHub',
    ],
    correctIndex: 0,
    explanationEn:
      'Anyone can inspect Frontend code in a browser! Keeping API keys on a Backend proxy route prevents strangers from stealing your quota.',
    explanationRu:
      'Любой может посмотреть код фронтенда в браузере! Хранение ключей на бэкенде защищает ваш баланс и данные от кражи.',
    exampleEn:
      'Your React Frontend calls /api/generate, and your Express Backend reads process.env.GEMINI_API_KEY safely.',
    exampleRu:
      'Фронтенд на React вызывает /api/generate, а сервер Express безопасно подставляет process.env.GEMINI_API_KEY.',
    codeSnippet: '// Server-side proxy route\nconst apiKey = process.env.GEMINI_API_KEY;',
  },
  {
    id: 'adv-3',
    topic: 'AI Hallucination',
    difficulty: 'advanced',
    questionEn: 'An AI writes `import { magicChart } from "react-super-fake-viz"` and the build fails with "Module not found". What happened?',
    questionRu: 'ИИ написал `import { magicChart } from "react-super-fake-viz"`, и сборка упала с ошибкой «Module not found». Что произошло?',
    optionsEn: [
      'An AI Hallucination — the model invented a package or export that is not installed or real',
      'A CSS overflow — the chart was wider than the laptop screen',
      'A Database deadlock — too many players joined at once',
      'A Hosting outage — the entire internet went offline',
    ],
    optionsRu: [
      'Галлюцинация ИИ — модель выдумала несуществующий или неустановленный пакет',
      'Переполнение CSS — график оказался шире экрана ноутбука',
      'Блокировка базы данных — зашло слишком много игроков',
      'Сбой хостинга — отключился весь интернет',
    ],
    correctIndex: 0,
    explanationEn:
      'When an LLM hallucinates a non-existent library, the compiler catches it immediately. Verify real packages in package.json!',
    explanationRu:
      'Когда LLM выдумывает несуществующую библиотеку, сборщик сразу выдаёт ошибку. Всегда проверяйте реальные пакеты в package.json!',
    exampleEn:
      'Asking the AI: "Check package.json first and only use libraries already installed, or install a real verified package."',
    exampleRu:
      'Попросить ИИ: «Сначала проверь package.json и используй только реально установленные библиотеки».',
  },
  {
    id: 'adv-4',
    topic: 'Debugging',
    difficulty: 'advanced',
    questionEn: 'A Vibe Coded quiz timer ticks twice as fast after restarting the game. What is the smartest way to debug this with AI?',
    questionRu: 'Таймер викторины начал тикать в два раза быстрее после перезапуска игры. Как грамотнее всего отладить это с ИИ?',
    optionsEn: [
      'Describe exact reproduction steps ("Restart triggers double speed") and check interval cleanup',
      'Ask the AI to rewrite the entire app from scratch in a new language',
      'Change all button colors from blue to purple and hope it slows down',
      'Delete the timer completely so users have unlimited time',
    ],
    optionsRu: [
      'Описать точные шаги воспроизведения («После рестарта тикает вдвое быстрее») и проверить очистку интервала',
      'Попросить ИИ переписать всё приложение с нуля на другом языке',
      'Поменять цвет кнопок с синего на фиолетовый в надежде, что таймер замедлится',
      'Просто удалить таймер из игры',
    ],
    correctIndex: 0,
    explanationEn:
      'Double-speed timers usually mean an old setInterval wasn’t cleared with clearInterval before starting a new one. Specific repro steps make debugging 10x faster.',
    explanationRu:
      'Удвоенная скорость таймера обычно значит, что старый setInterval не очистили через clearInterval перед запуском нового.',
    exampleEn:
      'Sharing: "When I click Play Again, the countdown drops by 2 seconds at once. Check useEffect clearInterval cleanup."',
    exampleRu:
      'Написать ИИ: «При нажатии Play Again таймер падает по 2 секунды сразу. Проверь очистку clearInterval в useEffect».',
  },
  {
    id: 'adv-5',
    topic: 'Vibe Coding',
    difficulty: 'advanced',
    questionEn: 'What workflow habit separates confident Vibe Coders from frustrated beginners on large projects?',
    questionRu: 'Какая привычка отличает уверенных вайб-кодеров от разочарованных новичков в крупных проектах?',
    optionsEn: [
      'Building in small testable milestones, committing to GitHub, and verifying each step',
      'Writing one giant 2,000-word prompt and never testing until the very end',
      'Ignoring TypeScript and build errors as long as the page opens',
      'Asking the AI to change 15 unrelated files at once without reading changes',
    ],
    optionsRu: [
      'Движение небольшими проверяемыми шагами, сохранение в GitHub и тест после каждого этапа',
      'Один огромный промпт на 2 000 слов без проверок до самого конца',
      'Игнорирование ошибок сборки и TypeScript, пока страница хоть как-то открывается',
      'Просьба изменить 15 разных файлов за один раз без проверки',
    ],
    correctIndex: 0,
    explanationEn:
      'Iterative Vibe Coding—build a clean piece, test it, save a checkpoint, then add the next piece—prevents cascading bugs.',
    explanationRu:
      'Пошаговый вайб-кодинг (собрал блок → проверил → сохранил версию → пошёл дальше) спасает от лавины сложных ошибок.',
    exampleEn:
      'First verify the quiz questions & timer work smoothly, commit to GitHub, then add sound effects and leaderboard.',
    exampleRu:
      'Сначала проверить вопросы и таймер, сохранить в GitHub, а затем добавлять звук и таблицу лидеров.',
  },
  {
    id: 'adv-6',
    topic: 'Prompt Engineering',
    difficulty: 'advanced',
    questionEn: 'Why is including an example input/output (few-shot prompting) helpful in Prompt Engineering?',
    questionRu: 'Почему добавление примера «вход → выход» (few-shot prompting) так полезно в промпт-инжиниринге?',
    optionsEn: [
      'It shows the AI the exact format, tone, and structure you expect with zero ambiguity',
      'It forces the LLM to ignore all CSS files',
      'It makes the server database run without electricity',
      'It converts JavaScript automatically into Python',
    ],
    optionsRu: [
      'Оно показывает ИИ точный формат, стиль и структуру ответа без двусмысленности',
      'Оно заставляет модель игнорировать все файлы CSS',
      'Оно позволяет серверу базы данных работать без электричества',
      'Оно автоматически переводит JavaScript в Python',
    ],
    correctIndex: 0,
    explanationEn:
      'Showing one concrete example beats three paragraphs of vague explanation—the model mirrors the pattern right away.',
    explanationRu:
      'Один конкретный пример работает лучше трёх абзацев расплывчатых объяснений — модель сразу схватывает нужный шаблон.',
    exampleEn:
      'Giving 1 sample quiz JSON object with questionEn, questionRu, and explanationEn so the AI generates 29 more matching items.',
    exampleRu:
      'Показать 1 образец JSON-вопроса с полями questionEn, questionRu и explanationEn, чтобы ИИ сгенерировал остальные по шаблону.',
  },
  {
    id: 'adv-7',
    topic: 'AI Agent',
    difficulty: 'advanced',
    questionEn: 'You ask an AI Agent to add a new chart feature. In what order should a well-designed Agent act?',
    questionRu: 'Вы просите ИИ-агента добавить новый график в приложение. В каком порядке должен действовать надёжный агент?',
    optionsEn: [
      'Inspect existing files -> install any needed package -> write code -> run build/lint checks',
      'Guess file names -> delete index.html -> deploy untested code immediately',
      'Skip reading package.json -> invent random imports -> ignore compiler errors',
      'Ask the user to type every line manually',
    ],
    optionsRu: [
      'Изучить текущие файлы -> установить нужный пакет -> написать код -> проверить сборку и линтер',
      'Угадать имена файлов -> удалить index.html -> сразу задеплоить непроверенный код',
      'Не читать package.json -> выдумать импорты -> игнорировать ошибки компилятора',
      'Попросить пользователя набирать каждую строчку вручную',
    ],
    correctIndex: 0,
    explanationEn:
      'Good AI Agents follow a disciplined loop: read context first, check dependencies, implement cleanly, and verify with build tools.',
    explanationRu:
      'Надёжный ИИ-агент действует системно: сначала изучает проект, проверяет зависимости, пишет код и запускает проверку сборки.',
    exampleEn:
      'Notice how modern AI builders read package.json and run `tsc --noEmit` / `vite build` before telling you a feature is ready.',
    exampleRu:
      'Современные среды разработки сначала читают package.json и прогоняют проверку типов и сборку перед тем, как показать результат.',
  },
  {
    id: 'adv-8',
    topic: 'Database',
    difficulty: 'advanced',
    questionEn: 'When building a global multi-user leaderboard, why is `localStorage` alone NOT enough?',
    questionRu: 'Почему одного `localStorage` недостаточно для глобальной таблицы лидеров между разными людьми?',
    optionsEn: [
      'localStorage stays strictly inside one person’s browser; a shared Database syncs across all players',
      'localStorage can only store numbers smaller than 10',
      'localStorage deletes everything every 5 seconds',
      'localStorage only works on Apple Watch',
    ],
    optionsRu: [
      'localStorage хранится только в браузере одного человека, а общая база данных синхронизируется для всех игроков',
      'localStorage умеет хранить только числа меньше 10',
      'localStorage очищается каждые 5 секунд',
      'localStorage работает только на умных часах',
    ],
    correctIndex: 0,
    explanationEn:
      'localStorage is great for solo preferences or single-device high scores, while a cloud Database lets players worldwide see each other’s scores.',
    explanationRu:
      'localStorage отлично подходит для личных настроек и рекордов на одном устройстве, но для общей таблицы друзей нужна серверная база данных.',
    exampleEn:
      'Upgrading from localStorage to Firestore or PostgreSQL when your classroom quiz grows from one laptop to 30 students.',
    exampleRu:
      'Переход с localStorage на Firestore или PostgreSQL, когда викторина расширяется с одного ноутбука на целый класс.',
  },
  {
    id: 'adv-9',
    topic: 'Authentication',
    difficulty: 'advanced',
    questionEn: 'In a Full Stack app with Authentication, why should permissions also be checked on the Backend/Database—not just by hiding a UI button?',
    questionRu: 'Почему в приложении с аутентификацией права доступа нужно проверять на сервере или в базе данных, а не просто прятать кнопку в UI?',
    optionsEn: [
      'Because anyone can bypass Frontend UI checks and call Backend APIs directly',
      'Because hiding a UI button uses too much battery power',
      'Because CSS buttons automatically reappear at midnight',
      'Because HTML cannot render hidden elements',
    ],
    optionsRu: [
      'Потому что любой пользователь может обойти UI-ограничения и отправить запрос напрямую на серверный API',
      'Потому что скрытие кнопки в UI тратит слишком много заряда батареи',
      'Потому что CSS-кнопки автоматически появляются в полночь',
      'Потому что HTML не умеет скрывать элементы',
    ],
    correctIndex: 0,
    explanationEn:
      'Hiding a button only improves UX; true security always enforces user identity and role checks on the server or database rules.',
    explanationRu:
      'Скрытие кнопки — это лишь элемент UX; настоящая безопасность всегда проверяет личность и права на сервере или в правилах базы данных.',
    exampleEn:
      'Verifying on the server that the logged-in user ID owns a quiz set before allowing a DELETE request.',
    exampleRu:
      'Проверка на сервере, что вошедший пользователь действительно является автором викторины, перед выполнением DELETE-запроса.',
  },
  {
    id: 'adv-10',
    topic: 'Deployment',
    difficulty: 'advanced',
    questionEn: 'Your app works in dev mode (`npm run dev`), but images or routes break after `npm run build` during Deployment. What is the best mindset?',
    questionRu: 'Приложение работает в режиме разработки (`npm run dev`), но ломается после `npm run build` при деплое. Что это значит?',
    optionsEn: [
      'Production builds bundle and optimize files differently—always test the built app before sharing',
      'Your computer has a virus and needs a new screen',
      'Deployment never supports images or fonts',
      'JavaScript stops working after 6 PM',
    ],
    optionsRu: [
      'Продакшн-сборка упаковывает файлы иначе — всегда нужно проверять финальный билд перед публикацией',
      'На компьютере вирус и нужно менять экран',
      'Деплой никогда не поддерживает картинки и шрифты',
      'JavaScript перестаёт работать после 18:00',
    ],
    correctIndex: 0,
    explanationEn:
      'Development servers serve raw source files, while production builds bundle assets into `dist/`. Verifying `npm run build` catches path and type bugs early.',
    explanationRu:
      'Dev-сервер отдаёт исходники напрямую, а продакшн-сборка оптимизирует всё в папку `dist/`. Проверка `npm run build` сразу ловит ошибки путей и типов.',
    exampleEn:
      'Running `vite build` and `tsc --noEmit` to confirm zero missing imports or broken asset paths before shipping.',
    exampleRu:
      'Запуск `vite build` и `tsc --noEmit`, чтобы убедиться в отсутствии битых путей и ошибок типов перед публикацией.',
  },
  {
    id: 'adv-11',
    topic: 'Token',
    difficulty: 'advanced',
    questionEn: 'Why do developers often send an AI only the specific buggy component instead of pasting an entire 50-file codebase?',
    questionRu: 'Почему разработчики часто отправляют ИИ только проблемный компонент, а не весь проект из 50 файлов?',
    optionsEn: [
      'It reduces Token usage, lowers cost/latency, and prevents unrelated code from distracting the LLM',
      'LLMs are allergic to more than two files at once',
      'Copy-pasting more than 100 lines deletes your GitHub Repository',
      'Browsers forbid sending CSS and TypeScript in the same prompt',
    ],
    optionsRu: [
      'Это снижает расход токенов, ускоряет ответ и не отвлекает модель лишним кодом',
      'У языковых моделей аллергия на более чем два файла сразу',
      'Копирование больше 100 строк удаляет репозиторий GitHub',
      'Браузеры запрещают отправлять CSS и TypeScript в одном промпте',
    ],
    correctIndex: 0,
    explanationEn:
      'Focused context means fewer wasted tokens, faster replies, and higher accuracy because the model stays locked on the exact bug.',
    explanationRu:
      'Точный контекст экономит токены, ускоряет генерацию и повышает точность — ИИ не распыляется на лишние файлы.',
    exampleEn:
      'Attaching just `QuizArena.tsx` and the exact console error when tuning timer behavior.',
    exampleRu:
      'Отправить только `QuizArena.tsx` и точный текст ошибки из консоли при настройке таймера.',
  },
  {
    id: 'adv-12',
    topic: 'UX (User Experience)',
    difficulty: 'advanced',
    questionEn: 'In a timed quiz game, why should feedback NEVER rely on red/green color alone?',
    questionRu: 'Почему в викторине с таймером обратная связь НИКОГДА не должна опираться только на красный и зелёный цвет?',
    optionsEn: [
      'Color-blind players need icons, shapes, and explicit text labels ("Correct" / "Incorrect") too',
      'Red and green pixels load slower on 5G networks',
      'JavaScript cannot render green colors after midnight',
      'Users prefer guessing whether they won or lost',
    ],
    optionsRu: [
      'Людям с нарушением цветовосприятия также нужны иконки, формы и явный текст («Верно» / «Неверно»)',
      'Красные и зелёные пиксели медленнее загружаются в сетях 5G',
      'JavaScript не умеет показывать зелёный цвет после полуночи',
      'Пользователям нравится гадать, выиграли они или проиграли',
    ],
    correctIndex: 0,
    explanationEn:
      'Accessible UX pairs color with geometric shapes (Triangle, Diamond, Circle, Square), checkmark/X icons, and clear words.',
    explanationRu:
      'Доступный UX всегда дополняет цвет геометрическими формами (треугольник, ромб, круг, квадрат), иконками и понятными словами.',
    exampleEn:
      'Showing a crisp checkmark icon + "Correct! +1,340 pts" alongside the emerald highlight.',
    exampleRu:
      'Показывать чёткую галочку + надпись «Верно! +1 340 очков» вместе с изумрудной подсветкой.',
  },
];

export const QUESTION_TIME_LIMIT: Record<DifficultyLevel, number> = {
  beginner: 20,
  intermediate: 18,
  advanced: 15,
};

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function buildShuffledRound(mode: QuizMode, count: number): ShuffledQuizQuestion[] {
  const pool =
    mode === 'mixed'
      ? QUIZ_QUESTIONS
      : QUIZ_QUESTIONS.filter((q) => q.difficulty === mode);

  const selected = shuffleArray(pool).slice(0, Math.min(count, pool.length));

  return selected.map((q) => {
    const indices = shuffleArray([0, 1, 2, 3]);
    const optionsEn = indices.map((idx) => q.optionsEn[idx]);
    const optionsRu = indices.map((idx) => q.optionsRu[idx]);
    const newCorrectIndex = indices.indexOf(q.correctIndex);

    return {
      ...q,
      optionsEn,
      optionsRu,
      correctIndex: newCorrectIndex,
    };
  });
}

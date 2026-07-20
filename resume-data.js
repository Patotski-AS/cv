/**
 * ЕДИНЫЙ ИСТОЧНИК ДАННЫХ РЕЗЮМЕ
 * ------------------------------
 * Правите только этот файл, затем синхронизируйте текст в resume.md
 * (см. settings_resume.md). Сайт рендерится из этого объекта.
 */
window.RESUME = {
  meta: {
    title: "Андрей Потоцкий — Android-разработчик | Kotlin, Jetpack, Fintech",
    description:
      "Android-разработчик (Kotlin). Опыт в fintech: Webbankir (1 млн+ скачиваний), Clean Architecture, MVVM, Coroutines, Flow, Room, Retrofit, Jetpack Compose.",
    ogTitle: "Андрей Потоцкий — Android-разработчик",
    ogDescription:
      "Kotlin · Jetpack · MVVM · Coroutines/Flow · Room · Retrofit. Production Android в fintech и product-командах.",
  },

  person: {
    name: "Андрей Потоцкий",
    nameEn: "Andrey Pototskiy",
    role: "Android-разработчик",
    headline: "Android-разработка на Kotlin для product и fintech",
    location: "Минск · удалённо",
    status: "Открыт к предложениям · full-time / remote",
    summary: [
      "Android-разработчик с опытом коммерческой разработки на Kotlin. Развиваю и поддерживаю production-приложения: бизнес-фичи, рефакторинг, стабильность и миграции архитектуры.",
      "Стек: Kotlin, Android SDK, Jetpack (ViewModel, Navigation, Room), Coroutines / Flow, Retrofit, Hilt, Clean Architecture / MVVM. Есть практика Jetpack Compose и Kotlin Multiplatform в pet-проектах.",
      "Ищу роли Android Developer / Middle Android в продуктовых и fintech-командах.",
    ],
    highlights: [
      { value: "4+", label: "года в Android" },
      { value: "1M+", label: "скачиваний приложения" },
      { value: "Fintech", label: "production-опыт" },
      { value: "Kotlin", label: "Clean / Jetpack" },
    ],
  },

  contacts: {
    email: "7906241@gmail.com",
    phone: "+375 29 790-62-41",
    phoneHref: "+375297906241",
    github: "https://github.com/Patotski-AS",
    linkedin: "https://www.linkedin.com/in/andrey-pototskiy-7a04721bb",
    telegram: "",
    city: "Минск",
  },

  skills: {
    languages: ["Kotlin", "Java"],
    android: [
      "Android SDK",
      "Jetpack Compose",
      "XML / View Binding",
      "Material Design",
      "Navigation Component",
    ],
    architecture: [
      "MVVM",
      "MVI",
      "Clean Architecture",
      "multi-module",
      "Repository pattern",
    ],
    async: ["Coroutines", "Flow", "StateFlow"],
    dataNetwork: [
      "Room",
      "SQLite",
      "Retrofit",
      "OkHttp",
      "REST API",
      "JSON",
      "Moshi",
    ],
    diTools: ["Hilt", "Dagger", "Gradle", "Git", "Android Studio"],
    other: ["CI/CD (базовый опыт)", "Kotlin Multiplatform (pet)", "Scrum / Agile"],
  },

  experience: [
    {
      period: "Июль 2023 — настоящее время",
      company: "МФК Webbankir",
      role: "Android-разработчик",
      location: "Удалённо",
      about:
        "Финтех: онлайн-кредитование. Android-приложение с аудиторией более 1 млн скачиваний.",
      bullets: [
        "Разрабатываю и поддерживаю Android-приложение Webbankir на Kotlin: новые бизнес-фичи, рефакторинг и устранение дефектов в production.",
        "Участвую в миграции на обновлённую архитектуру (модульность, Clean Architecture / MVVM, современный Jetpack-стек).",
        "Работаю с асинхронностью на Coroutines / Flow, сетевым слоем (REST API) и клиентской логикой финансовых сценариев.",
        "Согласовываю изменения в продуктовой команде: code review, стабильность релизов, сопровождение критичных пользовательских сценариев.",
      ],
      stack: [
        "Kotlin",
        "Android SDK",
        "MVVM",
        "Clean Architecture",
        "Coroutines",
        "Flow",
        "Jetpack",
        "REST API",
        "Git",
      ],
    },
    {
      period: "Май 2022 — Июнь 2023",
      company: "R&D Horizont",
      role: "Android Developer",
      location: "Минск, Беларусь",
      about:
        "R&D-направление: продуктовая мобильная разработка под Android.",
      bullets: [
        "Разрабатывал Android-приложения на Kotlin в продуктовой команде по Scrum.",
        "Реализовывал UI на XML / View Binding и интегрировал клиент с backend через REST API.",
        "Улучшал поддерживаемость кода: разделение слоёв, работа с локальным хранением данных и жизненным циклом Android.",
      ],
      stack: [
        "Kotlin",
        "XML",
        "View Binding",
        "REST API",
        "Git",
        "Scrum",
      ],
    },
    {
      period: "2021 — 2022",
      company: "The Rolling Scopes / RS School",
      role: "Android Developer (Kotlin) — практика и pet-проекты",
      location: "Удалённо",
      about:
        "Интенсивная практика Android на Kotlin: архитектура, Jetpack, самостоятельные проекты.",
      bullets: [
        "Освоил и применил MVVM, Clean Architecture, Hilt, Retrofit, Room, Paging 3, Navigation Component.",
        "Собрал pet-проекты с offline-кэшем, пагинацией и Single-Activity архитектурой (TMDb, Pomodoro и др.).",
        "Закрепил работу с Coroutines / Flow / StateFlow и Git-процессом в учебных командных задачах.",
      ],
      stack: [
        "Kotlin",
        "MVVM",
        "Clean Architecture",
        "Hilt",
        "Retrofit",
        "Room",
        "Paging 3",
        "Coroutines",
        "Flow",
      ],
    },
  ],

  projects: [
    {
      tag: "Fintech · Production",
      title: "Webbankir — Android-приложение",
      description:
        "Развитие флагманского Android-приложения МФК Webbankir: бизнес-фичи, стабильность и архитектурная миграция.",
      bullets: [
        "Поддержка и развитие приложения с аудиторией 1 млн+ скачиваний.",
        "Поставка новых пользовательских сценариев в fintech-домене.",
        "Рефакторинг legacy-участков и участие в переходе на обновлённую архитектуру.",
      ],
      links: [],
    },
    {
      tag: "Pet · Clean Architecture",
      title: "TMDb — каталог фильмов",
      description:
        "Android-приложение на Kotlin: поиск и детали фильмов, избранное, темы, offline-кэш.",
      bullets: [
        "Clean Architecture + MVVM + Flow / StateFlow.",
        "Hilt, Retrofit, Room, Paging 3, Navigation, Glide.",
        "Single-Activity, View Binding, работа offline через кэш БД.",
      ],
      links: [{ label: "GitHub", url: "https://github.com/Patotski-AS/TMDb" }],
    },
    {
      tag: "Pet · KMP",
      title: "vk_kmp — Kotlin Multiplatform",
      description:
        "Пет-проект на KMP с VK API: shared-логика, Android- и Desktop-таргеты.",
      bullets: [
        "Модульная multiplatform-структура и Gradle-сборка.",
        "Практика выноса общей логики в shared-модуль.",
        "Сборка :androidApp и :desktopApp.",
      ],
      links: [{ label: "GitHub", url: "https://github.com/Patotski-AS/vk_kmp" }],
    },
    {
      tag: "Practice · Android",
      title: "Pomodoro — таймер",
      description:
        "Учебный проект RS School: таймер продуктивности с Custom View, уведомлениями и Service.",
      bullets: [
        "RecyclerView, Custom View, Notification, Service.",
        "Отработка жизненного цикла и фоновых сценариев Android.",
      ],
      links: [
        {
          label: "GitHub",
          url: "https://github.com/Patotski-AS/RSShool2021-Android-task-Pomodoro",
        },
      ],
    },
  ],

  education: [
    {
      period: "2021",
      place: "IT-Academy",
      title: "Java Core",
      details: "База Java, ООП, коллекции, основы инженерии ПО.",
    },
    {
      period: "2021 — 2022",
      place: "RS School (The Rolling Scopes)",
      title: "Android Kotlin",
      details:
        "Android SDK, Kotlin, MVVM, Jetpack, сетевой слой, хранение данных.",
    },
    {
      period: "2021",
      place: "beONmax",
      title: "Kotlin",
      details: "Синтаксис Kotlin, null-safety, коллекции, корутины (вводный уровень).",
    },
  ],

  cta: {
    title: "Открыт к роли Android-разработчика",
    text: "Готов обсудить full-time и удалённые предложения. Напишите на email или в LinkedIn — отвечу по стеку, задачам и формату работы.",
  },

  /**
   * Краткая версия для PDF на 1 лист (до 2 страниц).
   * Держите текст коротким: 1 summary, 2–3 места работы, 2–3 буллета, без длинных проектов.
   */
  short: {
    summary:
      "Android-разработчик (Kotlin). Production в fintech: Webbankir (1 млн+ скачиваний). Clean Architecture / MVVM, Coroutines / Flow, Jetpack, Retrofit, Room. Открыт к full-time / remote.",
    skills:
      "Kotlin, Java, Android SDK, Jetpack Compose, XML / View Binding, MVVM, Clean Architecture, Coroutines, Flow, Room, Retrofit, OkHttp, Hilt, Navigation, Git, Gradle, REST API",
    experience: [
      {
        period: "07.2023 — н.в.",
        company: "МФК Webbankir",
        role: "Android-разработчик",
        bullets: [
          "Развитие Android-приложения fintech (1 млн+ скачиваний): бизнес-фичи, рефакторинг, production-багфиксы.",
          "Участие в миграции архитектуры: модульность, Clean Architecture / MVVM, Jetpack, Coroutines / Flow, REST API.",
        ],
      },
      {
        period: "05.2022 — 06.2023",
        company: "R&D Horizont",
        role: "Android Developer",
        bullets: [
          "Разработка Android-приложений на Kotlin (XML / View Binding, REST API) в Scrum-команде.",
        ],
      },
      {
        period: "2021 — 2022",
        company: "RS School",
        role: "Android Kotlin (практика)",
        bullets: [
          "MVVM, Clean Architecture, Hilt, Retrofit, Room, Paging 3; pet-проекты TMDb, Pomodoro.",
        ],
      },
    ],
    projects: [
      {
        title: "TMDb",
        text: "Kotlin, Clean Architecture, MVVM, Flow, Hilt, Retrofit, Room, Paging 3 — github.com/Patotski-AS/TMDb",
      },
      {
        title: "vk_kmp",
        text: "Kotlin Multiplatform (Android + Desktop), shared-логика — github.com/Patotski-AS/vk_kmp",
      },
    ],
    education:
      "RS School — Android Kotlin (2021–2022); IT-Academy — Java Core (2021); beONmax — Kotlin (2021).",
  },
};

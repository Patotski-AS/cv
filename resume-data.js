/**
 * ЕДИНЫЙ ИСТОЧНИК ДАННЫХ РЕЗЮМЕ (ATS-оптимизировано)
 * -------------------------------------------------
 * Правите этот файл, затем:
 * 1) синхронизируйте resume.md
 * 2) выполните: python3 generate_docx.py
 * Правила: settings_resume.md
 *
 * Текст — на русском. Названия технологий и ролей для ATS —
 * на английском дословно (Kotlin, Jetpack Compose, Android Developer…).
 */
window.RESUME = {
  meta: {
    title: "Андрей Потоцкий — Android Developer | Kotlin, Jetpack Compose",
    description:
      "Android Developer с опытом 4+ лет. Kotlin, Jetpack Compose, MVVM, Clean Architecture, Coroutines, Flow, Retrofit, Room, Dagger Hilt. Fintech-приложение с 1 000 000+ скачиваний.",
    ogTitle: "Андрей Потоцкий — Android Developer",
    ogDescription:
      "Android Developer / Android Engineer. Kotlin, Jetpack Compose, MVVM, Clean Architecture, Coroutines, Flow. 4+ года. Fintech: 1 000 000+ скачиваний в Google Play.",
  },

  person: {
    name: "Андрей Потоцкий",
    nameEn: "Andrey Pototskiy",
    role: "Android Developer",
    headline: "Android Developer / Android Engineer / Mobile Developer (Android)",
    location: "Минск · удалённо",
    status: "Открыт к предложениям · full-time / remote",
    summary: [
      "Android Developer с опытом 4+ лет: разрабатываю production Mobile Developer (Android) приложения на Kotlin и Java.",
      "Стек: Jetpack Compose, XML, MVVM, Clean Architecture, MVI, Coroutines, Flow, Retrofit, OkHttp, REST APIs, Room, SQLite, Dagger Hilt, Git, Gradle, Android Studio.",
      "Реализовал фичи для fintech Android-приложения с 1 000 000+ скачиваний в Google Play; фокус на миграции архитектуры, стабильности и Play Store deployment.",
    ],
    highlights: [
      { value: "4+", label: "года в Android" },
      { value: "1M+", label: "скачиваний в Play Store" },
      { value: "Fintech", label: "production" },
      { value: "Kotlin", label: "Jetpack Compose" },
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
    playStore: "",
  },

  skills: {
    languages: ["Kotlin", "Java"],
    frameworks: [
      "Jetpack Compose",
      "XML",
      "Android SDK",
      "MVVM",
      "MVI",
      "Clean Architecture",
      "Coroutines",
      "Flow",
      "Retrofit",
      "OkHttp",
      "REST APIs",
      "Room",
      "SQLite",
      "Dagger Hilt",
      "Navigation Component",
      "View Binding",
      "Material Design",
    ],
    tools: [
      "Android Studio",
      "Git",
      "GitHub",
      "Gradle",
      "Google Play Console",
      "Play Store deployment",
      "JUnit",
      "Firebase Cloud Messaging (FCM)",
    ],
    android: [
      "Jetpack Compose",
      "XML",
      "Android SDK",
      "Navigation Component",
      "View Binding",
      "Material Design",
    ],
    architecture: ["MVVM", "MVI", "Clean Architecture"],
    async: ["Coroutines", "Flow"],
    dataNetwork: ["Retrofit", "OkHttp", "REST APIs", "Room", "SQLite"],
    diTools: ["Dagger Hilt", "Android Studio", "Git", "GitHub", "Gradle"],
    other: [
      "Google Play Console",
      "Play Store deployment",
      "JUnit",
      "Firebase Cloud Messaging (FCM)",
      "Kotlin Multiplatform (pet-проекты)",
    ],
  },

  experience: [
    {
      period: "Июль 2023 — настоящее время",
      company: "МФК Webbankir",
      role: "Android Developer",
      location: "Удалённо",
      about:
        "Fintech, онлайн-кредитование. Production Android-приложение с 1 000 000+ скачиваний в Google Play.",
      bullets: [
        "Разработал и вывел в production бизнес-фичи Android-приложения на Kotlin с MVVM, Clean Architecture, Coroutines, Flow и REST APIs для продукта с 1 000 000+ скачиваний в Play Store.",
        "Переработал legacy-модули и мигрировал экраны на multi-module Clean Architecture с Dagger Hilt, Jetpack ViewModel и Navigation Component, ускорив поставку фич.",
        "Внедрил сетевой и data-слой на Retrofit, OkHttp, REST APIs, Room и SQLite для стабильных финансовых сценариев в production.",
        "Усилил готовность релизов через Git, GitHub, Gradle, Android Studio, проверки в Google Play Console и поддержку Play Store deployment.",
        "Сократил число повторяющихся дефектов за счёт точечных багфиксов, code review и JUnit-покрытия критичной доменной логики.",
      ],
      stack: [
        "Kotlin",
        "Jetpack Compose",
        "XML",
        "MVVM",
        "Clean Architecture",
        "Coroutines",
        "Flow",
        "Retrofit",
        "OkHttp",
        "REST APIs",
        "Room",
        "Dagger Hilt",
        "Git",
        "Gradle",
        "Android Studio",
        "Google Play Console",
      ],
    },
    {
      period: "Май 2022 — Июнь 2023",
      company: "R&D Horizont",
      role: "Android Developer",
      location: "Минск, Беларусь",
      about: "Продуктовая Android-разработка в R&D-команде.",
      bullets: [
        "Разработал экраны Android-приложения на Kotlin с XML, View Binding и Material Design в Scrum-процессе.",
        "Интегрировал клиент-серверные сценарии на Retrofit, OkHttp и REST APIs, поставляя 3+ production-ready инкремента за релизный цикл.",
        "Структурировал локальное хранение на SQLite / Room и lifecycle-aware компонентах в Android Studio, повысив поддерживаемость кода.",
        "Настроил командный процесс через Git и GitHub pull requests, сохраняя еженедельный релизный ритм Android-продукта.",
      ],
      stack: [
        "Kotlin",
        "Java",
        "XML",
        "View Binding",
        "Retrofit",
        "OkHttp",
        "REST APIs",
        "Room",
        "SQLite",
        "Git",
        "GitHub",
        "Android Studio",
      ],
    },
    {
      period: "2021 — 2022",
      company: "The Rolling Scopes / RS School",
      role: "Android Developer (практика на Kotlin)",
      location: "Удалённо",
      about: "Интенсив по Android Kotlin: архитектура и Jetpack.",
      bullets: [
        "Реализовал 4+ Android pet-проекта на Kotlin с MVVM, Clean Architecture, Coroutines, Flow, Retrofit, Room и Dagger Hilt.",
        "Собрал приложение TMDb с Paging 3, Navigation Component, offline-кэшем на Room и поставкой через GitHub.",
        "Отработал UI на XML и прототипах Jetpack Compose, закрыв базовые сценарии Android SDK в Android Studio.",
        "Внедрил Git-ветки и code review в учебных командных задачах по модели production Mobile Developer (Android).",
      ],
      stack: [
        "Kotlin",
        "Jetpack Compose",
        "XML",
        "MVVM",
        "Clean Architecture",
        "Coroutines",
        "Flow",
        "Retrofit",
        "Room",
        "Dagger Hilt",
        "Git",
        "GitHub",
        "Android Studio",
      ],
    },
  ],

  projects: [
    {
      tag: "Pet-проект",
      title: "TMDb — каталог фильмов на Android",
      description:
        "Android-приложение на Kotlin: поиск, детали, избранное, темы, offline-кэш.",
      bullets: [
        "Спроектировал Android-приложение на Kotlin по Clean Architecture + MVVM с Coroutines, Flow, Retrofit, Room, Dagger Hilt и Navigation Component.",
        "Реализовал offline-first кэш на Room / SQLite и списки на Paging 3 — 100% сценариев повторного открытия без сети в локальных проверках.",
        "Опубликовал код на GitHub (Patotski-AS/TMDb) со сборкой Gradle в Android Studio.",
      ],
      links: [{ label: "GitHub", url: "https://github.com/Patotski-AS/TMDb" }],
    },
    {
      tag: "Pet-проект",
      title: "vk_kmp — Kotlin Multiplatform",
      description: "KMP pet-проект с общей логикой для Android и Desktop.",
      bullets: [
        "Собрал каркас Kotlin Multiplatform с shared-модулями и Android-таргетом на Gradle и Android Studio.",
        "Вынес доменную логику в shared-модуль, сократив дублирование кода между 2 таргетами (Android + Desktop).",
      ],
      links: [{ label: "GitHub", url: "https://github.com/Patotski-AS/vk_kmp" }],
    },
  ],

  education: [
    {
      period: "2021 — 2022",
      place: "RS School (The Rolling Scopes)",
      title: "Сертификат — Android Kotlin",
      details:
        "Android SDK, Kotlin, MVVM, Jetpack, Retrofit, Room, Git, Android Studio.",
    },
    {
      period: "2021",
      place: "IT-Academy",
      title: "Сертификат — Java Core",
      details: "Java, ООП, коллекции, основы инженерии ПО.",
    },
    {
      period: "2021",
      place: "beONmax",
      title: "Сертификат — Kotlin",
      details: "Синтаксис Kotlin, null-safety, коллекции, введение в Coroutines.",
    },
  ],

  cta: {
    title: "Открыт к роли Android Developer",
    text: "Готов обсудить full-time и удалённые позиции Android Developer / Android Engineer. Напишите на email или в LinkedIn — согласуем стек и продукт.",
  },

  short: {
    titleLine: "Android Developer / Android Engineer / Mobile Developer (Android)",
    summary:
      "Android Developer с опытом 4+ лет на Kotlin, Java и Jetpack Compose. Стек: XML, MVVM, Clean Architecture, MVI, Coroutines, Flow, Retrofit, OkHttp, REST APIs, Room, SQLite, Dagger Hilt, Git, Gradle, Android Studio. Вывел в production фичи fintech Android-приложения с 1 000 000+ скачиваний в Google Play.",
    skillGroups: [
      {
        title: "Языки",
        items: "Kotlin, Java",
      },
      {
        title: "Фреймворки",
        items:
          "Jetpack Compose, XML, Android SDK, MVVM, MVI, Clean Architecture, Coroutines, Flow, Retrofit, OkHttp, REST APIs, Room, SQLite, Dagger Hilt, Navigation Component, View Binding, Material Design",
      },
      {
        title: "Инструменты",
        items:
          "Android Studio, Git, GitHub, Gradle, Google Play Console, Play Store deployment, JUnit, Firebase Cloud Messaging (FCM)",
      },
    ],
    experience: [
      {
        period: "Июль 2023 — настоящее время",
        company: "МФК Webbankir",
        role: "Android Developer",
        bullets: [
          "Разработал production-фичи Android-приложения на Kotlin с MVVM, Clean Architecture, Coroutines, Flow и REST APIs для продукта с 1 000 000+ скачиваний в Play Store.",
          "Мигрировал модули на multi-module Clean Architecture с Dagger Hilt, Jetpack ViewModel, Navigation Component, Retrofit, OkHttp, Room и SQLite.",
          "Поддержал Play Store deployment через Git, GitHub, Gradle, Android Studio и Google Play Console; сократил повторяющиеся дефекты точечными багфиксами и JUnit.",
        ],
      },
      {
        period: "Май 2022 — Июнь 2023",
        company: "R&D Horizont",
        role: "Android Developer",
        bullets: [
          "Разработал Android UI на Kotlin, XML и View Binding; интегрировал Retrofit, OkHttp и REST APIs, поставляя 3+ инкремента за релизный цикл.",
          "Повысил поддерживаемость за счёт persistence на Room / SQLite и code review в GitHub / Android Studio.",
        ],
      },
      {
        period: "2021 — 2022",
        company: "RS School",
        role: "Android Developer (Kotlin)",
        bullets: [
          "Собрал 4+ pet-проекта на Kotlin с MVVM, Clean Architecture, Jetpack Compose, Coroutines, Flow, Retrofit, Room и Dagger Hilt.",
        ],
      },
    ],
    projects: [
      {
        title: "TMDb (GitHub: Patotski-AS/TMDb)",
        bullets: [
          "Реализовал Android-приложение на Kotlin (Clean Architecture + MVVM) с Coroutines, Flow, Retrofit, Room, Dagger Hilt, Paging 3 и offline-кэшем SQLite.",
        ],
      },
      {
        title: "vk_kmp (GitHub: Patotski-AS/vk_kmp)",
        bullets: [
          "Собрал Kotlin Multiplatform shared-логику для 2 таргетов (Android + Desktop) на Gradle и Android Studio.",
        ],
      },
    ],
    education:
      "RS School — сертификат Android Kotlin (2021–2022); IT-Academy — сертификат Java Core (2021); beONmax — сертификат Kotlin (2021).",
  },
};

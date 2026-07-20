/**
 * ЕДИНЫЙ ИСТОЧНИК ДАННЫХ РЕЗЮМЕ (ATS-оптимизировано)
 * -------------------------------------------------
 * Правите этот файл, затем:
 * 1) синхронизируйте resume.md
 * 2) выполните: python3 generate_docx.py
 * Правила: settings_resume.md
 */
window.RESUME = {
  meta: {
    title: "Andrey Pototskiy — Android Developer | Kotlin, Jetpack Compose",
    description:
      "Android Developer with 4+ years experience. Kotlin, Jetpack Compose, MVVM, Clean Architecture, Coroutines, Flow, Retrofit, Room, Dagger Hilt. Fintech app with 1,000,000+ downloads.",
    ogTitle: "Andrey Pototskiy — Android Developer",
    ogDescription:
      "Android Developer / Android Engineer. Kotlin, Jetpack Compose, MVVM, Clean Architecture, Coroutines, Flow. 4+ years. Fintech production: 1,000,000+ downloads.",
  },

  person: {
    name: "Андрей Потоцкий",
    nameEn: "Andrey Pototskiy",
    role: "Android Developer",
    headline: "Android Developer / Android Engineer / Mobile Developer (Android)",
    location: "Минск · Remote",
    status: "Open to work · Full-time / Remote",
    summary: [
      "Android Developer with 4+ years of experience building production Mobile Developer (Android) apps on Kotlin and Java.",
      "Stack: Jetpack Compose, XML, MVVM, Clean Architecture, MVI, Coroutines, Flow, Retrofit, OkHttp, REST APIs, Room, SQLite, Dagger Hilt, Git, Gradle, Android Studio.",
      "Delivered features for a fintech Android app with 1,000,000+ Google Play downloads; focused on architecture migration, stability, and Play Store deployment readiness.",
    ],
    highlights: [
      { value: "4+", label: "years Android" },
      { value: "1M+", label: "Play Store downloads" },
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
    city: "Minsk",
    playStore: "",
  },

  /* ATS groups: Languages / Frameworks / Tools */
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
    /* kept for UI backward-compat mapping */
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
      "Kotlin Multiplatform (pet projects)",
    ],
  },

  experience: [
    {
      period: "July 2023 — Present",
      company: "MFK Webbankir",
      role: "Android Developer",
      location: "Remote",
      about:
        "Fintech online lending. Production Android application with 1,000,000+ Google Play downloads.",
      bullets: [
        "Developed and shipped business features for a production Android app on Kotlin using MVVM, Clean Architecture, Coroutines, Flow, and REST APIs, supporting 1,000,000+ Play Store downloads.",
        "Refactored legacy modules and migrated screens toward multi-module Clean Architecture with Dagger Hilt, Jetpack ViewModel, and Navigation Component to speed up feature delivery.",
        "Implemented networking and data layers with Retrofit, OkHttp, REST APIs, Room, and SQLite for stable financial user flows in production.",
        "Improved release readiness with Git, GitHub, Gradle, Android Studio, Google Play Console checks, and Play Store deployment support across release cycles.",
        "Reduced production defects through targeted bug fixing, code review, and JUnit coverage for critical domain logic.",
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
      period: "May 2022 — June 2023",
      company: "R&D Horizont",
      role: "Android Developer",
      location: "Minsk, Belarus",
      about: "Product Android development in an R&D team.",
      bullets: [
        "Built Android application screens on Kotlin with XML, View Binding, and Material Design inside a Scrum delivery process.",
        "Integrated client-server features using Retrofit, OkHttp, and REST APIs, delivering 3+ production-ready feature increments per release cycle.",
        "Structured local persistence with SQLite / Room patterns and lifecycle-aware components in Android Studio to improve maintainability.",
        "Collaborated via Git and GitHub pull requests, keeping a predictable weekly release cadence for the mobile Android product.",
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
      role: "Android Developer (Kotlin practice)",
      location: "Remote",
      about:
        "Intensive Android Kotlin training focused on architecture and Jetpack.",
      bullets: [
        "Implemented 4+ Android pet projects on Kotlin using MVVM, Clean Architecture, Coroutines, Flow, Retrofit, Room, and Dagger Hilt.",
        "Built TMDb movie app with Paging 3, Navigation Component, offline Room cache, and GitHub-based delivery.",
        "Practiced UI on XML and Jetpack Compose prototypes, covering Android SDK fundamentals in Android Studio.",
        "Applied Git branching and code review workflows across team training tasks to simulate production Mobile Developer (Android) delivery.",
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
      tag: "Pet Project",
      title: "TMDb — Android movie catalog",
      description:
        "Kotlin Android app: search, details, favorites, themes, offline cache.",
      bullets: [
        "Designed Clean Architecture + MVVM Android app on Kotlin with Coroutines, Flow, Retrofit, Room, Dagger Hilt, and Navigation Component.",
        "Implemented offline-first Room / SQLite cache and Paging 3 lists, improving perceived browse continuity for 100% offline reopen scenarios in local testing.",
        "Published source on GitHub (Patotski-AS/TMDb) with Gradle builds in Android Studio.",
      ],
      links: [{ label: "GitHub", url: "https://github.com/Patotski-AS/TMDb" }],
    },
    {
      tag: "Pet Project",
      title: "vk_kmp — Kotlin Multiplatform",
      description: "KMP pet project with shared logic for Android and Desktop.",
      bullets: [
        "Built a Kotlin Multiplatform skeleton with shared modules and Android target using Gradle and Android Studio.",
        "Extracted reusable domain logic into a shared module to reduce duplicated platform code across 2 targets (Android + Desktop).",
      ],
      links: [{ label: "GitHub", url: "https://github.com/Patotski-AS/vk_kmp" }],
    },
  ],

  education: [
    {
      period: "2021 — 2022",
      place: "RS School (The Rolling Scopes)",
      title: "Certificate — Android Kotlin",
      details:
        "Android SDK, Kotlin, MVVM, Jetpack, Retrofit, Room, Git, Android Studio.",
    },
    {
      period: "2021",
      place: "IT-Academy",
      title: "Certificate — Java Core",
      details: "Java, OOP, collections, software engineering basics.",
    },
    {
      period: "2021",
      place: "beONmax",
      title: "Certificate — Kotlin",
      details: "Kotlin syntax, null-safety, collections, Coroutines intro.",
    },
  ],

  cta: {
    title: "Open to Android Developer roles",
    text: "Ready to discuss full-time and remote Android Developer / Android Engineer positions. Email or LinkedIn — happy to align on stack and product domain.",
  },

  /**
   * 1-page ATS short CV (clean PDF via print).
   * Order: Contacts → Summary → Skills → Experience → Projects → Education
   */
  short: {
    titleLine: "Android Developer / Android Engineer / Mobile Developer (Android)",
    summary:
      "Android Developer with 4+ years of experience in Kotlin, Java, and Jetpack Compose. Stack: XML, MVVM, Clean Architecture, MVI, Coroutines, Flow, Retrofit, OkHttp, REST APIs, Room, SQLite, Dagger Hilt, Git, Gradle, Android Studio. Shipped production features for a fintech Android app with 1,000,000+ Google Play downloads.",
    skillGroups: [
      {
        title: "Languages",
        items: "Kotlin, Java",
      },
      {
        title: "Frameworks",
        items:
          "Jetpack Compose, XML, Android SDK, MVVM, MVI, Clean Architecture, Coroutines, Flow, Retrofit, OkHttp, REST APIs, Room, SQLite, Dagger Hilt, Navigation Component, View Binding, Material Design",
      },
      {
        title: "Tools",
        items:
          "Android Studio, Git, GitHub, Gradle, Google Play Console, Play Store deployment, JUnit, Firebase Cloud Messaging (FCM)",
      },
    ],
    experience: [
      {
        period: "July 2023 — Present",
        company: "MFK Webbankir",
        role: "Android Developer",
        bullets: [
          "Developed production Android features on Kotlin with MVVM, Clean Architecture, Coroutines, Flow, and REST APIs for an app with 1,000,000+ Play Store downloads.",
          "Migrated modules toward multi-module Clean Architecture using Dagger Hilt, Jetpack ViewModel, Navigation Component, Retrofit, OkHttp, Room, and SQLite.",
          "Supported Play Store deployment via Git, GitHub, Gradle, Android Studio, and Google Play Console release checks; reduced recurring production defects with focused bug fixing and JUnit tests.",
        ],
      },
      {
        period: "May 2022 — June 2023",
        company: "R&D Horizont",
        role: "Android Developer",
        bullets: [
          "Built Android UI on Kotlin, XML, and View Binding; integrated Retrofit, OkHttp, and REST APIs, delivering 3+ feature increments per release cycle.",
          "Improved maintainability with Room / SQLite persistence and GitHub code review in Android Studio.",
        ],
      },
      {
        period: "2021 — 2022",
        company: "RS School",
        role: "Android Developer (Kotlin)",
        bullets: [
          "Shipped 4+ Kotlin Android pet projects using MVVM, Clean Architecture, Jetpack Compose, Coroutines, Flow, Retrofit, Room, and Dagger Hilt.",
        ],
      },
    ],
    projects: [
      {
        title: "TMDb (GitHub: Patotski-AS/TMDb)",
        bullets: [
          "Implemented Clean Architecture + MVVM Android app on Kotlin with Coroutines, Flow, Retrofit, Room, Dagger Hilt, Paging 3, and offline SQLite cache.",
        ],
      },
      {
        title: "vk_kmp (GitHub: Patotski-AS/vk_kmp)",
        bullets: [
          "Built Kotlin Multiplatform shared logic for 2 targets (Android + Desktop) with Gradle and Android Studio.",
        ],
      },
    ],
    education:
      "RS School — Android Kotlin Certificate (2021–2022); IT-Academy — Java Core Certificate (2021); beONmax — Kotlin Certificate (2021).",
  },
};

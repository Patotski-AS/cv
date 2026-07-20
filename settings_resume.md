# ATS / HH правила для Android-резюме

Используется при правке `resume-data.js`, `resume.md` и генерации `resume.docx`.

## Формат для откликов

- Только **`.docx`** или чистый **`.pdf`** (кнопка **ATS PDF** / файл `resume.docx`).
- Один столбец, вертикальный текст.
- Без графики, таблиц, колонок, колонтитулов, картинок, иконок, цветных блоков.
- Шрифт: Calibri / Arial.
- Объём: **1 страница** при опыте до 7 лет (краткая версия `short`).

## Порядок разделов

1. Contacts  
2. Professional Summary (макс. 3 строки)  
3. Skills (Languages / Frameworks / Tools)  
4. Work Experience (reverse chronological, 3–5 bullets)  
5. Projects  
6. Education & Certificates  

## Ключевые слова (держать в резюме)

**Roles:** Android Developer, Android Engineer, Mobile Developer (Android)

**Stack:** Kotlin, Java, Jetpack Compose, XML, MVVM, Clean Architecture, MVI, Coroutines, Flow, Retrofit, OkHttp, REST APIs, Room, SQLite, Dagger Hilt, Git, GitHub, Gradle, Android Studio, Google Play Console, Play Store deployment, JUnit, Firebase Cloud Messaging (FCM)

Под конкретную вакансию: добавьте **дословно** недостающие термины из описания (RxJava2, Koin, Espresso, Dagger 2 и т.д.) в Skills и/или 1 bullet опыта — только если есть реальный опыт.

## Формула буллета

`[Action verb] + [what] + [technologies] + [metric]`

Хорошо: *Developed checkout on Kotlin with Jetpack Navigation, increasing purchase conversion by 22%.*  
Плохо: *Participated in mobile app development.*

Глаголы: Developed, Implemented, Refactored, Optimized, Migrated, Reduced, Increased, Built, Shipped.

## Цифры

В каждом месте работы — хотя бы один пункт с числом (downloads, %, modules, targets, increments, years).  
Не выдумывайте метрики. Если точной цифры нет — используйте проверяемый масштаб (например, 1,000,000+ downloads).

## Как обновить файлы

1. Правите `resume-data.js` (полный сайт + объект `short` для 1-page ATS).  
2. Синхронизируйте `resume.md`.  
3. Сгенерируйте DOCX:

```bash
python3 generate_docx.py
```

4. Проверьте ATS PDF в браузере: **ATS PDF (1 page)** → Save as PDF.

## Чек-лист перед откликом

- [ ] В саммари есть Android, Kotlin, Jetpack Compose и годы опыта  
- [ ] Skills = Languages / Frameworks / Tools, без процентов и звёзд  
- [ ] Все ключевые слова из вакансии встречаются в Skills или Experience  
- [ ] В каждом месте работы есть пункт с цифрой  
- [ ] Нет таблиц, колонок, картинок  
- [ ] Файл для отправки: `.docx` или текстовый `.pdf`  

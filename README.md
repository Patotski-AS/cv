# CV — Андрей Потоцкий

Публичный одностраничный CV-сайт Android-разработчика.  
Дизайн и структура ориентированы на [MozgovoyAA/cv](https://github.com/MozgovoyAA/cv).  
Текст оптимизирован под HH/ATS (см. `settings_resume.md`).

## Файлы

| Файл | Назначение |
|------|------------|
| `index.html` | Страница сайта |
| `styles.css` | Стили + print/PDF |
| `resume-data.js` | **Единый источник контента** |
| `script.js` | Рендер страницы, PDF и Markdown |
| `resume.md` | ATS-friendly текстовая версия |
| `settings_resume.md` | Принципы написания под HH/ATS |

## Как открыть локально

Сборка не нужна.

```bash
# вариант 1 — просто открыть файл
open index.html   # macOS
xdg-open index.html   # Linux

# вариант 2 — локальный сервер (рекомендуется)
python3 -m http.server 8080
```

Откройте http://localhost:8080

## Как скачать резюме

На сайте:

1. **Скачать PDF** — открывает диалог печати браузера. Выберите «Сохранить как PDF».  
   В печатной версии скрыты навбар и кнопки.
2. **Скачать Markdown** — скачивает ATS-версию, собранную из `resume-data.js`.

Прямые файлы в репозитории:

- [`resume.md`](./resume.md) — текстовая версия для HH/ATS
- PDF — через кнопку на сайте (print)

## Как править контент

1. Откройте **`resume-data.js`** — контакты, опыт, навыки, проекты.
2. Скопируйте тот же текст в **`resume.md`** (чтобы файл в репо совпадал с сайтом).
3. Обновите страницу в браузере.

Чеклист качества — в `settings_resume.md`.

## GitHub Pages

1. Settings → Pages  
2. Source: Deploy from a branch  
3. Branch: `main`, folder `/`  
4. Сайт: `https://patotski-as.github.io/cv/`

## Контакты

- Email: [7906241@gmail.com](mailto:7906241@gmail.com)
- GitHub: [Patotski-AS](https://github.com/Patotski-AS)
- LinkedIn: [andrey-pototskiy](https://www.linkedin.com/in/andrey-pototskiy-7a04721bb)

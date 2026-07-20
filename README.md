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

### Самый простой способ (Windows / macOS / Linux)

Откройте `index.html` двойным кликом или перетащите файл в Chrome / Edge / Firefox.

### Локальный сервер (по желанию)

**Windows (PowerShell):**

```powershell
# если установлен Python Launcher:
py -m http.server 8080

# или:
python -m http.server 8080
```

Если пишет `Python was not found` — Python не установлен. Тогда просто откройте `index.html` в браузере (сервер не обязателен) или поставьте Python с https://www.python.org/downloads/ и отметьте **Add python.exe to PATH**.

**macOS / Linux:**

```bash
python3 -m http.server 8080
```

Затем откройте http://localhost:8080

## Как скачать резюме

На сайте:

1. **Краткое CV (PDF)** — компактная версия на **1 лист (до 2 страниц)**.  
   В диалоге печати выберите «Сохранить как PDF».
2. **Полное CV (PDF)** — полная версия сайта через печать браузера.
3. **Markdown** — ATS-версия из `resume-data.js`.

Прямые файлы в репозитории:

- [`resume.md`](./resume.md) — полная текстовая версия для HH/ATS
- Краткий текст правится в блоке `short` внутри `resume-data.js`

## Как править контент

1. Откройте **`resume-data.js`** — контакты, опыт, навыки, проекты.  
   Краткое PDF правится в объекте **`short`**.
2. Скопируйте полный текст в **`resume.md`** (чтобы файл в репо совпадал с сайтом).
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

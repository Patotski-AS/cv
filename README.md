# CV — Андрей Потоцкий (Android Developer)

Сайт-резюме + файлы для HH/ATS: **DOCX** и **PDF на 1 страницу**.  
Текст на русском, названия технологий — на английском (так ищут боты).  
Правила: `settings_resume.md`.

## Файлы

| Файл | Назначение |
|------|------------|
| `index.html` | Сайт |
| `styles.css` | Стили + печать |
| `resume-data.js` | **Единый источник текста** |
| `script.js` | Рендер и скачивания |
| `resume.md` | Текстовая ATS-версия |
| `resume.docx` | Файл для загрузки на HH |
| `generate_docx.py` | Пересборка DOCX |
| `settings_resume.md` | Чеклист ATS |

## Как открыть (Windows)

Откройте `index.html` в Chrome/Edge.

Или:

```powershell
py -m http.server 8080
```

## Как скачать

1. **ATS PDF (1 стр.)** — чистая одноколоночная печать → «Сохранить как PDF»  
2. **Скачать DOCX** — `resume.docx`  
3. **Полное PDF** — печать всего сайта  
4. **Markdown** — из `resume-data.js`

## Как править

1. Редактируйте `resume-data.js` (полный сайт + блок `short`)  
2. Синхронизируйте `resume.md`  
3. Пересоберите Word:

```bash
pip install python-docx
python3 generate_docx.py
```

## Контакты

- Email: 7906241@gmail.com  
- GitHub: https://github.com/Patotski-AS  
- LinkedIn: https://www.linkedin.com/in/andrey-pototskiy-7a04721bb  

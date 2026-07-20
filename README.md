# CV — Andrey Pototskiy (Android Developer)

ATS-optimized Android Developer resume site + downloadable **DOCX** / **1-page PDF**.  
Design reference: [MozgovoyAA/cv](https://github.com/MozgovoyAA/cv).  
Writing rules: `settings_resume.md`.

## Files

| File | Purpose |
|------|---------|
| `index.html` | Website shell |
| `styles.css` | Screen styles + clean print/PDF |
| `resume-data.js` | **Single content source** (full + `short`) |
| `script.js` | Render, ATS PDF, full PDF, Markdown |
| `resume.md` | Plain-text ATS version |
| `resume.docx` | ATS Word file for HH upload |
| `generate_docx.py` | Rebuild `resume.docx` |
| `settings_resume.md` | ATS rules checklist |

## Open locally (Windows)

Just open `index.html` in Chrome/Edge.

Optional server:

```powershell
py -m http.server 8080
# or: python -m http.server 8080
```

## Downloads (for recruiters / HH bots)

1. **ATS PDF (1 page)** — clean single-column print, Calibri/Arial-like, no UI chrome. Save as PDF.  
2. **Download DOCX** — `resume.docx` (preferred for many ATS).  
3. **Full PDF** — full website print.  
4. **Markdown** — generated from `resume-data.js`.

## Edit content

1. Edit `resume-data.js`  
   - full site blocks  
   - **`short`** = 1-page ATS PDF text  
2. Mirror text into `resume.md`  
3. Regenerate Word file:

```bash
pip install python-docx
python3 generate_docx.py
```

## ATS checklist

- Roles: Android Developer, Android Engineer, Mobile Developer (Android)  
- Keywords: Kotlin, Jetpack Compose, MVVM, Clean Architecture, Coroutines, Flow, Retrofit, Room, Dagger Hilt, …  
- Bullets: action verb + tech + metric  
- 1 page for HH upload (`resume.docx` or ATS PDF)

## Contacts

- Email: 7906241@gmail.com  
- GitHub: https://github.com/Patotski-AS  
- LinkedIn: https://www.linkedin.com/in/andrey-pototskiy-7a04721bb  

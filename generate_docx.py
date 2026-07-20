#!/usr/bin/env python3
"""Generate ATS-friendly resume.docx (single column, no tables/graphics)."""

from docx import Document
from docx.shared import Pt, Inches, RGBColor
from docx.enum.text import WD_LINE_SPACING

OUT = "resume.docx"


def set_run(run, *, bold=False, size=11):
    run.bold = bold
    run.font.name = "Calibri"
    run.font.size = Pt(size)
    run.font.color.rgb = RGBColor(0, 0, 0)


def add_para(doc, text, *, bold=False, size=11, space_after=4, space_before=0):
    p = doc.add_paragraph()
    pf = p.paragraph_format
    pf.space_after = Pt(space_after)
    pf.space_before = Pt(space_before)
    pf.line_spacing_rule = WD_LINE_SPACING.SINGLE
    run = p.add_run(text)
    set_run(run, bold=bold, size=size)
    return p


def add_heading_line(doc, text):
    p = add_para(doc, text.upper(), bold=True, size=11, space_before=8, space_after=2)
    # Simple underline via bottom border is optional; keep plain for ATS
    return p


def add_bullet(doc, text):
    p = doc.add_paragraph(style="List Bullet")
    pf = p.paragraph_format
    pf.space_after = Pt(2)
    pf.space_before = Pt(0)
    pf.line_spacing_rule = WD_LINE_SPACING.SINGLE
    # Clear default runs and set Calibri
    if p.runs:
        p.runs[0].text = text
        set_run(p.runs[0], size=10)
    else:
        run = p.add_run(text)
        set_run(run, size=10)
    return p


def main():
    doc = Document()

    for section in doc.sections:
        section.top_margin = Inches(0.5)
        section.bottom_margin = Inches(0.5)
        section.left_margin = Inches(0.6)
        section.right_margin = Inches(0.6)

    # Contacts
    add_para(doc, "Andrey Pototskiy (Андрей Потоцкий)", bold=True, size=16, space_after=2)
    add_para(
        doc,
        "Android Developer / Android Engineer / Mobile Developer (Android)",
        bold=True,
        size=11,
        space_after=2,
    )
    add_para(
        doc,
        "Minsk | Remote | +375 29 790-62-41 | 7906241@gmail.com",
        size=10,
        space_after=1,
    )
    add_para(
        doc,
        "LinkedIn: https://www.linkedin.com/in/andrey-pototskiy-7a04721bb",
        size=10,
        space_after=1,
    )
    add_para(doc, "GitHub: https://github.com/Patotski-AS", size=10, space_after=4)

    # Summary
    add_heading_line(doc, "Professional Summary")
    add_para(
        doc,
        "Android Developer with 4+ years of experience in Kotlin, Java, and Jetpack Compose. "
        "Stack: XML, MVVM, Clean Architecture, MVI, Coroutines, Flow, "
        "Retrofit, OkHttp, REST APIs, Room, SQLite, Dagger Hilt, Git, Gradle, Android Studio. "
        "Shipped production features for a fintech Android app with 1,000,000+ Google Play downloads.",
        size=10,
        space_after=4,
    )

    # Skills
    add_heading_line(doc, "Skills")
    add_para(doc, "Languages: Kotlin, Java", size=10, space_after=1)
    add_para(
        doc,
        "Frameworks: Jetpack Compose, XML, Android SDK, MVVM, MVI, Clean Architecture, "
        "Coroutines, Flow, Retrofit, OkHttp, REST APIs, Room, SQLite, Dagger Hilt, "
        "Navigation Component, View Binding, Material Design",
        size=10,
        space_after=1,
    )
    add_para(
        doc,
        "Tools: Android Studio, Git, GitHub, Gradle, Google Play Console, "
        "Play Store deployment, JUnit, Firebase Cloud Messaging (FCM)",
        size=10,
        space_after=4,
    )

    # Experience
    add_heading_line(doc, "Work Experience")

    add_para(doc, "Android Developer — MFK Webbankir", bold=True, size=10, space_after=0)
    add_para(doc, "July 2023 — Present | Remote", size=9, space_after=2)
    for b in [
        "Developed production Android features on Kotlin with MVVM, Clean Architecture, Coroutines, Flow, and REST APIs for an app with 1,000,000+ Play Store downloads.",
        "Migrated modules toward multi-module Clean Architecture using Dagger Hilt, Jetpack ViewModel, Navigation Component, Retrofit, OkHttp, Room, and SQLite.",
        "Supported Play Store deployment via Git, GitHub, Gradle, Android Studio, and Google Play Console release checks; reduced recurring production defects with focused bug fixing and JUnit tests.",
    ]:
        add_bullet(doc, b)

    add_para(doc, "Android Developer — R&D Horizont", bold=True, size=10, space_before=6, space_after=0)
    add_para(doc, "May 2022 — June 2023 | Minsk, Belarus", size=9, space_after=2)
    for b in [
        "Built Android UI on Kotlin, XML, and View Binding; integrated Retrofit, OkHttp, and REST APIs, delivering 3+ feature increments per release cycle.",
        "Improved maintainability with Room / SQLite persistence and GitHub code review in Android Studio.",
    ]:
        add_bullet(doc, b)

    add_para(doc, "Android Developer (Kotlin) — RS School", bold=True, size=10, space_before=6, space_after=0)
    add_para(doc, "2021 — 2022 | Remote", size=9, space_after=2)
    add_bullet(
        doc,
        "Shipped 4+ Kotlin Android pet projects using MVVM, Clean Architecture, Jetpack Compose, Coroutines, Flow, Retrofit, Room, and Dagger Hilt.",
    )

    # Projects
    add_heading_line(doc, "Projects")
    add_para(doc, "TMDb (GitHub: Patotski-AS/TMDb)", bold=True, size=10, space_after=1)
    add_bullet(
        doc,
        "Implemented Clean Architecture + MVVM Android app on Kotlin with Coroutines, Flow, Retrofit, Room, Dagger Hilt, Paging 3, and offline SQLite cache.",
    )
    add_para(doc, "vk_kmp (GitHub: Patotski-AS/vk_kmp)", bold=True, size=10, space_before=4, space_after=1)
    add_bullet(
        doc,
        "Built Kotlin Multiplatform shared logic for 2 targets (Android + Desktop) with Gradle and Android Studio.",
    )

    # Education
    add_heading_line(doc, "Education & Certificates")
    add_para(
        doc,
        "RS School — Android Kotlin Certificate (2021–2022); IT-Academy — Java Core Certificate (2021); beONmax — Kotlin Certificate (2021).",
        size=10,
        space_after=0,
    )

    doc.save(OUT)
    print(f"Wrote {OUT}")


if __name__ == "__main__":
    main()

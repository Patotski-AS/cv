(function () {
  "use strict";

  const data = window.RESUME;
  if (!data) {
    console.error("RESUME data not found. Load resume-data.js before script.js");
    return;
  }

  function el(tag, props, children) {
    const node = document.createElement(tag);
    if (props) {
      Object.entries(props).forEach(([key, value]) => {
        if (value == null || value === false) return;
        if (key === "className") node.className = value;
        else if (key === "text") node.textContent = value;
        else if (key === "html") node.innerHTML = value;
        else if (key.startsWith("on") && typeof value === "function") {
          node.addEventListener(key.slice(2).toLowerCase(), value);
        } else node.setAttribute(key, value);
      });
    }
    (children || []).forEach((child) => {
      if (child == null) return;
      node.appendChild(typeof child === "string" ? document.createTextNode(child) : child);
    });
    return node;
  }

  function linkButton(href, label, className, extra) {
    return el("a", { href, className, ...(extra || {}) }, [label]);
  }

  function renderMeta() {
    document.title = data.meta.title;
    const map = {
      description: data.meta.description,
      "og:title": data.meta.ogTitle,
      "og:description": data.meta.ogDescription,
    };
    Object.entries(map).forEach(([name, content]) => {
      let node =
        document.querySelector(`meta[name="${name}"]`) ||
        document.querySelector(`meta[property="${name}"]`);
      if (node) node.setAttribute("content", content);
    });
  }

  function renderHero(root) {
    const { person, contacts } = data;
    const actions = el("div", { className: "hero-actions no-print" }, [
      el("button", {
        type: "button",
        className: "btn btn-primary",
        id: "btn-print-short",
        text: "ATS PDF (1 стр.)",
        title: "Чистое резюме на 1 страницу для HH/ATS",
      }),
      el("a", {
        href: "resume.docx",
        className: "btn btn-ghost",
        download: "Andrey_Pototskiy_Android_Developer.docx",
        text: "Скачать DOCX",
      }),
      el("button", {
        type: "button",
        className: "btn btn-ghost",
        id: "btn-print",
        text: "Полное PDF",
      }),
      el("button", {
        type: "button",
        className: "btn btn-ghost",
        id: "btn-md",
        text: "Markdown",
      }),
      linkButton(`mailto:${contacts.email}`, "Email", "btn btn-ghost"),
      linkButton(contacts.github, "GitHub", "btn btn-ghost", {
        target: "_blank",
        rel: "noreferrer",
      }),
      linkButton(contacts.linkedin, "LinkedIn", "btn btn-ghost", {
        target: "_blank",
        rel: "noreferrer",
      }),
    ]);

    root.appendChild(
      el("section", { className: "section container reveal", id: "top" }, [
        el("div", { className: "card card--pad hero" }, [
          el("div", { className: "glow", "aria-hidden": "true" }),
          el("div", { style: "position:relative" }, [
            el("p", { className: "eyebrow", text: person.status }),
            el("h1", { text: person.name }),
            el("p", { className: "subtitle", text: person.headline }),
            el("p", { className: "lead", text: person.summary[0] }),
            actions,
          ]),
        ]),
      ])
    );
  }

  function renderStats(root) {
    root.appendChild(
      el(
        "section",
        {
          className: "section container",
          "aria-label": "Ключевые показатели",
        },
        [
          el(
            "div",
            { className: "stats" },
            data.person.highlights.map((item, i) =>
              el("div", { className: "stat reveal", style: `transition-delay:${i * 0.05}s` }, [
                el("div", { className: "stat__value", text: item.value }),
                el("div", { className: "stat__label", text: item.label }),
              ])
            )
          ),
        ]
      )
    );
  }

  function renderAbout(root) {
    const directions = [
      "Android-приложения на Kotlin",
      "Clean Architecture / MVVM / MVI",
      "Jetpack: ViewModel, Navigation, Room",
      "Coroutines / Flow, Retrofit, Hilt",
      "Бизнес-фичи в fintech",
      "Рефакторинг и миграции архитектуры",
    ];

    root.appendChild(
      el("section", { className: "section container", id: "about" }, [
        el("h2", { className: "section-title", text: "О себе" }),
        el("div", { className: "about-grid reveal" }, [
          el(
            "div",
            { className: "prose" },
            data.person.summary.map((p) => el("p", { text: p }))
          ),
          el("aside", { className: "panel" }, [
            el("h3", { text: "Фокус" }),
            el(
              "ul",
              null,
              directions.map((item) => el("li", { text: item }))
            ),
          ]),
        ]),
      ])
    );
  }

  function renderSkills(root) {
    const groups = [
      { title: "Языки", items: data.skills.languages },
      { title: "Фреймворки", items: data.skills.frameworks || data.skills.android },
      { title: "Инструменты", items: data.skills.tools || data.skills.diTools },
    ];

    root.appendChild(
      el("section", { className: "section container", id: "skills" }, [
        el("h2", { className: "section-title", text: "Ключевые навыки" }),
        el(
          "div",
          { className: "skills-grid" },
          groups.map((group) =>
            el("div", { className: "skill-group reveal" }, [
              el("h3", { text: group.title }),
              el(
                "div",
                { className: "tags" },
                group.items.map((item) => el("span", { className: "tag", text: item }))
              ),
            ])
          )
        ),
      ])
    );
  }

  function renderExperience(root) {
    root.appendChild(
      el("section", { className: "section container", id: "experience" }, [
        el("h2", { className: "section-title", text: "Опыт работы" }),
        el(
          "div",
          { className: "timeline" },
          data.experience.map((job) =>
            el("article", { className: "card job reveal" }, [
              el("p", { className: "job__period", text: job.period }),
              el("h3", {
                className: "job__title",
                text: `${job.role} — ${job.company}`,
              }),
              el("p", {
                className: "job__meta",
                text: job.location,
              }),
              el("p", { className: "job__about", text: job.about }),
              el(
                "ul",
                null,
                job.bullets.map((b) => el("li", { text: b }))
              ),
              el(
                "div",
                { className: "tags" },
                job.stack.map((s) => el("span", { className: "tag", text: s }))
              ),
            ])
          )
        ),
      ])
    );
  }

  function renderProjects(root) {
    root.appendChild(
      el("section", { className: "section container", id: "projects" }, [
        el("h2", { className: "section-title", text: "Проекты и достижения" }),
        el(
          "div",
          { className: "projects-grid" },
          data.projects.map((project) =>
            el("article", { className: "project reveal" }, [
              el("p", { className: "project__tag", text: project.tag }),
              el("h3", { className: "project__title", text: project.title }),
              el("p", { className: "project__desc", text: project.description }),
              el(
                "ul",
                null,
                project.bullets.map((b) => el("li", { text: b }))
              ),
              project.links.length
                ? el(
                    "div",
                    { className: "project__links" },
                    project.links.map((l) =>
                      el("a", { href: l.url, target: "_blank", rel: "noreferrer", text: l.label })
                    )
                  )
                : null,
            ])
          )
        ),
      ])
    );
  }

  function renderEducation(root) {
    root.appendChild(
      el("section", { className: "section container", id: "education" }, [
        el("h2", { className: "section-title", text: "Образование" }),
        el(
          "div",
          { className: "edu-grid" },
          data.education.map((item) =>
            el("article", { className: "edu reveal" }, [
              el("p", { className: "edu__period", text: item.period }),
              el("h3", { className: "edu__place", text: item.place }),
              el("p", { className: "edu__title", text: item.title }),
              el("p", { className: "edu__details", text: item.details }),
            ])
          )
        ),
      ])
    );
  }

  function renderContacts(root) {
    const { contacts, cta, person } = data;
    const links = [
      { href: `mailto:${contacts.email}`, label: contacts.email },
      { href: `tel:${contacts.phoneHref}`, label: contacts.phone },
      { href: contacts.github, label: "GitHub", external: true },
      { href: contacts.linkedin, label: "LinkedIn", external: true },
    ];

    root.appendChild(
      el("section", { className: "section container", id: "contacts" }, [
        el("div", { className: "card cta reveal" }, [
          el("h2", { text: cta.title }),
          el("p", { text: cta.text }),
          el("div", { className: "cta-actions no-print" }, [
            el("button", {
              type: "button",
              className: "btn btn-primary btn-lg",
              id: "btn-print-short-bottom",
              text: "ATS PDF (1 стр.)",
              title: "Чистое резюме на 1 страницу для HH/ATS",
            }),
            el("a", {
              href: "resume.docx",
              className: "btn btn-ghost btn-lg",
              download: "Andrey_Pototskiy_Android_Developer.docx",
              text: "Скачать DOCX",
            }),
            el("button", {
              type: "button",
              className: "btn btn-ghost btn-lg",
              id: "btn-print-bottom",
              text: "Полное PDF",
            }),
            el("button", {
              type: "button",
              className: "btn btn-ghost btn-lg",
              id: "btn-md-bottom",
              text: "Markdown",
            }),
            linkButton(`mailto:${contacts.email}`, "Написать на email", "btn btn-ghost btn-lg"),
          ]),
          el(
            "div",
            { className: "contact-list", "aria-label": "Контакты" },
            links.map((item) =>
              el("a", {
                href: item.href,
                target: item.external ? "_blank" : null,
                rel: item.external ? "noreferrer" : null,
                text: item.label,
              })
            )
          ),
          el("p", {
            className: "contact-list",
            style: "margin-top:0.75rem",
            text: `${person.location}`,
          }),
        ]),
      ])
    );
  }

  function renderFooter(root) {
    const year = new Date().getFullYear();
    root.appendChild(
      el("footer", { className: "site-footer full-only" }, [
        el("div", { className: "container site-footer__inner" }, [
          el("p", {
            text: `© ${year} ${data.person.name} · ${data.contacts.city} · удалённо`,
          }),
          el("div", { className: "footer-links no-print" }, [
            el("a", { href: `mailto:${data.contacts.email}`, text: "Email" }),
            el("a", {
              href: data.contacts.github,
              target: "_blank",
              rel: "noreferrer",
              text: "GitHub",
            }),
            el("a", {
              href: data.contacts.linkedin,
              target: "_blank",
              rel: "noreferrer",
              text: "LinkedIn",
            }),
          ]),
        ]),
      ])
    );
  }

  function renderShortCv() {
    const short = data.short;
    if (!short) return;

    let host = document.getElementById("short-cv");
    if (!host) {
      host = el("article", {
        id: "short-cv",
        className: "short-cv",
        "aria-label": "ATS short resume for print",
      });
      document.body.appendChild(host);
    }

    const { person, contacts } = data;
    const contactParts = [
      contacts.phone,
      contacts.email,
      contacts.linkedin,
      contacts.github,
    ];
    if (contacts.playStore) contactParts.push(contacts.playStore);

    host.replaceChildren(
      el("header", { className: "short-cv__header" }, [
        el("h1", { text: `${person.name} / ${person.nameEn}` }),
        el("p", {
          className: "short-cv__role",
          text: short.titleLine || person.headline,
        }),
        el("p", { className: "short-cv__contacts", text: contactParts.join(" | ") }),
        el("p", {
          className: "short-cv__contacts",
          text: `${contacts.city} | удалённо`,
        }),
      ]),
      el("section", null, [
        el("h2", { text: "О себе" }),
        el("p", { text: short.summary }),
      ]),
      el("section", null, [
        el("h2", { text: "Навыки" }),
        ...(short.skillGroups || []).map((g) =>
          el("p", { html: `<strong>${g.title}:</strong> ${g.items}` })
        ),
      ]),
      el("section", null, [
        el("h2", { text: "Опыт работы" }),
        ...short.experience.map((job) =>
          el("div", { className: "short-cv__job" }, [
            el("p", {
              className: "short-cv__job-title",
              text: `${job.role} — ${job.company}`,
            }),
            el("p", { className: "short-cv__job-period", text: job.period }),
            el(
              "ul",
              null,
              job.bullets.map((b) => el("li", { text: b }))
            ),
          ])
        ),
      ]),
      el("section", null, [
        el("h2", { text: "Проекты" }),
        ...short.projects.map((p) =>
          el("div", { className: "short-cv__job" }, [
            el("p", { className: "short-cv__job-title", text: p.title }),
            el(
              "ul",
              null,
              (p.bullets || [p.text]).filter(Boolean).map((b) => el("li", { text: b }))
            ),
          ])
        ),
      ]),
      el("section", null, [
        el("h2", { text: "Образование и сертификаты" }),
        el("p", { text: short.education }),
      ])
    );
  }

  function buildMarkdown() {
    const { person, contacts, skills, experience, projects, education } = data;
    const lines = [];

    lines.push(`# ${person.name}`);
    lines.push(`## ${person.role}`);
    lines.push("");
    lines.push(`${person.headline}`);
    lines.push("");
    lines.push("### Контакты");
    lines.push(`- Email: ${contacts.email}`);
    lines.push(`- Телефон: ${contacts.phone}`);
    lines.push(`- Город: ${contacts.city} (удалённо)`);
    lines.push(`- GitHub: ${contacts.github}`);
    lines.push(`- LinkedIn: ${contacts.linkedin}`);
    lines.push("");
    lines.push("### О себе");
    person.summary.forEach((p) => {
      lines.push(p);
      lines.push("");
    });
    lines.push("### Skills");
    if (skills.frameworks && skills.tools) {
      lines.push(`- Languages: ${skills.languages.join(", ")}`);
      lines.push(`- Frameworks: ${skills.frameworks.join(", ")}`);
      lines.push(`- Tools: ${skills.tools.join(", ")}`);
    } else {
      lines.push(`- Languages: ${skills.languages.join(", ")}`);
      lines.push(`- Android / UI: ${skills.android.join(", ")}`);
      lines.push(`- Architecture: ${skills.architecture.join(", ")}`);
      lines.push(`- Async: ${skills.async.join(", ")}`);
      lines.push(`- Data / Network: ${skills.dataNetwork.join(", ")}`);
      lines.push(`- DI / Tools: ${skills.diTools.join(", ")}`);
      lines.push(`- Other: ${skills.other.join(", ")}`);
    }
    lines.push("");
    lines.push("### Опыт работы");
    experience.forEach((job) => {
      lines.push("");
      lines.push(`#### ${job.role} — ${job.company}`);
      lines.push(`${job.period} · ${job.location}`);
      lines.push("");
      lines.push(job.about);
      lines.push("");
      job.bullets.forEach((b) => lines.push(`- ${b}`));
      lines.push(`- Стек: ${job.stack.join(", ")}`);
    });
    lines.push("");
    lines.push("### Проекты и достижения");
    projects.forEach((project) => {
      lines.push("");
      lines.push(`#### ${project.title}`);
      lines.push(`${project.tag}`);
      lines.push("");
      lines.push(project.description);
      lines.push("");
      project.bullets.forEach((b) => lines.push(`- ${b}`));
      project.links.forEach((l) => lines.push(`- ${l.label}: ${l.url}`));
    });
    lines.push("");
    lines.push("### Образование");
    education.forEach((item) => {
      lines.push("");
      lines.push(`#### ${item.title} — ${item.place}`);
      lines.push(`${item.period}`);
      lines.push("");
      lines.push(item.details);
    });
    lines.push("");

    return lines.join("\n");
  }

  function downloadMarkdown() {
    const content = buildMarkdown();
    const blob = new Blob([content], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "resume-andrey-pototskiy.md";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function printFull() {
    document.body.classList.remove("printing-short");
    window.print();
  }

  function printShort() {
    document.body.classList.add("printing-short");
    const cleanup = () => {
      document.body.classList.remove("printing-short");
      window.removeEventListener("afterprint", cleanup);
    };
    window.addEventListener("afterprint", cleanup);
    window.print();
    // Если afterprint не сработал (редкие браузеры) — снимем класс позже
    setTimeout(() => {
      if (document.body.classList.contains("printing-short")) cleanup();
    }, 60000);
  }

  function bindDownloads() {
    const fullIds = ["btn-print", "btn-print-bottom", "nav-print"];
    const shortIds = ["btn-print-short", "btn-print-short-bottom", "nav-print-short"];
    const mdIds = ["btn-md", "btn-md-bottom", "nav-md"];

    fullIds.forEach((id) => {
      const node = document.getElementById(id);
      if (node) node.addEventListener("click", printFull);
    });

    shortIds.forEach((id) => {
      const node = document.getElementById(id);
      if (node) node.addEventListener("click", printShort);
    });

    mdIds.forEach((id) => {
      const node = document.getElementById(id);
      if (node) node.addEventListener("click", downloadMarkdown);
    });
  }

  function observeReveal() {
    const nodes = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      nodes.forEach((n) => n.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    nodes.forEach((n) => observer.observe(n));
  }

  function render() {
    renderMeta();
    const app = document.getElementById("app");
    if (!app) return;

    app.replaceChildren();
    renderHero(app);
    renderStats(app);
    renderAbout(app);
    renderSkills(app);
    renderExperience(app);
    renderProjects(app);
    renderEducation(app);
    renderContacts(app);
    renderFooter(app);
    renderShortCv();

    const brand = document.getElementById("brand-name");
    if (brand) brand.textContent = data.person.name;

    bindDownloads();
    observeReveal();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", render);
  } else {
    render();
  }
})();

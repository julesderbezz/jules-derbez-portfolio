document.addEventListener('DOMContentLoaded', () => {
  const yearNode = document.getElementById('year');
  if (yearNode) yearNode.textContent = new Date().getFullYear();

  const translations = {
    en: {
      nav: ['Projects', 'Files', 'Contact'],
      page: {
        home: {
          eyebrow: 'Engineering · Design · Innovation',
          lead: 'I’m Jules Derbez, a multidisciplinary creator focused on engineering, design, and practical problem-solving. This portfolio highlights my work across design documentation, product visualization, and project development.',
          primary: 'View projects', secondary: 'Get in touch', footer: 'Portfolio', social: 'Social links',
          title: 'Jules Derbez | Portfolio'
        },
        projects: {
          eyebrow: 'Selected work', heading: 'Projects and case studies', footer: 'Projects',
          titles: ['Design Presentation', 'Technical Report', 'Cible de fléchettes escamotable', 'TIPE', 'Systems Thinking'],
          descriptions: [
            'Visual storytelling for technical concepts and product ideas.',
            'Structured documentation covering analysis, methods, and results.',
            'Mechanical design of a retractable dartboard.',
            'Research project and presentation exploring a scientific question.',
            'Iterative concept development connecting requirements, design, and prototyping.'
          ],
          contact: 'For project details, get in touch →', title: 'Projects | Jules Derbez'
        },
        files: {
          eyebrow: 'Files', heading: 'Downloadable documents', footer: 'Files',
          names: ['Portfolio Presentation', 'Technical Summary', 'SolidWorks Design'],
          download: 'Download', title: 'Files | Jules Derbez'
        },
        contact: {
          eyebrow: 'Contact', heading: 'Contact Jules Derbez', message: 'I’d be happy to hear from you.', footer: 'Contact',
          title: 'Contact | Jules Derbez'
        }
      }
    },
    fr: {
      nav: ['Projets', 'Documents', 'Contact'],
      page: {
        home: {
          eyebrow: 'Ingénierie · Design · Innovation',
          lead: 'Je suis Jules Derbez, créateur pluridisciplinaire passionné par l’ingénierie, le design et la résolution de problèmes concrets. Ce portfolio présente mes travaux en documentation technique, visualisation de produits et développement de projets.',
          primary: 'Voir les projets', secondary: 'Me contacter', footer: 'Portfolio', social: 'Liens sociaux',
          title: 'Jules Derbez | Portfolio'
        },
        projects: {
          eyebrow: 'Réalisations', heading: 'Projets et études de cas', footer: 'Projets',
          titles: ['Présentation de design', 'Rapport technique', 'Cible de fléchettes escamotable', 'TIPE', 'Approche systémique'],
          descriptions: [
            'Mise en récit visuelle de concepts techniques et d’idées de produits.',
            'Documentation structurée présentant l’analyse, la méthode et les résultats.',
            'Conception mécanique d’une cible de fléchettes escamotable.',
            'Projet de recherche et présentation autour d’une problématique scientifique.',
            'Développement itératif d’un concept reliant besoins, conception et prototypage.'
          ],
          contact: 'Pour en savoir plus sur les projets, contactez-moi →', title: 'Projets | Jules Derbez'
        },
        files: {
          eyebrow: 'Documents', heading: 'Documents à télécharger', footer: 'Documents',
          names: ['Présentation du portfolio', 'Résumé technique', 'Conception SolidWorks'],
          download: 'Télécharger', title: 'Documents | Jules Derbez'
        },
        contact: {
          eyebrow: 'Contact', heading: 'Contacter Jules Derbez', message: 'N’hésitez pas à me contacter.', footer: 'Contact',
          title: 'Contact | Jules Derbez'
        }
      }
    }
  };

  const style = document.createElement('style');
  style.textContent = `
    .nav { gap: 18px; }
    .nav-controls { display: flex; align-items: center; gap: 8px; margin-left: auto; }
    .switch-group { display: inline-flex; align-items: center; gap: 2px; padding: 3px; border: 1px solid var(--line); border-radius: 999px; background: var(--panel); }
    .switch-group button { min-height: 30px; padding: 0 9px; border: 0; border-radius: 999px; background: transparent; color: var(--muted); font: inherit; font-size: .66rem; font-weight: 700; cursor: pointer; transition: background .2s ease, color .2s ease; }
    .switch-group button[aria-pressed="true"] { background: var(--primary); color: #fff; }
    .switch-group button:focus-visible { outline: 2px solid var(--primary); outline-offset: 2px; }
    html[data-theme="dark"] { color-scheme: dark; --bg: #111827; --bg-soft: #1f2937; --panel: #1f2937; --panel-strong: #273449; --line: rgba(226, 232, 240, .16); --text: #f3f4f6; --muted: #c0c8d4; --primary: #7db1ff; --primary-soft: rgba(125, 177, 255, .13); --accent: #7db1ff; --shadow: 0 10px 24px rgba(0, 0, 0, .24); }
    html[data-theme="dark"] body { background: linear-gradient(180deg, #1a2433 0, transparent 220px), var(--bg); }
    html[data-theme="dark"] .topbar { background: rgba(17, 24, 39, .9); }
    html[data-theme="dark"] .section.alt { background: rgba(255, 255, 255, .025); }
    html[data-theme="dark"] .project-card, html[data-theme="dark"] .file-item, html[data-theme="dark"] .contact-box, html[data-theme="dark"] .button.secondary { background: var(--panel); }
    html[data-theme="dark"] .footer { background: rgba(17, 24, 39, .72); }
    html[data-theme="dark"] .button.primary { color: #111827; }
    html[data-theme="dark"] .button.primary:hover { background: #a4c9ff; }
    html[data-theme="dark"] .project-card a:hover, html[data-theme="dark"] .file-item a:hover, html[data-theme="dark"] .contact-links a:hover { color: #a4c9ff; }
    @media (max-width: 780px) { .nav-controls { margin-left: 0; } }
    @media (max-width: 520px) { .nav-controls { gap: 6px; } .switch-group button { padding: 0 8px; } }
  `;
  document.head.appendChild(style);

  const nav = document.querySelector('.nav');
  if (!nav) return;

  const controls = document.createElement('div');
  controls.className = 'nav-controls';
  controls.innerHTML = `
    <div class="switch-group" role="group" aria-label="Language / Langue">
      <button type="button" data-language="fr" aria-pressed="false" aria-label="Français">FR</button>
      <button type="button" data-language="en" aria-pressed="true" aria-label="English">EN</button>
    </div>
    <div class="switch-group" role="group" aria-label="Color theme / Thème de couleur">
      <button type="button" data-theme-choice="light" aria-pressed="true" aria-label="Light theme / Thème clair">☀</button>
      <button type="button" data-theme-choice="dark" aria-pressed="false" aria-label="Dark theme / Thème foncé">☾</button>
    </div>`;
  nav.appendChild(controls);

  const path = location.pathname.split('/').pop() || 'index.html';
  const pageKey = path === 'projects.html' ? 'projects' : path === 'files.html' ? 'files' : path === 'contact.html' ? 'contact' : 'home';
  const pageContent = translations.en.page[pageKey];
  const navLinks = [...document.querySelectorAll('.nav-links a')];
  const langButtons = [...controls.querySelectorAll('[data-language]')];
  const themeButtons = [...controls.querySelectorAll('[data-theme-choice]')];

  function setText(selector, value) {
    const node = document.querySelector(selector);
    if (node) node.textContent = value;
  }

  function applyLanguage(language) {
    const data = translations[language];
    document.documentElement.lang = language;
    document.title = data.page[pageKey].title;
    navLinks.forEach((link, index) => {
      if (data.nav[index]) link.textContent = data.nav[index];
    });
    setText('.eyebrow', data.page[pageKey].eyebrow);
    setText('.footer-row p:last-child', data.page[pageKey].footer);

    if (pageKey === 'home') {
      setText('.lead', data.page.home.lead);
      setText('.cta-row .primary', data.page.home.primary);
      setText('.cta-row .secondary', data.page.home.secondary);
      const social = document.querySelector('.social-mini');
      if (social) social.setAttribute('aria-label', data.page.home.social);
    } else if (pageKey === 'projects') {
      setText('.section-heading h1', data.page.projects.heading);
      document.querySelectorAll('.project-card h3').forEach((node, index) => {
        if (data.page.projects.titles[index]) node.textContent = data.page.projects.titles[index];
      });
      document.querySelectorAll('.project-card p').forEach((node, index) => {
        if (data.page.projects.descriptions[index]) node.textContent = data.page.projects.descriptions[index];
      });
      setText('#contact', data.page.projects.contact);
    } else if (pageKey === 'files') {
      setText('.section-heading h1', data.page.files.heading);
      document.querySelectorAll('.file-item h3').forEach((node, index) => {
        if (data.page.files.names[index]) node.textContent = data.page.files.names[index];
      });
      document.querySelectorAll('.file-item a').forEach((node) => {
        node.textContent = data.page.files.download;
        node.setAttribute('aria-label', data.page.files.download);
      });
    } else if (pageKey === 'contact') {
      setText('.section-heading h1', data.page.contact.heading);
      setText('.contact-box .about-copy', data.page.contact.message);
    }
    langButtons.forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.language === language)));
    try { localStorage.setItem('portfolio-language', language); } catch (_) { /* Storage may be disabled. */ }
  }

  function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    themeButtons.forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.themeChoice === theme)));
    try { localStorage.setItem('portfolio-theme', theme); } catch (_) { /* Storage may be disabled. */ }
  }

  langButtons.forEach((button) => button.addEventListener('click', () => applyLanguage(button.dataset.language)));
  themeButtons.forEach((button) => button.addEventListener('click', () => applyTheme(button.dataset.themeChoice)));

  let language = 'en';
  let theme = 'light';
  try {
    language = localStorage.getItem('portfolio-language') || language;
    theme = localStorage.getItem('portfolio-theme') || theme;
  } catch (_) { /* Storage may be disabled. */ }
  if (!translations[language]) language = 'en';
  if (!['light', 'dark'].includes(theme)) theme = 'light';
  applyTheme(theme);
  applyLanguage(language);
});

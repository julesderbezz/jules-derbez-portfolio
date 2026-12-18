document.addEventListener('DOMContentLoaded', () => {
  const yearNode = document.getElementById('year');
  if (yearNode) yearNode.textContent = new Date().getFullYear();

  const translations = {
    en: {
      nav: ['Projects', 'Files', 'Career', 'Contact'],
      page: {
        home: {
          eyebrow: 'Engineering · Design · Innovation',
          lead: 'I’m Jules Derbez, a student in engineering. This portfolio highlights my work across design documentation, product ideas, and technical projects.',
          primary: 'View projects', secondary: 'Get in touch', footer: 'Portfolio', social: 'Social links', title: 'Jules Derbez | Portfolio'
        },
        projects: {
          eyebrow: 'Selected work', heading: 'Projects and case studies', footer: 'Projects',
          titles: ['Remote-controlled and autonomous mobile parcel collection robot', 'Automated budget variance visualization tool (internship)', 'Cible de fléchettes escamotable', 'Modeling the Toutatis attraction (Parc Astérix)', 'Systems Thinking'],
          descriptions: [
            'A mobile robot designed to collect parcels under remote control or autonomously.',
            'Development of an automated budget variance visualization tool during an internship.',
            'Mechanical design of a retractable dartboard.',
            'Study and replication of an LSM-type magnetic launch system.',
            'Iterative concept development connecting requirements, design, and prototyping.'
          ],
          contact: 'For project details, get in touch →', title: 'Projects | Jules Derbez'
        },
        files: {
          eyebrow: 'Files', heading: 'Downloadable documents', footer: 'Files',
          names: ['Portfolio Presentation', 'Technical Summary', 'SolidWorks Design'], download: 'Download', title: 'Files | Jules Derbez'
        },
        contact: {
          eyebrow: 'Contact', heading: 'Contact Jules Derbez', message: 'I’d be happy to hear from you.', footer: 'Contact', title: 'Contact | Jules Derbez'
        }
      }
    },
    fr: {
      nav: ['Projets', 'Documents', 'Parcours', 'Contact'],
      page: {
        home: {
          eyebrow: 'Ingénierie · Design · Innovation',
          lead: 'Je suis Jules Derbez, créateur pluridisciplinaire passionné par l’ingénierie, le design et la résolution de problèmes concrets. Ce portfolio présente mes travaux en documentation de conception, idées de produits et projets techniques.',
          primary: 'Voir les projets', secondary: 'Me contacter', footer: 'Portfolio', social: 'Liens sociaux', title: 'Jules Derbez | Portfolio'
        },
        projects: {
          eyebrow: 'Réalisations', heading: 'Projets et études de cas', footer: 'Projets',
          titles: ['Robot mobile télécommandé et autonome de collecte de colis', 'Création d’un outil de visualisation automatisant l’analyse des écarts budgétaires (stage)', 'Cible de fléchettes escamotable', 'Modélisation de l’attraction Toutatis (Parc Astérix)', 'Approche systémique'],
          descriptions: [
            'Robot mobile conçu pour se déplacer de façon télécommandée ou autonome et collecter des colis.',
            'Création d’un outil automatisé de visualisation des écarts budgétaires lors d’un stage.',
            'Conception mécanique d’une cible de fléchettes escamotable.',
            'Étude et reproduction d’un lanceur magnétique de type LSM.',
            'Développement itératif d’un concept reliant besoins, conception et prototypage.'
          ],
          contact: 'Pour en savoir plus sur les projets, contactez-moi →', title: 'Projets | Jules Derbez'
        },
        files: {
          eyebrow: 'Documents', heading: 'Documents à télécharger', footer: 'Documents',
          names: ['Présentation du portfolio', 'Résumé technique', 'Conception SolidWorks'], download: 'Télécharger', title: 'Documents | Jules Derbez'
        },
        contact: {
          eyebrow: 'Contact', heading: 'Contacter Jules Derbez', message: 'N’hésitez pas à me contacter.', footer: 'Contact', title: 'Contact | Jules Derbez'
        }
      }
    }
  };

  const style = document.createElement('style');
  style.textContent = `
    .nav { gap: 18px; }
    .nav-controls { display: flex; align-items: center; gap: 8px; margin-left: auto; }
    .segmented-switch { --switch-count: 2; position: relative; isolation: isolate; display: grid; grid-template-columns: repeat(2, minmax(36px, 1fr)); align-items: center; min-height: 38px; padding: 3px; border: 1px solid var(--line); border-radius: 999px; background: var(--panel); cursor: pointer; }
    .segmented-switch::before { content: ''; position: absolute; z-index: -1; top: 3px; bottom: 3px; left: 3px; width: calc((100% - 6px) / 2); border-radius: 999px; background: var(--primary); transition: transform .2s ease; }
    .segmented-switch[data-value='en']::before, .segmented-switch[data-value='dark']::before { transform: translateX(100%); }
    .switch-option { display: grid; place-items: center; min-width: 36px; min-height: 30px; padding: 0 7px; color: var(--muted); font-size: .68rem; font-weight: 700; line-height: 1; transition: color .2s ease; }
    .segmented-switch[data-value='fr'] .switch-option[data-option='fr'], .segmented-switch[data-value='en'] .switch-option[data-option='en'], .segmented-switch[data-value='light'] .switch-option[data-option='light'], .segmented-switch[data-value='dark'] .switch-option[data-option='dark'] { color: #fff; }
    .segmented-switch:focus-visible { outline: 3px solid rgba(59, 130, 246, .4); outline-offset: 3px; }
    html[data-theme='dark'] { color-scheme: dark; --bg: #111827; --bg-soft: #1f2937; --panel: #1f2937; --panel-strong: #273449; --line: rgba(226, 232, 240, .16); --text: #f3f4f6; --muted: #c0c8d4; --primary: #7db2ff; }
    html[data-theme='dark'] body { background: linear-gradient(180deg, #1a2433 0, transparent 220px), var(--bg); }
    html[data-theme='dark'] .topbar { background: rgba(17, 24, 39, .9); }
    html[data-theme='dark'] .section.alt { background: rgba(255, 255, 255, .025); }
    html[data-theme='dark'] .project-card, html[data-theme='dark'] .file-item, html[data-theme='dark'] .contact-box, html[data-theme='dark'] .button.secondary { background: var(--panel); }
    html[data-theme='dark'] .footer { background: rgba(17, 24, 39, .72); }
    html[data-theme='dark'] .button.primary { color: #111827; }
    html[data-theme='dark'] .button.primary:hover { background: #a4c9ff; }
    html[data-theme='dark'] .project-card a:hover, html[data-theme='dark'] .file-item a:hover, html[data-theme='dark'] .contact-links a:hover { color: #a4c9ff; }
    @media (max-width: 780px) { .nav-controls { margin-left: 0; } }
    @media (max-width: 520px) { .nav-controls { gap: 6px; } .segmented-switch { grid-template-columns: repeat(2, minmax(32px, 1fr)); } .switch-option { min-width: 32px; padding: 0 6px; } }
    @media (prefers-reduced-motion: reduce) { .segmented-switch::before, .switch-option { transition: none; } }
  `;
  document.head.appendChild(style);

  const nav = document.querySelector('.nav');
  if (!nav) return;

  const controls = document.createElement('div');
  controls.className = 'nav-controls';
  controls.innerHTML = `
    <button class="segmented-switch" type="button" role="switch" data-control="language" data-value="en" aria-checked="true" aria-label="Language: English. Click to switch to French">
      <span class="switch-option" data-option="fr">FR</span><span class="switch-option" data-option="en">EN</span>
    </button>
    <button class="segmented-switch" type="button" role="switch" data-control="theme" data-value="light" aria-checked="false" aria-label="Theme: light. Click to switch to dark">
      <span class="switch-option" data-option="light">☀</span><span class="switch-option" data-option="dark">☾</span>
    </button>`;
  nav.appendChild(controls);

  const path = location.pathname.split('/').pop() || 'index.html';
  const pageKey = path === 'projects.html' ? 'projects' : path === 'files.html' ? 'files' : path === 'contact.html' ? 'contact' : 'home';
  const navLinks = [...document.querySelectorAll('.nav-links a')];
  const languageSwitch = controls.querySelector('[data-control="language"]');
  const themeSwitch = controls.querySelector('[data-control="theme"]');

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
      document.querySelectorAll('.project-image[data-alt-en][data-alt-fr]').forEach((image) => {
        image.alt = language === 'fr' ? image.dataset.altFr : image.dataset.altEn;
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

    languageSwitch.dataset.value = language;
    languageSwitch.setAttribute('aria-checked', String(language === 'en'));
    languageSwitch.setAttribute('aria-label', `Language: ${language === 'en' ? 'English' : 'French'}. Click to switch to ${language === 'en' ? 'French' : 'English'}`);
    try { localStorage.setItem('portfolio-language', language); } catch (_) { /* Storage may be disabled. */ }
  }

  function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    themeSwitch.dataset.value = theme;
    themeSwitch.setAttribute('aria-checked', String(theme === 'dark'));
    themeSwitch.setAttribute('aria-label', `Theme: ${theme}. Click to switch to ${theme === 'light' ? 'dark' : 'light'}`);
    try { localStorage.setItem('portfolio-theme', theme); } catch (_) { /* Storage may be disabled. */ }
  }

  languageSwitch.addEventListener('click', () => applyLanguage(languageSwitch.dataset.value === 'en' ? 'fr' : 'en'));
  themeSwitch.addEventListener('click', () => applyTheme(themeSwitch.dataset.value === 'dark' ? 'light' : 'dark'));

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

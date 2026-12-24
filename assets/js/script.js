document.addEventListener('DOMContentLoaded', () => {
  const yearNode = document.getElementById('year');
  if (yearNode) yearNode.textContent = new Date().getFullYear();

  const translations = {
    en: {
      nav: ['Projects', 'Skills', 'Career', 'Contact'], navLabel: 'Main navigation',
      page: {
        home: {
          eyebrow: 'Engineering · Design · Innovation',
          lead: 'Engineering student at Icam Lille, I design and build projects combining mechanics, electronics and digital tools: a mobile robot, a linear motor, a retractable dartboard and a data analysis tool.', description: 'Portfolio of Jules Derbez, engineering student at Icam Lille: mechanical, electronic and digital projects.',
          primary: 'View projects', secondary: 'Get in touch', footer: 'Portfolio', social: 'Social links', title: 'Jules Derbez | Portfolio'
        },
        projects: {
          eyebrow: 'Selected work', heading: 'Projects and case studies', footer: 'Projects',
          titles: ['Remote-controlled and autonomous mobile parcel collection robot', 'Automated budget variance visualization tool (internship)', 'Retractable dartboard', 'Modeling the Toutatis attraction (Parc Astérix)'],
          descriptions: [
            'A mobile robot designed to collect parcels under remote control or autonomously.',
            'Development of an automated budget variance visualization tool during an internship.',
            'Mechanical design and study of the system.',
            'Study and replication of an LSM-type magnetic launch system.'
          ],
          contactLead: 'For project details, ', contactLink: 'get in touch →', description: 'Selected projects by Jules Derbez.', title: 'Projects | Jules Derbez'
        },
        skills: {
          eyebrow: 'Skills', heading: 'Technical skills', footer: 'Skills', description: 'Technical skills, software proficiency, and languages of Jules Derbez.', title: 'Skills | Jules Derbez'
        },
        career: {
          title: 'Career | Jules Derbez', description: 'Education, professional experience, and activities of Jules Derbez',
          linkedin: 'Jules Derbez on LinkedIn', github: 'Jules Derbez on GitHub', social: 'Social links',
          texts: {
            eyebrow: 'Career',
            pageTitle: 'Career and experience',
            educationHeading: 'Education and training',
            icamTitle: 'ICAM – Institut Catholique d\'Arts et Métiers',
            icamProgram: 'Integrated engineering preparatory programme · 1st year of the engineering cycle',
            icamDates: '2024–2029 · Lille',
            icamFocus: 'Engineering studies in mathematics, physics and chemistry, and engineering sciences.',
            icamTipe: 'Supervised personal project (TIPE): design of a scaled synchronous linear motor inspired by the Toutatis attraction at Parc Astérix.',
            icamDart: 'Design and technical drawing of a retractable dartboard using SolidWorks.',
            bafaTitle: 'BAFA',
            bafaDate: 'Obtained in October 2025',
            schoolTitle: 'Lycée Nazareth-Haffreingue',
            schoolProgram: 'French general Baccalaureate · Mathematics, Physics-Chemistry and Engineering Sciences',
            schoolDates: '2021–2024 · Boulogne-sur-Mer',
            schoolHonors: 'Baccalaureate with highest honours (Très Bien); European section.',
            schoolOptions: 'Options: Advanced Mathematics and European English.',
            schoolActivities: 'Class representative and FabLab activities.',
            professionalHeading: 'Professional experience',
            totalRole: 'Assistant Engineer – Budget & Data Analyst',
            internship: 'Internship',
            totalDates: 'June–July 2026 · 6 weeks · Courbevoie, France · Hybrid',
            totalTeam: 'Worked with the Countries Performance team (Accountability, Gas, Renewables & Power branch).',
            totalTask: 'Designed an interactive Excel tool with bridge charts to visualize budget variances between financial years across different scopes.',
            bernhardtRole: 'Operator Intern – Packaging',
            bernhardtDates: 'June–July 2025 · Wimille, France · On-site',
            bernhardtTask: 'One month on a packaging production line: carton packing, inspection and welding.',
            observationRole: 'Work-experience placement',
            observationDepartment: 'Renewable hydrogen sector',
            observationDates: 'July 2022 · Courbevoie, France',
            observationTask: 'One-week introduction to the green hydrogen sector.',
            fablabTitle: 'School FabLab project',
            fablabDates: 'September 2021–June 2022 · Boulogne-sur-Mer',
            fablabTask: 'Learned to use 3D modelling tools and developed a lunar-base model for the inter-school Moon Camp Challenge.',
            activitiesHeading: 'Community and leadership',
            tutorRole: 'Student tutor',
            tutorDates: 'October 2025–July 2026 · Lille',
            tutorTask: 'Weekly homework support for young people at risk of dropping out, from Year 6 (CM2) to the final year of secondary school.',
            scoutLeaderRole: 'Scout leader',
            scoutLeaderDates: 'June 2023–present · Wimereux',
            scoutLeaderTask: 'Lead a group of around 30 young people aged 9–14 with two co-leaders, organising outdoor activities focused on nature, discovery, teamwork and solidarity.',
            campDirectorTask: 'Camp director for 2026.',
            scoutRole: 'Scout',
            scoutDates: 'September 2017–present · Environment',
            interactRole: 'Interact Club member',
            interactDates: 'May 2023–August 2024 · Civic engagement and social action',
            socialHeading: 'Social networks',
            linkedinLabel: 'LinkedIn',
            githubLabel: 'GitHub',
            footer: 'Career'
          }
        },
        contact: {
          eyebrow: 'Contact', heading: 'Contact Jules Derbez', message: 'I’d be happy to hear from you.', footer: 'Contact', description: 'Contact Jules Derbez.', title: 'Contact | Jules Derbez'
        }
      }
    },
    fr: {
      nav: ['Projets', 'Compétences', 'Parcours', 'Contact'], navLabel: 'Navigation principale',
      page: {
        home: {
          eyebrow: 'Ingénierie · Design · Innovation',
          lead: 'Élève ingénieur à l’Icam Lille, je conçois et réalise des projets mêlant mécanique, électronique et numérique : robot mobile, moteur linéaire, cible escamotable, outil d’analyse de données.', description: 'Portfolio de Jules Derbez, élève ingénieur à l’Icam Lille : projets de mécanique, d’électronique et de numérique.',
          primary: 'Voir les projets', secondary: 'Me contacter', footer: 'Portfolio', social: 'Liens sociaux', title: 'Jules Derbez | Portfolio'
        },
        projects: {
          eyebrow: 'Réalisations', heading: 'Projets et études de cas', footer: 'Projets',
          titles: ['Robot mobile télécommandé et autonome de collecte de colis', 'Création d’un outil de visualisation automatisant l’analyse des écarts budgétaires (stage)', 'Cible de fléchettes escamotable', 'Modélisation de l’attraction Toutatis (Parc Astérix)'],
          descriptions: [
            'Robot mobile conçu pour se déplacer de façon télécommandée ou autonome et collecter des colis.',
            'Création d’un outil automatisé de visualisation des écarts budgétaires lors d’un stage.',
            'Conception mécanique et étude du système.',
            'Étude et reproduction d’un lanceur magnétique de type LSM.'
          ],
          contactLead: 'Pour en savoir plus sur les projets, ', contactLink: 'contactez-moi →', description: 'Projets sélectionnés de Jules Derbez.', title: 'Projets | Jules Derbez'
        },
        skills: {
          eyebrow: 'Compétences', heading: 'Compétences techniques', footer: 'Compétences', description: 'Compétences techniques, logiciels et langues de Jules Derbez.', title: 'Compétences | Jules Derbez'
        },
        career: {
          title: 'Parcours | Jules Derbez', description: 'Formation, expériences professionnelles et engagements de Jules Derbez.',
          linkedin: 'Jules Derbez sur LinkedIn', github: 'Jules Derbez sur GitHub', social: 'Liens sociaux',
          texts: {
            eyebrow: 'Parcours',
            pageTitle: 'Parcours et expériences',
            educationHeading: 'Diplômes et formations',
            icamTitle: 'ICAM – Institut Catholique d\'Arts et Métiers',
            icamProgram: 'Prépa intégrée ingénieur · 1re année du cycle ingénieur',
            icamDates: '2024–2029 · Lille',
            icamFocus: 'Études d’ingénieur en mathématiques, physique-chimie et sciences de l’ingénieur.',
            icamTipe: 'Projet de travaux d’initiative personnelle encadrée (TIPE) : conception d’un modèle réduit de moteur linéaire synchrone inspiré de l’attraction Toutatis du Parc Astérix.',
            icamDart: 'Conception et dessin technique d’une cible de fléchettes escamotable avec SolidWorks.',
            bafaTitle: 'BAFA',
            bafaDate: 'Diplôme obtenu en octobre 2025',
            schoolTitle: 'Lycée Nazareth-Haffreingue',
            schoolProgram: 'Baccalauréat général · Mathématiques, physique-chimie et sciences de l’ingénieur',
            schoolDates: '2021–2024 · Boulogne-sur-Mer',
            schoolHonors: 'Baccalauréat avec mention Très Bien, section européenne.',
            schoolOptions: 'Options : mathématiques expertes et anglais européen.',
            schoolActivities: 'Délégué de classe et activités au FabLab.',
            professionalHeading: 'Expériences professionnelles',
            totalRole: 'Assistant ingénieur – Analyste budget et données',
            internship: 'Stage',
            totalDates: 'Juin–juillet 2026 · 6 semaines · Courbevoie · Hybride',
            totalTeam: 'Stage au sein de l’équipe Countries Performance (Accountability, branche Gas, Renewables & Power).',
            totalTask: 'Conception d’un outil Excel interactif avec graphiques en pont pour visualiser les écarts budgétaires entre exercices et sur différents périmètres.',
            bernhardtRole: 'Stage opérateur – Conditionnement d’emballages',
            bernhardtDates: 'Juin–juillet 2025 · Wimille · Sur site',
            bernhardtTask: 'Un mois sur une chaîne de conditionnement d’emballages plastiques : mise en carton, inspection et soudure.',
            observationRole: 'Stage d’observation',
            observationDepartment: 'Filière hydrogène renouvelable',
            observationDates: 'Juillet 2022 · Courbevoie',
            observationTask: 'Une semaine de découverte de la filière hydrogène vert.',
            fablabTitle: 'Projet scolaire FabLab',
            fablabDates: 'Septembre 2021–juin 2022 · Boulogne-sur-Mer',
            fablabTask: 'Découverte et utilisation d’outils de modélisation 3D, puis réalisation d’une base lunaire dans le cadre du Moon Camp Challenge inter-lycées.',
            activitiesHeading: 'Expériences associatives et responsabilités',
            tutorRole: 'Tuteur étudiant',
            tutorDates: 'Octobre 2025–juillet 2026 · Lille',
            tutorTask: 'Aide aux devoirs hebdomadaire auprès de jeunes en situation de décrochage scolaire, du CM2 à la terminale.',
            scoutLeaderRole: 'Chef scout',
            scoutLeaderDates: 'Juin 2023–aujourd’hui · Wimereux',
            scoutLeaderTask: 'Encadrement d’un groupe d’environ 30 jeunes de 9 à 14 ans avec deux co-chefs ; organisation d’activités liées à la nature, à la découverte, à l’entraide et à la solidarité.',
            campDirectorTask: 'Directeur de camp pour l’année 2026.',
            scoutRole: 'Scout',
            scoutDates: 'Septembre 2017–aujourd’hui · Environnement',
            interactRole: 'Membre de l’Interact',
            interactDates: 'Mai 2023–août 2024 · Droits civiques et action sociale',
            socialHeading: 'Réseaux sociaux',
            linkedinLabel: 'LinkedIn',
            githubLabel: 'GitHub',
            footer: 'Parcours'
          }
        },
        contact: {
          eyebrow: 'Contact', heading: 'Contacter Jules Derbez', message: 'N’hésitez pas à me contacter.', footer: 'Contact', description: 'Contacter Jules Derbez.', title: 'Contact | Jules Derbez'
        }
      }
    }
  };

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

  // Chaque page s'identifie avec <body data-page="…">, quelle que soit son adresse.
  const pageKey = document.body.dataset.page || 'home';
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
    // Les pages de projet portent leurs textes dans le HTML ; les autres utilisent la liste ci-dessus.
    const suffix = language === 'fr' ? 'Fr' : 'En';
    const page = data.page[pageKey] || {
      title: `${document.body.dataset[`title${suffix}`]} | Jules Derbez`,
      description: document.body.dataset[`description${suffix}`]
    };
    document.title = page.title;
    nav.setAttribute('aria-label', data.navLabel);
    const description = document.querySelector('meta[name="description"]');
    if (description && page.description) description.setAttribute('content', page.description);
    navLinks.forEach((link, index) => {
      if (data.nav[index]) link.textContent = data.nav[index];
    });
    if (pageKey !== 'career' && pageKey !== 'project') {
      setText('.eyebrow', page.eyebrow);
      setText('.footer-row p:last-child', page.footer);
    }

    document.querySelectorAll('[data-page-en][data-page-fr]').forEach((node) => {
      node.textContent = language === 'fr' ? node.dataset.pageFr : node.dataset.pageEn;
    });
    document.querySelectorAll('.project-image[data-alt-en][data-alt-fr]').forEach((image) => {
      image.alt = language === 'fr' ? image.dataset.altFr : image.dataset.altEn;
    });

    if (pageKey === 'home') {
      setText('.lead', data.page.home.lead);
      setText('.cta-row .primary', data.page.home.primary);
      setText('.cta-row .secondary', data.page.home.secondary);
      const social = document.querySelector('.social-mini');
      if (social) social.setAttribute('aria-label', data.page.home.social);
    } else if (pageKey === 'projects') {
      setText('.section-heading h1', data.page.projects.heading);
      document.querySelectorAll('.project-card h2').forEach((node, index) => {
        if (data.page.projects.titles[index]) node.textContent = data.page.projects.titles[index];
      });
      document.querySelectorAll('.project-card > p').forEach((node, index) => {
        if (data.page.projects.descriptions[index]) node.textContent = data.page.projects.descriptions[index];
      });
      document.querySelectorAll('[data-project-link]').forEach((link) => {
        link.textContent = language === 'fr' ? link.dataset.fr : link.dataset.en;
      });
      setText('#contact .contact-lead', data.page.projects.contactLead);
      setText('#contact strong', data.page.projects.contactLink);
    } else if (pageKey === 'career') {
      const career = data.page.career;
      document.querySelectorAll('[data-i18n]').forEach((node) => {
        const value = career.texts[node.dataset.i18n];
        if (value) node.textContent = value;
      });
      document.querySelector('.career-social')?.setAttribute('aria-label', career.social);
      document.querySelector('.career-social a[href*="linkedin.com"]')?.setAttribute('aria-label', career.linkedin);
      document.querySelector('.career-social a[href*="github.com"]')?.setAttribute('aria-label', career.github);
    } else if (pageKey === 'contact') {
      setText('.section-heading h1', data.page.contact.heading);
      setText('.contact-box .about-copy', data.page.contact.message);
    }

    languageSwitch.dataset.value = language;
    languageSwitch.setAttribute('aria-checked', String(language === 'en'));
    languageSwitch.setAttribute('aria-label', `Language: ${language === 'en' ? 'English' : 'French'}. Click to switch to ${language === 'en' ? 'French' : 'English'}`);
  }

  function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    themeSwitch.dataset.value = theme;
    themeSwitch.setAttribute('aria-checked', String(theme === 'dark'));
    themeSwitch.setAttribute('aria-label', `Theme: ${theme}. Click to switch to ${theme === 'light' ? 'dark' : 'light'}`);
  }

  // Seul un choix fait avec les boutons est mémorisé.
  function save(key, value) {
    try { localStorage.setItem(key, value); } catch (_) { /* Stockage indisponible. */ }
  }
  function saved(key) {
    try { return localStorage.getItem(key); } catch (_) { return null; }
  }

  languageSwitch.addEventListener('click', () => {
    const language = languageSwitch.dataset.value === 'en' ? 'fr' : 'en';
    applyLanguage(language);
    save('portfolio-language', language);
  });
  themeSwitch.addEventListener('click', () => {
    const theme = themeSwitch.dataset.value === 'dark' ? 'light' : 'dark';
    applyTheme(theme);
    save('portfolio-theme', theme);
  });

  // Première visite : langue du navigateur et thème de l'appareil.
  const browserLanguage = (navigator.language || 'en').toLowerCase().startsWith('fr') ? 'fr' : 'en';
  const deviceTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  const language = saved('portfolio-language');
  const theme = saved('portfolio-theme');
  applyTheme(['light', 'dark'].includes(theme) ? theme : deviceTheme);
  applyLanguage(translations[language] ? language : browserLanguage);
});

document.addEventListener('DOMContentLoaded', () => {
  const translations = {
    en: {
      navLabel: 'Main navigation', careerNav: 'Career', contactNav: 'Contact', title: 'Career | Jules Derbez', description: 'Education, professional experience, and activities of Jules Derbez',
      eyebrow: 'Career', pageTitle: 'Career and experience', footer: 'Career',
      educationHeading: 'Education and training', icamTitle: "ICAM – Institut Catholique d'Arts et Métiers", icamProgram: 'Integrated engineering preparatory programme · 1st year of the engineering cycle', icamDates: '2024–2029 · Lille', icamFocus: 'Engineering studies in mathematics, physics and chemistry, and engineering sciences.', icamTipe: 'Supervised personal project (TIPE): design of a scaled synchronous linear motor inspired by the Toutatis attraction at Parc Astérix.', icamDart: 'Design and technical drawing of a retractable dartboard using SolidWorks.', bafaTitle: 'BAFA', bafaDate: 'Obtained in October 2025', schoolTitle: 'Lycée Nazareth-Haffreingue', schoolProgram: 'European Baccalaureate · Mathematics, Physics-Chemistry and Engineering Sciences', schoolDates: '2021–2024 · Boulogne-sur-Mer', schoolHonors: 'Baccalaureate with highest honours (Très Bien); European section.', schoolOptions: 'Options: Advanced Mathematics and European English.', schoolActivities: 'Class representative and FabLab activities.',
      professionalHeading: 'Professional experience', totalRole: 'Assistant Engineer – Budget & Data Analyst', internship: 'Internship', totalDates: 'June–July 2026 · 6 weeks · Courbevoie, France · Hybrid', totalTeam: 'Worked with the Countries Performance team (Accountability, Gas, Renewables & Power branch).', totalTask: 'Designed an interactive Excel tool with bridge charts to visualize budget variances between financial years across different scopes.', bernhardtRole: 'Operator Intern – Packaging', bernhardtDates: 'June–July 2025 · Wimille, France · On-site', bernhardtTask: 'One month on a packaging production line: carton packing, inspection and welding.', observationRole: 'Work-experience placement', observationDepartment: 'Renewable hydrogen sector', observationDates: 'July 2022 · Courbevoie, France', observationTask: 'One-week introduction to the green hydrogen sector.', fablabTitle: 'School FabLab project', fablabDates: 'September 2021–June 2022 · Boulogne-sur-Mer', fablabTask: 'Learned to use 3D modelling tools and developed a lunar-base model for the inter-school Moon Camp Challenge.',
      activitiesHeading: 'Community and leadership', tutorRole: 'Student tutor', tutorDates: 'October 2025–July 2026 · Lille', tutorTask: 'Weekly homework support for young people at risk of dropping out, from Year 6 (CM2) to the final year of secondary school.', scoutLeaderRole: 'Scout leader', scoutLeaderDates: 'June 2023–present · Wimereux', scoutLeaderTask: 'Lead a group of around 30 young people aged 9–14 with two co-leaders, organising outdoor activities focused on nature, discovery, teamwork and solidarity.', campDirectorTask: 'Camp director for 2026.', scoutRole: 'Scout', scoutDates: 'September 2017–present · Environment', interactRole: 'Interact Club member', interactDates: 'May 2023–August 2024 · Civic engagement and social action',
      skillsHeading: 'Skills', softSkillsHeading: 'Strengths', rigorousLabel: 'Rigorous', rigorousText: 'Comfortable working in demanding industrial environments (inspection, production).', autonomousLabel: 'Autonomous', autonomousText: 'Created scout-camp plans for three years and took on responsibility as a camp director in 2026.', proactiveLabel: 'Proactive', proactiveText: 'Actively involved in technical projects and community activities.', technicalSkillsHeading: 'Technical skills', financeLabel: 'Finance', basicKnowledge: 'Basic knowledge', industrialLabel: 'Industrial projects', industrialText: 'Understanding of an industrial project through an operator internship.', dataLabel: 'Data analysis', softwareHeading: 'Software and tools', aiTools: 'AI tools: Copilot, ChatGPT, Claude (prompting).', powerBi: 'Power BI: basic knowledge.', officeTools: 'Microsoft Office: regular use of Excel, Word and PowerPoint.',
      languagesHeading: 'Languages', frenchLabel: 'French', frenchLevel: 'Native', englishLabel: 'English', englishLevel: 'Bilingual · C2 (TOEIC 965)', germanLabel: 'German', germanLevel: 'B1', referencesHeading: 'References', refOne: 'Technical Director, TotalEnergies / TE H2', refTwo: 'Chairman of the Board, Groupe BERNHARDT DELTASACS', socialHeading: 'Social networks', linkedinLabel: 'LinkedIn', githubLabel: 'GitHub', linkedinAria: 'Jules Derbez on LinkedIn', githubAria: 'Jules Derbez on GitHub', socialAria: 'Social links',
      projectsTitle: 'Retractable dartboard', projectContact: 'For project details, get in touch →', projectContactLink: 'get in touch →', dartboardAlt: 'Retractable dartboard designed in SolidWorks', projectLink: 'View project →'
    },
    fr: {
      navLabel: 'Navigation principale', careerNav: 'Parcours', contactNav: 'Contact', title: 'Parcours | Jules Derbez', description: 'Formation, expériences professionnelles et engagements de Jules Derbez.',
      eyebrow: 'Parcours', pageTitle: 'Parcours et expériences', footer: 'Parcours',
      educationHeading: 'Diplômes et formations', icamTitle: "ICAM – Institut Catholique d'Arts et Métiers", icamProgram: 'Prépa intégrée ingénieur · 1re année du cycle ingénieur', icamDates: '2024–2029 · Lille', icamFocus: 'Études d’ingénieur en mathématiques, physique-chimie et sciences de l’ingénieur.', icamTipe: 'Projet de travaux d’initiative personnelle encadrée (TIPE) : conception d’un modèle réduit de moteur linéaire synchrone inspiré de l’attraction Toutatis du Parc Astérix.', icamDart: 'Conception et dessin technique d’une cible de fléchettes escamotable avec SolidWorks.', bafaTitle: 'BAFA', bafaDate: 'Diplôme obtenu en octobre 2025', schoolTitle: 'Lycée Nazareth-Haffreingue', schoolProgram: 'Baccalauréat européen · Mathématiques, physique-chimie et sciences de l’ingénieur', schoolDates: '2021–2024 · Boulogne-sur-Mer', schoolHonors: 'Baccalauréat avec mention Très Bien, section européenne.', schoolOptions: 'Options : mathématiques expertes et anglais européen.', schoolActivities: 'Délégué de classe et activités au FabLab.',
      professionalHeading: 'Expériences professionnelles', totalRole: 'Assistant ingénieur – Analyste budget et données', internship: 'Stage', totalDates: 'Juin–juillet 2026 · 6 semaines · Courbevoie · Hybride', totalTeam: 'Stage au sein de l’équipe Countries Performance (Accountability, branche Gas, Renewables & Power).', totalTask: 'Conception d’un outil Excel interactif avec graphiques en pont pour visualiser les écarts budgétaires entre exercices et sur différents périmètres.', bernhardtRole: 'Stage opérateur – Conditionnement d’emballages', bernhardtDates: 'Juin–juillet 2025 · Wimille · Sur site', bernhardtTask: 'Un mois sur une chaîne de conditionnement d’emballages plastiques : mise en carton, inspection et soudure.', observationRole: 'Stage d’observation', observationDepartment: 'Filière hydrogène renouvelable', observationDates: 'Juillet 2022 · Courbevoie', observationTask: 'Une semaine de découverte de la filière hydrogène vert.', fablabTitle: 'Projet scolaire FabLab', fablabDates: 'Septembre 2021–juin 2022 · Boulogne-sur-Mer', fablabTask: 'Découverte et utilisation d’outils de modélisation 3D, puis réalisation d’une base lunaire dans le cadre du Moon Camp Challenge inter-lycées.',
      activitiesHeading: 'Expériences associatives et responsabilités', tutorRole: 'Tuteur étudiant', tutorDates: 'Octobre 2025–juillet 2026 · Lille', tutorTask: 'Aide aux devoirs hebdomadaire auprès de jeunes en situation de décrochage scolaire, du CM2 à la terminale.', scoutLeaderRole: 'Chef scout', scoutLeaderDates: 'Juin 2023–aujourd’hui · Wimereux', scoutLeaderTask: 'Encadrement d’un groupe d’environ 30 jeunes de 9 à 14 ans avec deux co-chefs ; organisation d’activités liées à la nature, à la découverte, à l’entraide et à la solidarité.', campDirectorTask: 'Directeur de camp pour l’année 2026.', scoutRole: 'Scout', scoutDates: 'Septembre 2017–aujourd’hui · Environnement', interactRole: 'Membre de l’Interact', interactDates: 'Mai 2023–août 2024 · Droits civiques et action sociale',
      skillsHeading: 'Compétences', softSkillsHeading: 'Qualités', rigorousLabel: 'Rigoureux', rigorousText: 'À l’aise dans un environnement industriel exigeant (contrôle, production).', autonomousLabel: 'Autonome', autonomousText: 'Création de dossiers de camps scouts pendant trois ans et prise de responsabilités comme directeur de camp en 2026.', proactiveLabel: 'Proactif', proactiveText: 'Participation active à des projets techniques et à des engagements associatifs.', technicalSkillsHeading: 'Compétences techniques', financeLabel: 'Finances', basicKnowledge: 'Notions scolaires', industrialLabel: 'Projet industriel', industrialText: 'Compréhension d’un projet industriel dans le cadre d’un stage ouvrier.', dataLabel: 'Analyse de données', softwareHeading: 'Informatique', aiTools: 'IA : prompting avec Copilot, ChatGPT et Claude.', powerBi: 'Power BI : notions scolaires.', officeTools: 'Suite Microsoft Office : utilisation régulière d’Excel, Word et PowerPoint.',
      languagesHeading: 'Langues', frenchLabel: 'Français', frenchLevel: 'Langue maternelle', englishLabel: 'Anglais', englishLevel: 'Bilingue · C2 (TOEIC 965)', germanLabel: 'Allemand', germanLevel: 'B1', referencesHeading: 'Références', refOne: 'Directrice technique, TotalEnergies / TE H2', refTwo: 'Président du conseil d’administration, Groupe BERNHARDT DELTASACS', socialHeading: 'Réseaux sociaux', linkedinLabel: 'LinkedIn', githubLabel: 'GitHub', linkedinAria: 'Jules Derbez sur LinkedIn', githubAria: 'Jules Derbez sur GitHub', socialAria: 'Liens sociaux',
      projectsTitle: 'Cible de fléchettes escamotable', projectContact: 'Pour en savoir plus sur les projets, contactez-moi →', projectContactLink: 'contactez-moi →', dartboardAlt: 'Cible de fléchettes escamotable conçue avec SolidWorks', projectLink: 'Voir le projet →'
    }
  };

  function applyLanguage(language) {
    const french = language === 'fr';
    const data = translations[french ? 'fr' : 'en'];
    const page = location.pathname.split('/').pop();

    if (page === 'projects.html') {
      document.documentElement.lang = french ? 'fr' : 'en';
      document.title = french ? 'Projets | Jules Derbez' : 'Projects | Jules Derbez';
      const description = document.querySelector('meta[name="description"]');
      if (description) description.setAttribute('content', french ? 'Projets sélectionnés de Jules Derbez.' : 'Selected projects by Jules Derbez.');
      const dartboardTitle = document.querySelector('.dartboard-title');
      if (dartboardTitle) dartboardTitle.textContent = data.projectsTitle;
      const dartboardDescription = document.querySelector('.dartboard-description');
      if (dartboardDescription) dartboardDescription.textContent = french ? 'Conception mécanique et étude du système.' : 'Mechanical design and study of the system.';
      const dartboardImage = document.querySelector('.project-image');
      if (dartboardImage) dartboardImage.setAttribute('alt', data.dartboardAlt);
      document.querySelectorAll('[data-project-link]').forEach((link) => {
        link.textContent = french ? link.dataset.fr : link.dataset.en;
      });
      const contact = document.querySelector('#contact');
      if (contact) {
        const lead = french ? 'Pour en savoir plus sur les projets, ' : 'For project details, ';
        const linkText = french ? 'contactez-moi →' : 'get in touch →';
        contact.innerHTML = `${lead}<a href="../contact/contact.html"><strong>${linkText}</strong></a>`;
      }
      const careerLink = document.querySelector('.nav-links a[href="../career/career.html"]');
      if (careerLink) careerLink.textContent = french ? 'Parcours' : 'Career';
      const nav = document.querySelector('.nav');
      if (nav) nav.setAttribute('aria-label', french ? 'Navigation principale' : 'Main navigation');
      try { localStorage.setItem('portfolio-language', french ? 'fr' : 'en'); } catch (_) { /* Storage may be disabled. */ }
      return;
    }

    if (page !== 'career.html') return;

    document.documentElement.lang = french ? 'fr' : 'en';
    document.title = data.title;
    const description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute('content', data.description);
    document.querySelectorAll('[data-i18n]').forEach((node) => {
      const value = data[node.dataset.i18n];
      if (value) node.textContent = value;
    });
    const nav = document.querySelector('.nav');
    if (nav) nav.setAttribute('aria-label', data.navLabel);
    const careerLink = document.querySelector('.nav-links a[href="career.html"]');
    if (careerLink) careerLink.textContent = data.careerNav;
    const contactLink = document.querySelector('.nav-links a[href="../contact/contact.html"]');
    if (contactLink) contactLink.textContent = data.contactNav;
    const social = document.querySelector('.career-social');
    if (social) social.setAttribute('aria-label', data.socialAria);
    const linkedin = document.querySelector('.career-social a[href*="linkedin.com"]');
    if (linkedin) linkedin.setAttribute('aria-label', data.linkedinAria);
    const github = document.querySelector('.career-social a[href*="github.com"]');
    if (github) github.setAttribute('aria-label', data.githubAria);
    try { localStorage.setItem('portfolio-language', french ? 'fr' : 'en'); } catch (_) { /* Storage may be disabled. */ }
  }

  let language = 'en';
  try { language = localStorage.getItem('portfolio-language') || language; } catch (_) { /* Storage may be disabled. */ }
  applyLanguage(language === 'fr' ? 'fr' : 'en');

  const languageSwitch = document.querySelector('[data-control="language"]');
  if (languageSwitch) languageSwitch.addEventListener('click', () => {
    window.setTimeout(() => applyLanguage(document.documentElement.lang === 'fr' ? 'fr' : 'en'), 0);
  });
});

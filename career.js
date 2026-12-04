document.addEventListener('DOMContentLoaded', () => {
  const language = () => document.documentElement.lang === 'fr' ? 'fr' : 'en';

  function applyCareerTranslations() {
    const french = language() === 'fr';
    const careerLink = document.querySelector('.nav-links a[href="career.html"]');
    if (careerLink) careerLink.textContent = french ? 'Parcours' : 'Career';

    const nav = document.querySelector('.nav');
    if (nav) nav.setAttribute('aria-label', french ? 'Navigation principale' : 'Main navigation');

    if (location.pathname.split('/').pop() !== 'career.html') return;

    document.title = french ? 'Parcours | Jules Derbez' : 'Career | Jules Derbez';
    const eyebrow = document.querySelector('.eyebrow');
    const heading = document.querySelector('.section-heading h1');
    const placeholder = document.querySelector('.career-content .about-copy');
    const footer = document.querySelector('.footer-row p:last-child');
    if (eyebrow) eyebrow.textContent = french ? 'Parcours' : 'Career';
    if (heading) heading.textContent = french ? 'Parcours et expériences' : 'Career and experience';
    if (placeholder) placeholder.textContent = french ? 'Les détails du parcours seront ajoutés ici prochainement.' : 'Career details will be added here soon.';
    if (footer) footer.textContent = french ? 'Parcours' : 'Career';
  }

  applyCareerTranslations();
  const languageSwitch = document.querySelector('[data-control="language"]');
  if (languageSwitch) languageSwitch.addEventListener('click', applyCareerTranslations);
});

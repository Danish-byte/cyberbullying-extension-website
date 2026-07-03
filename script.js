const header = document.querySelector('[data-header]');
const menuButton = document.querySelector('[data-menu-button]');
const nav = document.querySelector('[data-nav]');

function updateHeader() {
  header.classList.toggle('scrolled', window.scrollY > 24);
}

function closeMenu() {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Open navigation');
  document.body.classList.remove('menu-open');
}

menuButton.addEventListener('click', () => {
  const willOpen = !nav.classList.contains('open');
  nav.classList.toggle('open', willOpen);
  menuButton.setAttribute('aria-expanded', String(willOpen));
  menuButton.setAttribute('aria-label', willOpen ? 'Close navigation' : 'Open navigation');
  document.body.classList.toggle('menu-open', willOpen);
});

nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
window.addEventListener('scroll', updateHeader, { passive: true });
updateHeader();

const tourTabs = [...document.querySelectorAll('[data-tour-tab]')];
const tourPanel = document.querySelector('#tour-panel');
const tourImage = document.querySelector('[data-tour-image]');
const tourKicker = document.querySelector('[data-tour-kicker]');
const tourTitle = document.querySelector('[data-tour-title]');
const tourCopy = document.querySelector('[data-tour-copy]');
const tourCounter = document.querySelector('[data-tour-counter]');

function selectTourTab(tab, index) {
  tourTabs.forEach((item) => item.setAttribute('aria-selected', String(item === tab)));
  tourPanel.classList.add('is-changing');

  window.setTimeout(() => {
    tourImage.src = tab.dataset.image;
    tourImage.alt = tab.dataset.alt;
    tourKicker.textContent = tab.dataset.kicker;
    tourTitle.textContent = tab.dataset.title;
    tourCopy.textContent = tab.dataset.copy;
    tourCounter.textContent = `${String(index + 1).padStart(2, '0')} / ${String(tourTabs.length).padStart(2, '0')}`;
    tourPanel.setAttribute('aria-labelledby', tab.id);
    tourPanel.classList.remove('is-changing');
  }, 150);
}

tourTabs.forEach((tab, index) => {
  tab.addEventListener('click', () => selectTourTab(tab, index));
  tab.addEventListener('keydown', (event) => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();

    let nextIndex = index;
    if (event.key === 'ArrowRight') nextIndex = (index + 1) % tourTabs.length;
    if (event.key === 'ArrowLeft') nextIndex = (index - 1 + tourTabs.length) % tourTabs.length;
    if (event.key === 'Home') nextIndex = 0;
    if (event.key === 'End') nextIndex = tourTabs.length - 1;

    tourTabs[nextIndex].focus();
    selectTourTab(tourTabs[nextIndex], nextIndex);
  });
});

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const revealItems = document.querySelectorAll('.reveal');

if (reduceMotion || !('IntersectionObserver' in window)) {
  revealItems.forEach((item) => item.classList.add('visible'));
} else {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12 });

  revealItems.forEach((item) => observer.observe(item));
}

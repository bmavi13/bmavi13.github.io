// Apply the saved colour scheme before the stylesheet paints the page.
const root = document.documentElement;
const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
let selectedTheme;

try {
  const saved = localStorage.getItem('theme');
  if (saved === 'light' || saved === 'dark') selectedTheme = saved;
} catch {
  // Privacy settings can disable storage. The toggle still works for this page.
}

function applyTheme() {
  root.dataset.theme = selectedTheme || (systemTheme.matches ? 'dark' : 'light');
  document.querySelector('.theme-toggle')?.setAttribute('aria-pressed', root.dataset.theme === 'dark');
}

applyTheme();
systemTheme.addEventListener('change', applyTheme);

function setupMenu() {
  const header = document.querySelector('.site-header');
  const toggle = header.querySelector('.menu-toggle');
  const nav = header.querySelector('nav');

  function setOpen(open) {
    toggle.setAttribute('aria-expanded', open);
    nav.classList.toggle('open', open);
  }

  toggle.addEventListener('click', () => setOpen(!nav.classList.contains('open')));
  header.addEventListener('click', event => {
    if (event.target.closest('a')) setOpen(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('open')) {
      setOpen(false);
      toggle.focus();
    }
  });
  for (const type of ['click', 'focusin']) {
    document.addEventListener(type, event => {
      if (nav.classList.contains('open') && !header.contains(event.target)) setOpen(false);
    });
  }
  window.matchMedia('(max-width: 800px)').addEventListener('change', () => setOpen(false));
}

function setupProjects() {
  const filters = document.querySelector('.filters');
  const cards = document.querySelectorAll('.project-card');
  const status = document.querySelector('#project-count');

  filters.addEventListener('click', event => {
    const filter = event.target.closest('button');
    if (!filter) return;
    const category = filter.dataset.filter;
    filters.querySelectorAll('button').forEach(button => {
      button.setAttribute('aria-pressed', button === filter);
    });
    let count = 0;
    cards.forEach(card => {
      card.hidden = category !== 'all' && card.dataset.category !== category;
      if (!card.hidden) count++;
    });
    status.textContent = `${count} ${count === 1 ? 'project' : 'projects'} shown`;
  });
}

// Follow the visible section. Near the end, several sections may fit on screen.
function trackSection() {
  const links = [...document.querySelectorAll('.site-nav a')];
  const sections = links.map(link => document.querySelector(link.hash));
  let active = links.find(link => link.hasAttribute('aria-current'));

  function update() {
    const atEnd = window.innerHeight + window.scrollY >= root.scrollHeight - 2;
    const target = links.findIndex(link => link.hash === location.hash);
    let index = 0;
    for (const [i, section] of sections.entries()) {
      if (section.getBoundingClientRect().top <= window.innerHeight * 0.33) index = i;
    }
    if (atEnd) {
      index = target >= 0 && sections[target].getBoundingClientRect().top >= 0
        ? target : sections.length - 1;
    }
    if (active === links[index]) return;
    active?.removeAttribute('aria-current');
    active = links[index];
    active.setAttribute('aria-current', 'location');
  }

  update();
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('hashchange', update);
  window.addEventListener('resize', update);
}

document.addEventListener('DOMContentLoaded', () => {
  document.querySelector('.theme-toggle').addEventListener('click', () => {
    selectedTheme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    applyTheme();
    try {
      localStorage.setItem('theme', selectedTheme);
    } catch {
      // Session-only theme when storage is unavailable.
    }
  });
  applyTheme();
  setupMenu();
  setupFigures(document.querySelector(".image-viewer"));
  root.classList.add('js');
  if (document.querySelector('.filters')) {
    setupProjects();
    trackSection();
  }
});

// The original image links also work without JavaScript or native dialog support.
function setupFigures(viewer) {
  if (!viewer?.showModal) return;
  const content = viewer.querySelector('.viewer-content');
  for (const link of document.querySelectorAll('.figure-image')) {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const image = link.querySelector('img').cloneNode();
      image.loading = 'eager';
      content.replaceChildren(image);
      viewer.querySelector('h3').textContent = link.closest('figure').querySelector('strong').textContent;
      viewer.querySelector('a').href = link.href;
      viewer.showModal();
    });
  }
  viewer.querySelector('button').addEventListener('click', () => viewer.close());
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  });
}

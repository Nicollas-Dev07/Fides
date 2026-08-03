const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const nav = document.querySelector('.site-nav');
const toggle = document.querySelector('.nav-toggle');
const menu = document.querySelector('.nav-links');
const menuLinks = document.querySelectorAll('.nav-links a');

function closeMenu() {
  toggle?.setAttribute('aria-expanded', 'false');
  toggle?.setAttribute('aria-label', 'Abrir menu');
  menu?.classList.remove('is-open');
  document.body.classList.remove('menu-open');
}

toggle?.addEventListener('click', () => {
  const open = toggle.getAttribute('aria-expanded') === 'true';
  toggle.setAttribute('aria-expanded', String(!open));
  toggle.setAttribute('aria-label', open ? 'Abrir menu' : 'Fechar menu');
  menu.classList.toggle('is-open', !open);
  document.body.classList.toggle('menu-open', !open);
});

menuLinks.forEach(link => link.addEventListener('click', closeMenu));
window.addEventListener('resize', () => {
  if (window.innerWidth > 860) closeMenu();
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu?.classList.contains('is-open')) {
    closeMenu();
    toggle?.focus();
  }
});

function updateNav() {
  nav?.classList.toggle('is-scrolled', window.scrollY > 24);
}
updateNav();
window.addEventListener('scroll', updateNav, { passive: true });

const revealItems = document.querySelectorAll('.reveal');
const process = document.querySelector('.process');

if (reducedMotion) {
  revealItems.forEach(item => item.classList.add('active'));
  process?.classList.add('is-visible');
} else {
  document.querySelectorAll('.stagger-group').forEach(group => {
    [...group.querySelectorAll(':scope > .reveal')].forEach((item, index) => {
      item.style.setProperty('--reveal-delay', `${index * 90}ms`);
    });
  });

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14, rootMargin: '0px 0px -40px' });

  revealItems.forEach(item => observer.observe(item));

  if (process) {
    const processObserver = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) {
        process.classList.add('is-visible');
        processObserver.disconnect();
      }
    }, { threshold: 0.35 });
    processObserver.observe(process);
  }
}

const sections = document.querySelectorAll('main section[id]');
const sectionLinks = [...document.querySelectorAll('.nav-links a[href^="#"]')];
const activeObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    sectionLinks.forEach(link => link.classList.toggle('is-active', link.getAttribute('href') === `#${entry.target.id}`));
  });
}, { rootMargin: '-35% 0px -55%', threshold: 0 });
sections.forEach(section => activeObserver.observe(section));

if (!reducedMotion && window.matchMedia('(pointer: fine)').matches) {
  document.querySelectorAll('[data-tilt]').forEach(element => {
    element.addEventListener('pointermove', event => {
      const rect = element.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      element.style.setProperty('--tilt-x', `${y * -4}deg`);
      element.style.setProperty('--tilt-y', `${x * 5}deg`);
    });
    element.addEventListener('pointerleave', () => {
      element.style.setProperty('--tilt-x', '0deg');
      element.style.setProperty('--tilt-y', '0deg');
    });
  });
}

document.querySelectorAll('.contact-placeholder, .social-placeholder').forEach(link => {
  link.addEventListener('click', event => {
    if (link.getAttribute('href') === '#') event.preventDefault();
  });
});

import { PORTFOLIO_DATA } from './data/portfolioData.js';
import { createNavbar } from './components/Navbar.js';
import { createHero } from './components/Hero.js';
import { createAbout } from './components/About.js';
import { createSkills } from './components/Skills.js';
import { createProjects } from './components/Projects.js';
import { createExperience } from './components/Experience.js';
import { createServices } from './components/Services.js';
import { createTestimonials } from './components/Testimonials.js';
import { createContact } from './components/Contact.js';
import { createFooter } from './components/Footer.js';

/**
 * Application Bootstrap
 * Mounts all reusable section components in the exact UX order:
 * Navbar -> Hero -> About -> Skills -> Projects -> Experience -> Services -> Testimonials -> Contact -> Footer
 */
function initApp() {
  const THEME_KEY = 'shahzaib-portfolio-theme';
  const storedTheme = localStorage.getItem(THEME_KEY);
  const prefersLight =
    window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches;
  let currentTheme = storedTheme || (prefersLight ? 'light' : 'dark');

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#0b0f17' : '#f8fafc');
    }
  }

  applyTheme(currentTheme);

  const navbar = createNavbar({
    profile: PORTFOLIO_DATA.profile,
    navLinks: PORTFOLIO_DATA.navLinks,
    theme: currentTheme,
    onToggleTheme: () => {
      currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
      localStorage.setItem(THEME_KEY, currentTheme);
      applyTheme(currentTheme);
      return currentTheme;
    },
  });

  const contact = createContact({ profile: PORTFOLIO_DATA.profile });

  const mounts = [
    ['navbar-mount', navbar.element],
    [
      'hero-mount',
      createHero({
        profile: PORTFOLIO_DATA.profile,
        heroMetrics: PORTFOLIO_DATA.heroMetrics,
        heroPipeline: PORTFOLIO_DATA.heroPipeline,
      }),
    ],
    ['about-mount', createAbout({ about: PORTFOLIO_DATA.about })],
    ['skills-mount', createSkills({ skills: PORTFOLIO_DATA.skills })],
    [
      'projects-mount',
      createProjects({
        categories: PORTFOLIO_DATA.projectCategories,
        projects: PORTFOLIO_DATA.projects,
      }),
    ],
    ['experience-mount', createExperience({ experience: PORTFOLIO_DATA.experience })],
    [
      'services-mount',
      createServices({
        services: PORTFOLIO_DATA.services,
        onSelectService: (topicValue) => contact.selectTopic(topicValue),
      }),
    ],
    ['testimonials-mount', createTestimonials({ testimonials: PORTFOLIO_DATA.testimonials })],
    ['contact-mount', contact.element],
    [
      'footer-mount',
      createFooter({
        profile: PORTFOLIO_DATA.profile,
        navLinks: PORTFOLIO_DATA.navLinks,
      }),
    ],
  ];

  mounts.forEach(([id, node]) => {
    const target = document.getElementById(id);
    if (target && node) {
      target.replaceWith(node);
    }
  });

  setupScrollProgress(navbar);
  setupActiveNavigation(navbar);
  setupScrollReveal();
}

/**
 * Continuously updates top reading progress bar and navbar elevation state.
 */
function setupScrollProgress(navbar) {
  let ticking = false;

  const update = () => {
    const doc = document.documentElement;
    const scrollTop = window.scrollY || doc.scrollTop;
    const scrollable = doc.scrollHeight - window.innerHeight;
    const progress = scrollable > 0 ? (scrollTop / scrollable) * 100 : 0;
    navbar.updateScrollProgress(progress, scrollTop > 12);
    ticking = false;
  };

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    },
    { passive: true }
  );
  update();
}

/**
 * Highlights the active nav link as sections enter the viewport.
 */
function setupActiveNavigation(navbar) {
  const sections = Array.from(document.querySelectorAll('main section[id]'));
  if (!sections.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

      if (visible.length > 0) {
        navbar.setActiveSection(visible[0].target.id);
      }
    },
    {
      rootMargin: '-28% 0px -55% 0px',
      threshold: [0.1, 0.35, 0.6],
    }
  );

  sections.forEach((sec) => observer.observe(sec));
}

/**
 * Progressive reveal animation for elements with `.reveal`.
 */
function setupScrollReveal() {
  const items = document.querySelectorAll('.reveal');
  if (!items.length) return;

  if (!('IntersectionObserver' in window)) {
    items.forEach((item) => item.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  items.forEach((item) => observer.observe(item));
}

document.addEventListener('DOMContentLoaded', initApp);

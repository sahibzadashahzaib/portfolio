import { el, icon } from '../utils/dom.js';
import { createButton } from './widgets/index.js';

/**
 * Navbar Component
 * Includes top Scroll Progress indicator, sticky navigation, active section indicator,
 * Dark/Light theme toggle, and accessible mobile drawer.
 */
export function createNavbar({ profile, navLinks, theme, onToggleTheme }) {
  const progressBar = el('div', { className: 'scroll-progress__bar' });
  const progressWrap = el(
    'div',
    {
      className: 'scroll-progress',
      role: 'progressbar',
      'aria-label': 'Page reading progress',
      'aria-valuemin': '0',
      'aria-valuemax': '100',
      'aria-valuenow': '0',
    },
    progressBar
  );

  const desktopLinks = navLinks.map((item) =>
    el('a', {
      href: `#${item.id}`,
      className: 'navbar__link',
      dataset: { section: item.id },
      text: item.label,
    })
  );

  const themeBtn = el(
    'button',
    {
      type: 'button',
      className: 'icon-btn',
      'aria-label': `Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`,
      title: 'Toggle color theme',
      onClick: () => {
        const nextTheme = onToggleTheme();
        themeBtn.replaceChildren(icon(nextTheme === 'dark' ? 'sun' : 'moon'));
        themeBtn.setAttribute(
          'aria-label',
          `Switch to ${nextTheme === 'dark' ? 'light' : 'dark'} theme`
        );
      },
    },
    icon(theme === 'dark' ? 'sun' : 'moon')
  );

  let menuOpen = false;
  const menuBtn = el(
    'button',
    {
      type: 'button',
      className: 'icon-btn navbar__menu-btn',
      'aria-label': 'Open navigation menu',
      'aria-expanded': 'false',
      'aria-controls': 'mobile-nav-drawer',
      onClick: () => toggleDrawer(true),
    },
    icon('menu')
  );

  const closeDrawerBtn = el(
    'button',
    {
      type: 'button',
      className: 'icon-btn',
      'aria-label': 'Close navigation menu',
      onClick: () => toggleDrawer(false),
    },
    icon('close')
  );

  const mobileLinks = navLinks.map((item) =>
    el('a', {
      href: `#${item.id}`,
      className: 'mobile-drawer__link',
      dataset: { section: item.id },
      text: item.label,
      onClick: () => toggleDrawer(false),
    })
  );

  const drawer = el(
    'div',
    {
      id: 'mobile-nav-drawer',
      className: 'mobile-drawer',
      role: 'dialog',
      'aria-modal': 'true',
      'aria-label': 'Mobile navigation',
      hidden: true,
    },
    el('div', {
      className: 'mobile-drawer__backdrop',
      onClick: () => toggleDrawer(false),
    }),
    el(
      'div',
      { className: 'mobile-drawer__panel' },
      el(
        'div',
        { className: 'mobile-drawer__header' },
        el('span', { className: 'navbar__brand', text: profile.shortName }),
        closeDrawerBtn
      ),
      el('nav', { className: 'mobile-drawer__links', 'aria-label': 'Mobile' }, ...mobileLinks),
      createButton({
        label: 'Start a Project',
        variant: 'primary',
        href: '#contact',
        fullWidth: true,
        iconName: 'arrowRight',
        onClick: () => toggleDrawer(false),
      })
    )
  );

  function toggleDrawer(open) {
    menuOpen = open;
    drawer.hidden = !open;
    drawer.classList.toggle('is-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) {
      closeDrawerBtn.focus();
    } else {
      menuBtn.focus();
    }
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuOpen) {
      toggleDrawer(false);
    }
  });

  const header = el(
    'header',
    { className: 'navbar' },
    el(
      'div',
      { className: 'container navbar__inner' },
      el(
        'a',
        { href: '#hero', className: 'navbar__brand', 'aria-label': `${profile.name} home` },
        el('span', { className: 'navbar__logo', text: profile.initials }),
        el(
          'span',
          {},
          el('span', { text: profile.name }),
          el('span', { className: 'navbar__brand-role', text: profile.role })
        )
      ),
      el('nav', { className: 'navbar__nav', 'aria-label': 'Primary' }, ...desktopLinks),
      el(
        'div',
        { className: 'navbar__actions' },
        themeBtn,
        createButton({
          label: 'Hire Me',
          variant: 'primary',
          size: 'sm',
          href: '#contact',
          iconName: 'arrowRight',
          className: 'navbar__cta',
        }),
        menuBtn
      )
    )
  );

  const wrapper = el('div', {}, progressWrap, header, drawer);

  return {
    element: wrapper,
    updateScrollProgress(percent, isScrolled) {
      const clamped = Math.max(0, Math.min(100, Math.round(percent)));
      progressBar.style.width = `${clamped}%`;
      progressWrap.setAttribute('aria-valuenow', String(clamped));
      header.classList.toggle('is-scrolled', isScrolled);
    },
    setActiveSection(sectionId) {
      const allLinks = [...desktopLinks, ...mobileLinks];
      allLinks.forEach((link) => {
        const isMatch = link.dataset.section === sectionId;
        link.classList.toggle('is-active', isMatch);
        if (isMatch) {
          link.setAttribute('aria-current', 'page');
        } else {
          link.removeAttribute('aria-current');
        }
      });
    },
  };
}
